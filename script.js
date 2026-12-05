
(function(){
 var img=document.querySelector('.container .menu-image');
 if(img){
 var theme=(img.getAttribute('src').match(/(hot|cold|cake)\.png/i)||[])[1];
 if(theme){
 var stage=document.createElement('div');stage.className='menu-stage';stage.setAttribute('data-theme',theme);
 img.parentNode.insertBefore(stage,img);stage.appendChild(img);
 var layer=document.createElement('div');layer.className='ambient';layer.setAttribute('aria-hidden','true');stage.appendChild(layer);
 var bubbleCount = 44;
 for (var i = 0; i < bubbleCount; i++) {
     var bubble = document.createElement('i');
     var lane = (i * 13 % 22) / 22 * 5 + 0.6;
     var duration = 3.8 + (i % 7) * 0.35;
     bubble.className = 'bubble';
     bubble.style.setProperty('--left', (i % 2 ? 98 - lane : lane) + '%');
     bubble.style.setProperty('--size', (0.55 + (i % 5) * 0.19) + 'vw');
     bubble.style.setProperty('--duration', duration + 's');
     bubble.style.setProperty('--delay', -(i * 17 % bubbleCount) / bubbleCount * duration + 's');
     bubble.style.setProperty('--drift', (i % 2 ? -0.55 : 0.55) + 'vw');
     layer.appendChild(bubble);
 }
 }
 }
 var overlay=document.querySelector('.logo-overlay');
 if(overlay){setInterval(function(){overlay.classList.add('show');setTimeout(function(){overlay.classList.remove('show');},5000);},300000);}
})();
