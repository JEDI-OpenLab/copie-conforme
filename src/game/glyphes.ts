// Les glyphes des séquences : un petit dessin au trait par scène, qui reprend
// le modèle central de la séquence (huit dimensions, cinq étages, ordres de
// grandeur, strates de matière, motif répété, quatre efforts). Ils servent de
// repère visuel d'un écran à l'autre : dossier, cartes, en-têtes, site.
// Données pures (chaînes SVG), partagées par le jeu et les pages Astro.

const path = (d: string) => `<path d="${d}"/>`;
const rect = (x: number, y: number, w: number, hh: number, rx = 0.8, extra = '') =>
	`<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${rx}"${extra}/>`;
const circle = (cx: number, cy: number, r: number, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}"${extra}/>`;
const fill = ' fill="currentColor" stroke="none"';

// Huit cellules, quatre par deux
const grille = [2.4, 7.6, 12.8, 18].flatMap((x) => [7.6, 12.8].map((y) => rect(x, y, 3.6, 3.6))).join('');

// Cinq étages sous l'écran : seul le premier se voit
const chaine = [3.6, 7.2, 10.8, 14.4, 18].map((y, i) => rect(4, y, 16, 2.4, 0.8, i === 0 ? fill : '')).join('');

// Des ordres de grandeur posés sur une même ligne
const poids =
	path('M2 19.75H22') + circle(3, 18, 1) + circle(6.6, 17.4, 1.6) + circle(11.2, 16.4, 2.6) + circle(18, 15, 4);

// Des strates de matière
const vague = (y: number) => path(`M3 ${y}c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0`);
const matiere = vague(7.5) + vague(12) + vague(16.5);

// Un même motif à chaque étage
const losange = (x: number, y: number) => path(`M${x} ${y - 1.7}l1.7 1.7-1.7 1.7-1.7-1.7z`);
const motif = [6.5, 12, 17.5].flatMap((y) => [6, 12, 18].map((x) => losange(x, y))).join('');

// Quatre efforts autour de l'apprenant
const effort =
	path('M19.97 12.7A8 8 0 0 1 12.7 19.97') +
	path('M11.3 19.97A8 8 0 0 1 4.03 12.7') +
	path('M4.03 11.3A8 8 0 0 1 11.3 4.03') +
	path('M12.7 4.03A8 8 0 0 1 19.97 11.3') +
	circle(12, 12, 1.6, fill);

// La copie, coin corné
const copie = path('M7 3h7l4 4v14H7z') + path('M14 3v4h4') + path('M9.5 12h6M9.5 15h6M9.5 18h3.5');

// L'entretien : deux voix
const entretien =
	path('M4 4.5h9a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2H8.5L5.5 15.5v-2.5H4a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2z') +
	path('M17.5 9H20a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-1.5V20l-3-2.5H12a2 2 0 0 1-2-2V15');

// Deux étudiants, A et B
const presentiel = circle(8, 8.5, 2.5) + circle(16, 8.5, 2.5) + path('M3.5 19a4.5 4.5 0 0 1 9 0M11.5 19a4.5 4.5 0 0 1 9 0');

// Un corpus restreint, et rien au-dehors
const souveraine =
	circle(12, 12, 9.5, ' stroke-dasharray="2 2.6"') +
	path('M7 8.5c1.7-.6 3.3-.6 5 .4 1.7-1 3.3-1 5-.4v7c-1.7-.6-3.3-.6-5 .4-1.7-1-3.3-1-5-.4zM12 8.9v7.4');

export const GLYPHES: Record<string, string> = {
	prologue: copie,
	grille,
	chaine,
	poids,
	matiere,
	motif,
	effort,
	epilogue: entretien,
	'hors-piste-a': presentiel,
	'hors-piste-b': souveraine,
};

/** Le glyphe d'une scène, en SVG décoratif (masqué aux lecteurs d'écran). */
export function glypheSvg(id: string, cls = 'glyphe'): string {
	const g = GLYPHES[id];
	if (!g) return '';
	return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${g}</svg>`;
}
