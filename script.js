
(function(){
 var img=document.querySelector('.container .menu-image');
 if(img){
 var theme=(img.getAttribute('src').match(/(hot|cold|cake)\.png/i)||[])[1];
 if(theme){
 var stage=document.createElement('div');stage.className='menu-stage';stage.setAttribute('data-theme',theme);
 img.parentNode.insertBefore(stage,img);stage.appendChild(img);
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
 }
 var overlay=document.querySelector('.logo-overlay');
 if(overlay){setInterval(function(){overlay.classList.add('show');setTimeout(function(){overlay.classList.remove('show');},5000);},300000);}
})();
