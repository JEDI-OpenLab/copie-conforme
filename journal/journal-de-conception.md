# Journal de conception

*Les étapes du projet, de la plus récente à la plus ancienne.*

---

## 3 décembre 2026 · Plus de hors-pistes

Les deux hors-pistes (« Le présentiel deviendra-t-il un privilège ? » et « Itinéraire d'une IA pédagogique souveraine ») sont retirés du jeu : ils s'éloignaient de l'objectif pédagogique. Le parcours compte un prologue, six séquences et un épilogue. Disparaissent avec eux les objectifs OP-A et OP-B, l'objectif ludique OL6 (explorer les zones facultatives ; l'ancien OL7, découvrir où se situent ses collègues, devient OL6) et le badge « Hors-piste ». La correspondance avec le référentiel de l'UNESCO perd l'appui du hors-piste B sur la compétence 3.2, qui reste couverte en partie par la séquence 3.

## 3 décembre 2026 · Des visuels qui mettent la correction en forme

Les corrections du jeu donnent maintenant à voir la structure de ce qu'elles disent, sans rien y ajouter : les textes restent ceux des séquences.

- **La balance** (séquence 3) : les cinq usages placés sur une échelle logarithmique, chaque graduation multipliant par dix ; l'écart entre un spam filtré et une vidéo générée se lit d'un coup d'œil.
- **La chaîne** (séquence 2) : la correction se range en cinq étages, de l'écran vers ce qui est dessous ; les autres classements se rangent par catégorie.
- **La calibration** (séquence 6) : un tableau croise la certitude et la justesse de chaque réponse et désigne la case « certitude forte, réponse fausse ».
- **L'entretien** (épilogue) : la copie n° 17, partie par partie, se dévoile à mesure que les angles sont explorés.
- **Le dossier** : chaque séquence a son glyphe, repris sur le site ; le parcours se suit sur un fil, les hors-pistes en dérivation. La page « Jouer » présente le parcours en un coup d'œil, avec les épreuves de chaque séquence.

Les visuels prévus par la conception (la copie, les six cartes, la fiche récapitulative) restent à produire.

## 2 décembre 2026 · Les objectifs en page d'accueil, des aides dans le jeu

La page d'accueil présente désormais l'objectif général et les objectifs spécifiques du jeu, repris de la fiche de conception, et leur correspondance avec le référentiel de compétences en IA pour les enseignants de l'UNESCO. Un nouveau document, [Objectifs et compétences en IA](../conception/referentiel-ia.md), détaille cette lecture : sur quinze compétences, six travaillées, six en partie, trois hors du jeu. Le jeu forme à l'IA, pas par l'IA. Cette lecture reste à valider.

Dans le jeu, un bouton « ? » à côté de chaque titre ouvre une aide sur l'étape en cours et sur la manière de répondre ; chaque aide s'ouvre d'office la première fois. Une page « Aide » les rassemble, avec les raccourcis clavier, et le bouton « Continuer » dit en clair ce qu'il reste à faire quand il est inactif.

## 2 décembre 2026 · Des séquences d'une dizaine de minutes

Mesurée sur les textes du jeu, une séquence se joue en 6 à 8 minutes, et non en 15 : la boucle prévoyait 5 minutes d'audio pour « L'essentiel », qui n'est pas encore écrit. Plutôt que d'allonger, le jeu annonce désormais sa structure (un prologue, six séquences d'environ 10 minutes, un épilogue) sans durée totale. « L'essentiel » visera 2 à 3 minutes. Les durées réelles seront mesurées au test.

## 2 décembre 2026 · Une version de travail jouable

Le parcours complet se joue dans le navigateur, du prologue à l'entretien, hors-pistes compris. Les textes du jeu sont sortis du scénario détaillé, un fichier par séquence dans `sequences/`, et une vérification automatique s'assure qu'ils y figurent mot pour mot.

- **Adaptations web** : le carnet d'enquête, les cartes et les badges restent dans le navigateur, le carnet se télécharge ; les sondages enregistrent la réponse sans afficher la répartition des collègues, réservée à Moodle ; les appels à l'action sont de simples liens.
- **Accessibilité** : tout se joue au clavier ; les classements se font par listes et par boutons « monter » et « descendre », sans glisser-déposer.
- **Reste à faire** : finaliser les textes provisoires (diapositives « L'essentiel », exemples), produire les audios et les visuels, puis le paquet SCORM.

## 20 octobre 2026 · Le jeu d'abord sur le web

Le jeu est développé d'abord sur le dépôt, jouable dans le navigateur, puis empaqueté en SCORM pour le cours Moodle 4.5. Les passages qui concernent Moodle (activités, extensions, paramétrage) sont marqués comme tels dans les documents de conception.

## 20 octobre 2026 · Ouverture du dépôt

Le projet devient public. Le dépôt publie la démarche au fur et à mesure : les trois documents de conception d'abord, puis les contenus des séquences, les activités H5P et le cours Moodle exportable. Les documents internes à l'établissement restent hors du dépôt.

## 7 octobre 2026 · Alignement des documents

Le macro-scénario est aligné sur le scénario détaillé : la copie devient narratrice dans tous les documents, et les fins de l'entretien sont unifiées (complète, partielle, procès).

## 1er octobre 2026 · Analyse et design

- **Fiche de conception** : besoin, compétences du référentiel du métier d'enseignant-chercheur (2019), objectifs selon la taxonomie de Bloom révisée, méthode ADDIE et D.I.C.E., modèles théoriques, objectif du serious game, moyens pédagogiques.
- **Macro-scénario** : objectifs ludiques distingués des objectifs pédagogiques, matrice d'alignement, éléments dégamifiés, structure du jeu.
- **Scénario détaillé** : une fiche par scène pour le prologue, les six séquences, l'épilogue et les deux hors-pistes.
- **Décisions** : titre « Copie conforme ? Enquête sur une réponse d'IA » ; la copie n° 17 raconte, l'étudiant reste anonyme, sans prénom ni genre ; les unités du parcours sont des séquences pédagogiques.

## 30 septembre 2026 · L'idée

Faire des billets du carnet JEDI-OpenLab un parcours d'autoformation ludique pour les enseignants, qui n'ont pas le temps de les lire. Le fil rouge est retenu : une réponse d'IA arrive dans une copie, et l'on remonte d'où elle vient.
