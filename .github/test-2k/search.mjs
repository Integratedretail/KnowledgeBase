// Real searches in headless Chrome.   node search.mjs <built site> <pilot|languages>
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {spawn} from 'node:child_process';
const dir = path.resolve(process.argv[2]), article = '/docs/cegid-y2/en/release-locked-register-gck-a-001', th = '/docs/search-test-th', id = '/docs/search-test-id';
const cases = [['locked register', article], ['GCK-A-001', article], ['unified commerce', '/blog/'], ['qqzzxx', null], ...(process.argv[3] === 'languages' ? [['เครื่องแคชเชียร์', th], ['ปลดล็อก', th], ['ใบเสร็จ', th], ['mesin kasir terkunci', id], ['struk', id]] : [])];
const types = {html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png'};
const server = http.createServer((q, r) => {
  const p = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = [p, `${p}.html`, `${p}/index.html`].map((x) => path.join(dir, x)).find((x) => x.startsWith(dir) && fs.existsSync(x) && fs.statSync(x).isFile());
  r.writeHead(f ? 200 : 404, {'content-type': types[f?.split('.').pop()] ?? 'application/octet-stream'}); f ? fs.createReadStream(f).pipe(r) : r.end();
}).listen(0, '127.0.0.1');
await new Promise((done) => server.on('listening', done));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'search-')), wait = (ms) => new Promise((done) => setTimeout(done, ms));
const chrome = spawn(process.env.CHROME ?? 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], {stdio: 'ignore'});
const portFile = path.join(profile, 'DevToolsActivePort'); for (let i = 0; i < 100 && !(fs.existsSync(portFile) && fs.readFileSync(portFile, 'utf8').includes('\n')); i++) await wait(200);
const tab = (await (await fetch(`http://127.0.0.1:${fs.readFileSync(portFile, 'utf8').split('\n')[0]}/json/list`)).json()).find((t) => t.type === 'page');
const socket = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((done) => socket.addEventListener('open', done));
let number = 0; const call = (method, params) => new Promise((done) => { const n = ++number, hear = (m) => { const a = JSON.parse(m.data); if (a.id === n) { socket.removeEventListener('message', hear); done(a.result); } }; socket.addEventListener('message', hear); socket.send(JSON.stringify({id: n, method, params})); });
let bad = 0;
for (const [word, want] of cases) {
  const url = `http://127.0.0.1:${server.address().port}/search?q=${encodeURIComponent(word)}`; await call('Page.navigate', {url}); let seen;
  for (let i = 0; i < 100 && !seen; i++) { await wait(200); seen = JSON.parse((await call('Runtime.evaluate', {expression: `JSON.stringify(new URLSearchParams(location.search).get('q') === ${JSON.stringify(word)} && /documents? found|No documents were found/.test(document.body?.innerText) ? {none: /No documents were found/.test(document.body.innerText), hits: [...document.querySelectorAll('article h2 a')].map((a) => a.getAttribute('href').split(/[?#]/)[0])} : null)`})).result?.value ?? 'null'); }
  const ok = want === null ? seen?.none && seen.hits.length === 0 : Boolean(seen?.hits[0]?.startsWith(want));
  bad += !ok; console.log(ok ? 'PASS' : 'FAIL', JSON.stringify(word), seen ? `${seen.hits.length} result(s), first: ${seen.hits[0] ?? 'none'}` : 'no answer');
}
await call('Browser.close'); await new Promise((done) => chrome.exitCode !== null ? done() : chrome.on('exit', done)); server.close(); console.log(`${bad} failed`); process.exitCode = bad ? 1 : 0;
