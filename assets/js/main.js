(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) document.documentElement.classList.add('js');

  var revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealNodes.forEach(function (node) { io.observe(node); });
  } else {
    revealNodes.forEach(function (node) { node.classList.add('in'); });
  }

  var navContainer = document.querySelector('.site-nav .container');
  var navLinks = document.querySelector('.site-nav .nav-links');
  if (navContainer && navLinks) {
    var burger = document.createElement('button');
    burger.className = 'nav-burger';
    burger.type = 'button';
    burger.setAttribute('aria-label', 'Menu');
    burger.setAttribute('aria-expanded', 'false');
    burger.innerHTML = '<span class="bar b1"></span><span class="bar b2"></span><span class="bar b3"></span>';
    navContainer.appendChild(burger);

    var overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    var overlayList = navLinks.cloneNode(true);
    overlayList.className = 'overlay-links';
    overlay.appendChild(overlayList);
    document.body.appendChild(overlay);

    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    overlay.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        document.body.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var typeTarget = document.querySelector('[data-typewriter]');
  if (typeTarget && !reduceMotion) {
    var fullHTML = typeTarget.innerHTML;
    var fullText = (typeTarget.textContent || '').replace(/\s+/g, ' ').trim();
    typeTarget.style.minHeight = typeTarget.offsetHeight + 'px';
    typeTarget.textContent = '';
    var caret = document.createElement('span');
    caret.className = 'type-caret';
    typeTarget.appendChild(caret);
    var typed = 0;
    window.setTimeout(function () {
      var typeInterval = window.setInterval(function () {
        typed += 1;
        typeTarget.textContent = fullText.slice(0, typed);
        if (typed >= fullText.length) {
          window.clearInterval(typeInterval);
          typeTarget.innerHTML = fullHTML;
        } else {
          typeTarget.appendChild(caret);
        }
      }, 12);
    }, 600);
  }

  var pills = document.querySelector('.hero-pills');
  if (pills) {
    window.setTimeout(function () { pills.classList.add('in'); }, reduceMotion ? 0 : 400);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      if (navigator.clipboard && value) {
        navigator.clipboard.writeText(value).then(function () {
          btn.classList.add('copied');
          window.setTimeout(function () { btn.classList.remove('copied'); }, 1500);
        });
      }
    });
  });

  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.glass-card'));
    if (cards.length) {
      var glowState = cards.map(function (el) {
        return { el: el, current: 0, target: 0, active: 0 };
      });
      var glowFrame = null;
      var PROXIMITY = 64;
      var INACTIVE_ZONE = 0.5;

      var glowTick = function () {
        var busy = false;
        for (var i = 0; i < glowState.length; i++) {
          var s = glowState[i];
          var diff = ((s.target - s.current + 180) % 360 + 360) % 360 - 180;
          if (Math.abs(diff) > 0.5) {
            s.current += diff * 0.1;
            busy = true;
          }
          s.el.style.setProperty('--start', String(s.current));
          s.el.style.setProperty('--active', String(s.active));
        }
        glowFrame = busy ? requestAnimationFrame(glowTick) : null;
      };

      document.addEventListener('pointermove', function (e) {
        for (var i = 0; i < glowState.length; i++) {
          var s = glowState[i];
          var r = s.el.getBoundingClientRect();
          if (r.width === 0) continue;
          var cx = r.left + r.width * 0.5;
          var cy = r.top + r.height * 0.5;
          var inactiveRadius = 0.5 * Math.min(r.width, r.height) * INACTIVE_ZONE;
          var distance = Math.hypot(e.clientX - cx, e.clientY - cy);
          var inside =
            e.clientX > r.left - PROXIMITY && e.clientX < r.right + PROXIMITY &&
            e.clientY > r.top - PROXIMITY && e.clientY < r.bottom + PROXIMITY;
          s.active = inside && distance > inactiveRadius ? 1 : 0;
          if (s.active) {
            s.target = (180 * Math.atan2(e.clientY - cy, e.clientX - cx)) / Math.PI + 90;
          }
        }
        if (!glowFrame) glowFrame = requestAnimationFrame(glowTick);
      }, { passive: true });
    }
  }

  var canvas = document.getElementById('signal-field');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var width = 0;
  var height = 0;
  var running = false;
  var lastFrame = 0;
  var FRAME_INTERVAL = 1000 / 30;
  var LINK_DIST = 150;

  function resize() {
    var rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }

  function seed() {
    var count = Math.max(30, Math.min(80, Math.floor((width * height) / 19000)));
    particles = [];
    for (var i = 0; i < count; i++) {
      var bright = Math.random() < 0.3;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: bright ? 1.6 : 1.1,
        bright: bright
      });
    }
  }

  function step(now) {
    if (!running) return;
    requestAnimationFrame(step);
    if (now - lastFrame < FRAME_INTERVAL) return;
    lastFrame = now;

    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;
    }

    ctx.lineWidth = 1;
    for (var a = 0; a < particles.length; a++) {
      for (var b = a + 1; b < particles.length; b++) {
        var dx = particles[a].x - particles[b].x;
        var dy = particles[a].y - particles[b].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          var alpha = (1 - dist / LINK_DIST) * 0.17;
          ctx.strokeStyle = 'rgba(111, 135, 156, ' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }

    for (var j = 0; j < particles.length; j++) {
      var q = particles[j];
      ctx.beginPath();
      ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      ctx.fillStyle = q.bright ? 'rgba(0, 212, 255, 0.85)' : 'rgba(111, 135, 156, 0.55)';
      ctx.fill();
    }
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    for (var j = 0; j < particles.length; j++) {
      var q = particles[j];
      ctx.beginPath();
      ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
      ctx.fillStyle = q.bright ? 'rgba(0, 212, 255, 0.85)' : 'rgba(111, 135, 156, 0.55)';
      ctx.fill();
    }
  }

  resize();
  window.addEventListener('resize', resize);

  if (reduceMotion) {
    drawStatic();
    return;
  }

  var scrubX = null;
  window.addEventListener('pointermove', function (e) {
    if (scrubX === null) { scrubX = e.clientX; return; }
    var dx = e.clientX - scrubX;
    scrubX = e.clientX;
    var shift = (dx / window.innerWidth) * 0.8 * width * 0.35;
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += shift * (p.bright ? 1.4 : 0.8);
    }
  }, { passive: true });

  var fieldObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting && !running) {
        running = true;
        requestAnimationFrame(step);
      } else if (!entry.isIntersecting) {
        running = false;
      }
    });
  }, { threshold: 0.05 });
  fieldObserver.observe(canvas);
})();
