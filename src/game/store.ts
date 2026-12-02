// Progression du joueur, gardée dans son navigateur (localStorage). Rien n'est
// envoyé ailleurs. Si le stockage est indisponible (navigation privée stricte),
// le jeu reste jouable : la progression vit alors le temps de la page.
import type { FinId } from './types';

export type State = {
	v: 1;
	/** Étapes terminées, par clé « scène:étape ». */
	done: Record<string, true>;
	/** Réponses aux épreuves, par clé « scène:étape ». */
	answers: Record<string, any>;
	/** Notes du carnet d'enquête, par scène. */
	carnet: Record<string, string>;
	/** Fins de l'entretien atteintes, et la dernière. */
	fins: FinId[];
	fin?: FinId;
};

const KEY = 'copie-conforme:v1';
const empty = (): State => ({ v: 1, done: {}, answers: {}, carnet: {}, fins: [] });

let state: State = empty();
const listeners = new Set<(s: State) => void>();

function valid(x: unknown): x is State {
	return !!x && typeof x === 'object' && (x as State).v === 1;
}

export function load(fallback?: string | null): State {
	let raw: string | null = null;
	try {
		raw = localStorage.getItem(KEY);
	} catch {}
	for (const candidate of [raw, fallback]) {
		if (!candidate) continue;
		try {
			const parsed = JSON.parse(candidate);
			if (valid(parsed)) {
				state = { ...empty(), ...parsed };
				return state;
			}
		} catch {}
	}
	state = empty();
	return state;
}

export const get = () => state;

export function update(fn: (s: State) => void) {
	fn(state);
	try {
		localStorage.setItem(KEY, JSON.stringify(state));
	} catch {}
	listeners.forEach((l) => l(state));
}

export function reset() {
	state = empty();
	try {
		localStorage.removeItem(KEY);
	} catch {}
	listeners.forEach((l) => l(state));
}

export function subscribe(fn: (s: State) => void) {
	listeners.add(fn);
}

export const serialize = () => JSON.stringify(state);
