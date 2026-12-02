# Les textes du jeu

Un fichier par scène. Ces fichiers sont la source des textes du jeu web : le moteur les lit à chaque construction du site, sans rien recopier. Ils reprennent mot pour mot le [scénario détaillé](../conception/scenario-detaille.md) v0.1 ; c'est désormais ici que les textes du jeu s'écrivent et se corrigent.

`npm run check` vérifie que chaque réplique de la copie et chaque feedback figurent bien dans le scénario détaillé. Une réplique nouvelle ou modifiée y est signalée : c'est normal pour un texte qui n'existait pas encore, à condition de le reporter dans le scénario.

## Le format

Chaque fichier commence par un en-tête (entre deux lignes `---`) : identifiant, type de scène, numéro, titre, durée, billet source, scène après laquelle elle s'ouvre.

Puis des sections, chacune introduite par un titre de niveau 2. Le moteur reconnaît :

| Section | Ce qu'elle contient | Dans le jeu |
| --- | --- | --- |
| `## Thème` | Une phrase | Sous le titre de la scène |
| `## La scène` | Les répliques de la copie, en citations (`>`) ; un paragraphe simple est une didascalie | Premier écran |
| `## L'accroche` | Une épreuve non notée (voir plus bas) | Deuxième écran |
| `## L'essentiel` | Une liste | Troisième écran |
| `## L'épreuve : <nom>` | Une épreuve ; il peut y en avoir plusieurs | Un écran chacune |
| `## L'entretien` | L'arbre de l'épilogue | Épilogue seulement |
| `## Le dénouement` | La réplique de la copie qui clôt la scène | Dernier écran |
| `## La carte` | Un paragraphe (recto), une citation (verso) | Dernier écran, et dossier |
| `## Le carnet` | La question du carnet d'enquête | Dernier écran |
| `## L'appel à l'action` | Le texte de l'appel | Dernier écran |
| `## La transition` | La dernière réplique, qui annonce la suite | Dernier écran |
| `## Le mode d'emploi` | Une liste | Prologue |
| `## L'encart permanent` | Une phrase | Pied de page de tout le jeu |
| `## La mention finale` | Une phrase | Fin de l'épilogue |

Un commentaire `<!-- … -->` n'apparaît jamais dans le jeu : il sert aux notes de conception.

## Les épreuves

Le type d'une épreuve se déclare par un commentaire en tête de section, par exemple `<!-- type: appariement -->`. Le premier paragraphe est la consigne. Un paragraphe qui commence par **Feedback.** ouvre le feedback, affiché après la réponse ; **Feedback (Moodle).** ouvre un feedback réservé à la version Moodle (par exemple quand il cite la répartition des collègues).

| Type | Contenu attendu | Ce que fait le joueur |
| --- | --- | --- |
| `sondage` | Une liste d'options | Choisit une option ; pas de bonne réponse |
| `choix-unique` | Une liste à cases ; la bonne réponse est cochée (`- [x]`) | Choisit une option |
| `choix-multiple` | Une liste à cases ; les bonnes réponses sont cochées | Coche plusieurs options |
| `appariement` | Un tableau : élément, réponse, feedback (facultatif) | Associe chaque élément à une réponse |
| `categories` | Un tableau : élément, catégorie, feedback (facultatif). Les catégories suivent leur ordre d'apparition, ou le commentaire `<!-- options: A \| B -->` ; une réponse est juste quand la cellule commence par l'option | Range chaque élément dans une catégorie |
| `ordre` | Un tableau dans le bon ordre : élément, puis une colonne révélée après la réponse | Remet les éléments dans l'ordre |
| `frise-ordre` | Un tableau dans le bon ordre : date, jalon | Parcourt la frise, puis remet les jalons dans l'ordre |
| `cartes` | Un tableau : recto, verso | Retourne chaque carte |
| `certitude` | Un tableau : affirmation, réponse (Vrai ou Faux), feedback | Répond et indique son degré de certitude |
| `fiche` | Une liste numérotée de questions | Indique, pour chacune, s'il sait y répondre |
| `info` | Du texte | Lit, puis continue |

Aucune épreuve n'est chronométrée, aucune erreur n'est pénalisée : la correction s'affiche et l'on peut recommencer.

## À rédiger ou à valider

Le scénario détaillé ne donne pas encore ces textes ; le jeu fonctionne sans eux, avec les solutions de repli indiquées.

- **L'essentiel en trois idées**, pour chaque séquence et chaque hors-piste, avec renvoi au passage du billet. En attendant, le jeu affiche le « contenu d'apprentissage » du scénario détaillé.
- **Séquence 1, la grille** : l'exemple tiré du billet qui accompagne chaque erreur (Recall, Smart Compose…). En attendant, la bonne association seule.
- **Séquence 2, la chaîne** : la phrase du billet qui accompagne chaque étage révélé. En attendant, seule la précision sur les annotateurs.
- **Séquence 4, la frise** : le renvoi de chaque jalon au paragraphe du billet.
- **Séquence 5, l'appariement** : le renvoi de chaque catégorie à sa séquence (il figure déjà entre parenthèses dans les constats).
- **Hors-piste A** : les options du sondage « Deux futurs » et la carte du polder (option locale) ; non intégrés.
- **Hors-piste B** : le passage de Doceria au test de souveraineté ; l'appel à l'action, à trancher.
- **Prologue, mode d'emploi** : les deux puces adaptées à la version web (carnet et données), à valider.
- **Hors-piste A, l'épreuve** : une phrase qui présente les deux profils du billet (étudiant A, étudiant B). Sans elle, la répartition des ressources se fait par déduction plutôt qu'à partir du billet.
- **Hors-piste B, la consigne** : elle annonce deux décisions (répondre ou expliquer son silence), l'épreuve en propose trois (avec « Refuser »).
- **Séquence 3, L'essentiel** : définir « sidération » et « anesthésie », sur lesquelles porte la deuxième épreuve.
- **Séquence 4, les cartes de la provenance** : elles se retournent sans que le joueur réponde d'abord. Pour l'objectif OP4 (Appliquer), une consigne pourrait demander de répondre à chaque question avant de retourner la carte.
- **Séquence 5, les consignes** : celles de « Exploité ou approprié ? » et de « Quelle chose bon marché ? » répètent le titre de l'épreuve (le jeu ne les affiche donc pas) ; un retour pour l'accroche, qui n'affiche aucun texte dans la version web.
- **Les audios** (2 à 3 minutes par séquence) et les visuels (la copie, les six cartes).
