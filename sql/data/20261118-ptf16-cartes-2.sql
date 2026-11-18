-- PTF-16 — second temps : les cartes Dofus Adventure, Liseur et Régie.
-- Décisions de Kevin du 18/11 (formulaires #83 à #85). Préparé par la session, JAMAIS appliqué
-- par elle : c'est Kevin qui le lance, après l'avoir relu.
--
-- Lancer : ssh vps 'docker exec -i mysql-prod sh -c "mysql --default-character-set=utf8mb4 -uroot -p\"\$MYSQL_ROOT_PASSWORD\" portfolio_v2"' < sql/data/20261118-ptf16-cartes-2.sql
--
-- ORDRE : après la fusion de la PR « Jeux et outils » (Liseur et Régie n'ont pas d'image : sans ce
-- code, une carte sans image casse l'affichage) et après sql/data/20261118-ptf16-cartes-1.sql
-- (la techno Bevy).
--
-- Textes français validés tels quels par Kevin (formulaire #83). Chaque carte n'est créée que si
-- elle n'existe pas : rejouable sans effet. « touchees » attendu : 1 par carte ; technos : 6, 5, 4.

START TRANSACTION;

-- Dofus Adventure : une grande carte, en tête du groupe « Jeux et outils » (rang 12, avant WoW Survivor).
INSERT INTO projects (id, title, description_fr, description_en, img, link, github, featured, spotlight, archived, category, sort_order)
SELECT 'dofus-adventure', 'Dofus Adventure',
 'Fan game dans l''univers de Dofus : un RPG d''action en monde ouvert, d''Incarnam à Astrub — quêtes, succès, inventaire, donjons chronométrés. Écrit en Rust avec Bevy. En développement.',
 'A fan game set in the world of Dofus: an open-world action RPG, from Incarnam to Astrub — quests, achievements, inventory, timed dungeons. Written in Rust with Bevy. In development.',
 '/assets/img/dofus-adventure.png', 'https://dofus-adventure.tetardtek.com', '',
 TRUE, FALSE, FALSE, 'tool', 12
  FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM projects WHERE id = 'dofus-adventure');
SELECT 'carte dofus-adventure' AS ligne, ROW_COUNT() AS touchees;

INSERT IGNORE INTO project_technos (project_id, techno_name, sort_order) VALUES
 ('dofus-adventure', 'Rust', 0), ('dofus-adventure', 'Bevy', 1), ('dofus-adventure', 'Python', 2),
 ('dofus-adventure', 'Linux', 3), ('dofus-adventure', 'Git', 4), ('dofus-adventure', 'Claude', 5);
SELECT 'technos dofus-adventure' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 6

-- Liseur : une ligne compacte, sans image (un démon n'a pas d'écran), sans lien (dépôt privé).
INSERT INTO projects (id, title, description_fr, description_en, img, link, github, featured, spotlight, archived, category, sort_order)
SELECT 'liseur', 'Liseur',
 'Un petit démon Linux qui lit à voix haute le texte sélectionné, avec une vraie voix (Kokoro). Écrit en Rust ; il s''intègre au lecteur multimédia du bureau : pause, phrase précédente, phrase suivante.',
 'A small Linux daemon that reads the selected text aloud, with a real voice (Kokoro). Written in Rust; it plugs into the desktop media controls: pause, previous sentence, next sentence.',
 '', '', '',
 FALSE, FALSE, FALSE, 'tool', 14
  FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM projects WHERE id = 'liseur');
SELECT 'carte liseur' AS ligne, ROW_COUNT() AS touchees;

INSERT IGNORE INTO project_technos (project_id, techno_name, sort_order) VALUES
 ('liseur', 'Rust', 0), ('liseur', 'Python', 1), ('liseur', 'Linux', 2), ('liseur', 'Git', 3), ('liseur', 'Claude', 4);
SELECT 'technos liseur' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 5

-- Régie : une ligne compacte, sans image, sans lien (dépôt privé).
INSERT INTO projects (id, title, description_fr, description_en, img, link, github, featured, spotlight, archived, category, sort_order)
SELECT 'regie', 'Régie',
 'Le démon qui tient mes lives : il relie le chat Twitch, OBS et des overlays locaux — commandes, récompenses de chaîne, minuteurs, voix de synthèse. Écrit en Rust (tokio, axum).',
 'The daemon that runs my live streams: it ties together Twitch chat, OBS and local overlays — commands, channel rewards, timers, text-to-speech. Written in Rust (tokio, axum).',
 '', '', '',
 FALSE, FALSE, FALSE, 'tool', 15
  FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM projects WHERE id = 'regie');
SELECT 'carte regie' AS ligne, ROW_COUNT() AS touchees;

INSERT IGNORE INTO project_technos (project_id, techno_name, sort_order) VALUES
 ('regie', 'Rust', 0), ('regie', 'Linux', 1), ('regie', 'Git', 2), ('regie', 'Claude', 3);
SELECT 'technos regie' AS ligne, ROW_COUNT() AS touchees;  -- attendu : 4

COMMIT;
