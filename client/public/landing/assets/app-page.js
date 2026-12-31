// Shared by the app pages: remembers the language (same setting as the home page) and shows sections as you scroll.
(function(){
  var root=document.documentElement, btn=document.getElementById("lang");
  function apply(l){
    root.lang=l; root.dir=l==="ar"?"rtl":"ltr";
    document.title=root.getAttribute("data-title-"+l);
    if(btn){ btn.textContent=l==="ar"?"EN":"عربي"; btn.lang=l==="ar"?"en":"ar"; btn.setAttribute("aria-label",l==="ar"?"Switch to English":"التبديل إلى العربية"); }
    [].forEach.call(document.querySelectorAll("[data-alt-"+l+"]"),function(el){ el.alt=el.getAttribute("data-alt-"+l); });
    try{ localStorage.setItem("nuqat-lang",l) }catch(e){}
  }
  if(btn){ apply(root.lang); btn.addEventListener("click",function(){ apply(root.lang==="ar"?"en":"ar") }); }
  var els=[].slice.call(document.querySelectorAll(".reveal"));
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add("in")});
})();
