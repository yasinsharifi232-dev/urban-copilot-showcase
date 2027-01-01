(()=>{
 const $=id=>document.getElementById(id);
 if(!$('decision-brief'))return;
 const fmt=n=>n==null?'نامعین':new Intl.NumberFormat('fa-IR',{maximumFractionDigits:1}).format(n);
 const el=(t,c,text)=>{const a=document.createElement(t);if(c)a.className=c;if(text!==undefined)a.textContent=text;return a;};
 const sv=(tag,attr,parent)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attr).forEach(([k,v])=>n.setAttribute(k,String(v)));parent.append(n);return n};
 let result=null,live=!!window.UC_PRIVATE_NAMED,serial=0;
 const threshold=()=>{let n=Number($('db-threshold').value);return $('db-threshold').value!==''&&Number.isFinite(n)&&n>=50&&n<=5000?n:null};
 const statusText={unknown_no_network:'شبکه کافی نیست',unknown_origin_ambiguous:'اتصال مبدأ مبهم',unknown_target_ambiguous:'اتصال مقصد مبهم',unknown_origin_snap:'اتصال مبدأ بیش از حد یا نامعین',unknown_target_snap:'اتصال مقصد بیش از حد یا نامعین',unknown_no_path:'مسیر در شبکهٔ محدود یافت نشد',unknown_route_exits_radius:'مسیر از پوشش خارج است',unknown_endpoint_outside_radius:'نقطه بیرون از پوشش برداشت است'};
 function map(row,sharedPoints,close=false){
  const n=sv('svg',{viewBox:'0 0 520 230',class:close?'db-map db-inset-map':'db-map',role:'img','aria-label':close?'نمای نزدیک مسیر ثبت‌شده با مقیاس مستقل':'هندسهٔ واقعی شبکه و مسیر مدل'},document.createDocumentFragment());
  const a=row.origin.coordinates,b=row.destination.coordinates, roads=row.map?.roads||[], path=row.screening?.route_points||[], strict=row.explicit?.route_points||[];
  const p=sharedPoints,pad=close?.00007:.00065;let minX=Math.min(...p.map(x=>x[0]))-pad,maxX=Math.max(...p.map(x=>x[0]))+pad,minY=Math.min(...p.map(x=>x[1]))-pad,maxY=Math.max(...p.map(x=>x[1]))+pad;
  const cos=Math.cos((minY+maxY)/2*Math.PI/180),scale=Math.min(490/((maxX-minX)*cos),200/(maxY-minY)),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
  const project=c=>[260+(c[0]-cx)*cos*scale,115-(c[1]-cy)*scale],line=(coords,color,width,dash)=>{if(coords.length<2)return;sv('polyline',{points:coords.map(c=>project(c).map(n=>n.toFixed(2)).join(',')).join(' '),fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',...(dash?{'stroke-dasharray':dash}:{})},n);};
  roads.forEach(r=>line(r.coordinates,'#b4c0d0',1));line([a,b],'#cc854a',1.8,'5 4');line(path,'#2854cf',4);if(strict.length)line(strict,'#674bb0',2.2,'5 3');
  [[a,'#183b92'],[b,'#e17b58']].forEach(([p,c])=>{const [cx,cy]=project(p);sv('circle',{cx,cy,r:6,fill:c,stroke:'white','stroke-width':2},n)});
  const metresPerPixel=111195/scale;const lengthM=[5,10,20,50,100,200,500,1000,2000].reduce((best,v)=>Math.abs(v/metresPerPixel-75)<Math.abs(best/metresPerPixel-75)?v:best,100);const px=lengthM/metresPerPixel;sv('rect',{x:8,y:195,width:Math.max(100,px+20),height:28,fill:'white',opacity:.9,rx:4},n);sv('line',{x1:14,y1:210,x2:14+px,y2:210,stroke:'#152b4c','stroke-width':3},n);const label=sv('text',{x:14,y:204,'font-size':10,fill:'#152b4c'},n);label.textContent=fmt(lengthM)+' m';const north=sv('text',{x:500,y:17,'font-size':12,fill:'#152b4c','text-anchor':'middle'},n);north.textContent='N';sv('path',{d:'M500 20 l-5 12 h10 z',fill:'#152b4c'},n);
  return n
 }
 function card(row,index,sharedPoints){
  const a=el('article','db-result');const h=el('h3','',row.origin.name+' ← '+row.destination.name);h.append(el('small','',index===0?'پروندهٔ پایه · منطقه '+fmt(row.district):'گزینهٔ دوم · همان شبکه'));a.append(h);const maps=el('div','db-map-wrap');maps.append(map(row,sharedPoints));const short=row.screening?.network_m;
  if(Number.isFinite(short)&&short<=100){const closePoints=[row.origin.coordinates,row.destination.coordinates,...(row.screening.route_points||[]),...(row.explicit.route_points||[])];const inset=el('figure','db-inset');inset.append(el('figcaption','','نمای نزدیک · مقیاس مستقل'),map(row,closePoints,true));maps.append(inset)}a.append(maps);
  const values=el('div','db-values');
  for(const [key,label] of [['screening','غربالگری شبکه'],['explicit','فقط مسیر صریح پیاده']]){
   const x=row[key],q=el('div','');q.dataset.state=x.status==='modeled'?'modeled':'unknown';q.append(el('small','',label),el('strong','',x.network_m==null?'نامعین':fmt(x.network_m)+' متر'));
   const th=threshold(),decision=x.network_exact_m==null?'شاهد ناکافی: '+(statusText[x.status]||x.status):th==null?'ملاک انتخاب نشده':x.network_exact_m<=th?'در سقف دلخواه طول شبکه':'بیش از سقف دلخواه طول شبکه';
   q.append(el('small','',decision),el('small','','اتصال مبدأ/مقصد: '+fmt(x.origin_snap_m)+' / '+fmt(x.target_snap_m)+' متر'));values.append(q)
  }
  a.append(values,el('p','db-note','نقطه آبی مبدأ و نارنجی مقصد؛ خط آبی مسیر غربالگری، بنفش خط‌چین مسیر صریح، نارنجی خط هندسی. نقشه‌های اصلی مقیاس یکسان دارند؛ نمای نزدیک، مقیاس مستقل دارد. هندسهٔ معبر به معنای ایمنی مسیر نیست. © OpenStreetMap contributors · ODbL 1.0'));
  const details=el('details','db-source');details.append(el('summary','','منبع و حدود این تحلیل'),el('p','','OSM · '+row.source.osm_timestamp_utc+' · شعاع برداشت '+fmt(row.source.query_radius_m)+' متر · اتصال مجاز مدل تا '+fmt(row.source.snap_max_m)+' متر.'),el('p','','طول از نقاط اتصال به شبکه است، نه ورودی واقعی یا طول سفر. منبع ODbL 1.0.'));a.append(details);return a;
 }
 function render(){
  if(!result)return; const rows=[result.route,...(result.comparison?[result.comparison.alternative]:[])];const sharedPoints=rows.flatMap(row=>[row.origin.coordinates,row.destination.coordinates,...(row.screening.route_points||[]),...(row.explicit.route_points||[])]);$('db-results').replaceChildren(...rows.map((r,i)=>card(r,i,sharedPoints)));const c=$('db-conclusion');c.hidden=false;
  const role=result.comparison?.changed_endpoint;
  let p=role==='origin'?'مقصد ثابت است، اما مبدأ حمل‌ونقل متفاوت است؛ این مقایسه انتخاب دسترسی را برای بررسی اولویت‌بندی می‌کند، نه صرفه‌جویی واقعی یک سفر.':role==='destination'?'مبدأ ثابت است اما مقصد متفاوت است؛ کوتاه‌تر بودن مسیر به معنی برتری کاربری، کیفیت خدمت یا گزینهٔ عادلانه‌تر نیست.':'یک مسیر مشخص روی شبکهٔ ثبت‌شده بررسی شده است.';
  const left=result.route.screening.network_m,right=result.comparison?.alternative?.screening?.network_m;const delta=left!=null&&right!=null?Math.round((right-left)*10)/10:null;
  if(delta!=null)p+=' بر اساس اعداد نمایش‌داده‌شده، مسیر شبکهٔ گزینه دوم '+fmt(Math.abs(delta))+' متر '+(delta<0?'کوتاه‌تر':delta>0?'بلندتر':'معادل')+' است. هر دو طول از نقاط اتصال مدل محاسبه شده‌اند.';
  else if(role)p+=' برای یک یا هر دو گزینه طول قابل گزارش نیست؛ مقایسهٔ عددی ممکن نیست.';
  const a=result.route.explicit,b=result.comparison?.alternative?.explicit;if(role&&a.status!=='modeled'&&b?.status==='modeled')p+=' اولویت بررسی: '+(statusText[a.status]||'شاهد مسیر صریح ناکافی است')+' در گزینهٔ پایه؛ گزینهٔ دوم فقط در مدل صریح قابل گزارش است.';
  c.replaceChildren(...[['اندازه‌گیری مدل',p],['هنوز نامعلوم','ورودی واقعی، پیوستگی و ایمنی گذر، موانع و نیازهای گروه‌های دارای محدودیت حرکتی.'],['قدم بعدی','ورودی‌ها و پیوستگی گذر را در میدان بررسی کنید؛ سپس مدل را با دادهٔ به‌روز بسنجید.']].map(([h,t])=>{const item=el('article','evidence-item');item.append(el('b','',h),el('p','',t));return item}));
  $('db-export').disabled=false;
 }
 $('db-threshold').addEventListener('input',()=>{if(result)render()});
 $('db-export').addEventListener('click',()=>{if(!result)return;const b=new Blob([JSON.stringify({result,threshold_m:threshold(),threshold_role:'user-selected screening criterion; not a legal standard',mode:live?'local_recomputed':'recorded_result_public'},null,2)],{type:'application/json'}),a=el('a');a.href=URL.createObjectURL(b);a.download='urban-copilot-decision.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
 if(!live){
  fetch('decision-example-v319.json').then(r=>{if(!r.ok)throw Error('source');return r.json()}).then(x=>{result=x;$('db-status').textContent='دو مبدأ نام‌دار، یک مقصد ثابت و محاسبهٔ ثبت‌شده روی شبکهٔ یکسان منطقه ۷.';render()}).catch(()=>{$('db-status').textContent='بارگذاری نتیجه ناموفق بود؛ دادهٔ جایگزین ساخته نشد.'});
  return;
 }
 $('db-mode').textContent='محاسبهٔ واقعی موتور';$('db-boundary').textContent='مبدأ و مقصد نام‌دار را تغییر دهید. محاسبه همین حالا توسط موتور RC2.9 روی شبکهٔ ذخیره‌شده انجام می‌شود؛ دادهٔ لحظه‌ای یا تأیید میدانی نیست.';
 const controls=$('db-live-controls');controls.hidden=false;
 const form=el('form','db-form'),add=(label,id)=>{let l=el('label','',label),s=el('select');s.id=id;l.append(s);form.append(l);return {l,s}};
 const dd=add('منطقه مبدأ','db-district'),oo=add('مبدأ ثبت‌شده','db-origin'),tt=add('مقصد ثبت‌شده','db-dest'),rr=add('نوع مقایسه','db-role'),aa=add('گزینه دوم','db-alternative');aa.l.hidden=true;
 const run=el('button','db-btn','اجرای محاسبه');run.type='submit';form.append(run);controls.append(form);run.disabled=true;
 const set=(s,arr)=>{s.replaceChildren(...arr.map(([k,v])=>{let opt=el('option','',v);opt.value=k;return opt}))};
 set(rr.s,[['','یک مسیر'],['origin','مقصد ثابت · دو مبدأ'],['destination','مبدأ ثابت · دو مقصد']]);
 let data=[];
 function fillAlt(){let d=data.find(x=>String(x.district)===dd.s.value),role=rr.s.value;aa.l.hidden=!role;if(!role||!d)return;const seq=role==='origin'?d.origins:d.destinations,base=role==='origin'?oo.s.value:tt.s.value;set(aa.s,seq.filter(e=>e.osm_id!==base).map(e=>[e.osm_id,e.name]));}
 function fillDistrict(){let d=data.find(x=>String(x.district)===dd.s.value);if(!d)return;set(oo.s,d.origins.map(e=>[e.osm_id,e.name]));set(tt.s,d.destinations.map(e=>[e.osm_id,e.name]));rr.s.value='';fillAlt();}
 function invalidate(){serial++;result=null;$('db-results').replaceChildren();$('db-conclusion').hidden=true;$('db-export').disabled=true;$('db-status').textContent='ورودی تغییر کرد؛ محاسبه را دوباره اجرا کنید.';run.disabled=false;}
 dd.s.onchange=()=>{fillDistrict();invalidate()};[oo.s,tt.s,rr.s].forEach(s=>s.onchange=()=>{fillAlt();invalidate()});aa.s.onchange=invalidate;
 async function execute(e){e?.preventDefault();if(!data.length)return;const th=threshold();if(th==null){$('db-status').textContent='ملاک باید بین ۵۰ و ۵۰۰۰ متر باشد.';return}const role=rr.s.value;if(role&&!aa.s.value){$('db-status').textContent='گزینهٔ دوم متفاوت در این گروه موجود نیست.';return}const n=++serial;run.disabled=true;$('db-export').disabled=true;result=null;$('db-results').replaceChildren();$('db-conclusion').hidden=true;$('db-status').textContent='در حال اجرای محاسبه روی گراف محلی…';try{let body={district:Number(dd.s.value),origin:oo.s.value,destination:tt.s.value,compare_role:role||null,alternative:role?aa.s.value:null,max_network_m:th};let response=await fetch('/api/named/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),x=await response.json();if(!response.ok||x.status!=='ok')throw Error(x.error||'محاسبه ناموفق');if(n!==serial)return;result=x;$('db-status').textContent='محاسبهٔ تازه روی شبکهٔ ثابت انجام شد؛ منبع و سیاست‌ها جدا ثبت شده‌اند.';render()}catch(e){if(n===serial)$('db-status').textContent='خطا: '+e.message;}finally{if(n===serial)run.disabled=false;}}
 form.addEventListener('submit',execute);fetch('/api/named/catalog').then(r=>{if(!r.ok)throw Error('catalog');return r.json()}).then(x=>{data=x.districts;set(dd.s,data.map(x=>[String(x.district),'منطقه '+fmt(x.district)]));dd.s.value='7';fillDistrict();rr.s.value='origin';fillAlt();run.disabled=false;execute()}).catch(()=>{$('db-status').textContent='ارتباط با موتور محلی برقرار نشد؛ نتیجه تولید نمی‌شود.'});
})();
