import {readFile,writeFile,mkdir} from 'node:fs/promises';
const base=new URL('./',import.meta.url);let js='';
for(const f of ['safety.js','data.js','art.js','firebase-config.js','store.js','study.js','programs.js','p1.js','app.js'])js+=(await readFile(new URL('public/'+f,base),'utf8')).replace(/^import .*;\n/gm,'').replace(/^export /gm,'')+'\n';
let html=await readFile(new URL('public/index.html',base),'utf8');const css=await readFile(new URL('public/styles.css',base),'utf8');
html=html.replace('<link rel="stylesheet" href="styles.css?v=p1-20261202">',`<style>${css}</style>`).replace('<script type="module" src="app.js?v=p1-20261202"></script>',`<script type="module">${js}</script>`);
await writeFile(new URL('robot-commons-demo.html',base),html);console.log('Standalone demo built.');
