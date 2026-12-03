// Données du jeu, produites par content.ts à la construction et lues par le moteur.
// Les champs nommés « html » contiennent du HTML déjà rendu depuis sequences/*.md.

export type Billet = { titre: string; url: string; date: string; fraicheur?: string };
export type Bloc = { kind: 'replique' | 'texte'; html: string };
export type Carte = { recto: string; verso: string };

type Base = { nom: string; consigne: string; feedback: string; feedbackMoodle: string };

export type Epreuve = Base &
	(
		| { type: 'sondage'; options: string[] }
		| { type: 'choix-unique' | 'choix-multiple'; options: { html: string; correct: boolean }[] }
		| {
				type: 'appariement' | 'categories';
				options: string[];
				items: { html: string; correct: number; answerHtml: string; feedback: string }[];
		  }
		| { type: 'ordre'; head: string[]; items: { html: string; reveal: string }[] }
		| { type: 'frise-ordre'; items: { date: string; html: string }[] }
		| { type: 'cartes'; items: { recto: string; verso: string }[] }
		| { type: 'certitude'; items: { html: string; vrai: boolean; feedback: string }[] }
		| { type: 'fiche'; questions: string[] }
		| { type: 'info' }
	);

export type Fin = { titre: string; condition: string; texte: string };
export type FinId = 'complete' | 'partielle' | 'proces';

export type Entretien = {
	question1: string;
	question2: string;
	choix: { html: string; reponse: string; feedback: string; suite: 'noeud1' | 'noeud2' | 'insister' }[];
	angles: { html: string; reponse: string; revele: string }[];
	fins: Record<FinId, Fin>;
	question: string;
};

export type Scene = {
	id: string;
	type: 'prologue' | 'sequence' | 'epilogue' | 'hors-piste';
	numero: string;
	titre: string;
	duree: string;
	apres?: string;
	billet?: Billet;
	theme: string;
	scene: Bloc[];
	accroche?: Epreuve;
	essentiel?: string;
	/** Script de l'audio de « L'essentiel », en attendant l'enregistrement. */
	audio?: string;
	epreuves: Epreuve[];
	entretien?: Entretien;
	modeEmploi?: string;
	denouement?: string;
	carte?: Carte;
	carnet?: string;
	appel?: string;
	transition?: string;
	encart?: string;
	mentionFinale?: string;
};

export type GameData = { scenes: Scene[] };
