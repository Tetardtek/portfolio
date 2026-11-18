-- PTF-25 — archive : les tables brain_features (les six cartes de /brain) et brain_milestones, telles
-- qu'en prod le 18/11/2026, exportées par mysqldump avant leur suppression (sql/data/20261118-ptf25-tables-brain.sql).
-- Ce fichier RECRÉE les deux tables si on le rejoue : il ne se lance que pour revenir en arrière.


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
DROP TABLE IF EXISTS `brain_features`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `brain_features` (
  `id` int NOT NULL AUTO_INCREMENT,
  `icon` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_fr` varchar(128) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title_en` varchar(128) COLLATE utf8mb4_unicode_ci NOT NULL,
  `desc_fr` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `desc_en` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `brain_features` WRITE;
/*!40000 ALTER TABLE `brain_features` DISABLE KEYS */;
INSERT INTO `brain_features` VALUES (1,'🧠','Agents spécialisés','Specialized agents','~90 agents avec détection automatique par domaine — sécurité, DevOps, debug, game design, refacto. Chaque agent connaît son périmètre et ses règles.','~90 agents with automatic domain detection — security, DevOps, debug, game design, refactoring. Each agent knows its scope and rules.',0),(2,'🔒','Zones protégées','Protected zones','5 zones typées (kernel, project, personal, reference, satellite) avec protection graduée. Le kernel ne dérive jamais — flux unidirectionnel.','5 typed zones (kernel, project, personal, reference, satellite) with graduated protection. The kernel never drifts — unidirectional flow.',1),(3,'⚡','Boot intelligent','Smart boot','BHP (Brain Hot Path) — chargement chirurgical par manifests. Briefing factuel, détection automatique du type de session.','BHP (Brain Hot Path) — surgical context loading via manifests. Factual briefing, automatic session type detection.',2),(4,'🗄️','Persistance Dolt','Dolt persistence','Base de données versionnée avec Dolt — chaque session est traçable, chaque décision est auditable. Git pour les données.','Versioned database with Dolt — every session is traceable, every decision is auditable. Git for data.',3),(5,'🌐','Distribution open-core','Open-core distribution','Template distribué sous BSL 1.1 — kernel ouvert, distillation privée. Pipeline E2E validé sur 4 environnements.','Template distributed under BSL 1.1 — open kernel, private distillation. E2E pipeline validated on 4 environments.',4),(6,'🔍','Recherche sémantique','Semantic search','RAG local via Ollama + nomic-embed-text — retrouve du contexte sans savoir dans quel fichier chercher.','Local RAG via Ollama + nomic-embed-text — find context without knowing which file to look in.',5);
/*!40000 ALTER TABLE `brain_features` ENABLE KEYS */;
UNLOCK TABLES;
DROP TABLE IF EXISTS `brain_milestones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `brain_milestones` (
  `id` int NOT NULL AUTO_INCREMENT,
  `date` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL,
  `label_fr` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `label_en` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `sort_order` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=27 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES `brain_milestones` WRITE;
/*!40000 ALTER TABLE `brain_milestones` DISABLE KEYS */;
INSERT INTO `brain_milestones` VALUES (19,'2026-04-07','5ème tenant SuperOAuth — portfolio dogfooding','5th SuperOAuth tenant — portfolio dogfooding',0),(20,'2026-04-07','API brain + vitrine déployées sur VPS','Brain API + showcase deployed on VPS',1),(21,'2026-04-05','synapse-template publié sur GitHub','synapse-template published on GitHub',2),(22,'2026-04-01','Template Cortex v1.0 publié sur GitHub','Cortex Template v1.0 published on GitHub',3),(23,'2026-03-30','brain-ui migré vers Svelte 5','brain-ui migrated to Svelte 5',5),(24,'2026-04-01','BSL 1.1 — licence publiée, Apache 2.0 en 2028','BSL 1.1 — license published, Apache 2.0 in 2028',4),(25,'2026-03','MCP brain local — 7 endpoints opérationnels','Local brain MCP — 7 operational endpoints',6),(26,'2026-03','Dolt migration complète — persistance cognitive versionnée','Full Dolt migration — versioned cognitive persistence',7);
/*!40000 ALTER TABLE `brain_milestones` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

