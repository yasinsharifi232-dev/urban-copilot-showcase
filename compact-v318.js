(()=>{
 const openTo=id=>{const target=document.getElementById(id);if(!target)return;for(let p=target;p;p=p.parentElement){if(p.tagName==='DETAILS')p.open=true;}return target};
 const showHash=()=>{let id=location.hash.slice(1);try{id=decodeURIComponent(id)}catch{return;}if(!id)return;const t=openTo(id);if(t)requestAnimationFrame(()=>t.scrollIntoView({block:'start'}));};
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(a&&a.hash)openTo(a.hash.slice(1));
  if(e.target.closest('#ud-open-technical')){
   const c=document.querySelector('[data-ud-case][aria-selected="true"]')?.dataset.udCase;
   openTo(c==='vanak'?'advanced-decision-lab':'decision-desk');
  }
  if(e.target.closest('#adv-map-jump'))openTo('decision-desk');
 },true);
 window.addEventListener('hashchange',showHash);showHash();
 // A matrix's content is meaningful only in the diverse series.
 document.querySelectorAll('[data-nda-series]').forEach(x=>x.addEventListener('click',()=>{document.querySelector('.uc-matrix').hidden=x.dataset.ndaSeries!=='diverse';}));
})();
