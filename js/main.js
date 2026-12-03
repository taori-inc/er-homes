(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('gnav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    });
  }

  // Hero slider (fade)
  var hero = document.querySelector('.hero');
  if (hero) {
    var slides = hero.querySelectorAll('.slide');
    var dotsWrap = hero.querySelector('.hero-dots');
    var cur = 0, timer = null;
    var dots = [];
    slides.forEach(function (_, i) {
      var d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('aria-label', (i + 1) + '枚目のバナーを表示');
      d.addEventListener('click', function () { go(i); restart(); });
      dotsWrap.appendChild(d);
      dots.push(d);
    });
    function go(n) {
      slides[cur].classList.remove('is-active');
      dots[cur].removeAttribute('aria-current');
      cur = (n + slides.length) % slides.length;
      slides[cur].classList.add('is-active');
      dots[cur].setAttribute('aria-current', 'true');
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(function () { go(cur + 1); }, 5000);
    }
    hero.querySelector('.prev').addEventListener('click', function () { go(cur - 1); restart(); });
    hero.querySelector('.next').addEventListener('click', function () { go(cur + 1); restart(); });
    dots[0].setAttribute('aria-current', 'true');
    restart();

    function fit() {
      var s = Math.min(1, hero.clientWidth / 1024);
      hero.style.setProperty('--s', s);
      hero.style.setProperty('--hh', Math.round(410 * s) + 'px');
    }
    window.addEventListener('resize', fit);
    fit();
  }

  // Property tabs
  document.querySelectorAll('.tabs').forEach(function (list) {
    var tabs = list.querySelectorAll('.tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
        });
      });
    });
  });
})();
