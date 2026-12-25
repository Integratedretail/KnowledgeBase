// Two made-up pages and the Thai search setting, as the GLPI panel adds it. They exist only during this test.
import fs from 'node:fs';
const line = "import {themes as prismThemes} from 'prism-react-renderer';", config = fs.readFileSync('docusaurus.config.js', 'utf8');
if (config.split(line).length !== 2) throw new Error('docusaurus.config.js has changed');
fs.writeFileSync('docusaurus.config.js', config.replace(line, () => `${line}\n${fs.readFileSync('.github/test-2k/thai-search.js', 'utf8')}`));
fs.writeFileSync('docs/search-test-th.md', '---\ntitle: "หน้าทดสอบการค้นหา"\n---\n\nถ้าเครื่องแคชเชียร์ถูกล็อก ให้ปลดล็อกก่อนพิมพ์ใบเสร็จ\n');
fs.writeFileSync('docs/search-test-id.md', '---\ntitle: "Halaman uji pencarian"\n---\n\nJika mesin kasir terkunci, buka kuncinya sebelum mencetak struk.\n');
