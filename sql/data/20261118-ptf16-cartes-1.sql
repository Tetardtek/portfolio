-- PTF-16 — premier temps : TetaRdPG archivé, Bevy dans la Stack, la carte WoW Survivor.
-- Décisions de Kevin du 18/11 (formulaires #83 à #85). Préparé par la session, JAMAIS appliqué
-- par elle : c'est Kevin qui le lance, après l'avoir relu.
--
-- Lancer : ssh vps 'docker exec -i mysql-prod sh -c "mysql --default-character-set=utf8mb4 -uroot -p\"\$MYSQL_ROOT_PASSWORD\" portfolio_v2"' < sql/data/20261118-ptf16-cartes-1.sql
--
-- ORDRE : 1. la fusion de la PR « Jeux et outils » (le code qui range la catégorie `tool` dans
--            son groupe — sans lui, une carte `tool` mise en avant irait dans la grille Écosystème)
--         2. ce fichier
--         3. sql/data/20261118-ptf16-cartes-2.sql
--
-- Chaque écriture est gardée par l'état relevé le 18/11 (demande #307) : rejouable sans effet.
-- « touchees » attendu : 1 partout, sauf les technos de la carte (6). 0 = déjà fait, ou la base a changé.

START TRANSACTION;

-- TetaRdPG : le site affiche son 404 à un visiteur non connecté (RPG-5). La carte reste, marquée
-- archivée, sans lien de démo (Kevin, formulaire #84).
UPDATE projects SET archived = TRUE, link = ''
 WHERE id = 'tetardpg' AND archived = FALSE AND link = 'https://tetardpg.tetardtek.com';
SELECT 'tetardpg archive' AS ligne, ROW_COUNT() AS touchees;

-- Bevy entre dans la Stack (Kevin, formulaire #85) : sans lui, les cartes des jeux n'en portent pas le badge.
INSERT INTO technologies (name, img, category)
SELECT 'Bevy', 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bevyengine/bevyengine-original.svg', 'tools'
  FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM technologies WHERE name = 'Bevy');
SELECT 'techno Bevy' AS ligne, ROW_COUNT() AS touchees;

-- WoW Survivor : une grande carte dans le groupe « Jeux et outils » (catégorie `tool`, mise en avant).
-- Texte français validé tel quel par Kevin (formulaire #83).
INSERT INTO projects (id, title, description_fr, description_en, img, link, github, featured, spotlight, archived, category, sort_order)
SELECT 'wow-survivor', 'WoW Survivor',
 'Fan game dans l''univers de WoW Vanilla : un survivor en arènes, avec ses classes, ses ensembles et sa boutique. Écrit en Rust avec Bevy ; versions publiées et signées, site et documentation du joueur générés depuis le code du jeu.',
 'A fan game set in the world of WoW Vanilla: an arena survivor, with its classes, item sets and shop. Written in Rust with Bevy; published and signed releases, with the website and player documentation generated from the game''s code.',
 '/assets/img/wow-survivor.png', 'https://wow-survivors.tetardtek.com', '',
 TRUE, FALSE, FALSE, 'tool', 13
  FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM projects WHERE id = 'wow-survivor');
SELECT 'carte wow-survivor' AS ligne, ROW_COUNT() AS touchees;

INSERT IGNORE INTO project_technos (project_id, techno_name, sort_order) VALUES
 ('wow-survivor', 'Rust', 0), ('wow-survivor', 'Bevy', 1), ('wow-survivor', 'Linux', 2),
 ('wow-survivor', 'Windows', 3), ('wow-survivor', 'Git', 4), ('wow-survivor', 'Claude', 5);
SELECT 'technos wow-survivor' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 6

COMMIT;
