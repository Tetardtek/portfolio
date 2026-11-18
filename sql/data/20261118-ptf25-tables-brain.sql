-- PTF-25 — les tables brain_features et brain_milestones sont supprimées.
-- Décision de Kevin du 18/11 (formulaire #92) : « Retirer code et tables ». Préparé par la session,
-- JAMAIS appliqué par elle : c'est Kevin qui le lance, après l'avoir relu.
--
-- Lancer : ssh vps 'docker exec -i mysql-prod sh -c "mysql --default-character-set=utf8mb4 -uroot -p\"\$MYSQL_ROOT_PASSWORD\" portfolio_v2"' < sql/data/20261118-ptf25-tables-brain.sql
--
-- ORDRE : après le déploiement de la PR qui retire les routes /api/brain/features et
-- /api/admin/brain-features (plus aucun code ne lit ces tables). L'export des deux tables est dans
-- sql/archive/20261118-brain-cartes-et-jalons.sql (le rejouer les recrée).
--
-- DÉFINITIF : un DROP TABLE ne s'annule pas par ROLLBACK. Rejouable sans effet (IF EXISTS).
-- « restantes » attendu : 2 avant, 0 après.

SELECT 'avant' AS moment, COUNT(*) AS restantes FROM information_schema.tables
 WHERE table_schema = DATABASE() AND table_name IN ('brain_features', 'brain_milestones');

DROP TABLE IF EXISTS brain_features;
DROP TABLE IF EXISTS brain_milestones;

SELECT 'apres' AS moment, COUNT(*) AS restantes FROM information_schema.tables
 WHERE table_schema = DATABASE() AND table_name IN ('brain_features', 'brain_milestones');
