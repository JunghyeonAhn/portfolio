/* Page templates used at build time. Each function returns an HTML string.
   Runs in the same context as data.js (UI, PROFILE, SKILLS, EXPERIENCE, EDUCATION, PROJECTS, LISTED, PRODUCTS, FLOWS, COLLECT).
   All wording lives in data.js. This file only decides where each piece goes.

   Home:  who and where (hero) > four case studies > career with its projects > products > skills > education > contact
   List:  case studies > other projects > products > what the collected data was used for > contact
   Case:  result, problem, role and tools in one panel > how it works > mockup or screenshots > details > next case > contact */
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pre=l=>l==="en"?"en/":"";
const home=l=>pre(l)||"./";
const projUrl=(l,id)=>`${pre(l)}projects/${id}/`;
const listUrl=l=>`${pre(l)}projects/`;
const ext=' target="_blank" rel="noopener"';
const lis=a=>a.map(x=>`<li>${esc(x)}</li>`).join("");

/* Labels that only exist because of the layout. Everything else comes from UI in data.js. */
const LABEL={ko:{products:"직접 만든 제품",courses:"교육·수료·수상"},en:{products:"Personal products",courses:"Courses and awards"}};

/* ---------- small pieces ---------- */
function steps(p,l){const F=FLOWS[p.id];if(F)return F.map(x=>({k:x[0],tool:x[1],t:l==="ko"?x[4]:x[2],d:l==="ko"?x[5]:x[3]}));return p.flow?p.flow[l].map(t=>({k:"a",tool:"",t,d:""})):[]}
const picture=(src,alt)=>`<img src="assets/project-images/${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const metric=t=>t.m?`<p class="metric"><b>${esc(t.m[0])}</b> <span>${esc(t.m[1])}</span></p>`:"";
const chain=(p,l)=>`<p class="chain" aria-hidden="true">${steps(p,l).slice(0,5).map(x=>`<i class="k-${x.k}">${esc(x.t)}</i>`).join("")}</p>`;
const origin=(p,l)=>{const t=p[l];return `<small>${p.rank?`<em class="rank">${String(p.rank).padStart(2,"0")}</em>`:""}${esc(t.org)} · ${UI[l].cats[p.cat]}${t.status?` · <span class="st">${esc(t.status)}</span>`:""}</small>`};

/* Every way to reach me, in the order a recruiter needs them. The first one is the red button.
   Resume and email appear here on every page as soon as they are set in site.config.json. */
function contactLinks(l){
  return [CONTACT.resume&&[CONTACT.resume,l==="ko"?"이력서 PDF":"Resume PDF",ext],
    CONTACT.email&&["mailto:"+CONTACT.email,CONTACT.email,""],
    [CONTACT.linkedin,"LinkedIn",ext],
    [CONTACT.github,"GitHub",ext]]
    .filter(Boolean).map((x,i)=>`<a class="btn${i?" line":""}" href="${esc(x[0])}"${x[2]}>${esc(x[1])}</a>`).join("");
}
const contactBand=l=>`<section class="band contact" id="contact"><div class="wrap"><h2>${UI[l].contact}</h2><p>${esc(PROFILE[l].contact)}</p><div class="actions">${contactLinks(l)}</div></div></section>`;

/* ---------- header ---------- */
/* "keep" marks the links that stay on phones. English labels are longer, so one fewer fits. */
function header(l,page,other,self){
  const U=UI[l],h=home(l),links=[
    [h+"#work",U.work,""],
    [h+"#experience",U.experience,l==="ko"?"keep":""],
    [listUrl(l),U.projects,"keep"+(page==="home"?"":" on")],
    [h+"#skills",U.skills,""],
    [self+"#contact",U.contact,"keep"]];
  const to=l==="en"?"ko":"en";
  return `<header class="head"><div class="wrap"><a class="brand" href="${h}">${l==="ko"?"안정현":"Junghyeon Ahn"}</a><nav>${links.map(x=>`<a${x[2]?` class="${x[2]}"`:""} href="${x[0]}">${x[1]}</a>`).join("")}<a id="lang" class="keep" hreflang="${to}" lang="${to}" href="${other}" data-lang="${to}">${U.lang}</a></nav></div></header>`;
}

/* ---------- home ---------- */
function hero(l){
  const P=PROFILE[l],ko=l==="ko";
  return `<section class="hero"><div class="wrap hero-g">
<div class="hero-t"><p class="eyebrow">${ko?"안정현 · Junghyeon Ahn":"Junghyeon Ahn · 안정현"}</p><h1>${esc(P.title)}</h1><p class="sum">${esc(P.summary)}</p></div>
<div class="idc"><img class="hero-photo" src="assets/project-images/public/profile.webp" alt="${ko?"안정현 프로필 사진":"Portrait of Junghyeon Ahn"}" width="720" height="900"><ol class="now">${EXPERIENCE[l].slice(0,2).map(e=>`<li><time>${esc(e[2])}</time><b>${esc(e[0])}</b><span>${esc(e[1])}</span></li>`).join("")}</ol></div>
<div class="actions">${contactLinks(l)}</div>
</div></section>`;
}

/* One lead case with its picture, three beside it. All four fit on one desktop screen. */
function cases(l){
  const U=UI[l],[a,...rest]=LISTED.filter(p=>p.featured),img=a.cover||a.images[0],t=a[l];
  return `<section class="band" id="work"><div class="wrap"><h2>${U.work}</h2><div class="cases">
<a class="case-a" href="${projUrl(l,a.id)}"><div class="case-t">${origin(a,l)}${metric(t)}<h3>${esc(t.t)}</h3><p>${esc(t.s)}</p><p class="tags">${esc(a.tools)}</p><span class="more">${U.open} ›</span></div>${img?`<div class="shot">${picture(img,t.t)}</div>`:""}</a>
${rest.map(p=>`<a class="case-b" href="${projUrl(l,p.id)}">${metric(p[l])}<div class="case-t">${origin(p,l)}<h3>${esc(p[l].t)}</h3><p>${esc(p[l].s)}</p>${chain(p,l)}<p class="tags">${esc(p.tools)}</p></div></a>`).join("\n")}
</div></div></section>`;
}

/* Career: the two marketing roles in full with the projects done there, older roles as one line that opens.
   The LG course ran between the two roles, so it gets a line on the timeline as well as its place under education. */
function career(l){
  const U=UI[l],E=EXPERIENCE[l],at=(e,p)=>e[0].startsWith(p[l].org);
  const course=EDUCATION[l].find(e=>/^LG/.test(e[0])),award=EDUCATION[l].find(e=>course&&e[1]===course[0]);
  const between=course?`<a class="job-mid" href="${projUrl(l,"lg-thinq")}"><h3>${esc(course[0])}</h3><span>${esc(award?award[0]:course[1])}</span><time>${esc(course[2])}</time></a>`:"";
  const job=e=>{const own=LISTED.filter(p=>at(e,p)),rest=own.filter(p=>!p.featured);
    return `<article class="job"><div class="job-h"><h3>${esc(e[0])}</h3><p>${esc(e[1])}</p><time>${esc(e[2])}</time></div><div class="job-b"><ul>${lis(e[3])}</ul>${rest.length?`<h4>${rest.length<own.length?U.moreWork:U.projects}</h4><ul class="plinks">${rest.map(p=>`<li><a href="${projUrl(l,p.id)}"><b>${esc(p[l].t)}</b><span>${p[l].m?`<em>${esc(p[l].m[0])}</em> ${esc(p[l].m[1])}`:esc(p[l].status||"")}</span></a></li>`).join("")}</ul>`:""}</div></article>`};
  const old=e=>`<details class="job-old"><summary><h3>${esc(e[0])}</h3><span>${esc(e[1])}</span><time>${esc(e[2])}</time></summary><ul>${lis(e[3])}</ul></details>`;
  return `<section class="band alt" id="experience"><div class="wrap"><h2>${U.experience}</h2><div class="intro">${PROFILE[l].about.map(x=>`<p>${esc(x)}</p>`).join("")}</div>
${job(E[0])}
${between}
${job(E[1])}
${E.slice(2).map(old).join("\n")}
<div class="center" id="more"><a class="btn line" href="${listUrl(l)}">${U.viewProjects}</a></div></div></section>`;
}

/* The picture is the link to the live service. Its address below the picture shows that it opens the site. */
const thumb=(p,l)=>`<a class="thumb" href="${p.link}"${ext} aria-label="${esc(p[l].t)}: ${UI[l].visit}"><img src="assets/project-images/public/thumb-${p.id}.webp" alt="" width="1200" height="630" loading="lazy" decoding="async"><span>${esc(p.link.replace(/^https?:\/\/|\/$/g,""))}</span></a>`;
const products=l=>{const U=UI[l];return `<div class="prods">${PRODUCTS.map(p=>{const t=p[l];return `<article class="prod">${thumb(p,l)}<h3>${esc(t.t)}</h3><p>${esc(t.s)}</p><div class="actions"><a class="btn line" href="${projUrl(l,p.id)}">${U.details}</a></div></article>`}).join("")}</div>`};

/* The degree comes first, courses and awards follow. The LG award links to the project that won it. */
function education(l){
  const U=UI[l],E=EDUCATION[l],isDegree=e=>/대학교|University/.test(e[1]),lg=PROJECTS.find(p=>p.id==="lg-thinq");
  const name=(e,i)=>i===0&&lg?`<a href="${projUrl(l,lg.id)}">${esc(e[0])}</a>`:esc(e[0]);
  return `<section class="band" id="education"><div class="wrap"><h2>${U.education}</h2>
${E.filter(isDegree).map(e=>`<div class="edu"><time>${esc(e[2])}</time><div><h3>${esc(e[0])}</h3><p>${esc(e[1])}</p></div></div>`).join("")}
<div class="edu"><h3 class="edu-l">${LABEL[l].courses}</h3><ul class="certs">${E.filter(e=>!isDegree(e)).map((e,i)=>`<li><b>${name(e,i)}</b><span>${esc(e[1])}</span><time>${esc(e[2])}</time></li>`).join("")}</ul></div></div></section>`;
}

function homeBody(l){
  const U=UI[l];
  return `${hero(l)}
${cases(l)}
${career(l)}
<section class="band" id="product"><div class="wrap"><h2>${LABEL[l].products}</h2>${products(l)}</div></section>
<section class="band alt" id="skills"><div class="wrap"><h2>${U.skills}</h2><dl class="skl">${SKILLS[l].map(s=>`<div><dt>${esc(s[0])}</dt><dd><ul>${lis(s[1])}</ul></dd></div>`).join("")}</dl></div></section>
${education(l)}
${contactBand(l)}`;
}

/* ---------- project list ---------- */
const row=(p,l)=>{const t=p[l];return `<li class="prow" data-cat="${p.cat}"><a href="${projUrl(l,p.id)}">${metric(t)}<div class="prow-t"><h3>${esc(t.t)}</h3><p>${esc(t.s)}</p></div>${origin(p,l)}</a></li>`};

function dataTable(l){
  const C=COLLECT[l],cell=(i,x)=>`<td data-h="${esc(C.head[i])}">${x}</td>`;
  return `<section class="pgroup" id="data"><h2>${esc(C.title)}</h2><p class="lead">${esc(C.lead)}</p><div class="tbl"><table><thead><tr>${C.head.map(x=>`<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${C.rows.map(r=>{const p=PROJECTS.find(p=>p.id===r[3]);
    return `<tr><th scope="row">${esc(r[0])}</th>${cell(1,esc(r[1]))}${cell(2,esc(r[2]))}${cell(3,p?`<a href="${projUrl(l,p.id)}">${esc(p[l].t.split(":")[0])}</a>`:"")}</tr>`}).join("")}</tbody></table></div></section>`;
}

function listBody(l){
  const U=UI[l],cats=["all","automation","crm","data"],group=(title,ps)=>`<section class="pgroup"><h2>${title}</h2><ul class="prows">${ps.map(p=>row(p,l)).join("\n")}</ul></section>`;
  return `<div class="wrap page"><h1>${U.allTitle}</h1><p class="lead">${U.allLead}</p>
<div class="chips" role="group">${cats.map(c=>`<button type="button" data-c="${c}" aria-pressed="${c==="all"}">${c==="all"?U.all:U.cats[c]}</button>`).join("")}</div>
<div id="plist">${group(U.work,LISTED.filter(p=>p.featured)).replace('class="pgroup"','class="pgroup top"')}
${group(U.moreWork,LISTED.filter(p=>!p.featured))}</div>
<section class="pgroup" id="product"><h2>${LABEL[l].products}</h2>${products(l)}</section>
${dataTable(l)}</div>
${contactBand(l)}`;
}

/* ---------- case page ---------- */
/* Every step shows its text at once; site.js only moves a pulse along the line.
   Cases with design diagrams show step names only, because the diagrams carry the detail. */
function flowBox(p,l){
  const S=steps(p,l),U=UI[l],short=!!DIAGRAMS[p.id];if(!S.length)return "";
  const kinds=[...new Set(S.map(x=>x.k))];
  return `<section class="fx${short?" short":""}" style="--n:${S.length}"><h2>${U.flowTitle}</h2>${short?"":`<p class="fx-hint">${U.flowHint}</p>`}<ul class="fx-legend">${kinds.map(k=>`<li class="k-${k}">${U.kinds[k]}</li>`).join("")}</ul>
<ol class="fx-track">${S.map((x,i)=>`<li class="k-${x.k}${i===0?" on":""}"><button type="button"${i===0?' aria-current="step"':""}><span class="no">${i+1}</span><span class="nm">${esc(x.t)}</span></button>${short?"":`<div class="fx-d"><p>${esc(x.d)}</p>${x.tool?`<span class="tool">${esc(x.tool)}</span>`:""}</div>`}</li>`).join("")}<li class="fx-bar" aria-hidden="true"><i class="fx-pkt"></i></li></ol></section>`;
}

/* Design diagrams: small previews only. site.js opens one at a time at full size; without it the link opens the image. */
function diagrams(p,l){
  const D=DIAGRAMS[p.id]&&DIAGRAMS[p.id][l],U=UI[l],src=f=>`assets/project-images/public/${f}.webp`;if(!D)return "";
  return `<section class="dgs" data-close="${U.close}" data-prev="${U.prevDiagram}" data-next="${U.nextDiagram}"><h2>${U.diagrams}</h2><p class="fx-hint">${U.diagramHint}</p><ul>${D.map(([f,t,d,w,h])=>`<li><a href="${src(f)}" data-w="${w}" data-h="${h}" data-alt="${esc(d)}"><img src="${src(f+"-s")}" alt="" width="720" height="540" loading="lazy" decoding="async"><span>${esc(t)}</span></a></li>`).join("")}</ul></section>`;
}

/* The mockup is a full page in a frame, so phones start with it closed (site.js) and open it at its full height. */
const demo=(p,l)=>p.demo?`<details class="demo-d" open><summary><h2>${UI[l].demoTitle}</h2></summary><div class="demo"><iframe src="${p.demo}?lang=${l}" title="${esc(p[l].t)}" loading="lazy"></iframe></div><p class="note">${esc(p[l].demoNote||UI[l].demoNote)}</p></details>`:"";

function nav(p,l){
  const all=[...LISTED,...PRODUCTS],i=all.indexOf(p);if(i<0)return "";
  const a=all[i-1],b=all[i+1];
  return `<nav class="pnav" aria-label="${UI[l].projects}">${a?`<a class="pv" href="${projUrl(l,a.id)}">‹ ${esc(a[l].t)}</a>`:""}${b?`<a class="nx" href="${projUrl(l,b.id)}">${esc(b[l].t)} ›</a>`:""}</nav>`;
}

function detailBody(p,l){
  const U=UI[l],t=p[l];
  return `<div class="wrap page case"><a class="back" href="${listUrl(l)}">‹ ${U.back}</a>
<p class="eyebrow">${esc(t.org)} · ${U.cats[p.cat]}${t.status?` · <span class="st">${esc(t.status)}</span>`:""}</p><h1>${esc(t.t)}</h1><p class="lead">${esc(t.s)}</p>
<div class="brief"><section class="br-r"><h2>${U.result}</h2>${metric(t)}<ul>${lis(t.o)}</ul></section>
<div class="br-f"><section><h2>${U.problem}</h2><p>${esc(t.p)}</p></section><section><h2>${U.role}</h2><p>${esc(t.r)}</p></section><section><h2>${U.tools}</h2><p>${esc(p.tools)}</p></section></div></div>
${p.link?thumb(p,l):""}
${flowBox(p,l)}
${diagrams(p,l)}
${demo(p,l)}
${p.images.length?`<div class="gallery">${p.images.map(i=>`<div class="plate">${picture(i,t.t)}</div>`).join("")}</div>`:""}
${DIAGRAMS[p.id]?`<div class="deep one"><section><h2>${U.key}</h2><ol>${lis(t.d)}</ol></section><details class="more-d"><summary><h2>${U.build}</h2></summary><ul>${lis(t.b)}</ul></details></div>`:`<div class="deep"><section><h2>${U.build}</h2><ul>${lis(t.b)}</ul></section>${t.d?`<section><h2>${U.key}</h2><ol>${lis(t.d)}</ol></section>`:""}</div>`}
${t.sub?`<a class="subcase" href="${projUrl(l,t.sub.id)}"><small>${l==="ko"?"하위 사례":"Sub-case"}</small><h2>${esc(t.sub.t)}</h2><p>${esc(t.sub.s)}</p><span class="more">${U.open} ›</span></a>`:""}
${nav(p,l)}</div>
${contactBand(l)}`;
}

module.exports={esc,pre,projUrl,listUrl,steps,header,homeBody,listBody,detailBody};
