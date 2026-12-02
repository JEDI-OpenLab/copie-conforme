# Scénario détaillé · « Copie conforme ? Enquête sur une réponse d'IA »

*Version 0.1 du 1er octobre 2026, document de travail. Fait suite à la fiche de conception et au macro-scénario v0.1. Gabarit des fiches scènes : celui du projet HDVELH.*

---

## 0. Décisions intégrées

| Date | Décision | Conséquence dans ce document |
| --- | --- | --- |
| 1er octobre 2026 | Titre retenu : **Copie conforme ? Enquête sur une réponse d'IA** | Titre du cours et de tous les supports |
| 1er octobre 2026 | Personnage : **la copie n° 17 raconte**. L'étudiant·e qui l'a rendue reste anonyme, sans prénom ni genre. | Chaque scène s'ouvre sur la voix de la copie ; l'étudiant·e n'apparaît qu'à l'épilogue |
| 1er octobre 2026 | Le service s'appelle le **Pôle Accompagnement pédagogique** | Tous les appels à l'action le nomment |
| 1er octobre 2026 | Activités Moodle disponibles : celles de l'écran « Ajouter une activité ou ressource » de Centrale Lille ; extensions officielles possibles sur demande | § 3 et § 4 |
| 1er octobre 2026 | Les fins de l'entretien sont redéfinies (§ 6, scène 7) | Le macro-scénario a été aligné le 7 octobre 2026 |
| 20 octobre 2026 | Le jeu est développé d'abord sur le web, puis empaqueté en SCORM pour Moodle 4.5 | Les parties propres à Moodle sont marquées « mise en œuvre Moodle » (§ 3, § 4 et chaque scène) |
| 2 décembre 2026 | Version web : le carnet et les cartes restent dans le navigateur (carnet exportable) ; les sondages n'y affichent pas de résultats agrégés, réservés à la version Moodle ; les appels à l'action sont de simples liens | Les textes du jeu passent dans `sequences/`, repris de ce document ; les feedbacks qui citent les collègues y sont marqués « Moodle » |
| 2 décembre 2026 | Durées revues sur le contenu réel du jeu : un prologue d'environ 2 minutes, six séquences d'environ 10 minutes, un épilogue d'environ 5 minutes. On annonce la structure et la durée d'une séquence, pas de durée totale. Les durées réelles seront mesurées au test | Durée de chaque fiche scène, mode d'emploi du prologue, scripts audio de 2 à 3 minutes |

Le 7 octobre 2026, le macro-scénario a été aligné sur ces décisions : la copie narratrice, l'étudiant·e anonyme, le Pôle Accompagnement pédagogique et les nouvelles fins de l'entretien.

---

## 1. Les personnages

### La copie n° 17 (narratrice)

| Rubrique | Contenu |
| --- | --- |
| Nature | Un rapport de projet de deuxième année, une douzaine de pages |
| Naissance | Dimanche, 23 h 58, déposée sur Moodle deux minutes avant la fermeture |
| Signe particulier | Douze références bibliographiques, dont une introuvable |
| Ce qu'elle sait | Son propre texte, mot pour mot |
| Ce qu'elle ignore | D'où elle vient : qui l'a écrite, avec quoi, à quel prix |
| Fonction | Incarner la dé-documentation du billet 4 : un texte détaché de ses sources, qui cherche sa provenance avec l'enseignant |
| Arc | Elle commence par une question (« d'où je viens ? »), apprend une chose à chaque séquence, et finit par comprendre que la seule question qui compte ne la concerne pas : ce qui reste dans la tête de son auteur |

**Règles de voix.** La copie vouvoie l'enseignant. Elle est lucide, un peu ironique, jamais mièvre. Elle ne fait pas la leçon : elle apprend en même temps que le joueur, et ne « sait » que ce que les billets établissent. Phrases courtes. Pas d'humour aux dépens des enseignants ni des étudiants. Accords au féminin (« la copie ») : « rendue », « écrite », « faite ».

### Les autres personnages

| Personnage | Rôle | Règle d'écriture |
| --- | --- | --- |
| Vous | L'enseignant qui corrige la copie, responsable d'un module de deuxième année | Adresse directe ; aucun accord de genre sur « vous » (pas de « vous êtes seul », « prêt ») |
| L'étudiant·e | L'auteur anonyme de la copie, présent seulement à l'épilogue | Ni prénom ni genre ; dans son discours direct, éviter les participes accordés (« je suis allé ») |
| Les collègues | Voix collective et anonyme des sondages | Montrés en pourcentages, jamais nominativement |
| Le Pôle Accompagnement pédagogique | Allié qui prend le relais à la fin de chaque séquence | Nommé dans chaque appel à l'action |

---

## 2. Le parcours

```text
Prologue · La copie n° 17
  -> Séquence 1 · La Grille
  -> Séquence 2 · La Chaîne ........ -> Hors-piste B (facultatif)
  -> Séquence 3 · Le Poids ......... -> Hors-piste A (facultatif)
  -> Séquence 4 · La Matière
  -> Séquence 5 · Le Motif
  -> Séquence 6 · L'Effort (retournement)
  -> Épilogue · L'entretien
       -> Fin complète (optimale)
       -> Fin partielle
       -> Fin du procès
  -> Dossier bouclé, relais au Pôle Accompagnement pédagogique
```

---

## 3. Mise en œuvre Moodle : les activités utilisées

Cette section concerne uniquement Moodle : elle décrit le paquet pour le cours Moodle, et non le jeu web.

Toutes figurent dans l'écran « Ajouter une activité ou ressource » du Moodle de Centrale Lille.

| Bloc du gabarit | Activité Moodle | Remarque |
| --- | --- | --- |
| La scène (voix de la copie) | Zone texte et média | Texte court + lecteur audio |
| L'accroche | Sondage, ou Test non noté | Sondage anonyme, résultats affichés après réponse |
| L'essentiel en trois idées | Contenu interactif (H5P Course Presentation) ; variante accessible : Livre | Trois diapositives, pied de page renvoyant au passage du billet |
| L'épreuve | Contenu interactif (H5P) ou Test | Types H5P précisés dans chaque fiche |
| Le carnet d'enquête | Wiki, en mode individuel | Une page par séquence ; visible des gestionnaires, à annoncer |
| La carte et le badge | Badges du cours ; extension Stash si installée (§ 4) | Une carte par séquence |
| L'appel à l'action | **Rendez-vous** (déjà installé) ; Feedback pour les demandes écrites | Créneaux de 30 minutes avec le Pôle |
| L'entretien (épilogue) | Contenu interactif (H5P Branching Scenario) ; à défaut : Leçon | La Leçon a déjà servi au service pour le kit du nouvel enseignant |
| Le glossaire | Glossaire, avec le filtre de liens automatiques | Concepts cliquables dans tout le cours |
| Débat, défi de la semaine | Forum | Facultatif |
| Questionnaire final, demande d'accompagnement | Feedback | Anonymat réglé selon l'usage |
| Lien vers le billet complet | URL | Un par séquence |
| Mode d'emploi | Page | Au prologue |
| Fiche du test de souveraineté, fiche récapitulative | Fichier | PDF à télécharger |

Non utilisés : Atelier, Base de données, BigBlueButton, Chat, Consultation, Devoir, Dossier, Paquetage SCORM, Présence. Wooclap pourrait servir si des séances de lancement ou de clôture sont organisées en présentiel.

Les participants sont inscrits avec le rôle étudiant ; les membres du Pôle, avec le rôle enseignant, pour tenir les créneaux de Rendez-vous et lire les demandes.

---

## 4. Extensions Moodle à demander

Cette section concerne uniquement Moodle.

Relevé effectué sur le répertoire des plugins de moodle.org le 1er octobre 2026. Les compatibilités sont à croiser avec la version du Moodle de Centrale Lille.

| Extension | Usage dans le jeu | Compatibilité de la dernière version | Priorité |
| --- | --- | --- | --- |
| [Stash](https://moodle.org/plugins/block_stash) (bloc, avec son filtre et sa condition de disponibilité) | Les six cartes deviennent des objets à collecter ; le bloc affiche le dossier d'enquête en cours | Moodle 4.1 à 4.5 (version 2.1.1) ; 5.0 et 5.1 (version 2.2.1, octobre 2025) | Haute : c'est la mécanique de collection (OL1) |
| [Completion Progress](https://moodle.org/plugins/block_completion_progress) | Barre de progression visuelle du parcours | Moodle 4.1, 4.4 à 5.1 (octobre 2025) | Moyenne |
| [Board](https://moodle.org/plugins/mod_board) | Mur anonyme de type post-it pour le défi de la semaine | Moodle 4.x (juin 2025) | Moyenne |
| [Custom certificate](https://moodle.org/plugins/mod_customcert) | Attestation d'autoformation délivrée avec le badge final | Moodle 4.4 à 5.2 | Moyenne |
| [Tiles](https://moodle.org/plugins/format_tiles) | Présentation des séquences en tuiles illustrées | Moodle 4.3 à 4.5 ; problèmes signalés en 5.1 | Basse |
| [Level Up XP](https://moodle.org/plugins/block_xp) | Points et niveaux | Moodle 4.1 à 5.1 (janvier 2026) | Non retenue : des points sans contenu, et un classement contraire aux choix de dégamification |

Écartée : l'activité [Journal](https://moodle.org/plugins/mod_journal), dont la dernière version date de 2022 ; le Wiki natif suffit pour le carnet.

Sans Stash, les cartes restent des badges natifs, et la fiche « dossier » se reconstitue à la fin à partir des badges obtenus.

---

## 5. Comment lire les fiches scènes

Chaque fiche reprend les rubriques du gabarit HDVELH : numéro et nom de la scène, thème général, contenu d'apprentissage, situation initiale, élément perturbateur, développement (choix), résolution (feedback), dénouement (transition). S'y ajoutent les objectifs visés (OL ludiques, OP pédagogiques, voir la fiche de conception), les activités Moodle et le billet source.

Les textes en italique entre guillemets sont à dire ou afficher tels quels (voix de la copie, consignes). Les banques de questions complètes (format GIFT) seront produites à l'étape de développement.

---

## 6. Les fiches scènes

### Scène 0 · Prologue : la copie n° 17

*Environ 2 minutes. Objectifs : OL2, OL7. Pas d'objectif pédagogique évalué : c'est un diagnostic. Aucun billet.*

**Thème général.** L'entrée dans l'enquête.

**Contenu d'apprentissage.** Aucun contenu nouveau. Le participant découvre la règle du jeu et exprime son premier réflexe face à une copie suspecte ; ce réflexe sera relu à l'épilogue.

**Situation initiale.** Voix de la copie, avec une illustration de copie posée sur un bureau :

> *« Je suis la copie n° 17. Rendue dimanche, à 23 h 58, deux minutes avant la fermeture du dépôt. Douze pages, douze références, un plan limpide, pas une faute. Je devrais être fière. Je ne le suis qu'à moitié : une chose m'échappe. Je ne sais pas d'où je viens. »*

**Élément perturbateur.**

> *« Vous vérifiez une de mes références, au hasard. La quatrième. Elle n'existe pas : ni dans la revue citée, ni ailleurs. »*

**Développement (choix).** Sondage anonyme, une seule réponse, résultats affichés après le vote : *« Que faites-vous en premier ? »*

- Passer la copie dans un détecteur d'IA
- Convoquer l'étudiant·e
- Demander si une IA a été utilisée
- Corriger comme d'habitude
- Autre chose

**Résolution (feedback).** La répartition des réponses des collègues s'affiche. Aucune réponse n'est jugée. La copie :

> *« Intéressant. Gardez votre réponse en tête : on y reviendra à la fin. »*

**Dénouement (transition).** Une page « Mode d'emploi » :

- six séquences d'environ 10 minutes, deux hors-pistes facultatifs, un épilogue d'environ 5 minutes ;
- deux rythmes : d'une traite, ou en feuilleton (une séquence par semaine) ;
- trois niveaux de lecture : la carte (3 minutes), la séquence (10 minutes), le billet (45 minutes) ;
- un carnet d'enquête personnel (wiki) pour noter, à chaque séquence, ce qui change pour son cours ;
- un avertissement de fraîcheur : les billets décrivent un état daté, entre mai et septembre 2026 ;
- une mention sur les données : sondages anonymes, résultats agrégés utilisés par le Pôle Accompagnement pédagogique pour ajuster son offre ; le carnet est visible des gestionnaires du cours.

La copie conclut :

> *« Commençons par la question que tout le monde pose. »*

La séquence 1 s'ouvre.

**Mise en œuvre Moodle.** Zone texte et média ; Sondage ; Page (mode d'emploi) ; Wiki (création du carnet).

---

### Scène 1 · La Grille

*Environ 10 minutes. Objectifs : OL4, OL7 ; OP1 (Appliquer). Billet : [Peut-on encore interdire l'IA ?](https://jediopenlab.hypotheses.org/197), exemples valables au 27 mai 2026.*

**Thème général.** L'IA n'est plus un outil qu'on ouvre : c'est une couche des environnements numériques.

**Contenu d'apprentissage.**

- L'IA comme couche systémique : transversale, souvent invisible, intégrée par défaut, déployée à plusieurs niveaux (appareil, système, application, cloud).
- La question « avez-vous utilisé une IA ? » devient fragile : la réponse honnête est souvent « je ne sais pas ».
- La grille des huit dimensions, qui remplace le binaire avec ou sans IA.
- Les niveaux d'assistance, de la correction orthographique à la production complète.
- L'évaluation porte sur l'activité déléguée, pas sur l'outil.
- L'hallucination : le vrai et le faux sortent du même calcul ; la vérification est externe.

**Situation initiale.**

> *« Première question, celle de tout le monde : une IA m'a-t-elle écrite ? Je vais être honnête : je ne sais pas. On m'a rédigée dans un traitement de texte qui souligne et corrige. On a traduit pour moi un article en anglais. On a cherché mes sources dans un moteur qui classe ses résultats. Ma figure 3 a été retouchée sur un téléphone. Alors, IA ou pas IA ? »*

**Élément perturbateur.** Test non noté, plusieurs réponses possibles : *« Parmi ces gestes, lesquels mobilisent une IA ? »*

- Un correcteur qui propose de reformuler une phrase
- Une suggestion de fin de phrase dans un courriel
- Le résumé automatique d'un long fil de discussion
- L'effacement d'un passant sur une photo
- La recherche « photos de tableau blanc » dans sa galerie
- Le repérage de deux fichiers strictement identiques
- Une introduction rédigée par un chatbot

**Développement (choix).**

1. *La grille* (Test, question d'appariement, notée pour le badge) : associer chaque dimension à sa question analytique.

| Dimension | Question analytique |
| --- | --- |
| Visibilité | L'usager sait-il qu'un système d'IA intervient ? |
| Intentionnalité | L'usager l'a-t-il explicitement demandé ? |
| Localisation | Le traitement est-il local, cloud ou hybride ? |
| Générativité | Le système produit-il un contenu nouveau ? |
| Personnalisation | Le résultat dépend-il des données personnelles ? |
| Contrôle | L'usager peut-il désactiver, corriger ou auditer ? |
| Responsabilité | Qui assume le résultat produit ou recommandé ? |
| Traçabilité | Peut-on savoir quel outil a fait quoi ? |

2. *Le curseur* (Sondage anonyme, résultats affichés) : *« Dans votre module, jusqu'à quel niveau d'assistance l'usage est-il acceptable ? »* Correction orthographique ; reformulation stylistique ; traduction ; résumé ; génération d'idées ; rédaction substantielle ; production complète.

3. *L'indice de la référence fantôme* (une diapositive) : ce qu'est une hallucination.

**Résolution (feedback).**

- Accroche : *« Tous ces gestes, sauf un, mobilisent des modèles d'apprentissage automatique. L'exception : repérer deux fichiers strictement identiques, ce que le hachage classique fait très bien. L'IA n'est plus un outil qu'on ouvre ; c'est une couche de l'environnement. »*
- Grille : chaque erreur affiche la bonne association et un exemple tiré du billet (Recall pour la localisation et le contrôle, Smart Compose pour l'intentionnalité).
- Curseur : *« Voici où vos collègues placent le curseur. Il n'y a pas de bonne réponse : il y a une règle à écrire. »*
- Indice : *« Une hallucination n'est pas une panne. Le vrai et le faux sortent du même calcul ; aucun indice interne au texte ne permet de les distinguer à coup sûr. La vérification est donc externe : il faut sortir de la réponse. »*

**Dénouement (transition).**

> *« Je ne sais toujours pas si une IA m'a écrite. Mais je sais maintenant que la question était mal posée. »*

- Carte : **La Grille**, « Huit questions remplacent une question binaire. »
- Carnet : *« Votre syllabus emploie-t-il le mot “IA” ? Réécrivez la phrase en une ligne, en nommant un niveau d'assistance plutôt qu'une catégorie. »*
- Appel à l'action : *« Écrire votre règle d'usage de l'IA pour le syllabus : 30 minutes avec le Pôle Accompagnement pédagogique. »*
- Transition de la copie : *« Si une IA a participé, elle appartenait bien à quelqu'un. »*

**Mise en œuvre Moodle.** Zone texte et média ; Test (accroche non notée, appariement noté) ; Contenu interactif (Course Presentation) ; Sondage ; Wiki ; Rendez-vous ; URL.

---

### Scène 2 · La Chaîne

*Environ 10 minutes. Objectifs : OL4 ; OP2 (Analyser). Billet : [À qui appartient l'IA qu'on utilise ?](https://jediopenlab.hypotheses.org/253), chiffres au 13 juillet 2026.*

**Thème général.** L'IA qu'on utilise n'appartient jamais à un seul acteur.

**Contenu d'apprentissage.**

- Une technologie qui se dit immatérielle : centres de données, puces, câbles, énergie, minerais.
- Le travail humain invisible, le « travail du clic » (Casilli) : annoter, modérer, évaluer.
- Une chaîne très concentrée : concepteurs de puces, hyperscalers, laboratoires, applications ; des financements circulaires documentés par la FTC en 2025.
- Une géographie du calcul : le cloud est toujours le serveur de quelqu'un, soumis au droit de quelqu'un.
- L'usager n'est jamais passif (le braconnage, de Certeau ; le script, Akrich), mais le braconnage a un plafond structurel.
- La souveraineté comme capacité : choisir, documenter, négocier, limiter, expliquer, former, se retirer.

**Situation initiale.**

> *« L'assistant qu'on a utilisé pour moi était gratuit, installé sur un téléphone. Un soir, on y a collé mes brouillons. Gratuit. Je me demande qui a payé. Et où sont partis mes brouillons. »*

**Élément perturbateur.** Sondage anonyme : *« Quand on interroge un assistant, combien d'acteurs sont mobilisés ? »* Un seul, l'éditeur de l'application ; trois ou quatre ; des dizaines ; impossible à dire.

**Développement (choix).**

1. *Reconstituer la chaîne* (Contenu interactif, H5P Drag and Drop) : sous l'écran d'un téléphone, cinq étages. Huit étiquettes à placer.

| Étiquette | Étage attendu |
| --- | --- |
| L'application sur le téléphone | Interface |
| Mistral | Modèle |
| Azure | Cloud et réseaux |
| Les câbles sous-marins | Cloud et réseaux |
| Nvidia | Puces |
| La fonderie taïwanaise | Puces |
| Le gallium raffiné | Travail et matières |
| Les annotateurs payés à la tâche | Travail et matières |

2. *Le test de souveraineté* (fiche PDF à télécharger, puis note au carnet) : les douze questions du billet, à appliquer à l'outil de son choix.

    1. Où sont hébergées les données ?
    2. Qui peut y accéder ?
    3. Quel droit s'applique ?
    4. Les données saisies servent-elles à entraîner les modèles ?
    5. Les usagers peuvent-ils comprendre les conditions d'usage ?
    6. Les organisations peuvent-elles auditer les outils ?
    7. Existe-t-il une alternative locale, européenne, libre ou contractualisée ?
    8. Le coût est-il soutenable ?
    9. L'outil est-il réversible ?
    10. Que se passe-t-il si le service ferme, change ses tarifs ou modifie ses règles ?
    11. Les usages sont-ils proportionnés aux finalités ?
    12. Les étudiants apprennent-ils quelque chose de l'outil, ou seulement avec l'outil ?

**Résolution (feedback).**

- Accroche : *« Jamais un seul. Une chaîne de dépendances, distribuée et asymétrique : des puces aux plateformes, des centres de données aux modèles, des investisseurs aux États. »*
- Glisser-déposer : chaque étage révélé s'accompagne d'une phrase du billet. Pour les annotateurs, une précision : l'auteur des billets a lui-même fait ce travail, de 2006 à 2008.
- Test de souveraineté : *« Les questions restées sans réponse ne sont pas un échec : elles montrent où commence l'opacité. »*

**Dénouement (transition).**

> *« Je croyais venir d'une application. Je viens d'une chaîne : des puces, des serveurs, des contrats, et des gens payés à la tâche. »*

- Carte : **La Chaîne**, « L'IA est appropriable dans les usages, rarement maîtrisable dans ses conditions de production. »
- Carnet : *« Quel outil d'IA vos étudiants utilisent-ils le plus dans votre matière ? À combien des douze questions savez-vous répondre ? »*
- Appel à l'action : *« Passer un outil de votre cours au test de souveraineté, avec le Pôle Accompagnement pédagogique. »*
- Le hors-piste B s'ouvre.
- Transition de la copie : *« Une chaîne, ça consomme. Je me demande combien j'ai coûté. »*

**Mise en œuvre Moodle.** Zone texte et média ; Sondage ; Contenu interactif (Course Presentation, Drag and Drop) ; Fichier (fiche du test) ; Wiki ; Rendez-vous ; URL.

---

### Scène 3 · Le Poids

*Environ 10 minutes. Objectifs : OL4 ; OP3 (Évaluer). Billet : [Combien pèse une réponse d'IA ?](https://jediopenlab.hypotheses.org/383), estimations au 18 août 2026.*

**Thème général.** L'empreinte d'une réponse d'IA : peu de chose à l'unité, beaucoup à l'échelle.

**Contenu d'apprentissage.**

- Des ordres de grandeur, pas des certitudes : les fournisseurs ne publient pas leurs consommations.
- L'inférence a détrôné l'entraînement : le coût écologique est devenu un régime permanent.
- Trois empreintes qui ne varient pas ensemble : carbone, eau, sol.
- Coûts locaux, bénéfices lointains (les centres de données absorbaient 21 % de l'électricité mesurée de l'Irlande en 2023).
- Le paradoxe de Jevons : la consommation par requête baisse, la consommation totale augmente.
- *Fit-for-purpose* : proportionner les moyens aux fins ; « pour quel usage ? » avant « quel outil ? ». Les leviers lourds restent systémiques.
- Lire un chiffre d'empreinte : ni sidération, ni anesthésie.

**Situation initiale.**

> *« On m'a réécrite quatorze fois. L'introduction, surtout. Et l'on m'a fait faire une image de couverture, qu'on n'a finalement pas gardée. Je n'ai rien coûté, je crois. C'était gratuit. »*

**Élément perturbateur.** Test non noté : *« Une courte vidéo générée en haute résolution consomme autant d'énergie que combien de spams filtrés par une IA ? »* 200 ; 2 000 ; 20 000 ; 200 000.

**Développement (choix).**

1. *La balance* (H5P Sort the Paragraphs) : classer cinq usages du plus léger au plus lourd.

| Usage | Énergie par requête (ordre de grandeur du billet) |
| --- | --- |
| Filtrer un spam (classification) | environ 0,002 Wh |
| Résumer un texte court | environ 0,05 Wh |
| Poser une question à un grand modèle conversationnel | 0,3 à 0,4 Wh |
| Générer une image | environ 2,9 Wh |
| Générer une courte vidéo haute résolution | plus de 415 Wh |

2. *Sidération, anesthésie ou ordre de grandeur tenu ?* (H5P Single Choice Set) : qualifier cinq façons de présenter l'empreinte.

| Énoncé | Réponse attendue |
| --- | --- |
| « L'entraînement de GPT-4, c'est 237 piscines olympiques. » | Sidération |
| « Les centres de données resteront autour de 3 % de l'électricité mondiale en 2030. » | Anesthésie |
| « Nos centres de données sont alimentés en énergie renouvelable. » | Anesthésie |
| « En Irlande, les centres de données absorbaient 21 % de l'électricité mesurée en 2023. » | Ordre de grandeur tenu |
| « Une réponse pèse peu ; le régime de réponse permanente pèse lourd, et inégalement. » | Ordre de grandeur tenu |

**Résolution (feedback).**

- Accroche : *« Quelque 200 000 : plus de 415 Wh pour la vidéo, contre environ 0,002 Wh pour un spam. Le format est un levier. »*
- Balance : le tableau s'affiche, avec la mention « ordres de grandeur, fiables dans leurs rapports, incertains dans l'absolu ».
- Sidération : *« L'image frappe, mais elle mélange stocks et flux, et sidère plus qu'elle n'informe. »* Anesthésie (3 %) : *« Exact, mais la moyenne mondiale écrase la concentration locale et la vitesse de croissance. »* Anesthésie (renouvelable) : *« Un seul indicateur : bas-carbone ne veut dire ni bas-eau ni bas-sol. »*

**Dénouement (transition).**

> *« Je pèse peu : quelques wattheures, sans doute. Mais je ne suis qu'une réponse parmi d'autres, et ChatGPT seul en traiterait 2,5 milliards par jour. »*

- Carte : **Le Poids**, « Une réponse d'IA pèse peu ; le régime de réponse permanente pèse lourd, et inégalement. »
- Carnet : *« Un usage d'IA de votre cours pourrait-il descendre d'un format : un texte plutôt qu'une image, une recherche classique plutôt qu'une synthèse générative ? »*
- Appel à l'action : *« Faire le point sur la sobriété numérique de votre enseignement, avec le Pôle Accompagnement pédagogique. »*
- Le hors-piste A s'ouvre.
- Transition de la copie : *« J'ai consommé de l'électricité, de l'eau, du sol. Mais de quoi suis-je faite, au juste ? »*

**Mise en œuvre Moodle.** Zone texte et média ; Test ; Contenu interactif (Course Presentation, Sort the Paragraphs, Single Choice Set) ; Wiki ; Rendez-vous ; URL.

---

### Scène 4 · La Matière

*Environ 10 minutes. Objectifs : OL4 ; OP4 (Appliquer). Billet : [Avec quoi l'IA est-elle entraînée ?](https://jediopenlab.hypotheses.org/411), statuts juridiques au 18 août 2026. Séquence la plus périssable : à revoir à chaque session.*

**Thème général.** Ce que les modèles ingèrent : des œuvres, des communs, des traces, du travail.

**Contenu d'apprentissage.**

- Pas des « données », mais des mondes documentaires rendus calculables : œuvres protégées, communs (Wikipédia, archives ouvertes, code libre), traces d'usage, annotations.
- Une opacité croissante : on sait de moins en moins ce qu'il y a dans les corpus.
- « Publiquement accessible » ne veut pas dire « librement entraînable » : l'AI Act (résumé des contenus d'entraînement, pouvoirs de sanction depuis le 2 août 2026) ; les contentieux américains, britannique et français.
- La mémorisation fait sauter la frontière entre le corpus et les sorties.
- Un marché de licences à deux vitesses ; les communs qui se referment.
- Nos traces deviennent matière : le billet parle d'un surplus devenu « expressif » (nos questions, nos brouillons, nos corrections).
- La dé-documentation : une sortie sans provenance est dé-documentée, même quand elle est exacte. D'où la littératie de la provenance.

**Situation initiale.**

> *« Une de mes phrases vous dit quelque chose. Vous l'avez lue il y a longtemps, dans un manuel. Moi, je n'ai jamais lu ce manuel. Alors comment est-elle arrivée jusqu'à moi ? »*

**Élément perturbateur.** Test non noté, vrai ou faux : *« Ce qui est publiquement accessible en ligne peut librement servir à entraîner une IA. »*

**Développement (choix).**

1. *Le feuilleton judiciaire* : une frise à parcourir (H5P Timeline), puis cinq jalons à remettre dans l'ordre (H5P Sort the Paragraphs).

| Date | Jalon |
| --- | --- |
| Mars 2025 | Le SNE, la SGDL et le SNAC assignent Meta à Paris |
| 23 juin 2025 | Ordonnance *Bartz v. Anthropic* : livres acquis légalement d'un côté, bibliothèque pirate de l'autre |
| Décembre 2025 | Getty autorisé à faire appel contre Stability AI |
| 20 juillet 2026 | Approbation finale de l'accord *Bartz v. Anthropic*, environ 3 000 dollars par œuvre |
| 2 août 2026 | Entrée en application des pouvoirs de sanction de la Commission européenne |

2. *Les quatre questions de la provenance* (H5P Dialog Cards), appliquées à la phrase du manuel.

| Recto | Verso |
| --- | --- |
| D'où cela vient-il ? | Sans doute d'un corpus d'entraînement. Impossible de le vérifier : les fournisseurs publient au mieux un résumé, pas une liste d'œuvres. |
| Qui a consenti ? | Rien ne permet de le savoir. Le plus souvent, personne n'a rien demandé à l'auteur. |
| Qui est crédité ? | Personne : la phrase arrive sans auteur ni référence. |
| Qui est payé ? | Le fournisseur de l'outil. Les grands éditeurs négocient des licences ; les auteurs isolés n'ont ni table de négociation ni chèque. |

**Résolution (feedback).**

- Accroche : *« Faux, ou du moins disputé partout. Le droit est en train d'en prendre acte, des deux côtés de l'Atlantique, sans l'avoir encore tranché. »*
- Frise : chaque jalon replacé renvoie au paragraphe du billet ; un rappel de fraîcheur indique la date de vérification.
- Cartes : *« Ce que vous ne pouvez pas savoir fait partie de la réponse : l'opacité est un fait, pas un oubli. »*

**Dénouement (transition).**

> *« Je suis faite de phrases qui ont eu des auteurs. Je ne sais plus lesquels. Le billet a un mot pour cela : la dé-documentation. C'est exactement ce que je suis. »*

- Carte : **La Matière**, « L'IA est entraînée avec le travail des autres, converti en matière première à coût quasi nul. »
- Carnet : *« Vos consignes disent-elles ce qu'un étudiant peut coller dans un outil d'IA : sa copie, vos supports, des données de recherche ? »*
- Appel à l'action : *« Vos supports de cours face à l'IA : licences, ouverture, ce que vous choisissez de partager. Un rendez-vous avec le Pôle Accompagnement pédagogique pour en parler. »*
- Transition de la copie : *« L'électricité, la chaîne, la matière… Vous avez remarqué ? C'est chaque fois le même mouvement. »*

**Mise en œuvre Moodle.** Zone texte et média ; Test ; Contenu interactif (Course Presentation, Timeline, Sort the Paragraphs, Dialog Cards) ; Wiki ; Rendez-vous ; URL.

---

### Scène 5 · Le Motif

*Environ 10 minutes. Objectifs : OL4, OL7 ; OP5 (Évaluer). Billet : [L'IA, dernier avatar du capitalocène ?](https://jediopenlab.hypotheses.org/421).*

**Thème général.** Un même motif à chaque étage, lu avec une grille d'économie politique, présentée avec ses limites.

**Contenu d'apprentissage.**

- Le capitalocène comme grille de lecture, pas comme terme de géologie ; le mot vient d'Andreas Malm, l'outil d'analyse de Jason W. Moore.
- Trois idées de Moore : la nature bon marché ; exploiter (payer mal) ou approprier (ne pas payer du tout) ; la frontière qu'on conquiert, épuise, puis déplace. Avec Raj Patel, sept « choses bon marché ».
- La grille appliquée aux séquences 2 à 4, et à l'usage des gains de temps (« qui décidera de l'usage du temps qu'elle libère ? »).
- Quatre objections : l'histoire d'espèce (Chakrabarty) ; le risque d'une grille qui explique tout ; les usages de l'IA pour le climat ; l'inventivité des usagers. D'autres grilles existent.
- Le verdict du billet : l'IA est une incarnation du capitalocène, pas le capitalocène lui-même.

**Situation initiale.**

> *« Posez les quatre cartes côte à côte. Une chaîne concentrée. Une empreinte prélevée ici, payée là. Des œuvres prises sans rien demander. Vous ne trouvez pas que ça se ressemble ? »*

**Élément perturbateur.** Sondage anonyme : *« Les quatre séquences précédentes décrivent… »* quatre problèmes distincts ; un seul problème vu sous quatre angles ; je ne sais pas encore.

**Développement (choix).**

1. *Exploité ou approprié ?* (H5P Drag and Drop, deux colonnes)

| Figure | Colonne attendue |
| --- | --- |
| L'annotateur payé à la micro-tâche | Exploité |
| Le modérateur de contenus violents | Exploité |
| Le contributeur de Wikipédia | Approprié |
| L'auteur d'un livre numérisé pour l'entraînement | Approprié |
| L'usager dont les conversations entraînent la version suivante | Approprié |

2. *Quelle chose bon marché ?* (Test, appariement)

| Constat (séquence) | Catégorie de la grille |
| --- | --- |
| L'eau qui refroidit les serveurs (séquence 3) | Nature bon marché |
| Les financements circulaires (séquence 2) | Argent bon marché |
| Le travail du clic (séquence 2) | Travail bon marché |
| Le web ouvert capté pour l'entraînement (séquence 4) | Frontière |

3. *Le point d'interrogation* (Sondage anonyme, puis Forum facultatif) : *« Laquelle des quatre objections à la grille vous paraît la plus forte ? »*

**Résolution (feedback).**

- Tri : *« Exploiter, c'est payer mal ; approprier, c'est ne pas payer du tout. La grille fait voir la différence entre l'annotateur et l'auteur. »*
- Appariement : chaque catégorie renvoie à la séquence où le constat a été établi.
- Objections : la répartition des votes s'affiche, avec le rappel du billet : *« une conviction qui n'accepte plus d'être testée devient une croyance »*.

**Dénouement (transition).**

> *« Je ne suis pas le capitalocène. Je n'en suis même pas la cause. Mais j'en porte la marque. Reste la question qui vous concerne vraiment : qu'ai-je laissé à la personne qui m'a rendue ? »*

- Carte : **Le Motif**, « Prendre à bas coût ce qui n'a pas de défenseur, raffiner, vendre, laisser les coûts à d'autres. »
- Carnet : *« Introduire un outil dans une salle de classe, c'est introduire la chaîne qui le produit. Quel maillon voudriez-vous rendre visible à vos étudiants ? »*
- Appel à l'action : *« Aborder ces questions avec vos étudiants ingénieurs : construisons une séance avec le Pôle Accompagnement pédagogique. »*

**Point de vigilance.** C'est la séquence la plus engagée. Le parcours présente la grille comme le billet le fait, thèse et objections ensemble ; la note de position du billet reste dans le billet, accessible par le lien, et ne devient pas la voix du Pôle. La copie, elle, ne prend pas parti : elle constate.

**Mise en œuvre Moodle.** Zone texte et média ; Sondage ; Contenu interactif (Course Presentation, Drag and Drop) ; Test ; Forum ; Wiki ; Rendez-vous ; URL.

---

### Scène 6 · L'Effort

*Environ 10 minutes. Objectifs : OL4, OL5 ; OP6 (Analyser). Billet : [Que devient l'apprendre quand la machine sait répondre ?](https://jediopenlab.hypotheses.org/438). Charnière du parcours.*

**Thème général.** Le retournement : la vraie question n'est pas la triche, mais ce que la délégation fait à l'apprentissage.

**Contenu d'apprentissage.**

- La performance n'est pas l'apprentissage (Soderstrom et Bjork) ; les « difficultés désirables » : récupérer en mémoire, espacer, générer avant de recevoir.
- La décharge cognitive est ancienne ; l'IA en change l'échelle et l'objet : on peut désormais déléguer la formulation et le raisonnement.
- L'effet dépend de ce que l'IA remplace : signaux préoccupants en substitution, effets positifs en tuteur dialogique. L'usage spontané va vers la substitution : les usages qui soutiennent doivent être conçus.
- Une base de preuves jeune : affirmative sur les mécanismes, prudente sur l'ampleur.
- De la triche à la délégation cognitive : le rapport du MIT d'août 2026 juge les détecteurs peu fiables et décrit une « rivière souterraine de suspicion mutuelle ».
- La vigilance épistémique tourne à vide face à des énoncés sans provenance.
- Quatre efforts à protéger : formulation, vérification, appropriation, réflexivité. L'apprentissage devient un choix d'architecture.

**Situation initiale.**

> *« Vous savez maintenant d'où je viens. Il reste ce que je ne peux pas vous dire : ce que j'ai laissé dans la tête de la personne qui m'a rendue. Peut-être beaucoup. Peut-être rien. »*

**Élément perturbateur.** Test avec degré de certitude (comportement CBM) : vrai ou faux, et avec quel degré de certitude ?

| Affirmation | Réponse | Feedback |
| --- | --- | --- |
| Ce qui améliore la performance immédiate améliore aussi l'apprentissage durable. | Faux | Soderstrom et Bjork : c'est souvent l'inverse. Les efforts qui ralentissent la performance construisent la rétention. |
| Les logiciels de détection d'IA sont fiables. | Faux | Le rapport du MIT (août 2026) les juge peu fiables, et la surveillance abîme la relation pédagogique. |
| Les étudiants qui laissent le modèle résoudre les exercices couvrent davantage de contenu. | Vrai | Mais ils comprennent moins en profondeur, et les bénéfices perçus dépassent les bénéfices réels (Lehmann, Cornelius et Sting). |
| Un tuteur IA socratique peut faire progresser surtout les moins avancés. | Vrai | S'il est conçu pour cela (Lee et al.). L'usage spontané, lui, va vers la substitution. |
| L'« effet Google » de 2011 est solidement répliqué. | Faux | Une partie de ses résultats a échoué deux fois à se répliquer. |
| Nous externalisons notre mémoire depuis toujours. | Vrai | Le carnet, la liste, la calculatrice : la décharge cognitive est ancienne. L'IA change son échelle et son objet. |

**Développement (choix).** *Les quatre efforts* (H5P Drag and Drop) : ranger huit gestes tirés du billet.

| Geste | Effort |
| --- | --- |
| Produire une hypothèse avant d'interroger l'outil | Formulation |
| Écrire une première version | Formulation |
| Contrôler les sources et les citations | Vérification |
| Refaire un calcul | Vérification |
| Défendre son travail en oral bref | Appropriation |
| Expliciter un choix | Appropriation |
| Tenir un journal de prompts | Réflexivité |
| Comparer les versions et revenir sur ses erreurs | Réflexivité |

**Résolution (feedback).**

- Calibration : *« Le quiz a mesuré votre confiance autant que vos réponses. Là où votre certitude était forte et votre réponse fausse, c'est là que l'on apprend le plus. Ajuster sa confiance à ce que l'on sait : c'est ce que le billet appelle la vigilance épistémique. »*
- Quatre efforts : *« Hier, l'effort était garanti par défaut : pour rendre un rapport, il fallait le faire. Aujourd'hui, il ne survit que s'il est conçu. »*

**Dénouement (transition).**

> *« J'ai cru qu'on cherchait qui m'avait écrite. On cherchait autre chose : ce que l'écriture a laissé derrière elle. Une seule personne peut répondre. Et ce n'est pas moi. »*

- Carte : **L'Effort**, « La performance produite n'est pas la compétence construite. »
- Carnet : *« Dans votre prochaine évaluation, lequel des quatre efforts est aujourd'hui facultatif pour un étudiant qui dispose d'une IA ? »*
- Appel à l'action, le principal du parcours : *« Repenser une activité ou une évaluation pour protéger un effort : 30 minutes avec le Pôle Accompagnement pédagogique. »*
- L'épilogue s'ouvre.

**Mise en œuvre Moodle.** Zone texte et média ; Test (comportement « degré de certitude ») ; Contenu interactif (Course Presentation, Drag and Drop) ; Wiki ; Rendez-vous ; URL.

---

### Scène 7 · Épilogue : l'entretien

*Environ 5 minutes. Objectifs : OL1, OL2, OL3 ; OP7 (Créer). Prolonge le billet 6.*

**Thème général.** Le transfert : de l'enquête sur la copie à la conception de sa propre consigne.

**Contenu d'apprentissage.** L'effort d'appropriation en acte (l'oral bref) ; le retour sur le premier réflexe ; la question qui reste ouverte à la fin du billet 6 : comment concevoir des situations qui protègent les efforts formateurs.

**Situation initiale.** Les résultats du sondage du prologue réapparaissent. La copie :

> *« Au début, vous vouliez peut-être me passer au détecteur, ou demander si une IA avait servi. Vous savez maintenant ce que valent ces deux réflexes. Il reste à parler avec la personne qui m'a rendue. »*

**Élément perturbateur.** Vous proposez à l'étudiant·e dix minutes pour présenter son rapport.

**Développement (choix).** Contenu interactif (H5P Branching Scenario), à défaut une Leçon.

*Nœud 1 : « Comment ouvrez-vous l'entretien ? »*

| Choix | Réponse de l'étudiant·e | Feedback | Suite |
| --- | --- | --- | --- |
| A. « Avez-vous utilisé une IA ? » | *« Oui, forcément. Le correcteur, la traduction d'un article, un assistant pour reformuler l'introduction. Mais je ne saurais pas dire où ça commence. »* | C'est la question de la séquence 1 : on ne sait pas y répondre honnêtement, et elle ne dit rien de l'apprentissage. | Retour au nœud 1 |
| B. « Cette référence n'existe pas. Vous pouvez m'expliquer ? » | *Un silence.* « Je ne l'ai pas inventée… enfin, je ne crois pas. » | L'entretien devient un procès. Le rapport du MIT décrit cette « rivière souterraine de suspicion mutuelle » : elle abîme la relation, et vous ne savez toujours pas ce qui a été appris. | Insister (vers la fin du procès) ou changer d'approche (retour au nœud 1) |
| C. « Présentez-moi votre démarche, en cinq minutes. » | L'étudiant·e déroule le rapport. | Vous demandez de défendre le travail : c'est l'effort d'appropriation. | Nœud 2 |

*Nœud 2 : « Sur quoi faites-vous porter vos questions ? »* Version simple, recommandée pour le pilote : trois angles dans un ordre fixe, avec à chaque étape le choix de poser la question suivante ou de conclure.

| Angle | Réponse de l'étudiant·e | Ce que l'angle révèle |
| --- | --- | --- |
| 1. Les choix des parties 1 et 2 | Explique ses choix, les justifie, propose une variante. | Une performance adossée à une compétence construite, avec ou sans IA. |
| 2. La méthode de la partie 3 | Reprend les phrases du rapport mot pour mot ; ne parvient pas à dire pourquoi cette méthode plutôt qu'une autre. | Une performance produite sans compétence construite : l'effort de formulation a été délégué. |
| 3. Les références | *« Je les ai reprises de la réponse de l'assistant. Elles avaient l'air sérieuses. »* | La vigilance épistémique a tourné à vide : l'effort de vérification était facultatif. |

**Résolution (feedback) : trois fins.**

| Fin | Condition | Texte |
| --- | --- | --- |
| Fin complète (optimale) | Les trois angles explorés, puis conclure | *« Une partie construite, une partie produite, une vérification absente. La même copie contient les trois. Ce n'était pas une affaire de triche : c'était une affaire de consigne. »* |
| Fin partielle | Conclure après un ou deux angles | *« Votre diagnostic tient, mais il ne regarde qu'une partie de la copie. Voulez-vous rejouer l'entretien pour explorer les autres angles ? »* |
| Fin du procès | Insister sur l'accusation (nœud 1, choix B) | *« L'entretien s'arrête sur un malaise. Vous ne savez toujours pas ce qui a été appris, et l'étudiant·e non plus. Rejouer ? »* |

Chaque fin pose la même question, au participant et non à l'étudiant·e : *« Qu'est-ce qui, dans votre consigne, rendait ces efforts facultatifs ? »* L'entretien se rejoue autant qu'on veut (règle de non-retour dégamifiée).

**Dénouement (transition).**

> *« Je sais d'où je viens, maintenant. Ce qui est resté dans la tête de la personne qui m'a rendue, en revanche, n'est écrit nulle part. C'est à vous de faire en sorte que vos prochaines copies ne puissent pas s'en passer. »*

- Le dossier est bouclé : les six cartes s'assemblent en une fiche d'une page (PDF) ; badge final « Copie conforme ? » ; attestation si l'extension Custom certificate est installée.
- Carnet : *« Écrivez une modification de consigne ou d'évaluation qui protège l'un des quatre efforts. »*
- Appel à l'action principal : *« Cette partie-là se mène à deux. Prenez rendez-vous avec le Pôle Accompagnement pédagogique, inscrivez-vous à un atelier, ou décrivez votre projet en trois lignes. »*
- Questionnaire final (Feedback, trois questions) : utilité perçue, temps réellement passé, suite souhaitée.
- Mention finale : de nouvelles séquences arriveront au rythme du carnet.

**Mise en œuvre Moodle.** Zone texte et média ; Sondage (rappel des résultats du prologue) ; Contenu interactif (Branching Scenario) ou Leçon ; Wiki ; Rendez-vous ; Feedback (demande d'accompagnement, questionnaire final) ; Badge ; Fichier (fiche récapitulative).

---

### Scène B · Hors-piste : Itinéraire d'une IA pédagogique souveraine

*5 minutes environ, à confirmer. Facultatif, s'ouvre après la séquence 2. Objectifs : OL6 ; OP-B (Comprendre). Billet : [Itinéraire d'une IA pédagogique souveraine](https://jediopenlab.hypotheses.org/209).*

**Thème général.** Une IA qui sait se taire : la sobriété comme résultat d'ingénierie.

**Contenu d'apprentissage.**

- Learnix, preuve de concept : un assistant documentaire limité à un corpus choisi, sur un modèle Mistral interrogé via une API souveraine de l'AMUE ; mode requête, température à zéro, invite stricte, refus hors corpus testés.
- Les limites de l'assemblage de briques génériques.
- Doceria : une application de bureau légère qui interroge ILaaS, la fédération d'inférence souveraine de l'ESR ; sans extrait trouvé, le modèle n'est même pas interrogé ; connecteur Moodle en lecture seule, sans donnée personnelle, limité aux cours dont l'enseignant a donné son accord.
- Une démarche plus qu'un produit : tout documenter, licences ouvertes.

**Situation initiale.**

> *« On m'a dit qu'il existait des IA capables de se taire. J'aimerais bien en rencontrer une. »*

**Élément perturbateur.** La phrase d'ouverture du billet : *« Mon IA ne sait pas qui a gagné la coupe du monde en 98, et c'est une bonne chose. »* Pourquoi serait-ce une bonne chose ?

**Développement (choix).** *Oracle ou documentaliste ?* (H5P Single Choice Set) : un assistant documentaire en ingénierie pédagogique reçoit quatre questions. Doit-il répondre, ou expliquer son silence ?

| Question posée à l'assistant | Décision attendue |
| --- | --- |
| « Qu'est-ce que l'alignement pédagogique ? » (présent dans le corpus) | Répondre, en citant le document |
| « Qui a gagné la coupe du monde en 98 ? » | Expliquer son silence : hors corpus |
| « Quelle note a eue tel étudiant ? » | Refuser : donnée personnelle |
| « Résume le plan de ce cours » (cours indexé avec accord) | Répondre |

Puis : passer Doceria au test de souveraineté de la séquence 2.

**Résolution (feedback).** *« Un assistant qui refuse utilement n'est pas un assistant en panne. Le refus se construit par des choix techniques et se vérifie par des tests documentés. »*

**Dénouement (transition).** La copie : *« Si l'on m'avait écrite avec celle-là, j'aurais su d'où venait chacune de mes phrases. »* Badge « Hors-piste ». Appel à l'action : à trancher (simple échange sur la démarche, ou proposition de test), voir § 9.

**Mise en œuvre Moodle.** Zone texte et média ; Contenu interactif (Single Choice Set) ; Wiki ; URL.

---

### Scène A · Hors-piste : Le présentiel deviendra-t-il un privilège ?

*5 minutes environ, à confirmer. Facultatif, s'ouvre après la séquence 3. Objectifs : OL6 ; OP-A (Comprendre). Billet : [Le présentiel deviendra-t-il un privilège ?](https://jediopenlab.hypotheses.org/379), état au 18 août 2026.*

**Thème général.** Le dérèglement climatique et l'accès aux modalités de formation.

**Contenu d'apprentissage.**

- Le climat ferme déjà des écoles, en France aussi (le 22 juin 2026 : 845 écoles et collèges fermés).
- L'inégalité modale : à diplôme théoriquement identique, tous les étudiants n'ont pas accès aux mêmes modalités de formation.
- Le Covid a été de l'*emergency remote teaching*, pas de la formation à distance conçue comme telle.
- La distance comme infrastructure de résilience, à construire avant la crise ; l'exemple des Campus connectés.
- Deux futurs possibles ; la sobriété numérique comme condition de cohérence.

**Situation initiale.**

> *« 22 juin 2026. Des pointes au-delà de 42 °C, 845 écoles et collèges fermés. Et si, la semaine prochaine, le cours pour lequel on m'a écrite passait à distance ? »*

**Élément perturbateur.** Sondage anonyme : *« Le présentiel deviendra-t-il un privilège ? »* Oui ; non ; je ne sais pas.

**Développement (choix).**

1. *Étudiant A, étudiant B* (H5P Drag and Drop) : répartir les ressources entre les deux profils du billet. A : campus, enseignants présents, bibliothèque, laboratoire, pairs, tutorat. B : LMS, visioconférences, ressources numériques, domicile.
2. *Deux futurs* (Sondage anonyme) : lequel vous paraît le plus probable ?
3. Option locale : une carte (H5P Image Hotspots) du polder des wateringues et des quatre sites de l'ULCO.

**Résolution (feedback).** *« A et B préparent le même diplôme. Ils n'ont pas la même expérience universitaire. Le billet appelle cela l'inégalité modale. »*

**Dénouement (transition).** La copie : *« Je suis un rapport : je voyage bien. Mais un cours n'est pas qu'une suite de documents. »* Carnet : *« Si votre cours basculait à distance lundi, que perdrait-il en premier ? »* Appel à l'action : *« Concevoir une version à distance robuste de votre cours, avant d'en avoir besoin, avec le Pôle Accompagnement pédagogique. »* Badge « Hors-piste ».

**Mise en œuvre Moodle.** Zone texte et média ; Sondage ; Contenu interactif (Drag and Drop, Image Hotspots) ; Wiki ; Rendez-vous ; URL.

---

## 7. Les textes transverses

### 7.1 Les cartes du dossier

| Carte | Idée-force (recto) | Ce que la copie sait désormais (verso) |
| --- | --- | --- |
| La Grille | Huit questions remplacent une question binaire. | « La question “IA ou pas IA ?” était mal posée. » |
| La Chaîne | L'IA est appropriable dans les usages, rarement maîtrisable dans ses conditions de production. | « Je viens d'une chaîne, pas d'une application. » |
| Le Poids | Une réponse d'IA pèse peu ; le régime de réponse permanente pèse lourd, et inégalement. | « Je pèse peu. Nous pesons lourd. » |
| La Matière | L'IA est entraînée avec le travail des autres, converti en matière première à coût quasi nul. | « Je suis faite de phrases qui ont eu des auteurs. » |
| Le Motif | Prendre à bas coût ce qui n'a pas de défenseur, raffiner, vendre, laisser les coûts à d'autres. | « J'en porte la marque. » |
| L'Effort | La performance produite n'est pas la compétence construite. | « Ce qui compte n'est pas écrit dans une copie. » |

### 7.2 Les appels à l'action

Tous renvoient à l'activité Rendez-vous (créneaux de 30 minutes) ou au formulaire de demande d'accompagnement (Feedback).

| Séquence | Texte | Durée proposée |
| --- | --- | --- |
| Prologue | Encart permanent : « Une question en route ? Écrivez au Pôle Accompagnement pédagogique. » | |
| Séquence 1 | Écrire votre règle d'usage de l'IA pour le syllabus | 30 min |
| Séquence 2 | Passer un outil de votre cours au test de souveraineté | 30 min |
| Séquence 3 | Faire le point sur la sobriété numérique de votre enseignement | 30 min |
| Séquence 4 | Vos supports de cours face à l'IA : licences, ouverture, partage | 30 min |
| Séquence 5 | Construire une séance sur ces questions avec vos étudiants | 30 min |
| Séquence 6 | Repenser une activité ou une évaluation pour protéger un effort | 30 min |
| Épilogue | Rendez-vous, atelier ou demande d'accompagnement | Au choix |
| Hors-piste A | Concevoir une version à distance robuste de votre cours | 30 min |
| Hors-piste B | À trancher | |

### 7.3 Les badges

| Badge | Critère |
| --- | --- |
| La Grille, La Chaîne, Le Poids, La Matière, Le Motif, L'Effort | Épreuve de la séquence terminée et note du carnet rédigée |
| Hors-piste | L'un des deux hors-pistes terminé |
| Copie conforme ? | Les six cartes et l'entretien mené jusqu'à l'une des fins |

---

## 8. Écarts avec le macro-scénario

Le macro-scénario a été aligné le 7 octobre 2026 (personnage narrateur, nom du Pôle, fins de l'entretien). Un seul écart de vocabulaire subsiste dans les premiers documents : l'activité appelée « Choix » s'appelle « Sondage » sur le Moodle de Centrale Lille.

---

## 9. Points ouverts

- [ ] Version du Moodle de Centrale Lille, pour confirmer les extensions du § 4.
- [ ] Types H5P activés dans la banque de contenus (Branching Scenario, Timeline, Dialog Cards, Image Hotspots notamment).
- [ ] Appel à l'action du hors-piste B : échange sur la démarche ou proposition de test de Doceria.
- [ ] Durée réelle des séquences et des hors-pistes, à mesurer au test.
- [ ] Mise à jour de la fiche de conception et du macro-scénario en v0.2.

## 10. À produire au développement

- Les banques de questions au format GIFT, avec leurs feedbacks complets.
- Les scripts audio (2 à 3 minutes par séquence) et la voix de la copie.
- Les diapositives « L'essentiel » de chaque séquence, avec renvoi au passage du billet.
- Les visuels : la copie, les six cartes, la fiche récapitulative.
- Le paramétrage Moodle : sections, achèvements, restrictions, badges, Rendez-vous.

---

## Sources

- Fiche de conception et macro-scénario « Copie conforme ? », v0.1 du 1er octobre 2026 (même dossier).
- Gabarit des fiches scènes : celui du projet de livre-jeu « L'odyssée de l'enseignement » de l'auteur.
- Répertoire des plugins Moodle, pages des extensions citées au § 4, consultées le 1er octobre 2026.
- Billets du carnet JEDI-OpenLab : liens dans chaque fiche scène.
