// EduPath build. Run:  node tools/build.mjs
//  1. reactor/reactor.html   -> assets/js/reactor-src.js  (the app loads the Reactor from this, so it also works from file://)
//  2. index.html + assets    -> EduPath_App.html          (everything in one file, for sharing)
import { readFileSync as read, writeFileSync as write } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const text = (p) => read(join(root, p), 'utf8');
const safe = (s) => s.replace(/<(?=\/script|!--|script)/gi, '\\u003c');

// the Reactor runs inside a frame with no folder of its own, so its two shared files go inside it
const reactor = text('reactor/reactor.html')
  .replace('<link rel="stylesheet" href="../assets/css/controls.css">', () => `<style>\n${text('assets/css/controls.css')}</style>`)
  .replace('<script src="../assets/js/controls.js"></script>', () => `<script>\n${text('assets/js/controls.js')}</script>`);

const js = '/* Generated from reactor/reactor.html by tools/build.mjs. Edit that file, not this one. */\nwindow.EDUPATH_REACTOR_HTML = ' + safe(JSON.stringify(reactor)) + ';\n';
write(join(root, 'assets/js/reactor-src.js'), js);

const mime = { '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const inlineImg = (s) => s.replace(/assets\/img\/([\w.-]+\.(?:jpg|png|svg))/g, (_, f) => `data:${mime[extname(f)]};base64,${read(join(root, 'assets/img', f)).toString('base64')}`);
let html = inlineImg(text('index.html').replace(/<link rel="preload"[^>]*>\n?/g, '')); // no preloads: the pictures are inside the file
html = html.replace(/<link rel="stylesheet" href="(assets\/css\/[\w.-]+)">/g, (_, f) => `<style>\n${inlineImg(text(f).replace(/\.\.\/img\//g, 'assets/img/'))}</style>`);
html = html.replace(/<script src="(assets\/js\/[\w.-]+)"><\/script>/g, (_, f) => {
  let s = text(f);
  if (f.endsWith('ui.js')) { // image names are joined in ui.js, so give it a lookup
    const names = [...new Set([...s.matchAll(/img: '([\w.-]+)'/g)].map((m) => m[1]))];
    const map = Object.fromEntries(names.map((n) => [n, inlineImg('assets/img/' + n)]));
    s = `window.EDUPATH_IMG = ${JSON.stringify(map)};\n` + s;
  }
  return `<script>\n${s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '\\u003c!--')}</script>`;
});
write(join(root, 'EduPath_App.html'), html);
console.log('Built assets/js/reactor-src.js and EduPath_App.html (' + (html.length / 1e6).toFixed(1) + ' MB)');
