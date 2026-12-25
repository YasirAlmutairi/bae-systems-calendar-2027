"use strict";
const CACHE="bae-calendar-app-v13-1";
const SHELL=["./","style.css?v=13.1","dashboard-core.js?v=13.0","calendar-data.js?v=13.0","appointments-core.js?v=13.0","calendar.js?v=13.0","manifest.webmanifest","app-icon-180.png","app-icon-192.png","app-icon-512.png","calendar-art.webp"];
const PATHS=new Set(SHELL.map(path=>new URL(path,self.registration.scope).pathname));
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(path=>new URL(path,self.registration.scope).href))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(x=>x.startsWith("bae-calendar-app-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||!PATHS.has(url.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),key=req.mode==="navigate"?self.registration.scope:req;
  try{const response=await fetch(req);if(response.ok&&response.type!=="opaque"){await cache.put(key,response.clone());return response}return (await cache.match(key))||response}
  catch(error){const saved=await cache.match(key);if(saved)return saved;throw error}
 })());
});
