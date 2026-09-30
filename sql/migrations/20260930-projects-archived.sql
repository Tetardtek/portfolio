-- PTF-16 — un projet peut être « archivé » : il reste sur le site, marqué, sans lien mort.
--
-- À appliquer AVANT de déployer le code qui lit et écrit `archived` : saveProjects
-- (le dashboard) liste ses colonnes, et échouerait sans elle. Sans risque pour le
-- code d'avant — il nomme ses colonnes, la valeur par défaut s'applique.
ALTER TABLE projects ADD COLUMN archived BOOLEAN NOT NULL DEFAULT FALSE AFTER spotlight;
