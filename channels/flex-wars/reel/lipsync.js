// Flex Wars lip-sync: shared mouth shapes (Rhubarb Lip Sync set A-H + X) and text->mouth timing.
// Pages need: el, ser, INK, DARK, TONG, SW, MSC. Run `python3 sync_lipsync.py` after editing.
// @@LIPSYNC-BEGIN (generated from lipsync.js by sync_lipsync.py; edit lipsync.js, not here)
function mOpen(g,d,teeth,tongue){el('path',{d,fill:DARK,stroke:INK,'stroke-width':SW,'stroke-linejoin':'round'},g);if(tongue)el('path',{d:tongue,fill:TONG},g);if(teeth)el('path',{d:teeth,fill:'#fff'},g);el('path',{d,fill:'none',stroke:INK,'stroke-width':SW,'stroke-linejoin':'round'},g);}
const VIS={
 X:g=>el('path',{d:'M -10 -1 Q 0 4 10 -1',fill:'none',stroke:INK,'stroke-width':SW,'stroke-linecap':'round'},g),
 A:g=>{el('path',{d:'M -8.5 1 Q 0 2.4 8.5 1',fill:'none',stroke:INK,'stroke-width':SW*1.3,'stroke-linecap':'round'},g);el('path',{d:'M -10.6 -1.2 Q -11.8 1 -10.6 3.2 M 10.6 -1.2 Q 11.8 1 10.6 3.2',fill:'none',stroke:INK,'stroke-width':SW*.6,'stroke-linecap':'round'},g);},
 B:g=>{el('path',{d:'M -10 -2 Q 0 -4 10 -2 Q 9 4.5 0 4.5 Q -9 4.5 -10 -2 Z',fill:'#fff',stroke:INK,'stroke-width':SW,'stroke-linejoin':'round'},g);el('path',{d:'M -9 1 Q 0 .2 9 1',stroke:INK,'stroke-width':SW*.5,fill:'none'},g);},
 C:g=>mOpen(g,'M -11 -3 Q 0 -5.5 11 -3 Q 10 8 0 8 Q -10 8 -11 -3 Z','M -10 -3.1 Q 0 -5.3 10 -3.1 L 9.4 -.6 Q 0 -2.6 -9.4 -.6 Z','M -5 6.3 Q 0 3.6 5 6.3 Q 3 8 0 8 Q -3 8 -5 6.3 Z'),
 D:g=>mOpen(g,'M -12.5 -5 Q 0 -8 12.5 -5 Q 11.5 13 0 13 Q -11.5 13 -12.5 -5 Z','M -11.6 -5.1 Q 0 -7.7 11.6 -5.1 L 10.9 -2 Q 0 -4.4 -10.9 -2 Z','M -7 10 Q 0 5 7 10 Q 4 13 0 13 Q -4 13 -7 10 Z'),
 E:g=>mOpen(g,'M -8 -2 Q 0 -5 8 -2 Q 8 8.5 0 8.5 Q -8 8.5 -8 -2 Z',null,'M -4 6.6 Q 0 4.4 4 6.6 Q 2.5 8.4 0 8.4 Q -2.5 8.4 -4 6.6 Z'),
 F:g=>{el('path',{d:'M 0 -3 C 3.6 -3 5 -.2 5 2 C 5 5 3 7 0 7 C -3 7 -5 5 -5 2 C -5 -.2 -3.6 -3 0 -3 Z',fill:DARK,stroke:INK,'stroke-width':SW*1.25,'stroke-linejoin':'round'},g);el('path',{d:'M -1.8 -2.2 Q 0 -1.5 1.8 -2.2',stroke:'#fff','stroke-width':SW*.45,fill:'none','stroke-linecap':'round'},g);},
 G:g=>{mOpen(g,'M -10 -2 Q 0 -4 10 -2 Q 8 5 0 5 Q -8 5 -10 -2 Z','M -9.5 -2.1 Q 0 -4 9.5 -2.1 L 8.8 1.8 Q 0 .5 -8.8 1.8 Z',null);el('path',{d:'M -8 2.8 Q 0 1.6 8 2.8',stroke:INK,'stroke-width':SW*.6,fill:'none','stroke-linecap':'round'},g);},
 H:g=>mOpen(g,'M -11 -3 Q 0 -5.5 11 -3 Q 10 8 0 8 Q -10 8 -11 -3 Z','M -10 -3.1 Q 0 -5.3 10 -3.1 L 9.4 -.6 Q 0 -2.6 -9.4 -.6 Z','M -5.5 7.8 Q -6 1 0 -1.2 Q 6 1 5.5 7.8 Z'),
};
const VISINFO={X:'rest',A:'M B P (lips shut)',B:'K S T N D, EE',C:'EH, AE (open)',D:'AA, I (wide)',E:'AO, ER, R',F:'OO, OW, W (round)',G:'F V (teeth on lip)',H:'L (tongue up)'};
// text -> timed mouth shapes (estimate from spelling; real audio + Rhubarb replaces this later)
function textToVis(text){const out=[];const w=text.toLowerCase();let i=0;const push=(v,u,ch)=>out.push({v,u,ch});
 const isV=c=>'aeiouy'.includes(c);
 while(i<w.length){const c=w[i],t2=w.substr(i,2),t3=w.substr(i,3);
  if(c===','||c===';'){push('X',4,c);i++;continue;}
  if('.!?'.includes(c)){push('X',3,c);i++;continue;}
  if(c===' '){push(null,.35,' ');i++;continue;}
  if(!/[a-z]/.test(c)){i++;continue;}
  const wordStart=i===0||!/[a-z]/.test(w[i-1]),next=w[i+1]||' ',wordEnd=!/[a-z]/.test(next);
  if(t3==='igh'){push('D',1.4,t3);push('C',1,t3);i+=3;continue;}
  if(['ee','ea'].includes(t2)){push('B',2,t2);i+=2;continue;}
  if(['oo','ou','ow','ew'].includes(t2)){push('F',2,t2);i+=2;continue;}
  if(['or','aw','au','er','ir','ur'].includes(t2)){push('E',2,t2);i+=2;continue;}
  if(t2==='ar'){push('D',2,t2);i+=2;continue;}
  if(t2==='th'){push('H',1,t2);i+=2;continue;}
  if(t2==='ph'){push('G',1,t2);i+=2;continue;}
  if(['sh','ch'].includes(t2)){push('B',1.2,t2);i+=2;continue;}
  if(c==='e'&&wordEnd&&!wordStart&&!isV(w[i-1])){i++;continue;}           // silent final e
  if(c==='i'&&wordStart&&wordEnd){push('D',1.4,'I');push('C',1,'I');i++;continue;} // "I"
  if(i>0&&c===w[i-1]&&!isV(c)){i++;continue;}                               // doubled consonant
  if(c==='y'&&!wordStart){push('C',1.6,c);i++;continue;}
  const V={a:'C',e:'C',i:'C',o:'D',u:'C'}[c];if(V){push(V,2,c);i++;continue;}
  const C={m:'A',b:'A',p:'A',f:'G',v:'G',l:'H',w:'F',r:'E'}[c]||'B';push(C,1,c);i++;}
 return out;}
function timeVis(text,f0,f1){const seg=textToVis(text),tot=seg.reduce((a,s)=>a+s.u,0),k=(f1-f0)/tot,T=[];let t=f0;
 seg.forEach(s=>{const a=Math.round(t),b=Math.round(t+s.u*k);t+=s.u*k;if(!s.v||b<=a){if(T.length&&s.v===null)T[T.length-1].b=b;return;}
  const L=T[T.length-1];if(L&&L.v===s.v){L.b=b;L.ch+=s.ch;}else T.push({v:s.v,a,b,ch:s.ch});});
 // every shape gets at least 2 frames so lips visibly close on M/B/P
 for(let j=0;j<T.length;j++)if(T[j].b-T[j].a<2&&T[j+1]){T[j].b=T[j].a+2;T[j+1].a=Math.max(T[j+1].a,T[j].b);}
 return T;}
function visIn(T,f){for(const s of T)if(f>=s.a&&f<s.b)return s;return null;}
// chart of the 9 shapes (needs el, ser, MSC from the page); highlight with lipChartOn(box,v)
function lipChart(box){['X','A','B','C','D','E','F','G','H'].forEach(v=>{const sv=el('svg',{viewBox:'-17 -11 34 27',width:64,height:46});el('rect',{x:-17,y:-11,width:34,height:27,fill:'#F7E9C8'},sv);const g=el('g',{transform:`scale(${MSC*.62})`},sv);VIS[v](g);const d=document.createElement('div');d.className='vc';d.dataset.v=v;d.innerHTML=`<img src="${ser(sv)}"><b>${v}</b>${VISINFO[v]}`;box.appendChild(d);});}
function lipChartOn(box,v){box.querySelectorAll('.vc').forEach(d=>d.classList.toggle('on',d.dataset.v===v));}
const LIPCSS='.vc{display:inline-flex;flex-direction:column;align-items:center;width:84px;margin:0 4px 6px 0;padding:4px;border-radius:8px;border:1px solid #ddd;background:#fff;font-size:11px;color:#555;text-align:center}.vc img{width:64px;height:46px}.vc b{font-size:13px;color:#222}.vc.on{border-color:#222;background:#FFF3C4}';
// @@LIPSYNC-END
