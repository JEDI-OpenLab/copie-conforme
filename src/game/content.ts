// Lit les textes du jeu (sequences/*.md) au moment de la construction et les
// transforme en données pour le moteur. Le format est décrit dans
// sequences/README.md. Les textes sont rendus en HTML ici, une fois pour toutes :
// le moteur ne fait que les placer.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfm } from 'micromark-extension-gfm';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { toString } from 'mdast-util-to-string';
import { toHast } from 'mdast-util-to-hast';
import { toHtml } from 'hast-util-to-html';
import type { Nodes, RootContent, Table, TableRow, List, Heading, Paragraph, Html as HtmlNode } from 'mdast';
import type {
	GameData,
	Scene,
	Epreuve,
	Entretien,
	Fin,
	Bloc,
	Carte,
	Billet,
} from './types';

const DIR = join(process.cwd(), 'sequences');

const html = (nodes: Nodes | Nodes[]): string => {
	const list = Array.isArray(nodes) ? nodes : [nodes];
	return list
		.map((n) => {
			const h = toHast(n as Nodes);
			return h ? toHtml(h) : '';
		})
		.join('');
};
/** HTML d'un nœud sans son paragraphe englobant (pour les options, les cellules). */
const inline = (node: Nodes): string => {
	const children = 'children' in node ? (node.children as Nodes[]) : [];
	if (node.type === 'listItem' || node.type === 'blockquote') {
		return children.map((c) => (c.type === 'paragraph' ? inline(c) : html(c))).join(' ');
	}
	return children.map((c) => html(c)).join('');
};
const text = (node: Nodes) => toString(node).replace(/\s+/g, ' ').trim();
const plain = (s: string) => s.replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

type Section = { title: string; nodes: RootContent[] };

function sections(nodes: RootContent[], depth: number): Section[] {
	const out: Section[] = [];
	let current: Section | null = null;
	for (const n of nodes) {
		if (n.type === 'heading' && (n as Heading).depth === depth) {
			current = { title: text(n), nodes: [] };
			out.push(current);
		} else if (current) {
			current.nodes.push(n);
		}
	}
	return out;
}

/** Commentaires de conception : « type: x », « options: a | b ». */
function directives(nodes: RootContent[]) {
	const d: Record<string, string> = {};
	for (const n of nodes) {
		if (n.type !== 'html') continue;
		const m = (n as HtmlNode).value.match(/^<!--\s*([a-z-]+):\s*([\s\S]*?)\s*-->$/);
		if (m) d[m[1]] = m[2];
	}
	return d;
}

/** Sépare le contenu, le feedback web et le feedback Moodle. */
function splitFeedback(nodes: RootContent[]) {
	const body: RootContent[] = [];
	const web: RootContent[] = [];
	const moodle: RootContent[] = [];
	let target = body;
	for (const n of nodes) {
		if (n.type === 'html') continue;
		if (n.type === 'paragraph') {
			const first = (n as Paragraph).children[0];
			if (first?.type === 'strong') {
				const label = text(first);
				if (label === 'Feedback.' || label === 'Feedback (Moodle).') {
					target = label === 'Feedback.' ? web : moodle;
					const rest = { ...(n as Paragraph), children: (n as Paragraph).children.slice(1) };
					// retire l'espace qui suit le libellé
					const head = rest.children[0];
					if (head?.type === 'text') head.value = head.value.replace(/^\s+/, '');
					if (text(rest as Nodes)) target.push(rest as RootContent);
					continue;
				}
			}
		}
		target.push(n);
	}
	return { body, feedback: html(web as Nodes[]), feedbackMoodle: html(moodle as Nodes[]) };
}

const rows = (t: Table) => t.children.slice(1) as TableRow[];
const cells = (r: TableRow) => r.children.map((c) => ({ html: inline(c as Nodes), text: text(c as Nodes) }));

function epreuve(nom: string, nodes: RootContent[], where: string): Epreuve {
	const d = directives(nodes);
	const type = d.type;
	if (!type) throw new Error(`${where} : l'épreuve « ${nom} » n'a pas de commentaire <!-- type: … -->`);
	const { body, feedback, feedbackMoodle } = splitFeedback(nodes);
	const table = body.find((n) => n.type === 'table') as Table | undefined;
	const list = body.find((n) => n.type === 'list') as List | undefined;
	const firstData = body.findIndex((n) => n.type === 'table' || n.type === 'list' || n.type === 'blockquote');
	const consigneNodes = type === 'info' ? body : firstData === -1 ? body : body.slice(0, firstData);
	const base = { nom, type, consigne: html(consigneNodes as Nodes[]), feedback, feedbackMoodle };
	const need = (ok: unknown, what: string) => {
		if (!ok) throw new Error(`${where} : l'épreuve « ${nom} » (${type}) attend ${what}`);
	};

	switch (type) {
		case 'sondage':
			need(list, 'une liste');
			return { ...base, type, options: list!.children.map((li) => inline(li)) };
		case 'choix-unique':
		case 'choix-multiple':
			need(list, 'une liste à cases');
			return {
				...base,
				type,
				options: list!.children.map((li) => ({ html: inline(li), correct: li.checked === true })),
			};
		case 'appariement':
		case 'categories': {
			need(table, 'un tableau');
			const rs = rows(table!).map(cells);
			const opts = d.options
				? d.options.split('|').map((s) => s.trim())
				: [...new Set(rs.map((r) => r[1].text))];
			const items = rs.map((r, i) => {
				const answer = plain(r[1].text);
				const correct = opts.findIndex((o) => answer === plain(o) || answer.startsWith(plain(o)));
				if (correct === -1) throw new Error(`${where} : « ${r[1].text} » ne correspond à aucune option (ligne ${i + 1})`);
				return { html: r[0].html, correct, answerHtml: r[1].html, feedback: r[2]?.html ?? '' };
			});
			return { ...base, type, options: opts, items };
		}
		case 'ordre':
			need(table, 'un tableau');
			return {
				...base,
				type,
				head: table!.children[0].children.map((c) => inline(c as Nodes)),
				items: rows(table!).map(cells).map((r) => ({ html: r[0].html, reveal: r[1]?.html ?? '' })),
			};
		case 'frise-ordre':
			need(table, 'un tableau');
			return {
				...base,
				type,
				items: rows(table!).map(cells).map((r) => ({ date: r[0].html, html: r[1].html })),
			};
		case 'cartes':
			need(table, 'un tableau');
			return { ...base, type, items: rows(table!).map(cells).map((r) => ({ recto: r[0].html, verso: r[1].html })) };
		case 'certitude':
			need(table, 'un tableau');
			return {
				...base,
				type,
				items: rows(table!).map(cells).map((r) => ({
					html: r[0].html,
					vrai: plain(r[1].text) === 'vrai',
					feedback: r[2]?.html ?? '',
				})),
			};
		case 'fiche':
			need(list, 'une liste numérotée');
			return { ...base, type, questions: list!.children.map((li) => inline(li)) };
		case 'info':
			return { ...base, type };
		default:
			throw new Error(`${where} : type d'épreuve inconnu « ${type} »`);
	}
}

function entretien(nodes: RootContent[], where: string): Entretien {
	const subs = sections(nodes, 3);
	const find = (re: RegExp) => {
		const s = subs.find((x) => re.test(x.title));
		if (!s) throw new Error(`${where} : l'entretien n'a pas de sous-section ${re}`);
		return s;
	};
	const tableOf = (s: Section) => s.nodes.find((n) => n.type === 'table') as Table;
	const after = (title: string) => title.replace(/^[^:]*:\s*/, '');

	const n1 = find(/^Nœud 1/);
	const n2 = find(/^Nœud 2/);
	const fins = find(/^Les fins/);
	const q = find(/^La question/);

	const choix = rows(tableOf(n1)).map(cells).map((r) => ({
		html: r[0].html,
		reponse: r[1].html,
		feedback: r[2].html,
		suite: (/nœud 2/i.test(r[3].text) ? 'noeud2' : /insister/i.test(r[3].text) ? 'insister' : 'noeud1') as
			| 'noeud1'
			| 'noeud2'
			| 'insister',
	}));
	const angles = rows(tableOf(n2)).map(cells).map((r) => ({ html: r[0].html, reponse: r[1].html, revele: r[2].html }));
	const finRows = rows(tableOf(fins)).map(cells);
	const fin = (re: RegExp): Fin => {
		const r = finRows.find((x) => re.test(x[0].text));
		if (!r) throw new Error(`${where} : fin introuvable ${re}`);
		return { titre: r[0].html, condition: r[1].html, texte: r[2].html };
	};
	return {
		question1: after(n1.title),
		question2: after(n2.title),
		choix,
		angles,
		fins: { complete: fin(/complète/i), partielle: fin(/partielle/i), proces: fin(/procès/i) },
		question: html(q.nodes.filter((n) => n.type !== 'html') as Nodes[]),
	};
}

function blocs(nodes: RootContent[]): Bloc[] {
	return nodes
		.filter((n) => n.type === 'blockquote' || n.type === 'paragraph')
		.map((n) => ({ kind: n.type === 'blockquote' ? 'replique' : 'texte', html: inline(n as Nodes) }));
}

function scene(file: string): Scene {
	const raw = readFileSync(join(DIR, file), 'utf8');
	const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
	if (!m) throw new Error(`${file} : en-tête manquant`);
	const meta = parseYaml(m[1]) as Record<string, any>;
	const tree = fromMarkdown(m[2], { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });
	const secs = sections(tree.children, 2);
	const get = (title: string) => secs.find((s) => s.title === title);
	const content = (title: string) => {
		const s = get(title);
		return s ? html(s.nodes.filter((n) => n.type !== 'html') as Nodes[]) : undefined;
	};
	const quote = (title: string) => {
		const s = get(title);
		const q = s?.nodes.find((n) => n.type === 'blockquote' || n.type === 'paragraph');
		return q ? inline(q as Nodes) : undefined;
	};
	const where = file;

	let carte: Carte | undefined;
	const c = get('La carte');
	if (c) {
		const p = c.nodes.find((n) => n.type === 'paragraph');
		const q = c.nodes.find((n) => n.type === 'blockquote');
		carte = { recto: p ? inline(p as Nodes) : '', verso: q ? inline(q as Nodes) : '' };
	}

	const acc = get("L'accroche");
	const ent = get("L'entretien");
	const billet = meta.billet as Billet | undefined;

	return {
		id: String(meta.id),
		type: meta.type,
		numero: String(meta.numero),
		titre: String(meta.titre),
		duree: meta.duree ? String(meta.duree) : '',
		apres: meta.apres ? String(meta.apres) : undefined,
		billet,
		theme: content('Thème') ?? '',
		scene: blocs(get('La scène')?.nodes ?? []),
		accroche: acc ? epreuve("L'accroche", acc.nodes, where) : undefined,
		essentiel: content("L'essentiel"),
		audio: content('Le script audio'),
		epreuves: secs
			.filter((s) => s.title.startsWith("L'épreuve"))
			.map((s) => epreuve(s.title.replace(/^L'épreuve\s*:\s*/, ''), s.nodes, where)),
		entretien: ent ? entretien(ent.nodes, where) : undefined,
		modeEmploi: content("Le mode d'emploi"),
		denouement: quote('Le dénouement'),
		carte,
		carnet: content('Le carnet'),
		appel: content("L'appel à l'action"),
		transition: quote('La transition'),
		encart: content("L'encart permanent"),
		mentionFinale: content('La mention finale'),
	};
}

export function loadGame(): GameData {
	const files = readdirSync(DIR)
		.filter((f) => /^[0-9AB].*\.md$/.test(f))
		.sort();
	const scenes = files.map(scene);
	const ids = new Set(scenes.map((s) => s.id));
	for (const s of scenes) {
		if (s.apres && !ids.has(s.apres)) throw new Error(`${s.id} : « apres: ${s.apres} » ne correspond à aucune scène`);
	}
	return { scenes };
}
