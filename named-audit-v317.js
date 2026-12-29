(()=>{
"use strict";const $=id=>document.getElementById(id);if(!$("named-district-audit"))return;
const fm=(x,d=1)=>x==null?"نامعین":new Intl.NumberFormat("fa-IR",{maximumFractionDigits:d}).format(x),nn=x=>typeof x==="number"&&Number.isFinite(x)?x:null;
const el=(t,c,v)=>{const a=document.createElement(t);if(c)a.className=c;if(v!==undefined)a.textContent=v;return a};
const ns="http://www.w3.org/2000/svg",sv=(t,a,p)=>{const n=document.createElementNS(ns,t);Object.entries(a).forEach(([k,v])=>n.setAttribute(k,String(v)));p.append(n);return n};
const set=(id,x)=>$(id).textContent=x;
const kind={taxi_terminal:"محل تاکسی با عنوان پایانه در OSM",taxi_rank:"ایستگاه تاکسی ثبت‌شده",subway_entrance:"ورودی مترو ثبت‌شده",metro_station:"نقطهٔ نماینده ایستگاه مترو",bus_terminal:"پایانه اتوبوس ثبت‌شده",bus_stop:"ایستگاه اتوبوس ثبت‌شده",rail_station:"ایستگاه راه‌آهن ثبت‌شده",brt_stop_recorded_label:"ایستگاه تندرو با عنوان صریح در نام OSM",school:"مدرسه ثبت‌شده",college:"مرکز آموزشی ثبت‌شده",university:"دانشگاه ثبت‌شده",park:"بوستان ثبت‌شده",sports_centre:"مرکز ورزشی ثبت‌شده",library:"کتابخانه ثبت‌شده",theatre:"سالن تئاتر ثبت‌شده",community_centre:"مرکز محله ثبت‌شده",arts_centre:"مرکز فرهنگی‌هنری ثبت‌شده",cinema:"سینما ثبت‌شده",museum:"موزه ثبت‌شده",gallery:"نگارخانه ثبت‌شده",marketplace:"بازار ثبت‌شده",supermarket:"فروشگاه ثبت‌شده",mall:"مرکز تجاری ثبت‌شده",department_store:"فروشگاه/مرکز تجاری ثبت‌شده",government:"محل اداری ثبت‌شده",administrative:"محل اداری ثبت‌شده",pharmacy:"داروخانهٔ نام‌دار ثبت‌شده",clinic:"درمانگاه ثبت‌شده",hospital:"بیمارستان ثبت‌شده",doctors:"خدمت درمانی ثبت‌شده"};
const reason={unknown_origin_snap:"فاصلهٔ اتصال مبدأ بیش از حد ۳۰ متر یا اتصال نامعین است",unknown_target_snap:"فاصلهٔ اتصال مقصد بیش از حد ۳۰ متر یا اتصال نامعین است",unknown_no_path:"در شبکهٔ محدود این برداشت، مسیر بین نقاط اتصال پیدا نشد",unknown_ambiguous_snap:"اتصال به شبکه مبهم است",unknown_outside_radius:"مسیر از محدودهٔ برداشت خارج شد",unknown_source:"دادهٔ شبکه موجود نیست"};
const modeLabel={taxi:"تاکسی",metro:"مترو",bus:"اتوبوس",brt:"تندرو",bus_terminal:"پایانه اتوبوس"};const useLabel={education:"آموزشی",health:"سلامت",recreation:"تفریحی/ورزشی",culture:"فرهنگی",commercial:"تجاری",administrative:"اداری/خدماتی"};let DATA=null,rows=[],series="diverse",current=Number(new URLSearchParams(location.search).get("district"))||2,policy="screening";if(current<1||current>22||!Number.isInteger(current))current=2;window.addEventListener("copilot:named-district",e=>{const n=Number(e.detail);if(n>=1&&n<=22&&Number.isInteger(n)){current=n;if(rows.length)render()}});
function status(t){return t?.status==="modeled"?"modeled":"unknown"}
function readable(t){return t?.status==="modeled"?fm(t.network_m)+" متر":"نامعین"}
function labelReason(t){return reason[t?.status]||"دادهٔ شبکه یا اتصال کافی نیست"}
function border(r){return r.boundary_audit?.origin?.flag_near_100m||r.boundary_audit?.destination?.flag_near_100m}
function poiRole(o){return (kind[o?.kind]||"مکان نام‌دار ثبت‌شده")+(o?.coordinate_role==="osm_bounding_center_not_entrance"?" · مرکز محدوده، نه ورودی":o?.kind==="metro_station"?" · ورودی واقعی احراز نشده":" · تأیید میدانی نشده")}
function critique(r,t){
 const isHealth=series==="health",dest=r.destination?.name||"مقصد",use=r.purpose||"health",usePhrase=useLabel[use]||"سلامت";
 const useAudit={education:"کنترل ورودی واقعی مرکز آموزشی و پیوستگی گذر در زمان مراجعه؛ مسیر ایمن کودک از دادهٔ طول مسیر نتیجه نمی‌شود.",recreation:"کنترل درهای ورودی بوستان/مجموعه، پیوستگی پیاده‌رو و دسترسی از ایستگاه؛ مرکز هندسی ممکن است ورودی نباشد.",culture:"کنترل ورودی واقعی مرکز فرهنگی و پیوند آن با فضای عمومی و ایستگاه.",commercial:"کنترل ورودی مرکز خرید/بازار، گذرگاه‌ها، دسترسی عابر و تداخل بارگیری؛ فعالیت محل تأیید نشده.",health:"کنترل ورودی خدمت سلامت و مسیر گروه‌های نیازمند دسترسی؛ ساعات فعالیت و ظرفیت نامعلوم.",administrative:"کنترل ورودی ساختمان اداری، ساعات یا شرایط دسترسی عمومی و پیوستگی مسیر."}[use]||"کنترل ورودی واقعی و پیوستگی مسیر.";

 if(t.status!=="modeled")return {head:"هنوز مسیر قابل گزارش نیست",body:labelReason(t)+". این وضعیت، نبود مسیر فیزیکی یا نامناسب بودن آن را ثابت نمی‌کند.",meaning:"برای این مقصد واقعی و نام‌دار، ابتدا "+(t.status==="unknown_origin_snap"?"نقطه خروج از مبدأ و اتصال آن به پیاده‌رو":t.status==="unknown_target_snap"?("محل ورودی "+dest+" و اتصال پیاده‌رو"): "پیوستگی شبکه و گذرگاه‌های واقعی بین دو نقطه")+" را بررسی و داده را کامل می‌کنیم؛ بعد بازاجرای مدل معنا دارد.",checks:"اولویت بررسی: نقاط اتصال، عرض آزاد، موانع و عبور مجاز. "+useAudit+" این مسیر نامعین در مدل است، نه حکم دسترسی خیابان."};
 const both=r.explicit.status==="modeled",d=r.direct_m,net=t.network_m;
 const extra=net<d?"طول شبکه بین نقاط اتصال است؛ کمتر بودن آن از فاصلهٔ مستقیم بین نقاط ثبت‌شده به معنی مسیر کوتاه‌تر از خط مستقیم نیست.":"طول مسیر بین نقاط اتصال اندازه‌گیری مدل است؛ فاصله مستقیم بین نقاط OSM. به دلیل تفاوت مبنا، آن‌ها را با یک نسبت قطعی انحراف مقایسه نمی‌کنیم.";
 const straight=t.direct_between_snaps_m,ratio=t.detour_ratio_same_snaps;const detour=Number.isFinite(straight)&&Number.isFinite(ratio)&&straight>=30?" بین همان دو نقطهٔ اتصال، مسیر شبکه "+fm(Math.max(0,net-straight))+" متر بیشتر از خط مستقیم است ("+fm(ratio,2)+" برابر). "+(ratio>=2?"این اختلاف، محل بررسی پیوستگی گذرها و امکان عبور است؛ علت آن از مدل به‌تنهایی قابل اثبات نیست.":"این عدد فقط انحراف هندسی مسیر انتخابی است، نه نمرهٔ کیفیت گذر."):"";
 return {head:"در مدل "+(policy==="screening"?"غربالگری، مسیر قابل گزارش است":"صریح پیاده، مسیر قابل گزارش است"),body:"از "+r.origin.name+" تا "+r.destination.name+"، "+fm(net)+" متر روی شبکهٔ انتخابی مدل شده؛ اتصال مبدأ و مقصد جداست.",meaning:extra+detour+" "+(!both?"مدل سخت‌گیرانهٔ مسیر صریح همچنان نامعین است؛ بنابراین این مسیر صرفاً گزینه‌ای برای بررسی است.":"هر دو مدل، مسیر یافته‌اند؛ با این حال کیفیت عبور در میدان سنجیده نشده."),checks:"بررسی خروجی "+r.origin.name+" و "+useAudit+" سپس برای برنامه‌ریزی مناسب‌سازی از دادهٔ شهرداری استفاده شود."};
}
function link(id,o){const a=$(id);a.textContent=o?.name||"نامعین";a.href=o?.osm_url||("https://www.openstreetmap.org/"+(o?.osm_id||"").replace(":","/"));a.hidden=!o}
function qp(p){return Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1])?p.slice(0,2):null}
function draw(r,t){
 const svg=$("nda-map");svg.replaceChildren();
 const o=qp(r.origin?.coordinates),d=qp(r.destination?.coordinates),path=(t.route_points||[]).map(qp).filter(Boolean),so=qp(t.origin_snap_coordinates),sd=qp(t.target_snap_coordinates);
 if(!o||!d){const q=sv("text",{x:380,y:235,"text-anchor":"middle",fill:"#647184"},svg);q.textContent="نقاط مکانی کافی موجود نیست.";return}
 const all=[o,d,...path,...(so?[so]:[]),...(sd?[sd]:[])],lx=Math.min(...all.map(x=>x[0])),hx=Math.max(...all.map(x=>x[0])),ly=Math.min(...all.map(x=>x[1])),hy=Math.max(...all.map(x=>x[1])),cl=Math.cos((ly+hy)/2*Math.PI/180),k=Math.min(620/Math.max((hx-lx)*cl,.00025),350/Math.max(hy-ly,.00025)),x0=(lx+hx)/2,y0=(ly+hy)/2;
 const pr=p=>[380+(p[0]-x0)*cl*k,235-(p[1]-y0)*k],line=pts=>pts.map(p=>pr(p).join(",")).join(" ");
 for(const way of (r.map?.roads||[])){const pts=(way.coordinates||[]).map(qp).filter(Boolean);if(pts.length>1)sv("polyline",{points:line(pts),fill:"none",stroke:"#a9b5c5","stroke-width":way.class==="primary"||way.class==="secondary"?2:1.1,"stroke-opacity":.57,"stroke-linejoin":"round"},svg)}
 sv("polyline",{points:line([o,d]),fill:"none",stroke:"#d9755e","stroke-width":2.5,"stroke-dasharray":"7 5","stroke-linecap":"round"},svg);
 if(t.status==="modeled"&&path.length>1){
  sv("polyline",{points:line(path),fill:"none",stroke:"#fff","stroke-width":9,"stroke-linecap":"round","stroke-linejoin":"round"},svg);
  sv("polyline",{points:line(path),fill:"none",stroke:"#2653d5","stroke-width":5,"stroke-linecap":"round","stroke-linejoin":"round"},svg);
  for(const [a,b] of [[o,so],[d,sd]])if(b)sv("polyline",{points:line([a,b]),fill:"none",stroke:"#182f4b","stroke-width":2.2,"stroke-dasharray":"2 4"},svg);
 }
 for(const [p,label,fill] of [[o,"مبدأ","#122342"],[d,"مقصد","#db765e"]]){
  const [x,y]=pr(p);const g=sv("g",{},svg);sv("circle",{cx:x,cy:y,r:8,fill,stroke:"white","stroke-width":2.5},g);const a=sv("text",{x:x+10,y:y-12,fill:"#16243b","font-size":15,"font-weight":700,stroke:"white","stroke-width":4,"paint-order":"stroke"},g);a.textContent=label;
  const title=sv("title",{},g);title.textContent=label==="مبدأ"?r.origin.name:r.destination.name;
 }
 let scale=100,px=scale/111195*k;if(px<24){scale=200;px=scale/111195*k}if(px<18){scale=400;px=scale/111195*k}if(px>20&&px<125){sv("path",{d:"M 24 445 h "+px,stroke:"#233e67","stroke-width":2.5},svg);const x=sv("text",{x:24,y:435,fill:"#233e67","font-size":11},svg);x.textContent=fm(scale,0)+" متر تقریبی";}
}
function renderTable(){
 $("nda-table").replaceChildren(...rows.map(r=>{const t=r[policy],row=el("div","nda-row"),btn=el("button","",fm(r.district,0));btn.onclick=()=>{current=r.district;render();$("named-district-audit").scrollIntoView({behavior:"smooth"})};row.append(btn,el("span","",r.origin?.name||"نامعین"),el("span","",r.destination?.name||"نامعین"),el("span","nda-dist","مستقیم: "+fm(r.direct_m)+" متر"),el("span","nda-status "+(status(t)==="unknown"?"nda-unknown":""),status(t)==="modeled"?"شبکه: "+readable(t):"شبکه: نامعین"));return row}))
}
function renderMatrix(){
 $("nda-matrix-wrap").hidden=series!=="diverse";if(series!=="diverse")return;
 const table=el("table","nda-matrix-table"),head=el("tr");head.append(el("th","","مبدأ / مقصد"));Object.values(useLabel).forEach(v=>head.append(el("th","",v)));table.append(head);
 for(const [m,ml] of Object.entries(modeLabel)){const tr=el("tr");tr.append(el("th","",ml));for(const u of Object.keys(useLabel)){const cells=rows.filter(r=>r.transport_group===m&&r.purpose===u),td=el("td"),b=el("button");b.type="button";b.disabled=!cells.length;b.append(document.createTextNode(fm(cells.length,0)));if(cells.length){const passed=cells.filter(r=>r[policy].status==="modeled").length;b.dataset.state=passed?"modeled":"unknown";b.setAttribute("aria-pressed",String(cells.some(r=>r.district===current)));b.append(el("small","",passed?"مسیر مدل":"نامعین"));b.title=cells.map(r=>"منطقه "+fm(r.district,0)+"، "+r.origin.name+" ← "+r.destination.name).join("؛ ");b.onclick=()=>{current=cells[0].district;render()}}td.append(b);tr.append(td)}table.append(tr)}
 $("nda-matrix").replaceChildren(table);
}
function seriesSet(key){series=key;rows=(DATA?.series?.[key]||[]);document.querySelectorAll("[data-nda-series]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.ndaSeries===key)));if(rows.length)render()}
function render(){
 const r=rows.find(x=>x.district===current);if(!r)return;const t=r[policy],c=critique(r,t);
 $("nda-districts").querySelectorAll("button").forEach(b=>{const rr=rows.find(x=>String(x.district)===b.dataset.district);b.setAttribute("aria-pressed",String(rr.district===current));b.querySelector("i").dataset.state=status(rr[policy]);b.title="منطقه "+fm(rr.district,0)+" | "+(status(rr[policy])==="modeled"?"مسیر مدل‌شده":"مسیر/اتصال نامعین")});
 set("nda-district-label","منطقه "+fm(r.district,0)+(border(r)?" · نزدیک مرز نمایشی":""));
 set("nda-pair-title",(r.origin?.name||"مبدأ نامعین")+" ← "+(r.destination?.name||"مقصد نامعین"));
 link("nda-origin-link",r.origin);link("nda-target-link",r.destination);set("nda-origin-kind",poiRole(r.origin));set("nda-target-kind",poiRole(r.destination));
 $("nda-answer").dataset.state=status(t);$("nda-answer").replaceChildren(el("strong","",c.head),document.createTextNode(c.body));
 set("nda-direct",fm(r.direct_m)+" متر");set("nda-network",readable(t));set("nda-snap",fm(t.origin_snap_m)+" / "+fm(t.target_snap_m)+" متر");
 set("nda-interpretation",c.meaning);set("nda-checks",c.checks+(border(r)?" | دست‌کم یک نقطه در ۱۰۰ متر مرز نمایشی است؛ انتساب با مرز رسمی نیازمند بررسی است.":""));
 set("nda-map-title","مسیر منطقه "+fm(r.district,0));draw(r,t);
 set("nda-map-note",t.status==="modeled"?"خط آبی طول شبکه بین نقاط اتصال است؛ خط نقطه‌چین مشکی اتصال هندسی نقاط OSM به شبکه است، نه پیمایش واقعی. خط مستقیم نارنجی برای موقعیت مکانی است.":"فقط معابر ثبت‌شدهٔ زمینه و خط مستقیم دیده می‌شوند؛ هیچ مسیر آبی ساختگی ترسیم نشده است.");
 const s=r.source||{},a=s.catalog||s.new_catalog||{};set("nda-source","مبدأ "+r.origin?.osm_id+"؛ مقصد "+r.destination?.osm_id+"؛ نام و مختصات از OSM، برداشت نام‌ها "+((a.transport_catalog_timestamp&&a.landuse_catalog_timestamp?a.transport_catalog_timestamp+" / "+a.landuse_catalog_timestamp:null)||a.timestamp_osm_base||DATA.summary.catalog_timestamp||"ثبت شده")+". شبکه: "+(s.osm_timestamp_utc||"نامعلوم")+"؛ شعاع "+fm(s.query_radius_m,0)+" متر؛ SHA256 شبکه "+(s.raw_sha256||"نامعلوم")+". موتور RC2.9، گره‌های بومی، آستانه اتصال ۳۰ متر. مرز نمایشی آرشیوی (نه مرز رسمی شهرداری).");
 $("nda-policy").value=policy;set("nda-count-pairs",fm(rows.length,0));set("nda-count-routes",fm(rows.filter(x=>x[policy].status==="modeled").length,0)+" مسیر مدل‌شده در این سیاست");
 renderMatrix();renderTable();
}
$("nda-policy").onchange=()=>{policy=$("nda-policy").value;render()};
$("nda-map-expand").onclick=()=>{$("nda-dialog-content").replaceChildren($("nda-map").cloneNode(true));set("nda-dialog-title","منطقه "+fm(current,0)+" | "+$("nda-pair-title").textContent);$("nda-dialog").showModal()};
$("nda-dialog-close").onclick=()=>$("nda-dialog").close();
const esc=x=>String(x??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function dl(name,s){const blob=new Blob([s],{type:"text/html;charset=utf-8"}),url=URL.createObjectURL(blob),a=el("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function reportHtml(one){
 const list=one?[rows.find(x=>x.district===current)]:rows;
 let s='<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><title>گزارش پیوند حمل‌ونقل و کاربری کوپایلت</title><style>body{max-width:950px;margin:30px auto;line-height:1.85;font-family:Tahoma,Arial;color:#152842}h1,h2{color:#2049a7}article{padding:10px 0;border-bottom:1px solid #dfe5ef}svg{width:100%;height:auto;max-height:430px}small{color:#586c85}aside{background:#eef2fb;padding:8px}.number{font-weight:bold}@media print{body{margin:0}}</style><h1>ممیزی هدفمند پیوند حمل‌ونقل و کاربری | کوپایلت</h1><p>نمونه‌های از پیش انتخاب‌شده، نه رتبه یا پوشش کل منطقه. نام و شناسه از OSM، دادهٔ میدانی تأیید نشده. '+esc(policy==="screening"?"سیاست غربالگری":"سیاست صریح پیاده")+'</p>';
 for(const r of list){const t=r[policy],c=critique(r,t);s+='<article><h2>منطقه '+esc(fm(r.district,0))+' | '+esc(r.origin.name)+' → '+esc(r.destination.name)+'</h2><p>'+esc(poiRole(r.origin))+'؛ '+esc(poiRole(r.destination))+'</p><aside>مستقیم: '+esc(fm(r.direct_m))+' متر | شبکه: '+esc(readable(t))+' | اتصال مبدأ/مقصد: '+esc(fm(t.origin_snap_m)+' / '+fm(t.target_snap_m))+' متر</aside><p>'+esc(c.body)+' '+esc(c.meaning)+'</p><p><b>کنترل پیشنهادی:</b> '+esc(c.checks)+(border(r)?" انتساب منطقه نیاز به تطبیق مرز رسمی دارد.":"")+'</p><small>شناسه‌ها: '+esc(r.origin.osm_id)+' / '+esc(r.destination.osm_id)+' | شبکه '+esc(r.source.osm_timestamp_utc)+' | '+esc(r.source.raw_sha256)+'</small>'+(one?$("nda-map").outerHTML:"")+'</article>'}
 s+='<p>© OpenStreetMap contributors · ODbL 1.0. مسیر مدل، نبود مسیر، دسترسی جمعیت، فعالیت فعلی کاربری/خدمت و مناسب‌سازی خیابان‌ها را ثابت نمی‌کند.</p></html>';return s;
}
$("nda-export-one").onclick=()=>dl("Urban-Copilot-"+series+"-district-"+current+".html",reportHtml(true));
$("nda-export-all").onclick=()=>dl("Urban-Copilot-"+series+"-22-routes.html",reportHtml(false));
async function start(){
 try{const response=await fetch("named-district-evidence.json?v=3.17");if(!response.ok)throw Error("HTTP "+response.status);DATA=await response.json();rows=DATA.series?.diverse||DATA.records||[];if(rows.length!==22)throw Error("داده ناقص است؛ ۲۲ پرونده لازم است.");
 $("nda-districts").replaceChildren(...rows.map(r=>{const b=el("button","");b.dataset.district=r.district;b.type="button";b.append(el("i","nda-dot"),document.createTextNode(fm(r.district,0)));b.onclick=()=>{current=r.district;render()};return b}));render();
 }catch(e){set("nda-pair-title","دادهٔ ممیزی بارگیری نشد");set("nda-answer","لطفاً صفحه را از همان سایت یا سرور محلی باز کنید. "+e.message)}
}
document.querySelectorAll("[data-nda-series]").forEach(b=>b.onclick=()=>seriesSet(b.dataset.ndaSeries));start();
})();
