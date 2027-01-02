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
    function menuState(open) {
      nav.classList.toggle('open',open);
      burger.setAttribute('aria-expanded',String(open));
      burger.setAttribute('aria-label',open ? 'Menu sluiten' : 'Menu openen');
    }
    burger.addEventListener('click', function () { menuState(!nav.classList.contains('open')); });
    document.addEventListener('click',function(e) {
      if (nav.classList.contains('open') && !burger.contains(e.target)) menuState(false);
    });
    document.addEventListener('keydown',function(e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        menuState(false);
        burger.focus();
      }
    });
  }

  // Alleen vaste codes per tab. Geen vrije URL-waarden, zoekopdrachten of klik-ID's.
  var adsCampaign = 'dh_behanger_regio_202701';
  var adsKeywords = ['behanger dordrecht','behanger barendrecht','behanger ridderkerk',
    'behanger inhuren','behanger gezocht'];
  function visitSource() {
    var key = 'dh-bron-v1', now = Date.now(), source = 'direct_of_onbekend';
    var allowed = ['google_ads','marktplaats','buren_whatsapp','google','bing','chatgpt','extern','direct_of_onbekend'];
    var campaign = '', keyword = '';
    try {
      var params = new URLSearchParams(location.search);
      var ref = document.referrer ? new URL(document.referrer).hostname : '';
      var tag = (params.get('utm_source') || '').trim().toLowerCase();
      var medium = (params.get('utm_medium') || '').trim().toLowerCase();
      var googleClick = ['gclid','gbraid','wbraid'].some(function (name) {
        return /^[A-Za-z0-9._~-]{8,512}$/.test(params.get(name) || '');
      });
      if ((tag === 'google' && medium === 'cpc') ||
          (googleClick && (!tag || tag === 'google') && !medium)) {
        source = 'google_ads';
        if (params.get('utm_campaign') === adsCampaign) {
          campaign = adsCampaign;
          var term = (params.get('utm_term') || '').trim().toLowerCase();
          if (adsKeywords.includes(term)) keyword = term;
        }
      } else if (tag === 'whatsapp' && params.get('utm_campaign') === 'buren') source = 'buren_whatsapp';
      else if (tag === 'marktplaats') source = 'marktplaats';
      else if (tag === 'chatgpt.com') source = 'chatgpt';
      else if (tag === 'google') source = 'google';
      else if (tag === 'bing') source = 'bing';
      else if (tag || medium || params.has('utm_campaign')) source = 'extern';
      else if (/(^|\.)marktplaats\.nl$/.test(ref)) source = 'marktplaats';
      else if (/(^|\.)chatgpt\.com$/.test(ref)) source = 'chatgpt';
      else if (/(^|\.)google\.(nl|com)$/.test(ref)) source = 'google';
      else if (/(^|\.)bing\.com$/.test(ref)) source = 'bing';
      else if (ref && ref !== location.hostname) source = 'extern';
      else {
        var saved = JSON.parse(sessionStorage.getItem(key));
        if (saved && allowed.includes(saved.code) && now >= saved.time && now - saved.time < 1800000) {
          source = saved.code;
          if (source === 'google_ads' && saved.campaign === adsCampaign) {
            campaign = adsCampaign;
            if (adsKeywords.includes(saved.keyword)) keyword = saved.keyword;
          }
        }
      }
    } catch (ignore) {}
    var attribution = {code:source,time:now,campaign:campaign,keyword:keyword};
    try { sessionStorage.setItem(key,JSON.stringify(attribution)); } catch (ignore) {}
    return attribution;
  }
  var attribution = visitSource();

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
      aanvraagbron: attribution.code,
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
  function isCallback() {
    var request = document.getElementById('aan-type');
    return !!request && request.value === 'Terugbellen';
  }
  function problem(reason, callback) {
    var event = (callback === undefined ? isCallback() : callback) ? 'terugbelverzoek_fout' : 'offerte_fout';
    track(event,reason,{foutsoort:reason});
    track(event + '_' + reason,reason,{foutsoort:reason});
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
    else if (a.hasAttribute('data-share-project') || href.indexOf('https://wa.me/?') === 0) {
      var shared = a.dataset.shareProject;
      track('project_delen_klik', a.hasAttribute('data-na-aanvraag') ? 'na_aanvraag' : 'whatsapp', {
        projectcode: Object.prototype.hasOwnProperty.call(projects, shared) ? shared : (!shared && activeProject) || 'algemeen',
        aanvraagbron: attribution.code
      });
    }
    else if (href.indexOf('https://wa.me/31640837590') === 0) {
      var planning = a.hasAttribute('data-planning');
      track('whatsapp_klik', planning ? 'planning' : 'whatsapp');
      if (planning) track('planning_klik', 'whatsapp');
    }
    else if (href.indexOf('#offerte') !== -1) {
      var link = new URL(href, location.href);
      if (a.hasAttribute('data-snel') || a.id === 'pcCall') {
        track('terugbelverzoek_klik', a.id === 'pcCall' ? 'prijscalculator' : 'terugbellen');
        return;
      }
      var details = quoteDetails(link.searchParams.get('regio'));
      var origin = link.searchParams.get('advies');
      var selected = a.dataset.sfeer || link.searchParams.get('pakket') || link.searchParams.get('dienst');
      if (['team','keuze','prijs','oplevering','calculator'].includes(origin)) details.offerte_route = origin;
      if (['pure','basis','balance','exclusive','glasvlies','sauzen'].includes(selected)) details.pakket = selected;
      if (href.indexOf('buren=1') !== -1) details.burenkorting = 'ja';
      track('offerte_klik', a.id === 'pcQuote' ? 'prijscalculator' : 'offerte', details);
    }
  });
  var form = document.querySelector('form[action*="formspree"]');
  if (form) {
    // Meet de keuze voordat aanvraag.js het formulier omschakelt.
    form.addEventListener('click', function (e) {
      if (e.target.closest('#aan-snel')) track('terugbelverzoek_klik', 'formulier');
      if (e.target.closest('#aan-wijzig') && isCallback()) track('offerte_klik', 'van_terugbellen');
    }, true);
    var invitation = document.getElementById('buren-na-aanvraag');
    // Een project uit de vaste lijst mag gedeeld worden, vrije formulierinvoer nooit.
    function invitationTarget(details) {
      if (!invitation) return '';
      var kind = document.getElementById('bouwsoort');
      var project = document.getElementById('f-project');
      var hasProject = project && !project.disabled && project.value.trim();
      var meters = document.getElementById('f-m2');
      if (!kind || kind.value === 'Bestaande woning' ||
          (meters && !meters.disabled && meters.value !== '' && Number(meters.value) < 100) ||
          (kind.value !== 'Nieuwbouw' && !hasProject && details.burenkorting !== 'ja') ||
          details.wandoppervlak_klasse === 'onder_100' || details.sausdeel === 'plafonds') return '';
      // Huurprojecten en woningen die al afgewerkt worden opgeleverd.
      if (['waaldijk','new-maas','mijnkintbuurt','houtkracht','de-pieter'].includes(details.projectcode)) return '';
      return hasProject && Object.prototype.hasOwnProperty.call(projects,details.projectcode)
        ? details.projectcode : 'algemeen';
    }
    function showInvitation(code) {
      if (!code || !invitation) return;
      var link = invitation.querySelector('[data-share-project]');
      var intro = invitation.querySelector('[data-buren-uitleg]');
      if (!link || !intro) return;
      var known = code !== 'algemeen';
      var path = known ? '/nieuwbouw/' + code + '/' : '/burenkorting/';
      var publicLink = 'https://denhartog-wandafwerking.nl' + path +
        '?utm_source=whatsapp&utm_medium=referral&utm_campaign=buren&utm_content=' + (known ? code : 'na_aanvraag');
      if (['de-boeg-dordrecht','de-hendrik','the-yard-ii','dordts-buiten'].includes(code)) publicLink += '#buren';
      var message = 'Wie wil ook de wanden laten afwerken? Als we tegelijk boeken en Den Hartog onze woningen achter elkaar kan plannen, krijgen we ieder 5% korting. Vanaf 100 m² wand per woning in hetzelfde nieuwbouwproject. ';
      link.href = 'https://wa.me/?text=' + encodeURIComponent(message + publicLink);
      link.dataset.shareProject = code;
      link.setAttribute('data-na-aanvraag','');
      intro.textContent = known ? 'Deel de openbare pagina van ' + projects[code].name + ' met je buren.' :
        'Je kunt de uitleg over burenkorting doorsturen.';
      invitation.hidden = false;
    }
    form.addEventListener('input',function () {
      if (invitation && !invitation.hidden) invitation.hidden = true;
      if (!pending && status && status.textContent) {
        status.textContent = '';
        if (help) help.hidden = true;
      }
    });
    var help = document.getElementById('aan-hulp');
    var invalidLogged = false;
    function contactProblem(reason, callback) {
      problem(reason, callback);
      status.textContent = 'We konden de ontvangst niet bevestigen. Je gegevens blijven staan. Vraag ons eerst of je aanvraag is aangekomen.';
      status.setAttribute('class','form-note aan-fout');
      if (help) help.hidden = false;
      if (status.focus) status.focus({preventScroll:true});
      if (status.scrollIntoView) status.scrollIntoView({block:'center'});
    }
    form.addEventListener('invalid',function () {
      if (!invalidLogged) problem('invoer');
      invalidLogged = true;
      setTimeout(function () {invalidLogged=false;},0);
    },true);
    // Alleen bevestigde inzendingen tellen. De bestaande Ads-import blijft uitsluitend voor offertes.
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
          if (invitation) invitation.hidden = true;
          var callback = isCallback();
          details.aanvraagtype = callback ? 'terugbellen' : 'offerte';
          var invite = callback ? '' : invitationTarget(details);
          if (help) help.hidden = true;
          status.setAttribute('class','form-note');
          pending = true;
          track(callback ? 'terugbelverzoek_verzendpoging' : 'offerte_verzendpoging','formulier',details);
          submit.disabled = true;
          form.setAttribute('aria-busy', 'true');
          status.textContent = 'Je aanvraag wordt verzonden…';
          try {
            var payload = new FormData(form);
            payload.set('aanvraagbron',attribution.code);
            var subject = callback ? 'Nieuw terugbelverzoek' : 'Nieuwe offerteaanvraag';
            if (attribution.code === 'google_ads') subject = '[Google Ads] ' + subject;
            payload.set('_subject',subject + ' via denhartog-wandafwerking.nl');
            if (attribution.campaign) payload.set('google_ads_campagne',attribution.campaign);
            if (attribution.keyword) payload.set('google_ads_zoekwoord',attribution.keyword);
            var response = await fetch(form.action, {
              method: 'POST',
              body: payload,
              headers: { Accept: 'application/json' }
            });
            if (!response.ok) {
              contactProblem('server', callback);
              return;
            }
            var result = await response.json().catch(function(){ return null; });
            if (!result || result.ok !== true) {
              contactProblem('onbevestigd', callback);
              return;
            }
            status.textContent = callback ? 'Bedankt! Je terugbelverzoek is ontvangen. We bellen je zo snel mogelijk terug.' :
              'Bedankt! Je offerteaanvraag is ontvangen. We nemen zo snel mogelijk contact met je op.';
            form.reset();
            track(callback ? 'terugbelverzoek_ontvangen' : 'offerte_ontvangen', 'formspree_bevestigd', details);
            // De offerte is al ontvangen, ook als het delen niet werkt.
            try {
              showInvitation(invite);
              status.focus({preventScroll:true});
            } catch (ignore) {}
          } catch (error) {
            contactProblem('netwerk', callback);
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
      var cityPrices = matchPath && p.city === 'Dordrecht' && u.pathname === '/renovlies-dordrecht/' && u.hash === '#prijzen';
      if(u.origin===location.origin&&(cityPrices||u.pathname==='/prijscalculator/'||(u.pathname==='/'&&u.hash==='#offerte'))){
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
