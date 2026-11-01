(function(){
  document.documentElement.classList.add('js-ready');
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Loader ----------
  window.addEventListener('load', function(){
    setTimeout(function(){
      document.getElementById('loader').classList.add('hidden');
    }, prefersReducedMotion ? 0 : 2000);
  });

  // ---------- Mobile nav ----------
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', function(){
    var isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
  navLinks.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    });
  });

  // ---------- Smooth scroll ----------
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      var targetId = link.getAttribute('href');
      var target = document.querySelector(targetId);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior: prefersReducedMotion ? 'auto' : 'smooth', block:'start'});
      }
    });
  });

  // ---------- Particle network canvas ----------
  var canvas = document.getElementById('particle-canvas');
  var ctx = canvas.getContext('2d');
  var w, h, particles = [];
  var colors = ['#5b3df5', '#ff3e9a', '#2fe4ff', '#ffb648'];

  function hexToRgba(hex, alpha){
    var r = parseInt(hex.slice(1,3),16);
    var g = parseInt(hex.slice(3,5),16);
    var b = parseInt(hex.slice(5,7),16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function resizeCanvas(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function initParticles(){
    particles = [];
    var count = Math.min(95, Math.floor((w*h)/16000));
    for(var i=0;i<count;i++){
      particles.push({
        x: Math.random()*w,
        y: Math.random()*h,
        vx: (Math.random()-0.5)*0.35,
        vy: (Math.random()-0.5)*0.35,
        r: Math.random()*1.8+1,
        color: colors[Math.floor(Math.random()*colors.length)]
      });
    }
  }

  resizeCanvas();
  initParticles();
  window.addEventListener('resize', function(){
    resizeCanvas();
    initParticles();
  });

  function loop(){
    ctx.clearRect(0,0,w,h);
    for(var i=0;i<particles.length;i++){
      var p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0 || p.x > w) p.vx *= -1;
      if(p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for(var j=i+1;j<particles.length;j++){
        var q = particles[j];
        var dx = p.x - q.x, dy = p.y - q.y;
        var dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 125){
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = hexToRgba(p.color, (1 - dist/125) * 0.22);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(loop);
  }
  if (!prefersReducedMotion) loop();

  // ---------- Scroll reveal ----------
  var revealTargets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold:0.15});
    revealTargets.forEach(function(el){
      el.classList.add('will-reveal');
      revealObserver.observe(el);
    });
  }


})();
