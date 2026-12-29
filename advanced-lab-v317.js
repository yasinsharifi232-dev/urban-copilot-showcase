(function(){
"use strict";
const $=id=>document.getElementById(id);if(!$("advanced-decision-lab"))return;
const fm=(x,d=1)=>x==null?"نامعین":new Intl.NumberFormat("fa-IR",{maximumFractionDigits:d}).format(x);
const candidateLength=1297.4;
const OPTIONS=[
 {id:"baseline",title:"وضع ثبت‌شده",screening:1869.9,explicit:null,program:false},
 {id:"connect",title:"اتصال پیاده",screening:1285.8,explicit:1285.8,program:false},
 {id:"meet",title:"اتصال + فضای مکث",screening:1285.8,explicit:1285.8,program:true}
];
const dataSource="بازپخش ثابت پاک‌نژاد، RC2.6 و بازاجرای 2.7. قطعه OSM 443868719؛ دو گره 7157454117 و 7589978136؛ طول قطعه ۱۲۹۷٫۴ متر، SHA256 برداشت 4f2a09c42f209a1cc6a7875e3bbbba8c84ec3bd4b5cb74d54e1dcef4f6c078a9. غربالگری و مسیر صریح مستقل‌اند. داده‌های میدانی هزینه، مالکیت، ظرفیت، ایمنی، عرض و تقاضا موجود نیست.";
const make=(tag,cls,t)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(t!=null)a.textContent=t;return a};
const label=(el,v,unit="")=>{$(el).replaceChildren(document.createTextNode(fm(v)),...(unit?[make("i","",unit)]:[]))};
const numeric=(id,min,max)=>{const x=$(id).valueAsNumber;return Number.isFinite(x)&&x>=min&&x<=max&&Math.abs(x*10-Math.round(x*10))<1e-6?x:null};
const round=x=>Math.round(x*10)/10;
const state={tab:"pak",pak:null,reach:null};
function evaluate(option,policy,pref,area){
 if(option.id==="baseline")return {status:"reference",tests:[],value:option[policy],reduction:0};
 const base=OPTIONS[0][policy],value=option[policy],saving=base==null||value==null?null:round(base-value);
 const tests=[
  {label:"کاهش مسیر",value:saving,target:pref.min,unit:"متر",status:saving==null?"unknown":saving>0&&saving>=pref.min?"pass":"fail"},
  {label:"طول مسیر",value,target:pref.max,unit:"متر",status:value==null?"unknown":value<=pref.max?"pass":"fail"}
 ];
 if(pref.space&&pref.area>0)tests.push({label:"فضای مکث",value:option.program?area:null,target:pref.area,unit:"م²",status:!option.program?"not_offered":area==null?"unknown":area>=pref.area?"pass":"fail"});
 const status=tests.some(t=>t.status==="fail"||t.status==="not_offered")?"fail":tests.some(t=>t.status==="unknown")?"unknown":"pass";
 return {status,tests,value,reduction:saving};
}
function pairLabel(s,e){
 if(s==="reference")return ["مرجع مقایسه","neutral"];
 if(s==="pass"&&e==="pass") return ["در هر دو مدل به هدف می‌رسد","match"];
 if((s==="pass"&&e==="unknown")||(e==="pass"&&s==="unknown"))return ["مشروط؛ یک سیاست نامعین","unknown"];
 if((s==="pass"&&e==="fail")||(s==="fail"&&e==="pass")) return ["حساس به سیاست مدل","unknown"];
 if(s==="fail"&&e==="fail")return ["به هدف‌های انتخابی نمی‌رسد","fail"];
 if(s==="fail"||e==="fail")return ["رد در یک سیاست؛ شکاف در دیگری","fail"];
 return ["داده کافی نیست","unknown"];
}
function calcPak(){
 const min=+$("adv-threshold").value,max=+$("adv-maxroute").value,space=$("adv-space-on").checked,area=+$("adv-area").value,needField=$("adv-evidence").checked;
 const length=numeric("adv-length",.1,candidateLength),width=numeric("adv-width",.1,100),spaceArea=length==null||width==null?null:Math.round(length*width*100)/100;
 const pref={min,max,space,area,needField};
 $("adv-threshold-out").textContent=fm(min,0)+" متر";$("adv-maxroute-out").textContent=fm(max,0)+" متر";$("adv-area-out").textContent=fm(area,0)+" م²";
 $("adv-space-controls").hidden=!space;
 label("adv-saving",584.1," متر");label("adv-space-value",spaceArea,spaceArea==null?"":" م²");
 $("adv-explicit").textContent="پایه نامعین";
 const recs=OPTIONS.map(o=>({option:o,screening:evaluate(o,"screening",pref,spaceArea),explicit:evaluate(o,"explicit",pref,spaceArea)}));
 $("adv-compare").replaceChildren(...recs.map(r=>{
  const [status,kind]=pairLabel(r.screening.status,r.explicit.status),row=make("div","adv-option");
  const a=make("div");a.append(make("b","",r.option.title),make("small","",r.option.program?"فضای مکث: مساحت فرضی، نه ظرفیت":"فضای مکث تعریف نشده؛ نه صفر واقعی"));
  const v=make("div","adv-distance",fm(r.screening.value)+" متر");
  const q=make("span","adv-status",status);q.dataset.kind=kind;
  const detail=make("small","",r.option.id==="baseline"?"مسیر صریح پایه: نامعین":("غربالگری: "+({pass:"هدف تأمین",fail:"تأمین نشد",unknown:"نامعین"}[r.screening.status])+" | مسیر صریح: "+({pass:"هدف تأمین",fail:"تأمین نشد",unknown:"نامعین"}[r.explicit.status])));
  if(r.option.id!=="baseline")q.title=[r.screening,r.explicit].map((x,i)=>(i?"صریح: ":"غربالگری: ")+x.tests.map(t=>t.label+" "+({pass:"✓",fail:"✗",unknown:"؟",not_offered:"تعریف نشده"}[t.status])).join("، ")).join(" | ");
  const c=make("div");c.append(q,detail);row.append(a,v,c);return row;
 }));
 const tr=recs.find(r=>r.option.id===$("adv-trace-option").value)||recs[2];
 const table=make("div","adv-trace-grid");table.append(make("b","","ملاک / هدف"),make("b","","غربالگری"),make("b","","صریح"));
 const cell=(x)=>{const a=make("span","adv-status",x.status==="pass"?"تأمین":x.status==="fail"?"نرسید":x.status==="not_offered"?"تعریف نشده":"نامعین");a.dataset.kind=x.status==="pass"?"match":x.status==="fail"||x.status==="not_offered"?"fail":"unknown";let d=make("div");d.append(a,make("small","",x.value==null?"—":fm(x.value)+" "+x.unit));return d};
 tr.screening.tests.forEach((t,i)=>{const a=make("div");a.append(make("b","",t.label),make("small","",fm(t.target)+" "+t.unit));table.append(a,cell(t),cell(tr.explicit.tests[i]))});$("adv-trace-table").replaceChildren(table);
 const modelCandidates=recs.filter(r=>r.option.id!=="baseline"&&(r.screening.status==="pass"||r.explicit.status==="pass"));
 const con=$("adv-pak-conclusion");let title,body;
 if(needField){title="هیچ گزینه دارای شواهد کامل میدانی نیست.";body=(modelCandidates.length?"در محاسبات مدل، "+modelCandidates.map(r=>r.option.title).join(" و ")+" دست‌کم در یک سیاست به هدف‌ها می‌رسند؛ ":"با آستانه‌های فعلی هیچ گزینه‌ای گذر روشن ندارد؛ ")+"برای تصمیم اجرا، شواهدِ ناموجود پایین لازم‌اند."}
 else if(modelCandidates.length){title="گزینه‌های قابل بررسی در مدل، نه گزینهٔ برنده.";body=modelCandidates.map(r=>r.option.title).join(" و ")+" دست‌کم در یک سیاست به ملاک‌ها می‌رسند. وضعیت مسیر صریح پایه و شواهد میدانی همچنان نامعین است."}
 else {title="هیچ گزینه‌ای با این ملاک‌ها فعلاً گذر روشن ندارد.";body="آستانه‌ها یا ابعاد مفروض را تغییر بده. اگر محاسبه نامعین است، نبود داده به معنی رد قطعی یا ناممکن بودن نیست."}
 con.replaceChildren(make("strong","",title),document.createTextNode(body));$("adv-pak-source").textContent=dataSource;
 state.pak={pref,dimensions:{length_m:length,width_m:width,assumed_area_m2:spaceArea},records:recs,conclusion:title+" "+body,source:dataSource};
 return state.pak;
}
["adv-threshold","adv-maxroute","adv-space-on","adv-length","adv-width","adv-area","adv-evidence","adv-trace-option"].forEach(id=>$(id).addEventListener("input",calcPak));
$("adv-map-jump").onclick=()=>{const btn=document.querySelector('[data-case="pak"]');if(btn)btn.click();const opt=document.querySelector('[data-option="'+($("adv-space-on").checked?'meet':'connect')+'"]');if(opt)opt.click();const pol=document.querySelector('[data-policy="screening"]');if(pol)pol.click();const th=$("threshold");if(th){th.value=$("adv-threshold").value;th.dispatchEvent(new Event('input',{bubbles:true}))}const d=$("decision-desk");if(d)d.scrollIntoView({behavior:"smooth",block:"start"});};
function download(name,record){const blob=new Blob([JSON.stringify(record,null,2)],{type:"application/json;charset=utf-8"}),u=URL.createObjectURL(blob),a=make("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}
$("adv-export-pak").onclick=()=>download("Urban-Copilot-Paknezhad-decision.json",state.pak);
document.querySelectorAll("[data-adv]").forEach(b=>b.onclick=()=>{state.tab=b.dataset.adv;["pak","reach"].forEach(k=>{$("adv-"+k).hidden=k!==state.tab;$("adv-tab-"+k).setAttribute("aria-selected",String(k===state.tab))});if(state.tab==="reach")calcReach()});
/* All geography comes from the source record. No schematic streets are drawn. */
const RAW=window.COPILOT_REACH_DATA||null;
const ns="http://www.w3.org/2000/svg";
function sv(tag,attrs,parent){const n=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));parent.append(n);return n;}
function number(v){return typeof v==="number"&&Number.isFinite(v)?v:null}
function coords(p){if(Array.isArray(p)&&p.length>=2){const a=Number(p[0]),b=Number(p[1]);if(Number.isFinite(a)&&Number.isFinite(b)){return Math.abs(a)<45?[a,b]:[b,a]}}if(p&&typeof p==="object"){const a=Number(p.lat??p.latitude),b=Number(p.lon??p.lng??p.longitude);if(Number.isFinite(a)&&Number.isFinite(b))return[a,b]}return null;}
function category(r){return r.category||r.type||"other"}
function categoryLabel(r){return r.category_fa||({school:"مدرسه",college:"کالج / مرکز آموزشی",university:"دانشگاه",kindergarten:"مهدکودک"}[category(r)])||"سایر"}
function name(r){return r.name||r.title||r.id||"مقصد ثبت‌شده"}
function normal(r,threshold,snap,policy){const chosen=policy==="explicit"?Object.assign({},r,r.explicit||{network_m:null,snap_m:null,route_points:[],status:"unknown"}):r;const m=number(chosen.network_exact_m)??number(chosen.network_m),s=number(chosen.snap_m),o=number(RAW.policies?.[policy]?.origin_snap_m);return {r:chosen,status:chosen.status!=="modeled"||m==null||s==null||s>snap||o==null||o>snap?"unknown":m<=threshold?"inside":"outside"}}
function originPoint(d){return coords(d.origin?.coordinates||d.origin?.point||d.origin?.latlon||d.origin)}
function drawReach(rows){
 const svg=$("adv-reach-map");svg.replaceChildren();
 const o=originPoint(RAW),points=rows.map(x=>({coords:coords(x.r.coordinates||x.r.point||x.r.latlon),...x})).filter(x=>x.coords);
 const routes=points.map(x=>({status:x.status,pts:(x.r.route_points||x.r.route||[]).map(coords).filter(Boolean)})).filter(x=>x.pts.length>1);
 const all=(o?[o]:[]).concat(points.map(x=>x.coords),routes.flatMap(x=>x.pts));
 if(!all.length){const t=sv("text",{x:320,y:180,"text-anchor":"middle",fill:"#687487","font-size":15},svg);t.textContent="مختصات قابل نمایش موجود نیست.";return}
 let ly=Math.min(...all.map(x=>x[0])),hy=Math.max(...all.map(x=>x[0])),lx=Math.min(...all.map(x=>x[1])),hx=Math.max(...all.map(x=>x[1]));
 let m=(ly+hy)/2,c=Math.cos(m*Math.PI/180),w=(hx-lx)*c,h=hy-ly,k=Math.min(560/Math.max(w,.00005),280/Math.max(h,.00005)),cx=(lx+hx)/2,cy=(ly+hy)/2;
 const project=p=>[320+(p[1]-cx)*c*k,180-(p[0]-cy)*k];
 for(const road of (RAW.map?.roads||[])){const r=(road.coordinates||[]).map(coords).filter(Boolean);if(r.length>1)sv("polyline",{points:r.map(p=>project(p).join(",")).join(" "),fill:"none",stroke:"#b3bfce","stroke-width":1,"stroke-opacity":.55,"stroke-linejoin":"round"},svg)}
 for(const r of routes){const stroke=r.status==="inside"?"#4c73df":r.status==="outside"?"#d7826c":"#a8b1c2";sv("polyline",{points:r.pts.map(p=>project(p).join(",")).join(" "),fill:"none",stroke,"stroke-width":2.4,"stroke-opacity":.66,"stroke-linejoin":"round","stroke-linecap":"round"},svg)}
 points.forEach(x=>{const [cx,cy]=project(x.coords),color=x.status==="inside"?"#2554d0":x.status==="outside"?"#c0674f":"#8c97a8";const cir=sv("circle",{cx,cy,r:5,fill:x.status==="unknown"?"#fff":color,stroke:color,"stroke-width":2},svg);const tip=sv("title",{},cir);tip.textContent=name(x.r)+" | "+fm(x.r.network_m)+" متر";});
 if(o){const [x,y]=project(o);sv("circle",{cx:x,cy:y,r:8,fill:"#122342",stroke:"#fff","stroke-width":2.5},svg);const t=sv("text",{x:x+12,y:y-10,fill:"#122342","font-size":12,"font-weight":700},svg);t.textContent="مبدأ";}
 let scale=100;let px=scale/111195*k;if(px<22){scale=200;px=scale/111195*k}
 if(px<120&&px>10){sv("path",{d:"M 22 334 h "+px,stroke:"#293e66","stroke-width":2},svg);const t=sv("text",{x:22,y:326,fill:"#293e66","font-size":10},svg);t.textContent=fm(scale,0)+" متر تقریبی";}
}
function calcReach(){
 if(!RAW||!Array.isArray(RAW.records)||!RAW.records.length){
  $("adv-reach-conclusion").textContent="تحلیل جدید هنوز دادهٔ معتبر ندارد.";return;
 }
 const threshold=+$("adv-reach-threshold").value,snap=+$("adv-reach-snap").value,cat=$("adv-reach-category").value,policy=$("adv-reach-policy").value;
 $("adv-reach-threshold-out").textContent=fm(threshold,0)+" متر";$("adv-reach-snap-out").textContent=fm(snap,0)+" متر";
 const includeArchive=$("adv-reach-archive")?.checked===true;const rows=RAW.records.filter(r=>(includeArchive||r.name_is_recorded===true)&&(cat==="all"||String(category(r))===cat)).map(r=>normal(r,threshold,snap,policy));
 const count=s=>rows.filter(r=>r.status===s).length;
 const good=count("inside"),bad=count("outside"),unknown=count("unknown"),total=rows.length;const direct=rows.filter(x=>{const d=number(x.r.direct_exact_m)??number(x.r.direct_m);return d!=null&&d<=threshold}).length; $("adv-direct-compare").textContent="خط مستقیم هندسی: "+fm(direct,0)+" از "+fm(total,0)+" مقصد در همین حد؛ مسیر شبکه قابل گزارش: "+fm(good,0)+" از "+fm(total,0)+". فاصله مستقیم جای مسیر پیاده نیست.";
 label("adv-reach-in",good);label("adv-reach-out",bad);label("adv-reach-unknown",unknown);
 $("adv-reach-title").textContent=RAW.title||"دسترسی مدل‌شدهٔ ونک";$("adv-reach-caption").textContent="هندسهٔ واقعی شبکه و مقصدهای ثبت‌شده";
 $("adv-reach-source").textContent=typeof RAW.provenance==="string"?RAW.provenance:("برداشت "+RAW.provenance.osm_timestamp_utc+"؛ محدوده نامزدهای آموزشی ۸۰۰ متر، برداشت شبکه ۱۳۰۰ متر. SHA256: "+RAW.provenance.raw_sha256+"؛ "+(RAW.provenance.notes||[]).join(" "));
 $("adv-reach-bar").replaceChildren(...[good,bad,unknown].map((c,i)=>{const n=make("i");n.style.width=(total?100*c/total:0)+"%";n.title=fm(c,0);return n}));
 const sorted=[...rows].sort((a,b)=>(a.r.network_m??Infinity)-(b.r.network_m??Infinity));
 $("adv-reach-list").replaceChildren(...sorted.map(x=>{let row=make("div","adv-record");let a=make("div");a.append(make("b","",name(x.r)),make("span","",categoryLabel(x.r)));let st=make("span","adv-status",x.status==="inside"?"داخل آستانه":x.status==="outside"?"خارج از آستانه":"نیاز بررسی");st.dataset.kind=x.status==="inside"?"match":x.status==="outside"?"fail":"unknown";row.append(a,make("span","",x.r.network_m==null?"نامعین":fm(x.r.network_m)+" متر"),st);return row}));
 const con=$("adv-reach-conclusion");con.replaceChildren(make("strong","",fm(good,0)+" از "+fm(total,0)+" مقصد در آستانهٔ انتخابی قابل گزارش‌اند."),document.createTextNode(fm(bad,0)+" مقصد دارای مسیر بیش از آستانه‌اند و "+fm(unknown,0)+" مقصد به دلیل مسیر نامعین یا اتصال بیش از حد انتخاب‌شده نیازمند بررسی‌اند. این شمارش عوارض آموزشی نام‌دار/منتخب ثبت‌شده است، نه شمار مؤسسات یکتا، کل خدمات یا دسترسی واقعی جمعیت."));
 drawReach(rows);state.reach={source:RAW.provenance||RAW.source,origin:RAW.origin,threshold_m:threshold,snap_m:snap,policy,category:cat,include_unnamed_archive:includeArchive,counts:{inside:good,outside:bad,unknown,total},direct_within_threshold:direct,records:rows};
}
if(RAW&&Array.isArray(RAW.records)){const cats=[...new Set(RAW.records.map(category))];cats.forEach(c=>{const o=make("option","",categoryLabel(RAW.records.find(r=>category(r)===c)));o.value=c;$("adv-reach-category").append(o)})}
["adv-reach-threshold","adv-reach-category","adv-reach-snap","adv-reach-policy","adv-reach-archive"].forEach(id=>$(id).addEventListener("input",calcReach));
$("adv-export-reach").onclick=()=>{if(state.reach)download("Urban-Copilot-Vanak-access.json",state.reach)};
calcPak();if(RAW)calcReach();
})();
