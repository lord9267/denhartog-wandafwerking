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

  function track(name, label) {
    if (typeof gtag === 'function') {
      gtag('event', name, { event_category: 'conversie', event_label: label });
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) track('telefoon_klik', href);
    else if (href.indexOf('mailto:') === 0) track('email_klik', href);
    else if (href.indexOf('wa.me') !== -1) track('whatsapp_klik', a.textContent.trim());
    else if (href.indexOf('#offerte') !== -1) track('offerte_klik', a.textContent.trim());
  });
  var form = document.querySelector('form[action*="formspree"]');
  if (form) {
    form.addEventListener('submit', function () { track('offerte_aanvraag', 'formulier_submit'); });
    var file = form.querySelector('input[type="file"]');
    if (file) {
      file.addEventListener('change', function () {
        if (this.files && this.files[0] && this.files[0].size > 10 * 1024 * 1024) {
          alert('Dit bestand is groter dan 10 MB. Stuur je plattegrond dan liever via WhatsApp.');
          this.value = '';
        }
      });
    }
  }
})();

/* Offertecontext: alleen bekende projectcodes, geen persoonsgegevens in URL. */
(function(){
  var projects={"dordts-buiten":{"name":"Dordts Buiten","city":"Dordrecht"},"hofpark-houten":{"name":"Hofpark","city":"Houten"},"eureka-breda":{"name":"Eureka! District","city":"Breda"},"blooming-zwijndrecht":{"name":"Blooming","city":"Zwijndrecht"},"zuydpolder-barendrecht":{"name":"Zuydpolder – Kastanje Erf","city":"Barendrecht"},"timber-rotterdam":{"name":"Timber","city":"Rotterdam"},"the-yard-ii":{"name":"The Yard II","city":"Dordrecht"},"de-hendrik":{"name":"De Hendrik","city":"Dordrecht"},"het-markthuis":{"name":"Het Markthuis","city":"Papendrecht"},"la-vinea":{"name":"La Vinea","city":"Papendrecht"},"passagekwartier":{"name":"Passagekwartier","city":"Zwijndrecht"},"maasterras":{"name":"Maasterras fase 3a","city":"Zwijndrecht"},"kraanspoor":{"name":"Kraanspoor","city":"Hendrik-Ido-Ambacht"},"kloos":{"name":"KLOOS","city":"Alblasserdam"},"waaldijk":{"name":"Waaldijk","city":"Rotterdam"},"walterspark":{"name":"WaltersPark","city":"Rotterdam"},"hofkwartier":{"name":"Hofkwartier","city":"Rotterdam"},"het-bouwershof":{"name":"Het Bouwershof","city":"Rotterdam"},"new-maas":{"name":"New Maas","city":"Rotterdam"},"de-scharnier":{"name":"De Scharnier","city":"Rotterdam"},"post-noord":{"name":"Post Noord","city":"Rotterdam"},"mijnkintbuurt":{"name":"Mijnkintbuurt fase 2","city":"Rotterdam"},"bloom-park":{"name":"Bloom Park","city":"Utrecht"},"de-poortwachter":{"name":"De Poortwachter","city":"Utrecht"},"houtkracht":{"name":"Houtkracht","city":"Utrecht"},"leeuwepoort":{"name":"Leeuwepoort","city":"Utrecht"},"mobius":{"name":"Mobius","city":"Utrecht"},"common-ground":{"name":"Common Ground","city":"Nieuwegein"},"neptunus":{"name":"Neptunus","city":"Maarssen"},"fort-burbank":{"name":"Fort Burbank","city":"Bunnik"},"stadsgeluk":{"name":"Stadsgeluk","city":"Utrecht"},"de-zuster":{"name":"De Zuster","city":"Breda"},"de-burgemeester":{"name":"De Burgemeester","city":"Tilburg"},"loeff":{"name":"LOEFF","city":"Waalwijk"},"koningswei":{"name":"Koningswei","city":"Tilburg"},"zwijsen-ii":{"name":"Zwijsen II","city":"Tilburg"},"vincentius":{"name":"Vincentius","city":"Udenhout"},"de-pieter":{"name":"De Pieter","city":"Tilburg"},"spark":{"name":"SPARK","city":"Eindhoven"},"lightyards":{"name":"Lightyards","city":"Eindhoven"}};
  var q=new URLSearchParams(location.search);
  var match=location.pathname.match(/^\/nieuwbouw\/([^/]+)\/?$/);
  var slug=match?match[1]:q.get('project');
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
  var b=document.getElementById('f-buren');if(b&&q.get('buren')==='1')b.checked=true;
})();