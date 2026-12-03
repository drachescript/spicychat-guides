(function(){
const g=window.GUIDES||[];
// Remove legacy generic review-status banners on section hubs; retain specific content warnings.
document.querySelectorAll('.wip-banner').forEach(n=>{if(/^(about these guides|guide status):/i.test(n.textContent.trim()))n.remove();});
const nav=document.querySelector(".topbar nav.links");

const projectHome="https://spicychat.drache.uk/";
if(nav){
 const guidesHome=nav.querySelector('a[href="/"]');
 if(guidesHome&&guidesHome.textContent.trim()==="Home")guidesHome.textContent="Guides Home";
 if(!nav.querySelector('a[href="'+projectHome+'"]')){
  const link=document.createElement("a");link.href=projectHome;link.textContent="Go to home";link.className="project-home-link";link.title="DragonScript SpicyChat project homepage";nav.appendChild(link);
 }
}
if(!document.querySelector(".project-footer")){
 const footer=document.createElement("footer");footer.className="project-footer";
 const wrap=document.createElement("div");wrap.className="wrap";
 const link=document.createElement("a");link.href=projectHome;link.textContent="See all projects";
 wrap.appendChild(link);footer.appendChild(wrap);document.body.appendChild(footer);
}

if(nav){
 for(const [label,url] of [["Find Help","/troubleshooting/"],["Start Here","/start/"]]){
  if(!nav.querySelector('a[href="'+url+'"]')){const a=document.createElement("a");a.href=url;a.textContent=label;nav.insertBefore(a,nav.firstChild);}
 }
}

if(nav&&!nav.querySelector('a[href="/qol/"]')){
 const a=document.createElement("a");a.href="/qol/";a.textContent="QoL";
 const before=nav.querySelector('a[href="/group/"]');nav.insertBefore(a,before||null);
}
if(nav&&!nav.querySelector('a[href="/archive/"]')){
 const a=document.createElement("a");a.href="/archive/";a.textContent="Archive";
 const before=nav.querySelector('a[href="/guides/"]');nav.insertBefore(a,before||null);
}

if(nav&&!nav.querySelector('a[href="/creator-tools/"]')){const a=document.createElement("a");a.href="/creator-tools/";a.textContent="Creator Tools";const before=nav.querySelector('a[href="/guides/"]');nav.insertBefore(a,before||null);}
const e=s=>String(s??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const sectionName=s=>({bots:"Bots",persona:"Personas",lorebook:"Lorebooks",group:"Group / Multi-Character",rulebook:"Rulebooks",qol:"DragonScript QoL",archive:"SpicyChat Archive",sct:"Creator Tools",llm:"LLM Guides"}[s]||s);
const card=x=>{
 const href=x.pageUrl||"#";
 const review=x.lastReviewed?'<div class="meta">Content reviewed '+e(x.lastReviewed)+'</div>':"";
 return '<article class="card guide-card"><a class="card-click" href="'+e(href)+'" aria-label="Open '+e(x.title)+'"></a><div class="badges"><span class="badge '+(x.kind==="llm"?"llm":"community")+'">'+e(x.label||"Guide")+'</span></div><h3>'+e(x.title)+'</h3><p>'+e(x.desc||"")+'</p><div class="meta">'+e(sectionName(x.section))+(x.subsection?' · '+e(x.subsection):'')+'</div>'+review+'<span class="read-label">open guide →</span></article>';
};
const mount=(selector,items)=>{const n=document.querySelector(selector);if(n)n.innerHTML=items.map(card).join("")};
mount("[data-all]",g);
mount("[data-llm]",g.filter(x=>x.section==="llm"));
document.querySelectorAll("[data-guide-groups]").forEach(root=>{
 const section=root.dataset.guideGroups;
 const items=g.filter(x=>x.section===section);
 const order=[];items.forEach(x=>{if(!order.includes(x.subsection||"Guides"))order.push(x.subsection||"Guides")});
 root.innerHTML=order.map(name=>'<section class="guide-group"><div class="section-head compact"><div><span class="eyebrow">'+e(name)+'</span><h2>'+e(name)+'</h2></div></div><div class="grid">'+items.filter(x=>(x.subsection||"Guides")===name).map(card).join("")+'</div></section>').join("");
});
document.querySelectorAll("[data-total]").forEach(n=>n.textContent=g.filter(x=>x.kind!=="llm").length);
document.querySelectorAll("[data-section-count]").forEach(n=>n.textContent=g.filter(x=>x.section===n.dataset.sectionCount).length);
const q=document.querySelector("[data-search]"),f=document.querySelector("[data-filter]"),a=document.querySelector("[data-all]"),note=document.querySelector("[data-note]");
function refresh(){if(!a)return;const s=(q?.value||"").trim().toLowerCase(),v=f?.value||"all";const z=g.filter(x=>(v==="all"||x.section===v||x.subsection===v)&&(!s||[x.title,x.desc,x.section,x.subsection].join(" ").toLowerCase().includes(s)));a.innerHTML=z.map(card).join("")||'<div class="notice">nothing matched that search.</div>';if(note)note.textContent="showing "+z.length+" of "+g.length+" guides."}
q?.addEventListener("input",refresh);f?.addEventListener("change",refresh);refresh();
const ref=document.querySelector("[data-reference]");
if(ref){
 const all=[]; const seen=new Set();
 g.forEach(x=>(x.sources||[]).forEach(s=>{if(!seen.has(s.url)){seen.add(s.url);all.push({title:s.title,url:s.url,section:x.section,sourceKind:s.url.startsWith("https://docs.spicychat.ai/")?"official":s.url.startsWith("/llm/originals/")?"llm":s.url.includes("discord.com/channels/")?"discord":"project"})}}));
 ref.innerHTML=all.map(s=>'<a class="reference-card" href="'+e(s.url)+'" target="_blank" rel="noopener"><span class="badge community">'+(s.sourceKind==="official"?"Official docs":s.sourceKind==="llm"?"Hunter LLM guide":s.sourceKind==="discord"?"Discord source":"Source")+'</span><strong>'+e(s.title)+'</strong><small>'+e(sectionName(s.section))+' · '+(s.sourceKind==="official"?"documentation":s.sourceKind==="llm"?"original file":s.sourceKind==="discord"?"original thread":"reference")+' ↗</small></a>').join("");
}
})();