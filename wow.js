(function(){var n=0,t=0;document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.top a[aria-label]');if(!a||location.pathname!='/')return;e.preventDefault();var d=Date.now();n=d-t<900?n+1:1;t=d;if(n>4)location.href='/vang-de-vonk';else scrollTo({top:0,behavior:'smooth'})})})();
(function(){
var f=document.querySelector(".hero figure");
if(f&&!document.querySelector(".hs-demo")){var a=document.createElement("a");a.className="hs-demo";a.href="/demo";a.innerHTML="<i></i>Probeer het zelf";f.appendChild(a);}
if(!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px"});
var els=document.querySelectorAll("main section:not(.hero)>.wrap>*");
for(var i=0;i<els.length;i++){var el=els[i];if(el.offsetParent===null)continue;if(el.getBoundingClientRect().top<innerHeight*.95)continue;el.classList.add("rv");io.observe(el);}
setTimeout(function(){var r=document.querySelectorAll(".rv:not(.in)");for(var j=0;j<r.length;j++){if(r[j].getBoundingClientRect().top<innerHeight)r[j].classList.add("in")}},1500);
})();
