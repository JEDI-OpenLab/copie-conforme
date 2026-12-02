// Couche de suivi, isolée du jeu. Hors d'une plateforme, elle ne fait rien.
// Dans un paquet SCORM lancé par Moodle, elle trouve l'API de la plateforme
// (SCORM 2004 ou 1.2) et lui transmet l'avancement, le score et l'état du jeu.
// Le jeu ne dépend jamais d'elle : une erreur de la plateforme est ignorée.

export interface Tracker {
	readonly name: string;
	/** État sauvegardé par la plateforme, pour reprendre sur un autre poste. */
	restore(): string | null;
	report(r: { progress: number; completed: boolean; score?: { raw: number; max: number } }): void;
	save(state: string): void;
	finish(): void;
}

type Api12 = {
	LMSInitialize(a: ''): string;
	LMSGetValue(k: string): string;
	LMSSetValue(k: string, v: string): string;
	LMSCommit(a: ''): string;
	LMSFinish(a: ''): string;
};
type Api2004 = {
	Initialize(a: ''): string;
	GetValue(k: string): string;
	SetValue(k: string, v: string): string;
	Commit(a: ''): string;
	Terminate(a: ''): string;
};

function findApi<T>(name: string): T | null {
	const visit = (w: Window | null, depth: number): T | null => {
		if (!w || depth > 10) return null;
		try {
			const api = (w as any)[name];
			if (api) return api as T;
			if (w.parent && w.parent !== w) return visit(w.parent, depth + 1);
		} catch {}
		return null;
	};
	return visit(window, 0) ?? (window.opener ? visit(window.opener, 0) : null);
}

const safe = (fn: () => unknown) => {
	try {
		fn();
	} catch {}
};

const noop: Tracker = { name: 'aucun', restore: () => null, report() {}, save() {}, finish() {} };

function scorm2004(api: Api2004): Tracker {
	safe(() => api.Initialize(''));
	safe(() => api.GetValue('cmi.completion_status') === 'not attempted' && api.SetValue('cmi.completion_status', 'incomplete'));
	return {
		name: 'SCORM 2004',
		restore: () => {
			try {
				return api.GetValue('cmi.suspend_data') || null;
			} catch {
				return null;
			}
		},
		report({ progress, completed, score }) {
			safe(() => {
				api.SetValue('cmi.progress_measure', progress.toFixed(2));
				api.SetValue('cmi.completion_status', completed ? 'completed' : 'incomplete');
				if (score && score.max > 0) {
					api.SetValue('cmi.score.raw', String(score.raw));
					api.SetValue('cmi.score.min', '0');
					api.SetValue('cmi.score.max', String(score.max));
					api.SetValue('cmi.score.scaled', (score.raw / score.max).toFixed(2));
				}
				api.Commit('');
			});
		},
		save(state) {
			safe(() => {
				api.SetValue('cmi.suspend_data', state.slice(0, 64000));
				api.Commit('');
			});
		},
		finish() {
			safe(() => {
				api.SetValue('cmi.exit', 'suspend');
				api.Terminate('');
			});
		},
	};
}

function scorm12(api: Api12): Tracker {
	safe(() => api.LMSInitialize(''));
	safe(() => api.LMSGetValue('cmi.core.lesson_status') === 'not attempted' && api.LMSSetValue('cmi.core.lesson_status', 'incomplete'));
	return {
		name: 'SCORM 1.2',
		restore: () => {
			try {
				return api.LMSGetValue('cmi.suspend_data') || null;
			} catch {
				return null;
			}
		},
		report({ completed, score }) {
			safe(() => {
				api.LMSSetValue('cmi.core.lesson_status', completed ? 'completed' : 'incomplete');
				if (score && score.max > 0) {
					api.LMSSetValue('cmi.core.score.raw', String(Math.round((score.raw / score.max) * 100)));
					api.LMSSetValue('cmi.core.score.min', '0');
					api.LMSSetValue('cmi.core.score.max', '100');
				}
				api.LMSCommit('');
			});
		},
		save(state) {
			// SCORM 1.2 limite suspend_data à 4 096 caractères : au-delà, la plateforme ne garde rien.
			if (state.length > 4096) return;
			safe(() => {
				api.LMSSetValue('cmi.suspend_data', state);
				api.LMSCommit('');
			});
		},
		finish() {
			safe(() => {
				api.LMSSetValue('cmi.core.exit', 'suspend');
				api.LMSFinish('');
			});
		},
	};
}

export function connect(): Tracker {
	const a2004 = findApi<Api2004>('API_1484_11');
	if (a2004) return scorm2004(a2004);
	const a12 = findApi<Api12>('API');
	if (a12) return scorm12(a12);
	return noop;
}
