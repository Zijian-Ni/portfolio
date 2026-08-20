/* AURORA SKIN · Theme C「棱镜极光 / Refraction」 — portfolio effects
   Injects: aurora mesh, film grain, cursor spotlight, iridescent rings.
   Additive only — existing particles/animations keep running (dimmed). */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function layer(cls, parent) {
    if (document.querySelector('.' + cls)) return null;
    var el = document.createElement('div');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    (parent || document.body).prepend(el);
    return el;
  }

  function rings(root) {
    var sel = '.project-card, .tech-card, .rm-card, .principle, .interest-card';
    root.querySelectorAll(sel).forEach(function (card) {
      if (card.querySelector(':scope > .c2-ring')) return;
      var r = document.createElement('span');
      r.className = 'c2-ring';
      r.setAttribute('aria-hidden', 'true');
      card.appendChild(r);
    });
  }

  function boot() {
    layer('c2-mesh');
    layer('c2-grain');
    var spot = layer('c2-spot');
    rings(document);

    if (spot && !reduced && window.matchMedia('(hover: hover)').matches) {
      var raf = null;
      window.addEventListener('mousemove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          spot.style.setProperty('--mx', e.clientX + 'px');
          spot.style.setProperty('--my', e.clientY + 'px');
          raf = null;
        });
      }, { passive: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
