/* Swaps the LOGIN link for an account icon when the customer is logged in.
   Add <script src="auth-ui.js"></script> before </body> on every page. */
(function () {
  var KEY = 'sb-tujeeiwqnntsrtkjcodq-auth-token';
  var loggedIn = false;
  try { var s = JSON.parse(localStorage.getItem(KEY)); loggedIn = !!(s && (s.access_token || s.currentSession)); } catch (e) {}
  if (!loggedIn) return;

  var links = document.querySelectorAll('header a[href^="log.html"]');
  links.forEach(function (old) {
    var a = document.createElement('a');
    a.href = 'account.html';
    a.className = 'cart-btn';
    a.setAttribute('aria-label', 'My account');
    a.title = 'My account';
    a.style.background = 'transparent';
    a.style.color = 'inherit';
    a.innerHTML = '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>';
    old.style.display = 'none';
    old.parentNode.insertBefore(a, old);
  });
})();
