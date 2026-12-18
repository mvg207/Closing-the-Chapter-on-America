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
  b.addEventListener('focus', function(){ var c = document.querySelector('.curtain'); scrollTo(0, c.offsetTop + c.offsetHeight); });   // keyboard: bring it into view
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
