// 機器管理台帳 アプリ版：オフラインで動かすためのキャッシュ
const V='kikidaicho-v21';
const CORE=['./','index.html','manifest.webmanifest','lib/JsBarcode.code128.min.js','lib/qrcode.js','lib/zxing.min.js','lib/pdf.min.js','lib/pdf.worker.min.js','docs/TE-300_manual.pdf','docs/TE-300_catalog.pdf','docs/2025-10_quote_OR-ESU-002.pdf','docs/2025-10_report_OR-ESU-002.pdf','docs/2026-12_quote_OR-ESU-002.pdf','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // 画面本体は「ネット優先、つながらなければ保存分」：更新をすぐ反映しつつオフラインでも開ける
 if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
 // フォントとライブラリは「保存分優先」
 if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))}
});
