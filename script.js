
(function(){
 var img=document.querySelector('.container .menu-image');
 if(img){
 var theme=(img.getAttribute('src').match(/(hot|cold|cake)\.png/i)||[])[1];
 if(theme){
 var stage=document.createElement('div');stage.className='menu-stage';stage.setAttribute('data-theme',theme);
 img.parentNode.insertBefore(stage,img);stage.appendChild(img);
 var layer=document.createElement('div');layer.className='ambient';layer.setAttribute('aria-hidden','true');stage.appendChild(layer);
 for(var i=0;i<(theme==='cold'?18:28);i++){var p=document.createElement('i');p.className='mote';p.style.setProperty('--left',((i%2===0?2:91)+(i*7%7))+'%');p.style.setProperty('--bottom',(4+i*13%82)+'%');p.style.setProperty('--size',(2+i%3)+'px');p.style.setProperty('--duration',(7+i%6)+'s');p.style.setProperty('--delay',(-i*.83)+'s');layer.appendChild(p);}
 }
 }
 var overlay=document.querySelector('.logo-overlay');
 if(overlay){setInterval(function(){overlay.classList.add('show');setTimeout(function(){overlay.classList.remove('show');},5000);},300000);}
})();
