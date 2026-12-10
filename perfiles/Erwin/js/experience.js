"use strict";
(() => {
  const root=document.documentElement;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle=document.querySelector('.motion-toggle');
  let paused=reduce.matches;
  try{if(localStorage.getItem('erwin-motion')==='off')paused=true;}catch{}
  function updateMotion(){root.classList.toggle('motion-off',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'Reactivar animaciones':'Pausar animaciones';}
  updateMotion();
  toggle.addEventListener('click',()=>{paused=!paused;updateMotion();try{localStorage.setItem('erwin-motion',paused?'off':'on');}catch{}});
  reduce.addEventListener('change',e=>{if(e.matches){paused=true;updateMotion();}});
  const progress=document.querySelector('.scroll-progress');
  let scheduled=false;
  function paint(){const max=root.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,window.scrollY/max)):0})`;scheduled=false;}
  window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(paint);}}, {passive:true});window.addEventListener('resize',paint);paint();
  if('IntersectionObserver' in window&&!reduce.matches&&!paused){
    const io=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');entry.target.classList.add('reveal-in');io.unobserve(entry.target);}}},{threshold:0,rootMargin:'0px 0px 70px 0px'});
    for(const [i,el] of [...document.querySelectorAll('.section-head,.about-body,.interest-strip article,.project,.skill-grid article,.timeline article,.music-console')].entries()){
      // Above-the-fold elements stay visible, even if the observer is delayed.
      if(el.getBoundingClientRect().top>window.innerHeight){el.style.setProperty('--delay',`${i%3*75}ms`);el.classList.add('reveal-pending');io.observe(el);}
    }
    root.classList.add('motion-ready');
    document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.project:not([hidden])').forEach(card=>{card.classList.remove('reveal-pending');io.unobserve(card);});}));
    toggle.addEventListener('click',()=>{if(paused){io.disconnect();document.querySelectorAll('.reveal-pending').forEach(el=>el.classList.remove('reveal-pending'));}});
  }
  // Only animate visible decorative areas; pause when the tab is inactive.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('in-view', entry.isIntersecting)), {threshold: 0});
    document.querySelectorAll('.hero,.soundtrack').forEach(el => observer.observe(el));
  } else {document.querySelectorAll('.hero,.soundtrack').forEach(el=>el.classList.add('in-view'));}
  document.addEventListener('visibilitychange', () => root.classList.toggle('tab-inactive',document.hidden));
})();
