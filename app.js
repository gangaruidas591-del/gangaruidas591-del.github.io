(function(){
var C=window.SENPAI||{};
function $(s){return document.querySelector(s)}
function all(s){return Array.prototype.slice.call(document.querySelectorAll(s))}
all('[data-cfg]').forEach(function(el){var v=C[el.getAttribute('data-cfg')];if(v)el.textContent=v;});
var tg=C.TELEGRAM||'#',ig=C.INSTAGRAM||'#';
all('[data-link=telegram]').forEach(function(a){a.href=tg});
all('[data-link=instagram]').forEach(function(a){a.href=ig});
all('[data-link=email]').forEach(function(a){if(C.EMAIL){a.href='mailto:'+C.EMAIL}else{a.hidden=true}});
all('[data-email]').forEach(function(el){if(C.EMAIL){el.textContent=C.EMAIL}else{el.textContent='our Telegram channel'}});
var has=!!C.APK_URL;
all('[data-dl]').forEach(function(a){a.href=has?C.APK_URL:tg;a.rel='noopener';if(!has)a.target='_blank';});
all('[data-dl-label]').forEach(function(el){el.textContent=has?'Download SenpaiCut':'Get SenpaiCut on Telegram';});
all('[data-dl-note]').forEach(function(el){el.textContent=has?'Direct APK download. When it finishes, open the file and allow "Install unknown apps" for your browser if Android asks.':'The direct APK link is not published yet. The newest build is shared on our official Telegram channel.';});
all('[data-size]').forEach(function(el){if(C.APK_SIZE){el.textContent=C.APK_SIZE}else{var f=el.closest('.fact');if(f)f.hidden=true}});
var mb=$('.menu-btn'),nl=$('nav.links');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nl.addEventListener('click',function(e){if(e.target.tagName==='A')nl.classList.remove('open')});}
var els=all('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)});}
else els.forEach(function(e){e.classList.add('in')});
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
})();
