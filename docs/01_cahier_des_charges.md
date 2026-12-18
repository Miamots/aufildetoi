# Cahier des charges produit

## 1. Vision
Valérie n'a pas rempli un livre de naissance papier et souhaite retrouver autant les étapes que les écrits des années passées. Il faut pouvoir capturer en quelques secondes un souvenir d'aujourd'hui, revenir aux années écoulées quand l'envie revient, conserver des versions parfois différentes de la même histoire, et laisser un héritage lisible dans vingt ans. Jules est né le 18 octobre 2021 ; cette date est saisie volontairement dans son profil privé, jamais dans un fichier de données public. Le modèle accepte d'autres enfants sans l'imposer.

### Principes non négociables
- Déposer sans avoir à savoir classer ni dater. Aucun champ obligatoire hors la source elle-même et l'auteur.
- Ne mesurer ni la complétude de l'archive ni le développement d'un enfant ; un catalogue suggère, il ne prescrit pas.
- Rien n'est inventé, aucun jugement parental, aucune reformulation silencieuse. Le récit original, l'audio et le document source restent accessibles.
- Les mots d'amour appartiennent aux humains. L'IA peut aider à organiser, transcrire et retrouver ; elle ne raconte pas à leur place.
- Respecter les souvenirs heureux, difficiles, ambivalents et ceux que l'on choisit de ne pas garder.
- Aucun partage automatique. Jules pourra gagner en autonomie et choisir ce qu'il souhaite transmettre ; les adultes gèrent la collecte initiale.
- Pas de date limite, de rappel automatique ni d'alerte d'inactivité. Les invitations sont facultatives.
- Déposer reste possible sans réseau ni IA tant que l'app est ouverte et que l'espace local le permet ; la synchronisation indique clairement ses limites.
- La mémoire n'est jamais captive de l'interface : export et restauration testés dès le MVP.

## 2. Entrées et architecture de navigation
Quatre destinations principales :
1. **Déposer** : micro, texte libre/collé, choisir des fichiers, photo, vidéo, numériser (import de photo/scans ; OCR optionnel).
2. **Retrouver** : parcours par âge, thème, recherche ; sur les traces d'un souvenir ; entrevues ; pistes à retrouver ; dernières fois.
3. **Feuilleter** : ligne du temps, livres, portraits, capsules, bibliothèque des originaux.
4. **Transmettre** : lettres, livres à imprimer, export complet, sélection à partager (plus tard).
Accueil comme espace doux, avec dernier souvenir (si autorisé), une invitation facultative et un seul geste dominant : « Garder un souvenir ». Les préférences, membres et sauvegardes sont dans un menu distinct. Les livres sont des vues et sélections d'une même mémoire, pas des formulaires distincts.

## 3. Capture immédiate
- Depuis téléphone : texte multiligne, copier-coller brut, dictée du clavier (selon appareil/paramètres), enregistrement original via microphone, choix photos/vidéos/documents et fichiers audio. Prise de photo permise selon navigateur. Support clavier et actions accessibles.
- Plusieurs sources ensemble ou une seule, même sans légende. Action « Enregistrer » disponible sans choisir titre, date, catégorie ou IA.
- Une note enregistrée donne un statut visible « sur cet appareil », « en cours d'envoi », « sauvegardé », « à réessayer » ; ne jamais assimiler brouillon local à sauvegarde distante.
- Historique de révisions pour texte ; garder l'original immuable et le texte édité séparé. Les octets d'origine ne sont pas recompressés/remplacés. Dérivés miniatures, aperçus, transcription distincts.
- Métadonnées importées uniquement comme indices (date de prise possiblement erronée, date de fichier possiblement date de copie). Localisation EXIF jamais affichée par défaut ; ne pas l'envoyer à l'IA. Un fichier brut peut être conservé sans indexation.
- Boîte à souvenirs : source brute, état d'import, auteur, fichiers et suggestions associées. Une archive longue garde son intégralité, même quand plusieurs souvenirs en sont tirés.
- Reprendre un import interrompu ; dédupliquer par checksum sous le même périmètre autorisé (jamais entre familles ni entre espaces privés à visibilité différente).
- Dossiers et fichiers : MVP TXT/MD UTF-8, JPEG/PNG/WebP/HEIC selon traitement, MP4/MOV/WebM, M4A/MP3/WAV/OGG ; prévoir PDF et DOCX puis OCR. Format inconnu : conserver seulement en fichier original après validation de sécurité ; afficher la limite plutôt que faire semblant de le lire. Pas de HTML actif issu des documents.

## 4. Transformer les traces en souvenirs
Le traitement facultatif crée des **propositions** à partir des originals : un titre neutre, une courte description dérivée, une date et précision, des tags, un ou plusieurs types, des références au passage source. Ne jamais faire de publication automatique ni supprimer la source. Une seule source peut donner 0, 1 ou plusieurs souvenirs ; un souvenir peut associer plusieurs sources.
Écran de révision : lire/écouter source, accepter/éditer/refuser individuellement, garder brut, choisir visibilité. Un clic d'acceptation ne partage pas. Modifier un souvenir ne modifie pas son source ; suivre la provenance. L'analyse refuse les instructions éventuellement importées dans les textes.
Importer un texte d'anniversaire : le classer en « Mes mots pour toi » même si aucune extraction n'est souhaitée ; avec extraction, l'utilisateur peut lier les premières fois et anecdotes trouvées. Les citations de Jules doivent être mot pour mot, pas paraphrasées sous guillemets.
Les doublons proches sont proposés à la comparaison (date, titre, sources). Fusion optionnelle, réversible via liens/révision, pas d'effacement silencieux.

## 5. Retrouver
- Chronologie par période : avant toi, naissance, années en âge depuis anniversaire (≠ année civile), dates manquantes dans « Sans date précise » ; dates exactes ou approximatives toujours affichées selon précision.
- Recherche par mots, date/range, âge, thème, auteur, type et média ; search plein texte au début via index local autorisé et paginé. Plus tard recherche sémantique avec filtres d'autorisation effectués avant retrieval et contrôles côté serveur.
- Catalogue de premières fois librement consultable et filtrable. Cliquer « Première dent » peut ouvrir notes, exemples d'indices et souvenirs liés. Pas de liste de cases vides ; aucune date normative. Créer sa propre étape.
- **Sur les traces** : partir d'une étape, d'une photo, d'un âge ou d'une question. Chercher dans les seules sources autorisées, afficher extraits et repères, demander à l'adulte de confirmer. Pas d'accès autonome au téléphone, à Messenger ou à des comptes externes : import manuel choisi.
- **Les pistes** : « retrouver la vidéo du premier vélo ». Texte ou vocal, possibilité de lier à un événement ; en veille, retrouvée, mise de côté. Jamais de compteur ou d'échéance ; aucun rappel sauf demande.
- **Il fut un temps…** : fins d'habitude, reprises, dernières fois connues, non datées ou incertaines. Ne jamais supposer une dernière fois parce qu'une activité n'est plus mentionnée.
- **Les fils de mémoire** : à partir d'un souvenir, facultatif, proposer une question liée ou un rapprochement de traces. Pas d'affirmation déduite d'absence de données.

## 6. Plusieurs voix et entrevues
- Adultes : compte Valérie et compte Sébastien indépendants. Un souvenir collectif peut contenir contributions distinctes (texte, audio, vidéo) avec auteur, relation, date du récit, date de l'événement, visibilité, exactitude et source. On n'écrase pas un récit contradictoire.
- Inviter Sébastien à raconter sa version : sélection du destinataire, question, référence à un souvenir déjà accessible ; envoi explicite. Il peut ignorer/refuser/mettre de côté. Pas de notifications de relance.
- Entrevues guidées (banque de questions), une question à la fois, skip, stop, choix audio/texte, enregistrement visible, réécoute, sauvegarde même interrompue. Une question peut déclencher plusieurs souvenirs extraits en mode proposition. Les questions de l'enfant sont lues par un adulte ; il choisit de répondre, aucune sollicitation machine adressée à l'enfant.
- Mode duo : choix manuel du locuteur à chaque tour, possibilité « nos deux voix » ou « non précisé ». Ne pas biométriser ni cloner les voix, ne pas inférer l'identité.
- Les proches pourront contribuer via invitation nominative temporaire et authentifiée (phase ultérieure). Aucun accès au reste de l'archive via cette invitation. Demander une autorisation de conservation à chaque participant.
- Les entrevues vocales interactives IA destinées à adultes sont une option future soumise à une condition de compatibilité fournisseur ; banque de questions et enregistrement manuel toujours disponibles.

## 7. Au fil des ans et capsules
- Portraits par période : personnalité racontée par les proches, intérêts, jeux, habitudes, voix, phrases, rêves, relations, moments, choses qui étonnent, créations, apprentissages, besoins si l'adulte choisit de les noter. Un portrait est un assemblage de sources, pas un diagnostic ni un portrait définitif.
- Portrait modifiable à tout moment, période flexible, absence d'entrée masquée. Les versions passées demeurent lisibles.
- « Une journée dans ta vie » : quelques moments libres (matin, journée, soir, pas d'horaire obligatoire) sous un même regroupement, audio, photo, vidéo ; évite de révéler adresse ou institution identifiable aux exports partagés.
- Capsules : instantané (âge/date, voix, texte, dessin, taille si consenti, intérêts), série d'anniversaire facultative, comparaison narrative, sans score ni obligation. Pas d'analyse biométrique.
- Lettres « Mes mots pour toi » : texte/audio original, privé par défaut, éventuellement une date d'ouverture suggérée. Pas de génération par IA, de publication automatique ni d'engagement irréversible. Label « Pour les 18 ans » = intention, pas verrou cryptographique.
- Donner une voix aux parents : avant ta naissance, devenir parents, relation de chacun, souvenirs de proches.

## 8. Feuilleter / transmettre
- Une même fiche apparaît par filtres dans plusieurs livres et plusieurs thèmes. Lire l'intégralité d'un texte ou écouter la voix originale, voir les sources et les dates.
- Les livres incluent : naissance, premières fois, au fil des années, tes mots, mes mots, nos aventures, tout ce qui fait que tu es toi, le son de ton enfance, notre quotidien, il fut un temps, plusieurs voix, capsules.
- Création manuelle de collection, choix de couvertures, sélection/ordre des souvenirs, intro originale, choix de photos, aperçu et export. Phase ultérieure : PDF prêt à imprimer, album numérique et QR authentifiés optionnels ; un QR ne remplace jamais le média original.
- Export privé de tous les éléments auxquels l'utilisateur a accès, formats standards, chemins relatifs, manifestes, HTML lisible offline, ZIP par lots si nécessaire. Confirmer avant contenu sensible, aucune inclusion des contributions privées d'autrui.
- Transmission à Jules : à terme, sélection explicite et accès adapté à son âge ; revoir permissions et consentements lorsqu'il grandit. Pas de création automatique de compte à une date anniversaire.

## 9. Critères transversaux
- Temps idéal pour capture texte/micro : accès au geste en 1–2 taps ; classification facultative.
- Les éléments non partagés sont invisibles dans recherche, miniatures, notifications, livres, exports, caches et suggestions d'autres membres.
- Navigation mobile, textes en français québécois, tailles de cibles tactiles généreuses, lecteur média visible, contraste et mode zoom.
- Démo fictive uniquement avant mise en production. Données sensibles, vidéos et originaux jamais dans Git, logs, analytics ou services externes non autorisés.
