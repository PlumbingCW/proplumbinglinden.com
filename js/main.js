(function(){
  var d=document,root=d.documentElement;
  var tg=d.getElementById('mob-toggle'),dr=d.getElementById('mob-drawer'),ov=d.getElementById('mob-overlay'),cl=d.getElementById('drawer-close');
  function openD(){dr.hidden=false;ov.classList.add('visible');tg.setAttribute('aria-expanded','true');root.style.overflow='hidden';var a=dr.querySelector('a');if(a)a.focus();}
  function closeD(){dr.hidden=true;ov.classList.remove('visible');tg.setAttribute('aria-expanded','false');root.style.overflow='';tg.focus();}
  if(tg&&dr){tg.addEventListener('click',function(){dr.hidden?openD():closeD();});
    if(cl)cl.addEventListener('click',closeD);if(ov)ov.addEventListener('click',closeD);
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dr.hidden)closeD();});
    dr.addEventListener('click',function(e){if(e.target.closest('a')){dr.hidden=true;ov.classList.remove('visible');root.style.overflow='';}});
    window.addEventListener('resize',function(){if(window.innerWidth>768&&!dr.hidden){dr.hidden=true;ov.classList.remove('visible');root.style.overflow='';}});}
  var qs=d.querySelectorAll('.faq-q');
  for(var i=0;i<qs.length;i++){qs[i].addEventListener('click',function(){var it=this.parentNode,o=it.classList.toggle('open');this.setAttribute('aria-expanded',o?'true':'false');});}
})();
