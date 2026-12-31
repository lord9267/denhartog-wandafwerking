(function () {
  var projects = {"dordts-buiten":{"name":"Dordts Buiten","city":"Dordrecht"},"hofpark-houten":{"name":"Hofpark","city":"Houten"},"eureka-breda":{"name":"Eureka! District","city":"Breda"},"blooming-zwijndrecht":{"name":"Blooming","city":"Zwijndrecht"},"zuydpolder-barendrecht":{"name":"Zuydpolder – Kastanje Erf","city":"Barendrecht"},"timber-rotterdam":{"name":"Timber","city":"Rotterdam"},"the-yard-ii":{"name":"The Yard II","city":"Dordrecht"},"de-hendrik":{"name":"De Hendrik","city":"Dordrecht"},"het-markthuis":{"name":"Het Markthuis","city":"Papendrecht"},"la-vinea":{"name":"La Vinea","city":"Papendrecht"},"passagekwartier":{"name":"Passagekwartier","city":"Zwijndrecht"},"maasterras":{"name":"Maasterras fase 3a","city":"Zwijndrecht"},"kraanspoor":{"name":"Kraanspoor","city":"Hendrik-Ido-Ambacht"},"kloos":{"name":"KLOOS","city":"Alblasserdam"},"waaldijk":{"name":"Waaldijk","city":"Rotterdam"},"walterspark":{"name":"WaltersPark","city":"Rotterdam"},"hofkwartier":{"name":"Hofkwartier","city":"Rotterdam"},"het-bouwershof":{"name":"Het Bouwershof","city":"Rotterdam"},"new-maas":{"name":"New Maas","city":"Rotterdam"},"de-scharnier":{"name":"De Scharnier","city":"Rotterdam"},"post-noord":{"name":"Post Noord","city":"Rotterdam"},"mijnkintbuurt":{"name":"Mijnkintbuurt fase 2","city":"Rotterdam"},"bloom-park":{"name":"Bloom Park","city":"Utrecht"},"de-poortwachter":{"name":"De Poortwachter","city":"Utrecht"},"houtkracht":{"name":"Houtkracht","city":"Utrecht"},"leeuwepoort":{"name":"Leeuwepoort","city":"Utrecht"},"mobius":{"name":"Mobius","city":"Utrecht"},"common-ground":{"name":"Common Ground","city":"Nieuwegein"},"neptunus":{"name":"Neptunus","city":"Maarssen"},"fort-burbank":{"name":"Fort Burbank","city":"Bunnik"},"stadsgeluk":{"name":"Stadsgeluk","city":"Utrecht"},"de-zuster":{"name":"De Zuster","city":"Breda"},"de-burgemeester":{"name":"De Burgemeester","city":"Tilburg"},"loeff":{"name":"LOEFF","city":"Waalwijk"},"koningswei":{"name":"Koningswei","city":"Tilburg"},"zwijsen-ii":{"name":"Zwijsen II","city":"Tilburg"},"vincentius":{"name":"Vincentius","city":"Udenhout"},"de-pieter":{"name":"De Pieter","city":"Tilburg"},"spark":{"name":"SPARK","city":"Eindhoven"},"lightyards":{"name":"Lightyards","city":"Eindhoven"},"olympia-gardens":{"name":"Olympia Gardens","city":"Almere"},"duinhout-fase-2":{"name":"DuinHout fase 2","city":"Almere"},"home-base-the-runner":{"name":"Home Base New Brooklyn – The Runner","city":"Almere"},"de-spiegel":{"name":"De Spiegel","city":"Lelystad"},"duin-en-water-fase-3a":{"name":"Duin en Water fase 3a","city":"Lelystad"},"le-five":{"name":"Le Five","city":"Lelystad"},"havenkwartier-zuyd":{"name":"Havenkwartier Zuyd","city":"Zeewolde"},"marie-en-naut":{"name":"Marie & Naut","city":"Zeewolde"},"de-baak":{"name":"De Baak","city":"Zeewolde"},"in-de-luwte":{"name":"In de Luwte fase 3 en 4","city":"Swifterbant"},"het-stadhuys":{"name":"Het Stadhuys","city":"Emmeloord"},"wonen-aan-de-zuiderkade":{"name":"Wonen aan de Zuiderkade","city":"Emmeloord"},"de-boeg-dordrecht":{"name":"De Boeg","city":"Dordrecht"},"merwestate-papendrecht":{"name":"Merwestate","city":"Papendrecht"},"serenade-sliedrecht":{"name":"Thuis in Serenade","city":"Sliedrecht"},"hof-van-barendrecht":{"name":"Hof van Barendrecht","city":"Barendrecht"},"de-egelantier-papendrecht":{"name":"De Egelantier","city":"Papendrecht"},"the-modernist-rotterdam":{"name":"The Modernist","city":"Rotterdam"},"het-hoofdkwartier-rotterdam":{"name":"Het Hoofdkwartier","city":"Rotterdam"},"heiveldhoef-breda":{"name":"Heiveldhoef","city":"Breda"},"parktuin-waddinxveen":{"name":"Parktuin","city":"Waddinxveen"},"new-joymere-almere":{"name":"New Joymere","city":"Almere"},"plot-26-amersfoort":{"name":"Plot 26","city":"Amersfoort"},"bantse-bloei":{"name":"Bantse Bloei","city":"Bant"},"florida-almere":{"name":"Florida","city":"Almere"},"princenpark-breda":{"name":"PrincenPark fase 1","city":"Breda"},"lab-vlaardingen":{"name":"LAB Lofts","city":"Vlaardingen"},"nomi-utrecht":{"name":"NOMI","city":"Utrecht"},"wildgroei-utrecht":{"name":"Wildgroei","city":"Utrecht"}};
  var matchPath = location.pathname.match(/^\/nieuwbouw\/([^/]+)\/?$/);
  var candidate = matchPath ? matchPath[1] : new URLSearchParams(location.search).get('project');
  var activeProject = Object.prototype.hasOwnProperty.call(projects, candidate) ? candidate : '';
// Den Hartog Wandafwerking — menu en conversiemetingen
(function () {
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.burger');
  if (nav && burger) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Only fixed categories. Never pass free text, form data or URLs to Analytics.
  function quoteDetails(linkCity) {
    var area = document.getElementById('f-m2') || document.getElementById('pcM2');
    var meters = Number(area && !area.disabled && area.value);
    var size = !(meters > 0 && meters <= 3000) ? 'onbekend' :
      meters < 100 ? 'onder_100' : meters < 200 ? '100_199' :
      meters < 300 ? '200_299' : '300_plus';
    var choice = document.getElementById('f-pakket') || document.querySelector('input[name="pk"]:checked');
    var type = document.getElementById('f-woning');
    var project = document.getElementById('f-project');
    var code = project && project.dataset.projectCode;
    var known = code && project.value === project.dataset.projectName && /^[a-z0-9-]{1,60}$/.test(code);
    var neighbor = document.getElementById('f-buren') || document.getElementById('pcBuren');
    var params = new URLSearchParams(location.search);
    var route = params.get('berekend') === '1' ? 'calculator' : params.get('advies');
    var part = document.getElementById('f-sausdeel');
    var place = document.getElementById('f-plaats');
    var cityKey = linkCity || (place && place.value.trim().toLowerCase().replace(/\s+/g,'-'));
    var market = {'den-haag':'haaglanden','delft':'haaglanden','zoetermeer':'haaglanden','hilversum':'gooi','huizen':'gooi','leiden':'leiden','gorinchem':'gorinchem','gouda':'gouda','amersfoort':'utrecht','ijsselstein':'utrecht','woerden':'utrecht','nijkerk':'nijkerk','dordrecht':'drechtsteden','zwijndrecht':'drechtsteden','papendrecht':'drechtsteden','sliedrecht':'drechtsteden','hendrik-ido-ambacht':'drechtsteden','alblasserdam':'drechtsteden','rotterdam':'rotterdam','barendrecht':'rotterdam','ridderkerk':'rotterdam','utrecht':'utrecht','nieuwegein':'utrecht','houten':'utrecht','breda':'breda','almere':'flevoland','lelystad':'flevoland','dronten':'flevoland','zeewolde':'flevoland','emmeloord':'flevoland'};
    return {
      offerte_route: ['team','keuze','prijs','oplevering','calculator'].includes(route) ? route : 'overig',
      werkregio: cityKey && Object.prototype.hasOwnProperty.call(market,cityKey) ? market[cityKey] : 'overig',
      pakket: choice && ['basis','balance','pure','exclusive','glasvlies','sauzen'].includes(choice.value) ? choice.value : 'onbekend',
      woningtype: type && ['appartement','tussenwoning','hoekwoning','twee-onder-een-kap','vrijstaand','anders'].includes(type.value) ? type.value : 'onbekend',
      wandoppervlak_klasse: size,
      sausdeel: part && !part.disabled && ['wanden','plafonds','beide'].includes(part.value) ? part.value : 'onbekend',
      projectcode: project && project.disabled ? 'onbekend' : known ? code : project ? (project.value.trim() ? 'overig' : 'onbekend') : activeProject || 'onbekend',
      burenkorting: neighbor && neighbor.checked ? 'ja' : 'nee'
    };
  }
  function track(name, label, details) {
    try {
      if (typeof gtag === 'function' && location.hostname === 'denhartog-wandafwerking.nl') {
        gtag('event', name, Object.assign({event_category: 'conversie', event_label: label}, details || quoteDetails()));
      }
    } catch (error) { /* Metingen mogen het contact nooit blokkeren. */ }
  }
  // Per tab en per bezoek. Sla uitsluitend vaste stapcodes en het laatste tijdstip op.
  var stepLabels = ['woning','afwerking','contact','snel','calculator'];
  var visit = {last:0, steps:[]};
  var storageKey = 'dh-offertestappen-v1';
  window.dhStep = function (label) {
    if (location.hostname !== 'denhartog-wandafwerking.nl' || stepLabels.indexOf(label) < 0) return;
    var now = Date.now();
    try {
      var lastVisit = JSON.parse(sessionStorage.getItem(storageKey));
      if (lastVisit && Array.isArray(lastVisit.steps)) visit = lastVisit;
    } catch (ignore) {}
    if (!(now - visit.last < 1800000)) visit.steps = [];
    var first = visit.steps.indexOf(label) < 0;
    visit.last = now;
    if (first) visit.steps.push(label);
    try {sessionStorage.setItem(storageKey, JSON.stringify(visit));} catch (ignore) {}
    if (!first) return;
    track('offerte_stap', label);
    track('offerte_' + label, label);
  };
  function problem(reason) {
    track('offerte_fout',reason,{foutsoort:reason});
    track('offerte_fout_' + reason,reason,{foutsoort:reason});
  }
  document.querySelectorAll('button[data-bron]').forEach(function (button) {
    var code = button.dataset.bron;
    var urls = {meetstaat:'/voorbeeld-meetstaat/', checklist:'/blog/eerst-vloer-of-wanden/#checklist'};
    if (!Object.prototype.hasOwnProperty.call(urls,code)) return;
    button.hidden = false;
    button.addEventListener('click',async function () {
      var url = 'https://denhartog-wandafwerking.nl' + urls[code];
      var status = button.nextElementSibling;
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = 'Link gekopieerd.';
        track('bron_gekopieerd', code);
      } catch (e) {
        status.textContent = 'Kopieer deze link zelf: ' + url;
      }
    });
  });
  var calcArea = document.getElementById('pcM2');
  if (calcArea) {
    var measured = false;
    function recordPrice() {
      if (!measured && Number(calcArea.value) >= 100 && Number(calcArea.value) <= 3000) {
        measured = true;
        track('prijs_berekend', 'prijscalculator');
      }
    }
    calcArea.addEventListener('change', recordPrice);
    recordPrice();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('/prijscalculator/?') === 0 && href.indexOf('advies=') !== -1) {
      var pick = new URL(a.href,location.href).searchParams.get('pakket');
      if (['pure','basis','balance','exclusive'].includes(pick)) track('pakket_bekeken','keuzehulp',{pakket:pick});
    }
    if (href.indexOf('/voorbeeld-meetstaat/') === 0) track('meetstaat_klik','voorbeeld');
    if (href.indexOf('tel:') === 0) track('telefoon_klik', 'telefoon');
    else if (href.indexOf('mailto:') === 0) track('email_klik', 'email');
    else if (a.hasAttribute('data-share-project')) track('project_delen_klik', 'whatsapp');
    else if (href.indexOf('wa.me') !== -1) track('whatsapp_klik', 'whatsapp');
    else if (href.indexOf('#offerte') !== -1) {
      var link = new URL(href, location.href);
      var details = quoteDetails(link.searchParams.get('regio'));
      var origin = link.searchParams.get('advies');
      var selected = link.searchParams.get('pakket') || link.searchParams.get('dienst');
      if (['team','keuze','prijs','oplevering','calculator'].includes(origin)) details.offerte_route = origin;
      if (['pure','basis','balance','exclusive','glasvlies','sauzen'].includes(selected)) details.pakket = selected;
      if (href.indexOf('buren=1') !== -1) details.burenkorting = 'ja';
      track('offerte_klik', a.id === 'pcQuote' ? 'prijscalculator' : 'offerte', details);
    }
  });
  var form = document.querySelector('form[action*="formspree"]');
  if (form) {
    var invalidLogged = false;
    form.addEventListener('invalid',function () {
      if (!invalidLogged) problem('invoer');
      invalidLogged = true;
      setTimeout(function () {invalidLogged=false;},0);
    },true);
    // Only a confirmed Formspree response counts as an accepted quote request.
    // Keep the native POST available when JavaScript/fetch is unavailable.
    if (typeof fetch === 'function' && typeof FormData === 'function') {
      var pending = false;
      var submit = form.querySelector('button[type="submit"]');
      var status = form.querySelector('[data-quote-status]');
      if (status && submit) {
        form.addEventListener('submit', async function (event) {
          event.preventDefault();
          if (pending) return;
          if (location.hostname.startsWith('deploy-preview-') && location.hostname.endsWith('.netlify.app')) return;
          var details = {};
          try { details = quoteDetails(); } catch (ignore) {}
          pending = true;
          track('offerte_verzendpoging','formulier',details);
          submit.disabled = true;
          form.setAttribute('aria-busy', 'true');
          status.textContent = 'Je aanvraag wordt verzonden…';
          try {
            var response = await fetch(form.action, {
              method: 'POST',
              body: new FormData(form),
              headers: { Accept: 'application/json' }
            });
            if (!response.ok) {
              problem('server');
              status.textContent = 'Je aanvraag kon niet worden bevestigd. Je gegevens blijven staan. Controleer je gegevens of neem contact op via WhatsApp.';
              return;
            }
            var result = await response.json().catch(function(){ return null; });
            if (!result || result.ok !== true) {
              problem('onbevestigd');
              status.textContent = 'De ontvangst is niet bevestigd. Neem contact op via WhatsApp voordat je opnieuw verzendt.';
              return;
            }
            status.textContent = 'Bedankt! Je offerteaanvraag is ontvangen. We nemen zo snel mogelijk contact met je op.';
            form.reset();
            track('offerte_ontvangen', 'formspree_bevestigd', details);
          } catch (error) {
            problem('netwerk');
            status.textContent = 'We konden de ontvangst niet bevestigen. Je gegevens blijven staan. Neem via WhatsApp contact op voordat je opnieuw verzendt.';
          } finally {
            pending = false;
            submit.disabled = false;
            form.removeAttribute('aria-busy');
          }
        });
      }
    }
    var file = form.querySelector('input[type="file"]');
    if (file) {
      file.addEventListener('change', function () {
        if (this.files && this.files[0] && this.files[0].size > 10 * 1024 * 1024) {
          problem('bestand');
          alert('Dit bestand is groter dan 10 MB. Stuur je plattegrond dan liever via WhatsApp.');
          this.value = '';
        }
      });
    }
  }
})();

/* Offertecontext: alleen bekende projectcodes, geen persoonsgegevens in URL. */
(function(){

  var q=new URLSearchParams(location.search);
  var slug=activeProject;
  var p=Object.prototype.hasOwnProperty.call(projects,slug)?projects[slug]:null;
  if(p){
    document.querySelectorAll('a[href]').forEach(function(a){
      var u;try{u=new URL(a.getAttribute('href'),location.href);}catch(e){return;}
      if(u.origin===location.origin&&(u.pathname==='/prijscalculator/'||(u.pathname==='/'&&u.hash==='#offerte'))){
        u.searchParams.set('project',slug);a.href=u.pathname+u.search+u.hash;
      }else if(u.hostname==='wa.me'&&u.pathname==='/31640837590'&&!a.id){
        var msg=u.searchParams.get('text')||'Hallo, ik ontvang graag een offerte.';
        if(msg.indexOf(p.name)===-1)u.searchParams.set('text',msg+'\nNieuwbouwproject: '+p.name+', '+p.city);
        a.href=u.href;
      }
    });
    var field=document.getElementById('f-project'),place=document.getElementById('f-plaats');
    if(field&&!field.value)field.value=p.name;
    if(place&&!place.value)place.value=p.city;
  }
  // A project code is valid only when it matches the selected public project.
  var projectField = document.getElementById('f-project');
  if (projectField) {
    function identifyProject() {
      var name = projectField.value.trim().toLowerCase();
      var key = Object.keys(projects).find(function (key) {
        return projects[key].name.toLowerCase() === name;
      });
      projectField.dataset.projectCode = key || '';
      projectField.dataset.projectName = key ? projectField.value : '';
    }
    identifyProject();
    projectField.addEventListener('input', identifyProject);
  }
  var cities = {"almere": "Almere", "lelystad": "Lelystad", "dronten": "Dronten", "zeewolde": "Zeewolde", "emmeloord": "Emmeloord", "huizen": "Huizen", "hilversum": "Hilversum", "nijkerk": "Nijkerk", "amersfoort": "Amersfoort", "houten": "Houten", "nieuwegein": "Nieuwegein", "ijsselstein": "IJsselstein", "woerden": "Woerden", "utrecht": "Utrecht", "dordrecht": "Dordrecht", "rotterdam": "Rotterdam", "den-haag": "Den Haag", "breda": "Breda", "leiden": "Leiden", "delft": "Delft", "gouda": "Gouda", "zoetermeer": "Zoetermeer", "gorinchem": "Gorinchem", "alblasserdam": "Alblasserdam", "papendrecht": "Papendrecht", "sliedrecht": "Sliedrecht", "zwijndrecht": "Zwijndrecht", "barendrecht": "Barendrecht", "hendrik-ido-ambacht": "Hendrik-Ido-Ambacht", "ridderkerk": "Ridderkerk"};
  var city = q.get('regio');
  var placeField = document.getElementById('f-plaats');
  if (!p && placeField && !placeField.value && Object.prototype.hasOwnProperty.call(cities,city)) {
    placeField.value = cities[city];
  }
  var pack = document.getElementById('f-pakket');
  if (pack && !q.has('pakket') && q.get('dienst') === 'glasvlies') pack.value = 'glasvlies';
  var b=document.getElementById('f-buren');if(b&&q.get('buren')==='1')b.checked=true;
})();

})();

/* Tijdelijke eindejaarsactie 2026 — vervalt om 00:00 Nederlandse tijd. */
(function () {
  var key = 'dh-prijsactie-2026-gezien';
  var campaign = 'prijsactie-2026';
  var end = Date.parse('2027-01-01T00:00:00+01:00');
  var params = new URLSearchParams(location.search);
  var quoteForm = document.querySelector('form[action*="formspree"]');
  if (params.get('actie') === campaign && quoteForm) {
    var source = document.createElement('input');
    source.type = 'hidden';
    source.name = 'actie';
    source.value = campaign;
    quoteForm.appendChild(source);
  }
  if (Date.now() >= end || params.get('actie') === campaign ||
      location.hash === '#offerte' ||
      /^\/(privacybeleid|algemene-voorwaarden|voorbeeld-meetstaat)(\/|$)/.test(location.pathname)) return;

  function recentlyShown() {
    try {
      return Date.now() - Number(localStorage.getItem(key) || 0) < 86400000;
    } catch (e) {
      try { return sessionStorage.getItem(key) === '1'; } catch (e) { return false; }
    }
  }
  function remember() {
    try { localStorage.setItem(key, String(Date.now())); }
    catch (e) { try { sessionStorage.setItem(key, '1'); } catch (e) {} }
  }
  function event(name) {
    try {
      if (typeof gtag === 'function' && location.hostname === 'denhartog-wandafwerking.nl') {
        gtag('event', name, {event_category: 'conversie', event_label: campaign});
      }
    } catch (e) {}
  }
  if (recentlyShown() || (window.matchMedia && window.matchMedia('(max-width: 700px)').matches)) return;
  setTimeout(function () {
    if (Date.now() >= end || recentlyShown() || document.visibilityState === 'hidden' ||
        location.hash === '#offerte' || (quoteForm && quoteForm.getBoundingClientRect().top < window.innerHeight) ||
        (document.activeElement && document.activeElement.closest('form, input, textarea, select, [contenteditable="true"]'))) return;

    var style = document.createElement('style');
    style.textContent = [
      '#dh-prijsactie{position:fixed;z-index:1000;right:24px;bottom:24px;width:min(410px,calc(100% - 32px));max-height:calc(100vh - 48px);overflow:auto;background:var(--bg,#F4EFE6);color:var(--ink,#2A2622);border:1px solid var(--line,#E4DACB);border-top:5px solid var(--green,#2F5D50);border-radius:20px;padding:27px 26px 23px;box-shadow:0 12px 48px #2A262233;line-height:1.5}',
      '#dh-prijsactie .actie-sluiten{position:absolute;right:11px;top:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:inherit;font:26px/1 var(--sans,Arial);cursor:pointer}',
      '#dh-prijsactie .actie-sluiten:hover{background:var(--bg-alt,#EDE5D7)}',
      '#dh-prijsactie .eyebrow{display:block;margin:0 44px 10px 0}',
      '#dh-prijsactie h2{font-size:clamp(25px,4vw,32px);line-height:1.12;margin:0 20px 12px 0}',
      '#dh-prijsactie p{font-size:15px;margin:0 0 17px}',
      '#dh-prijsactie .btn{width:100%;padding:0 16px}',
      '#dh-prijsactie small{display:block;text-align:center;color:var(--muted,#6B5E4F);font-size:12px;margin-top:12px}',
      '#dh-prijsactie :focus-visible{outline:3px solid var(--green,#2F5D50);outline-offset:3px}',
      '@media(max-width:700px){#dh-prijsactie{right:12px;bottom:max(86px,calc(76px + env(safe-area-inset-bottom)));width:calc(100% - 24px);max-width:410px;max-height:calc(100dvh - 100px);padding:20px 20px 16px}#dh-prijsactie h2{font-size:26px}}'
    ].join('');
    document.head.appendChild(style);

    var box = document.createElement('aside');
    box.id = 'dh-prijsactie';
    box.setAttribute('aria-labelledby', 'dh-prijsactie-titel');
    box.innerHTML = '<button class="actie-sluiten" type="button" aria-label="Prijsactie sluiten">×</button>' +
      '<span class="eyebrow">Eindejaarsactie 2026</span>' +
      '<h2 id="dh-prijsactie-titel">In 2027 verhuizen? Bespaar tot € 4 per m².</h2>' +
      '<p>Vraag vrijblijvend een offerte aan voor je sfeerpakket. Geef uiterlijk 31 december 2026 akkoord op je offerte en behoud de tarieven van 2026, ook als wij het werk in 2027 uitvoeren.</p>' +
      '<a class="btn btn-p" href="/?actie=prijsactie-2026#offerte">Vraag mijn offerte aan</a>' +
      '<small>Akkoord op je offerte vóór 1 januari 2027</small>';
    var link = box.querySelector('a');
    var target = new URL(link.getAttribute('href'), location.origin);
    var project = params.get('project');
    var match = location.pathname.match(/^\/nieuwbouw\/([a-z0-9-]+)\/?$/);
    if (match) project = match[1];
    if (project && /^[a-z0-9-]{1,80}$/.test(project)) target.searchParams.set('project', project);
    link.href = target.pathname + target.search + target.hash;
    function close() {
      box.remove();
      style.remove();
      document.removeEventListener('keydown', onKey);
      clearTimeout(expireTimer);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    box.querySelector('button').addEventListener('click', close);
    link.addEventListener('click', function () { event('prijsactie_klik'); close(); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
    remember();
    event('prijsactie_getoond');
    var expireTimer = setTimeout(close, Math.min(end - Date.now(), 2147483647));
  }, 5000);
})();

/* Verwijder de verlopen campagne ook uit lang geopende pagina's. */
(function(){var end=Date.parse('2027-01-01T00:00:00+01:00');function expire(){if(Date.now()>=end)document.querySelectorAll('.dh-campaign').forEach(function(e){e.hidden=true;});}expire();if(Date.now()<end)setTimeout(expire,Math.min(end-Date.now(),2147483647));})();

/* De tariefdatum is middernacht in Nederland, ook op een apparaat in een andere tijdzone. */
(function(){
  var rates = {pure:'12,00', basis:'16,50', balance:'19,50', exclusive:'23,00'};
  var section = document.getElementById('pakketten');
  if (!section || !document.querySelector('[data-tarief]')) return;
  function showRates(){
    var wait = Date.parse('2027-01-01T00:00:00+01:00')-Date.now();
    if(wait>0){setTimeout(showRates,Math.min(wait,2147483647));return;}
    document.querySelectorAll('[data-tarief]').forEach(function(el){
      var rate = rates[el.dataset.tarief];
      if(rate)el.textContent = '€ '+rate;
    });
    document.querySelectorAll('#f-pakket option').forEach(function(el){
      if(rates[el.value])el.textContent=el.textContent.split(' · ')[0]+' · €'+rates[el.value]+'/m²';
    });
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(el){
      try{
        var obj=JSON.parse(el.textContent);
        if(!obj.hasOfferCatalog)return;
        obj.priceRange='€12,00 - €23,00 per m² incl. btw';
        obj.hasOfferCatalog.itemListElement.forEach(function(offer){
          if(!offer.priceSpecification || !offer.url)return;
          var rate=rates[new URL(offer.url).searchParams.get('pakket')];
          if(!rate)return;
          offer.priceSpecification.price=rate.replace(',','.');
          delete offer.priceSpecification.validThrough;
          offer.priceSpecification.validFrom='2027-01-01';
        });
        el.textContent=JSON.stringify(obj);
      }catch(ignore){}
    });
  }
  showRates();
  window.addEventListener('pageshow',function(){if(Date.now()>=Date.parse('2027-01-01T00:00:00+01:00'))showRates();});
})();
