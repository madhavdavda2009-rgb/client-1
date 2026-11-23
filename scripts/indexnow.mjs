// IndexNow: tells Bing (and other IndexNow engines such as Yandex, Seznam and Naver) that pages have changed, so they
// recrawl sooner. Google does not use IndexNow.
//
//   npm run indexnow                      submit every URL in the live sitemap
//   npm run indexnow -- /about /contact   submit only these paths (or full URLs)
//   npm run indexnow -- --dry-run         list what would be sent, send nothing
//
// Run it after a deploy is live: the engine checks the key file on the live site, so a ping sent before the deploy
// finishes can fail with 403. The key is public by design (it is served at /<key>.txt); it only proves the request
// comes from the site owner. The key file lives in public/, and this script finds it there.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const siteBase = 'https://www.toyonindustry.com';
const host = new URL(siteBase).host;
const publicDir = join(import.meta.dirname, '..', 'public');

const keyFile = readdirSync(publicDir).find(name => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error('No IndexNow key file (32 hex characters + .txt) found in public/.');
const key = readFileSync(join(publicDir, keyFile), 'utf8').trim();
if (`${key}.txt` !== keyFile) throw new Error(`${keyFile} must contain exactly its own name without .txt.`);

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const paths = args.filter(arg => arg !== '--dry-run');

// A path like "about" or "/about", or a full https URL. Git Bash rewrites "/about" into "C:/Program Files/Git/about",
// so anything else with a colon is refused rather than submitted as a wrong URL.
const toUrl = arg => {
  if (/^https?:\/\//.test(arg)) return new URL(arg).href;
  if (arg.includes(':')) throw new Error(`"${arg}" looks like a file path, not a page. Pass "about" or a full https URL.`);
  return new URL(arg.replace(/^\/+/, ''), `${siteBase}/`).href;
};

let urlList;
if (paths.length) {
  urlList = paths.map(toUrl);
} else {
  const response = await fetch(`${siteBase}/sitemap.xml`);
  if (!response.ok) throw new Error(`Could not read the sitemap: HTTP ${response.status}`);
  urlList = [...(await response.text()).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(match => match[1]);
}
urlList = [...new Set(urlList)].filter(url => new URL(url).host === host);
if (!urlList.length) throw new Error('No URLs to submit.');

console.log(`${urlList.length} URL(s) for ${host}`);
if (dryRun) urlList.forEach(url => console.log(`  ${url}`));

// The protocol accepts up to 10,000 URLs per request. (No process.exit here: on Windows it can crash Node while a
// fetch connection is still closing.)
for (let start = 0; !dryRun && start < urlList.length; start += 10000) {
  const batch = urlList.slice(start, start + 10000);
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `${siteBase}/${keyFile}`, urlList: batch }),
  });
  // 200 = accepted, 202 = accepted, key check still pending. 403 = key file not found on the live site yet.
  console.log(`IndexNow: HTTP ${response.status} for ${batch.length} URL(s)`);
  if (![200, 202].includes(response.status)) { console.error(await response.text()); process.exitCode = 1; }
}
