// Master copy of the shared ball body shape. sync_lipsync.py copies the marked block into every page.
// Pages must define R (ball radius) and SB (sprite box, in body units).
// @@BODY-BEGIN
// Approved 'subtle flat' body (2026-12-02): the bottom flattens onto a short contact patch, the lower
// sides are ~3.5% fuller, and the ball sits ~7 units lower (the bottom stays on the ground).
// m = flatness: 1 at rest or landing, ~.5 mid-step, 0 fully round in the air.
// Works on a finished sprite canvas (flag + face already drawn), so outline, flag and face bend together.
// Earth is the planet, not a country ball: it stays round.
const BODY={h:7,w:.035,y0:30,p:5,bc:55,bw:22};
function flatBody(c,m=1){if(m<=0)return c;const V=BODY,W=c.width,H=c.height,u=SB/W,
 hE=Math.min(V.h*m,.9*(R-V.y0)/V.p),wE=V.w*m,span=R-V.y0;
 const fy=y=>(y<=V.y0?y:y-hE*Math.pow((y-V.y0)/span,V.p))+hE;
 const sx=y=>1+wE*Math.exp(-Math.pow((y-V.bc)/V.bw,2));
 const N=800,ys=new Float32Array(N+1),fs=new Float32Array(N+1);
 for(let i=0;i<=N;i++){const y=-SB/2+SB*i/N;ys[i]=y;fs[i]=fy(y);}
 const x=c.getContext('2d'),s=x.getImageData(0,0,W,H).data,out=x.createImageData(W,H),d=out.data;
 const px4=(X,Y)=>((Y*W+X)<<2);
 let j=0;
 for(let py=0;py<H;py++){const Y=(py+.5)*u-SB/2;while(j<N&&fs[j+1]<Y)j++;
  if(Y<fs[0]||Y>fs[N])continue;
  const a=fs[j],b=fs[j+1],y=ys[j]+(ys[j+1]-ys[j])*((Y-a)/((b-a)||1)),k=sx(y);
  const sy=(y+SB/2)/u-.5,y0=Math.floor(sy),ty=sy-y0;if(y0<0||y0>=H-1)continue;
  for(let px=0;px<W;px++){const X=(px+.5)*u-SB/2,sxp=(X/k+SB/2)/u-.5,x0=Math.floor(sxp),tx=sxp-x0;
   if(x0<0||x0>=W-1)continue;
   const q=[px4(x0,y0),px4(x0+1,y0),px4(x0,y0+1),px4(x0+1,y0+1)],wq=[(1-tx)*(1-ty),tx*(1-ty),(1-tx)*ty,tx*ty];
   let A=0,Rr=0,G=0,Bb=0;for(let n=0;n<4;n++){const al=s[q[n]+3]*wq[n];A+=al;Rr+=s[q[n]]*al;G+=s[q[n]+1]*al;Bb+=s[q[n]+2]*al;}
   const o=px4(px,py);if(A>0){d[o]=Rr/A;d[o+1]=G/A;d[o+2]=Bb/A;d[o+3]=A;}}}
 x.putImageData(out,0,0);return c;}
// Speech-bubble anchor: call right after the transform that puts the ball centre at (cx,cy) with radius r.
// Records the ball's on-screen centre and radius (360x640 frame units) in window.ANCS[who] for the caption pass.
function anc(who,cx=0,cy=0,r=R){const m=ctx.getTransform(),p=m.transformPoint(new DOMPoint(cx,cy)),k=Math.hypot(m.a,m.b)/K;(window.ANCS||(window.ANCS={}))[who]={x:p.x/K,y:p.y/K,r:r*k};}
// @@BODY-END
