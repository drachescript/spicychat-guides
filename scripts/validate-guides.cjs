#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
function walk(dir){let a=[];for(const f of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){const p=path.posix.join(dir,f.name);if(f.isDirectory())a.push(...walk(p));else a.push(p);}return a;}
const js=walk("assets").filter(p=>p.endsWith(".js"));
for(const p of js)new vm.Script(read(p),{filename:p});
const env={window:{}};vm.runInNewContext(read("assets/catalog.js"),env);
const catalog=env.window.GUIDES;if(!Array.isArray(catalog))throw Error("catalog missing");
const ids=new Set();
function catalogTarget(g){
  if(typeof g.pageUrl!=="string" || !g.pageUrl.startsWith("/") || g.pageUrl.startsWith("//"))throw Error("invalid local page URL "+g.id);
  const raw=g.pageUrl.split(/[?#]/,1)[0];
  let decoded;
  try{decoded=decodeURIComponent(raw);}catch{throw Error("invalid URL encoding "+g.id);}
  if(decoded.includes("\\") || decoded.includes("\0") || decoded.split("/").some(part=>part===".."||part==="."))throw Error("unsafe catalog path "+g.id);
  const rel=decoded.replace(/^\/+/, "");
  const target=path.resolve(root,rel,raw.endsWith("/")?"index.html":"");
  if(!target.startsWith(root+path.sep))throw Error("catalog path outside site "+g.id);
  if(!fs.existsSync(target)||!fs.statSync(target).isFile())throw Error("missing catalog target "+g.id+": "+decoded);
  return target;
}
for(const g of catalog){
  if(ids.has(g.id))throw Error("duplicate id "+g.id);
  ids.add(g.id);
  catalogTarget(g);
}
for(const g of catalog)for(const id of g.relatedIds||[])if(!ids.has(id))throw Error("unknown related guide "+g.id+": "+id);
const favicon="https://spicychatqol.drache.uk/assets/icons/full_icon.jpg";
const html=walk(".").filter(p=>p.endsWith(".html"));
for(const p of html)if(!read(p).includes('rel="icon" type="image/jpeg" href="'+favicon+'"'))throw Error("missing favicon "+p);
for(const [id,route] of [["dragonscript-qol","qol"],["archive-guide","archive"]]){const p=read(route+"/index.html");if(!p.includes('window.GUIDE_ID="'+id+'"'))throw Error("wrong guide ID "+id);if(!p.includes('class="article-body"'))throw Error("missing static fallback "+id);}
console.log("Guide site checks passed:",js.length,"scripts,",html.length,"pages,",catalog.length,"guides.");
