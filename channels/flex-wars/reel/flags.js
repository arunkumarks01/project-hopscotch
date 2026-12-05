// Master copy of the shared flag loader. sync_lipsync.py copies the marked block into every page that has
// the markers, and fills FLAGSVG with the SVGs named on the page's `// @@FLAGSET NAME=iso ...` line
// (files in flags/4x3/, flag-icons, MIT). Pages get FLAT (plain flags) from the block and must define FL (hand-drawn fallbacks), TEX, TW, TH.
// @@FLAGS-BEGIN
// Accurate flags (flag-icons 4x3, MIT). The 4:3 flag is drawn at the ball's flag height, centred on the
// face; the strip outside it repeats the flag's edge colour so turning balls never show a seam.
// FLAT[k] is the plain 4:3 flag (240x180 canvas) for cloth on poles, banners and name tags.
const FLAT={};
const FLAGSVG=/*@@FLAGDATA*/{}/*@@FLAGDATA-END*/;
function flagFromImg(img){const H=164,W=H*4/3,x0=-W/2;return c=>{c.imageSmoothingEnabled=true;
 c.drawImage(img,0,0,2,480,-212,-82,x0+213,H);c.drawImage(img,638,0,2,480,-x0-1,-82,213+x0,H);c.drawImage(img,x0,-82,W,H);};}
async function buildFlags(mini=true){for(const k in FLAGSVG){const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(FLAGSVG[k]);await img.decode();FL[k]=flagFromImg(img);
  const fc=document.createElement('canvas');fc.width=240;fc.height=180;fc.getContext('2d').drawImage(img,0,0,240,180);FLAT[k]=fc;}
 for(const k in FL){const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d');x.setTransform(2,0,0,2,420,164);FL[k](x);TEX[k]=x.getImageData(0,0,TW,TH).data;if(mini&&typeof MINI!=='undefined')MINI[k]=c;}}
// @@FLAGS-END
