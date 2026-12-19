(() => {
  const box=document.getElementById('projectzoeker');
  const [query,province,city,year]=box.querySelectorAll('input,select');
  const reset=box.querySelector('button');
  const text=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const projects=[...box.querySelectorAll('article')].map(el=>({el,...el.dataset,key:text(el.dataset.search)}));
  const cities=[...city.options].slice(1);
  function filter(){
    cities.forEach(o=>{o.hidden=o.disabled=!!province.value && o.dataset.province!==province.value});
    if(city.selectedOptions[0]?.disabled) city.value='';
    const terms=text(query.value).split(' ');
    let n=0;
    projects.forEach(p=>{
      p.el.hidden=!!((city.value && p.city!==city.value)||(province.value && p.province!==province.value)||(year.value && p.year!==year.value)||!terms.every(t=>p.key.includes(t)));
      if(!p.el.hidden)n++;
    });
    box.querySelector('[role=status]').textContent=n===0?'Geen projecten gevonden. Pas je filters aan of geef je project door.':n===1?'1 project gevonden':n+' projecten gevonden';
    reset.disabled=!query.value&&!province.value&&!city.value&&!year.value;
  }
  reset.onclick=()=>{query.value=city.value=province.value=year.value='';filter();query.focus()};
  query.addEventListener('input',filter);
  [province,city,year].forEach(e=>e.addEventListener('change',filter));
  box.querySelector('.zoekfilters').hidden=false;
  window.addEventListener('pageshow',filter);filter();
})();
