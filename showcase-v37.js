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
  delta(d,'اختلاف با پایه',d===null?'قابل محاسبه نیست':d===0?'متر؛ وضع مرجع':'متر کوتاه‌تر');
  chart(Object.keys(pnames).map(k=>({label:pnames[k],value:pak[state.policy][k],active:k===state.option})),1869.9);
  if(state.option==='baseline')decision('neutral','وضع پایه، مرجع مقایسه‌ است.',value===null?'در سیاست صریح پیاده، مسیری بین همین دو گره پیدا نشد. گزینهٔ اتصال را انتخاب کن تا نتیجه را ببینی.':'یک گزینهٔ اتصال را انتخاب کن تا فاصله و نتیجهٔ هدف دلخواه تغییر کند.');
  else if(d===null)decision('neutral','در این سیاست، اتصال مسیر جدیدی را در مدل قابل محاسبه می‌کند.','فاصلهٔ انتخابی '+fmt(value)+' متر است؛ فاصلهٔ پایه در این سیاست نامعین است، بنابراین اختلاف عددی محاسبه نمی‌شود.');
  else {
   const meets=d>0&&d>=state.threshold;
   decision(meets?'normal':'review','هدف '+fmt(state.threshold,0)+' متر در این سیاست '+(meets?'تأمین می‌شود.':'تأمین نمی‌شود.'),
    fmt(d)+' متر کوتاه‌تر ('+fmt(rounded(d/base*100))+'٪ نسبت به پایه)؛ '+(state.option==='meet'?'از نظر طول مسیر با اتصال تنها برابر است؛ نشان مکث روی نقشه فقط نامزد بررسی است.':meets?'با تغییر آستانه، حساسیت نتیجه را ببین.':'این معیارِ دلخواه شماست و با تغییر آن نتیجهٔ ارزیابی عوض می‌شود.'));
  }
  $('map-title').textContent='بازپخش مسیر S–T · هندسهٔ واقعی شبکه';$('anchor-legend').textContent='S: گذرگاه دادمان · T: ایستگاه اتوبوس میدان صنعت';$('legend-aux').innerHTML='<i class="legend-dashed"></i> قطعهٔ مورد مطالعه';
  $('case-caution').textContent='مسیرهای مدل، بازاجرای دادهٔ آرشیوی OSM هستند؛ اثر مداخله در میدان اندازه‌گیری نشده. حداقل کاهش، ترجیح شماست نه استاندارد.';
  $('case-evidence').href='research.html#design';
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
  $('map-title').textContent='بازپخش مسیر '+(state.pair==='de'?'D–E':'A–B')+' · انقلاب و ۱۶ آذر';$('anchor-legend').textContent=state.pair==='de'?'D و E: گره‌های ثابت مرکزخط دو نیمه انقلاب':'A: لبه پیاده‌رو · B: مقابل سردر دانشگاه';$('legend-aux').innerHTML='<i class="legend-line" style="border-color:#59a38e"></i> خطوط عبور و پیاده‌رو ثبت‌شده';
  $('case-caution').textContent='دو بازنمایی از یک برداشت ۲۷ دسامبر ۲۰۲۶ مقایسه می‌شوند؛ اختلاف، کیفیت مدل را نشان می‌دهد نه کاهش واقعی سفر یا ایمنی میدانی.';
  $('case-evidence').href='research.html#enqelab-pilot';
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
$('atlas-fold').addEventListener('toggle',()=>{if($('atlas-fold').open&&!$('atlas-frame').src)$('atlas-frame').src=$('atlas-frame').dataset.src;});
$('export-result').addEventListener('click',()=>{
 const text=['URBAN COPILOT | خروجی مقایسهٔ ثبت‌شده','پرونده: '+(state.case==='pak'?'پاک‌نژاد':'انقلاب و دانشگاه تهران'),$('output-label').textContent,$('metric-desc').textContent+': '+$('metric-primary').textContent+' '+($('metric-unit').hidden?'':$('metric-unit').textContent),$('delta-label').textContent+': '+$('delta-value').textContent+' '+$('delta-unit').textContent,$('decision-title').textContent,$('decision-text').textContent,...(state.case==='pak'?['حداقل کاهش مطلوب: '+fmt(state.threshold,0)+' متر']:[]),'حدود استفاده: '+$('case-caution').textContent,'منبع: '+$('source-detail').textContent,'© OpenStreetMap contributors, ODbL 1.0'].join('\n');
 const blob=new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Urban-Copilot-'+state.case+'-comparison.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
});
render();
})();
