// Gera capa.png (prévia do link) e os ícones a partir da arte do próprio jogo. Uso: node testes/capa.js
const { chromium } = require(process.env.PW||'playwright'); const path=require('path'), fs=require('fs'), R=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(), p=await b.newPage({viewport:{width:1200,height:630}}); await p.goto('file://'+R+'/index.html'); await p.waitForTimeout(2500); await p.evaluate(()=>document.fonts.ready);
  const urls=await p.evaluate(()=>{ const logo=document.getElementById('tlogo'), out={};
    const base=document.createElement('canvas'); base.width=base.height=102; const x=base.getContext('2d');
    ['#3f86dc','#4a96e4','#5aa6ea','#74b8f0'].forEach((c,i)=>{ x.fillStyle=c; x.fillRect(0,i*17,102,17); }); ['#3f88cc','#357abe','#2c6cb0'].forEach((c,i)=>{ x.fillStyle=c; x.fillRect(0,66+i*12,102,14); });
    x.fillStyle='#8cc8f0'; [[8,74],[80,79],[20,92],[70,95],[90,70]].forEach(([a,c])=>x.fillRect(a,c,8,1));
    // centraliza pelo desenho, não pela tela do logotipo
    const d=logo.getContext('2d').getImageData(0,0,logo.width,logo.height).data; let x0=999,x1=0,y0=999,y1=0; for(let j=0;j<logo.height;j++) for(let i=0;i<logo.width;i++) if(d[(j*logo.width+i)*4+3]>40){ x0=Math.min(x0,i); x1=Math.max(x1,i); y0=Math.min(y0,j); y1=Math.max(y1,j); }
    x.drawImage(logo,Math.round(51-(x0+x1+1)/2),Math.round(51-(y0+y1+1)/2));
    const big=document.createElement('canvas'); big.width=big.height=1020; const y=big.getContext('2d'); y.imageSmoothingEnabled=false; y.drawImage(base,0,0,1020,1020);
    for(const s of [512,192,180,48]){ const c=document.createElement('canvas'); c.width=c.height=s; const z=c.getContext('2d'); z.imageSmoothingQuality='high'; z.drawImage(big,0,0,s,s); out[s]=c.toDataURL(); } out.box=[x0,x1,y0,y1]; return out; });
  console.log('desenho do logotipo',urls.box); delete urls.box; for(const s in urls) fs.writeFileSync(R+`/icone-${s}.png`,Buffer.from(urls[s].split(',')[1],'base64'));
  await p.evaluate(()=>{ const pos=[[0.33,0.5],[0.2,0.6],[0.09,0.46],[0.215,0.8],[0.33,0.93]], t=(performance.now()-TB.t0)/1000; TB.ships.forEach((q,i)=>{ [q.tx,q.ty]=pos[i]; const cyc=q.sail+23; q.off=((q.sail+1-t)%cyc+cyc)%cyc; }); }); // naus ancoradas fora do letreiro
  await p.addStyleTag({content:'.t-nav,.t-right,.t-left>:not(.t-logo2){display:none!important}.t-wrap{display:flex!important;align-items:center!important;justify-content:center!important;max-width:none!important;width:100%!important;height:100%!important;padding:0!important}.t-left{width:auto!important;max-width:none!important;align-items:center!important}.t-logo2{width:420px!important;zoom:1.6}'}); await p.waitForTimeout(400);
  await p.screenshot({path:R+'/capa.png'}); await b.close(); })();
