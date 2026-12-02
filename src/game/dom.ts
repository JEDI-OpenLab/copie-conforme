// Petits outils DOM. Le HTML passé par « html » vient uniquement des textes du
// jeu, rendus à la construction depuis sequences/*.md ; tout le reste est
// inséré comme texte.

type Kid = Node | string | number | null | undefined | false | Kid[];

export function h(tag: string, props: Record<string, unknown> = {}, ...kids: Kid[]): HTMLElement {
	const el = document.createElement(tag);
	for (const [k, v] of Object.entries(props)) {
		if (v == null || v === false) continue;
		if (k === 'html') el.innerHTML = String(v);
		else if (k === 'class') el.className = String(v);
		else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
		else if (v === true) el.setAttribute(k, '');
		else el.setAttribute(k, String(v));
	}
	append(el, kids);
	return el;
}

function append(el: HTMLElement, kids: Kid[]) {
	for (const c of kids) {
		if (c == null || c === false) continue;
		if (Array.isArray(c)) append(el, c);
		else el.append(c instanceof Node ? c : String(c));
	}
}

/** Contenu d'un paragraphe sans la balise <p>, pour une légende ou un bouton. */
export const unwrap = (html: string) => html.trim().replace(/^<p>([\s\S]*)<\/p>$/, '$1');

/** Texte brut d'un fragment HTML (libellés ARIA, export du carnet). */
export function plain(html: string): string {
	const d = document.createElement('div');
	d.innerHTML = html;
	return (d.textContent ?? '').replace(/\s+/g, ' ').trim();
}

/** Mélange stable : le même ordre à chaque affichage pour une même clé. */
export function shuffle<T>(items: T[], key: string): number[] {
	let seed = 0;
	for (const ch of key) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
	const rand = () => {
		seed = (seed * 1664525 + 1013904223) >>> 0;
		return seed / 2 ** 32;
	};
	const idx = items.map((_, i) => i);
	for (let i = idx.length - 1; i > 0; i--) {
		const j = Math.floor(rand() * (i + 1));
		[idx[i], idx[j]] = [idx[j], idx[i]];
	}
	// jamais l'ordre exact de départ quand il y a de quoi mélanger
	if (idx.length > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift()!);
	return idx;
}

let liveTimer: number | undefined;
/** Annonce pour les lecteurs d'écran. */
export function announce(message: string) {
	const live = document.getElementById('announce');
	if (!live) return;
	live.textContent = '';
	clearTimeout(liveTimer);
	liveTimer = window.setTimeout(() => (live.textContent = message), 50);
}
