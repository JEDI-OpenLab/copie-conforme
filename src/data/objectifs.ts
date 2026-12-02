// Lit les objectifs pédagogiques (fiche de conception, § 3) et la grille de
// correspondance avec le référentiel de l'UNESCO (conception/referentiel-ia.md)
// au moment de la construction du site : la page d'accueil reprend ces textes
// mot pour mot, sans rien recopier à la main.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = (f: string) => readFileSync(join(process.cwd(), f), 'utf8');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Markdown en ligne minimal (gras, italique) → HTML. */
const inline = (s: string) =>
	esc(s.trim())
		.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
		.replace(/\*([^*]+)\*/g, '<em>$1</em>');

const cells = (line: string) =>
	line
		.split('|')
		.slice(1, -1)
		.map((c) => c.trim());
const isRow = (l: string) => l.startsWith('|') && !/^\|\s*-/.test(l);

/** Lignes d'une section : de son titre au titre suivant de même niveau ou plus haut. */
function section(lines: string[], title: RegExp): string[] {
	const start = lines.findIndex((l) => title.test(l));
	if (start < 0) throw new Error(`Section introuvable : ${title}`);
	const level = lines[start].match(/^#+/)![0].length;
	const out: string[] = [];
	for (const l of lines.slice(start + 1)) {
		const h = l.match(/^(#+) /);
		if (h && h[1].length <= level) break;
		out.push(l);
	}
	return out;
}

export type Objectif = { n: string; texte: string; bloom: string; sequence: string; facultatif: boolean };
export type Objectifs = { general: string; bloom: string; specifiques: Objectif[]; transversal: string };

export function objectifs(): Objectifs {
	const lines = read('conception/fiche-de-conception.md').split('\n');
	const paras = (ls: string[]) =>
		ls
			.join('\n')
			.split(/\n\s*\n/)
			.map((p) => p.trim())
			.filter(Boolean);

	const s31 = paras(section(lines, /^### 3\.1 /));
	const s32 = section(lines, /^### 3\.2 /);
	const specifiques = s32
		.filter((l) => isRow(l) && /^\|\s*OP/.test(l))
		.map((l) => {
			const [n, texte, bloom, sequence] = cells(l);
			return { n, texte: inline(texte), bloom, sequence: sequence.replace(/\s*\(facultatif\)/, ''), facultatif: /facultatif/.test(sequence) };
		});
	const transversal = paras(s32).find((p) => p.startsWith('Objectif transversal')) ?? '';

	return {
		general: inline(s31[0]),
		bloom: inline(s31[1] ?? ''),
		specifiques,
		transversal: inline(transversal),
	};
}

export type Couverture = 'Travaillée' | 'En partie' | 'Hors du jeu';
export type Competence = {
	code: string;
	titre: string;
	niveau: string;
	couverture: Couverture;
	objectifs: string[];
	detail: string;
};
export type Aspect = { titre: string; competences: Competence[] };

export const NIVEAUX = ['Acquérir', 'Approfondir', 'Créer'];

export function referentielIA(): Aspect[] {
	const lines = read('conception/referentiel-ia.md').split('\n');
	const rows = section(lines, /^## 2\. /).filter(isRow).slice(1); // sans l'en-tête
	const aspects: Aspect[] = [];
	for (const r of rows) {
		const [aspect, competence, niveau, couverture, objs, detail] = cells(r);
		const [, code, titre] = competence.match(/^(\d\.\d)\s+(.*)$/)!;
		let a = aspects.find((x) => x.titre === aspect);
		if (!a) aspects.push((a = { titre: aspect, competences: [] }));
		a.competences.push({
			code,
			titre,
			niveau,
			couverture: couverture as Couverture,
			objectifs: objs ? objs.split(/\s*,\s*/) : [],
			detail: inline(detail),
		});
	}
	if (aspects.length !== 5 || aspects.some((a) => a.competences.length !== 3))
		throw new Error('referentiel-ia.md : la grille doit compter 5 aspects × 3 niveaux');
	return aspects;
}
