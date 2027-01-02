self.addEventListener('fetch',e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request,e.request.url.startsWith(self.location.origin)?{cache:'no-cache'}:{}).then(r=>{const x=r.clone();caches.open('jl').then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request)))})

// إشعارات الموبايل: بنجيب نص آخر إشعار من Firestore
self.window=self;try{importScripts('firebase-config.js')}catch{}
self.addEventListener('push',e=>e.waitUntil((async()=>{let body='عندك إشعار جديد';try{const f=self.firebaseConfig;const r=await fetch(`https://firestore.googleapis.com/v1/projects/${f.projectId}/databases/(default)/documents/notices?orderBy=at%20desc&pageSize=1&key=${f.apiKey}`,{cache:'no-store'});body=(await r.json()).documents[0].fields.text.stringValue}catch{}
await self.registration.showNotification('Jesus Love',{body,icon:'icon.png',dir:'rtl',lang:'ar',tag:'jl-notice',renotify:true})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL('./?n=1',self.registration.scope).href;
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.startsWith(self.registration.scope));return w?w.navigate(url).then(c=>(c||w).focus()).catch(()=>w.focus()):clients.openWindow(url)}))});
