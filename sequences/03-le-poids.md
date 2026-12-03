---
id: poids
type: sequence
numero: 3
titre: Le Poids
duree: environ 10 minutes
objectifs: OL4 ; OP3 (Évaluer)
billet:
  titre: Combien pèse une réponse d'IA ?
  url: https://jediopenlab.hypotheses.org/383
  date: 18 août 2026
  fraicheur: estimations au 18 août 2026
apres: chaine
---

# Séquence 3 · Le Poids

## Thème

L'empreinte d'une réponse d'IA : peu de chose à l'unité, beaucoup à l'échelle.

## La scène

> « On m'a réécrite quatorze fois. L'introduction, surtout. Et l'on m'a fait faire une image de couverture, qu'on n'a finalement pas gardée. Je n'ai rien coûté, je crois. C'était gratuit. »

## L'accroche

<!-- type: choix-unique -->

Une courte vidéo générée en haute résolution consomme autant d'énergie que combien de spams filtrés par une IA ?

- [ ] 200
- [ ] 2 000
- [ ] 20 000
- [x] 200 000

**Feedback.** « Quelque 200 000 : plus de 415 Wh pour la vidéo, contre environ 0,002 Wh pour un spam. Le format est un levier. »

## L'essentiel

<!-- Provisoire : le contenu d'apprentissage du scénario détaillé, en attendant « L'essentiel » en trois idées. -->

- Des ordres de grandeur, pas des certitudes : les fournisseurs ne publient pas leurs consommations.
- L'inférence a détrôné l'entraînement : le coût écologique est devenu un régime permanent.
- Trois empreintes qui ne varient pas ensemble : carbone, eau, sol.
- Coûts locaux, bénéfices lointains (les centres de données absorbaient 21 % de l'électricité mesurée de l'Irlande en 2023).
- Le paradoxe de Jevons : la consommation par requête baisse, la consommation totale augmente.
- *Fit-for-purpose* : proportionner les moyens aux fins ; « pour quel usage ? » avant « quel outil ? ». Les leviers lourds restent systémiques.
- Lire un chiffre d'empreinte : ni sidération, ni anesthésie.

## Le script audio

<!-- Brouillon rédigé par Claude le 3 décembre 2026 à partir du billet, à valider par l'auteur. Texte à dire par la voix de la copie, environ 2 min 30. Il ne donne pas les réponses des épreuves. -->

On m'a réécrite quatorze fois, et l'on m'a fait faire une image qu'on n'a pas gardée. Qu'ai-je pesé ? Trois idées pour lire la réponse.

Première idée : des ordres de grandeur, pas des certitudes. Les fournisseurs ne publient presque jamais la consommation réelle de leurs modèles ; les chercheurs reconstituent, recoupent, extrapolent. Les valeurs absolues sont incertaines, les rapports entre elles sont robustes : selon la tâche, le modèle et les réglages, l'empreinte d'une réponse varie de un à mille, et la vidéo coûte des centaines de fois plus que le texte. Le coût s'est aussi déplacé. Ce n'est plus l'entraînement des modèles qui domine, c'est l'inférence : les milliards de réponses données chaque jour. Le coût écologique de l'IA n'est plus un événement ponctuel, c'est un régime permanent.

Deuxième idée : peu à l'unité, beaucoup à l'échelle, et inégalement. Chaque kilowattheure a trois empreintes, carbone, eau et sol, qui ne varient pas ensemble : « bas-carbone » ne veut pas dire « bas-eau » ni « bas-sol ». Les coûts sont locaux, les bénéfices lointains : en Irlande, les centres de données absorbaient 21 % de l'électricité mesurée du pays en 2023. Et l'efficacité ne suffira pas. C'est le paradoxe de Jevons : la consommation par requête baisse, la consommation totale augmente, parce qu'une IA moins chère s'installe partout.

Troisième idée : proportionner les moyens aux fins. Le rapport des Nations unies nomme cette posture « fit-for-purpose » : choisir le format le moins coûteux qui remplit la fonction. La question « pour quel usage ? » vient avant la question « quel outil ? ». Les leviers les plus lourds restent pourtant systémiques : la transparence des fournisseurs, des réglages par défaut sobres. Enfin, pour lire un chiffre d'empreinte, ni sidération, ni anesthésie. La sidération, c'est l'effet des équivalences spectaculaires, les piscines olympiques, dont l'accumulation décourage l'action plutôt qu'elle ne l'informe. L'anesthésie, c'est l'effet des petits pourcentages, dont la moyenne mondiale écrase la concentration locale. Entre les deux, tenir les ordres de grandeur, nommer les arbitrages, regarder qui paie quoi, où.

*Passages du billet : « Le poids d'une requête : des ordres de grandeur, pas des certitudes » ; « L'échelle agrégée » ; « Des coûts locaux, des bénéfices lointains » ; « L'écologie de l'IA comme problème de communication » ; « Le paradoxe qui interdit l'optimisme paresseux » ; « Proportionner les moyens aux fins ».*

## L'épreuve : La balance

<!-- type: ordre -->

Classer cinq usages du plus léger au plus lourd.

| Usage | Énergie par requête (ordre de grandeur du billet) |
| --- | --- |
| Filtrer un spam (classification) | environ 0,002 Wh |
| Résumer un texte court | environ 0,05 Wh |
| Poser une question à un grand modèle conversationnel | 0,3 à 0,4 Wh |
| Générer une image | environ 2,9 Wh |
| Générer une courte vidéo haute résolution | plus de 415 Wh |

**Feedback.** Ordres de grandeur, fiables dans leurs rapports, incertains dans l'absolu.

## L'épreuve : Sidération, anesthésie ou ordre de grandeur tenu ?

<!-- type: categories -->
<!-- options: Sidération | Anesthésie | Ordre de grandeur tenu -->

Qualifier cinq façons de présenter l'empreinte.

| Énoncé | Réponse attendue | Feedback |
| --- | --- | --- |
| « L'entraînement de GPT-4, c'est 237 piscines olympiques. » | Sidération | « L'image frappe, mais elle mélange stocks et flux, et sidère plus qu'elle n'informe. » |
| « Les centres de données resteront autour de 3 % de l'électricité mondiale en 2030. » | Anesthésie | « Exact, mais la moyenne mondiale écrase la concentration locale et la vitesse de croissance. » |
| « Nos centres de données sont alimentés en énergie renouvelable. » | Anesthésie | « Un seul indicateur : bas-carbone ne veut dire ni bas-eau ni bas-sol. » |
| « En Irlande, les centres de données absorbaient 21 % de l'électricité mesurée en 2023. » | Ordre de grandeur tenu | |
| « Une réponse pèse peu ; le régime de réponse permanente pèse lourd, et inégalement. » | Ordre de grandeur tenu | |

## Le dénouement

> « Je pèse peu : quelques wattheures, sans doute. Mais je ne suis qu'une réponse parmi d'autres, et ChatGPT seul en traiterait 2,5 milliards par jour. »

## La carte

Une réponse d'IA pèse peu ; le régime de réponse permanente pèse lourd, et inégalement.

> « Je pèse peu. Nous pesons lourd. »

## Le carnet

Un usage d'IA de votre cours pourrait-il descendre d'un format : un texte plutôt qu'une image, une recherche classique plutôt qu'une synthèse générative ?

## L'appel à l'action

Faire le point sur la sobriété numérique de votre enseignement, avec le Pôle Accompagnement pédagogique.

## La transition

> « J'ai consommé de l'électricité, de l'eau, du sol. Mais de quoi suis-je faite, au juste ? »
