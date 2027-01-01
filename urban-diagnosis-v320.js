(()=>{
"use strict";
const $=id=>document.getElementById(id);if(!$("urban-diagnosis"))return;
const RAW=window.COPILOT_REACH_DATA||{}, DIAG=window.COPILOT_URBAN_DIAGNOSIS||{}, ENQ=window.COPILOT_ENQ_CHECK||{}, PROTOCOL=window.COPILOT_FIELD_PROTOCOL||{};
const fm=(x,d=1)=>x==null?"نامعین":new Intl.NumberFormat("fa-IR",{maximumFractionDigits:d}).format(x);
const nn=x=>typeof x==="number"&&Number.isFinite(x)?x:null;
const el=(tag,cls,t)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(t!==undefined)a.textContent=t;return a};
const set=(id,t)=>{$(id).textContent=t};
const ns="http://www.w3.org/2000/svg";
const sv=(tag,a,p)=>{const n=document.createElementNS(ns,tag);Object.entries(a).forEach(([k,v])=>n.setAttribute(k,String(v)));p.append(n);return n};
const PROBLEMS={
vanak:{title:"نزدیکی هندسی، معادل دسترسی نیست.",problem:"مدارس ممکن است در فاصلهٔ مستقیم کوتاه باشند اما مسیر ثبت‌شدهٔ پیاده آن‌ها را دورتر نشان دهد. باید شبکه را بررسی کنیم، نه اینکه صرفاً تعداد خدمات را بشماریم.",
 map:"ونک | مسیرهای مدل‌شدهٔ مدارس",people:[
 ["دانش‌آموز و همراهان","طول مسیر مدل‌شده برای مبدأ ثابت قابل بررسی است؛ محل سکونت، ظرفیت و پذیرش مدارس و تقاضای واقعی اندازه‌گیری نشده.","model"],
 ["افراد دارای معلولیت و کودکان","پیوستگی پیاده‌رو، کیفیت سطح و رمپ‌ها باید مشاهده شوند؛ لایه‌های مناسب‌سازی شهرداری تصمیم را بهتر می‌کنند. مدل طول مسیر، مناسب‌سازی را تأیید نمی‌کند.","unknown"],
 ["مدیران محله و خدمات","اول اصلاح مسیر/اتصال و بررسی مکان خدمت را از یکدیگر تفکیک کنند؛ توزیع واقعی جمعیت و کمبود خدمت نامعلوم است.","field"]
 ],actions:[
 ["بررسی اتصال مشترک چند مسیر","بخش‌های مشترک مسیر را روی نقشه مشخص کن و ابتدا پیوستگی، گذرگاه و موانع آن‌ها را بررسی کن.","field"],
 ["بررسی دسترسی ورودی مدارس","نقطه یا مرکز عارضه OSM را با ورودی واقعی تطبیق بده؛ سپس فاصله را دوباره محاسبه کن.","field"],
 ["بررسی مکان‌گزینی خدمت، پس از کنترل شبکه","اگر شکاف دسترسی با اصلاح شبکه برطرف نشد، ارزیابی گزینه مکان خدمت با ظرفیت، تقاضا و زمین لازم است.","unknown"]
 ],audit:[["مسیر مشترک کنار میدان","کنترل پیوستگی پیاده‌رو و اتصال‌ها در جهت‌های پیمایش."],["مقصدهای مدرسه","تطبیق تگ OSM و ورودی واقعی؛ عدم تطبیق را ثبت کن."],["مسیر طولانی یا نامعین","علت در میدان بررسی شود؛ از اختلاف مدل نتیجهٔ ناامنی نگیر."]]},
pak:{title:"آیا اتصال پیاده، مسیر را مناسب‌تر می‌کند؟",problem:"در کریدور دادمان تا سمت میدان صنعت، فرض بازگشایی پیادهٔ یک قطعهٔ دارای محدودیت می‌تواند طول مسیر مدل‌شده بین دو نقطهٔ ثابت را تغییر دهد. پرسش شهرسازانه، اثر و امکان همین مداخله است.",
 map:"پاک‌نژاد | مبدأ و مقصد ثابت، سه گزینه",people:[
 ["عابران و استفاده‌کنندگان اتوبوس","برای دو گره ثابت، کاهش طول مدل‌شده قابل مقایسه است؛ تعداد مسافران و صرفه‌جویی واقعی زمان اندازه‌گیری نشده.","model"],
 ["ساکنان و کسب‌وکارهای مجاور","دسترسی سواره، بارگیری، مالکیت و اثر ترافیک نیازمند بررسی جداگانه است.","unknown"],
 ["افراد دارای معلولیت و نیروهای امداد","عرض آزاد، شیب، پیوستگی و دسترسی امدادی باید در میدان کنترل شوند؛ دادهٔ رسمی شهرداری در کنار مشاهده، ارزیابی گزینه‌ها را دقیق‌تر می‌کند. عبور از گراف به معنای دسترس‌پذیری نیست.","unknown"]
 ],actions:[
 ["وضع ثبت‌شده را به‌عنوان پایه نگه دار","مسیر و محدودیت موجود را با بازدید مستقیم و داده رسمی کنترل کن.","field"],
 ["اتصال پیاده را به‌عنوان گزینه بررسی کن","فقط در صورت امکان حقوقی و تأیید دسترسی، ایمنی، اثر سواره و هزینه؛ مدل به تنهایی مجوز نیست.","model"],
 ["اتصال همراه فضای مکث را جدا مقایسه کن","مسیر شبکه با اتصال ساده برابر است. ابعاد، نیاز کاربران، تعارض با عبور و هزینه تعیین می‌کند مکث ارزش دارد یا نه.","unknown"]
 ],audit:[["قطعهٔ OSM ۴۴۳۸۶۸۷۱۹","وضعیت واقعی محدودیت عبور، محل اتصال‌ها و عرض آزاد."],["گذرگاه و ایستگاه","ورودی‌های مبدأ/مقصد و امکان عبور واقعی."],["اثر بر املاک و امداد","فرم دسترسی سواره، بارگیری، مالکیت و مجوز؛ هنوز نامعلوم."]]},
enq:{title:"پیش از طراحی، شبکهٔ عابر را درست بازنمایی کن.",problem:"اگر فقط مرکزخط معابر وارد مدل شود، گذرگاه‌ها و پیاده‌روهای مستقل ممکن است در شبکه نادیده بمانند. اختلاف خروجی در این پرونده از تغییر نحوهٔ بازنمایی یک برداشت ناشی است.",
 map:"انقلاب و ۱۶ آذر | دو بازنمایی یک شبکه",people:[
 ["عابران محور انقلاب","فاصلهٔ مدل میان دو گره ثابت به نمایش خطوط عابر حساس است؛ وضعیت واقعی گذرگاه و مسیر ایمن هنوز تأیید نشده.","model"],
 ["دانشجویان و کاربران مترو","در مسیر دانشگاه تا ورودی مترو، خطوط ثبت‌شده و گذرگاه‌ها به کنترل میدانی نیاز دارند؛ راه ورود واقعی را باید مشاهده کرد.","field"],
 ["افراد دارای معلولیت","وجود گذرگاه ثبت‌شده، تأیید رمپ، کف‌پوش برجسته، سطح مناسب یا امکان عبور افراد دارای معلولیت نیست. لایهٔ رسمی گذرگاه و مناسب‌سازی شهرداری می‌تواند تصمیم را بهبود دهد.","unknown"]
 ],actions:[
 ["اصلاح بازنمایی شبکه پیش از پیشنهاد مداخله","خطوط مستقل پیاده و گذرگاه‌های ثبت‌شده را وارد شبکه کن؛ اتصال‌ها با گره‌های واقعی بازبینی شوند.","model"],
 ["ممیزی گذرگاه‌های محور","نرده BRT، چراغ و محل عبور مجاز، پیوستگی پیاده‌رو و رمپ را روی مسیر ثابت بررسی کن.","field"],
 ["بازمحاسبه پس از ثبت شواهد","پس از تأیید هندسه و مجاز بودن عبور، اگر گسست واقعی باقی ماند آنگاه گزینه اصلاح اتصال بررسی شود.","unknown"]
 ],audit:[["D–E: مسیر عرضی انقلاب","تطبیق گره‌های بومی با عبور واقعی و نرده/چراغ."],["A–B: امتداد پیاده‌رو","کنترل پیوستگی و مانع؛ B مقابل سردر است نه ورودی."],["مسیر دانشگاه تا مترو","ورودی واقعی، امکان گذر مجاز، رمپ و زمان پیمایش ایمن."]]}
};
const CASE_SOURCE={
vanak:"برداشت تازه OSM ۲۹ دسامبر ۲۰۲۶ از محدوده نامزد ۸۰۰ متر و شبکه ۱۳۰۰ متر. RC2.7 با گره‌های بومی، آستانه اتصال حداکثر ۳۰ متر؛ طول شبکه بین نقاط اتصال و بدون فاصله اسنپ. رکورد school تگ OSM است، نه فهرست رسمی یا الزاماً مؤسسه یکتا. این پرونده هدفمند فقط پنج رکوردِ دارای نام را نمایش می‌دهد؛ دو رکورد فاقد نام در دادهٔ آرشیوی حفظ شده‌اند. فاصله مستقیم بین نقاط ثبت‌شده؛ مسیر مدل پیمایش واقعی نیست.",
pak:"بازپخش ثابت RC2.6 و بازاجرای RC2.7/2.8: قطعه 443868719 و دو گره 7157454117 و 7589978136؛ SHA256 4f2a09c42f209a1cc6a7875e3bbbba8c84ec3bd4b5cb74d54e1dcef4f6c078a9. فاصلهٔ مرجع و پیشنهاد از گراف، نه اثر واقعی اجرا.",
enq:"پایلوت مستقل انقلاب، یک برداشت OSM ۲۷ دسامبر ۲۰۲۶، تقاطع انقلاب و ۱۶ آذر، همان گره‌های بومی و دو بازنمایی مرکزخط/شبکه تکمیلی. SHA256 5b884090fe50af91bb6dfd662c2d1ad405295e32196418f796b1d2d4ea508d86. اختلاف، حساسیت مدل به بازنمایی است؛ ایمنی یا کاهش واقعی حرکت اندازه‌گیری نشده است."
};
const state={case:"vanak",field:{},round:"A",focusId:null,focusZoom:false,last:null};
const school=()=>Array.isArray(RAW.records)?RAW.records.filter(r=>r.category==="school"&&r.name_is_recorded===true):[];
function stats(a){$("ud-indicators").replaceChildren(...a.map(([name,value])=>{const d=el("div","ud-stat");d.append(el("small","",name),el("strong","",value));return d}))}
function insight(main,rest){$("ud-insight").replaceChildren(el("strong","",main),document.createTextNode(rest))}
function texts(target,items,cls){$(target).replaceChildren(...items.map(([t,p,k])=>{const d=el("div",cls);d.append(el("b","",t),el("p","",p));if(k){let tag=el("span","ud-tag",k==="model"?"شاهد مدل":k==="unknown"?"داده نامعلوم":"نیاز به بازدید");tag.dataset.kind=k;d.append(tag)}return d}))}
function legend(list){$("ud-map-legend").replaceChildren(...list.map(([c,t])=>{const s=el("span","",t);s.style.setProperty("--mark",c);return s}))}
function pcoord(p){if(Array.isArray(p)&&p.length>=2){const a=Number(p[0]),b=Number(p[1]);return Number.isFinite(a)&&Number.isFinite(b)?(Math.abs(a)>45?[a,b]:[b,a]):null}if(p&&typeof p==="object"){const lo=Number(p.lon??p.lng??p.longitude),la=Number(p.lat??p.latitude);return Number.isFinite(lo)&&Number.isFinite(la)?[lo,la]:null}return null}
function osmPath(item){let p=item?.route_points||item?.geometry?.coordinates||item?.coordinates||item?.points||item?.xy||[];return Array.isArray(p)?p.map(pcoord).filter(Boolean):[]}
function sharedGroups(){
 const groups=DIAG.shared_groups||DIAG.shared_segments||DIAG.shared_clusters||[];
 const ids=new Set(school().map(r=>r.id)),modelTotal=school().filter(r=>r.status==="modeled").length;return Array.isArray(groups)?groups.map(g=>Object.assign({},g,{route_ids:(g.route_ids||[]).filter(id=>ids.has(id)),route_count:(g.route_ids||[]).filter(id=>ids.has(id)).length,total_modeled_route_count:modelTotal})).filter(g=>g.route_count>=2):[];
}
function groupPaths(g){
 if(Array.isArray(g.segments))return g.segments.map(osmPath).filter(x=>x.length>1);
 if(Array.isArray(g.edges))return g.edges.map(osmPath).filter(x=>x.length>1);
 if(Array.isArray(g.coordinates)&&Array.isArray(g.coordinates[0]?.[0]))return g.coordinates.map(a=>a.map(pcoord).filter(Boolean)).filter(a=>a.length>1);const p=osmPath(g);return p.length>1?[p]:[];
}
function groupCount(g){return g.school_route_count??g.route_count??g.count??g.n_routes??g.shared_count??null}
function groupTitle(g,i){const d=DIAG.diagnoses?.find(x=>x.geometry_ids?.includes(g.id));return d?.title||g.title||g.label||g.name||g.road_names?.join("، ")||("بخش مشترک "+fm(i+1,0))}
function mapVanak(rows,selected,policy){
 const svg=$("ud-vanak-map");svg.replaceChildren();svg.setAttribute("viewBox","0 0 760 460");
 const origin=pcoord(RAW.origin?.coordinates||RAW.origin?.point||RAW.origin);
 const points=rows.map(({r,status})=>({r,status,p:pcoord(r.coordinates)})).filter(x=>x.p);
 const visible=selected==="all"?points:points.filter(x=>x.r.id===selected);
 const routes=visible.map(o=>({status:o.status,r:o.r,pts:osmPath(o.r)})).filter(x=>x.pts.length>1);
 const groups=policy==="screening"&&$("ud-shared").checked?sharedGroups().filter(g=>groupCount(g)==null||groupCount(g)>=2):[];
 const gPaths=groups.flatMap((g,i)=>groupPaths(g).map(pts=>({g,i,pts})));
 const all=(origin?[origin]:[]).concat(points.map(x=>x.p),routes.flatMap(x=>x.pts),gPaths.flatMap(x=>x.pts));
 if(!all.length){const t=sv("text",{x:380,y:230,"text-anchor":"middle",fill:"#647184","font-size":15},svg);t.textContent="داده مکانی موجود نیست.";return}
 let lx=Math.min(...all.map(x=>x[0])),hx=Math.max(...all.map(x=>x[0])),ly=Math.min(...all.map(x=>x[1])),hy=Math.max(...all.map(x=>x[1])),mid=(ly+hy)/2,c=Math.cos(mid*Math.PI/180);
 const k=Math.min(680/Math.max((hx-lx)*c,.00004),365/Math.max(hy-ly,.00004)),x0=(lx+hx)/2,y0=(ly+hy)/2;
 const pr=p=>[380+(p[0]-x0)*c*k,230-(p[1]-y0)*k],line=pts=>pts.map(p=>pr(p).join(",")).join(" ");
 for(const road of (RAW.map?.roads||[])){const pts=osmPath(road);if(pts.length>1)sv("polyline",{points:line(pts),fill:"none",stroke:"#b3bfce","stroke-width":1,"stroke-opacity":.46,"stroke-linejoin":"round"},svg)}
 for(const route of routes){let color=route.status==="inside"?"#3760d5":route.status==="outside"?"#cb7053":"#aaaeb9";sv("polyline",{points:line(route.pts),fill:"none",stroke:color,"stroke-width":selected==="all"?2.9:4.7,"stroke-opacity":.79,"stroke-linejoin":"round","stroke-linecap":"round"},svg)}
 for(const x of gPaths){const p=sv("polyline",{points:line(x.pts),fill:"none",stroke:x.g.id===state.focusId?"#9c2050":"#b83c61","stroke-width":x.g.id===state.focusId?8:4.7,"stroke-opacity":x.g.id===state.focusId?.96:.65,"stroke-linecap":"round"},svg);p.setAttribute("cursor","pointer");p.onclick=()=>{state.focusId=x.g.id;$("ud-hotspot-select").value=x.g.id;renderVanak()};const tip=sv("title",{},p);tip.textContent=groupTitle(x.g,x.i)+(groupCount(x.g)!=null?" | "+fm(groupCount(x.g),0)+" مسیر ثبت‌شده":"");}
 points.forEach(x=>{
  const [cx,cy]=pr(x.p),color=x.status==="inside"?"#2354cf":x.status==="outside"?"#cf704d":"#929eae";
  const ci=sv("circle",{cx,cy,r:selected===x.r.id?8:5.7,fill:x.status==="unknown"?"#fff":color,stroke:color,"stroke-width":selected===x.r.id?3:2,cursor:"pointer","opacity":selected==="all"||selected===x.r.id?1:.6},svg);
  ci.onclick=()=>{$("ud-destination").value=x.r.id;renderVanak()};const t=sv("title",{},ci);t.textContent=(x.r.name||x.r.id)+" | "+fm(x.r.network_m)+" متر";
  if(selected===x.r.id){const t=sv("text",{x:cx,y:cy-13,"text-anchor":"middle","font-size":12,"font-weight":700,fill:"#16243b","paint-order":"stroke",stroke:"white","stroke-width":3},svg);t.textContent=x.r.name||"مدرسه ثبت‌شده"}
 });
 if(origin){const [x,y]=pr(origin);sv("circle",{cx:x,cy:y,r:8,fill:"#102341",stroke:"white","stroke-width":2.5},svg);const t=sv("text",{x:x+12,y:y-10,fill:"#102341","font-size":12,"font-weight":700,"paint-order":"stroke",stroke:"white","stroke-width":2},svg);t.textContent="میدان ونک";}
 let scale=100,px=scale/111195*k;if(px<23){scale=200;px=scale/111195*k}if(px<150&&px>10){sv("path",{d:"M 25 434 h "+px,stroke:"#273b5b","stroke-width":2},svg);const t=sv("text",{x:25,y:425,fill:"#273b5b","font-size":10},svg);t.textContent=fm(scale,0)+" متر تقریبی";}
 if(state.focusZoom&&state.focusId&&groups.some(g=>g.id===state.focusId)){const h=gPaths.filter(x=>x.g.id===state.focusId).flatMap(x=>x.pts).map(pr);if(h.length){const xx=h.map(x=>x[0]),yy=h.map(x=>x[1]),a=Math.min(...xx),b=Math.max(...xx),c=Math.min(...yy),d=Math.max(...yy),w=Math.max(b-a+90,220),v=Math.max(d-c+90,140);svg.setAttribute("viewBox",[(a+b-w)/2,(c+d-v)/2,w,v].join(" "));}}
}
function showHotspot(g){
 const h=$("ud-hotspot"),d=DIAG.diagnoses?.find(x=>x.geometry_ids?.includes(g.id));
 h.hidden=false;h.replaceChildren(el("b","",groupTitle(g,0)),el("p","",fm(g.route_count,0)+" از "+fm(g.total_modeled_route_count,0)+" مسیر مدل‌شدهٔ مدارس، بخش مشترک "+fm(g.length_m)+" متری داشته‌اند."),el("small","",d?.audit_actions?.[0]||"این بخش نامزد کنترل میدانی است؛ گلوگاه اثبات‌شده یا مسیر پرتردد نیست."));
}
function renderVanak(){
 const threshold=+$("ud-distance").value,policy=$("ud-network").value,selected=$("ud-destination").value;
 set("ud-distance-out",fm(threshold,0)+" متر");
 const records=school().map(r=>{const x=policy==="explicit"?Object.assign({},r,r.explicit||{network_m:null,snap_m:null,status:"unknown",route_points:[]}):r;const net=nn(x.network_exact_m)??nn(x.network_m),d=nn(x.direct_exact_m)??nn(x.direct_m);return {r:x,status:x.status!=="modeled"||net==null?"unknown":net<=threshold?"inside":"outside",direct:d!=null&&d<=threshold}});
 const direct=records.filter(x=>x.direct).length,inside=records.filter(x=>x.status==="inside").length,unknown=records.filter(x=>x.status==="unknown").length,outside=records.filter(x=>x.status==="outside").length;
 const gaps=records.filter(x=>x.direct&&x.status==="outside"),unknownIn=records.filter(x=>x.direct&&x.status==="unknown");
 insight(policy==="explicit"?fm(unknown,0)+" مسیر در مدل نامعین":gaps.length?fm(gaps.length,0)+" مقصد نزدیک، ولی مسیر طولانی‌تر":fm(inside,0)+" مقصد در حد انتخابی مدل","از "+fm(records.length,0)+" رکورد: "+fm(direct,0)+" مورد در فاصلهٔ مستقیم و "+fm(inside,0)+" مورد در مسیر شبکه تا "+fm(threshold,0)+" متر قرار دارند.");
 let meaning;
 if(policy==="explicit")meaning="با سیاست فقط مسیر صریح پیاده، رکوردهای نام‌دار فاقد مسیر گزارش‌پذیر را نامعلوم می‌بینیم. این شکاف داده است، نه سندِ نبود دسترسی فیزیکی.";
 else if(gaps.length)meaning=fm(gaps.length,0)+" رکورد با وجود نزدیکی هندسی، طول مسیر مدل‌شده بیش از هدف دارند: "+gaps.map(x=>x.r.name||x.r.id).join("، ")+". شبکه و ورودی این مقصدها سزاوار بررسی‌اند؛ علت واقعی هنوز معلوم نیست.";
 else if(unknownIn.length)meaning="برخی مقصدهای نزدیک، شواهد شبکه کافی ندارند. قبل از نتیجه‌گیری، ورودی و اتصال آن‌ها باید بررسی شود.";
 else meaning="در همین آستانه، تفاوت مستقیم و شبکه برای رکوردهای مشخص کم شده است؛ هنوز دادهٔ ظرفیت، تقاضا و ایمنی برای تصمیم محله کافی نیست.";
 set("ud-meaning",meaning);const selDiag=DIAG.routes?.find(x=>x.id===selected);if(selDiag&&policy==="screening"&&selDiag.detour_ratio_same_snaps!=null){$("ud-meaning").append(el("p","ud-micro","برای "+selDiag.name+"، مسیر مدل از خط مستقیم بین همان نقاط اتصال "+fm(selDiag.detour_ratio_same_snaps,2)+" برابر است؛ "+fm(selDiag.detour_extra_same_snaps_m)+" متر اختلاف. علت واقعی هنوز احراز نشده."))}
 stats([["داخل حد شبکه",fm(inside,0)+" رکورد"],["مسیر بیش از حد",fm(outside,0)+" رکورد"],["داده ناکافی",fm(unknown,0)+" رکورد"]]);
 legend([["#2354cf","داخل حد مدل"],["#cf704d","مسیر بیش از حد"],["#9ba6b7","نامعلوم"],["#b83c61","بخش مشترک مسیرهای مدل (نه گلوگاه)"]]);
 let note="مسیرها از گره‌های بومی OSM؛ طول اتصال مبدأ/مقصد در مسافت شبکه جمع نشده. انتخاب یک مقصد، فقط مسیر ثبت‌شدهٔ همان مقصد را برجسته می‌کند.";
 if(policy==="screening"&&$("ud-shared").checked&&sharedGroups().length)note+=" خطوط ارغوانی بخش‌های مشترک مسیر مدل‌اند؛ ازدحام، خطر یا علت دورزدن را ثابت نمی‌کنند.";
 set("ud-map-note",note);mapVanak(records,selected,policy);const groups=sharedGroups();const showing=policy==="screening"&&$("ud-shared").checked&&groups.length; $("ud-hotspot-controls").hidden=!showing;if(showing){if(!state.focusId||!groups.some(g=>g.id===state.focusId))state.focusId=groups[0].id;$("ud-hotspot-select").value=state.focusId;showHotspot(groups.find(g=>g.id===state.focusId)||groups[0]);}else {$("ud-hotspot").hidden=true;state.focusZoom=false}
 state.last={case:"vanak",threshold_m:threshold,policy,selected_id:selected,counts:{direct,inside,outside,unknown,total:records.length},gap_records:gaps.map(x=>({id:x.r.id,name:x.r.name,direct_m:x.r.direct_m,network_m:x.r.network_m})),shared:sharedGroups().map((g,i)=>({title:groupTitle(g,i),route_count:groupCount(g),id:g.id||null,length_m:g.length_m||g.total_length_m||null})),meaning,source:CASE_SOURCE.vanak};renderEvidence();
}
const pak={screening:{baseline:1869.9,connect:1285.8,meet:1285.8},explicit:{baseline:null,connect:1285.8,meet:1285.8}};
function updateObject(obj,route,extra){const s=obj.contentDocument?.documentElement;if(!s||s.localName!=="svg")return;s.querySelectorAll(".route").forEach(n=>n.classList.toggle("active",n.id===route));if(extra)extra(s)}
function renderPak(){
 $("ud-hotspot").hidden=true;$("ud-hotspot-controls").hidden=true;
 const op=$("ud-intervention").value,policy=$("ud-pak-policy").value,vals=pak[policy],v=vals[op],base=vals.baseline,delta=base==null||v==null?null:Math.round((base-v)*10)/10;
 let meaning;if(op==="baseline"){insight(v==null?"مسیر پایه نامعین":fm(v)+" متر","طول مدل‌شدهٔ وضع ثبت‌شده، مرجع مقایسه");meaning="برای دیدن تفاوت، یکی از گزینه‌های فرضی را انتخاب کن. این وضعیت، نقطه شروع ارزیابی است."}
 else if(delta==null){insight(v==null?"نامعین":fm(v)+" متر","مسیر گزینه در شبکهٔ انتخابی؛ فاصله پایه نامعلوم است.");meaning="می‌توان گفت گزینه در این مدل مسیری دارد؛ نمی‌توانیم کاهش عددی نسبت به پایه را محاسبه کنیم."}
 else {insight(fm(delta)+" متر کوتاه‌تر","فاصلهٔ مدل از "+fm(base)+" به "+fm(v)+" متر تغییر می‌کند.");meaning="در همین دو گره و فرض عبور، مدل اتصال کوتاه‌تری پیدا می‌کند. این کاهش به معنی زمان واقعی، افزایش ایمنی یا بهبود برای همه ساکنان نیست."}
 if(op==="meet")meaning+=" گزینه مکث از نظر طول شبکه با اتصال تنها برابر است؛ کیفیت، ظرفیت و هزینه مکث هنوز سنجیده نشده.";
 set("ud-meaning",meaning);
 stats([["وضع ثبت‌شده",base==null?"نامعین":fm(base)+" متر"],["گزینهٔ انتخابی",v==null?"نامعین":fm(v)+" متر"],["اختلاف مدل",delta==null?"نامعین":fm(delta)+" متر"]]);
 legend([["#2f55d0","مسیر مدل انتخابی"],["#9da8ba","معابر زمینه"],["#db765e","قطعه مورد بررسی / فرض"]]);
 set("ud-map-note","S: گذرگاه دادمان · T: ایستگاه اتوبوس میدان صنعت. دو گره ثابت؛ مسیرها، بازپخش هندسهٔ آرشیوی‌اند.");
 updateObject($("ud-pak-map"),"route-"+policy+"-"+op,s=>{s.setAttribute("data-memo",String(op==="meet"));s.querySelectorAll(".anchor-set").forEach(n=>n.classList.toggle("active",n.id==="anchors-pak"))});
 state.last={case:"pak",option:op,policy,base_m:base,option_m:v,modeled_difference_m:delta,meaning,source:CASE_SOURCE.pak};renderEvidence();
}
function renderEnq(){
 $("ud-hotspot").hidden=true;$("ud-hotspot-controls").hidden=true;
 const net=$("ud-enq-network").value,v=net==="augmented"?19.1:578.9,delta=net==="augmented"?559.8:0;
 insight(fm(v)+" متر","فاصلهٔ مدل D–E در بازنمایی انتخابی.");
 const meaning=net==="augmented"?"وقتی خط مستقل عبور عابر به مدل اضافه می‌شود، از روی همان داده، مسیری به طول ۱۹٫۱ متر پیدا می‌شود؛ اختلاف ۵۵۹٫۸ متر با مرکزخط نشانهٔ حساسیت مدل است، نه دستاورد اجرای یک پروژه.":"فقط با مرکزخط، مدل مسیر طولانی‌تری پیدا می‌کند. قبل از پیشنهاد مسیر جدید، باید بازنمایی مسیر ثبت‌شده را کامل‌تر کنیم.";
 set("ud-meaning",meaning);
 stats([["فقط مرکزخط","۵۷۸٫۹ متر"],["شبکه تکمیلی","۱۹٫۱ متر"],["اختلاف دو مدل","۵۵۹٫۸ متر"]]);
 legend([["#2451d4","مسیر مدل انتخابی"],["#b2b4c6","معابر زمینه"],["#8c8bd6","خطوط مستقل عابر ثبت‌شده"]]);
 set("ud-map-note","D و E گره‌های مرکزخط ثابت‌اند؛ سفر کامل پیاده‌رو تا پیاده‌رو نیست. یک خط عبور OSM با چهار گره crossing ثبت شده (نه چهار گذرگاه). جدول، کف‌پوش برجسته، ویلچر و چراغ در تگ‌های این خط و چهار گره نامعین‌اند؛ نبود تگ، اثبات نبود امکان نیست؛ دادهٔ شهرداری از جدول، رمپ، پیاده‌رو و گذرگاه و برداشت میدانی لازم‌اند.");if(net==="augmented"&&ENQ.route){$("ud-hotspot").hidden=false;$("ud-hotspot").replaceChildren(el("b","","شاهد مکانی: یک گذرگاه، چهار گره ثبت‌شده"),el("p","","خط عبور OSM "+ENQ.route.id+" در مدل ۱۹٫۱ متر است. محل واقعی خط‌کشی و ارتباط با پیاده‌رو باید کنترل شود."),el("small","","هیچکدام از چهار فیلد جدول، کف‌پوش برجسته، ویلچر و چراغ در این رکوردها ثبت نشده‌اند؛ وضعیت واقعی آنها نامعلوم است."))}
 updateObject($("ud-enq-map"),"route-de-"+net,s=>{s.querySelectorAll(".anchor-set").forEach(n=>n.classList.toggle("active",n.id==="anchors-de"));const w=s.querySelector("#walk-context");if(w)w.style.display=net==="augmented"?"inline":"none"});
 state.last={case:"enq",network:net,centerline_m:578.9,augmented_m:19.1,selected_m:v,modeled_representation_difference_m:delta,meaning,source:CASE_SOURCE.enq};renderEvidence();
}
function renderEvidence(){
 const q=state.last, box=$("ud-evidence-summary"); if(!q||!box)return;
 let measured,unknown,next;
 if(q.case==="vanak"){
  const n=q.counts;
  measured=fm(n.inside,0)+" از "+fm(n.total,0)+" مقصد در مسیر شبکه تا "+fm(q.threshold_m,0)+" متر؛ "+fm(n.unknown,0)+" مسیر نامعین.";
  unknown="ورودی واقعی، ظرفیت مدرسه، محل سکونت دانش‌آموز و ایمنی گذر.";
  next="ورودی‌های مدارس و پیوستگی بخش‌های مشترک مسیر را در میدان کنترل کن.";
 }else if(q.case==="pak"){
  measured=q.option_m==null?"طول گزینه در این فرض نامعین است.":fm(q.option_m)+" متر طول مدل"+(q.modeled_difference_m==null?"؛ پایه نامعین.":"؛ اختلاف با پایه "+fm(q.modeled_difference_m)+" متر.");
  unknown="مجوز عبور، ایمنی، دسترسی املاک، بارگیری و هزینهٔ مداخله.";
  next="قطعهٔ اتصال، عرض آزاد و امکان مجاز عبور را بازدید کن.";
 }else{
  measured=fm(q.selected_m)+" متر بین دو گره ثابت در مدل؛ تفاوت دو بازنمایی ۵۵۹٫۸ متر.";
  unknown="موقعیت واقعی گذرگاه، نرده، چراغ و مناسب‌سازی مسیر.";
  next="ابتدا بازنمایی شبکه و محل عبور را با برداشت میدانی تطبیق بده.";
 }
 box.replaceChildren(...[["اندازه‌گیری مدل",measured],["هنوز نامعلوم",unknown],["قدم بعدی",next]].map(([h,t])=>{const a=el("article","evidence-item");a.append(el("b","",h),el("p","",t));return a}));
}
function render(){
 const c=state.case,p=PROBLEMS[c];document.querySelectorAll("[data-ud-case]").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.udCase===c)));
 ["vanak","pak","enq"].forEach(k=>{
  const active=k===c,controls=$("ud-controls-"+k),map=$("ud-"+k+"-map");
  controls.toggleAttribute("hidden",!active);
  map.toggleAttribute("hidden",!active);
  map.setAttribute("aria-hidden",String(!active));
 });
 $("ud-map-container").dataset.activeCase=c;
 set("ud-problem-title",p.title);set("ud-problem",p.problem);set("ud-map-title",p.map);set("ud-source",CASE_SOURCE[c]);
 let actions=p.actions,audit=p.audit;
 if(c==="vanak"&&Array.isArray(DIAG.diagnoses)&&DIAG.diagnoses.length){
  // The mapped source supplies additional audit candidates when available.
  const hot=sharedGroups().slice(0,3).map((g,i)=>{const a=DIAG.diagnoses.find(x=>x.geometry_ids?.includes(g.id));return [groupTitle(g,i),fm(g.route_count,0)+" از "+fm(g.total_modeled_route_count,0)+" مسیر مدل‌شدهٔ مدارس نام‌دار، بخش مشترک "+fm(g.length_m)+" متری دارند؛ "+(a?.audit_actions?.[0]||"نیاز به بازدید")]});
  if(hot.length)audit=hot;
 }
 texts("ud-actions-list",actions,"ud-action-card");texts("ud-people",p.people,"ud-person");texts("ud-audit-list",audit,"ud-audit-item");
 if(c==="vanak")renderVanak();if(c==="pak")renderPak();if(c==="enq")renderEnq();renderField();
}
school().forEach(r=>{const opt=el("option","",r.name||r.id);opt.value=r.id;$("ud-destination").append(opt)});
sharedGroups().forEach((g,i)=>{const a=el("option","",groupTitle(g,i)+" | "+fm(g.route_count,0)+" مسیر");a.value=g.id;$("ud-hotspot-select").append(a)});
if(sharedGroups().length)state.focusId=sharedGroups()[0].id;
$("ud-hotspot-select").onchange=()=>{state.focusId=$("ud-hotspot-select").value;renderVanak()};
$("ud-hotspot-focus").onclick=()=>{state.focusZoom=!state.focusZoom;set("ud-hotspot-focus",state.focusZoom?"نمای کل":"تمرکز روی این موضع");renderVanak()};

document.querySelectorAll("[data-ud-case]").forEach(b=>b.addEventListener("click",()=>{saveFieldHead();state.case=b.dataset.udCase;render()}));
["ud-distance","ud-network","ud-destination","ud-shared"].forEach(id=>$(id).addEventListener("input",()=>{if(id==="ud-network"||id==="ud-shared"){state.focusZoom=false;set("ud-hotspot-focus","تمرکز روی این موضع")}renderVanak()}));
["ud-intervention","ud-pak-policy"].forEach(id=>$(id).addEventListener("input",renderPak));$("ud-enq-network").addEventListener("input",renderEnq);
$("ud-pak-map").addEventListener("load",()=>{if(state.case==="pak")renderPak()});$("ud-enq-map").addEventListener("load",()=>{if(state.case==="enq")renderEnq()});
$("ud-map-expand").onclick=()=>{let s=state.case==="vanak"?$("ud-vanak-map"):$(state.case==="pak"?"ud-pak-map":"ud-enq-map").contentDocument?.documentElement;if(!s)return;$("ud-dialog-content").replaceChildren(document.importNode(s,true));set("ud-dialog-title",PROBLEMS[state.case].map);$("ud-dialog").showModal()};
$("ud-dialog-close").onclick=()=>$("ud-dialog").close();
$("ud-open-technical").onclick=()=>{
 if(state.case==="vanak"){
  $("adv-tab-reach")?.click();const th=$("adv-reach-threshold"),pol=$("adv-reach-policy"),cat=$("adv-reach-category");if(th){th.value=$("ud-distance").value;th.dispatchEvent(new Event("input",{bubbles:true}))}if(pol){pol.value=$("ud-network").value;pol.dispatchEvent(new Event("input",{bubbles:true}))}if(cat){cat.value="school";cat.dispatchEvent(new Event("input",{bubbles:true}))}$("advanced-decision-lab")?.scrollIntoView({behavior:"smooth"});
 }else if(state.case==="pak"){document.querySelector('[data-case="pak"]')?.click();document.querySelector('[data-option="'+$("ud-intervention").value+'"]')?.click();document.querySelector('[data-policy="'+$("ud-pak-policy").value+'"]')?.click();$("decision-desk")?.scrollIntoView({behavior:"smooth"})}
 else {document.querySelector('[data-case="enq"]')?.click();document.querySelector('[data-pair="de"]')?.click();document.querySelector('[data-network="'+$("ud-enq-network").value+'"]')?.click();$("decision-desk")?.scrollIntoView({behavior:"smooth"})}
};
/* Local-only field evidence. No network write, no persistent storage, no automatic approval. */
function fieldSpec(c){return (PROTOCOL.cases||[]).find(x=>x.id===(c==="enq"?"enghelab":c))}
function fs(c,round=state.round){const all=state.field[c]||(state.field[c]={});return all[round]||(all[round]={visited_at_local:"",utc_offset:"",conditions:"",observations:{},targets:{}})}
function observation(c,check,target){const f=fs(c),key=check.id+"|"+target.id;return f.observations[key]||(f.observations[key]={check_id:check.id,target_id:target.id,anchor_ids:target.anchor_ids||[],repeat_id:state.round,status:"not_observed",values:{},method_note:"",location_match:"",evidence_ref:"",notes:""})}
function saveFieldHead(){if(!state.case)return;const f=fs(state.case);f.visited_at_local=$("ud-visit-date").value;f.utc_offset=$("ud-visit-offset").value;f.conditions=$("ud-visit-conditions").value}
function updateFieldStatus(){const f=fs(state.case),n=Object.values(f.observations).filter(x=>x.status!=="not_observed").length;set("ud-field-status",fm(n,0)+" ردیف گزارش کاربر · ۰ تأیید مستقل");}
function inputFor(field,old,onchange){
 const lab=el("label","",(field.label||field.id)+(field.unit?" ("+field.unit+")":"")),type=field.type||"text";let inp;
 if(Array.isArray(field.options)||type==="select"||type==="enum"){inp=el("select");inp.append(new Option("— انتخاب نشده —",""));(field.options||[]).forEach(x=>{const v=typeof x==="object"?(x.id??x.value??x.label):x,l=typeof x==="object"?(x.label??v):x;inp.append(new Option(l,v))})}
 else{inp=el("input");inp.type=type==="number"||type==="decimal"||type==="integer"?"number":type==="date"?"date":"text";if(inp.type==="number"){inp.step=type==="integer"?"1":"any";if(field.min!=null)inp.min=field.min;if(field.max!=null)inp.max=field.max}}
 inp.value=old??"";inp.oninput=()=>onchange(inp.type==="number"&&inp.value!==""?inp.valueAsNumber:inp.value);lab.append(inp);return lab;
}
function renderField(){
 const spec=fieldSpec(state.case),f=fs(state.case);$("ud-visit-round").value=state.round;$("ud-visit-date").value=f.visited_at_local;$("ud-visit-offset").value=f.utc_offset;$("ud-visit-conditions").value=f.conditions;
 set("ud-field-case",spec?.title||PROBLEMS[state.case].map);$("ud-field-checks").replaceChildren();
 if(!spec||!Array.isArray(spec.checks)){set("ud-field-notice","فهرست بررسی پرونده هنوز وارد نشده.");return}
 const statuses=PROTOCOL.status_options||[{id:"not_observed",label:"مشاهده نشده"},{id:"observed",label:"مشاهده ثبت شد"},{id:"unknown",label:"نامعلوم"}];
 const anchors=new Map((spec.anchors||[]).map(x=>[x.id,x]));
 spec.checks.forEach(check=>{
  const targets=check.sample_targets?.length?check.sample_targets:[{id:"general",anchor_ids:[]}];
  const d=el("details","ud-field-check"),sum=el("summary"),tt=el("span","",check.label||check.id),status=el("small","","مشاهده نشده");sum.append(tt,status);d.append(sum);
  d.append(el("p","ud-question",(check.question||"")),el("p","ud-question","روش: "+(typeof check.method==="string"?check.method:Array.isArray(check.method)?check.method.join("؛ "):JSON.stringify(check.method||""))));
  const select=el("select"),lab=el("label","","موضع ثابت / هدف مشاهده");select.setAttribute("data-check-id",check.id);targets.forEach(t=>{const name=(t.anchor_ids||[]).map(i=>anchors.get(i)?.label||i).join(" ↔ ");select.append(new Option(name||t.id,t.id))});select.value=f.targets[check.id]||targets[0].id;lab.append(select);d.append(lab);
  const targetInfo=el("p","ud-micro"),grid=el("div","ud-grid");d.append(targetInfo,grid);
  function draw(){
   const target=targets.find(t=>t.id===select.value)||targets[0];f.targets[check.id]=target.id;
   const o=observation(state.case,check,target);grid.replaceChildren();
   targetInfo.textContent=(target.anchor_ids||[]).map(i=>{const a=anchors.get(i);return a?(a.osm_id||a.id)+(Array.isArray(a.coordinates)?" | "+a.coordinates.join(", "):""):i}).join(" ؛ ");
   status.textContent=statuses.find(x=>x.id===o.status)?.label||o.status;
   const st=el("label","","وضع مشاهده");const ss=el("select");ss.setAttribute("data-status-check",check.id);statuses.forEach(t=>ss.append(new Option(t.label,t.id)));ss.value=o.status;ss.onchange=()=>{o.status=ss.value;status.textContent=statuses.find(x=>x.id===o.status)?.label||o.status;updateFieldStatus()};st.append(ss);grid.append(st);
   grid.append(inputFor({id:"location_match",label:"تطبیق موقعیت با نقشه",type:"select",options:[{id:"exact",label:"نقطه/مسیر ثابت همسان"},{id:"nearby",label:"نقطه مجاور؛ اتصال جدا"},{id:"unknown",label:"نامعلوم"}]},o.location_match,v=>{o.location_match=v}));
   (check.required_fields||[]).forEach(k=>grid.append(inputFor(k,o.values[k.id],v=>{o.values[k.id]=v})));
   grid.append(inputFor({label:"توضیح روش/آنچه مشاهده شد",type:"text"},o.method_note,v=>o.method_note=v));
   grid.append(inputFor({label:"شناسه شواهد محلی بی‌نام (اختیاری)",type:"text"},o.evidence_ref,v=>o.evidence_ref=v));
  }
  select.onchange=draw;draw();
  if(check.decision_use)d.append(el("p","ud-question","کاربرد در تصمیم: "+check.decision_use));$("ud-field-checks").append(d)
 });updateFieldStatus();set("ud-field-notice","داده‌ها فقط در همین تب باقی می‌مانند تا خروجی بگیری.")
}
$("ud-visit-round").onchange=()=>{saveFieldHead();state.round=$("ud-visit-round").value;renderField()};
$("ud-visit-date").oninput=saveFieldHead;$("ud-visit-offset").oninput=saveFieldHead;$("ud-visit-conditions").oninput=saveFieldHead;
$("ud-open-field").onclick=()=>{$("ud-field").open=true;$("ud-field").scrollIntoView({behavior:"smooth",block:"start"})};document.querySelectorAll('a[href="#ud-field"]').forEach(a=>a.addEventListener("click",()=>{$("ud-field").open=true}));
function fieldExport(){
 saveFieldHead();const f=fs(state.case),spec=fieldSpec(state.case),errors=[];
 const rows=(spec?.checks||[]).flatMap(check=>(check.sample_targets?.length?check.sample_targets:[{id:"general",anchor_ids:[]}]).map(target=>JSON.parse(JSON.stringify(observation(state.case,check,target)))));
 const knownStatuses=["observed","measured","document_reviewed"];
 for(const o of rows){
  const check=spec?.checks?.find(q=>q.id===o.check_id),target=check?.sample_targets?.find(t=>t.id===o.target_id),fields=check?.required_fields||[];
  const known=knownStatuses.includes(o.status),has=v=>v!==undefined&&v!==null&&v!=="";
  if(o.status==="not_observed"&&Object.values(o.values).some(has))errors.push(o.check_id+": ردیف برداشت‌نشده مقدار ثبت‌شده دارد");
  for(const field of fields){
   const v=o.values[field.id];if(!has(v))continue;
   if(["number","integer"].includes(field.type)){
    if(typeof v!=="number"||!Number.isFinite(v)||(field.type==="integer"&&!Number.isInteger(v))||(field.unit!=="deg"&&v<0)||(field.id.endsWith("_lon")&&(v< -180||v>180))||(field.id.endsWith("_lat")&&(v< -90||v>90)))errors.push(o.check_id+": مقدار عددی معتبر نیست — "+field.label);
   }else if(field.type==="select"&&!field.options?.some(t=>t.id===v))errors.push(o.check_id+": گزینه نامعتبر — "+field.label);
  }
  if(!known)continue;
  if(!f.visited_at_local||Number.isNaN(Date.parse(f.visited_at_local)))errors.push(o.check_id+": تاریخ بازدید ثبت نشده");
  if(!/^[+-](0[0-9]|1[0-4]):[0-5][0-9]$/.test(f.utc_offset)||(f.utc_offset.slice(1,3)==="14"&&f.utc_offset.slice(-2)!=="00"))errors.push(o.check_id+": اختلاف ساعت استاندارد (+HH:MM) ثبت نشده");
  if(!f.conditions.trim())errors.push(o.check_id+": شرایط مشاهده ثبت نشده");
  if(!o.method_note.trim())errors.push(o.check_id+": توضیح روش/مشاهده کم است");
  if(target?.type!=="document"&&!["exact","nearby","unknown"].includes(o.location_match))errors.push(o.check_id+": وضع تطبیق مکان ثبت نشده");
  if(o.status==="document_reviewed"&&target?.type!=="document")errors.push(o.check_id+": وضعیت بررسی سند مناسب این هدف نیست");
  if(target?.type==="document"&&o.status!=="document_reviewed")errors.push(o.check_id+": برای هدف سند باید وضعیت بررسی سند انتخاب شود");
  for(const field of fields.filter(f=>f.required))if(!has(o.values[field.id]))errors.push(o.check_id+": "+(field.label||field.id)+" ناقص");
  if(o.status==="measured"&&!fields.some(k=>["number","integer"].includes(k.type)&&typeof o.values[k.id]==="number"&&Number.isFinite(o.values[k.id])))errors.push(o.check_id+": مقدار اندازه‌گیری‌شده موجود نیست");
  if(o.status==="document_reviewed"&&(o.values.document_status!=="found_public"||["reference","issued_at","page","conclusion"].some(k=>typeof o.values[k]!=="string"||!o.values[k].trim())))errors.push(o.check_id+": مدرک عمومی با مرجع، تاریخ، صفحه و نتیجه لازم است");
  if(typeof o.values.elapsed_s==="number"&&typeof o.values.wait_s==="number"&&o.values.wait_s>o.values.elapsed_s)errors.push(o.check_id+": زمان انتظار بیشتر از کل زمان است");
 }
 return {schema_version:PROTOCOL.export_template?.schema_version||"urban-copilot-field-observations-1.0",source:"user_reported_local_unverified",case_id:spec?.id||state.case,repeat_id:state.round,visited_at_local:f.visited_at_local||null,utc_offset:f.utc_offset||null,conditions:f.conditions||null,observations:rows,validation_status:errors.length?"incomplete_user_report":rows.some(x=>knownStatuses.includes(x.status))?"user_report_unverified":rows.some(x=>x.status!=="not_observed")?"unresolved_only":"not_observed",incomplete_fields:errors,independent_verified:false,decision_authorized:false};
}
function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
$("ud-field-export").onclick=()=>{const f=fieldExport();set("ud-field-notice",f.incomplete_fields.length?"خروجی پیش‌نویس؛ "+fm(f.incomplete_fields.length,0)+" مورد ناقص: "+f.incomplete_fields.slice(0,2).join("؛ "):"خروجی محلی ثبت شد؛ هیچ مشاهده‌ای تأیید مستقل نشده.");download("Urban-Copilot-"+state.case+"-field-evidence.json",JSON.stringify(f,null,2),"application/json;charset=utf-8")};
const esc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
$("ud-export").onclick=()=>{
 const p=PROBLEMS[state.case],last=state.last||{},f=fieldExport();
 const map=state.case==="vanak"?$("ud-vanak-map"):$(state.case==="pak"?"ud-pak-map":"ud-enq-map").contentDocument?.documentElement;
 const ul=arr=>"<ul>"+arr.map(([t,b])=>"<li><b>"+esc(t)+"</b> — "+esc(b)+"</li>").join("")+"</ul>";
 const indicator=[...$("ud-indicators").children].map(a=>"<li>"+esc(a.textContent)+"</li>").join("");const actualAudit=[...$("ud-audit-list").children].map(a=>[a.querySelector("b")?.textContent||"موضع",a.querySelector("p")?.textContent||""]);const selectedHotspot=!$("ud-hotspot").hidden?$("ud-hotspot").textContent:"";
 const html='<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>پرونده تصمیم Urban Copilot</title><style>body{font-family:Tahoma,Arial;max-width:900px;margin:32px auto;padding:18px;line-height:1.9;color:#152842}h1,h2{color:#2049a7}svg{width:100%;height:auto;max-height:510px}aside{background:#eef2ff;padding:12px;border-radius:8px}li{margin:8px 0}@media print{body{margin:0}}</style><h1>پروندهٔ شهرسازی · '+esc(p.map)+'</h1><p>نمونه پژوهشی؛ تأیید اجرایی نشده</p><h2>۱. مسئله</h2><p>'+esc(p.problem)+'</p><h2>۲. شاهد و معنی</h2><aside>'+esc($("ud-insight").textContent)+'</aside><p>'+esc(last.meaning)+'</p><ul>'+indicator+'</ul>'+ (selectedHotspot?'<p>'+esc(selectedHotspot)+'</p>':'')+ (map?.localName==="svg"?map.outerHTML:"")+'<h2>۳. مداخلات قابل بررسی</h2>'+ul(p.actions)+'<h2>۴. گروه‌های ذی‌نفع</h2>'+ul(p.people)+'<h2>۵. اعتبارسنجی موردنیاز</h2>'+ul(actualAudit.length?actualAudit:p.audit)+'<p>وضع برداشت: '+esc(f.validation_status)+'؛ تأیید مستقل نشده. '+esc(f.incomplete_fields.join("؛ "))+'</p><h2>منبع و محدودیت</h2><p>'+esc(CASE_SOURCE[state.case])+'</p><p>© OpenStreetMap contributors · ODbL 1.0</p></html>';
 download("Urban-Copilot-"+state.case+"-planning-dossier.html",html,"text/html;charset=utf-8");
};
render();
})();
