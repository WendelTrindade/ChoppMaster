/* ChoppMaster — service worker do aplicativo instalado.
   Não guarda o sistema em cache: sempre busca a versão mais nova na internet.
   Só mostra um aviso amigável quando o celular está sem internet. */
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).catch(function(){
    return new Response('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ChoppMaster</title></head><body style="margin:0;font-family:Arial,sans-serif;background:#0F2044;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:24px;box-sizing:border-box"><div><div style="font-size:48px">📶</div><h2>Sem internet</h2><p style="color:#CBD5E1">O ChoppMaster precisa de internet. Verifique a conexão e toque em tentar de novo.</p><button onclick="location.reload()" style="margin-top:12px;padding:12px 22px;border:none;border-radius:10px;background:#F59E0B;color:#0F2044;font-weight:800;font-size:15px">Tentar de novo</button></div></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}});
  }));
});
