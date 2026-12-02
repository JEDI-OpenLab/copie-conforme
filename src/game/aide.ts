// Le bouton « ? » : déplie, sous un titre, l'aide contextuelle qui le concerne.
// Chaque aide s'ouvre d'office la première fois qu'on la rencontre, puis reste
// repliée : on la rouvre d'un clic. Ce souvenir est une préférence d'affichage,
// gardée à part de la progression (et donc hors du suivi SCORM).
import { h } from './dom';
import { AIDES, type AideId } from './aides';

const KEY = 'copie-conforme:aides-vues';

function vues(): Set<string> {
	try {
		return new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
	} catch {
		return new Set();
	}
}

function marquer(id: string) {
	try {
		const v = vues();
		if (v.has(id)) return;
		v.add(id);
		localStorage.setItem(KEY, JSON.stringify([...v]));
	} catch {
		/* stockage indisponible : l'aide se rouvrira, sans gravité */
	}
}

/** Oublie les aides déjà vues : elles se rouvriront d'office. */
export function revoirAides() {
	try {
		localStorage.removeItem(KEY);
	} catch {
		/* rien à faire */
	}
}

/** Le texte d'une aide, pour la page d'aide ou un panneau. */
export const aideTexte = (id: AideId) => AIDES[id].texte.map((t) => h('p', { html: t }));

let seq = 0;

/**
 * Place un bouton « ? » à côté de « titre » et l'aide dépliable dessous.
 * Plusieurs aides peuvent se suivre dans le même panneau (l'étape, puis la
 * manière de répondre) ; le titre du panneau est celui de la première.
 * auto : ouvrir d'office la première fois que cette aide apparaît.
 */
export function avecAide(titre: HTMLElement, ids: AideId | AideId[], auto = true): HTMLElement {
	const list = Array.isArray(ids) ? ids : [ids];
	const cle = list.join('+');
	const a = AIDES[list[0]];
	const panelId = `aide-${++seq}`;
	const ouverte = auto && !vues().has(cle);
	if (ouverte) marquer(cle);

	const btn = h(
		'button',
		{
			type: 'button',
			class: 'aide-btn',
			'aria-expanded': String(ouverte),
			'aria-controls': panelId,
			title: `Aide : ${a.titre}`,
			onclick: () => toggle(btn.getAttribute('aria-expanded') !== 'true'),
		},
		h('span', { 'aria-hidden': 'true' }, '?'),
		h('span', { class: 'sr-only' }, `Aide : ${a.titre}`),
	);
	const panel = h(
		'div',
		{
			id: panelId,
			class: 'aide-panel',
			hidden: !ouverte,
			onkeydown: (ev: KeyboardEvent) => {
				if (ev.key === 'Escape') toggle(false, true);
			},
		},
		h('p', { class: 'aide-titre' }, `Aide : ${a.titre}`),
		list.map(aideTexte),
		h('button', { type: 'button', class: 'btn btn-small btn-quiet', onclick: () => toggle(false, true) }, 'Masquer l’aide'),
	);
	function toggle(on: boolean, focusBtn = false) {
		btn.setAttribute('aria-expanded', String(on));
		panel.hidden = !on;
		marquer(cle);
		if (focusBtn) btn.focus();
	}
	return h('div', { class: 'with-aide' }, h('div', { class: 'with-aide-row' }, titre, btn), panel);
}
