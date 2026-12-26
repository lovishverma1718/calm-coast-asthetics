(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Header line and mobile booking bar
  var header = $('.header'), bar = $('.bookbar');
  function onScroll() {
    header.classList.toggle('stuck', scrollY > 8);
    if (bar) bar.classList.toggle('show', scrollY > innerHeight * 0.7);
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var btn = $('.menu-btn'), nav = $('.nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    $('span', btn).textContent = open ? 'Close' : 'Menu';
    document.body.style.overflow = open ? 'hidden' : '';
  }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });
  matchMedia('(min-width: 861px)').addEventListener('change', function () { setMenu(false); });

  // Concern finder (tabs)
  var tabs = $$('.concerns [role=tab]');
  function pick(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      pick(t);
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (innerWidth <= 860) panel.scrollIntoView({ block: 'nearest' });
    });
    t.addEventListener('keydown', function (e) {
      var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  // Treatment index highlights the section in view
  var links = $$('.index nav a');
  if (links.length) {
    var strip = $('.index nav');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.hash === '#' + e.target.id;
          a.classList.toggle('on', on);
          if (on) strip.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    $$('.treat').forEach(function (t) { io.observe(t); });
  }

  // Contact form: the site has no server, so this opens a ready-written email
  var form = $('#enquiry');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var body = f.message.value + '\n\n' + f.name.value + (f.phone.value ? '\n' + f.phone.value : '');
    location.href = 'mailto:calmcoastaesthetics@gmail.com?subject=' +
      encodeURIComponent('Website enquiry: ' + f.topic.value) + '&body=' + encodeURIComponent(body);
    $('#form-note').textContent = 'Your email app should now be open with the message ready to send. If nothing opened, text or call 778-927-0797.';
  });
})();
