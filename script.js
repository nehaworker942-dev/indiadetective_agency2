document.getElementById('tg').onclick=function(){document.getElementById('menu').classList.toggle('on')};
var p=document.getElementById('pop');document.getElementById('x').onclick=function(){p.classList.remove('on')};
p.onclick=function(e){if(e.target===p)p.classList.remove('on')};
setTimeout(function(){try{if(!sessionStorage.getItem('pp')){p.classList.add('on');sessionStorage.setItem('pp','1')}}catch(e){p.classList.add('on')}},8000);
