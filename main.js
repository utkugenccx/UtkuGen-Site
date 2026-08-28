// mobile nav toggle
(function(){
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      links.classList.toggle('open');
    });
  }
})();

// crosshair cursor (home hero only)
(function(){
  if(window.matchMedia('(pointer:coarse)').matches) return;
  var hero = document.getElementById('hero');
  if(!hero) return;
  var crosshair = document.getElementById('crosshair');
  var cx = document.getElementById('cx');
  var cy = document.getElementById('cy');
  var ctag = document.getElementById('ctag');
  hero.addEventListener('mousemove', function(e){
    crosshair.classList.add('on');
    cx.style.left = e.clientX + 'px';
    cy.style.top = e.clientY + 'px';
    ctag.style.left = e.clientX + 'px';
    ctag.style.top = e.clientY + 'px';
    ctag.textContent = 'x:' + Math.round(e.clientX) + '  y:' + Math.round(e.clientY);
  });
  hero.addEventListener('mouseleave', function(){ crosshair.classList.remove('on'); });
})();

// case study toggles
document.querySelectorAll('.case .toggle').forEach(function(btn){
  btn.addEventListener('click', function(){
    var card = btn.closest('.case');
    var open = card.getAttribute('data-open') === 'true';
    card.setAttribute('data-open', open ? 'false' : 'true');
    btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    btn.childNodes[0].textContent = open ? 'Vaka çalışmasını oku ' : 'Kapat ';
  });
});

// scroll reveal
(function(){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
})();

// blog category filter (visual only, client-side)
(function(){
  var buttons = document.querySelectorAll('.filter-row button');
  var cards = document.querySelectorAll('.post-card');
  if(!buttons.length) return;
  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
      buttons.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-cat');
      cards.forEach(function(card){
        var show = cat === 'all' || card.getAttribute('data-cat') === cat;
        card.style.display = show ? '' : 'none';
      });
    });
  });
})();

// newsletter + contact form: static demo behavior (no backend)
(function(){
  var nl = document.getElementById('nl-form');
  if(nl){
    nl.addEventListener('submit', function(e){
      e.preventDefault();
      var note = document.getElementById('nl-note');
      if(note) note.textContent = 'Teşekkürler — kayıt oldun. (Bu bir demo formdur, gerçek gönderim için bir servise bağlanman gerekir.)';
    });
  }
  var cf = document.getElementById('contact-form');
  if(cf){
    cf.addEventListener('submit', function(e){
      e.preventDefault();
      var note = document.getElementById('cf-note');
      if(note) note.textContent = 'Mesajın alındı (demo). Gerçek gönderim için forma bir servis (ör. Formspree) bağlamak gerekir — istersen bunu kurabilirim.';
      cf.reset();
    });
  }
})();
