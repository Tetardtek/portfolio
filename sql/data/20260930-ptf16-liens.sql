-- PTF-16 — les liens morts du site, et l'archivage de Clickerz et d'Origins Digital.
-- Décisions de Kevin, 30/09. Préparé par la session, JAMAIS appliqué par elle : c'est
-- Kevin qui le lance, après l'avoir relu.
--
-- Lancer : ssh vps 'docker exec -i mysql-prod sh -c "mysql -uroot -p\"\$MYSQL_ROOT_PASSWORD\" portfolio_v2"' < sql/data/20260930-ptf16-liens.sql
--
-- ORDRE : 1. sql/migrations/20260930-projects-archived.sql (la colonne `archived`)
--         2. ce fichier
--         3. la fusion de dev/autonome dans main (le code qui affiche le statut)
--
-- Chaque UPDATE est gardé par la valeur ACTUELLE (relevée le 30/09) : il ne touche
-- une ligne que si elle n'a pas changé depuis — rejouable sans effet. Les liens de
-- code vidés le sont en attendant les vitrines GitHub (un chantier par projet).

START TRANSACTION;

-- Clickerz et Origins Digital : archivés, sans lien (sites et dépôts injoignables pour un visiteur)
UPDATE projects SET archived = TRUE, link = '', github = ''
 WHERE id = 'clickerz'
   AND link = 'https://clickerz.tetardtek.com' AND github = 'https://git.tetardtek.com/Tetardtek/ClickerZ';
SELECT 'clickerz' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)
UPDATE projects SET archived = TRUE, link = '', github = ''
 WHERE id = 'origins-digital'
   AND link = 'https://origins.tetardtek.com' AND github = 'https://git.tetardtek.com/Tetardtek/originsdigital';
SELECT 'origins-digital' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)

-- Dépôts Gitea privés (404 pour un visiteur) : le lien de code attend sa vitrine GitHub
UPDATE projects SET github = '' WHERE id = 'tetardpg' AND github = 'https://git.tetardtek.com/Tetardtek/TetaRdPG';
SELECT 'tetardpg' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)
UPDATE projects SET github = '' WHERE id = 'sakuin'   AND github = 'https://git.tetardtek.com/Tetardtek/Sakuin';
SELECT 'sakuin' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)

-- Le dépôt du portfolio s'appelle `portfolio` sur GitHub (portfolio-v2 : 404, pas de redirection)
UPDATE projects SET github = 'https://github.com/Tetardtek/portfolio'
 WHERE id = 'portfolio-v2' AND github = 'https://github.com/Tetardtek/portfolio-v2';
SELECT 'portfolio-v2' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)

-- Projets de formation dont le dépôt GitHub rend 404 (privé ou supprimé)
UPDATE projects SET github = '' WHERE id = 'toutdoux'   AND github = 'https://github.com/Tetardtek/P1-ToutDoux';
SELECT 'toutdoux' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)
UPDATE projects SET github = '' WHERE id = 'jurascript' AND github = 'https://github.com/Tetardtek/JuraScript';
SELECT 'jurascript' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)

-- La page de statut : Gatus répond sur up.tetardtek.com (status.tetardtek.com injoignable)
UPDATE infra_services SET url = 'https://up.tetardtek.com' WHERE url = 'https://status.tetardtek.com';
SELECT 'infra status→up' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 1 (0 = déjà modifié)

-- Ce que ça donne
SELECT id, archived, link, github FROM projects
 WHERE id IN ('clickerz','origins-digital','tetardpg','sakuin','portfolio-v2','toutdoux','jurascript');
SELECT name, url FROM infra_services;

COMMIT;

-- Si la colonne `archived` manque (migration non appliquée), le premier UPDATE
-- échoue, mysql s'arrête avant le COMMIT : rien n'est appliqué.

-- Les milestones du brain ne sont PAS ici : c'est le récit de Kevin (liste sourcée
-- dans PTF-16). À faire depuis le dashboard.
