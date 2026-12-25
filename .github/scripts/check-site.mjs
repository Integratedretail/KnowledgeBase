// Checks the built site before it may be deployed, then writes build/build-info.json.
// Any problem stops the workflow, so the live site stays as it is.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';

const problems = [];
const check = (ok, text) => ok || problems.push(text);
const read = (file) => fs.readFileSync(file, 'utf8');
const files = (dir) => fs.readdirSync(dir, {withFileTypes: true, recursive: true})
  .filter((e) => !e.isDirectory())
  .map((e) => ({link: e.isSymbolicLink(), name: path.relative(dir, path.join(e.parentPath, e.name)).replaceAll('\\', '/')}));

const domain = read('static/CNAME').trim();
const built = files('build');
const names = new Set(built.map((f) => f.name));
const text = new Map(built.filter((f) => /\.(html|js|json|xml|txt|css|svg)$/.test(f.name)).map((f) => [f.name, read(`build/${f.name}`)]));

// 1. The parts that every version of the site has.
for (const f of ['index.html', '404.html', 'robots.txt', 'sitemap.xml', 'search.html', 'CNAME']) check(names.has(f), `build/${f} is missing`);
check(names.has('CNAME') && read('build/CNAME').trim() === domain, 'build/CNAME is wrong');
check([...text].some(([f, s]) => /^search-index.*\.json$/.test(f) && s.length > 1000), 'the search data is missing or empty');
check(!built.some((f) => f.link), 'the build has a symbolic link, GitHub Pages refuses that');

// 2. Every address in the sitemap is on this domain and has a page.
const pageOf = (address) => address === '/' ? 'index.html' : `${decodeURI(address).replace(/^\/|\/$/g, '')}.html`;
const addresses = [...(text.get('sitemap.xml') ?? '').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]));
check(addresses.length > 0, 'the sitemap is empty');
for (const a of addresses) check(a.protocol === 'https:' && a.host === domain && names.has(pageOf(a.pathname)), `sitemap: no page for ${a.href}`);

// 3. The Global Cegid pages are exactly the pages on the list of the GLPI panel.
const listed = new Set();
for (const list of files('docs').filter((f) => path.posix.basename(f.name) === '.global-kb.json')) {
  const dir = path.posix.dirname(`docs/${list.name}`);
  const {pages, files: hashes} = JSON.parse(read(`docs/${list.name}`));
  for (const [key, page] of Object.entries(pages)) {
    listed.add(key.split(':')[0]);
    check(names.has(pageOf(page.address)) && addresses.some((a) => a.pathname === page.address), `${key} is not in the build`);
  }
  for (const f of files(dir)) {
    if (f.name === '.global-kb.json') continue;
    check(hashes[f.name] === createHash('sha256').update(fs.readFileSync(`${dir}/${f.name}`)).digest('hex'), `${dir}/${f.name} was not written by the GLPI panel`);
  }
  for (const f of Object.keys(hashes)) check(fs.existsSync(`${dir}/${f}`), `${dir}/${f} is missing`);
}

// 4. Nothing internal and no credential. Only the file name is shown, never the text.
const secret = /\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{30,}|\bAKIA[A-Z0-9]{16}\b|\bsk-[A-Za-z0-9_-]{32,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|x-access-token:/;
for (const [f, s] of text) {
  check(!/IR_SUPPORT|ADMIN_RESTRICTED/.test(s), `internal marker in build/${f}`);
  check(!secret.test(s), `possible credential in build/${f}`);
  for (const id of new Set(s.toUpperCase().match(/GCK-[A-Z]-\d{3}/g))) check(listed.has(id), `${id} in build/${f} is not a published article`);
}

if (problems.length > 0) {
  for (const p of problems) console.log(`::error::${p}`);
  process.exit(1);
}

const commit = execFileSync('git', ['rev-parse', 'HEAD'], {encoding: 'utf8'}).trim();
const run = `${process.env.GITHUB_RUN_ID}-${process.env.GITHUB_RUN_ATTEMPT}`;
fs.writeFileSync('build/build-info.json', JSON.stringify({commit, run}));
console.log(`Site is good: ${[...names].filter((f) => f.endsWith('.html')).length} pages, ${addresses.length} in the sitemap, ${listed.size} Global Cegid article(s).`);
