
(function(){
 var stage=document.querySelector('.paper');
 if(stage){
 var layer=document.createElement('div');layer.className='ambient';layer.setAttribute('aria-hidden','true');stage.appendChild(layer);
 var snowflakeCount = 12;
 for (var i = 0; i < snowflakeCount; i++) {
     var snowflake = document.createElement('i');
     var position = (i + 0.5) * 100 / snowflakeCount;
     var duration = 6 + (i % 7) * 0.45;
     snowflake.className = 'snowflake';
     snowflake.style.setProperty('--left', position + '%');
     snowflake.style.setProperty('--size', (1.3 + (i % 9) * 0.30) + 'vw');
     snowflake.style.setProperty('--duration', duration + 's');
     snowflake.style.setProperty('--delay', -(i * 7 % snowflakeCount) / snowflakeCount * duration + 's');
     snowflake.style.setProperty('--drift', ((i % 2 ? -1 : 1) * (1 + i % 4)) + 'vw');
     layer.appendChild(snowflake);
 }
 }
 var names = document.querySelectorAll('.row > span:first-child');
 var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
 var next = 0;
 var active;
 function advance() {
     if (active) active.classList.remove('featured-name');
     if (motion.matches || document.hidden || !names.length) return;
     active = names[next];
     active.classList.add('featured-name');
     next = (next + 1) % names.length;
 }
 advance();
 window.setInterval(advance, 2300);
})();