// Screenshot harness. It only runs when the page is opened with ?shot=1 or ?shot=2.
// It performs the same user actions on before.html and after.html so the two
// screenshots differ only by what the prompt changed.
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

  setTimeout(function () {
    if (shot === '1') {
      // Search, leave an invalid email, type a card, copy the key, pay, lose the connection.
      type($('search'), 'des');
      type($('email'), 'maya@studio'); leave($('email'));
      type($('card'), '4242424242424242'); leave($('card'));
      $('copy').click();
      $('pay-btn').click();
      window.dispatchEvent(new Event('offline'));
    }
    if (shot === '2') {
      // Open the empty Archived tab, then move focus with the keyboard.
      $('tab-archived').click();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
      $('invite-btn').focus();
    }
  }, 100);
})();
