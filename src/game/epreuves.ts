// Les épreuves du jeu. Chacune se dessine dans son propre conteneur et se
// redessine quand le joueur répond. Aucune n'est chronométrée, aucune erreur
// n'est pénalisée : la correction s'affiche et l'on peut recommencer.
// Toutes se jouent au clavier ; le glisser-déposer est remplacé par des listes
// de choix et des boutons « monter » et « descendre ».
import { h, unwrap, plain, shuffle, announce } from './dom';
import type { Epreuve } from './types';
import type { AideId } from './aides';
import { echelle, planche, calibration, frise as friseVisuel } from './visuels';

export type Ctx = {
	key: string;
	answer: any;
	/** Enregistre la réponse ; « done » marque l'étape comme terminée. */
	save(answer: any, done: boolean): void;
	/** Rappel affiché avec la correction (par exemple la date de vérification). */
	rappel?: string;
};

const NB = '\u00a0';
/** Au-delà de trois options, un classement se fait par listes déroulantes. */
const INLINE_MAX = 3;
const OK = '✓';
const KO = '✗';

/** La consigne, sauf quand elle ne fait que répéter le nom de l'épreuve. */
const consigne = (e: Epreuve) => (e.consigne && plain(e.consigne) !== plain(e.nom) ? h('div', { class: 'consigne', html: e.consigne }) : null);

function feedbackBlock(parts: (Node | null | false)[], e: Epreuve) {
	return h(
		'div',
		{ class: 'feedback', tabindex: '-1' },
		h('p', { class: 'feedback-title' }, 'Retour'),
		...parts,
		e.feedback ? h('div', { class: 'feedback-text', html: e.feedback }) : null,
	);
}

const scoreLine = (raw: number, max: number, unit = 'justes') =>
	h('p', { class: 'score' }, h('strong', {}, `${raw} sur ${max}`), ` ${unit}`);

const button = (label: string, onclick: () => void, opts: Record<string, unknown> = {}) =>
	h('button', { type: 'button', class: 'btn', onclick, ...opts }, label);

function mount(e: Epreuve, ctx: Ctx, draw: (redraw: (focusFeedback?: boolean) => void) => (Node | null)[]) {
	const root = h('div', { class: `epreuve epreuve-${e.type}` });
	const redraw = (focusFeedback = false) => {
		// Une consigne absente (null) ne doit pas s'afficher en toutes lettres.
		root.replaceChildren(...(draw(redraw).filter(Boolean) as Node[]));
		if (focusFeedback) (root.querySelector('.feedback') as HTMLElement | null)?.focus();
	};
	redraw();
	return root;
}

/* ---------- Sondage ---------- */

function sondage(e: Extract<Epreuve, { type: 'sondage' }>, ctx: Ctx) {
	let pick: number | null = null;
	return mount(e, ctx, (redraw) => {
		const a = ctx.answer;
		if (a && typeof a.choice === 'number') {
			return [
				consigne(e),
				feedbackBlock(
					[
						h('p', {}, 'Votre réponse : ', h('strong', { html: unwrap(e.options[a.choice]) })),
						h('p', { class: 'note' }, 'Dans la version Moodle, la répartition anonyme des réponses de vos collègues s’affiche ici.'),
					],
					e,
				),
				button('Changer de réponse', () => {
					pick = a.choice;
					ctx.save(undefined, true);
					redraw();
				}, { class: 'btn btn-quiet' }),
			];
		}
		const submit = button('Répondre', () => {
			if (pick == null) return;
			ctx.save({ choice: pick }, true);
			announce('Réponse enregistrée.');
			redraw(true);
		}, { disabled: pick == null });
		const name = `${ctx.key}-opt`;
		return [
			h(
				'fieldset',
				{ class: 'choices' },
				h('legend', { html: unwrap(e.consigne) }),
				e.options.map((o, i) =>
					h(
						'label',
						{ class: 'choice' },
						h('input', {
							type: 'radio',
							name,
							value: i,
							checked: pick === i,
							onchange: () => {
								pick = i;
								submit.removeAttribute('disabled');
							},
						}),
						h('span', { html: unwrap(o) }),
					),
				),
			),
			submit,
		];
	});
}

/* ---------- Choix unique ou multiple ---------- */

function choix(e: Extract<Epreuve, { type: 'choix-unique' | 'choix-multiple' }>, ctx: Ctx) {
	const multiple = e.type === 'choix-multiple';
	let picks = new Set<number>();
	return mount(e, ctx, (redraw) => {
		const a = ctx.answer;
		if (a?.picks) {
			const chosen = new Set<number>(a.picks);
			let raw = 0;
			const rows = e.options.map((o, i) => {
				const picked = chosen.has(i);
				const good = picked === o.correct;
				if (good) raw++;
				let verdict: string;
				if (multiple) verdict = o.correct ? (picked ? 'Coché, à raison' : 'À cocher') : picked ? 'À ne pas cocher' : 'Laissé, à raison';
				else verdict = o.correct ? (picked ? 'Votre réponse, juste' : 'La bonne réponse') : picked ? 'Votre réponse' : '';
				const mark = multiple ? (good ? OK : KO) : o.correct ? OK : picked ? KO : '';
				return h(
					'li',
					{ class: `result ${multiple ? (good ? 'ok' : 'ko') : o.correct ? 'ok' : picked ? 'ko' : 'neutral'}` },
					h('span', { class: 'mark', 'aria-hidden': 'true' }, mark),
					h('span', { html: unwrap(o.html) }),
					verdict ? h('span', { class: 'verdict' }, verdict) : null,
				);
			});
			const unique = !multiple && e.options.findIndex((o) => o.correct) === a.picks[0];
			return [
				consigne(e),
				h('ul', { class: 'results' }, rows),
				feedbackBlock([multiple ? scoreLine(raw, e.options.length) : h('p', { class: 'score' }, h('strong', {}, unique ? 'Bonne réponse.' : 'Ce n’est pas la bonne réponse.'))], e),
				button('Recommencer', () => {
					picks = new Set();
					ctx.save(undefined, true);
					redraw();
				}, { class: 'btn btn-quiet' }),
			];
		}
		const submit = button('Valider', () => {
			if (!picks.size) return;
			const list = [...picks].sort((x, y) => x - y);
			const raw = multiple ? e.options.filter((o, i) => o.correct === picks.has(i)).length : e.options[list[0]].correct ? 1 : 0;
			ctx.save({ picks: list, score: { raw, max: multiple ? e.options.length : 1 } }, true);
			announce('Réponse corrigée.');
			redraw(true);
		}, { disabled: !picks.size });
		const name = `${ctx.key}-opt`;
		return [
			h(
				'fieldset',
				{ class: 'choices' },
				h('legend', { html: unwrap(e.consigne) }),
				multiple ? h('p', { class: 'hint' }, 'Plusieurs réponses possibles.') : null,
				e.options.map((o, i) =>
					h(
						'label',
						{ class: 'choice' },
						h('input', {
							type: multiple ? 'checkbox' : 'radio',
							name,
							checked: picks.has(i),
							onchange: (ev: Event) => {
								const on = (ev.target as HTMLInputElement).checked;
								if (!multiple) picks.clear();
								if (on) picks.add(i);
								else picks.delete(i);
								if (picks.size) submit.removeAttribute('disabled');
								else submit.setAttribute('disabled', '');
							},
						}),
						h('span', { html: unwrap(o.html) }),
					),
				),
			),
			submit,
		];
	});
}

/* ---------- Appariement et catégories ---------- */

function classement(e: Extract<Epreuve, { type: 'appariement' | 'categories' }>, ctx: Ctx) {
	const order = e.type === 'appariement' ? shuffle(e.options, ctx.key) : e.options.map((_, i) => i);
	// Les tableaux de catégories sont rangés par catégorie : on présente les
	// éléments dans un ordre mélangé, toujours le même, pour ne pas souffler la réponse.
	const rowOrder = e.type === 'categories' ? shuffle(e.items, `${ctx.key}:items`) : e.items.map((_, i) => i);
	const inline = e.options.length <= INLINE_MAX;
	let picks: (number | null)[] = e.items.map(() => null);
	return mount(e, ctx, (redraw) => {
		const a = ctx.answer;
		if (a?.picks) {
			let raw = 0;
			const rows = rowOrder.map((i) => {
				const it = e.items[i];
				const p = a.picks[i];
				const good = p === it.correct;
				if (good) raw++;
				return h(
					'li',
					{ class: `result ${good ? 'ok' : 'ko'}` },
					h('span', { class: 'mark', 'aria-hidden': 'true' }, good ? OK : KO),
					h(
						'div',
						{},
						h('p', { class: 'item', html: it.html }),
						good
							? h('p', { class: 'verdict' }, 'Juste : ', h('span', { html: it.answerHtml }))
							: h(
									'p',
									{ class: 'verdict verdict-2' },
									h('span', {}, 'Votre réponse : ', e.options[p] ?? '?', /[?!.…]$/.test(e.options[p] ?? '') ? null : h('span', { class: 'sr-only' }, '.')),
									h('span', {}, 'La bonne : ', h('strong', { html: it.answerHtml })),
								),
						it.feedback ? h('p', { class: 'item-feedback', html: it.feedback }) : null,
					),
				);
			});
			return [
				consigne(e),
				e.type === 'categories' ? planche(ctx.key, e.options, e.items, a.picks) : h('ul', { class: 'results tiles' }, rows),
				feedbackBlock([scoreLine(raw, e.items.length)], e),
				button('Recommencer', () => {
					picks = e.items.map(() => null);
					ctx.save(undefined, true);
					redraw();
				}, { class: 'btn btn-quiet' }),
			];
		}
		const remaining = () => picks.filter((p) => p == null).length;
		const status = h('p', { class: 'hint', 'aria-live': 'polite' });
		const submit = button('Valider', () => {
			if (remaining()) return;
			const raw = e.items.filter((it, i) => picks[i] === it.correct).length;
			ctx.save({ picks: [...picks], score: { raw, max: e.items.length } }, true);
			announce(`Correction : ${raw} sur ${e.items.length}.`);
			redraw(true);
		});
		const refresh = () => {
			const n = remaining();
			status.textContent = n ? `Encore ${n} à placer.` : 'Tout est placé.';
			if (n) submit.setAttribute('disabled', '');
			else submit.removeAttribute('disabled');
		};
		const rows = rowOrder.map((i) => {
			const it = e.items[i];
			const label = plain(it.html);
			const set = (v: number | null) => {
				picks[i] = v;
				refresh();
			};
			if (inline) {
				return h(
					'li',
					{ class: 'row' },
					h(
						'fieldset',
						{ class: 'row-inline' },
						h('legend', { class: 'item', html: it.html }),
						h(
							'div',
							{ class: 'segmented' },
							order.map((o) =>
								h(
									'label',
									{},
									h('input', { type: 'radio', name: `${ctx.key}-${i}`, checked: picks[i] === o, onchange: () => set(o) }),
									h('span', {}, e.options[o]),
								),
							),
						),
					),
				);
			}
			const id = `${ctx.key}-${i}`;
			return h(
				'li',
				{ class: 'row' },
				h('label', { for: id, class: 'item', html: it.html }),
				h(
					'select',
					{
						id,
						'aria-label': label,
						onchange: (ev: Event) => {
							const v = (ev.target as HTMLSelectElement).value;
							set(v === '' ? null : Number(v));
						},
					},
					h('option', { value: '' }, 'Choisir…'),
					order.map((o) => h('option', { value: o, selected: picks[i] === o }, e.options[o])),
				),
			);
		});
		refresh();
		return [consigne(e), h('ul', { class: 'rows' }, rows), h('div', { class: 'actions' }, submit, status)];
	});
}

/* ---------- Remettre dans l'ordre (et frise) ---------- */

function ordre(e: Extract<Epreuve, { type: 'ordre' | 'frise-ordre' }>, ctx: Ctx) {
	const frise = e.type === 'frise-ordre';
	const labels = e.items.map((it) => it.html);
	let current: number[] = shuffle(labels, ctx.key);
	let phase: 'frise' | 'ordre' = frise ? 'frise' : 'ordre';

	const timeline = () => friseVisuel((e as Extract<Epreuve, { type: 'frise-ordre' }>).items);

	return mount(e, ctx, (redraw) => {
		const a = ctx.answer;
		if (a?.order) {
			let raw = 0;
			const rows = a.order.map((idx: number, pos: number) => {
				const good = idx === pos;
				if (good) raw++;
				return h(
					'li',
					{ class: `result ${good ? 'ok' : 'ko'}` },
					h('span', { class: 'mark', 'aria-hidden': 'true' }, good ? OK : KO),
					h('span', { html: labels[idx] }),
					h('span', { class: 'verdict' }, good ? 'Bien placé' : `À la place ${idx + 1}`),
				);
			});
			const solution =
				e.type === 'ordre'
					? echelle(e.head[1] ?? '', e.items) ??
						h(
							'table',
							{ class: 'solution' },
							h('thead', {}, h('tr', {}, e.head.map((c) => h('th', { scope: 'col', html: c })))),
							h('tbody', {}, e.items.map((it) => h('tr', {}, h('td', { html: it.html }), h('td', { html: it.reveal })))),
						)
					: timeline();
			return [
				consigne(e),
				h('h3', { class: 'sub' }, 'Votre ordre'),
				h('ol', { class: 'results' }, rows),
				feedbackBlock(
					[
						scoreLine(raw, labels.length, 'bien placés'),
						h('h3', { class: 'sub' }, 'Le bon ordre'),
						solution,
						ctx.rappel ? h('p', { class: 'note' }, `Rappel de fraîcheur${NB}: ${ctx.rappel}.`) : null,
					],
					e,
				),
				button('Recommencer', () => {
					current = shuffle(labels, ctx.key + Date.now());
					phase = frise ? 'frise' : 'ordre';
					ctx.save(undefined, true);
					redraw();
				}, { class: 'btn btn-quiet' }),
			];
		}
		if (phase === 'frise') {
			return [
				consigne(e),
				timeline(),
				button('Masquer la frise et remettre les jalons dans l’ordre', () => {
					phase = 'ordre';
					redraw();
					(document.querySelector('.reorder button') as HTMLElement | null)?.focus();
				}),
			];
		}
		const move = (pos: number, delta: number) => {
			const to = pos + delta;
			if (to < 0 || to >= current.length) return;
			[current[pos], current[to]] = [current[to], current[pos]];
			redraw();
			const btns = document.querySelectorAll<HTMLButtonElement>(`.reorder li:nth-child(${to + 1}) button`);
			(delta < 0 ? btns[0] : btns[1] ?? btns[0])?.focus();
			announce(`${plain(labels[current[to]])} : position ${to + 1} sur ${current.length}.`);
		};
		return [
			consigne(e),
			h('p', { class: 'hint' }, 'Utilisez les boutons « Monter » et « Descendre » pour remettre les éléments dans l’ordre.'),
			h(
				'ol',
				{ class: 'reorder' },
				current.map((idx, pos) =>
					h(
						'li',
						{},
						h('span', { class: 'pos', 'aria-hidden': 'true' }, String(pos + 1)),
						h('span', { class: 'label', html: labels[idx] }),
						h(
							'span',
							{ class: 'moves' },
							h('button', {
								type: 'button',
								class: 'icon',
								'aria-label': `Monter « ${plain(labels[idx])} »`,
								disabled: pos === 0,
								onclick: () => move(pos, -1),
							}, '↑'),
							h('button', {
								type: 'button',
								class: 'icon',
								'aria-label': `Descendre « ${plain(labels[idx])} »`,
								disabled: pos === current.length - 1,
								onclick: () => move(pos, 1),
							}, '↓'),
						),
					),
				),
			),
			button('Valider l’ordre', () => {
				const raw = current.filter((idx, pos) => idx === pos).length;
				ctx.save({ order: [...current], score: { raw, max: current.length } }, true);
				announce(`Correction : ${raw} sur ${current.length} bien placés.`);
				redraw(true);
			}),
		];
	});
}

/* ---------- Cartes à retourner ---------- */

/** Seule la face visible d'une carte est lue par les lecteurs d'écran. */
export function flipFaces(btn: HTMLElement, versoVisible: boolean) {
	const hide = (el: Element | null, hidden: boolean) => (hidden ? el?.setAttribute('aria-hidden', 'true') : el?.removeAttribute('aria-hidden'));
	hide(btn.querySelector('.recto'), versoVisible);
	hide(btn.querySelector('.verso'), !versoVisible);
}

function cartes(e: Extract<Epreuve, { type: 'cartes' }>, ctx: Ctx) {
	return mount(e, ctx, (redraw) => {
		const seen = new Set<number>(ctx.answer?.seen ?? []);
		const all = seen.size === e.items.length;
		return [
			consigne(e),
			h('p', { class: 'hint' }, `Cartes retournées : ${seen.size} sur ${e.items.length}.`),
			h(
				'ul',
				{ class: 'flipcards' },
				e.items.map((c, i) =>
					h(
						'li',
						{},
						h(
							'button',
							{
								type: 'button',
								class: 'flipcard',
								'aria-pressed': seen.has(i) ? 'true' : 'false',
								onclick: (ev: Event) => {
									const btn = ev.currentTarget as HTMLButtonElement;
									const on = btn.getAttribute('aria-pressed') !== 'true';
									btn.setAttribute('aria-pressed', String(on));
									flipFaces(btn, on);
									if (on && !seen.has(i)) {
										seen.add(i);
										const done = seen.size === e.items.length;
										ctx.save({ seen: [...seen] }, done);
										if (done) {
											announce('Toutes les cartes sont retournées.');
											redraw(true);
										} else {
											(btn.closest('.epreuve')!.querySelector('.hint') as HTMLElement).textContent =
												`Cartes retournées : ${seen.size} sur ${e.items.length}.`;
										}
									}
								},
							},
							h('span', { class: 'face recto', 'aria-hidden': seen.has(i) ? 'true' : null }, h('span', { html: c.recto })),
							h('span', { class: 'face verso', 'aria-hidden': seen.has(i) ? null : 'true' }, h('span', { html: c.verso })),
						),
					),
				),
			),
			all ? feedbackBlock([], e) : null,
		];
	});
}

/* ---------- Vrai ou faux, avec degré de certitude ---------- */

const CERTITUDES = ['faible', 'moyenne', 'forte'];
// Barème du « degré de certitude » de Moodle : juste 1, 2 ou 3 ; faux 0, −2 ou −6.
const GAIN = [1, 2, 3];
const PERTE = [0, -2, -6];

function certitude(e: Extract<Epreuve, { type: 'certitude' }>, ctx: Ctx) {
	let picks: { v: boolean | null; c: number | null }[] = e.items.map(() => ({ v: null, c: null }));
	return mount(e, ctx, (redraw) => {
		const a = ctx.answer;
		if (a?.picks) {
			let justes = 0;
			let points = 0;
			const rows = e.items.map((it, i) => {
				const p = a.picks[i];
				const good = p.v === it.vrai;
				const pts = good ? GAIN[p.c] : PERTE[p.c];
				if (good) justes++;
				points += pts;
				return h(
					'li',
					{ class: `result ${good ? 'ok' : 'ko'}` },
					h('span', { class: 'mark', 'aria-hidden': 'true' }, good ? OK : KO),
					h(
						'div',
						{},
						h('p', { class: 'item', html: it.html }),
						h(
							'p',
							{ class: 'verdict' },
							`${good ? 'Juste' : 'Faux'} : la réponse est « ${it.vrai ? 'Vrai' : 'Faux'} ». Certitude ${CERTITUDES[p.c]}, ${pts > 0 ? '+' : pts < 0 ? '−' : ''}${Math.abs(pts)} point${Math.abs(pts) > 1 ? 's' : ''}.`,
						),
						h('p', { class: 'item-feedback', html: it.feedback }),
					),
				);
			});
			return [
				consigne(e),
				calibration(CERTITUDES, GAIN, PERTE, e.items, a.picks, /apprend le plus/.test(plain(e.feedback)) ? 'C’est là que l’on apprend le plus.' : undefined),
				h('ol', { class: 'results numbered' }, rows),
				feedbackBlock(
					[
						scoreLine(justes, e.items.length),
						h('p', { class: 'score' }, 'Score de calibration : ', h('strong', {}, `${points > 0 ? '+' : points < 0 ? '−' : ''}${Math.abs(points)}`), ` (de −${-PERTE[2] * e.items.length} à +${GAIN[2] * e.items.length})`),
					],
					e,
				),
				button('Recommencer', () => {
					picks = e.items.map(() => ({ v: null, c: null }));
					ctx.save(undefined, true);
					redraw();
				}, { class: 'btn btn-quiet' }),
			];
		}
		const status = h('p', { class: 'hint', 'aria-live': 'polite' });
		const submit = button('Valider', () => {
			if (picks.some((p) => p.v == null || p.c == null)) return;
			const justes = e.items.filter((it, i) => picks[i].v === it.vrai).length;
			ctx.save({ picks: picks.map((p) => ({ ...p })), score: { raw: justes, max: e.items.length } }, true);
			announce('Réponses corrigées.');
			redraw(true);
		});
		const refresh = () => {
			const n = picks.filter((p) => p.v == null || p.c == null).length;
			status.textContent = n ? `Encore ${n} affirmation${n > 1 ? 's' : ''} à compléter.` : 'Tout est complété.';
			if (n) submit.setAttribute('disabled', '');
			else submit.removeAttribute('disabled');
		};
		const rows = e.items.map((it, i) =>
			h(
				'li',
				{ class: 'row cbm' },
				h(
					'fieldset',
					{},
					h('legend', { class: 'item', html: it.html }),
					h(
						'div',
						{ class: 'cbm-line' },
						h(
							'div',
							{ class: 'segmented', role: 'radiogroup', 'aria-label': 'Votre réponse' },
							[true, false].map((v) =>
								h('label', {}, h('input', { type: 'radio', name: `${ctx.key}-v${i}`, checked: picks[i].v === v, onchange: () => ((picks[i].v = v), refresh()) }), h('span', {}, v ? 'Vrai' : 'Faux')),
							),
						),
						h(
							'div',
							{ class: 'segmented', role: 'radiogroup', 'aria-label': 'Votre certitude' },
							h('span', { class: 'seg-label', 'aria-hidden': 'true' }, 'Certitude'),
							CERTITUDES.map((c, ci) =>
								h('label', {}, h('input', { type: 'radio', name: `${ctx.key}-c${i}`, checked: picks[i].c === ci, onchange: () => ((picks[i].c = ci), refresh()) }), h('span', {}, c)),
							),
						),
					),
				),
			),
		);
		refresh();
		return [
			consigne(e),
			h('p', { class: 'hint' }, 'Une bonne réponse rapporte 1, 2 ou 3 points selon votre certitude ; une erreur en coûte 0, 2 ou 6.'),
			h('ul', { class: 'rows' }, rows),
			h('div', { class: 'actions' }, submit, status),
		];
	});
}

/* ---------- Fiche à remplir (test de souveraineté) ---------- */

function fiche(e: Extract<Epreuve, { type: 'fiche' }>, ctx: Ctx) {
	let outil = ctx.answer?.outil ?? '';
	let picks: (boolean | null)[] = ctx.answer?.picks ?? e.questions.map(() => null);
	return mount(e, ctx, (redraw) => {
		const a = ctx.answer;
		if (a?.validated) {
			const oui = a.picks.filter((p: boolean) => p).length;
			const restees = e.questions.filter((_, i) => !a.picks[i]);
			return [
				consigne(e),
				feedbackBlock(
					[
						a.outil ? h('p', {}, 'Outil examiné : ', h('strong', {}, a.outil)) : null,
						h('p', { class: 'score' }, 'Vous savez répondre à ', h('strong', {}, `${oui} question${oui > 1 ? 's' : ''} sur ${e.questions.length}`), '.'),
						restees.length
							? h('div', {}, h('p', {}, 'Restées sans réponse :'), h('ul', { class: 'plain-list' }, restees.map((q) => h('li', { html: q }))))
							: null,
					],
					e,
				),
				button('Modifier la fiche', () => {
					ctx.save({ ...a, validated: false }, true);
					redraw();
				}, { class: 'btn btn-quiet' }),
			];
		}
		const status = h('p', { class: 'hint', 'aria-live': 'polite' });
		const submit = button('Valider la fiche', () => {
			if (picks.some((p) => p == null)) return;
			ctx.save({ outil, picks: [...picks], validated: true }, true);
			announce('Fiche enregistrée.');
			redraw(true);
		});
		const refresh = () => {
			const n = picks.filter((p) => p == null).length;
			status.textContent = n ? `Encore ${n} question${n > 1 ? 's' : ''}.` : 'Toutes les questions sont renseignées.';
			if (n) submit.setAttribute('disabled', '');
			else submit.removeAttribute('disabled');
		};
		const id = `${ctx.key}-outil`;
		refresh();
		return [
			consigne(e),
			h(
				'p',
				{ class: 'field' },
				h('label', { for: id }, 'L’outil que vous examinez (facultatif)'),
				h('input', { id, type: 'text', value: outil, oninput: (ev: Event) => (outil = (ev.target as HTMLInputElement).value) }),
			),
			h(
				'ol',
				{ class: 'rows fiche' },
				e.questions.map((q, i) =>
					h(
						'li',
						{ class: 'row' },
						h(
							'fieldset',
							{ class: 'row-inline' },
							h('legend', { class: 'item', html: q }),
							h(
								'div',
								{ class: 'segmented' },
								[true, false].map((v) =>
									h('label', {}, h('input', { type: 'radio', name: `${ctx.key}-${i}`, checked: picks[i] === v, onchange: () => ((picks[i] = v), refresh()) }), h('span', {}, v ? 'Je sais répondre' : 'Je ne sais pas')),
								),
							),
						),
					),
				),
			),
			h('div', { class: 'actions' }, submit, status),
		];
	});
}

/* ---------- Information ---------- */

function info(e: Extract<Epreuve, { type: 'info' }>, ctx: Ctx) {
	return mount(e, ctx, () => [consigne(e), e.feedback ? h('div', { class: 'feedback-text info', html: e.feedback }) : null]);
}

export function renderEpreuve(e: Epreuve, ctx: Ctx): HTMLElement {
	switch (e.type) {
		case 'sondage':
			return sondage(e, ctx);
		case 'choix-unique':
		case 'choix-multiple':
			return choix(e, ctx);
		case 'appariement':
		case 'categories':
			return classement(e, ctx);
		case 'ordre':
		case 'frise-ordre':
			return ordre(e, ctx);
		case 'cartes':
			return cartes(e, ctx);
		case 'certitude':
			return certitude(e, ctx);
		case 'fiche':
			return fiche(e, ctx);
		case 'info':
			return info(e, ctx);
	}
}

/** Une épreuve « info » se termine en la lisant ; les autres, en y répondant. */
export const doneOnView = (e: Epreuve) => e.type === 'info';

/** Les aides qui expliquent comment répondre à une épreuve (aucune pour une information). */
export function aideType(e: Epreuve): AideId[] {
	switch (e.type) {
		case 'sondage':
			return ['sondage'];
		case 'choix-unique':
		case 'choix-multiple':
			return [e.type, 'epreuve'];
		case 'appariement':
		case 'categories':
			return [e.options.length <= INLINE_MAX ? 'boutons' : 'liste', 'epreuve'];
		case 'ordre':
			return ['ordre', 'epreuve'];
		case 'frise-ordre':
			return ['frise', 'epreuve'];
		case 'cartes':
			return ['cartes-epreuve'];
		case 'certitude':
			return ['certitude', 'epreuve'];
		case 'fiche':
			return ['fiche'];
		case 'info':
			return [];
	}
}

/** Ce qu'il reste à faire pour pouvoir continuer, dit en clair sous le bouton. */
export function pourContinuer(e: Epreuve): string {
	switch (e.type) {
		case 'sondage':
			return 'Pour continuer, choisissez une réponse puis « Répondre ».';
		case 'cartes':
			return 'Pour continuer, retournez toutes les cartes.';
		case 'fiche':
			return 'Pour continuer, renseignez la fiche puis validez-la.';
		case 'ordre':
		case 'frise-ordre':
			return 'Pour continuer, remettez les éléments dans l’ordre puis validez.';
		default:
			return 'Pour continuer, répondez puis validez.';
	}
}
