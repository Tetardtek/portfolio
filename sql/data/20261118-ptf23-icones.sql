-- PTF-23 — les icônes hébergées sur le site : plus aucun hôte tiers (cdn.jsdelivr.net, api.iconify.design,
-- unpkg.com, raw.githubusercontent.com, cdn.worldvectorlogo.com). Décision de Kevin du 18/11 (formulaire #82) :
-- « Les héberger sur le site ». Préparé par la session, JAMAIS appliqué par elle : c'est Kevin qui le lance,
-- après l'avoir relu.
--
-- Lancer : ssh vps 'docker exec -i mysql-prod sh -c "mysql --default-character-set=utf8mb4 -uroot -p\"\$MYSQL_ROOT_PASSWORD\" portfolio_v2"' < sql/data/20261118-ptf23-icones.sql
--
-- ORDRE : 1. la fusion de la PR PTF-23 ET son déploiement (les fichiers de public/assets/icons/ doivent être
--            servis avant que la base ne les cite — sinon toutes les icônes cassent)
--         2. sql/data/20261118-ptf16-cartes-1.sql (il crée Bevy avec son adresse jsdelivr, que ce fichier remplace)
--         3. ce fichier
--
-- Chaque écriture est gardée par l'adresse relevée en prod le 18/11 : rejouable sans effet.
-- « touchees » attendu : 1 partout (44 technologies, 4 services). 0 = déjà fait, ou l'adresse a changé en base.
-- Les adresses Iconify du relevé sont sous la forme `<jeu>:<nom>` (deux-points), telle quelle en base.

START TRANSACTION;

-- Stack (technologies)
UPDATE technologies SET img = '/assets/icons/apache.svg'
 WHERE name = 'Apache' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg';
SELECT 'techno Apache' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/bash.svg'
 WHERE name = 'Bash' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg';
SELECT 'techno Bash' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/bcrypt.svg'
 WHERE name = 'Bcrypt' AND img = 'https://raw.githubusercontent.com/iffat04/cryptography_generator/refs/heads/main/bcrypt.svg';
SELECT 'techno Bcrypt' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/bevy.svg'
 WHERE name = 'Bevy' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bevyengine/bevyengine-original.svg';
SELECT 'techno Bevy' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/chatgpt.svg'
 WHERE name = 'ChatGPT' AND img = 'https://api.iconify.design/logos:openai-icon.svg';
SELECT 'techno ChatGPT' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/claude.svg'
 WHERE name = 'Claude' AND img = 'https://unpkg.com/@lobehub/icons-static-svg@1.82.0/icons/claude-color.svg';
SELECT 'techno Claude' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/css.svg'
 WHERE name = 'CSS' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg';
SELECT 'techno CSS' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/docker.svg'
 WHERE name = 'Docker' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg';
SELECT 'techno Docker' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/dolt.svg'
 WHERE name = 'Dolt' AND img = 'https://api.iconify.design/mdi:database.svg';
SELECT 'techno Dolt' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/express.svg'
 WHERE name = 'Express' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg';
SELECT 'techno Express' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/figma.svg'
 WHERE name = 'Figma' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg';
SELECT 'techno Figma' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/gemini.svg'
 WHERE name = 'Gemini' AND img = 'https://unpkg.com/@lobehub/icons-static-svg@1.82.0/icons/gemini-color.svg';
SELECT 'techno Gemini' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/git.svg'
 WHERE name = 'Git' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg';
SELECT 'techno Git' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/github-actions.svg'
 WHERE name = 'GitHub Actions' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg';
SELECT 'techno GitHub Actions' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/github-copilot.svg'
 WHERE name = 'GitHub Copilot' AND img = 'https://unpkg.com/@lobehub/icons-static-svg@1.82.0/icons/copilot-color.svg';
SELECT 'techno GitHub Copilot' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/html.svg'
 WHERE name = 'HTML' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg';
SELECT 'techno HTML' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/javascript.svg'
 WHERE name = 'JavaScript' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg';
SELECT 'techno JavaScript' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/jwt.svg'
 WHERE name = 'JWT' AND img = 'https://cdn.worldvectorlogo.com/logos/jwt-3.svg';
SELECT 'techno JWT' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/linux.svg'
 WHERE name = 'Linux' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg';
SELECT 'techno Linux' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/lm-studio.svg'
 WHERE name = 'LM Studio' AND img = 'https://unpkg.com/@lobehub/icons-static-svg@1.82.0/icons/lmstudio.svg';
SELECT 'techno LM Studio' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/lua.svg'
 WHERE name = 'Lua' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/lua/lua-original.svg';
SELECT 'techno Lua' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/mysql.svg'
 WHERE name = 'MySQL' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg';
SELECT 'techno MySQL' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/nestjs.svg'
 WHERE name = 'NestJS' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg';
SELECT 'techno NestJS' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/next-js.svg'
 WHERE name = 'Next.js' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg';
SELECT 'techno Next.js' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/node-js.svg'
 WHERE name = 'Node.js' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg';
SELECT 'techno Node.js' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/ollama.svg'
 WHERE name = 'Ollama' AND img = 'https://api.iconify.design/simple-icons:ollama.svg';
SELECT 'techno Ollama' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/playwright.svg'
 WHERE name = 'Playwright' AND img = 'https://api.iconify.design/logos:playwright.svg';
SELECT 'techno Playwright' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/pm2.svg'
 WHERE name = 'pm2' AND img = 'https://api.iconify.design/logos:pm2-icon.svg';
SELECT 'techno pm2' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/postman.svg'
 WHERE name = 'Postman' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg';
SELECT 'techno Postman' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/python.svg'
 WHERE name = 'Python' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg';
SELECT 'techno Python' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/react.svg'
 WHERE name = 'React' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg';
SELECT 'techno React' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/redis.svg'
 WHERE name = 'Redis' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg';
SELECT 'techno Redis' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/rust.svg'
 WHERE name = 'Rust' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg';
SELECT 'techno Rust' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/sqlite.svg'
 WHERE name = 'SQLite' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg';
SELECT 'techno SQLite' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/ssl-let-s-encrypt.svg'
 WHERE name = 'SSL Let''s Encrypt' AND img = 'https://api.iconify.design/logos:letsencrypt.svg';
SELECT 'techno SSL Let''s Encrypt' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/svelte.svg'
 WHERE name = 'Svelte' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg';
SELECT 'techno Svelte' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/sveltekit.svg'
 WHERE name = 'SvelteKit' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg';
SELECT 'techno SvelteKit' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/swagger.svg'
 WHERE name = 'Swagger' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg';
SELECT 'techno Swagger' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/tailwind-css.svg'
 WHERE name = 'Tailwind CSS' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg';
SELECT 'techno Tailwind CSS' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/tauri.svg'
 WHERE name = 'Tauri' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tauri/tauri-original.svg';
SELECT 'techno Tauri' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/typeorm.svg'
 WHERE name = 'TypeORM' AND img = 'https://api.iconify.design/logos:typeorm.svg';
SELECT 'techno TypeORM' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/typescript.svg'
 WHERE name = 'TypeScript' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg';
SELECT 'techno TypeScript' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/vscode.svg'
 WHERE name = 'VSCode' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg';
SELECT 'techno VSCode' AS ligne, ROW_COUNT() AS touchees;
UPDATE technologies SET img = '/assets/icons/windows.svg'
 WHERE name = 'Windows' AND img = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg';
SELECT 'techno Windows' AS ligne, ROW_COUNT() AS touchees;

-- Infrastructure (infra_services)
UPDATE infra_services SET img = '/assets/icons/n8n.svg'
 WHERE name = 'n8n' AND img = 'https://unpkg.com/@lobehub/icons-static-svg@1.82.0/icons/n8n-color.svg';
SELECT 'service n8n' AS ligne, ROW_COUNT() AS touchees;
UPDATE infra_services SET img = '/assets/icons/stalwart.svg'
 WHERE name = 'Stalwart' AND img = 'https://api.iconify.design/mdi:email-seal.svg';
SELECT 'service Stalwart' AS ligne, ROW_COUNT() AS touchees;
UPDATE infra_services SET img = '/assets/icons/gitea.svg'
 WHERE name = 'Gitea' AND img = 'https://api.iconify.design/simple-icons:gitea.svg';
SELECT 'service Gitea' AS ligne, ROW_COUNT() AS touchees;
UPDATE infra_services SET img = '/assets/icons/gatus.svg'
 WHERE name = 'Gatus' AND img = 'https://api.iconify.design/mdi:monitor-dashboard.svg';
SELECT 'service Gatus' AS ligne, ROW_COUNT() AS touchees;

COMMIT;
