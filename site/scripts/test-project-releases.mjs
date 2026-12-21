import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fetchProjectRelease, fetchTransferRelease, initReleaseWidget, makeReleaseQr} from '../public/project-releases.js';

const H = 'https://download.hifage.com', repo = 'fage-go/magicnotice', other = 'owner/another';
const endpoint = r => H + '/v2/releases?repo=' + encodeURIComponent('https://github.com/' + r);
const tag = 'build/release-1';
const asset = (repo, id) => ({id, label: '<file>', name: 'app.zip', size: 100, originalUrl: 'https://evil.invalid/not-visible', downloadUrl: H + '/v2/assets/' + repo + '/' + encodeURIComponent(tag) + '/' + id});
const manifest = (r = repo) => ({repo: r, name: '<Build>', tag, publishedAt: '2026-11-19T00:00:00Z',
  checkedAt: new Date().toISOString(), prerelease: true, stale: false, downloads: [asset(r, 51), asset(r, 52)]});
const ok = data => ({ok: true, status: 200, json: async () => data});
const err = status => ({ok: false, status});
const legacyBase = '/v1/projects/magicnotice';
const legacyTag = 'signed-a';
const legacy = {name: 'Legacy', tag: legacyTag, publishedAt: '2026-11-19T00:00:00Z', prerelease: true,
  downloads: ['en', 'zh'].map(lang => ({path: legacyBase + '/assets/' + legacyTag + '/cicada_' + lang + '_release_v1680-signed.apk'}))};

const direct = await fetchProjectRelease(other, undefined, {fetcher: async (url, opts) => {
  assert.equal(url, endpoint(other));
  assert.equal(opts.credentials, 'omit');
  assert.equal(opts.redirect, 'error');
  return ok(manifest(other));
}});
assert.equal(direct.source, 'live');
assert.equal(direct.stale, false);
assert.equal(direct.downloads[0].url, asset(other, 51).downloadUrl);
assert(!JSON.stringify(direct).includes('evil.invalid'));

for (const draft of [
  {...manifest(), repo: other},
  {...manifest(), checkedAt: 'bogus'},
  {...manifest(), stale: 'false'},
  {...manifest(), downloads: []},
  {...manifest(), downloads: [asset(repo, 51), asset(repo, 51)]},
  {...manifest(), downloads: [{...asset(repo, 51), id: '051'}]},
  ...['https://github.com/app.apk', 'https://evil.invalid/file.apk', '//download.hifage.com/file.apk', asset(repo, 51).downloadUrl + '?a=b',
    asset(repo, 51).downloadUrl + '#anything', asset(repo, 51).downloadUrl.replace('%2F', '%2f'),
    asset(repo, 51).downloadUrl.replace('https://', 'https://user@'), asset(other, 51).downloadUrl, asset(repo, 999).downloadUrl]
      .map(downloadUrl => ({...manifest(), downloads: [{...asset(repo, 51), downloadUrl}]})),
]) {
  assert.equal(await fetchProjectRelease(repo, 'magicnotice', {fetcher: async url => url === endpoint(repo) ? ok(draft) : err(404)}), null);
}

let urls = [];
const collected = await fetchProjectRelease(repo, 'magicnotice', {fetcher: async url => {
  urls.push(url);
  return urls.length === 1 ? err(502) : ok(manifest(repo));
}});
assert.equal(collected.source, 'catalog');
assert.equal(collected.stale, true);
assert.match(urls[1], /\/release-catalog\/fage-go\/magicnotice\.json$/);
assert.equal(await fetchProjectRelease(repo, 'magicnotice', {fetcher: async url =>
  url === endpoint(repo) ? err(403) : ok({...manifest(), checkedAt: '2000-01-01T00:00:00Z'})}), null);
urls = [];
const compat = await fetchProjectRelease(repo, 'magicnotice', {fetcher: async url => {
  urls.push(url);
  return urls.length === 1 ? err(404) : ok(legacy);
}});
assert.deepEqual(urls, [endpoint(repo), H + legacyBase + '/latest']);
assert.equal(compat.source, 'legacy');
assert.equal(compat.downloads[0].url, H + legacy.downloads[1].path);
assert.equal(await fetchProjectRelease(other, undefined, {fetcher: async url => {
  assert.equal(url, endpoint(other));
  return err(404);
}}), null);
const newTag='v1.8.6';
const cleanLegacy={...legacy,tag:newTag,downloads:legacy.downloads.map(x=>({path:x.path.replace('/'+legacyTag+'/','/'+newTag+'/')}))};
assert.equal((await fetchTransferRelease('magicnotice',{fetcher:async()=>ok(cleanLegacy)})).tag,newTag);
await assert.rejects(fetchTransferRelease('magicnotice', {fetcher: async () => ok({...legacy, downloads: [{path: '//evil.invalid/file.apk'}, legacy.downloads[0]]})}));

class El {
  constructor(tag) {this.tagName = tag; this.children = []; this.events = {}; this.attrs = {}; this.hidden = false; this.textContent = '';}
  replaceChildren() {this.children = [];}
  append(...children) {this.children.push(...children);}
  setAttribute(name, value) {this.attrs[name] = value;}
  removeAttribute(name) {delete this.attrs[name];}
  addEventListener(event, fn) {this.events[event] = fn;}
  querySelector(selector) {return this[selector] ??= new El(selector);}
}
globalThis.document = {createElement: tag => new El(tag)};
const widget = new El('widget');
widget.dataset = {repo, transfer: 'magicnotice'};
let qrUrl;
await initReleaseWidget(widget, {fetcher: async () => ok(manifest()), makeQr: async url => {qrUrl = url; return 'data:image/gif;base64,AA';}});
assert.equal(widget['[data-release-status]'].textContent, '下载链接已就绪');
assert.equal(widget['[data-release-status]'].attrs['data-release-ready'], '');
assert.equal(widget['[data-release-retry]'].hidden, true);
assert.equal(widget['[data-release-name]'].textContent, '<Build>');
assert.equal(widget['[data-release-meta]'].attrs.datetime, '2026-11-19T00:00:00.000Z');
assert.equal(widget['[data-release-meta]'].textContent, new Intl.DateTimeFormat('zh-CN', {timeZone:'Asia/Shanghai',dateStyle:'medium'}).format(new Date('2026-11-19T00:00:00Z')));
assert.doesNotMatch(widget['[data-release-meta]'].textContent, /预发布|signed|北京时间|build/);
const [link, disclosure] = widget['[data-release-links]'].children[0].children;
assert.equal(link.href, asset(repo, 51).downloadUrl);
assert.equal(link.textContent, '<file>');
assert.equal(qrUrl, undefined);
assert.equal(disclosure.children[0].attrs['aria-label'], '扫码下载：<file>');
disclosure.open = true;
await disclosure.events.toggle();
assert.equal(qrUrl, link.href);
assert.equal(disclosure.children[2].alt, '<file>的下载二维码');
const qr = await makeReleaseQr(link.href);
assert.match(qr, /^data:image\/gif;base64,R0lGOD/);
await initReleaseWidget(widget, {fetcher: async () => ok({...manifest(), stale: true})});
assert.equal(widget['[data-release-status]'].textContent, '下载链接已就绪');
assert.equal(widget['[data-release-status]'].attrs['data-release-ready'], '');
assert.equal(widget['[data-release-retry]'].hidden, true);
assert.equal(widget['[data-release-meta]'].attrs.datetime, '2026-11-19T00:00:00.000Z');
assert.equal(widget['[data-release-meta]'].textContent, new Intl.DateTimeFormat('zh-CN', {timeZone:'Asia/Shanghai',dateStyle:'medium'}).format(new Date('2026-11-19T00:00:00Z')));
assert.doesNotMatch(widget['[data-release-meta]'].textContent, /预发布|signed|北京时间|build/);
assert.equal(widget['[data-release-retry]'].hidden, true);
const rows = () => widget['[data-release-links]'].children.map(item => item.children);
const apk = 'cicada_zh_release_v1840-signed.apk';
const withApk = r => ({...manifest(r), downloads: [{...asset(r, 51), name: apk}, {...asset(r, 52), name: '<img>.apk'}]});
await initReleaseWidget(widget, {fetcher: async () => ok(withApk(repo))});
assert.equal(rows()[0][0].attrs['aria-description'], apk);
assert.equal(rows()[0][1].textContent, apk);
assert.equal(rows()[0][2].tagName, 'details');
assert.equal(rows()[1].length, 2);
await initReleaseWidget(widget, {fetcher: async url => url === endpoint(repo) ? err(404) : ok(legacy)});
assert.deepEqual(rows().map(row => row[1].textContent), ['zh', 'en'].map(lang => 'cicada_' + lang + '_release_v1680-signed.apk'));
widget.dataset = {repo: other};
await initReleaseWidget(widget, {fetcher: async () => ok(withApk(other))});
assert.equal(rows()[0].length, 2);
widget.dataset = {repo, transfer: 'magicnotice'};
let resolveOld;
const pending = initReleaseWidget(widget, {fetcher: () => new Promise(resolve => resolveOld = resolve)});
assert.equal(widget['[data-release-status]'].textContent, '正在获取下载…');
assert.equal(widget['[data-release-status]'].attrs['data-release-ready'], undefined);
assert.equal(widget['[data-release-retry]'].hidden, true);
await initReleaseWidget(widget, {fetcher: async () => err(502)});
resolveOld(ok(manifest()));
await pending;
assert.equal(widget['[data-release-result]'].hidden, true);
assert.equal(widget['[data-release-links]'].children.length, 0);
assert.equal(widget['[data-release-retry]'].hidden, false);
assert.equal(widget['[data-release-status]'].textContent, '暂时无法获取下载。');
assert.equal(widget['[data-release-status]'].attrs['data-release-ready'], undefined);
const page = readFileSync(new URL('../src/pages/projects/magicnotice.astro', import.meta.url), 'utf8');
assert(page.includes('<ProjectWorkbench project={projects.magicnotice}/>'));
const layout=readFileSync(new URL('../src/components/ProjectWorkbench.astro',import.meta.url),'utf8');
assert(layout.includes('<ProjectRelease project={project}/>'));
assert(layout.includes("base+'desk/projects/'"));
const component=readFileSync(new URL('../src/components/ProjectRelease.astro',import.meta.url),'utf8');
for(const hook of ['data-release-status','data-release-result','data-release-links','data-release-retry','id="release-heading"'])assert(component.includes(hook));
const css=readFileSync(new URL('../public/project-workbench.css',import.meta.url),'utf8');
assert(css.includes('.download{order:1;'));
assert(css.includes('[data-release-status][data-release-ready]{position:absolute'));
assert(css.includes('.release-file summary{position:absolute;top:0;right:0;'));
assert(!component.includes('release-help'));
assert(css.includes('.features{order:2}'));
assert(css.includes('[data-transfer=magicnotice] .release-file:first-child'));

console.log('PASS Cloudflare v2/general URLs, unsafe/duplicate rejection, snapshot staleness, v1-only 404, same click/QR URL, lazy accessible disclosure, retry/race');
