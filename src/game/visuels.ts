// Les visuels du jeu. Ils ne disent rien de plus que les textes des séquences :
// ils mettent en forme ce que la correction contient déjà (un ordre de
// grandeur, un classement, une calibration, une chronologie, un diagnostic),
// pour que la structure se voie d'un coup d'œil. Tout est en HTML et CSS,
// lisible par les lecteurs d'écran ; les tracés décoratifs sont masqués.
import { h, plain, unwrap } from './dom';
import { glypheSvg } from './glyphes';

const NB = ' ';
const OK = '✓';
const KO = '✗';

/** Glyphe d'une scène, en élément DOM. */
export function glyphe(id: string, cls = 'glyphe'): Node | null {
	const svg = glypheSvg(id, cls);
	if (!svg) return null;
	const t = document.createElement('template');
	t.innerHTML = svg;
	return t.content.firstChild;
}

/** Déclenche l'animation d'entrée au prochain rendu (rien si l'élément est retiré). */
function entree(el: HTMLElement) {
	el.classList.add('v-pre');
	requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('v-pre')));
	return el;
}

/* ---------- Échelle logarithmique (« La balance ») ---------- */

type Mesure = { lo: number; hi: number; ouvert: boolean };

const nombre = (s: string) => Number(s.replace(/[\s  ]/g, '').replace(',', '.'));
const NUM = '(\\d[\\d\\s\\u00a0\\u202f]*(?:,\\d+)?)';

/** « environ 0,05 Wh », « 0,3 à 0,4 Wh », « plus de 415 Wh » → valeurs en Wh. */
export function mesure(texte: string): Mesure | null {
	const unite = texte.match(/\b(kWh|mWh|Wh)\b/);
	if (!unite) return null;
	const f = unite[1] === 'kWh' ? 1000 : unite[1] === 'mWh' ? 0.001 : 1;
	const plage = texte.match(new RegExp(`${NUM}\\s*à\\s*${NUM}`));
	if (plage) return { lo: nombre(plage[1]) * f, hi: nombre(plage[2]) * f, ouvert: false };
	const plus = texte.match(new RegExp(`plus de\\s*${NUM}`));
	if (plus) return { lo: nombre(plus[1]) * f, hi: nombre(plus[1]) * f, ouvert: true };
	const seul = texte.match(new RegExp(NUM));
	if (seul) return { lo: nombre(seul[1]) * f, hi: nombre(seul[1]) * f, ouvert: false };
	return null;
}

const decade = (k: number) => (k < 0 ? `0,${'0'.repeat(-k - 1)}1` : (10 ** k).toLocaleString('fr-FR'));

/**
 * Les éléments d'une épreuve « ordre » placés sur une échelle logarithmique,
 * quand chaque valeur révélée est une quantité d'énergie. Sinon : null.
 */
export function echelle(titre: string, items: { html: string; reveal: string }[]): HTMLElement | null {
	const vals = items.map((it) => mesure(plain(it.reveal)));
	if (vals.length < 2 || vals.some((v) => !v || !(v.lo > 0))) return null;
	const ms = vals as Mesure[];
	const min = Math.floor(Math.log10(Math.min(...ms.map((m) => m.lo))));
	const max = Math.ceil(Math.log10(Math.max(...ms.map((m) => m.hi)))) + (ms.some((m) => m.ouvert) ? 1 : 0);
	const n = max - min;
	const pos = (v: number) => `${((Math.log10(v) - min) / n) * 100}%`;

	const rows = items.map((it, i) => {
		const m = ms[i];
		const cls = m.ouvert ? 'ouvert' : m.hi > m.lo ? 'plage' : 'point';
		return h(
			'li',
			{ class: 'e-row', style: `--a: ${pos(m.lo)}; --b: ${pos(m.hi)}; --i: ${i}` },
			h('span', { class: 'e-label', html: unwrap(it.html) }),
			h('span', { class: 'e-track', 'aria-hidden': 'true' }, h('span', { class: `e-mark ${cls}` })),
			h('span', { class: 'e-val', html: unwrap(it.reveal) }),
		);
	});
	const ticks = Array.from({ length: n + 1 }, (_, j) =>
		h('span', { class: 'e-tick', style: `--t: ${(j / n) * 100}%` }, decade(min + j)),
	);
	return entree(
		h(
			'figure',
			{ class: 'visuel echelle', style: `--n: ${n}` },
			h('figcaption', {}, h('strong', { html: unwrap(titre) }), h('span', {}, `Échelle logarithmique${NB}: chaque graduation multiplie par dix.`)),
			h('ol', { class: 'e-rows' }, rows),
			h('div', { class: 'e-axis', 'aria-hidden': 'true' }, h('span', {}), h('span', { class: 'e-ticks' }, ticks), h('span', { class: 'e-unit' }, 'wattheures')),
		),
	);
}

/* ---------- Planche de correction (classements par catégorie) ---------- */

/** Épreuves dont les catégories sont des étages superposés. */
const ETAGES = new Set(['chaine:e1']);

/**
 * La correction d'un classement, rangée par catégorie : chaque élément à sa
 * place, avec le choix du joueur quand il diffère. Les étages de la chaîne se
 * lisent de haut en bas, de l'écran vers ce qui est dessous.
 */
export function planche(
	key: string,
	options: string[],
	items: { html: string; correct: number; feedback: string }[],
	picks: (number | null)[],
): HTMLElement {
	const etages = ETAGES.has(key);
	const cols = options.map((o, oi) => {
		const membres = items.map((it, i) => ({ it, i })).filter(({ it }) => it.correct === oi);
		return h(
			'section',
			{ class: 'pl-col', style: `--i: ${oi}`, 'aria-label': o },
			h('h4', { class: 'pl-titre' }, etages ? h('span', { class: 'pl-num', 'aria-hidden': 'true' }, String(oi + 1)) : null, o),
			h(
				'ul',
				{ class: 'pl-items' },
				membres.map(({ it, i }) => {
					const p = picks[i];
					const good = p === it.correct;
					return h(
						'li',
						{ class: good ? 'ok' : 'ko' },
						h('span', { class: 'mark', 'aria-hidden': 'true' }, good ? OK : KO),
						h(
							'span',
							{ class: 'pl-corps' },
							h('span', { html: unwrap(it.html) }),
							good ? h('span', { class: 'sr-only' }, ' (juste)') : h('span', { class: 'pl-vous' }, `Votre choix${NB}: ${options[p ?? -1] ?? '?'}`),
							it.feedback ? h('span', { class: 'pl-fb', html: unwrap(it.feedback) }) : null,
						),
					);
				}),
			),
		);
	});
	return entree(
		h(
			'div',
			{ class: `visuel planche ${etages ? 'etages' : ''}`, style: `--cols: ${options.length}`, role: 'group', 'aria-label': 'La correction, rangée par catégorie' },
			etages ? h('p', { class: 'pl-axe', 'aria-hidden': 'true' }, 'L’écran', h('span', {}), 'Ce qui est dessous') : null,
			h('div', { class: 'pl-grille' }, cols),
		),
	);
}

/* ---------- Calibration (vrai ou faux, avec certitude) ---------- */

/**
 * Où tombent les réponses du joueur : certitude (forte, moyenne, faible) et
 * justesse. La case « certitude forte, réponse fausse » est celle que le
 * feedback de la séquence désigne.
 */
export function calibration(
	niveaux: string[],
	gain: number[],
	perte: number[],
	items: { vrai: boolean }[],
	picks: { v: boolean | null; c: number | null }[],
	note?: string,
): HTMLElement {
	const cellule = (c: number, juste: boolean) => {
		const ids = items.map((it, i) => i).filter((i) => picks[i].c === c && (picks[i].v === items[i].vrai) === juste);
		const pts = juste ? gain[c] : perte[c];
		const alerte = !juste && c === niveaux.length - 1;
		return h(
			'td',
			{ class: `${juste ? 'ok' : 'ko'} ${ids.length ? 'pleine' : 'vide'} ${alerte ? 'alerte' : ''}` },
			h(
				'span',
				{ class: 'c-dots' },
				ids.length ? ids.map((i) => h('span', { class: 'c-dot' }, h('span', { class: 'sr-only' }, 'affirmation '), String(i + 1))) : h('span', { class: 'sr-only' }, 'aucune'),
			),
			h('span', { class: 'c-pts' }, `${pts > 0 ? '+' : pts < 0 ? '−' : ''}${Math.abs(pts)} par réponse`),
			alerte && note ? h('span', { class: 'c-note' }, note) : null,
		);
	};
	const ordre = niveaux.map((_, c) => c).reverse(); // forte en haut
	return entree(
		h(
			'figure',
			{ class: 'visuel calib' },
			h('figcaption', {}, h('strong', {}, 'Votre calibration'), h('span', {}, 'Chaque numéro est une affirmation, placée selon votre certitude et votre réponse.')),
			h(
				'table',
				{},
				h('thead', {}, h('tr', {}, h('td', {}), h('th', { scope: 'col' }, 'Réponse juste'), h('th', { scope: 'col' }, 'Réponse fausse'))),
				h('tbody', {}, ordre.map((c) => h('tr', {}, h('th', { scope: 'row' }, `Certitude ${niveaux[c]}`), cellule(c, true), cellule(c, false)))),
			),
		),
	);
}

/* ---------- Frise chronologique ---------- */

/** La frise, avec l'année en repère à chaque changement d'année. */
export function frise(items: { date: string; html: string }[]): HTMLElement {
	let annee = '';
	return h(
		'ol',
		{ class: 'timeline frise' },
		items.map((it) => {
			const a = plain(it.date).match(/\b(19|20)\d{2}\b/)?.[0] ?? '';
			const nouvelle = a && a !== annee;
			if (a) annee = a;
			return h(
				'li',
				{ class: nouvelle ? 'an-nouveau' : '' },
				h('span', { class: 'an', 'aria-hidden': 'true' }, nouvelle ? a : ''),
				h('span', { class: 'jalon' }, h('span', { class: 'date', html: it.date }), h('span', { html: it.html })),
			);
		}),
	);
}

/* ---------- La copie, partie par partie (entretien) ---------- */

/**
 * La copie n° 17 découpée selon les angles de l'entretien : chaque angle
 * exploré révèle ce que la partie contient. À la fin complète, les trois.
 */
export function copieDiagnostic(angles: { html: string; revele: string }[], explores: number): HTMLElement {
	return h(
		'figure',
		{ class: 'visuel copie-diag', 'aria-label': 'La copie, partie par partie' },
		h(
			'div',
			{ class: 'cd-feuille' },
			h('p', { class: 'cd-entete' }, h('span', {}, 'Copie n°', NB, '17'), h('span', { class: 'cd-compte' }, `${explores} angle${explores > 1 ? 's' : ''} sur ${angles.length}`)),
			angles.map((a, i) => {
				const vu = i < explores;
				return h(
					'div',
					{ class: `cd-zone z${i} ${vu ? 'vue' : 'cachee'}` },
					h('span', { class: 'cd-nom', html: unwrap(a.html) }),
					vu ? h('span', { class: 'cd-revele', html: unwrap(a.revele) }) : h('span', { class: 'cd-revele' }, h('span', { 'aria-hidden': 'true' }, '?'), h('span', { class: 'sr-only' }, 'pas encore explorée')),
				);
			}),
		),
	);
}
