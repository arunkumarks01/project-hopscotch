// node snap.mjs page.html outdir "seek('c5',0)" "seek('c5',80)" ... → PNG per expression + page errors
import { spawn } from 'node:child_process';import { mkdirSync, writeFileSync, rmSync } from 'node:fs';import path from 'node:path';import { fileURLToPath } from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,'../../..');
const CHROME=path.join(root,'engine/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/mac-arm64/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const [page,out,...exprs]=process.argv.slice(2);mkdirSync(out,{recursive:true});const PORT=9334,prof=path.join(out,'.prof');
const ch=spawn(CHROME,['--headless',`--remote-debugging-port=${PORT}`,`--user-data-dir=${prof}`,'--allow-file-access-from-files','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let ok;for(let i=0;i<50&&!ok;i++){try{ok=await(await fetch(`http://127.0.0.1:${PORT}/json/version`)).json();}catch{await sleep(200);}}
const tgt=await(await fetch(`http://127.0.0.1:${PORT}/json/new?${encodeURI('file://'+path.resolve(here,page))}`,{method:'PUT'})).json();
const ws=new WebSocket(tgt.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const pend=new Map();const errs=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pend.has(m.id)){pend.get(m.id)(m);pend.delete(m.id);}if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errs.push(JSON.stringify(m.params.args.map(a=>a.value||a.description)));};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
await send('Runtime.enable');await send('Page.enable');await send('Page.reload');
const ev=async x=>{const m=await send('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});if(m.result?.exceptionDetails)throw new Error(JSON.stringify(m.result.exceptionDetails).slice(0,600));return m.result?.result?.value;};
let t0=Date.now();for(let i=0;i<400;i++){let r=false;try{r=await ev(`typeof ready!=='undefined'&&ready===true`);}catch(e){if(i%20===0)console.log('not ready yet; errors so far:',errs.slice(0,3));}if(r)break;await sleep(100);}
if(errs.length){console.log('PAGE ERRORS:',errs.slice(0,5));}console.log('ready',await ev('typeof ready!=="undefined"&&ready').catch(()=>'no'),((Date.now()-t0)/1000).toFixed(1)+'s','fonts:',await ev(`[...document.fonts].map(f=>f.family+':'+f.status).join(', ')`));
await ev('window.requestAnimationFrame=()=>0;true');
for(const [k,x] of exprs.entries()){const b=await ev(`${x};JSON.stringify(window.ANCS||{})+'|'+document.getElementById('c').toDataURL('image/png').split(',')[1]`);const [anc,png]=b.split('|');writeFileSync(path.join(out,`${String(k).padStart(2,'0')}.png`),Buffer.from(png,'base64'));console.log(k,x,anc);}
if(errs.length)console.log('ERRORS:',errs.slice(0,8));ws.close();ch.kill();rmSync(prof,{recursive:true,force:true});
