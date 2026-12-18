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
  /* ---------- chapter pages: clips play silently while on screen ---------- */
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  [].forEach.call(document.querySelectorAll('.clip'), function(fig){
    var v = fig.querySelector('video'), b = fig.querySelector('.sound');
    if(!v) return;
    if(still || !('IntersectionObserver' in window)){ v.controls = true; return; }   // no autoplay: plain player
    new IntersectionObserver(function(e){
      if(e[0].isIntersecting) v.play().catch(function(){ v.controls = true; if(b) b.hidden = true; });
      else v.pause();
    }, {threshold:.35}).observe(fig);
    if(!b) return;
    b.hidden = false;
    b.addEventListener('click', function(){
      v.muted = !v.muted;
      b.textContent = v.muted ? 'Sound off' : 'Sound on';
      b.setAttribute('aria-pressed', String(!v.muted));
      if(v.paused) v.play().catch(function(){});
    });
  });
})();
