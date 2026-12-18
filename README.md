# Au fil de toi — prototype local v0.2
Une application statique mobile-first pour amorcer le projet. Aucune dépendance npm, aucune clé API, aucune donnée réelle familiale dans les fichiers. La version livrée n'est pas le service sécurisé final.

## Essayer
1. Extraire le ZIP dans un dossier.
2. Sur un ordinateur avec Python, ouvrir un terminal dans le dossier et lancer :
   python3 -m http.server 8000
3. Ouvrir http://localhost:8000/index.html dans Chrome/Firefox. Le serveur local n'est accessible qu'en fonction de son interface d'écoute et de votre réseau. Pour limiter au poste : python3 -m http.server 8000 --bind 127.0.0.1 .
4. Cliquer sur Mon espace (roue dentée), saisir le prénom choisi, éventuellement sa date de naissance et les noms/étiquettes des narrateurs.
5. Tester des souvenirs fictifs. La version autonome HTML jointe peut aussi être ouverte dans un navigateur compatible, mais les fonctionnalités fichier://, le stockage et le micro peuvent dépendre du navigateur. Pour une expérience mobile/PWA/microphone fiable, utiliser un hébergement HTTPS et vérifier sur l'appareil.

## Structure
- index.html : application principale
- style.css : thème et navigation mobile/desktop, sprites illustrés
- app.js : parcours (routage par hash), catalogue, capture, visualisation, entrevues guidées, livres, export/restauration
- db.js : adaptateur IndexedDB local et encodage des fichiers
- assets/ : planches aquarelle originales et banques JSON, catalogue.js précompilé (évite fetch au chargement)
- manifest.webmanifest et sw.js : shell PWA ; cache seulement les fichiers statiques
- docs/ : conception originale et repères d'évolution
- tests/unit.cjs : tests logiques Node ; tests/smoke.cjs : scénario navigateur automatisé à exécuter avec Playwright et Chrome/Chromium disponibles

## Nouveautés v0.2
- Déposer d'abord : texte, microphone et fichiers, sans titre, type, date, thème ou période obligatoires. Tous les repères sont repliés derrière un détail facultatif. Les traces libres sont marquées « À classer plus tard ».
- Déposer en vrac : plusieurs fichiers originaux et/ou un texte long. Par défaut chaque fichier constitue une trace distincte et le texte est conservé intégralement en une trace; désactiver la case pour garder le lot ensemble. Enregistrement transactionnel dans IndexedDB. Aucun découpage ou classement IA automatique pour le moment.
- Boîte « À classer » : accessible depuis l'accueil ou Retrouver. Le classement manuel n'est jamais exigé ; ouvrir une trace et modifier ses repères si souhaité. Les traces non classées restent visibles dans la boîte et la chronologie.
- Photos personnelles : « Choisir une photo » dans l'accueil ou Mon espace ; « Personnaliser la couverture » dans chaque livre. Téléverser une image JPG/PNG/WebP/GIF/AVIF/BMP (max 25 Mo) ou choisir parmi les photos déjà dans les souvenirs. Les livres sans couverture choisie peuvent également utiliser une photo déjà classée dans ce livre. Les visuels génériques servent de repli. Aucune image réelle n'est incluse dans le code source.
- Les couvertures locales sont incluses dans l'export JSON et ZIP (originaux dans le dossier couvertures/). La restauration des couvertures s'effectue si l'espace n'a pas encore de couverture personnalisée. Les souvenirs et données v0.1 restent compatibles; si l'origine (URL/profil de navigateur) change, exporter depuis v0.1 et restaurer manuellement dans v0.2.
- Import Facebook/Messenger dédié non prévu, car l'utilisateur préfère gérer ses exports lui-même.

## Ce qui est implémenté
- Accueil adaptatif illustré, déposer, retrouver, feuilleter, transmettre.
- Texte libre/collé, fichiers originaux (incl. photo/vidéo/audio/documents), enregistrement micro si navigateur le permet, fichier original récupérable. Fichiers stockés en Blob dans IndexedDB, max 250 Mo par média (limites réelles navigateur/appareil).
- Tous les repères facultatifs et repliés (titre, auteur, type, thème, période, date flexible), modifiables sans modifier le texte et les médias initiaux.
- Filtre simple sur titres, récits, dates, auteur, thèmes et noms de fichiers, insensible aux accents. Pas d'analyse automatique et pas d'OCR.
- Catalogues : 418 premières fois, 90 dernières fois, 254 questions, 14 entrevues avec relances manuelles, 32 capsules, 13 modèles de livres. Pas de checklist de retard.
- Pistes à retrouver, contributions à plusieurs voix au même souvenir, interviews : enregistrer une réponse ou la passer, arrêter et reprendre.
- Livres sous forme de vues, chronologie (année civile lorsque la date est structurée et section sans date précise), impression HTML/PDF à partir du navigateur (mise en page simple). Pas encore générateur éditorial avec chapitres personnalisés ou reliure.
- Export sauvegarde JSON avec médias base64, ZIP avec originaux, index HTML hors ligne, manifeste, hash SHA-256 si disponible. Les ZIP sont en mode store sans compression ; en cas d'archive volumineuse, le navigateur peut manquer de mémoire. Restaurer le JSON (ajoute les identifiants inconnus, ignore les doublons), le profil est restorable si l'espace était vide. Aucun transfert réseau déclenché par ces fonctions.
- Réglages du prénom, liste des narrateurs et date de naissance (celle-ci est conservée mais pas utilisée pour calculer l'âge dans v0.1).
- Service worker : application hors ligne après installation/cache réussi sur HTTPS/localhost. Pas de promesse de sauvegarde hors ligne si navigateur nettoie son stockage.
- Absence de données de démo injectées et absence de notifications.

## Important : confidentialité / stockage
C'est un prototype local, pas un espace familial sécurisé. Aucune authentification, aucun compte distinct, aucun chiffrement de l'archive, aucune synchronisation Firebase. Les souvenirs ne sont pas séparés par auteur et sont accessibles aux personnes qui peuvent ouvrir le même profil de navigateur. IndexedDB dépend de l'origine, du navigateur et de l'appareil ; une suppression des données de site peut supprimer les souvenirs et les changements d'URL peuvent les rendre inaccessibles. Ne garder aucune trace irremplaçable ici sans copie indépendante. Tester sur des contenus fictifs jusqu'à la validation de l'application sur appareils et la sauvegarde.
Les fichiers JSON et ZIP de sauvegarde sont privés, non chiffrés; ne jamais les placer dans un dépôt GitHub, un hébergement public ou un dossier partagé. Le code statique ne contient aucun profil réel. Ne pas inclure d'identifiants enfant dans le code ni transformer l'archive locale en site public.
L'enregistrement nécessite permission, HTTPS/localhost selon navigateur, et ne fonctionne pas nécessairement écran verrouillé ou en arrière-plan. Les brouillons dans le formulaire sont en mémoire jusqu'à clic « Garder »; la conservation locale est annoncée seulement après la transaction IndexedDB. Ne pas enregistrer en conduisant.

## En route vers Firebase (v0.2)
Brancher un adaptateur backend après création d'un nouveau projet indépendant : Firebase Auth pour les adultes et ACL serveur ; imposer permissions, membres, révocation, stockage privé réel et empreinte des originaux. Ne pas activer de règles ouvertes ni mettre de clé Admin dans le client. Prévoir la migration explicite du format ou export local vers l'architecture canonique du dossier. L'IA externe reste désactivée et conditionnelle aux usages autorisés et aux consentements. Rester fonctionnel sans IA.
Les banques originales sont conservées dans assets/*.json ; si tu édites une banque, reconstruis catalogue.js avec build-catalogue.py. Incrémenter la version cache dans sw.js lors d'une nouvelle livraison.

## Vérifications effectuées à la livraison
Syntaxe JavaScript : OK. Banques JSON et ressources HTML : OK. Tests logiques Node (rendu des chaînes, recherche, livres, incertitude de dates, dépôt en vrac, boîte à classer, photos, export/restauration de couvertures, échappement et archive ZIP) : OK. Test ZIP avec Python : OK.
Le navigateur Chromium n'était pas disponible sur la machine de travail : le test automatisé complet (IndexedDB dans un vrai browser, microphone, téléchargement, restitution, responsive/visuel) n'a pas été exécuté. Il est fourni pour la prochaine validation. Aucun test sur Android/iOS réel, aucune validation production ni sécurité Firebase.
