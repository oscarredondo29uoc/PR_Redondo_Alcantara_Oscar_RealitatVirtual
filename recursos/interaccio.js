/* ==========================================================================
   Fitxer: recursos/interaccio.js
   Assignatura:  Realitat virtual UOC
   Autor: Oscar Redondo Alcántara
   Funcionalitats:
     1. navega: Teletransport entre escenes clic o mirada sostinguda
     2. hotspot-info: Obre/tanca panells informatius des d'icones planes 'i'
     3. limit-moviment: Permet moviment WASD mini zoo) limitat dins l'esfera
   ========================================================================== */
(function () {
  /* 1. Component de navegacio fiable per a portals <a-link> i cartells */
  AFRAME.registerComponent('navega', {
    schema: {
      url: { type: 'string', default: '' }
    },
    init: function () {
      const el = this.el;
      const data = this.data;
      const s = el.getAttribute('scale') || { x: 1, y: 1, z: 1 };
      const base = { x: s.x, y: s.y, z: s.z };

      /* Oculta el text automàtic  que crea el component link d'A-Frame */
      if (el.tagName === 'A-LINK') {
        const amagarNomHtml = function () {
          el.querySelectorAll('[text]').forEach(function (node) {
            node.setAttribute('visible', false);
            node.setAttribute('text', 'value', '');
          });
          if (el.components && el.components.link && el.components.link.textEl) {
            el.components.link.textEl.setAttribute('visible', false);
            el.components.link.textEl.setAttribute('text', 'value', '');
          }
        };

        amagarNomHtml();
        el.addEventListener('loaded', amagarNomHtml);
        el.addEventListener('componentinitialized', function (evt) {
          if (evt.detail && evt.detail.name === 'link') {
            amagarNomHtml();
          }
        });
        setTimeout(amagarNomHtml, 150);
      }

      el.addEventListener('mouseenter', function () {
        el.setAttribute('scale', {
          x: base.x * 1.07,
          y: base.y * 1.07,
          z: base.z * 1.07
        });
      });
      el.addEventListener('mouseleave', function () {
        el.setAttribute('scale', base);
      });
      el.addEventListener('click', function () {
        if (data.url) {
          window.location.href = data.url;
        }
      });
    }
  });

  /* 2. Component per a icones planes 'i'  */
  AFRAME.registerComponent('hotspot-info', {
    schema: {
      target: { type: 'string', default: '' }
    },
    init: function () {
      const el = this.el;
      const targetSelector = this.data.target;
      const s = el.getAttribute('scale') || { x: 1, y: 1, z: 1 };
      const base = { x: s.x, y: s.y, z: s.z };

      el.addEventListener('mouseenter', function () {
        el.setAttribute('scale', {
          x: base.x * 1.12,
          y: base.y * 1.12,
          z: base.z * 1.12
        });
      });
      el.addEventListener('mouseleave', function () {
        el.setAttribute('scale', base);
      });
      el.addEventListener('click', function () {
        if (!targetSelector) return;
        const panel = document.querySelector(targetSelector);
        if (!panel) return;
        const isVisible = panel.getAttribute('visible') === true || panel.getAttribute('visible') === 'true';
        panel.setAttribute('visible', !isVisible);
      });
    }
  });

  /* 3. Limit suau per al moviment WASD  */
  AFRAME.registerComponent('limit-moviment', {
    schema: {
      radi: { type: 'number', default: 2.2 }
    },
    tick: function () {
      const pos = this.el.object3D.position;
      const dist = Math.hypot(pos.x, pos.z);
      if (dist > this.data.radi) {
        const factor = this.data.radi / dist;
        pos.x *= factor;
        pos.z *= factor;
      }
    }
  });



})();