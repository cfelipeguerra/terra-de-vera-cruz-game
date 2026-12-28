// Percorre o guia e as dicas. Uso: node testes/guia.js [ph|ls|pc] [nação] [pasta das fotos]
const { chromium } = require(process.env.PW||'playwright'); const path=require('path');
const TAG=process.argv[2]||'ph', FAC=process.argv[3]||'por', OUT=process.argv[4]||'.', VP={ph:[390,844],ls:[844,390],pc:[1280,800]}[TAG], mob=TAG!=='pc';
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:VP[0],height:VP[1]},hasTouch:mob,isMobile:mob});
  p.setDefaultTimeout(6000); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  const w=ms=>p.waitForTimeout(ms), shot=n=>p.screenshot({path:`${OUT}/g-${TAG}-${FAC}-${n}.png`}), ok=(c,m)=>{ console.log(c?'ok   ':'FALHA',m); if(!c) process.exitCode=1; };
  const novo=async()=>{ await p.click('.t-nav [data-act=t-new]'); await p.click('[data-act=t-sp]'); await w(200); await p.click(`[data-pick="${FAC}"]`); await w(300); await p.click('[data-leader]:last-of-type'); await w(1200); };
  const limpa=async()=>{ for(let i=0;i<12;i++){ if(!await p.evaluate(()=>!$('modal').hidden)) break; await p.evaluate(()=>{ const x=$('modal').querySelector('[data-ev],[data-dq],[data-act=close]'); x&&x.click(); }); await w(200); } };
  const k=()=>p.evaluate(()=>TUT.on?TUT_STEPS[TUT.i].k:null);
  await p.goto('file://'+path.resolve(__dirname,'../index.html')); await w(800); await novo();
  ok(await p.isVisible('#guiaOff'),'pop-up abre em partida nova'); await shot('1abertura');
  ok(await p.evaluate(()=>{ const m=document.querySelector('.mcard'); return m.scrollWidth<=m.clientWidth+1; }),'pop-up sem rolagem lateral');
  await p.click('[data-act=guia-go]'); await w(400); ok(await k()==='cam','guia começa'); await p.click('[data-tut=next]'); await w(1500);
  if(await k()==='sel'){ await shot('2sel'); const q=await p.evaluate(()=>{ const r=TUT.arrow.getBoundingClientRect(); return [r.left+r.width/2,r.bottom+18]; });
    mob?await p.touchscreen.tap(...q):await p.mouse.click(...q); await w(700); ok(await k()==='found','tocar na seta seleciona'); await shot('3found');
    // quem começa perto demais (holandeses) precisa andar até a casa indicada
    for(let i=0;i<8 && await p.evaluate(()=>!!tutWalk());i++){ const e=await p.evaluate(()=>tutWalk());
      if(e==='longe'){ await w(1500); const q=await p.evaluate(()=>{ if(TUT.arrow.hidden) return null; const [x,y]=hexPx(tutSite()), V=G.v, r=G.canvas.getBoundingClientRect(), k=r.width/V.cw; return [r.left+(x*V.s-V.vx)*k, r.top+(y*V.s-V.vy)*k]; }); ok(!!q,'seta mostra onde fundar'); await shot('3longe'); mob?await p.touchscreen.tap(...q):await p.mouse.click(...q); await w(600); ok(await p.evaluate(()=>tutWalk()!=='longe'),'unidade segue para o destino'); await shot('3indo'); }
      else { await p.click('#bEnd'); await w(500); await limpa(); await w(500); } }
    if(await k()==='sel'){ await p.evaluate(()=>selectUnit(tutSettler())); await w(500); }
    ok(await k()==='found' && await p.isEnabled('[data-act=found]'),'pode fundar'); await p.click('[data-act=found]'); await w(900); }
  ok(await k()==='build','passo de produção'); await shot('4build'); await p.evaluate(()=>{ const c=tutHome(); [...document.querySelectorAll('#sheet [data-act=build]:not(:disabled)')].find(x=>x.dataset.k!==c.build).click(); }); await w(500);
  ok(await k()==='res','avança ao trocar a produção'); await p.click('#res [data-tab=tech]'); await w(300); await p.click('[data-act=research]'); await w(300); await p.click('#modal [data-act=close]'); await w(500);
  ok(await k()==='move','avança ao escolher estudo'); await p.evaluate(()=>{ const u=unitsOf(S.player).find(u=>!UT[u.type].civ); u.path=[T[u.t].nb.find(j=>T[j].land)]; }); await w(500);
  ok(await k()==='end','avança ao mover'); await p.evaluate(()=>{ unitsOf(S.player).forEach(u=>u.path=null); }); await p.click('#bEnd'); await w(900); await limpa(); await w(700); ok(await k()==='fim','avança ao encerrar o turno'); await shot('5fim');
  await p.click('[data-tut=next]'); await w(300); ok(await k()===null,'guia termina');
  const vistas=[]; for(let i=0;i<10;i++){ await p.evaluate(()=>{ clearSel(); if(!S.queue.length) endTurn(); }); await w(150); await limpa(); await w(450); const t=await p.evaluate(()=>TUT.tip&&!TUT.el.hidden?TUT.tip.k:null);
    if(t){ if(!vistas.includes(t)){ vistas.push(t); await shot('dica-'+t); } if(vistas.length===1 && await p.isVisible('[data-tut=go]')) await p.click('[data-tut=go]'); else await p.click('#tut [data-tut=x]'); await w(150); await limpa(); } }
  console.log('dicas vistas:',vistas.join(' ')); ok(vistas.length>1,'dicas aparecem');
  // todas as dicas renderizam com dados reais
  await p.evaluate(()=>{ S.tips={seen:{},t:0}; const c=tutHome(); if(c) c.build=null; S.fac[S.player].res=null; }); await w(400); ok(await p.evaluate(()=>!!TUT.tip),'dica volta quando a situação existe');
  await p.click('#tut [data-tut=off]'); await w(500); ok(await p.evaluate(()=>!TUT.tip && TUT.el.hidden && !guiaOn()),'desligar dicas');
  await p.evaluate(()=>showMenu()); await shot('6menu'); await p.evaluate(()=>{ document.querySelector('[data-act="t-home"]').click(); }); await w(400); await novo(); ok(!await p.isVisible('#guiaOff'),'desligado: partida nova sem pop-up');
  await p.evaluate(()=>{ guiaSet(true); document.querySelector('#bMenu').click(); document.querySelector('[data-act="t-home"]').click(); }); await w(400); await novo(); await p.keyboard.press('Escape'); await w(200); ok(await p.evaluate(()=>$('modal').hidden),'Esc fecha o pop-up');
  await p.reload(); await w(800); await p.click('[data-pick=load]'); await w(900); ok(await p.evaluate(()=>!!(S&&S.tips)),'salvar e carregar mantém as dicas');
  ok(!errs.length,'sem erros '+errs.join(' | ')); await b.close();
})();
