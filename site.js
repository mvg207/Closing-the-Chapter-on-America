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
