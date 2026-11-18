-- PTF-25 / PTF-16 — la carte Synapse est marquée archivée.
-- Décision de Kevin du 18/11 (formulaires #87 et #89) : « Synapse est as archivé vu que maintenant
-- je me sert de Ranvier ». Préparé par la session, JAMAIS appliqué par elle : c'est Kevin qui le
-- lance, après l'avoir relu.
--
-- Lancer : ssh vps 'docker exec -i mysql-prod sh -c "mysql --default-character-set=utf8mb4 -uroot -p\"\$MYSQL_ROOT_PASSWORD\" portfolio_v2"' < sql/data/20261118-ptf25-synapse-archive.sql
--
-- La carte reste (avec son lien GitHub), elle passe dans les archives. Gardé par l'état actuel :
-- rejouable sans effet. « touchees » attendu : 1 au premier passage, 0 ensuite.

START TRANSACTION;

UPDATE projects SET archived = TRUE
 WHERE id = 'synapse' AND archived = FALSE;
SELECT 'synapse archive' AS ligne, ROW_COUNT() AS touchees;

SELECT id, archived, featured, spotlight, sort_order FROM projects WHERE id = 'synapse';

COMMIT;
