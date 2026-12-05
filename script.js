
(function(){
 var img=document.querySelector('.container .menu-image');
 if(img){
 var theme=(img.getAttribute('src').match(/(hot|cold|cake)\.png/i)||[])[1];
 if(theme){
 var stage=document.createElement('div');stage.className='menu-stage';stage.setAttribute('data-theme',theme);
 img.parentNode.insertBefore(stage,img);stage.appendChild(img);
 var layer=document.createElement('div');layer.className='ambient';layer.setAttribute('aria-hidden','true');stage.appendChild(layer);
 var bubbleCount = 160;
 for (var i = 0; i < bubbleCount; i++) {
     var bubble = document.createElement('i');
     var position = (i + 0.5) * 100 / bubbleCount;
     var duration = 3.8 + (i % 7) * 0.35;
     bubble.className = 'bubble';
     bubble.style.setProperty('--left', position + '%');
     bubble.style.setProperty('--size', (1.3 + (i % 9) * 0.30) + 'vw');
     bubble.style.setProperty('--duration', duration + 's');
     bubble.style.setProperty('--delay', -(i * 61 % bubbleCount) / bubbleCount * duration + 's');
     bubble.style.setProperty('--drift', ((i % 2 ? -1 : 1) * (1 + i % 4)) + 'vw');
     layer.appendChild(bubble);
 }
 }
 }
 var overlay=document.querySelector('.logo-overlay');
 if(overlay){setInterval(function(){overlay.classList.add('show');setTimeout(function(){overlay.classList.remove('show');},5000);},300000);}
})();
