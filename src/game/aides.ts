// Les aides contextuelles du jeu : textes d'interface (pas des textes de
// conception), affichés derrière les boutons « ? » et rassemblés sur la page
// d'aide (#/aide). Ils décrivent le fonctionnement du jeu, sans rien ajouter
// au contenu des séquences. Le HTML est limité à <strong>, <em> et <kbd>.

export type Aide = { titre: string; texte: string[] };

export const AIDES = {
	/* ---------- Le dossier ---------- */
	parcours: {
		titre: 'Le parcours',
		texte: [
			'Un prologue, six séquences d’environ 10 minutes, puis l’épilogue. Les séquences s’ouvrent l’une après l’autre : chacune se débloque quand la précédente est terminée.',
			'Les deux hors-pistes sont facultatifs. Chacun s’ouvre à la fin d’une séquence et peut se jouer quand vous voulez.',
			'Vous pouvez vous arrêter à tout moment : le jeu garde votre place. Le bouton du haut vous ramène à l’étape où vous en étiez.',
		],
	},
	cartes: {
		titre: 'Les cartes du dossier',
		texte: [
			'Chaque séquence rapporte une carte : une idée clé au recto, ce que la copie sait désormais d’elle-même au verso.',
			'Une carte se gagne en deux temps : terminer l’épreuve de la séquence, puis écrire sa note au carnet. Cliquez sur une carte gagnée pour la retourner.',
		],
	},
	badges: {
		titre: 'Les badges',
		texte: [
			'Le badge « Hors-piste » récompense l’un des deux hors-pistes terminé.',
			'Le badge « Copie conforme ? » boucle le dossier : les six cartes, et l’entretien de l’épilogue mené jusqu’à l’une de ses trois fins.',
		],
	},
	donnees: {
		titre: 'Vos données',
		texte: [
			'Vos réponses, vos notes et vos cartes sont enregistrées dans ce navigateur, sur cet appareil. Rien n’est envoyé, aucun compte n’est nécessaire.',
			'Conséquences : la progression ne vous suit pas sur un autre appareil ou un autre navigateur, et une fenêtre de navigation privée l’oublie à sa fermeture. Pour garder vos notes, téléchargez le carnet.',
			'« Recommencer l’enquête » efface tout, après confirmation.',
		],
	},

	/* ---------- Une scène ---------- */
	etapes: {
		titre: 'Les étapes',
		texte: [
			'La barre des étapes montre où vous en êtes. Une coche signale une étape terminée.',
			'Vous pouvez revenir à toute étape déjà ouverte en cliquant sur son nom. Les étapes suivantes s’ouvrent au fur et à mesure.',
		],
	},
	scene: {
		titre: 'La scène',
		texte: [
			'La copie n° 17 raconte ce qu’elle découvre. Lisez, puis passez à la suite avec « Continuer ».',
		],
	},
	accroche: {
		titre: 'L’accroche',
		texte: [
			'Répondez d’instinct, avant toute lecture. Cette réponse n’est pas notée et ne compte pas dans votre score : elle garde la trace de votre première idée, que la suite viendra confirmer ou bousculer.',
		],
	},
	essentiel: {
		titre: 'L’essentiel',
		texte: [
			'Les idées du billet, condensées. Le lien vers le billet complet, en bas de l’étape, s’ouvre dans un nouvel onglet : le jeu garde votre place.',
			'Une date de fraîcheur accompagne parfois le lien : le billet décrit un état daté.',
		],
	},
	epreuve: {
		titre: 'L’épreuve',
		texte: [
			'Pas de chronomètre. Validez quand vous êtes prêt : la correction s’affiche avec ses explications. « Recommencer » efface vos réponses pour rejouer.',
			'« Continuer » s’active dès que vous avez validé, même si tout n’est pas juste.',
		],
	},
	entretien: {
		titre: 'L’entretien',
		texte: [
			'Vous menez l’entretien avec la personne qui a rendu la copie. Choisissez une question ; ses réponses, et un retour sur votre choix, s’ajoutent à la transcription.',
			'Selon vos choix, l’entretien mène à l’une des trois fins. Aucune n’est une sanction, et l’entretien se rejoue autant que vous voulez : chaque fin atteinte est gardée.',
		],
	},
	mode: {
		titre: 'Le mode d’emploi',
		texte: ['Ce que le jeu vous propose, en quelques lignes. Lisez, puis « Continuer ».'],
	},
	fin: {
		titre: 'Le carnet et la carte',
		texte: [
			'Le carnet pose une question sur votre propre cours. Écrivez quelques lignes, même brèves : la note s’enregistre toute seule dans ce navigateur.',
			'Dès que la note n’est plus vide, la carte rejoint votre dossier et la séquence suivante s’ouvre. Vous pourrez reprendre vos notes à tout moment dans « Le carnet ».',
		],
	},
	'fin-carnet': {
		titre: 'Le carnet',
		texte: [
			'Le carnet pose une question sur votre propre cours. Écrivez quelques lignes, même brèves : la note s’enregistre toute seule dans ce navigateur, et elle termine la scène.',
			'Vous pourrez reprendre vos notes à tout moment dans « Le carnet ».',
		],
	},
	denouement: {
		titre: 'Le dénouement',
		texte: ['La scène se termine. Passez à la suite avec le bouton en bas de page, ou revenez au dossier.'],
	},

	/* ---------- Les épreuves, par type ---------- */
	sondage: {
		titre: 'Donner son avis',
		texte: [
			'Choisissez une réponse, puis « Répondre ». Il n’y a pas de bonne ou de mauvaise réponse : la question sonde votre avis.',
			'Dans la version Moodle, la répartition anonyme des réponses de vos collègues s’affiche ensuite.',
		],
	},
	'choix-unique': {
		titre: 'Choisir une réponse',
		texte: ['Une seule réponse possible. Choisissez-la, puis « Valider ».'],
	},
	'choix-multiple': {
		titre: 'Choisir plusieurs réponses',
		texte: [
			'Plusieurs réponses possibles. Cochez toutes celles qui vous semblent justes, puis « Valider ».',
			'Chaque proposition compte : une bonne réponse cochée, ou une mauvaise laissée de côté, rapporte un point.',
		],
	},
	liste: {
		titre: 'Classer avec des listes',
		texte: [
			'Pour chaque élément, choisissez la bonne option dans la liste déroulante. Un compteur indique ce qu’il reste à placer.',
			'« Valider » s’active quand tout est placé.',
		],
	},
	boutons: {
		titre: 'Classer avec des boutons',
		texte: [
			'Pour chaque élément, cliquez sur l’option qui convient. Au clavier : <kbd>Tab</kbd> pour passer d’un élément à l’autre, les flèches pour changer d’option.',
			'« Valider » s’active quand tout est placé.',
		],
	},
	ordre: {
		titre: 'Remettre dans l’ordre',
		texte: [
			'La consigne indique le sens du classement. Déplacez chaque élément avec les flèches ↑ (monter) et ↓ (descendre) : la position 1 est en haut.',
			'Au clavier : <kbd>Tab</kbd> jusqu’à une flèche, puis <kbd>Entrée</kbd>. Validez quand l’ordre vous convient.',
		],
	},
	frise: {
		titre: 'La frise',
		texte: [
			'Deux temps. Lisez d’abord la frise, puis masquez-la : il faut alors remettre les jalons dans l’ordre chronologique, de mémoire, avec les flèches ↑ et ↓.',
		],
	},
	'cartes-epreuve': {
		titre: 'Retourner les cartes',
		texte: [
			'Chaque carte pose une question au recto. Avant de la retourner, essayez d’y répondre vous-même, puis comparez avec le verso.',
			'Cliquez sur une carte, ou <kbd>Entrée</kbd> au clavier, pour la retourner ; un second clic la remet à l’endroit. L’épreuve se termine quand toutes les cartes ont été retournées.',
		],
	},
	certitude: {
		titre: 'Vrai ou faux, avec certitude',
		texte: [
			'Pour chaque affirmation, deux choix : « Vrai » ou « Faux », puis votre degré de certitude.',
			'Le barème est celui de Moodle. Juste : +1, +2 ou +3 selon votre certitude. Faux : 0, −2 ou −6. Se tromper avec une certitude forte coûte cher : si vous hésitez, dites-le avec une certitude faible.',
		],
	},
	fiche: {
		titre: 'La fiche',
		texte: [
			'Pas de bonne réponse : la fiche fait le point sur ce que vous savez d’un outil que vous utilisez ou envisagez. Indiquez son nom si vous le souhaitez.',
			'Pour chaque question, « Je sais répondre » ou « Je ne sais pas », puis « Valider la fiche ». Le résultat est repris dans le carnet de la séquence.',
		],
	},

	/* ---------- Le carnet ---------- */
	carnet: {
		titre: 'Le carnet d’enquête',
		texte: [
			'Une note par séquence. Chaque note s’enregistre toute seule dans ce navigateur, au fil de la frappe.',
			'« Télécharger le carnet » produit un fichier texte (Markdown) à garder ou à partager ; « Imprimer » donne une version papier.',
		],
	},
} satisfies Record<string, Aide>;

export type AideId = keyof typeof AIDES;

/** Rubriques de la page d'aide (#/aide), dans l'ordre. */
export const PAGE_AIDE: { titre: string; ids: AideId[] }[] = [
	{ titre: 'Le dossier d’enquête', ids: ['parcours', 'cartes', 'badges'] },
	{ titre: 'Les étapes d’une séquence', ids: ['etapes', 'scene', 'accroche', 'essentiel', 'epreuve', 'fin', 'entretien'] },
	{ titre: 'Les épreuves', ids: ['sondage', 'choix-unique', 'choix-multiple', 'liste', 'boutons', 'ordre', 'frise', 'cartes-epreuve', 'certitude', 'fiche'] },
	{ titre: 'Le carnet et vos données', ids: ['carnet', 'donnees'] },
];

/** Raccourcis clavier, pour la page d'aide. */
export const CLAVIER: string[] = [
	'<kbd>Tab</kbd> et <kbd>Maj</kbd> + <kbd>Tab</kbd> : passer d’un élément à l’autre.',
	'<kbd>Entrée</kbd> ou <kbd>Espace</kbd> : activer un bouton, retourner une carte.',
	'Flèches : changer d’option dans un groupe de choix.',
	'<kbd>Échap</kbd> : refermer une aide ouverte.',
	'Le lien « Aller au contenu », en haut de page, saute la barre de navigation.',
];
