# Contrats de données / API

## Stockage canonique
Firestore : /families/{familyId}/... sous-collections explicites ; serveur fournit DTO filtrés. Documents petits (longs textes = fichiers dédiés, chunks indexés), références plutôt que tableaux non bornés. Schémas JSON domaine et non règles Firestore ; timestamps serveur pour audit et chaînes ISO civiles pour dates d'événement. UUID/ULID opaque ; IDs remappés à l'import.

| Entité | Champs essentiels / règles |
|---|---|
| family | id, displayName, adminUid, aclEpoch, createdAt, settings; aucune donnée enfant publique |
| member | uid, familyId, role, status active/revoked, epoch, consentVersion/date; compte adulte |
| child | id, familyId, ownerUid, ACL, prénom souhaité, birthDate volontaire/facultative |
| source | id, familyId, ownerUid, acl, kind, title?, textOriginalRef?, mediaIds?, origin, authoredAt?, capturedAt, importedAt, eventDateHint?, consent, state, revision; original immuable |
| media | id, sourceId, ACL plus restriction parent, originalPath, mime, bytes, sha256, importedAt, captureHint, status, derived metadata ; pas d'URL persistante |
| memory | id, childId?, ownerUid, ACL, kinds[], title?, displayText?, date, tags[], milestoneIds[], sourceLinks[], status, revision, createdAt, updatedAt ; texte humain/dérivé identifié |
| contribution | id, memoryId, authorUid, ownerUid, acl, perspectiveLabel, text/sourceLinks, narratedAt, dateHint, revision ; indépendant |
| revision | entityId, version, patch/immutable refs, author, date, scope; selon ACL actuelle |
| suggestion | sourceId, ownerUid, ACL restreinte, payload validé, model/version, state proposed/accepted/rejected, evidence, createdAt ; non publiée |
| trail | ownerUid, acl, phrase originale, sourceLinks, milestoneId?, state saved/found/set_aside ; pas de dueAt |
| interview | ownerUid, ACL, templateId, participants déclarés, consentements, childId?, startedAt, stoppedAt, entries référencées (question, locuteur, source réponse), state |
| capsule | ownerUid, ACL, templateId, date, sourceLinks, intention d'ouverture facultative, notes originales |
| portrait | ownerUid, ACL, période, références et révisions sélectionnées par rubrique ; pas de score |
| letter | ownerUid, ACL, recipientLabel, sourceLinks, intendedOpeningDate?/label?, state private/shared ; pas de publication programmée |
| invitation | nonceHash, actor, family, verified target, scope, expiry, state, epoch, maxUses; privé serveur |
| book | id, ownerUid, ACL, templateId?, titre, coverRef?, criteria, manualIds?, excludedIds? |
| bookEdition | id, bookId, ownerUid, ACL, selectedBlocks (sous-collection), revision refs, generatedAt, exportRef?, frozen; vérification droits vivante |
| job | id, familyId, requestedBy, authEpoch, operation, inputsRefs, consentVersion, status, attempts, retryAt?, idempotencyKey; logs sans texte |
| audit | actor, action, entity opaque ID, at, result, epoch ; aucune donnée narrative, rétention minimale |
| export | requestId, ownerUid, ACL personnelle, selection, snapshotRefs, state, manifest, expiresAt; pas de lien permanent |

ACL : ownerUid + viewerUids explicitement sélectionnés ; familyId et membre actif obligatoires. scope = private / selected / family_snapshot (liste figée). Suggestions privées même si source partagée. Contribution invité = dépôt uniquement, association après autorisation.
Mémoire plusieurs voix = agrégation des contributions visibles individuellement (pas concaténation dans grand document). Dater événement : EventDate expose precision, label, bornes facultatives, basis, certainty. Mois/année = calcul civil ; saison explicitement choisie ; âge ou relation ne produit pas une date précise. Âge calculé à partir de naissance seulement si période fiable, affiché approximatif si besoin. Date import ≠ événement. 
Preuve : sourceId, locator {type: text_quote/page/timecode/whole}, exactQuote lorsqu'exacte, page/time range, assertedBy, recordedAt ; locator validé côté serveur. Une estimation modèle a certainty unconfirmed ; confirmation humaine requise. Contradictions gardées distinctes.
Texte original immuable + checksum Storage (ou petit texte immuable), transcription/correction/summary dérivés distincts. Création/import/récit/événement séparés.

## API indicative (JSON, validée)
Auth, droits, quotas, validation input, version, idempotence là où nécessaire. Déduire acteur du token et vérifier chaque référence ; ne pas faire confiance à familyId/ownerUid du client.
- POST /v1/families ; POST /v1/invitations ; /accept ; POST /v1/members/:id/revoke (réauth).
- POST /v1/sources (idempotencyKey, provenance, texte ou manifest media) crée private pending ; POST /v1/media/upload-session (sourceId, bytes, mime, checksum), POST /v1/media/:id/finalize (vérification serveur), GET /v1/media/:id/content (Range/auth).
- GET /v1/box?cursor ; GET /v1/sources/:id ; POST /v1/sources/:id/consent ; /propose (désactivé sans autorisation).
- POST /v1/memories ; PATCH /v1/memories/:id (expectedRevision, patch autorisé) ; POST /v1/memories/:id/share (viewerUids, confirmation récap, version) ; /revoke ; /trash ; /restore ; /purge (réauth).
- POST /v1/suggestions/:id/accept (version, override, créer memory privée ou lien autorisé), /reject ; original inchangé.
- POST /v1/memories/:id/contributions ; PATCH /contributions/:id/share ; POST /v1/trails ; PATCH /v1/trails/:id.
- GET /v1/search?q=&dateFrom=&dateTo=&theme=&kind=&person=&cursor ; autorisation avant scoring, seuls extraits accessibles. Absent ≠ inexistence.
- POST /v1/interviews ; POST /v1/interviews/:id/turn ; /finish ; POST /v1/capsules ; POST /v1/portraits ; POST /v1/letters.
- POST /v1/books ; POST /v1/books/:id/editions (snapshot) ; POST /v1/exports (scope + confirmation aperçu) ; GET /v1/exports/:id ; /download (auth) ; POST /v1/import-archive/preview puis /commit.
Codes 400 invalides, 401 auth, 404 pour inaccessible (éviter fuite), 409 conflit révision/idempotence, 413 taille, 429 quota, 503 indisponible. Erreur utilisateur intelligible sans contenu. Listes paginées avec curseur opaque.
Transactions : invitation unique, référence source ACL, version, changement ACL + epoch et job idempotent. Jobs revérifient autorisations et consentements avant lecture, appel externe et commit ; annulent si version change. 
Suppression cascade : média, dérivés, index, exports hébergés, unlink mémoire/livre, jobs ; pas de suppression d'une autre source non détenue. Corbeille contrôlée. Copies téléchargées hors contrôle.

## États
Source local_pending → staging → validating → ready ou failed (reprise); trash → purge. Texte sans média ready après transaction serveur. Pas d'IA sur trigger ready sans accord.
Suggestion proposed → accepted / rejected / stale. Accepted ≠ partagé.
Job queued → running → succeeded / failed_retryable / failed_terminal / cancelled (retries bornés).
Invitation pending → accepted / revoked / expired, vérifiée serveur.
Souvenir draft/private → saved, partage séparé (ACL), trash, purged. Livre = références, pas copie sensible sans revalidation.
