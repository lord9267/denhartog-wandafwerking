(() => {
  const form = document.querySelector('.quote form');
  if (!form) return;
  const by = id => document.getElementById(id);
  const fields = [...form.querySelectorAll('[data-step]')];
  const next = by('aan-verder'), back = by('aan-terug'), send = form.querySelector('[type=submit]');
  const kind = by('bouwsoort'), project = by('f-project'), place = by('f-plaats');
  const mode = by('datumkeuze'), date = by('f-datum'), month = by('sleutelmaand'), pack = by('f-pakket');
  const missing = new URLSearchParams(location.search).get('aanmelden') === '1';
  const demo = location.hostname.endsWith('.netlify.app') && location.hostname.startsWith('deploy-preview-');
  let step = 0, started = false;
  function log(label) {
    if (location.hostname === 'denhartog-wandafwerking.nl' && typeof window.gtag === 'function') {
      try { window.gtag('event','offerte_stap',{event_category:'conversie', event_label:label}); } catch {}
    }
  }
  function start() {if (!started) {started=true;log('woning');}}
  function sync() {
    const renovation = kind.value === 'Bestaande woning';
    project.closest('.field').hidden = project.disabled = renovation;
    project.required = place.required = missing && !renovation;
    by('vermeld').hidden = !project.required;
    by('project-label').textContent = project.required ? 'Projectnaam *' : 'Nieuwbouwproject (optioneel)';
    by('plaats-label').textContent = place.required ? 'Plaats van de woning *' : 'Plaats van de woning';
    
    date.closest('.field').hidden = date.disabled = mode.value !== 'datum';
    month.closest('.field').hidden = month.disabled = mode.value !== 'maand';
    by('aan-advies').textContent = pack.value === 'sauzen' ?
      'Vul hier alleen de wandmeters in. Voor uitsluitend een plafond laat je dit leeg en zet je de plafondmaten bij Opmerkingen.' : renovation ? 'Stuur eventueel een foto van de huidige wand mee. Dan kunnen we de voorbereiding beter inschatten.' : 'Weet je het wandoppervlak nog niet? Laat het veld leeg en stuur eventueel je plattegrond mee.';
    const descriptions = {sauzen:'Wanden of plafonds laten sauzen op maat. Stuur per ruimte de maten, kleuren en een foto mee.',glasvlies:'Glasvlies op maat. Geef de ruimtes en de staat van de ondergrond door.',basis:'Renovlies en sauswerk in één kleur',balance:'Renovlies en sauswerk in twee kleuren',exclusive:'Renovlies en sauswerk in drie of meer kleuren',pure:'Alleen renovlies, je schildert zelf'};
    by('aan-keuze').textContent = descriptions[pack.value] || (pack.selectedIndex===0 ? 'Wij helpen je kiezen.' : pack.selectedOptions[0].textContent);
    const m = by('f-m2').value;
    const rates2027 = {pure:'12,00',basis:'16,50',balance:'19,50',exclusive:'23,00'};
    const rate = rates2027[pack.value];
    const current = Date.now() < Date.parse('2027-01-01T00:00:00+01:00');
    const note = rate && current ? 'Bij akkoord uiterlijk 31 december 2026 geldt het tarief van 2026, ook bij uitvoering in 2027. Vanaf 1 januari 2027 geldt € '+rate+' per m². Beide tarieven zijn inclusief btw.' : '';
    for (const id of ['aan-tarief','aan-tarief-keuze']) {
      by(id).textContent=note;
      by(id).hidden=!note;
    }
    const when = mode.value==='maand' && month.value ? month.value.split('-').reverse().join('-') : mode.value==='datum' && date.value ? date.value.split('-').reverse().join('-') : 'Planning in overleg';
    by('aan-info').textContent = [kind.value,renovation?'':project.value,place.value,when].filter(Boolean).join(' · ');
    by('aan-pakket').textContent = [pack.selectedIndex===0?'Pakket in overleg':pack.selectedOptions[0].textContent,m?m+' m² wand':'',by('f-buren').checked?'Samen met buren':''].filter(Boolean).join(' · ');
  }
  function show(n,focus) {
    step=n;
    fields.forEach((f,i)=>f.hidden=i!==step);
    next.hidden = step===2;
    send.hidden = step!==2;
    back.hidden = step===0;
    next.textContent = step===0 ? 'Verder naar afwerking →' : 'Verder naar contact →';
    by('aan-titel').textContent = ['Jouw woning','De afwerking','Jouw contactgegevens'][step];
    by('aan-nummer').textContent = 'Stap '+(step+1)+' van 3';
    by('aan-balk').value = step+1;
    sync();
    if(focus) {
      by('aan-titel').focus({preventScroll:true});
      form.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function advance() {
    for(const input of fields[step].querySelectorAll('input,select,textarea')) {
      if(!input.reportValidity()) return;
    }
    start();show(step+1,true);log(['woning','afwerking','contact'][step]);
  }
  if (missing || project.value) kind.value='Nieuwbouw';
  if (date.value) mode.value='datum';
  else if(month.value) mode.value='maand';
  if (demo) {
    by('aan-demo').hidden=false;
    send.textContent='Aanvraag testen';
  }
  by('aan-kop').hidden=false;
  form.addEventListener('input',()=>{start();sync()});
  form.addEventListener('change',()=>{start();sync()});
  next.addEventListener('click',advance);
  back.addEventListener('click',()=>show(step-1,true));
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
  form.addEventListener('reset',()=>setTimeout(()=>{started=false;show(0,false);form.querySelector('[data-quote-status]').scrollIntoView({block:'center'})},0));
  window.addEventListener('pageshow',sync);
  new MutationObserver(sync).observe(pack,{childList:true,subtree:true});
  show(0,false);
})();
