'use strict';
(() => {
  const classFilter=document.querySelector('#filter-class'), subjectFilter=document.querySelector('#filter-subject');
  if(classFilter&&subjectFilter){
    const cards=[...document.querySelectorAll('.resource')], result=document.querySelector('#result-count'), empty=document.querySelector('#no-results');
    function update(){let n=0; for(const card of cards){const ok=(classFilter.value==='all'||classFilter.value===card.dataset.class)&&(subjectFilter.value==='all'||subjectFilter.value===card.dataset.subject);card.hidden=!ok;if(ok)n++;}result.textContent=`${n} ${n===1?'resursă':'resurse'}`;empty.hidden=n!==0;}
    classFilter.addEventListener('change',update);subjectFilter.addEventListener('change',update);
    document.querySelector('#reset-filters').addEventListener('click',()=>{classFilter.value='all';subjectFilter.value='all';update();});
  }
  for(const quiz of document.querySelectorAll('.quiz')){
    const options=[...quiz.querySelectorAll('.option')],feedback=quiz.querySelector('.feedback');
    options.forEach(button=>button.addEventListener('click',()=>{const ok=button.dataset.index===quiz.dataset.correct;options.forEach(b=>{b.classList.remove('correct','incorrect');b.setAttribute('aria-pressed','false');});button.classList.add(ok?'correct':'incorrect');button.setAttribute('aria-pressed','true');feedback.textContent=ok?'Bravo! Răspuns corect. Poți deschide explicația.':'Mai încearcă! Recitește exemplul sau deschide explicația.';}));
  }
  document.querySelectorAll('[data-print]').forEach(button=>button.addEventListener('click',()=>window.print()));
})();
