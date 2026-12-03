// Moteur du jeu : le dossier d'enquête, les scènes étape par étape, le carnet
// et le bilan. Navigation par l'adresse (#/…), pour fonctionner aussi bien sur
// le site que, plus tard, dans un paquet SCORM d'une seule page.
import { h, unwrap, plain, announce } from './dom';
import * as store from './store';
import { connect, type Tracker } from './tracking';
import { renderEpreuve, doneOnView, flipFaces, aideType, pourContinuer } from './epreuves';
import { avecAide, aideTexte, revoirAides } from './aide';
import { AIDES, PAGE_AIDE, CLAVIER, type AideId } from './aides';
import { glyphe, copieDiagnostic } from './visuels';
import { CONTACT_URL } from './config';
import type { GameData, Scene, Epreuve, FinId } from './types';

let data: GameData;
let tracker: Tracker;
let siteUrl = '/';
const byId = (id: string) => data.scenes.find((s) => s.id === id)!;

/* ---------- Le parcours ---------- */

type Step = { key: string; label: string; kind: 'scene' | 'epreuve' | 'essentiel' | 'entretien' | 'mode' | 'fin'; epreuve?: Epreuve };

function steps(s: Scene): Step[] {
	const out: Step[] = [{ key: 'scene', label: 'La scène', kind: 'scene' }];
	if (s.accroche) out.push({ key: 'accroche', label: 'L’accroche', kind: 'epreuve', epreuve: s.accroche });
	if (s.essentiel) out.push({ key: 'essentiel', label: 'L’essentiel', kind: 'essentiel' });
	s.epreuves.forEach((e, i) => out.push({ key: `e${i + 1}`, label: unwrap(e.nom), kind: 'epreuve', epreuve: e }));
	if (s.entretien) out.push({ key: 'entretien', label: 'L’entretien', kind: 'entretien' });
	if (s.modeEmploi) out.push({ key: 'mode', label: 'Le mode d’emploi', kind: 'mode' });
	out.push({ key: 'fin', label: s.carte ? 'La carte' : 'Le dénouement', kind: 'fin' });
	return out;
}

const k = (s: Scene, step: Step) => `${s.id}:${step.key}`;

function stepDone(s: Scene, step: Step): boolean {
	const st = store.get();
	if (step.kind === 'fin') return s.carnet ? !!st.carnet[s.id]?.trim() : !!st.done[k(s, step)];
	if (step.kind === 'entretien') return st.fins.length > 0;
	return !!st.done[k(s, step)];
}

const complete = (s: Scene) => steps(s).every((step) => stepDone(s, step));
const available = (s: Scene) => !s.apres || complete(byId(s.apres));
const started = (s: Scene) => steps(s).some((step) => stepDone(s, step));
/** Dernière étape accessible : la première non terminée. */
const reach = (s: Scene) => {
	const list = steps(s);
	const i = list.findIndex((step) => !stepDone(s, step));
	return i === -1 ? list.length - 1 : i;
};

const sequences = () => data.scenes.filter((s) => s.type === 'sequence');
const mainPath = () => data.scenes.filter((s) => s.type !== 'hors-piste');
const horsPistes = () => data.scenes.filter((s) => s.type === 'hors-piste');
const badgeHorsPiste = () => horsPistes().some(complete);
const badgeFinal = () => sequences().every(complete) && store.get().fins.length > 0;

function sceneLabel(s: Scene) {
	if (s.type === 'prologue') return 'Prologue';
	if (s.type === 'epilogue') return 'Épilogue';
	if (s.type === 'hors-piste') return `Hors-piste ${s.numero}`;
	return `Séquence ${s.numero}`;
}

/* ---------- Suivi (SCORM, si une plateforme est là) ---------- */

let saveTimer: number | undefined;
function report() {
	const main = mainPath();
	const done = main.filter(complete).length;
	// Score : les épreuves du parcours principal. Les accroches se jouent
	// « avant toute lecture, sans note » et les hors-pistes sont facultatifs.
	let raw = 0;
	let max = 0;
	const answers = store.get().answers;
	for (const s of main) {
		for (const step of steps(s)) {
			const a = step.kind === 'epreuve' && step.key !== 'accroche' ? answers[k(s, step)] : null;
			if (a?.score) {
				raw += a.score.raw;
				max += a.score.max;
			}
		}
	}
	tracker.report({ progress: done / main.length, completed: badgeFinal(), score: max ? { raw, max } : undefined });
	clearTimeout(saveTimer);
	saveTimer = window.setTimeout(() => tracker.save(store.serialize()), 800);
}

/* ---------- Éléments communs ---------- */

const app = () => document.getElementById('main')!;

function show(...nodes: (Node | null | false)[]) {
	const main = app();
	main.replaceChildren(...(nodes.filter(Boolean) as Node[]));
	window.scrollTo({ top: 0 });
	const focus = main.querySelector<HTMLElement>('[data-focus]') ?? main.querySelector<HTMLElement>('h1, h2');
	if (focus) {
		focus.tabIndex = -1;
		focus.focus({ preventScroll: true });
	}
	updateNav();
}

function link(href: string, label: string | Node, cls = 'btn') {
	return h('a', { href, class: cls }, label);
}

function appel(htmlText: string) {
	return h(
		'aside',
		{ class: 'appel', 'aria-label': 'Aller plus loin' },
		h('p', { class: 'appel-title' }, 'Aller plus loin'),
		h('div', { html: htmlText }),
		CONTACT_URL ? h('p', {}, link(CONTACT_URL, 'Prendre contact', 'btn btn-small')) : null,
	);
}

function replique(htmlText: string, cls = '') {
	return h('blockquote', { class: `replique ${cls}` }, h('p', { html: htmlText }));
}

function billetLink(s: Scene) {
	if (!s.billet) return null;
	return h(
		'p',
		{ class: 'billet' },
		'Billet source : ',
		h('a', { href: s.billet.url, target: '_blank', rel: 'noopener' }, s.billet.titre),
		` (${s.billet.date})`,
		s.billet.fraicheur ? h('span', { class: 'fraicheur' }, ` · ${s.billet.fraicheur}`) : null,
	);
}

function carteView(s: Scene, earned: boolean, big = false) {
	if (!s.carte) return null;
	const title = `${sceneLabel(s)} · ${s.titre}`;
	if (!earned) {
		return h('div', { class: 'carte carte-vide' }, glyphe(s.id, 'glyphe carte-glyphe'), h('span', { class: 'carte-num' }, title), h('span', {}, 'Carte à gagner'));
	}
	return h(
		'button',
		{
			type: 'button',
			class: `carte ${big ? 'carte-big' : ''}`,
			'aria-pressed': 'false',
			onclick: (ev: Event) => {
				const b = ev.currentTarget as HTMLElement;
				const on = b.getAttribute('aria-pressed') !== 'true';
				b.setAttribute('aria-pressed', String(on));
				flipFaces(b, on);
			},
		},
		h(
			'span',
			{ class: 'face recto' },
			glyphe(s.id, 'glyphe carte-glyphe'),
			h('span', { class: 'carte-num' }, title),
			h('strong', { class: 'carte-titre' }, s.titre),
			h('span', { class: 'carte-idee', html: s.carte.recto }),
			h('span', { class: 'carte-hint' }, h('span', { 'aria-hidden': 'true' }, 'Retourner ↻'), h('span', { class: 'sr-only' }, 'Carte à retourner')),
		),
		h('span', { class: 'face verso', 'aria-hidden': 'true' }, h('span', { class: 'carte-num' }, 'Ce que la copie sait désormais'), h('span', { class: 'carte-copie', html: s.carte.verso })),
	);
}

/* ---------- Carnet ---------- */

/** Barre de navigation de la scène affichée, à rafraîchir quand la note du
 *  carnet termine la scène (lien vers la séquence suivante). */
let refreshSceneNav: (() => void) | null = null;

function carnetField(s: Scene, compact = false) {
	const id = `carnet-${s.id}`;
	const status = h('p', { class: 'hint', 'aria-live': 'polite' });
	let timer: number | undefined;
	const area = h('textarea', {
		id,
		rows: compact ? '4' : '6',
		oninput: (ev: Event) => {
			const value = (ev.target as HTMLTextAreaElement).value;
			clearTimeout(timer);
			status.textContent = 'Enregistrement…';
			timer = window.setTimeout(() => {
				const was = complete(s);
				store.update((st) => {
					st.carnet[s.id] = value;
				});
				status.textContent = 'Note enregistrée dans votre navigateur.';
				if (!was && complete(s)) {
					announce(s.carte ? `Carte « ${s.titre} » rangée dans le dossier.` : 'Scène terminée.');
					const box = document.querySelector('[data-fin-reward]');
					if (box) box.replaceWith(reward(s));
					updateNav();
					report();
					refreshSceneNav?.();
				}
			}, 400);
		},
	}) as HTMLTextAreaElement;
	area.value = store.get().carnet[s.id] ?? '';
	return h(
		'div',
		{ class: 'carnet-field' },
		h('label', { for: id, class: 'carnet-question', html: unwrap(s.carnet ?? '') }),
		area,
		status,
	);
}

function exportCarnet() {
	const st = store.get();
	const lines = ['# Carnet d’enquête · Copie conforme ?', '', `Exporté le ${new Date().toLocaleDateString('fr-FR')}.`, ''];
	for (const s of data.scenes.filter((x) => x.carnet)) {
		lines.push(`## ${sceneLabel(s)} · ${s.titre}`, '', `> ${plain(s.carnet!)}`, '', st.carnet[s.id]?.trim() || '(pas encore de note)', '');
	}
	const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
	const a = h('a', { href: URL.createObjectURL(blob), download: 'carnet-copie-conforme.md' }) as HTMLAnchorElement;
	document.body.append(a);
	a.click();
	setTimeout(() => {
		URL.revokeObjectURL(a.href);
		a.remove();
	}, 1000);
	announce('Carnet téléchargé.');
}

/* ---------- Vue : le dossier ---------- */

function statusOf(s: Scene): { label: string; cls: string } {
	if (complete(s)) return { label: 'Terminée', cls: 'done' };
	if (!available(s)) return { label: `S’ouvre après : ${sceneLabel(byId(s.apres!))}`, cls: 'locked' };
	if (started(s)) return { label: 'En cours', cls: 'current' };
	return { label: 'À faire', cls: 'todo' };
}

function sceneRow(s: Scene) {
	const st = statusOf(s);
	const body = [
		h('span', { class: 'row-num' }, glyphe(s.id, 'glyphe row-glyphe'), sceneLabel(s)),
		h('span', { class: 'row-title' }, s.titre),
		h('span', { class: 'row-meta' }, s.type === 'hors-piste' && s.apres && st.cls !== 'locked' ? `${s.duree} · après ${sceneLabel(byId(s.apres))}` : s.duree),
		h('span', { class: `status status-${st.cls}` }, st.label),
	];
	return h('li', { class: `parcours-row ${st.cls}` }, st.cls === 'locked' ? h('div', { class: 'row-inner', 'aria-disabled': 'true' }, body) : h('a', { class: 'row-inner', href: `#/s/${s.id}` }, body));
}

function nextScene(): Scene | undefined {
	return mainPath().find((s) => available(s) && !complete(s));
}

function viewDossier() {
	const next = nextScene();
	const anyStarted = data.scenes.some(started);
	const st = store.get();
	show(
		h(
			'section',
			{ class: 'hero' },
			h('p', { class: 'eyebrow' }, 'Serious game · autoformation'),
			h('h1', { 'data-focus': true }, 'Copie conforme ?', h('span', {}, 'Enquête sur une réponse d’IA')),
			// Synopsis repris du README du dépôt.
			h('p', { class: 'lede' }, 'Dimanche, 23 h 58. Deux minutes avant la fermeture du dépôt, la copie n° 17 arrive sur Moodle : un rapport de projet impeccable, douze références, pas une faute. Puis elle prend la parole. Elle connaît son texte mot pour mot, mais elle ne sait pas d’où elle vient. Et l’une de ses références n’existe pas.'),
			h(
				'div',
				{ class: 'ctas' },
				next
					? link(`#/s/${next.id}`, anyStarted ? `Reprendre : ${sceneLabel(next)} · ${next.titre}` : 'Commencer l’enquête', 'btn btn-primary')
					: link('#/bilan', 'Voir le dossier bouclé', 'btn btn-primary'),
				link('#/carnet', 'Le carnet d’enquête', 'btn'),
			),
		),
		h(
			'section',
			{ 'aria-labelledby': 'h-parcours' },
			avecAide(h('h2', { id: 'h-parcours' }, 'Le parcours'), 'parcours'),
			h('ol', { class: 'parcours rail' }, mainPath().map(sceneRow)),
			h('h3', { class: 'sub' }, 'Facultatif'),
			h('ul', { class: 'parcours branches' }, horsPistes().map(sceneRow)),
		),
		h(
			'section',
			{ 'aria-labelledby': 'h-cartes' },
			avecAide(h('h2', { id: 'h-cartes' }, 'Les cartes du dossier'), 'cartes', false),
			h('p', { class: 'hint' }, `${sequences().filter(complete).length} carte${sequences().filter(complete).length > 1 ? 's' : ''} sur ${sequences().length}. Une carte se gagne en terminant l’épreuve de la séquence et en écrivant sa note au carnet.`),
			h('ul', { class: 'cartes' }, sequences().map((s) => h('li', {}, carteView(s, complete(s))))),
		),
		h(
			'section',
			{ 'aria-labelledby': 'h-badges' },
			avecAide(h('h2', { id: 'h-badges' }, 'Les badges'), 'badges', false),
			h(
				'ul',
				{ class: 'badges' },
				h('li', { class: badgeHorsPiste() ? 'earned' : '' }, h('strong', {}, 'Hors-piste'), h('span', {}, badgeHorsPiste() ? 'Obtenu' : 'L’un des deux hors-pistes terminé')),
				h('li', { class: badgeFinal() ? 'earned' : '' }, h('strong', {}, 'Copie conforme ?'), h('span', {}, badgeFinal() ? 'Obtenu' : 'Les six cartes et l’entretien mené jusqu’à l’une des fins')),
			),
		),
		h(
			'section',
			{ class: 'tools', 'aria-label': 'Votre progression' },
			avecAide(h('p', { class: 'hint' }, 'Votre progression, vos réponses et vos notes restent dans ce navigateur. Rien n’est envoyé.'), 'donnees', false),
			h(
				'div',
				{ class: 'ctas' },
				h('button', { type: 'button', class: 'btn btn-quiet', onclick: exportCarnet }, 'Télécharger le carnet'),
				anyStarted || Object.keys(st.carnet).length
					? h(
							'button',
							{
								type: 'button',
								class: 'btn btn-quiet',
								onclick: () => {
									if (confirm('Recommencer l’enquête ? Vos réponses, vos notes et vos cartes seront effacées de ce navigateur.')) {
										store.reset();
										report();
										announce('Enquête remise à zéro.');
										render();
									}
								},
							},
							'Recommencer l’enquête',
						)
					: null,
			),
		),
	);
}

/* ---------- Vue : une scène ---------- */

/** Les aides d'une étape : ce qu'elle est, puis comment y répondre. */
function aideEtape(s: Scene, step: Step): AideId[] {
	switch (step.kind) {
		case 'scene':
			return ['scene'];
		case 'essentiel':
			return ['essentiel'];
		case 'mode':
			return ['mode'];
		case 'entretien':
			return ['entretien'];
		case 'fin':
			return [s.carte ? 'fin' : s.carnet ? 'fin-carnet' : 'denouement'];
		case 'epreuve': {
			const type = aideType(step.epreuve!);
			return step.key === 'accroche' ? ['accroche', ...type.filter((id) => id !== 'epreuve')] : type;
		}
	}
}

function stepper(s: Scene, list: Step[], current: number) {
	const max = reach(s);
	return h(
		'nav',
		{ class: 'stepper', 'aria-label': 'Étapes de la scène' },
		h(
			'ol',
			{},
			list.map((step, i) => {
				const done = stepDone(s, step);
				const label = h('span', { class: 'step-label', html: step.label });
				const sr = h('span', { class: 'sr-only' }, done ? ' (terminée)' : i === current ? ' (étape actuelle)' : '');
				const cls = `${done ? 'done' : ''} ${i === current ? 'current' : ''}`;
				if (i <= max && i !== current) return h('li', { class: cls }, h('a', { href: `#/s/${s.id}/${i + 1}` }, h('span', { class: 'dot', 'aria-hidden': 'true' }, done ? '✓' : String(i + 1)), label, sr));
				return h('li', { class: cls, 'aria-current': i === current ? 'step' : null }, h('span', { class: 'dot', 'aria-hidden': 'true' }, done ? '✓' : String(i + 1)), label, sr);
			}),
		),
	);
}

function reward(s: Scene) {
	const earned = complete(s);
	if (!s.carte) {
		return h('div', { 'data-fin-reward': true }, earned ? h('p', { class: 'reward' }, s.type === 'hors-piste' ? 'Hors-piste terminé : le badge « Hors-piste » est à vous.' : 'Scène terminée.') : null);
	}
	return h(
		'div',
		{ class: 'reward-box', 'data-fin-reward': true },
		earned ? h('p', { class: 'reward' }, `Carte gagnée : « ${s.titre} », rangée dans votre dossier.`) : h('p', { class: 'hint' }, 'Écrivez votre note au carnet : la carte rejoindra votre dossier.'),
		carteView(s, earned, true),
	);
}

/** Ce que le joueur a produit dans la séquence et que la question du carnet
 *  lui demande de reprendre (par exemple le résultat de la fiche). */
function traces(s: Scene) {
	const answers = store.get().answers;
	const out: Node[] = [];
	s.epreuves.forEach((e, i) => {
		const a = answers[`${s.id}:e${i + 1}`];
		if (e.type === 'fiche' && a?.validated) {
			const oui = a.picks.filter((p: boolean) => p).length;
			out.push(h('p', { class: 'hint' }, `Votre fiche « ${plain(e.nom)} »${a.outil ? ` (${a.outil})` : ''} : vous savez répondre à ${oui} question${oui > 1 ? 's' : ''} sur ${e.questions.length}.`));
		}
	});
	return out.length ? out : null;
}

function finStep(s: Scene) {
	const parts: (Node | null)[] = [];
	if (s.denouement) parts.push(replique(s.denouement));
	if (s.carnet) parts.push(h('section', { class: 'carnet', 'aria-label': 'Carnet d’enquête' }, h('h3', { class: 'sub' }, 'Le carnet d’enquête · Et dans mon cours ?'), traces(s), carnetField(s)));
	parts.push(reward(s));
	if (s.appel) parts.push(appel(s.appel));
	if (s.billet) parts.push(h('p', { class: 'billet' }, 'Pour aller au fond : ', h('a', { href: s.billet.url, target: '_blank', rel: 'noopener' }, `lire le billet « ${s.billet.titre} »`), ` (${s.billet.date}).`));
	if (s.transition) parts.push(replique(s.transition, 'transition'));
	if (s.mentionFinale) parts.push(h('div', { class: 'mention', html: s.mentionFinale }));
	return parts;
}

function sceneStep(s: Scene) {
	const parts: (Node | null)[] = [];
	if (s.type === 'epilogue') {
		const prologue = data.scenes.find((x) => x.type === 'prologue');
		const a = prologue && store.get().answers[`${prologue.id}:accroche`];
		if (prologue?.accroche?.type === 'sondage' && a && typeof a.choice === 'number') {
			parts.push(h('p', { class: 'rappel' }, 'Au prologue, votre premier réflexe : ', h('strong', { html: unwrap(prologue.accroche.options[a.choice]) }), '.'));
		}
	}
	for (const b of s.scene) parts.push(b.kind === 'replique' ? replique(b.html) : h('p', { class: 'didascalie', html: b.html }));
	return parts;
}

/* ---------- L'entretien (épilogue) ---------- */

function entretienStep(s: Scene, onChange: () => void) {
	const ent = s.entretien!;
	const root = h('div', { class: 'entretien' });
	type Line = { who: 'vous' | 'etudiant' | 'note' | 'revele' | 'didascalie'; html: string };
	let log: Line[] = [];
	let node: 'n1' | 'apres-a' | 'apres-b' | 'apres-c' | 'n2' | 'fin' = 'n1';
	let angle = 0;
	let fin: FinId | null = null;

	const say = (who: Line['who'], htmlText: string) => log.push({ who, html: htmlText });
	const end = (f: FinId) => {
		fin = f;
		node = 'fin';
		store.update((st) => {
			if (!st.fins.includes(f)) st.fins.push(f);
			st.fin = f;
		});
		report();
		onChange();
		announce(plain(ent.fins[f].titre));
	};

	const draw = () => {
		const transcript = h(
			'ol',
			{ class: 'transcript', 'aria-label': 'L’entretien' },
			log.map((l) =>
				h(
					'li',
					{ class: `line line-${l.who}` },
					l.who === 'didascalie' ? null : h('span', { class: 'who' }, l.who === 'vous' ? 'Vous' : l.who === 'etudiant' ? 'L’étudiant·e' : l.who === 'revele' ? 'Ce que l’angle révèle' : 'Retour'),
					h('div', { html: l.html }),
				),
			),
		);
		const actions = h('div', { class: 'choices-list' });
		const opt = (label: string | Node, fn: () => void, primary = false) =>
			actions.append(
				h('button', {
					type: 'button',
					class: `btn ${primary ? 'btn-primary' : ''}`,
					onclick: () => {
						fn();
						draw();
						(root.querySelector('.transcript li:last-child') as HTMLElement | null)?.setAttribute('tabindex', '-1');
						(root.querySelector('.prompt') as HTMLElement | null)?.focus();
					},
				}, label),
			);
		let prompt: Node | null = null;

		if (node === 'n1') {
			prompt = h('p', { class: 'prompt', tabindex: '-1' }, ent.question1);
			ent.choix.forEach((c, i) =>
				opt(h('span', { html: unwrap(c.html) }), () => {
					say('vous', c.html);
					say('etudiant', c.reponse);
					say('note', c.feedback);
					node = c.suite === 'noeud2' ? 'apres-c' : c.suite === 'insister' ? 'apres-b' : 'apres-a';
				}),
			);
		} else if (node === 'apres-a') {
			prompt = h('p', { class: 'prompt', tabindex: '-1' }, 'Que faites-vous ?');
			opt('Reprendre autrement', () => (node = 'n1'));
		} else if (node === 'apres-b') {
			prompt = h('p', { class: 'prompt', tabindex: '-1' }, 'Que faites-vous ?');
			opt('Insister', () => {
				say('didascalie', 'Vous insistez.');
				end('proces');
			});
			opt('Changer d’approche', () => (node = 'n1'));
		} else if (node === 'apres-c') {
			prompt = h('p', { class: 'prompt', tabindex: '-1' }, ent.question2);
			opt(h('span', {}, 'Interroger : ', h('span', { html: unwrap(ent.angles[0].html) })), () => ask(0), true);
		} else if (node === 'n2') {
			prompt = h('p', { class: 'prompt', tabindex: '-1' }, angle < ent.angles.length ? 'Poser la question suivante, ou conclure ?' : 'Les trois angles sont explorés.');
			if (angle < ent.angles.length) opt(h('span', {}, 'Interroger : ', h('span', { html: unwrap(ent.angles[angle].html) })), () => ask(angle), true);
			opt('Conclure l’entretien', () => end(angle >= ent.angles.length ? 'complete' : 'partielle'));
		} else if (node === 'fin' && fin) {
			const f = ent.fins[fin];
			prompt = h(
				'div',
				{ class: `fin fin-${fin} prompt`, tabindex: '-1' },
				h('p', { class: 'fin-titre', html: unwrap(f.titre) }),
				h('blockquote', { class: 'replique' }, h('p', { html: f.texte })),
				h('div', { class: 'fin-question', html: ent.question }),
			);
			opt('Rejouer l’entretien', () => {
				log = [];
				node = 'n1';
				angle = 0;
				fin = null;
			});
		}

		const fins = store.get().fins;
		const kids: Node[] = [log.length ? transcript : h('p', { class: 'hint' }, 'Dix minutes pour présenter le rapport. Vous menez l’entretien ; il se rejoue autant que vous voulez.')];
		// Dès que l'entretien porte sur le rapport, la copie se découvre partie par partie.
		if (node === 'apres-c' || node === 'n2' || (node === 'fin' && fin !== 'proces')) kids.push(copieDiagnostic(ent.angles, angle));
		if (prompt) kids.push(prompt);
		kids.push(actions);
		if (fins.length) kids.push(h('p', { class: 'hint' }, `Fins déjà atteintes : ${fins.map((f) => plain(ent.fins[f].titre)).join(', ')}.`));
		root.replaceChildren(...kids);
	};

	function ask(i: number) {
		say('vous', ent.angles[i].html);
		say('etudiant', ent.angles[i].reponse);
		say('revele', ent.angles[i].revele);
		angle = i + 1;
		node = 'n2';
	}

	draw();
	return root;
}

function viewScene(s: Scene, n: number | null) {
	if (!available(s)) {
		location.hash = '#/';
		announce(`${sceneLabel(s)} n’est pas encore ouverte.`);
		return;
	}
	const list = steps(s);
	const max = reach(s);
	const current = n == null ? max : Math.min(Math.max(n - 1, 0), max);
	const step = list[current];
	const key = k(s, step);
	const nav = h('div', { class: 'step-nav' });

	const markViewed = () => {
		if (!store.get().done[key]) {
			store.update((st) => {
				st.done[key] = true;
			});
			report();
		}
	};

	const refreshNav = () => {
		nav.replaceChildren();
		const why = step.kind === 'entretien' ? 'Pour continuer, menez l’entretien jusqu’à l’une des fins.' : step.kind === 'epreuve' ? pourContinuer(step.epreuve!) : '';
		if (current > 0) nav.append(link(`#/s/${s.id}/${current}`, '← Étape précédente', 'btn btn-quiet'));
		const viewOnly = step.kind === 'scene' || step.kind === 'essentiel' || step.kind === 'mode' || (step.kind === 'epreuve' && doneOnView(step.epreuve!));
		const done = viewOnly || stepDone(s, step);
		if (current < list.length - 1) {
			const next = h(
				'a',
				{
					href: `#/s/${s.id}/${current + 2}`,
					class: `btn btn-primary ${done ? '' : 'is-disabled'}`,
					'aria-disabled': done ? null : 'true',
					'aria-describedby': done ? null : 'nav-why',
					onclick: (ev: Event) => {
						if (!done) {
							ev.preventDefault();
							announce(why);
							return;
						}
						if (viewOnly) markViewed();
					},
				},
				'Continuer →',
			);
			nav.append(next);
			if (!done && why) nav.append(h('p', { class: 'hint nav-why', id: 'nav-why' }, why));
		} else {
			if (step.kind === 'fin' && !s.carnet) markViewed();
			const following = data.scenes.find((x) => x.apres === s.id && x.type !== 'hors-piste');
			const side = data.scenes.filter((x) => x.apres === s.id && x.type === 'hors-piste');
			if (s.type === 'epilogue') nav.append(link('#/bilan', 'Voir le dossier bouclé →', 'btn btn-primary'));
			else if (following && complete(s)) nav.append(link(`#/s/${following.id}`, `${sceneLabel(following)} · ${following.titre} →`, 'btn btn-primary'));
			nav.append(link('#/', 'Retour au dossier', 'btn btn-quiet'));
			if (side.length && complete(s)) {
				nav.append(h('p', { class: 'hint side-open' }, `Ouvert : `, side.map((x, i) => [i ? ', ' : '', h('a', { href: `#/s/${x.id}` }, `${sceneLabel(x)} · ${x.titre}`)]), ' (facultatif).'));
			}
		}
	};

	refreshSceneNav = refreshNav;
	let body: (Node | null)[] = [];
	switch (step.kind) {
		case 'scene':
			body = sceneStep(s);
			break;
		case 'essentiel':
			body = [
				h('div', { class: 'essentiel', html: s.essentiel! }),
				s.audio
					? h(
							'details',
							{ class: 'audio-script' },
							h('summary', {}, h('span', { class: 'as-titre' }, 'La version audio'), h('span', { class: 'as-etat' }, 'enregistrement à venir · lire le script')),
							h('div', { class: 'as-texte', html: s.audio }),
						)
					: null,
				billetLink(s),
			];
			break;
		case 'mode':
			body = [h('div', { class: 'mode', html: s.modeEmploi! })];
			break;
		case 'epreuve': {
			const e = step.epreuve!;
			body = [
				renderEpreuve(e, {
					key,
					get answer() {
						return store.get().answers[key];
					},
					rappel: e.type === 'frise-ordre' ? s.billet?.fraicheur : undefined,
					save(answer, done) {
						const was = complete(s);
						store.update((st) => {
							if (answer === undefined) delete st.answers[key];
							else st.answers[key] = answer;
							if (done) st.done[key] = true;
						});
						report();
						refreshNav();
						updateStepper();
						if (!was && complete(s)) announce('Scène terminée.');
					},
				}),
			];
			break;
		}
		case 'entretien':
			body = [entretienStep(s, () => (refreshNav(), updateStepper()))];
			break;
		case 'fin':
			body = finStep(s);
			break;
	}

	const header = h(
		'header',
		{ class: 'scene-head' },
		h('p', { class: 'eyebrow' }, glyphe(s.id, 'glyphe eyebrow-glyphe'), `${sceneLabel(s)}${s.duree ? ` · ${s.duree}` : ''}`),
		h('h1', {}, s.titre),
		s.theme ? h('div', { class: 'theme', html: s.theme }) : null,
	);
	let stepperEl = stepper(s, list, current);
	const stepperBox = avecAide(stepperEl, 'etapes', false);
	stepperBox.classList.add('stepper-box');
	const updateStepper = () => {
		const fresh = stepper(s, list, current);
		stepperEl.replaceWith(fresh);
		stepperEl = fresh;
	};
	const title = h('h2', { class: 'step-title', 'data-focus': true, html: step.kind === 'epreuve' && step.key === 'accroche' ? 'L’accroche' : step.label });
	const aides = aideEtape(s, step);
	const kind = step.kind === 'epreuve' ? (step.key === 'accroche' ? 'Avant toute lecture, sans note' : 'L’épreuve') : null;

	refreshNav();
	show(header, stepperBox, h('section', { class: `step step-${step.kind}` }, kind ? h('p', { class: 'step-kind' }, kind) : null, aides.length ? avecAide(title, aides) : title, ...body), nav);
}

/* ---------- Vue : le carnet ---------- */

function viewCarnet() {
	const scenes = data.scenes.filter((s) => s.carnet && (available(s) || store.get().carnet[s.id]));
	show(
		avecAide(h('h1', { 'data-focus': true }, 'Le carnet d’enquête'), 'carnet'),
		h('p', { class: 'lede' }, 'Une note par séquence : ce que la notion change pour votre enseignement. Le carnet reste dans ce navigateur ; téléchargez-le pour le garder.'),
		h('div', { class: 'ctas' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: exportCarnet }, 'Télécharger le carnet'), h('button', { type: 'button', class: 'btn btn-quiet', onclick: () => print() }, 'Imprimer')),
		...scenes.map((s) => h('section', { class: 'carnet-entry' }, h('h2', {}, `${sceneLabel(s)} · ${s.titre}`), carnetField(s, true))),
		scenes.length ? null : h('p', { class: 'hint' }, 'Les questions du carnet s’ouvrent avec les séquences.'),
	);
}

/* ---------- Vue : l'aide ---------- */

const allerA = (id: string) => (ev: Event) => {
	ev.preventDefault();
	const el = document.getElementById(id);
	el?.scrollIntoView();
	if (el) {
		el.tabIndex = -1;
		el.focus({ preventScroll: true });
	}
};

function viewAide() {
	show(
		h('h1', { 'data-focus': true }, 'Aide'),
		h('p', { class: 'lede' }, 'Comment se joue l’enquête, étape par étape. Dans le jeu, le bouton « ? » à côté d’un titre ouvre l’aide qui le concerne.'),
		h(
			'nav',
			{ class: 'aide-sommaire', 'aria-label': 'Sommaire de l’aide' },
			h(
				'ul',
				{},
				PAGE_AIDE.map((r, i) => h('li', {}, h('a', { href: '#/aide', onclick: allerA(`aide-r${i}`) }, r.titre))),
				h('li', {}, h('a', { href: '#/aide', onclick: allerA('aide-clavier') }, 'Au clavier')),
			),
		),
		...PAGE_AIDE.map((r, i) =>
			h(
				'section',
				{ class: 'aide-rubrique', 'aria-labelledby': `aide-r${i}` },
				h('h2', { id: `aide-r${i}` }, r.titre),
				r.ids.map((id) => h('div', { class: 'aide-item' }, h('h3', {}, AIDES[id].titre), aideTexte(id))),
			),
		),
		h('section', { class: 'aide-rubrique', 'aria-labelledby': 'aide-clavier' }, h('h2', { id: 'aide-clavier' }, 'Au clavier'), h('ul', { class: 'plain-list' }, CLAVIER.map((t) => h('li', { html: t })))),
		h(
			'section',
			{ class: 'aide-rubrique', 'aria-labelledby': 'aide-revoir' },
			h('h2', { id: 'aide-revoir' }, 'Les aides au fil du jeu'),
			h('p', {}, 'Chaque aide s’ouvre d’office la première fois, puis reste repliée. Pour les retrouver ouvertes à leur prochaine apparition :'),
			h('button', { type: 'button', class: 'btn', onclick: () => (revoirAides(), announce('Les aides se rouvriront au fil du jeu.')) }, 'Rouvrir les aides'),
			CONTACT_URL ? h('p', {}, 'Une question sur le jeu ou sur votre cours ? ', link(CONTACT_URL, 'Écrire au Pôle Accompagnement pédagogique', 'btn btn-small')) : null,
		),
		h('div', { class: 'ctas' }, link('#/', 'Retour au dossier', 'btn btn-primary')),
	);
}

/* ---------- Vue : le dossier bouclé ---------- */

function viewBilan() {
	const ent = data.scenes.find((s) => s.entretien)?.entretien;
	const st = store.get();
	const epilogue = data.scenes.find((s) => s.type === 'epilogue');
	show(
		h(
			'header',
			{ class: 'bilan-head' },
			h('p', { class: 'eyebrow' }, 'Copie conforme ? · Enquête sur une réponse d’IA'),
			h('h1', { 'data-focus': true }, badgeFinal() ? 'Le dossier est bouclé' : 'Le dossier en cours'),
			h('p', { class: 'lede' }, badgeFinal() ? 'Les six cartes et l’entretien : le badge « Copie conforme ? » est à vous. Cette page s’imprime comme fiche récapitulative.' : `${sequences().filter(complete).length} carte${sequences().filter(complete).length > 1 ? 's' : ''} sur ${sequences().length}. Le dossier se boucle avec les six cartes et l’entretien.`),
		),
		h(
			'ul',
			{ class: 'bilan-cartes' },
			sequences().map((s) =>
				h(
					'li',
					{ class: complete(s) ? 'earned' : 'missing' },
					glyphe(s.id, 'glyphe carte-glyphe'),
					h('span', { class: 'carte-num' }, `${sceneLabel(s)} · ${s.titre}`),
					complete(s) && s.carte ? [h('strong', { html: s.carte.recto }), h('span', { class: 'carte-copie', html: s.carte.verso })] : h('span', {}, 'Carte à gagner'),
				),
			),
		),
		ent && st.fins.length
			? h(
					'section',
					{},
					h('h2', {}, 'L’entretien'),
					h('p', {}, 'Fins atteintes : ', st.fins.map((f) => plain(ent.fins[f].titre)).join(', '), '.'),
					st.fins.includes('complete') ? copieDiagnostic(ent.angles, ent.angles.length) : null,
					h('div', { class: 'fin-question', html: ent.question }),
				)
			: null,
		epilogue && st.carnet[epilogue.id]?.trim()
			? h('section', {}, h('h2', {}, 'Ma modification de consigne'), h('blockquote', { class: 'note-carnet' }, h('p', {}, st.carnet[epilogue.id])))
			: null,
		epilogue?.appel ? appel(epilogue.appel) : null,
		h('div', { class: 'ctas no-print' }, h('button', { type: 'button', class: 'btn btn-primary', onclick: () => print() }, 'Imprimer la fiche'), link('#/carnet', 'Le carnet d’enquête', 'btn'), link('#/', 'Retour au dossier', 'btn btn-quiet')),
	);
}

/* ---------- Navigation ---------- */

function updateNav() {
	const route = location.hash.replace(/^#\/?/, '').split('/')[0] || 'dossier';
	document.querySelectorAll<HTMLAnchorElement>('.topnav a[data-route]').forEach((a) => {
		if (a.dataset.route === route || (route === 's' && a.dataset.route === 'dossier')) a.setAttribute('aria-current', 'page');
		else a.removeAttribute('aria-current');
	});
	const count = document.getElementById('cartes-count');
	if (count) count.textContent = `${sequences().filter(complete).length}/${sequences().length}`;
}

function render() {
	const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
	if (parts[0] === 's' && parts[1]) {
		const s = data.scenes.find((x) => x.id === parts[1]);
		if (s) return viewScene(s, parts[2] ? Number(parts[2]) : null);
	}
	if (parts[0] === 'carnet') return viewCarnet();
	if (parts[0] === 'bilan') return viewBilan();
	if (parts[0] === 'aide') return viewAide();
	viewDossier();
}

function shell(encart: string | undefined) {
	const root = document.getElementById('app')!;
	root.replaceChildren(
		h('a', { href: '#main', class: 'skip', onclick: (e: Event) => (e.preventDefault(), app().focus()) }, 'Aller au contenu'),
		h(
			'header',
			{ class: 'topbar' },
			h('a', { href: '#/', class: 'brand' }, 'Copie conforme ?'),
			h(
				'nav',
				{ class: 'topnav', 'aria-label': 'Le jeu' },
				h('a', { href: '#/', 'data-route': 'dossier' }, 'Le dossier ', h('span', { id: 'cartes-count', class: 'count', 'aria-label': 'cartes gagnées' })),
				h('a', { href: '#/carnet', 'data-route': 'carnet' }, 'Le carnet'),
				h('a', { href: '#/aide', 'data-route': 'aide' }, 'Aide'),
				h('a', { href: siteUrl, class: 'site-link' }, 'Le site du projet'),
			),
		),
		h('main', { id: 'main', tabindex: '-1' }),
		h(
			'footer',
			{ class: 'footer' },
			encart ? h('div', { class: 'encart' }, h('span', { html: unwrap(encart) }), CONTACT_URL ? [' ', link(CONTACT_URL, 'Écrire', 'btn btn-small')] : null) : null,
			h('p', { class: 'credits' }, 'Version web 0.1 · JEDI-OpenLab · textes sous licence CC BY 4.0, code sous licence MIT'),
		),
		h('div', { id: 'announce', class: 'sr-only', 'aria-live': 'polite', role: 'status' }),
	);
}

export function boot() {
	const el = document.getElementById('game-data');
	if (!el) return;
	data = JSON.parse(el.textContent || '{}');
	siteUrl = document.getElementById('app')?.dataset.site ?? '/';
	tracker = connect();
	store.load(tracker.restore());
	shell(data.scenes.find((s) => s.encart)?.encart);
	window.addEventListener('hashchange', render);
	window.addEventListener('pagehide', () => {
		tracker.save(store.serialize());
		tracker.finish();
	});
	render();
	report();
}
