// Mede o som de verdade (volume na saída). Uso: node testes/som.js
const { chromium } = require(process.env.PW||'playwright'); const path=require('path');
(async()=>{
  const b=await chromium.launch({args:['--autoplay-policy=user-gesture-required']}); const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}); p.setDefaultTimeout(6000);
  await p.addInitScript(()=>{ const st={type:'auto'}; Object.defineProperty(navigator,'audioSession',{value:st,configurable:true}); });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&!/ERR_FAILED/.test(m.text())&&errs.push(m.text())); await p.route(/fonts\./,r=>r.abort());
  const ok=(c,m)=>{ console.log(c?'ok   ':'FALHA',m); if(!c) process.exitCode=1; }, w=ms=>p.waitForTimeout(ms);
  await p.goto('file://'+path.resolve(__dirname,'../index.html')); await w(700); ok(await p.evaluate(()=>!AU.ctx),'sem áudio antes do primeiro toque');
  await p.tap('.t-nav [data-act=t-new]'); await w(400); ok(await p.evaluate(()=>AU.ctx&&AU.ctx.state==='running'),'primeiro toque libera o áudio'); ok(await p.evaluate(()=>navigator.audioSession.type==='playback'),'iPhone: sessão de reprodução');
  await p.evaluate(()=>{ const a=AU.ctx.createAnalyser(); a.fftSize=2048; AU.out.connect(a); const d=new Float32Array(2048); window.mede=async ms=>{ let pk=0,sm=0,n=0; const t=performance.now(); while(performance.now()-t<ms){ a.getFloatTimeDomainData(d); for(const x of d){ pk=Math.max(pk,Math.abs(x)); sm+=x*x; n++; } await new Promise(r=>setTimeout(r,25)); } return [+pk.toFixed(3),+Math.sqrt(sm/n).toFixed(4)]; }; });
  const mus=await p.evaluate(()=>mede(6000)); console.log('música pico/rms',mus); ok(mus[1]>0.01&&mus[0]<1,'música audível e sem estourar');
  await p.evaluate(()=>{ auSet('musOn'); }); await w(2200);
  for(const k of await p.evaluate(()=>Object.keys(SFX))){ const m=await p.evaluate(async k=>{ AU.last={}; const r=mede(420); sfx(k); return r; },k); ok(m[0]>0.04&&m[0]<1.3,`efeito ${k} pico ${m[0]}`); await w(500); }
  await p.evaluate(()=>{ auSet('fxOn'); }); await w(200); ok(await p.evaluate(()=>AU.ctx.state==='suspended'&&navigator.audioSession.type==='auto'),'tudo desligado libera o áudio do aparelho');
  await p.evaluate(()=>{ auSet('fxOn'); auSet('musOn'); }); await w(200); await p.evaluate(()=>AU.ctx.suspend()); await w(100); await p.tap('body',{position:{x:5,y:5}}); await w(300); ok(await p.evaluate(()=>AU.ctx.state==='running'),'volta depois de uma interrupção');
  await p.evaluate(()=>showOptions()); await w(200); await p.screenshot({path:(process.argv[2]||'.')+'/som-opcoes.png'});
  await p.evaluate(()=>{ window.tocou=[]; for(const k in SFX){ const f=SFX[k]; SFX[k]=t=>{ tocou.push(k); f(t); }; } newGame('por',7,'manuel'); S.diff='normal'; closeModal(); hideTitle(); buildWorld(); focusHome(); syncAll(); });
  await p.evaluate(()=>selectUnit(tutSettler())); await p.tap('[data-act=found]'); await w(300); await p.tap('#bEnd'); await w(400); const t=await p.evaluate(()=>tocou.join()); console.log('em jogo:',t); ok(/found/.test(t)&&/turn|news/.test(t)&&/tap/.test(t),'efeitos tocam nas ações');
  await p.evaluate(()=>{ S.queue=[]; showMenu(); }); await w(200); await p.screenshot({path:(process.argv[2]||'.')+'/som-menu.png'});
  ok(!errs.length,'sem erros '+errs.join(' | ')); await b.close();
})();
