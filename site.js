(function(){
  /* ---------- home page ---------- */
  var hero = document.getElementById('hero'), veil = document.querySelector('.veil');
  if(!hero || !veil) return;

  // If the video cannot load, keep the still.
  hero.querySelector('source').addEventListener('error', function(){
    var still = new Image(); still.alt = ''; still.src = hero.poster; hero.replaceWith(still);
  });
  // Some phones refuse autoplay until the first touch.
  var kick = function(){ if(hero.paused && hero.play) hero.play().catch(function(){}); };
  addEventListener('touchstart', kick, {once:true, passive:true});

  // The video dims to dusk as the introduction scrolls in.
  var intro = document.getElementById('intro'), ticking = false, MAX = .82;
  function paint(){
    var top = intro.getBoundingClientRect().top, vh = innerHeight;
    var t = Math.min(1, Math.max(0, (vh - top) / (vh * .7)));
    veil.style.opacity = (MAX * t).toFixed(3);
    ticking = false;
  }
  addEventListener('scroll', function(){ if(!ticking){ ticking = true; requestAnimationFrame(paint); } }, {passive:true});
  addEventListener('resize', paint);
  paint();
})();

(function(){
  /* ---------- chapter pages: full-screen clip behind the story, blurred until Play ---------- */
  var clip = document.querySelector('.clip'); if(!clip) return;
  var v = clip.querySelector('video'), b = clip.querySelector('.play');
  function state(name){ clip.classList.remove('playing','paused'); if(name) clip.classList.add(name); }
  b.addEventListener('click', function(){ v.play().then(function(){ state('playing'); }).catch(function(){ v.controls = true; state('paused'); }); });
  v.addEventListener('click', function(){ if(v.paused) b.click(); else { v.pause(); state('paused'); } });
  v.addEventListener('ended', function(){ state(''); v.currentTime = 0; });      // back to the blurred still
  b.addEventListener('focus', function(){ var c = document.querySelector('.curtain'); if(c) scrollTo(0, c.offsetTop + c.offsetHeight); });   // keyboard: bring it into view
})();

(function(){
  /* ---------- chapter pages: a word that turns into its translation on click ---------- */
  [].forEach.call(document.querySelectorAll('.reveal'), function(b){
    b.addEventListener('click', function(){
      var toEn = b.textContent === b.dataset.ru;
      b.classList.add('swap');
      setTimeout(function(){
        b.textContent = toEn ? b.dataset.en : b.dataset.ru;
        b.lang = toEn ? 'en' : 'ru';
        b.title = toEn ? 'Click for the original' : 'Click to translate';
        b.classList.remove('swap');
      }, 280);
    });
  });
})();

(function(){
  /* ---------- chapter pages: carousel of recreated posts ---------- */
  [].forEach.call(document.querySelectorAll('.carousel'), function(c){
    var slides = [].slice.call(c.querySelectorAll('.slide')), prev = c.querySelector('.prev'), next = c.querySelector('.next'), count = c.querySelector('.count'), i = 0;
    if(!prev || !next) return;                        // a single post needs no controls
    function show(n){
      i = Math.max(0, Math.min(slides.length - 1, n));
      slides.forEach(function(s, k){ s.hidden = k !== i; });
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
      count.textContent = (i + 1) + ' / ' + slides.length;
    }
    prev.addEventListener('click', function(){ show(i - 1); });
    next.addEventListener('click', function(){ show(i + 1); });
    c.addEventListener('keydown', function(e){ if(e.key === 'ArrowLeft') show(i - 1); if(e.key === 'ArrowRight') show(i + 1); });
    var x0 = null;                                     // swipe on a phone
    c.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
    c.addEventListener('touchend', function(e){ if(x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if(Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
    show(0);
  });
})();
