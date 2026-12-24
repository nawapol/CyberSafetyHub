'use strict';
/* Look-and-feel and the spot-the-risk exercise. Search, pagination and the password generator stay in app-v1.js. */
(()=>{
  const tabs=[...document.querySelectorAll('.spot-tab')];
  if(tabs.length){
    const panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
    panels.forEach(p=>{
      const clues=[...p.querySelectorAll('.clue')],risks=clues.filter(c=>c.dataset.risk==='1'),why=p.querySelector('.spot-why'),title=why.querySelector('strong'),text=why.querySelector('p'),count=p.querySelector('.spot-count');
      const start=[title.textContent,text.textContent];
      const say=(cls,a,b)=>{why.className='spot-why '+cls;title.textContent=a;text.textContent=b};
      const tally=()=>{const n=risks.filter(c=>c.dataset.state).length;count.textContent=n+'/'+risks.length;return n===risks.length};
      const mark=c=>{c.dataset.state=c.dataset.risk==='1'?'risk':'ok';c.setAttribute('aria-pressed','true')};
      clues.forEach(c=>c.addEventListener('click',()=>{const had=c.dataset.state;mark(c);const all=tally();say(c.dataset.risk==='1'?'risk':'',c.dataset.risk==='1'?p.dataset.yes:p.dataset.no,c.dataset.why);if(all&&!had&&c.dataset.risk==='1')say('done',p.dataset.done,c.dataset.why+' '+p.dataset.act)}));
      p.querySelector('.spot-all').addEventListener('click',()=>{risks.forEach(mark);tally();say('done',p.dataset.done,p.dataset.act)});
      p.querySelector('.spot-again').addEventListener('click',()=>{clues.forEach(c=>{delete c.dataset.state;c.setAttribute('aria-pressed','false')});tally();say('',...start)});
      tally();
    });
    const show=(i,focus)=>tabs.forEach((t,n)=>{const on=n===i;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;panels[n].hidden=!on;if(on&&focus)t.focus()});
    tabs.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();show((i+d+tabs.length)%tabs.length,true)}})});
    show(0);
  }

  /* Tool page: have a first password ready */
  const form=document.getElementById('tool-form');if(form?.dataset.tool==='cyber')form.requestSubmit();

  /* Header shadow and back-to-top with scroll progress */
  const root=document.documentElement,up=document.querySelector('.back-top'),bar=document.querySelector('.masthead');let queued=false;
  const upd=()=>{queued=false;const y=scrollY,max=root.scrollHeight-innerHeight;bar?.classList.toggle('scrolled',y>8);if(up){up.hidden=y<500;up.style.setProperty('--p',max>0?Math.min(100,y/max*100).toFixed(1):0)}};
  const ask=()=>{if(!queued){queued=true;requestAnimationFrame(upd)}};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask,{passive:true});upd();
  up?.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
})();
