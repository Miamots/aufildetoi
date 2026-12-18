# Livres et transmission

Un livre est une vue éditoriale des souvenirs accessibles ; les sources et médias restent uniques. Les critères du catalogue composent des suggestions ; le propriétaire sélectionne ce qui entre en édition. Aucune absence n'est visible dans la version imprimée.

## Format d'un livre
- Titre, sous-titre, dédicace humaine facultative, période, thème, couverture (photo validée ou illustration), choix de visibilité.
- Chapitres auto-suggérés selon date ou thème ; ne pas générer de faux récit continu. Récit à plusieurs voix : « Le souvenir de maman », « Le souvenir de papa », « Les mots de Jules » selon les identités déclarées.
- Blocs éditables : récit original, citation exacte, photo/légende, carte étape, mosaïque, capsule, lettre intégrale, transcription vérifiée, frise chronologique, référence média.
- Protéger les textes originaux : mise en page et titres sont éditables sans changer la source ; indiquer si un extrait est coupé, conserver la version intégrale.
- Aligner les dates incertaines avec le symbole/texte « vers », « entre », « saison » ; les souvenirs sans date rejoignent un chapitre choisi.
- Deux modes : livre évolutif (suggestions calculées), édition figée (liste ordonnée, révision de chaque bloc + médias, auteur et date de compilation).

## Modèles (voir contenus/modeles_livres.json)
Naissance et attente ; dernières fois ; les premières fois ; de 0 à aujourd'hui par année d'âge ; citations de Jules ; lettres de ses proches ; aventures ; portraits ; les sons ; une journée dans ta vie ; regards croisés ; capsules.

## Mise en page et PDF
- Aperçu mobile puis PDF A4 portrait (par défaut) ; format carré 20 × 20 cm à ajouter pour imprimeur. Support marges de sécurité 15 mm indicatives et fond perdu configuré selon imprimeur ; pas de promesse de compatibilité universelle.
- Fonts intégrées à licence adéquate, corps lisible ≥ 11 pt, sauts de page contrôlés, pas de texte coupé, crédit d'auteur/média, table des matières si longue.
- Conserver le rendu photo respectueux des originaux ; résolution cible 300 ppp lorsque disponible, signaler photo insuffisante, ne pas agrandir automatiquement par génération.
- Ne jamais forcer le recadrage sur un visage. Prévoir choix de cadrage, alt text et légendes.
- Originales vidéos/sons dans export séparé. QR en option seulement : route opaque avec authentification, vérification de droit à chaque requête, pas d'adresse permanente publique ; imprimer aussi un identifiant média et fournir index hors ligne, car QR peut cesser de fonctionner à long terme. Ne pas promettre d'hébergement éternel.
- Avant export : aperçu sélection, auteur, dates, visibilité, métadonnées sensibles, visages/autres personnes. Préparer une version « à offrir » sans notes privées ni infos identifiantes inutiles. Jamais d'envoi externe automatique.

## Archive indépendante
Export ZIP (ou volumes numérotés) :
- README : version, date, rôle exportateur, périmètre, mode de lecture et restauration, complet/partiel, erreurs et fichiers manquants.
- manifest.json : schemaVersion, exportId, entries {path, bytes, sha256, mime, sourceId, mediaId, revision}, scope, cutoff.
- collections/*.jsonl (UTF-8, modèles versionnés), sources/texte/*.txt ; media/originals/* ; transcripts/*.txt ; books/*, index.html statique avec liens relatifs et échappement des contenus.
- Éviter liens distants de média, bibliothèques hébergées, utilisateurs de test et secrets. Pour vidéo/audio non supporté sur un appareil, offrir fichier original téléchargeable et indication de format.
- Ajouter export sélectif « ce livre » et export complet « tout ce à quoi j'ai accès ». Clés/jetons professionnels et logs ne sont jamais exportés.
- Option archive chiffrée à format documenté ; avertir qu'un mot de passe perdu est irrécupérable. Sauvegarder les archives hors du cloud principal.
- Test de restauration sur projet de test : hashes, associations, provenance, dates, fichiers, éditions et droits. Importer sans écraser et faire correspondre nouveaux IDs lorsque nécessaire. Ne pas réattribuer des droits privés lors de migration.
