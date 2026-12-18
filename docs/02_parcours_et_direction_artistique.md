# Expérience et direction artistique

## Univers
Un carnet contemporain, entre papier aquarelle et album photo. Crème chaud, vert sauge, terre cuite douce, bleu grisé, encre brun foncé. Une interface calme et adulte, pas une appli de récompenses pour enfants. Aquarelles originales, traits souples et petites illustrations de nature (branche, empreinte, enveloppe, photo, livre), sans dessins décoratifs envahissants. Les vrais médias familiaux restent au premier plan. Aucun actif externe n'est nécessaire au MVP ; commander/générer des images originales ensuite. Ne jamais utiliser une photo réelle de Jules en génération sans permission dédiée.

Proposition de tokens (à valider en contraste réel) :
- fond #FBF8F0 ; surface #FFFFFF ; encre #302E29 ; secondaire #5F6056
- sauge #DCE7D7 ; sauge action #476148 (texte blanc à vérifier)
- terre cuite #EAD4C4 ; bleu #DDE8ED ; sable #EFE5CB
- danger #9B312B ; lien texte #325843 ; focus visible #356B9C
- Titres : serif lisible (Georgia par défaut, police locale si ajout), corps : Barlow ou system-ui. 16–18px minimum lecture ; champs 16px pour mobile. Pas de texte clair sur fond clair.
- Rayons 12–20px, marges 16–24px, grille souple. Contrastes WCAG AA visés ; tester navigation clavier, lecteur d'écran, réduction des animations, texte agrandi à 200 %. Aucun statut porté par couleur seule.

## Navigation et écrans
| Route indicative | Écran | Contenu primaire |
|---|---|---|
| / | Accueil | photo optionnelle, bonjour, bouton « Garder un souvenir », invitation libre, derniers souvenirs accessibles |
| /deposer | Déposer | Raconter, écrire/coller, ajouter médias, importer document |
| /deposer/audio | Enregistreur | start/pause si supporté/stop, durée, réécoute, enregistrer brut |
| /deposer/texte | Texte | coller, écrire, confirmer, conserver original |
| /deposer/import | Import | sélection lot, prévisualisation, état par fichier, reprendre |
| /boite | Boîte à souvenirs | traces originales, suggestions disponibles, erreurs récupérables |
| /boite/:id | Trace | source, autorisations, média, suggestions, liens |
| /souvenir/:id | Souvenir | date, récit, versions distinctes, originaux, tags, partager |
| /retrouver | Retrouver | périodes, recherche, premières fois, fils, dernières fois, entrevues, pistes |
| /retrouver/etapes | Étapes | rechercher + thèmes ; pas de checklist de manque |
| /retrouver/etapes/:id | Sur les traces | indices, sources liées, ajouter, date libre |
| /retrouver/pistes | Pistes | liste personnelle, retrouver/mettre de côté |
| /entrevues | Entrevues | choix personne + sujet + durée libre |
| /entrevues/:id | Session | une question, écouter/répondre, passer, arrêter et garder |
| /feuilleter | Feuilleter | livres, chronologie, portraits, capsules |
| /chronologie | Ligne du temps | année d'âge, filtres et recherche, onglet sans date |
| /livres/:id | Livre | pages ou liste, ouvrir original, choisir éléments |
| /portraits/:id | Portrait | période, rubriques présentes uniquement, modifier |
| /capsules | Capsules | instantanés, entrevues d'anniversaire et créations |
| /transmettre | Transmettre | lettres, fabriquer livre, sauvegarde/export |
| /lettres/:id | Lettre | texte/audio, date souhaitée, visibilité privée |
| /famille | Membres | inviter, rôle, retirer, statut |
| /reglages | Réglages | consentements, visibilité, stockage, export, sécurité |

Bottom nav mobile : Accueil, Retrouver, Feuilleter, Transmettre ; bouton Déposer central visible (ne cache pas le texte à l'écran). Desktop : navigation latérale. Retour garde le contexte de filtre ; pas de navigation imbriquée infinie.

## Parcours A — un souvenir entre deux tâches
1. Accueil → micro ; demander permission seulement au clic. Si refus, texte ou importer audio.
2. Enregistrer avec indicateur et minuteur. Stop explicite puis écouter si souhaité.
3. « Garder ce souvenir » → écrit localement ; afficher statut de file. « Ajouter un détail » est facultatif.
4. Remettre téléphone, reprendre plus tard. Après transfert vérifié, original dans boîte. Analyse facultative séparée, pas un blocage.
Échec : message compréhensible, bouton réessayer ; conserver la copie locale tant que l'adulte ne la supprime pas explicitement. Si matériel/stockage indisponible, alerter avant de prétendre enregistrer.

## Parcours B — un texte retrouvé
Copier-coller intégral → titre/date facultatifs → conserver brut. Si analyse autorisée, montrer plusieurs suggestions (étape, anecdote, mot, lettre), chacune avec son extrait et « Accepter », « Modifier », « Ne pas garder cette proposition ». Le texte initial reste visible, même si tout est refusé. Une seule acceptation ne publie pas à Sébastien.

## Parcours C — rechercher la première dent
Retrouver → Premières fois → taper « dent » → Première dent apparue. Voir les sources admissibles et les pistes « Une photo? Un message à un proche? Une saison? ». Saisir « vers [âge] » ou sans date, ajouter source. Ne pas proposer de calendrier développemental « attendu ».

## Parcours D — demander le regard de Sébastien
Ouvrir souvenir déjà partagé → proposer une question → prévisualiser l'invitation puis envoyer. Sébastien ouvre et peut enregistrer, passer, garder privé ou autoriser la contribution pour la famille. On montre les auteurs séparément. Révocation retire de toutes vues futures mais ne peut effacer ce qui a déjà été exporté.

## Parcours E — entrevue et capsule avec Jules
Adulte choisit « Jules raconte », lit les invitations. Jules peut dire non, passer, arrêter, réécouter et demander de ne pas conserver. Aucun flux vers une IA. L'adulte valide la conservation et le périmètre. Les réponses restent attachées à la période et à l'auteur. Plus tard une autre capsule de réponses peut être feuilletée côte à côte.

## Parcours F — une lettre
Transmettre → « Mes mots pour toi » → écrire/parler, conserver privée ; ajouter intention de lecture « quand tu auras 18 ans » ou libre. Aucune rédaction par la machine, aucun déverrouillage automatique. Prévisualiser et partager manuellement seulement quand souhaité.

## Parcours G — feuilleter avant tout
Une couverture de livre apparaît même si quelques souvenirs seulement, sans pourcentage. Si aucun contenu : « Tu peux y déposer un souvenir quand tu en as envie. » Un bouton ajouté depuis un livre peut proposer le tag, jamais le forcer. Sélecteur période ; carte photo/titre/date et auteur, ouvrir. Médias accessibles au clavier, audio original identifié.

## Microtextes
- « Quelques mots suffisent. »
- « Tu peux garder ce souvenir tel quel. »
- « Ce détail t'échappe? Une période approximative suffit. »
- « Une autre voix, un autre regard. »
- « Ce souvenir est pour toi seulement. » / « Partagé avec les membres sélectionnés. »
- « Enregistré sur cet appareil — envoi en attente. » / « Sauvegardé. »
- « On n'a pas pu envoyer ce fichier. Il est encore dans tes brouillons. » seulement si la copie existe effectivement.
- « Rien trouvé pour l'instant. Essayer d'autres mots ou ajouter une trace. »
- « Passer cette question » / « Garder et terminer ».
À proscrire : « tu as raté », « compléter ton livre », « il est temps de », « 3 étapes manquantes », « série perdue », « Papa n'a jamais répondu ».

## Illustrations à préparer plus tard
Banques séparées PNG/WebP transparents : carnet, enveloppe, petit micro, album photo, branche au fil des saisons, empreinte/main, objet de bébé, panier de souvenirs, boîte à capsules, deux voix. Couvertures pleine page aquarelle sans texte (naissance, premières fois, saisons, quotidien, aventures, mots, voix). Fond crème léger ; diversité des familles si personnages ; visage de Jules non reproduit par défaut. Pas d'illustrations nécessaires pour déployer la première capture.
