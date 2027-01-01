// يستقبل الإشعارات حتى والموقع مقفل. لا يخزّن صفحات، عشان التحديثات توصل مباشرة
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};
  try{const p=e.data.json();d=p.data||p.notification||p;}catch(_){}
  e.waitUntil(self.registration.showNotification(d.title||'TecPharmacy',{
    body:d.body||'عندك تحديث جديد',tag:d.tag||undefined,renotify:!!d.tag,
    icon:'icon-192.png',badge:'icon-192.png',dir:'rtl',lang:'ar'
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=new URL('TecPharmacy.html',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    const w=l.find(c=>c.url.startsWith(url));
    return w?w.focus():self.clients.openWindow(url);
  }));
});
