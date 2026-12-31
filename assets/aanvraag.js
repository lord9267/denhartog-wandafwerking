(() => {
  const form = document.querySelector('.quote form');
  if (!form) return;
  const by = id => document.getElementById(id);
  const fields = [...form.querySelectorAll('[data-step]')];
  const next = by('aan-verder'), back = by('aan-terug'), send = form.querySelector('[type=submit]');
  const kind = by('bouwsoort'), project = by('f-project'), place = by('f-plaats');
  const mode = by('datumkeuze'), date = by('f-datum'), month = by('sleutelmaand'), pack = by('f-pakket');
  const area = by('f-m2'), part = by('f-sausdeel'), ceiling = by('f-plafond'), height = by('f-hoogte'), empty = by('f-leeg');
  const neighbor = by('f-buren'), calc = by('aan-totaal');
  const query = new URLSearchParams(location.search);
  const missing = query.get('aanmelden') === '1';
  const demo = location.hostname.endsWith('.netlify.app') && location.hostname.startsWith('deploy-preview-');
  const rollover = Date.parse('2027-01-01T00:00:00+01:00');
  const rates26 = {pure:11, basis:15, balance:17.5, exclusive:19};
  const rates27 = {pure:12, basis:16.5, balance:19.5, exclusive:23};
  const descriptions = {glasvlies:'Glasvlies op maat. Geef de ruimtes en de staat van de ondergrond door.',basis:'Renovlies en sauswerk in één kleur',balance:'Renovlies en sauswerk in twee kleuren',exclusive:'Renovlies en sauswerk in drie of meer kleuren',pure:'Alleen renovlies, je schildert zelf'};
  let step = 0, direct = false;
  function log(label) {
    try { if (typeof window.dhStep === 'function') window.dhStep(label); } catch {}
  }
  function toggle(box, visible) {
    box.hidden = !visible;
    for (const input of box.querySelectorAll('input,select,textarea')) input.disabled = !visible;
  }
  function amount(input) { return input.value.replace('.', ','); }
  function sync() {
    const renovation = kind.value === 'Bestaande woning';
    toggle(project.closest('.field'), !renovation);
    project.required = place.required = missing && !renovation;
    by('vermeld').hidden = !project.required;
    by('project-label').textContent = project.required ? 'Projectnaam *' : 'Nieuwbouwproject (optioneel)';
    by('plaats-label').textContent = place.required ? 'Plaats van de woning *' : 'Plaats van de woning';
    toggle(date.closest('.field'), mode.value === 'datum');
    toggle(month.closest('.field'), mode.value === 'maand');
    const painting = pack.value === 'sauzen';
    const withCeiling = painting && ['plafonds','beide'].includes(part.value);
    toggle(by('aan-saus'), painting);
    toggle(by('aan-ruimte'), painting);
    toggle(by('aan-plafond'), withCeiling);
    toggle(area.closest('.field'), !(painting && part.value === 'plafonds'));
    by('aan-grens').hidden = painting || pack.value === 'glasvlies';
    by('aan-advies').textContent = painting ? 'Ook onder 100 m². Laat onbekende maten gerust open.' : renovation ?
      'Stuur eventueel een foto van de huidige wand mee. Dan kunnen we de voorbereiding beter inschatten.' :
      'Weet je het wandoppervlak nog niet? Laat het veld leeg en stuur eventueel je plattegrond mee.';
    by('aan-keuze').textContent = painting ? 'Sauswerk op maat. Voor het plafond rekenen we met aparte maten.' :
      descriptions[pack.value] || 'Wij helpen je kiezen.';
    const current = Date.now() < rollover;
    const rate = (current ? rates26 : rates27)[pack.value];
    const meters = area.disabled ? 0 : area.valueAsNumber;
    const note = rate && current ? 'Bij akkoord uiterlijk 31 december 2026 geldt het tarief van 2026, ook bij uitvoering in 2027. Vanaf 1 januari 2027 geldt € '+rates27[pack.value].toFixed(2).replace('.',',')+' per m². Beide tarieven zijn inclusief btw.' : '';
    for (const id of ['aan-tarief','aan-tarief-keuze']) {
      by(id).textContent=note;
      by(id).hidden=!note;
    }
    const when = mode.value==='maand' && month.value ? month.value.split('-').reverse().join('-') : mode.value==='datum' && date.value ? date.value.split('-').reverse().join('-') : 'Planning in overleg';
    by('aan-info').textContent = [kind.value,renovation?'':project.value,place.value,when].filter(Boolean).join(' · ');
    const title = painting ? 'Sauzen' + (part.value ? ' · '+part.selectedOptions[0].textContent : ' op maat') :
      pack.selectedIndex===0 ? 'Pakket in overleg' : pack.selectedOptions[0].textContent;
    by('aan-pakket').textContent = [
      title, meters>0 ? amount(area)+' m² wand' : '',
      withCeiling && ceiling.value ? amount(ceiling)+' m² plafond' : '',
      withCeiling && height.value ? amount(height)+' m hoog' : '',
      painting && empty.value ? 'Ruimte leeg? '+empty.value : '',
      neighbor.checked?'Samen met buren':''
    ].filter(Boolean).join(' · ');
    calc.hidden = !(rate && meters>=100 && meters<=3000);
    if (!calc.hidden) {
      const total = meters*rate;
      const price = total - (neighbor.checked ? total*0.05 : 0);
      const formatted = price.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.').replace(/,00$/,'');
      calc.textContent = 'Richtprijs '+(current?'2026':'2027')+' · € '+formatted+' incl. btw'+(neighbor.checked?' en 5% burenkorting':'');
    } else calc.textContent = '';
  }
  function show(n, focus, shortcut = false) {
    step=n;
    direct=shortcut;
    fields.forEach((f,i)=>f.hidden=i!==step);
    next.hidden = step===2;
    send.hidden = step!==2;
    back.hidden = step===0 || direct;
    by('aan-kort').hidden = missing;
    by('aan-wijzig').hidden = !direct;
    by('aan-balk').hidden = direct;
    next.textContent = step===0 ? 'Verder naar afwerking →' : 'Verder naar contact →';
    by('aan-titel').textContent = ['Jouw woning','De afwerking','Jouw contactgegevens'][step];
    by('aan-nummer').textContent = direct ? 'Naam en telefoon volstaan' : 'Stap '+(step+1)+' van 3';
    by('aan-balk').value = step+1;
    sync();
    if(focus) {
      by('aan-titel').focus({preventScroll:true});
      form.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function valid(i) {
    for(const input of fields[i].querySelectorAll('input,select,textarea')) {
      if(!input.reportValidity()) return false;
    }
    return true;
  }
  function advance() {
    if(step>=2 || !valid(step)) return;
    if(step===0) log('woning');
    show(step+1,true);
    log(fields[step].dataset.step);
  }
  function shortcut(route,focus) {
    if (missing || !valid(0) || !valid(1)) return;
    show(2,focus,true);
    log(route);
    log('contact');
  }
  if (missing || project.value) kind.value='Nieuwbouw';
  if (date.value) mode.value='datum';
  else if(month.value) mode.value='maand';
  if (demo) {
    by('aan-demo').hidden=false;
    send.textContent='Aanvraag testen';
  }
  by('aan-kop').hidden=false;
  form.addEventListener('input',()=>{log(fields[step].dataset.step);sync()});
  form.addEventListener('change',sync);
  next.addEventListener('click',advance);
  back.addEventListener('click',()=>show(step-1,true));
  by('aan-snel').addEventListener('click',()=>shortcut('snel',true));
  by('aan-wijzig').addEventListener('click',()=>show(0,true));
  document.querySelectorAll('[data-snel]').forEach(link=>link.addEventListener('click',e=>{
    if (!missing && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      shortcut('snel',true);
    }
  }));
  form.addEventListener('keydown',e=>{
    if(step<2 && e.key==='Enter' && e.target.matches('input:not([type=file])') && !e.isComposing){e.preventDefault();advance()}
  });
  form.addEventListener('submit',e=>{
    if(step<2 || demo){
      e.preventDefault();e.stopImmediatePropagation();
      if(step<2) advance();
      else form.querySelector('[data-quote-status]').textContent='Test geslaagd. Er is niets verstuurd.';
    }
  },true);
  form.addEventListener('invalid',e=>{
    const i=fields.findIndex(f=>f.contains(e.target));
    if(i>=0 && i!==step) show(i,false);
  },true);
  form.addEventListener('reset',()=>setTimeout(()=>{show(0,false);form.querySelector('[data-quote-status]').scrollIntoView({block:'center'})},0));
  window.addEventListener('pageshow',sync);
  new MutationObserver(sync).observe(pack,{childList:true,subtree:true});
  show(0,false);
  const calculated = query.get('berekend')==='1' || query.get('advies')==='calculator';
  if (!missing && calculated && rates27[pack.value] && query.get('pakket')===pack.value &&
      area.valueAsNumber>=100 && area.valueAsNumber<=3000 && Number(query.get('m2'))===area.valueAsNumber) {
    shortcut('calculator',false);
  } else if (!missing && query.get('snel')==='1') shortcut('snel',false);
})();
