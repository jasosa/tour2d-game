// Offline copy of the hosted game. The build replaces both constants, see vite.config.ts.
const version='b03062c40f98'
const files=["./","assets/index-BMCsRBYq.css","assets/index-BrrfNsQC.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","manifest.webmanifest"]

// One origin can host several sites, so only touch caches of this folder.
const family='tour2d:'+self.registration.scope+':'
const current=family+version

// Take over as soon as the download is complete. The page loads the whole game at the start and keeps
// running the version it has, so an update shows at the next launch and never touches a race.
self.addEventListener('install',e=>e.waitUntil(
  caches.open(current).then(cache=>cache.addAll(files.map(file=>new Request(file,{cache:'reload'}))))
    .then(()=>self.skipWaiting())))

self.addEventListener('activate',e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key.startsWith(family) && key!==current).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim())))

self.addEventListener('fetch',e=>{
  const {request}=e
  if(request.method!=='GET' || !request.url.startsWith(self.registration.scope)) return
  e.respondWith(caches.open(current)
    .then(cache=>cache.match(request.mode==='navigate'?'./':request,{ignoreSearch:true}))
    .then(hit=>hit??fetch(request)))
})
