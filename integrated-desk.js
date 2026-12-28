/* Keep the archived-case workbench in the landing page without a frame scrollbar. */
(() => {
 'use strict';
 const frame=document.getElementById('decision-frame');
 if(!frame)return;
 const params=new URLSearchParams(location.search);
 let selected=['pak','enq'].includes(params.get('case'))?params.get('case'):'pak';
 const targetOrigin=location.origin==='null'?'*':location.origin;
 const allowedJumps=new Set(['#pak-compare','#design','#enqelab-pilot']);
 const tellCase=()=>frame.contentWindow?.postMessage({type:'copilot-desk-select',value:selected},targetOrigin);
 if(selected==='enq')frame.src='decision-desk.html?embed=1&case=enq&v=3.6';
 frame.addEventListener('load',tellCase);
 window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||(location.origin!=='null'&&e.origin!==location.origin))return;
  const msg=e.data;
  if(msg?.type==='copilot-desk-size'&&Number.isFinite(msg.height)&&msg.height>200&&msg.height<15000){
   const h=Math.ceil(msg.height);if(Math.abs(frame.getBoundingClientRect().height-h)>1)frame.style.height=h+'px';
  }
  if(msg?.type==='copilot-desk-case'&&['pak','enq'].includes(msg.value)){
   selected=msg.value;
   if(location.hash==='#decision-desk'){const url=new URL(location.href);url.searchParams.set('case',selected);try{history.replaceState(null,'',url);}catch(_){}}
  }
  if(msg?.type==='copilot-desk-jump'&&allowedJumps.has(msg.hash)){
   location.hash=msg.hash;
  }
 });
 document.querySelectorAll('[data-desk-case]').forEach(a=>a.addEventListener('click',()=>{
  selected=a.dataset.deskCase;tellCase();
 }));
})();
