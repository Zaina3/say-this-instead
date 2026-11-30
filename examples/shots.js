// Screenshot harness. It only runs when the page is opened with ?shot=<component>.
// It performs the same user actions on before.html and after.html, then tells
// shots.mjs which part of the page to capture, so each pair of images differs
// only by what the prompt changed.
(function () {
  var shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return;
  var $ = function (id) { return document.getElementById(id); };
  var type = function (el, text) {
    el.focus();
    text.split('').forEach(function (ch) {
      el.value += ch;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
  };
  var leave = function (el) {
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.blur();
  };
  var card = function (id) { return $(id).closest('.card'); };
  var listBox = function () { return $('list').parentNode; };

  // A still frame should show where each transition ends, not a moment halfway through.
  var still = document.createElement('style');
  still.textContent = '*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important}';
  document.head.appendChild(still);
  // Headless Chrome refuses clipboard writes from an unfocused page. Stand in a
  // clipboard that accepts them, as a real browser does after a real click.
  try {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: function () { return Promise.resolve(); } }, configurable: true
    });
  } catch (e) {}
  window.alert = function () {};
  window.confirm = function () { return false; };

  // Each component: the actions to perform, then the elements to capture.
  var SHOTS = {
    'header': function () { return [document.querySelector('header')]; },
    'stats': function () { return [$('stat-open').parentNode.parentNode]; },
    'task-row': function () { return [document.querySelector('#list .task, #list li')]; },
    'search': function () { type($('search'), 'des'); return [listBox()]; },
    'empty-state': function () { $('tab-archived').click(); return [listBox()]; },
    'validation': function () { type($('email'), 'maya@studio'); leave($('email')); return [card('email')]; },
    // shots.mjs presses the real Tab key twice for this one, so focus lands on the New task button.
    'focus': function () { return [document.querySelector('header')]; },
    'payment': function () {
      type($('card'), '4242424242424242'); leave($('card'));
      $('pay-btn').click();
      return [card('card')];
    },
    'settings': function () { return [card('set-digest')]; },
    'copy': function () { $('copy').click(); return [card('key')]; },
    'offline': function () {
      window.dispatchEvent(new Event('offline'));
      return [$('net-banner'), document.querySelector('header')];
    }
  };

  setTimeout(function () {
    var els = (SHOTS[shot] || function () { return []; })();
    // Let debounced search, validation and button states settle, then report the area.
    setTimeout(function () {
      var x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0;
      els.forEach(function (el) {
        if (!el) return;
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top);
        x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom);
      });
      var pad = 8;
      window.__clip = {
        x: Math.max(0, x0 - pad) + scrollX, y: Math.max(0, y0 - pad) + scrollY,
        width: Math.min(innerWidth, x1 + pad) - Math.max(0, x0 - pad),
        height: y1 - y0 + pad + Math.min(pad, y0)
      };
    }, 600);
  }, 100);
})();
