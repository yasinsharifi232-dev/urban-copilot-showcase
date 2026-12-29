(() => {
'use strict';
const $=id=>document.getElementById(id);
const fmt=(n,d=1)=>n===null?'نامعین':new Intl.NumberFormat('fa-IR',{maximumFractionDigits:d,minimumFractionDigits:0}).format(n);
const rounded=n=>Math.round((n+Number.EPSILON)*10)/10;
const pak={
  screening:{baseline:1869.9,connect:1285.8,meet:1285.8},
  explicit:{baseline:null,connect:1285.8,meet:1285.8}
};
const enq={de:{centerline_only:578.9,augmented:19.1},ab:{centerline_only:null,augmented:176.2}};
const pnames={baseline:'وضع ثبت‌شده',connect:'اتصال پیاده',meet:'اتصال + مکث'};
const nnames={centerline_only:'مرکزخط',augmented:'شبکه تکمیلی'};
const state={case:'pak',option:'connect',policy:'screening',threshold:500,pair:'de',network:'augmented'};
const params=new URLSearchParams(location.search);
if(params.get('case')==='enq'||location.hash==='#enqelab-pilot')state.case='enq';
const active=(selector,key,value)=>document.querySelectorAll(selector).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===value)));
function metric(value,description){
 $('metric-primary').textContent=value===null?'مسیر یافت نشد':fmt(value);
 $('metric-primary').classList.toggle('is-null',value===null);
 $('metric-unit').hidden=value===null;$('metric-desc').textContent=description;$('mobile-metric').textContent=value===null?'مسیر یافت نشد':fmt(value)+' متر';
}
function delta(value,label,unit){
 $('delta-label').textContent=label;$('delta-value').textContent=value===null?'—':fmt(Math.abs(value));
 $('delta-unit').textContent=unit;$('delta-panel').dataset.tone=value===null?'neutral':'normal';
}
function chart(rows,max){
 $('comparison').replaceChildren(...rows.map(row=>{
  const wrap=document.createElement('div');wrap.className='compare-row'+(row.active?' selected':'');
  const label=document.createElement('span');label.textContent=row.label;
  const track=document.createElement('div');track.className='track'+(row.value===null?' unavailable':'');let bar=document.createElement('i');bar.style.setProperty('--bar',row.value===null?'0%':(row.value/max*100).toFixed(3)+'%');track.append(bar);
  const number=document.createElement('b');number.textContent=row.value===null?'نامعین':fmt(row.value)+' متر';
  wrap.append(label,track,number);return wrap;
 }));
}
function decision(tone,title,body){
 $('decision-result').dataset.tone=tone;$('decision-result').querySelector('.decision-icon').textContent=tone==='normal'?'✓':tone==='review'?'↗':'•';$('decision-title').textContent=title;$('decision-text').textContent=body;$('mobile-decision').textContent=title;
}
function mapUpdate(){
 const isPak=state.case==='pak',id=isPak?'pak-map':'enq-map',obj=$(id);
 if(!obj.contentDocument)return;
 const svg=obj.contentDocument.documentElement;if(!svg||svg.localName!=='svg')return;
 const key=isPak?state.policy+'-'+state.option:state.pair+'-'+state.network;
 svg.querySelectorAll('.route').forEach(n=>n.classList.toggle('active',n.id==='route-'+key));
 svg.querySelectorAll('.anchor-set').forEach(n=>n.classList.toggle('active',n.id==='anchors-'+(isPak?'pak':state.pair)));
 svg.setAttribute('data-memo',String(isPak&&state.option==='meet'));
 const walk=svg.querySelector('#walk-context');if(walk)walk.style.display=state.network==='augmented'?'inline':'none';
}
function render(){
 const isPak=state.case==='pak';
 active('.case-tab','case',state.case);$('pak-controls').hidden=!isPak;$('enq-controls').hidden=isPak;$('pak-map').hidden=!isPak;$('enq-map').hidden=isPak;
 if(isPak){
  active('#pak-options button','option',state.option);active('#pak-policies button','policy',state.policy);
  $('case-kicker').textContent='نمونه ۰۱ · منطقه ۲ تهران';$('case-question').textContent='اگر این قطعه به اتصال پیاده تبدیل شود چه می‌شود؟';
  $('mode-label').textContent='بازاجرای ثبت‌شدهٔ موتور RC2.6';$('output-label').textContent=pnames[state.option]+' | '+(state.policy==='screening'?'غربالگری شبکه':'مسیر صریح پیاده');
  $('threshold-value').textContent=fmt(state.threshold,0)+' متر';
  const base=pak[state.policy].baseline,value=pak[state.policy][state.option],d=base===null||value===null?null:rounded(base-value);
  metric(value,value===null?'در این شبکهٔ آرشیوی مسیر میان S و T مدل نشد.':'فاصلهٔ پیمایشی مدل از S تا T');
  delta(d,'اختلاف با وضع ثبت‌شده',d===null?'قابل محاسبه نیست':d===0?'متر؛ وضع مرجع':'متر کوتاه‌تر');
  chart(Object.keys(pnames).map(k=>({label:pnames[k],value:pak[state.policy][k],active:k===state.option})),1869.9);
  if(state.option==='baseline')decision('neutral','وضع پایه، مرجع مقایسه‌ است.',value===null?'در سیاست صریح پیاده، مسیری بین همین دو گره پیدا نشد. گزینهٔ اتصال را انتخاب کن تا نتیجه را ببینی.':'یک گزینهٔ اتصال را انتخاب کن تا فاصله و نتیجهٔ هدف دلخواه تغییر کند.');
  else if(d===null)decision('neutral','در این سیاست، اتصال مسیر جدیدی را در مدل قابل محاسبه می‌کند.','فاصلهٔ انتخابی '+fmt(value)+' متر است؛ فاصلهٔ پایه در این سیاست نامعین است، بنابراین اختلاف عددی محاسبه نمی‌شود.');
  else {
   const meets=d>0&&d>=state.threshold;
   decision(meets?'normal':'review','هدف '+fmt(state.threshold,0)+' متر در این سیاست '+(meets?'تأمین می‌شود.':'تأمین نمی‌شود.'),
    fmt(d)+' متر کوتاه‌تر ('+fmt(rounded(d/base*100))+'٪ نسبت به پایه)؛ '+(state.option==='meet'?'از نظر طول مسیر با اتصال تنها برابر است؛ نشان مکث روی نقشه فقط نامزد بررسی است.':meets?'با تغییر آستانه، حساسیت نتیجه را ببین.':'این معیارِ دلخواه شماست و با تغییر آن نتیجهٔ ارزیابی عوض می‌شود.'));
  }
  $('map-title').textContent='بازپخش مسیر S–T · هندسه و نام معابر ثبت‌شده';$('anchor-legend').textContent='S: گذرگاه دادمان · T: ایستگاه اتوبوس میدان صنعت';$('legend-aux').innerHTML='<i class="legend-dashed"></i> قطعهٔ مورد مطالعه';
  $('case-caution').textContent='مسیرهای مدل، بازاجرای دادهٔ آرشیوی OSM هستند؛ اثر مداخله در میدان اندازه‌گیری نشده. حداقل کاهش، ترجیح شماست نه استاندارد.';
  $('brief-base').textContent='شبکه موجود؛ قطعه با محدودیت دسترسی.';$('brief-model').textContent='همان داده و دو نقطه ثابت؛ آزمون اتصال فرضی قطعه.';$('baseline-detail').textContent='وضع مرجع: شبکه ثبت‌شده با محدودیت دسترسی قطعه. مبدأ و مقصد ثابت، بدون افزودن اتصال.';$('model-detail').textContent='مقایسه همان موتور: همان شبکه و دو گره؛ فقط عبور فرضی از قطعه 443868719 اضافه می‌شود. در غربالگری فاصله ۱٬۸۶۹٫۹ به ۱٬۲۸۵٫۸ متر می‌رسد؛ سیاست صریح جداگانه محاسبه شده است.';
  $('source-detail').textContent='پاک‌نژاد: بازاجرای RC2.6 با همان دادهٔ آرشیوی OSM و قطعه 443868719؛ دو گره ثابت 7157454117 و 7589978136. مسیرهای ترسیم‌شده عین خروجی گراف‌اند. سیاست غربالگری و مسیر صریح پیاده جداگانه محاسبه شده‌اند؛ اتصال و اتصال همراه مکث گراف یکسان دارند. SHA256 برداشت: 4f2a09c42f209a1cc6a7875e3bbbba8c84ec3bd4b5cb74d54e1dcef4f6c078a9.';
 }else{
  active('#enq-pairs button','pair',state.pair);active('#enq-policies button','network',state.network);
  const values=enq[state.pair],base=values.centerline_only,value=values[state.network],d=base===null||value===null?null:rounded(base-value);
  $('case-kicker').textContent='نمونه ۰۲ · انقلاب و ۱۶ آذر';$('case-question').textContent='وقتی خطوط واقعی عابر به مدل اضافه می‌شوند، نتیجه چه تغییری می‌کند؟';
  $('mode-label').textContent='پایلوت مقایسهٔ توپولوژی · یک برداشت OSM';$('output-label').textContent=(state.pair==='de'?'عبور D–E':'مسیر A–B')+' | '+nnames[state.network];
  metric(value,value===null?'در شبکهٔ منتخب مسیر بین دو گره قابل محاسبه نبود.':'فاصلهٔ مسیر مدل میان دو گره ثابت');
  delta(d,'اختلاف با مرکزخط',d===null?'قابل محاسبه نیست':d===0?'متر؛ وضع مرجع':'متر کوتاه‌تر در مدل');
  chart(Object.keys(nnames).map(k=>({label:nnames[k],value:values[k],active:k===state.network})),state.pair==='de'?578.9:176.2);
  if(state.network==='centerline_only')decision('neutral','بازنمایی مرکزخط را به‌عنوان پایه ببین.',value===null?'گره‌های عابر A و B در گراف پایه حضور ندارند؛ حالت شبکهٔ تکمیلی را انتخاب کن.':'با تغییر بازنمایی به شبکهٔ تکمیلی مسیر مدل D–E و طول آن تغییر می‌کند.');
  else if(state.pair==='de')decision('normal','مدل، مسیر عبور ثبت‌شده را مستقیماً پیدا می‌کند.','با افزودن خطوط عابر به همان برداشت، فاصلهٔ D–E از ۵۷۸٫۹ به ۱۹٫۱ متر می‌رسد؛ اختلاف '+fmt(d)+' متر، حساسیت به بازنمایی شبکه است.');
  else decision('normal','مدل تکمیلی مسیری را که پایه نمی‌دید، محاسبه می‌کند.','مسیر A–B به طول ۱۷۶٫۲ متر از روی پیاده‌روی ثبت‌شده به دست می‌آید؛ B مقابل سردر دانشگاه است، نه ورودی واقعی.');
  $('map-title').textContent='بازپخش مسیر '+(state.pair==='de'?'D–E':'A–B')+' · انقلاب و ۱۶ آذر';$('anchor-legend').textContent=state.pair==='de'?'D و E: گره‌های ثابت مرکزخط دو نیمه انقلاب':'A: لبه پیاده‌رو · B: مقابل سردر دانشگاه';$('legend-aux').innerHTML='<i class="legend-line" style="border-color:#8c8bd6"></i> خطوط عبور و پیاده‌رو ثبت‌شده';
  $('case-caution').textContent='دو بازنمایی از یک برداشت ۲۷ دسامبر ۲۰۲۶ مقایسه می‌شوند؛ اختلاف، کیفیت مدل را نشان می‌دهد نه کاهش واقعی سفر یا ایمنی میدانی.';
  $('brief-base').textContent='فقط مرکزخط معابر در مدل.';$('brief-model').textContent='همان معابر + خطوط مستقل پیاده‌رو و گذرگاه ثبت‌شده.';$('baseline-detail').textContent='نمای مرجع: شبکه مرکزخط معابر از برداشت OSM؛ خطوط مستقل پیاده‌رو و گذرگاه در گراف پایه نیستند.';$('model-detail').textContent='نمای تکمیلی همان موتور: همان برداشت، همان دو گره ثابت و خطوط مستقل پیاده رو و گذرگاه ثبت‌شده. D–E از ۵۷۸٫۹ به ۱۹٫۱ متر؛ A–B از نامعین به ۱۷۶٫۲ متر در مدل.';
  $('source-detail').textContent='پایلوت مستقل انقلاب: برداشت OSM از تقاطع انقلاب و ۱۶ آذر در شعاع ۸۰۰ متر، ۲۷ دسامبر ۲۰۲۶. D/E و A/B گره‌های بومی مشترکِ ثابت‌اند. A/B در شبکه پایه مسیر قابل محاسبه ندارد؛ در شبکه تکمیلی ۱۷۶٫۲ متر. SHA256 دادهٔ مبنا: 5b884090fe50af91bb6dfd662c2d1ad405295e32196418f796b1d2d4ea508d86. ممیزی جداگانه ۲۸ دسامبر در مستطیل مجزا: ۲۲۳ عارضه نقطه‌ای و ۸۹ خط کامل؛ شمارها قابل جمع نیستند.';
 }
 mapUpdate();
}
document.querySelectorAll('.case-tab').forEach(b=>b.addEventListener('click',()=>{state.case=b.dataset.case;render();const u=new URL(location.href);u.searchParams.set('case',state.case);u.hash='decision-desk';history.replaceState(null,'',u);}));
document.querySelectorAll('#pak-options button').forEach(b=>b.addEventListener('click',()=>{state.option=b.dataset.option;render();}));
document.querySelectorAll('#pak-policies button').forEach(b=>b.addEventListener('click',()=>{state.policy=b.dataset.policy;render();}));
document.querySelectorAll('#enq-pairs button').forEach(b=>b.addEventListener('click',()=>{state.pair=b.dataset.pair;render();}));
document.querySelectorAll('#enq-policies button').forEach(b=>b.addEventListener('click',()=>{state.network=b.dataset.network;render();}));
$('threshold').addEventListener('input',e=>{state.threshold=Number(e.target.value);render();});
$('pak-map').addEventListener('load',mapUpdate);$('enq-map').addEventListener('load',mapUpdate);
$('map-full').addEventListener('click',()=>{
 const obj=$(state.case==='pak'?'pak-map':'enq-map'),svg=obj.contentDocument?.documentElement;
 if(!svg||svg.localName!=='svg')return;
 $('map-dialog-content').replaceChildren(document.importNode(svg,true));
 $('dialog-title').textContent=$('map-title').textContent;$('map-dialog').showModal();
});
$('close-map').addEventListener('click',()=>$('map-dialog').close());
$('case-evidence').addEventListener('click',()=>{$('case-details').open=true;$('case-details').scrollIntoView({block:'nearest'});});
$('atlas-frame').addEventListener('load',()=>{
 const frame=$('atlas-frame'),doc=frame.contentDocument;if(!doc?.body)return;
 const resize=()=>{const h=Math.ceil(doc.body.getBoundingClientRect().height+8);if(h>200&&h<12000&&Math.abs(frame.getBoundingClientRect().height-h)>2)frame.style.height=h+'px';};
 const observer=new ResizeObserver(resize);observer.observe(doc.body);resize();doc.fonts?.ready.then(resize);
 doc.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a)return;
  const url=new URL(a.getAttribute('href'),frame.src);
  if(url.origin===location.origin&&url.pathname.endsWith('/index.html')&&url.hash){
    const target=document.getElementById(url.hash.slice(1));if(!target)return;
    e.preventDefault();
    if(url.hash==='#enqelab-pilot')document.querySelector('[data-case=enq]').click();
    if(url.hash==='#design')document.querySelector('[data-case=pak]').click();
    if(url.hash==='#access')document.querySelector('[data-access=vanak]').click();
    if(url.hash==='#named-district-audit'&&url.searchParams.has('district'))window.dispatchEvent(new CustomEvent('copilot:named-district',{detail:Number(url.searchParams.get('district'))}));
    location.hash=url.hash;target.scrollIntoView({block:'start'});
  }
  if(url.origin===location.origin&&/\/(nafarabad|naziabad)-map\.svg$/.test(url.pathname)){
   e.preventDefault();const pic=document.createElement('img');pic.src=url.href;pic.alt='نقشه مستند پژوهش';$('map-dialog-content').replaceChildren(pic);$('dialog-title').textContent=a.textContent;$('map-dialog').showModal();
  }
 });
});
$('export-result').addEventListener('click',()=>{
 const text=['URBAN COPILOT | خروجی مقایسهٔ ثبت‌شده','پرونده: '+(state.case==='pak'?'پاک‌نژاد':'انقلاب و دانشگاه تهران'),$('output-label').textContent,$('metric-desc').textContent+': '+$('metric-primary').textContent+' '+($('metric-unit').hidden?'':$('metric-unit').textContent),$('delta-label').textContent+': '+$('delta-value').textContent+' '+$('delta-unit').textContent,$('decision-title').textContent,$('decision-text').textContent,...(state.case==='pak'?['حداقل کاهش مطلوب: '+fmt(state.threshold,0)+' متر']:[]),'حدود استفاده: '+$('case-caution').textContent,'منبع: '+$('source-detail').textContent,'© OpenStreetMap contributors, ODbL 1.0'].join('\n');
 const blob=new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Urban-Copilot-'+state.case+'-comparison.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
});
render();

/* Access examples are exact archived route outputs; metro case is a new bounded replay on the same OSM snapshot. */
const accessData={"vanak":{"education":{"name":"پژوهشکده سرطان معتمد","id":"node:8112310517","point":[35.7573788,51.4117854],"direct":166,"network":207,"snap":5.0},"school":{"name":"مدرسه سخن","id":"node:7675663101","point":[35.7565932,51.4117043],"direct":191,"network":299,"snap":11.8},"health":{"name":"داروخانه شبانه‌روزی قانون","id":"node:26016253","point":[35.7570434,51.4104553],"direct":73,"network":101,"snap":19.2},"bus":{"name":"ایستگاه اتوبوس ثبت‌شده نزدیک میدان","id":"way:654160965","point":[35.7585355,51.40967586000001],"direct":111,"network":145,"snap":5.4}},"vanak_origin":[35.7575611,51.4099618],"origin_snap_m":13.2,"education":{"mapped":8,"low_snap_within_400":6,"nearest_m":207,"hypothetical_nearest_m":192,"hypothetical_within_400":7},"metro":{"start_node":"11530179538","end_node":"4443841290","station_relation":7645440,"direct_m":768.9,"network_m":845.8,"explicit_m":853.6,"source":"OSM 2026-12-27 archived bbox 51.382,35.693,51.407,35.717","origin":[35.7011977,51.396248],"destination":[35.7012267,51.404763],"no_snap":true,"graph_nodes":4561,"strict_nodes":1901}};
const accessState={place:'vanak',target:'education',mode:'network'};
const aNames={direct:'فاصله مستقیم هندسی',network:'مسیر شبکه پیاده',explicit:'مسیر صریح پیاده'};
function accessMap(){
 const isV=accessState.place==='vanak',obj=$(isV?'vanak-access-map':'metro-access-map');
 const svg=obj.contentDocument?.documentElement;if(!svg||svg.localName!=='svg')return;
 const pair=isV?accessState.target:'metro',key=pair+'-'+accessState.mode;
 svg.querySelectorAll('.route').forEach(n=>n.classList.toggle('active',n.id==='route-'+key));
 svg.querySelectorAll('.anchor-set').forEach(n=>n.classList.toggle('active',n.id==='anchors-'+pair));
 svg.querySelectorAll('.crossing-set').forEach(n=>n.classList.toggle('active',!isV&&n.id==='crossing-'+accessState.mode));
}
function accessChart(rows,max){
 $('access-bars').replaceChildren(...rows.map(row=>{
  const wrap=document.createElement('div');wrap.className='compare-row'+(row.active?' selected':'');
  const label=document.createElement('span');label.textContent=row.label;
  const track=document.createElement('div');track.className='track';const bar=document.createElement('i');bar.style.setProperty('--bar',(row.value/max*100).toFixed(3)+'%');track.append(bar);
  const number=document.createElement('b');number.textContent=fmt(row.value)+' متر';wrap.append(label,track,number);return wrap;
 }));
}
function renderAccess(){
 const isV=accessState.place==='vanak';
 if(isV&&accessState.mode==='explicit')accessState.mode='network';
 active('.access-tabs button','access',accessState.place);active('#access-targets button','target',accessState.target);active('.access-mode button','accessMode',accessState.mode);
 $('vanak-access-options').hidden=!isV;$('metro-access-options').hidden=isV;$('access-explicit').hidden=isV;
 $('vanak-access-map').hidden=!isV;$('metro-access-map').hidden=isV;$('access-crossing-legend').hidden=isV||accessState.mode==='direct';
 let d,vals,source;
 if(isV){
  d=accessData.vanak[accessState.target];vals={direct:d.direct,network:d.network};
  $('access-origin').textContent='مبدأ: مختصات ثبت‌شده میدان ونک';$('access-title').textContent='چه خدماتی واقعاً در دسترس مدل هستند؟';
  $('access-label').textContent=d.name+' | '+aNames[accessState.mode];$('access-map-title').textContent='مسیر O–T از میدان ونک';$('access-anchor').textContent='O: مبدأ میدان ونک · T: '+d.name;
  $('access-meaning').textContent=accessState.target==='education'?'نزدیک‌ترین مقصد آموزشی ثبت‌شده، ۲۰۷ متر مسیر شبکه دارد؛ در بازپخش آرشیوی RC2.6، ۶ از ۸ مقصد آموزشی در آستانه ۴۰۰ متر با اتصال حداکثر ۳۰ متر قرار دارند.':accessState.target==='school'?'مدرسه سخن از همین مبدأ، ۲۹۹ متر مسیر مدل دارد. بازاجرای RC2.7 نیز همین فاصله را برای مدرسه ثبت کرده است.':accessState.target==='health'?'داروخانه شبانه‌روزی قانون ۱۰۱ متر مسیر شبکه از مبدأ مطالعه فاصله دارد.': 'نزدیک‌ترین ایستگاه اتوبوس ثبت‌شده در مدل، ۱۴۵ متر مسیر شبکه دارد؛ نام ایستگاه در این داده ثبت نشده است.';
  source='بازپخش آرشیوی RC2.6؛ داده OSM میدان ونک، ۲۶ دسامبر ۲۰۲۶. مبدأ: 35.7575611, 51.4099618. مقصد '+d.name+' ('+d.id+'). '+(accessState.target==='bus'?'فاصله مستقیم با مختصات بایگانی محاسبه شده. ':'')+'فاصله مستقیم بین مختصات ثبت‌شده است؛ مسیر شبکه میان نقاط اتصال روی معبر محاسبه شده (اتصال مبدأ ۱۳٫۲ و مقصد '+fmt(d.snap)+' متر، جدا از فاصله مسیر). سنجش کیفیت و وضعیت روز نیست.';
 }else{
  d=accessData.metro;vals={direct:d.direct_m,network:d.network_m,explicit:d.explicit_m};
  $('access-origin').textContent='مبدأ B: پیاده‌رو مقابل سردر دانشگاه تهران';$('access-title').textContent='تا ورودی غربی مترو تئاتر شهر چقدر راه است؟';
  $('access-label').textContent='مترو تئاتر شهر | '+aNames[accessState.mode];$('access-map-title').textContent='مسیر B–M تا ورودی مترو';$('access-anchor').textContent='B: پیاده‌رو مقابل سردر · M: ورودی غربی مترو';
  $('access-meaning').textContent='خط مستقیم ۷۶۸٫۹ متر است؛ در گراف غربالگری مسیر ۸۴۵٫۸ متر، و با پذیرش تنها مسیرهای صریح پیاده ۸۵۳٫۶ متر. هر سه از دو گره ثابت‌اند؛ ورودی مترو، نه سکوی قطار.';
  $('metro-crossing-text').textContent=accessState.mode==='direct'?'خط مستقیم، مسیر عبور نیست. برای دیدن گره‌های عبور ثبت‌شده، یکی از دو مسیر شبکه را انتخاب کن.':accessState.mode==='network'?'۸ گره عبور ثبت‌شده و ۳ خط گذرگاه علامت‌دار در مسیر غربالگری.':'۶ گره عبور ثبت‌شده و ۴ خط گذرگاه (۳ علامت‌دار، ۱ چراغ‌دار) در مسیر صریح پیاده.';
  source='بازاجرای جدید روی برداشت آرشیوی OSM ۲۷ دسامبر ۲۰۲۶، محدوده مستطیل 51.382,35.693,51.407,35.717 (تمام خطوط کامل داخل محدوده). دو گره بومی 11530179538 و 4443841290، بدون اتصال حدسی؛ ورودی غربی در رابطه OSM 7645440 ایستگاه تئاتر شهر ثبت شده. مسیر مدل، نه پیمایش یا وضعیت فعلی دسترس‌پذیری. دادهٔ رسمی شهرداری از عرض آزاد و سطح پیاده‌رو، جدول و رمپ، گذرگاه و کف‌پوش برجسته می‌تواند ارزیابی گزینه‌های دسترس‌پذیر را دقیق‌تر کند. گره‌های نارنجی عبور ثبت‌شده در مسیرند، نه شمار تقاطع‌های فیزیکی یکتا؛ وضعیت خط بی‌آرتی، نرده‌ها و امکان عبور مجاز از خیابان باید در میدان کنترل شود. عبور غیرمجاز از خیابان به‌عنوان مسیر قابل توصیه مدل نشده است.';
 }
 $('access-metric').textContent=fmt(vals[accessState.mode]);const other=accessState.mode==='direct'?'network':'direct';$('access-other-label').textContent=other==='network'?'فاصله شبکه':'فاصله مستقیم';$('access-other').textContent=fmt(vals[other]);
 accessChart(Object.entries(vals).map(([k,value])=>({label:k==='direct'?'مستقیم':k==='network'?'شبکه':'مسیر صریح',value,active:k===accessState.mode})),Math.max(...Object.values(vals)));
 $('access-source').textContent=source;accessMap();
}
document.querySelectorAll('[data-access]').forEach(b=>b.addEventListener('click',()=>{accessState.place=b.dataset.access;accessState.mode='network';renderAccess();}));
document.querySelectorAll('[data-target]').forEach(b=>b.addEventListener('click',()=>{accessState.target=b.dataset.target;renderAccess();}));
document.querySelectorAll('[data-access-mode]').forEach(b=>b.addEventListener('click',()=>{accessState.mode=b.dataset.accessMode;renderAccess();}));
$('vanak-access-map').addEventListener('load',accessMap);$('metro-access-map').addEventListener('load',accessMap);
$('access-map-full').addEventListener('click',()=>{const obj=$(accessState.place==='vanak'?'vanak-access-map':'metro-access-map'),svg=obj.contentDocument?.documentElement;if(!svg||svg.localName!=='svg')return;$('map-dialog-content').replaceChildren(document.importNode(svg,true));$('dialog-title').textContent=$('access-map-title').textContent;$('map-dialog').showModal();});
$('access-export').addEventListener('click',()=>{const txt=['URBAN COPILOT | سنجش دسترسی','مبدأ: '+$('access-origin').textContent,$('access-label').textContent,'فاصله: '+$('access-metric').textContent+' متر',$('access-other-label').textContent+': '+$('access-other').textContent+' متر',$('access-meaning').textContent,$('access-source').textContent,'© OpenStreetMap contributors | ODbL 1.0'].join('\n');const blob=new Blob(['\ufeff'+txt],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Urban-Copilot-'+accessState.place+'-access.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);});
renderAccess();

})();

for(const a of document.querySelectorAll("[data-open-access]"))a.addEventListener("click",()=>document.querySelector(`[data-access=${a.dataset.openAccess}]`)?.click());

if(["#method-notes","#method","#tech"].includes(location.hash)){document.getElementById("case-details").open=true;document.getElementById("case-details").scrollIntoView({block:"start"});}
