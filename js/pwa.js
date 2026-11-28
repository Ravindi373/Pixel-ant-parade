/* PWA: service worker registration + install button */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var w = reg.installing;
          if (!w) return;
          w.addEventListener('statechange', function () {
            if (w.state === 'installed' && navigator.serviceWorker.controller) {
              var m = document.getElementById('msg');
              if (m) m.textContent = 'Update ready. Reload to play the new version.';
            }
          });
        });
      }).catch(function (e) { console.warn('Service worker failed:', e); });
    });
  }

  var box = document.getElementById('pwa'), btn = document.getElementById('inst'),
      ios = document.getElementById('ios'), deferred = null;
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) return;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e; box.hidden = false;
  });
  btn.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; box.hidden = true; });
  });
  window.addEventListener('appinstalled', function () { box.hidden = true; });

  // iOS Safari has no install prompt, so show a short hint instead.
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
    box.hidden = false; btn.hidden = true; ios.hidden = false;
  }
})();
