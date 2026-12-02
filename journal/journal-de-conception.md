# Journal de conception

*Les étapes du projet, de la plus récente à la plus ancienne.*

---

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
