/* RC3.4 archived-case decision note. No fresh model computation or storage. */
'use strict';
const cases = {
  pak: {
    title:'بلوار پاک‌نژاد | مطالعه اتصال پیاده',
    type:'پرونده ۰۲ · منطقه ۲ تهران · مقایسه مفهومی',
    id:'PAK / RC2.3',
    question:'آیا قابل‌عبور شدن قطعه‌ای که در شبکه آرشیوی محدودیت دسترسی دارد، فاصله میان گذرگاه دادمان و ایستگاه اتوبوس میدان صنعت را کمتر می‌کند؟',
    summary:'در مدل تفسیری: ۱٬۸۶۹٫۹ متر در پایه در برابر ۱٬۲۸۵٫۸ متر در هر دو فرض اتصال. افزودن فضای مکث طول مسیر را تغییر نمی‌دهد. این نتیجه اولویت بررسی اتصال است، نه تأیید طراحی.',
    context:'بازاجرای RC2.3؛ کوتاه‌ترین فاصله پیمایشی مدل و دو گره ثابت در هر سه گزینه.',
    options:[
      {id:'current',title:'وضع ثبت‌شده',value:'۱٬۸۶۹٫۹',unit:'متر',detail:'حفظ محدودیت‌های دسترسی در شبکه آرشیوی.'},
      {id:'connect',title:'اتصال پیاده فرضی',value:'۱٬۲۸۵٫۸',unit:'متر', detail:'تحت فرض قابل‌عبور شدن قطعه؛ ۵۸۴٫۱ متر اختلاف دو مقدار گرد‌شده.'},
      {id:'meet',title:'اتصال و فضای مکث',value:'۱٬۲۸۵٫۸',unit:'متر',detail:'برابر گزینه اتصال؛ کیفیت و امکان فضای مکث سنجیده نشده است.'}
    ],
    limit:'در حالت تفسیری، حدود ۳۱٫۲٪ اختلاف فاصله مدل داریم. در سیاست سخت‌گیرانه، مسیر پایه یافت نشد؛ بنابراین درصد کاهش در آن سیاست معتبر نیست. زمان، ایمنی، جذب سفر و اثر ترافیکی اندازه‌گیری نشده‌اند.',
    maplink:'index.html#pak-compare',
    mapcaption:'هندسه آرشیوی OSM؛ خط رنگی محدوده مطالعه است و نه مسیر اجرای تأییدشده. دایره‌های آبی گذرگاه ثبت‌شده و نشان نارنجی فقط نامزد بررسی نزدیک بوستان است.',
    known:['گره‌های مبدأ و مقصد در سه گزینه ثابت‌اند.','قطعه OSM 443868719 در برداشت آرشیوی محدودیت دسترسی/ساخت‌وساز دارد؛ تاریخ برچسب ۱۷ ژوئیه ۲۰۲۳.','مدل تفسیری تفاوت فاصله را کمّی می‌کند؛ دو گزینه مفهومی فاصله یکسان دارند.'],
    unknown:['وضع کنونی عبور، مجوز بهره‌برداری و مالکیت قطعه.','دسترسی املاک، مترو، خدمات و امداد؛ ایمنی و عرض آزاد عبور.','ظرفیت فضای مکث، تقاضای واقعی و اثر ترافیکی.'],
    next:'ابتدا امکان اتصال، مجوز بهره‌برداری و دسترسی ضروری را کنترل کنید؛ پس از آن مقایسه طراحی مکث و اثر ترافیکی معنی‌دار می‌شود.',
    checks:['ثبت وضعیت باز یا بسته قطعه و تاریخ مشاهده','اعتبارسنجی مجوز بهره‌برداری و دسترسی املاک، مترو و امداد','کنترل پیوستگی، عرض آزاد و عبور ایمن عابر','بررسی ظرفیت فضای مکث و اثر ترافیکی پس از بررسی اتصال'],
    source:'بازاجرای ۲۷ دسامبر ۲۰۲۶ از برداشت آرشیوی OSM در موتور RC2.3؛ داده روز و بازدید میدانی نیست.',
    links:[['پرونده پاک‌نژاد در ویترین','index.html#design'],['منشأ هندسه: قطعه OSM 443868719','https://api.openstreetmap.org/api/0.6/way/443868719/full'],['مبدأ ثابت: گره 7157454117','https://www.openstreetmap.org/node/7157454117'],['مقصد ثابت: گره 7589978136','https://www.openstreetmap.org/node/7589978136'],['مجوز داده OSM','https://www.openstreetmap.org/copyright']]
  },
  enq: {
    title:'انقلاب و دانشگاه تهران | کنترل بازنمایی شبکه',
    type:'پرونده ۰۱ · پایلوت مستقل · مقایسه دو سیاست نمایش شبکه',
    id:'ENQ / OSM 2026-12-27',
    question:'اگر همان شبکه، خطوط مستقل پیاده‌رو و گذرگاه ثبت‌شده را نیز در مدل ببیند، فاصله محاسباتی عبور میان دو گره ثابت D و E چه تغییری می‌کند؟',
    summary:'۵۷۸٫۹ متر در برابر ۱۹٫۱ متر؛ اختلاف ۵۵۹٫۸ متر ناشی از تغییر بازنمایی گراف است. این مقایسه، دو مداخله کالبدی یا کاهش واقعی سفر را نشان نمی‌دهد.',
    context:'یک برداشت OSM، دو گراف، دو گره ثابت روی مرکزخط دو نیمه انقلاب؛ نه دو لبه پیاده‌رو.',
    options:[
      {id:'centerline',title:'فقط مرکزخط معابر',value:'۵۷۸٫۹',unit:'متر',detail:'مدل پایه؛ مسیر D–E در شبکه مرکزخط.'},
      {id:'augmented',title:'مرکزخط + خطوط مستقل پیاده',value:'۱۹٫۱',unit:'متر',detail:'همان برداشت؛ فقط خطوط مستقل ثبت‌شده به شبکه افزوده می‌شوند.'}
    ],
    limit:'آزمون جداگانه A–B در پایه نامعین و در شبکه دارای خطوط مستقل ۱۷۶٫۲ متر است؛ درصد اختلاف ندارد. B ورودی دانشگاه نیست و B–U مدل نشده است. هیچ‌یک صرفه‌جویی واقعی، زمان، ایمنی یا دسترسی همگانی را نمی‌سنجد.',
    maplink:'index.html#enqelab-pilot',
    mapcaption:'نقشه واقعی پایلوت؛ دو نمایش از یک برداشت OSM. D–E در مدل دارای خطوط پیاده و مسیر پایه بر یک نقشه دیده می‌شوند؛ هیچ هندسه حدسی افزوده نشده است.',
    known:['در شعاع ۸۰۰ متر، ۳۹ عارضه دارای قطعه پیاده‌رو مستقل و ۷۵ عارضه دارای قطعه عبور ثبت شده‌اند.','۲۲۹ گره عبور ثبت شده‌اند؛ وجود گره به‌تنهایی اتصال شبکه ایجاد نمی‌کند.','اتصال از شناسه مشترک گره است؛ قطعات با هر دو رأس داخل شعاع استفاده شدند.'],
    unknown:['پیوستگی و عرض مفید، رمپ، سطح و موانع کنونی پیاده‌رو.','امکان و ایمنی عبور D–E، چراغ و زمان انتظار؛ اتصال واقعی B–U.','زمان سفر، ایمنی، جذب سفر و کاهش بار ترافیکی.'],
    next:'ابتدا A–B و A–C و گذرگاه D–E را از محل امن و مجاز با ثبت تاریخ و روش بررسی کنید. سپس تفاوت مدل و پیمایش را تحلیل کنید؛ پیشنهاد مداخله هنوز زود است.',
    checks:['ثبت استمرار، عرض، سطح، موانع A–B و اتصال B–U','کنترل A–C؛ رمپ، اختلاف سطح، گذرگاه و چراغ یا جزیره پناه','مشاهده D–E از کناره امن؛ تداوم گذرگاه، علائم و تعارض با سواره','ثبت تاریخ، روش و مقایسه شواهد میدانی با مدل'],
    source:'OpenStreetMap API 0.6؛ برداشت ۲۷ دسامبر ۲۰۲۶، شعاع ۸۰۰ متر از تقاطع انقلاب و ۱۶ آذر. تاریخ دریافت داده با تاریخ مشاهده واقعی یکسان نیست.',
    links:[['پرونده انقلاب در ویترین','index.html#enqelab-pilot'],['نقشه کامل شاهد','enqelab-pilot-map.svg'],['برگه خالی کنترل میدانی','field-audit.html'],['منبع OSM برداشت','https://api.openstreetmap.org/api/0.6/map.json?bbox=51.382,35.693,51.407,35.717'],['گره D','https://www.openstreetmap.org/node/11007256393'],['گره E','https://www.openstreetmap.org/node/11007256396'],['مجوز داده OSM','https://www.openstreetmap.org/copyright']]
  }
};
const supplementaryAudit='در برداشت مستقل ۲۸ دسامبر ۲۰۲۶ از مستطیل اطراف دانشگاه تهران (طول ۵۱٫۳۸۹ تا ۵۱٫۴۰۵، عرض ۳۵٫۶۹۶ تا ۳۵٫۷۱۰)، ۲۲۳ عارضه نقطه‌ای گذرگاه و ۸۹ خط کامل گذرگاه ثبت شدند؛ این دو تعداد قابل جمع نیستند و شمار گذرگاه فیزیکی یکتا را نشان نمی‌دهند. هیچ‌یک مقدار مستقیم wheelchair یا tactile_paving ندارند؛ این نبود اطلاعات است، نه نبود امکانات. این برداشت جدا از مقایسه شبکه در روز قبل و محدوده شعاعی آن است؛ در نتیجه D–E و مسیریابی تغییری ایجاد نمی‌کند. © مشارکت‌کنندگان OpenStreetMap، ODbL 1.0.';
const statusNames={field:'کنترل و برداشت میدانی',official:'دریافت داده یا مجوز معتبر',defer:'تعویق تصمیم؛ شاهد کافی نیست'};
const el = id => document.getElementById(id);
const set = (id,text) => {el(id).textContent=text;};
const draft = Object.fromEntries(Object.keys(cases).map(key=>[key,{option:null,checks:[],status:'field',notes:''}]));
const initial = new URLSearchParams(location.search).get('case');
let active = Object.hasOwn(cases,initial) ? initial : 'pak';
function liList(id,items){
  const nodes=items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;});
  el(id).replaceChildren(...nodes);
}
function showMap(){
  const map=el('map-view');
  if(active==='pak'){
    const mode=draft.pak.option || 'current';
    map.className='map-view mode-'+mode;
  }else{map.className='map-view';}
}
function populateMap(){
  const map=el('map-view');
  if(active==='pak'){
    map.replaceChildren(el('pak-map-template').content.cloneNode(true));
  }else{
    const img=document.createElement('img');
    img.src='enqelab-pilot-map.svg';img.alt='نقشه واقعی برداشت OSM انقلاب و دانشگاه تهران؛ دو مدل شبکه و مسیرهای A–B و D–E در نمای شعاع ۸۰۰ متر';img.width=1100;img.height=740;
    map.replaceChildren(img);
  }
  showMap();
}
function updateMemo(){
  const c=cases[active], d=draft[active], chosen=c.options.find(o=>o.id===d.option);
  const selected=d.checks.map(i=>c.checks[i]);
  const entries=[
    ['پرونده',c.title],['مقایسه ثبت‌شده',c.options.map(o=>o.title+' — '+o.value+' '+o.unit).join('\n')],
    ['گزینه برای بررسی',chosen ? chosen.title : 'هنوز انتخاب نشده'],
    ['محدودیت تعیین‌کننده',c.limit],
    ['شواهد منتخب برای گردآوری',selected.length ? selected.map(t=>'• '+t).join('\n') : 'هنوز انتخاب نشده'],
    ...(active==='enq'?[['برداشت مکمل جداگانه',supplementaryAudit]]:[]),['وضعیت پژوهش',statusNames[d.status]],['یادداشت پژوهشگر',d.notes.trim()||'—'],['منشأ',c.source]
  ];
  const nodes=entries.flatMap(([label,value])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=label;dd.textContent=value;return [dt,dd];});
  el('memo-summary').replaceChildren(...nodes);
  set('download-status','');
  showMap();
}
function render(){
  const c=cases[active],d=draft[active];
  el('case-select').value=active;
  set('case-id',c.id);el('case-id').dir='ltr';set('case-type',c.type);set('case-title',c.title);set('case-question',c.question);set('case-summary',c.summary);set('compare-context',c.context);set('comparison-limit',c.limit);
  set('map-caption',c.mapcaption);el('map-link').href=c.maplink;
  el('option-legend').textContent=active==='pak'?'گزینه مورد نظر برای بررسی بعدی':'سیاست نمایش شبکه برای بازبینی';
  el('options').replaceChildren(...c.options.map(o=>{
    const label=document.createElement('label');label.className='option';
    const input=document.createElement('input');input.type='radio';input.name='option';input.value=o.id;input.checked=d.option===o.id;input.addEventListener('change',()=>{d.option=o.id;updateMemo();});
    const info=document.createElement('span'), name=document.createElement('span'), detail=document.createElement('span');name.className='option-title';name.textContent=o.title;detail.className='option-detail';detail.textContent=o.detail;info.append(name,detail);
    const measure=document.createElement('span');measure.className='option-measure';measure.textContent=o.value;const unit=document.createElement('small');unit.textContent=o.unit;measure.append(unit);label.append(input,info,measure);return label;
  }));
  populateMap();liList('known-list',c.known);liList('unknown-list',c.unknown);set('next-action',c.next);
  el('supplementary-evidence').hidden=active!=='enq';set('supplementary-text',active==='enq'?supplementaryAudit:'');
  el('checks').replaceChildren(...c.checks.map((t,i)=>{
    const label=document.createElement('label');label.className='check-row';const input=document.createElement('input');input.type='checkbox';input.name='evidence-check';input.checked=d.checks.includes(i);input.value=String(i);input.addEventListener('change',()=>{d.checks=input.checked ? [...d.checks,i].sort((a,b)=>a-b) : d.checks.filter(x=>x!==i);updateMemo();});const span=document.createElement('span');span.textContent=t;label.append(input,span);return label;
  }));
  el('decision-state').value=d.status;el('notes').value=d.notes;
  set('data-source',c.source);
  el('source-links').replaceChildren(...c.links.map(([text,href])=>{const li=document.createElement('li'),a=document.createElement('a');a.textContent=text;a.href=href;if(href.startsWith('https:')){a.target='_blank';a.rel='noopener';}li.append(a);return li;}));
  updateMemo();
}
const embedded = document.documentElement.classList.contains('embedded');
const parentOrigin = location.origin==='null' ? '*' : location.origin;
function selectCase(value){
  if(!Object.hasOwn(cases,value))return;
  active=value;const url=new URL(location.href);url.searchParams.set('case',active);
  try{history.replaceState(null,'',url);}catch(_){/* local file mode */}
  render();
  if(embedded) parent.postMessage({type:'copilot-desk-case',value:active},parentOrigin);
}
el('case-select').addEventListener('change',event=>selectCase(event.target.value));
el('decision-state').addEventListener('change',event=>{draft[active].status=event.target.value;updateMemo();});
el('notes').addEventListener('input',event=>{draft[active].notes=event.target.value;updateMemo();});
el('decision-form').addEventListener('submit',event=>event.preventDefault());
function memoText(){
  const c=cases[active],d=draft[active],chosen=c.options.find(o=>o.id===d.option);
  const selected=d.checks.map(i=>c.checks[i]);
  return [
    'URBAN COPILOT — یادداشت پژوهشگر', 'پیش‌نویس؛ این یادداشت تأیید تصمیم اجرایی نیست.',
    'نوع خروجی: بازخوانی شواهد ثبت‌شده. محاسبه تازه انجام نشده است.',
    '',c.title,'شناسه: '+c.id,'سؤال: '+c.question,'','مقایسه ثبت‌شده: '+c.context,
    ...c.options.map(o=>'• '+o.title+': '+o.value+' '+o.unit+' — '+o.detail), '',
    'معنی: '+c.summary,'محدودیت: '+c.limit,'', 'شواهد فعلی:',...c.known.map(t=>'• '+t),'','شکاف‌های شواهد:',...c.unknown.map(t=>'• '+t),'',
    'گزینه برای بررسی: '+(chosen ? chosen.title : 'انتخاب نشده'),'وضعیت پژوهش: '+statusNames[d.status],
    'شواهد منتخب برای گردآوری (نه شواهد تأییدشده):',...(selected.length?selected.map(t=>'• '+t):['انتخاب نشده']),
    ...(active==='enq'?['','شواهد مکمل: '+supplementaryAudit, 'جدول: '+new URL('crossing-audit-2026-12-28.json',location.href).href]:[]),
    'گام بعد پیشنهادی: '+c.next, 'یادداشت پژوهشگر: '+(d.notes.trim()||'—'),'','منشأ: '+c.source,
    ...c.links.map(([label,href])=>label+': '+new URL(href,location.href).href),'','© مشارکت‌کنندگان OpenStreetMap، ODbL 1.0.'
  ].join('\n');
}
el('export-memo').addEventListener('click',()=>{
  const blob=new Blob(['\ufeff'+memoText()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='Urban-Copilot-'+active+'-Decision-Note-FA.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  set('download-status','فایل یادداشت آماده دریافت شد.');
});
el('print-memo').addEventListener('click',()=>window.print());
render();
if(embedded){
  el('memo-fold').open=false;
  el('source-fold').open=false;
  const tellHeight=()=>parent.postMessage({type:'copilot-desk-size',height:Math.ceil(document.body.getBoundingClientRect().height+2)},parentOrigin);
  const observer=new ResizeObserver(tellHeight);observer.observe(document.body);
  window.addEventListener('resize',tellHeight);window.addEventListener('load',tellHeight);
  document.fonts?.ready.then(tellHeight);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');if(!a)return;
    const url=new URL(a.getAttribute('href'),location.href);
    if(url.pathname.endsWith('/index.html')&&url.hash){
      e.preventDefault();parent.postMessage({type:'copilot-desk-jump',hash:url.hash},parentOrigin);
    }
  });
  window.addEventListener('message',e=>{
    if(e.source!==parent || (location.origin!=='null'&&e.origin!==location.origin))return;
    if(e.data?.type==='copilot-desk-select')selectCase(e.data.value);
  });
  tellHeight();
}
