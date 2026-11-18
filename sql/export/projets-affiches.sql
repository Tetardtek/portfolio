-- PTF-24 — LECTURE SEULE : la liste des projets que le site affiche, en JSON sur une ligne.
-- Aucune description, aucune donnée privée : l'identifiant, le titre, l'état et les liens publics.
--
-- Lancer (depuis la racine du dépôt) :
--   ssh vps 'docker exec -i mysql-prod sh -c "mysql -N -r --default-character-set=utf8mb4 -uroot -p\"\$MYSQL_ROOT_PASSWORD\" portfolio_v2"' < sql/export/projets-affiches.sql | node scripts/export-projets.cjs
--
-- Le script écrit data/projets-affiches.json, que le brain lit sur disque (sa veille compare cette
-- liste au registre des projets). À relancer après chaque changement des projets en base — une
-- saisie au dashboard comme un script de sql/data/ — puis commiter le fichier.

SELECT JSON_ARRAYAGG(JSON_OBJECT(
  'id', id, 'titre', title, 'categorie', category, 'archive', archived, 'en_avant', featured,
  'lien', link, 'depot', github, 'rang', sort_order
)) FROM projects;
