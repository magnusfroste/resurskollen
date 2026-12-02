/* data.js – Resurskollen. Jordens naturresurser, geografi åk 4–6 (GE.4-6.1.2).
   Allt innehåll är fakta ur Lgr22-området GE.4-6.1.2. Källor: Skolverket (Lgr22),
   Naturvårdsverket, SGU och läroböcker i geografi åk 4–6.
   Scenerna ritas i kod (SVG) – inga bildfiler. */

(function () {
  'use strict';

  /* ---------- ritprimitiver ---------- */
  function sky(moln) {
    var s = '<rect x="0" y="0" width="1000" height="520" fill="#EAF3FB"/>';
    s += '<circle cx="120" cy="86" r="42" fill="#F6D98A"/>';
    if (moln) s += '<ellipse cx="700" cy="80" rx="70" ry="26" fill="#fff" opacity=".85"/><ellipse cx="760" cy="86" rx="50" ry="20" fill="#fff" opacity=".85"/>';
    return s;
  }
  function mark(y, farg) { return '<rect x="0" y="' + y + '" width="1000" height="' + (520 - y) + '" fill="' + farg + '"/>'; }
  function trad(x, y, h) {
    var w = h * 0.45;
    return '<rect x="' + (x - h * 0.06) + '" y="' + (y - h * 0.3) + '" width="' + (h * 0.12) + '" height="' + (h * 0.35) + '" fill="#8A5A33"/>' +
      '<polygon points="' + (x - w) + ',' + (y - h * 0.28) + ' ' + x + ',' + (y - h) + ' ' + (x + w) + ',' + (y - h * 0.28) + '" fill="#4E8C4A"/>' +
      '<polygon points="' + (x - w * 0.82) + ',' + (y - h * 0.55) + ' ' + x + ',' + (y - h * 1.05) + ' ' + (x + w * 0.82) + ',' + (y - h * 0.55) + '" fill="#5CA057"/>';
  }
  function stubbe(x, y, h) {
    return '<rect x="' + (x - h * 0.34) + '" y="' + (y - h) + '" width="' + (h * 0.68) + '" height="' + h + '" fill="#8A5A33"/>' +
      '<ellipse cx="' + x + '" cy="' + (y - h) + '" rx="' + (h * 0.34) + '" ry="' + (h * 0.12) + '" fill="#C79A66"/>';
  }
  function gras(x, y, h, farg) {
    var s = '', k = 5;
    for (var i = 0; i < k; i++) {
      var dx = (i - (k - 1) / 2) * 8;
      s += '<line x1="' + (x + dx) + '" y1="' + y + '" x2="' + (x + dx * 1.8) + '" y2="' + (y - h) + '" stroke="' + (farg || '#5CA057') + '" stroke-width="4" stroke-linecap="round"/>';
    }
    return s;
  }
  function text(x, y, t, storlek) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (storlek || 24) + '" fill="#5C5344">' + t + '</text>';
  }

  /* ---------- scener ---------- */
  var SCENER = {
    /* Nivå 1 – vad är saken gjord av? */
    stol: function () {
      // en trästol snett från sidan: ryggstöd med spjälor, sits och fyra ben
      var s = sky(false) + mark(360, '#E8DCC6');
      s += '<rect x="608" y="300" width="34" height="178" fill="#8F5A27"/>';
      s += '<rect x="376" y="300" width="34" height="178" fill="#8F5A27"/>';
      s += '<rect x="390" y="120" width="42" height="200" rx="6" fill="#A96C31"/>';
      s += '<rect x="586" y="120" width="42" height="200" rx="6" fill="#A96C31"/>';
      s += '<rect x="390" y="120" width="238" height="40" rx="8" fill="#B5793A"/>';
      s += '<rect x="452" y="160" width="22" height="130" fill="#C08A4A"/><rect x="498" y="160" width="22" height="130" fill="#C08A4A"/><rect x="544" y="160" width="22" height="130" fill="#C08A4A"/>';
      s += '<path d="M360 290 L660 290 L690 330 L330 330 Z" fill="#C08A4A"/>';
      s += '<rect x="330" y="330" width="360" height="22" rx="4" fill="#A96C31"/>';
      s += '<rect x="340" y="352" width="38" height="130" fill="#A96C31"/>';
      s += '<rect x="642" y="352" width="38" height="130" fill="#A96C31"/>';
      return s;
    },
    glasflaska: function () {
      var s = sky(false) + mark(400, '#E8DCC6');
      s += '<rect x="458" y="120" width="84" height="80" fill="#A9CBDB"/>';
      s += '<rect x="446" y="112" width="108" height="22" rx="6" fill="#7FAFC4"/>';
      s += '<path d="M458 200 h84 l66 96 v138 a18 18 0 0 1 -18 18 h-180 a18 18 0 0 1 -18 -18 v-138 z" fill="#BFE0EC" stroke="#7FAFC4" stroke-width="5"/>';
      s += '<rect x="452" y="300" width="96" height="120" rx="8" fill="#DCEFF5" stroke="#7FAFC4" stroke-width="3"/>';
      return s;
    },
    troja: function () {
      var s = sky(false) + mark(410, '#E8DCC6');
      s += '<path d="M400 150 l-120 66 44 78 66 -34 v168 h220 v-168 l66 34 44 -78 -120 -66 a72 64 0 0 1 -200 0 z" fill="#8FB4D9" stroke="#5E86AC" stroke-width="5"/>';
      s += '<path d="M400 150 a72 64 0 0 0 200 0" fill="none" stroke="#5E86AC" stroke-width="5"/>';
      return s;
    },
    kabel: function () {
      var s = sky(false) + mark(430, '#E8DCC6');
      s += '<circle cx="440" cy="270" r="120" fill="none" stroke="#B87333" stroke-width="38"/>';
      s += '<circle cx="440" cy="270" r="120" fill="none" stroke="#D89A5A" stroke-width="10"/>';
      s += '<circle cx="440" cy="270" r="58" fill="none" stroke="#B87333" stroke-width="30"/>';
      s += '<rect x="548" y="258" width="250" height="24" rx="12" fill="#B87333"/>';
      s += '<rect x="770" y="250" width="26" height="40" rx="6" fill="#8C8C8C"/>';
      return s;
    },
    sjo: function () {
      var s = sky(true) + mark(300, '#8FC06E');
      s += '<ellipse cx="520" cy="392" rx="368" ry="92" fill="#7FB4D6"/>';
      s += '<ellipse cx="520" cy="392" rx="368" ry="92" fill="none" stroke="#5E93B8" stroke-width="5"/>';
      s += gras(120, 330, 46) + gras(190, 344, 34) + gras(840, 336, 44) + gras(900, 350, 30);
      s += trad(150, 300, 120) + trad(870, 300, 110);
      return s;
    },

    /* Nivå 2 – vilken naturresurs används här? */
    gruva: function () {
      var s = sky(true) + mark(330, '#C8B89A');
      s += '<polygon points="120,330 500,110 880,330" fill="#8A7A66"/>';
      s += '<path d="M424 330 v-96 a76 76 0 0 1 152 0 v96 z" fill="#3A322A"/>';
      s += '<rect x="596" y="372" width="150" height="74" rx="10" fill="#6E6758"/>';
      s += '<circle cx="628" cy="456" r="20" fill="#3A322A"/><circle cx="716" cy="456" r="20" fill="#3A322A"/>';
      s += '<circle cx="636" cy="392" r="12" fill="#B87333"/><circle cx="672" cy="392" r="12" fill="#B87333"/><circle cx="708" cy="392" r="12" fill="#C0C0C0"/>';
      return s;
    },
    aker: function () {
      var s = sky(true) + mark(280, '#E3C97A');
      for (var x = 90; x < 1000; x += 92) s += gras(x, 300, 70, '#C9A94E');
      // traktor från sidan: stort bakhjul under hytten, litet framhjul, motorhuv och avgasrör
      s += '<rect x="690" y="356" width="10" height="70" fill="#3A322A"/>';
      s += '<rect x="580" y="390" width="270" height="62" rx="10" fill="#C9453D"/>';
      s += '<rect x="680" y="360" width="170" height="48" rx="10" fill="#C9453D"/>';
      s += '<rect x="560" y="270" width="130" height="130" rx="10" fill="#C9453D"/>';
      s += '<rect x="578" y="288" width="94" height="66" rx="6" fill="#9CC3D6"/>';
      s += '<rect x="552" y="262" width="146" height="16" rx="6" fill="#A8352F"/>';
      s += '<rect x="694" y="320" width="10" height="44" rx="3" fill="#3A322A"/>';
      s += '<circle cx="620" cy="444" r="58" fill="#3A322A"/><circle cx="620" cy="444" r="24" fill="#E3B547"/>';
      s += '<circle cx="812" cy="468" r="32" fill="#3A322A"/><circle cx="812" cy="468" r="13" fill="#E3B547"/>';
      return s;
    },
    skogsbruk: function () {
      var s = sky(true) + mark(340, '#7FB86A');
      s += trad(180, 350, 190) + trad(320, 360, 160) + trad(760, 350, 200) + trad(900, 360, 165);
      s += '<rect x="430" y="440" width="230" height="34" rx="16" fill="#8A5A33"/>';
      s += '<rect x="430" y="404" width="200" height="34" rx="16" fill="#A97245"/>';
      s += '<ellipse cx="660" cy="457" rx="18" ry="18" fill="#C79A66"/>';
      return s;
    },
    vattenkraft: function () {
      var s = sky(false);
      s += '<rect x="0" y="150" width="1000" height="370" fill="#7FB4D6"/>';
      s += '<rect x="290" y="120" width="420" height="400" fill="#9AA3A8"/>';
      s += '<rect x="290" y="120" width="420" height="54" fill="#B7BEC2"/>';
      s += '<rect x="360" y="290" width="70" height="230" fill="#BFE0EC"/>';
      s += '<rect x="560" y="290" width="70" height="230" fill="#BFE0EC"/>';
      s += '<ellipse cx="500" cy="150" rx="150" ry="30" fill="#8FC7E2"/>';
      // elen: en blixt på kraftverket och en ledning till en stolpe
      s += '<polygon points="510,196 462,262 494,262 476,312 540,236 506,236 528,196" fill="#F2C230" stroke="#B8860B" stroke-width="3"/>';
      s += '<path d="M700 150 L880 30 L960 30" stroke="#5C5344" stroke-width="4" fill="none"/>';
      s += '<path d="M880 30 L850 150 M880 30 L910 150 M862 80 L898 80 M856 115 L904 115" stroke="#5C5344" stroke-width="7" fill="none" stroke-linecap="round"/>';
      return s;
    },
    oljepump: function () {
      var s = sky(true) + mark(390, '#C8B89A');
      // borrhål med olja under marken och en stång från pumpens huvud ned i hålet
      s += '<rect x="384" y="440" width="12" height="80" fill="#3A322A"/>';
      s += '<ellipse cx="390" cy="508" rx="70" ry="12" fill="#2B2520"/>';
      s += '<line x1="390" y1="276" x2="390" y2="452" stroke="#8C8C8C" stroke-width="6"/>';
      s += '<rect x="364" y="440" width="52" height="18" rx="4" fill="#6E6758"/>';
      s += '<rect x="300" y="450" width="400" height="44" rx="8" fill="#5C5344"/>';
      s += '<line x1="440" y1="450" x2="510" y2="250" stroke="#5C5344" stroke-width="22" stroke-linecap="round"/>';
      s += '<line x1="640" y1="450" x2="530" y2="250" stroke="#5C5344" stroke-width="22" stroke-linecap="round"/>';
      s += '<line x1="410" y1="240" x2="700" y2="210" stroke="#6E6758" stroke-width="26" stroke-linecap="round"/>';
      s += '<circle cx="700" cy="212" r="46" fill="#3A322A"/>';
      s += '<path d="M420 210 Q370 214 372 280 L408 280 Q410 250 430 250 Z" fill="#B87333"/>';
      s += '<path d="M470 500 q12 -22 24 0 a12 12 0 0 1 -24 0 Z" fill="#2B2520"/>';
      return s;
    },

    /* Nivå 3 – hur påverkas landskapet? */
    kalhygge: function () {
      var s = sky(true) + mark(360, '#B9A886');
      s += stubbe(180, 380, 60) + stubbe(340, 372, 48) + stubbe(520, 384, 66) + stubbe(700, 374, 52) + stubbe(860, 382, 60);
      s += '<line x1="150" y1="120" x2="110" y2="210" stroke="#8FB4D9" stroke-width="6" stroke-linecap="round"/>';
      s += '<line x1="330" y1="140" x2="290" y2="230" stroke="#8FB4D9" stroke-width="6" stroke-linecap="round"/>';
      s += '<line x1="560" y1="110" x2="520" y2="200" stroke="#8FB4D9" stroke-width="6" stroke-linecap="round"/>';
      s += '<line x1="790" y1="150" x2="750" y2="240" stroke="#8FB4D9" stroke-width="6" stroke-linecap="round"/>';
      s += gras(600, 420, 26, '#8A9A6A') + gras(420, 440, 20, '#8A9A6A');
      return s;
    },
    dagbrott: function () {
      var s = sky(true) + mark(200, '#C8B89A');
      s += '<ellipse cx="500" cy="300" rx="400" ry="150" fill="#8A7A66"/>';
      s += '<ellipse cx="500" cy="310" rx="310" ry="112" fill="#6E6758"/>';
      s += '<ellipse cx="500" cy="320" rx="220" ry="78" fill="#5C5344"/>';
      s += '<ellipse cx="500" cy="330" rx="130" ry="46" fill="#3A322A"/>';
      s += '<rect x="300" y="250" width="120" height="40" rx="8" fill="#B87333"/>';
      return s;
    },
    damm: function () {
      var s = sky(true) + mark(160, '#7FB86A');
      s += '<rect x="0" y="180" width="1000" height="340" fill="#7FB4D6"/>';
      s += '<rect x="150" y="150" width="700" height="90" rx="10" fill="#9AA3A8"/>';
      s += '<rect x="150" y="150" width="700" height="26" fill="#B7BEC2"/>';
      s += '<rect x="470" y="240" width="70" height="280" fill="#BFE0EC"/>';
      s += gras(80, 470, 40, '#5CA057') + gras(920, 470, 40, '#5CA057');
      return s;
    },
    overbetning: function () {
      var s = sky(true) + mark(370, '#B9A886');
      s += gras(120, 430, 22, '#8A9A6A') + gras(300, 450, 18, '#8A9A6A') + gras(700, 440, 20, '#8A9A6A');
      s += '<ellipse cx="500" cy="400" rx="96" ry="60" fill="#EFE6D6"/>';
      s += '<circle cx="600" cy="352" r="40" fill="#EFE6D6"/>';
      s += '<circle cx="588" cy="344" r="7" fill="#3A322A"/><circle cx="614" cy="344" r="7" fill="#3A322A"/>';
      s += '<rect x="430" y="440" width="18" height="52" fill="#5C5344"/><rect x="556" y="440" width="18" height="52" fill="#5C5344"/>';
      s += '<rect x="470" y="448" width="18" height="46" fill="#5C5344"/><rect x="520" y="448" width="18" height="46" fill="#5C5344"/>';
      return s;
    },
    bevattning: function () {
      var s = sky(true) + mark(300, '#8FC06E');
      s += '<rect x="60" y="300" width="220" height="140" rx="20" fill="#7FB4D6"/>';
      s += '<rect x="360" y="440" width="600" height="80" fill="#B9A886"/>';
      s += '<line x1="420" y1="440" x2="420" y2="250" stroke="#6E6758" stroke-width="16" stroke-linecap="round"/>';
      s += '<line x1="760" y1="440" x2="760" y2="250" stroke="#6E6758" stroke-width="16" stroke-linecap="round"/>';
      s += '<path d="M420 250 q60 -80 120 0" fill="none" stroke="#8FC7E2" stroke-width="6"/>';
      s += '<path d="M760 250 q60 -80 120 0" fill="none" stroke="#8FC7E2" stroke-width="6"/>';
      s += gras(500, 470, 40, '#C9A94E') + gras(620, 480, 40, '#C9A94E') + gras(900, 470, 40, '#C9A94E');
      return s;
    }
  };

  /* ---------- uppgifter ---------- */
  var UPPGIFTER = [
    /* Nivå 1 – vad är saken gjord av? (sak → naturresurs) */
    { niva: 1, scen: 'stol', fraga: 'Vad är stolen gjord av?',
      ratt: 'Trä från skogen', fel: ['Metall från en gruva', 'Bomull från en åker'],
      forkl: 'Stolen är gjord av trä. Trä kommer från skogen, som är en naturresurs som växer igen om vi planterar nya träd.' },
    { niva: 1, scen: 'glasflaska', fraga: 'Vad är glasflaskan gjord av?',
      ratt: 'Sand och mineraler', fel: ['Trä från skogen', 'Bomull från en åker'],
      forkl: 'Glas görs av sand som smälts. Sand och mineraler hämtas ur marken, ofta i en gruva.' },
    { niva: 1, scen: 'troja', fraga: 'Vad är tröjan gjord av?',
      ratt: 'Bomull från en åker', fel: ['Sand och mineraler', 'Trä från skogen'],
      forkl: 'Tröjan är gjord av bomull, som odlas på åkrar. Odlingsmark är en naturresurs.' },
    { niva: 1, scen: 'kabel', fraga: 'Vad är kabeln gjord av?',
      ratt: 'Koppar från en gruva', fel: ['Bomull från en åker', 'Trä från skogen'],
      forkl: 'Kabeln är gjord av koppar. Koppar är en metall som bryts ur marken i en gruva.' },
    { niva: 1, scen: 'sjo', fraga: 'Vad är sjön en naturresurs för?',
      ratt: 'Vatten', fel: ['Metaller', 'Bomull'],
      forkl: 'Sjöar och grundvatten ger oss dricksvatten, vatten till odling och vattenkraft.' },

    /* Nivå 2 – vilken naturresurs används här? (plats → resurs) */
    { niva: 2, scen: 'gruva', fraga: 'Vad hämtar man ur en gruva?',
      ratt: 'Metaller och mineraler', fel: ['Bomull och ull', 'Dricksvatten'],
      forkl: 'I en gruva bryter man malm med metaller och mineraler ur marken.' },
    { niva: 2, scen: 'aker', fraga: 'Vad ger odlingsmarken oss?',
      ratt: 'Mat, till exempel vete', fel: ['Metaller och malm', 'Olja och bensin'],
      forkl: 'På odlingsmark odlar vi mat – vete, potatis och grönsaker.' },
    { niva: 2, scen: 'skogsbruk', fraga: 'Vad hämtar vi i skogen?',
      ratt: 'Trä till hus och papper', fel: ['Metaller och malm', 'Dricksvatten'],
      forkl: 'Skogen ger oss trä till hus, möbler och papper, och den renar luften.' },
    { niva: 2, scen: 'vattenkraft', fraga: 'Vad gör ett vattenkraftverk?',
      ratt: 'Gör el av strömmande vatten', fel: ['Renar havsvatten till dricksvatten', 'Bryter metall ur marken'],
      forkl: 'I ett vattenkraftverk driver strömmande vatten en turbin som gör el.' },
    { niva: 2, scen: 'oljepump', fraga: 'Vad hämtar man ur en oljekälla?',
      ratt: 'Olja', fel: ['Sand', 'Vatten'],
      forkl: 'Ur oljekällor hämtas olja som vi gör bensin och plast av. Olja är en ändlig naturresurs.' },

    /* Nivå 3 – hur påverkas landskapet? (användning → följd) */
    { niva: 3, scen: 'kalhygge', fraga: 'Skogen huggs ned helt. Vad kan hända med marken?',
      ratt: 'Den eroderar och sköljs bort', fel: ['Den blir högre och bergig', 'Den blir en sjö'],
      forkl: 'Utan trädens rötter sköljer regnet bort matjorden. Det kallas erosion.' },
    { niva: 3, scen: 'dagbrott', fraga: 'Man bryter malm i ett stort dagbrott. Vad lämnas efter?',
      ratt: 'Ett stort hål i marken', fel: ['En ny skog', 'En bergskedja'],
      forkl: 'Ett dagbrott lämnar ett stort, djupt hål som måste fyllas igen och planteras.' },
    { niva: 3, scen: 'damm', fraga: 'Man bygger en damm över en älv. Vad händer?',
      ratt: 'Fiskens vandring stoppas', fel: ['Älven torkar helt', 'Skogen försvinner'],
      forkl: 'Dammen stoppar fiskar som lax som vandrar upp för att leka. Vattnet ovanför dammen blir en sjö.' },
    { niva: 3, scen: 'overbetning', fraga: 'För många djur betar på samma mark. Vad händer?',
      ratt: 'Marken blir bar och nött', fel: ['Gräset växer snabbare', 'Marken blir skog'],
      forkl: 'När djuren äter upp allt gräs blir marken bar, och vind och regn nöter den.' },
    { niva: 3, scen: 'bevattning', fraga: 'Man vattnar åkern med mycket vatten från en sjö. Vad kan hända?',
      ratt: 'Sjön kan sina och jorden bli salt', fel: ['Sjön fylls på av sig själv', 'Åkern blir en skog'],
      forkl: 'För mycket bevattning kan tömma sjöar och göra jorden salt, så att inget växer.' }
  ];

  /* ---------- fraser appen säger ---------- */
  var FRASER = {
    niva: [
      'Nivå ett. Vad är saken gjord av? Titta på bilden och välj den naturresurs den kommer ifrån.',
      'Nivå två. Vilken naturresurs används här? Titta på bilden och välj det som stämmer.',
      'Nivå tre. Hur påverkas landskapet? Titta på bilden och välj det som stämmer.'
    ],
    fel1: 'Inte riktigt. Titta på bilden en gång till och försök igen.',
    fel2: 'Titta på kortet som pulserar. Där står svaret.',
    klarniva: 'Nivån är klar. Bra jobbat!',
    klar: 'Alla nivåer är klara. Vilken naturresurs-expert du är!',
    start: 'Resurskollen. Jordens naturresurser. Titta på bilden och tryck på det som stämmer.'
  };

  function ritaScen(u) {
    var f = SCENER[u.scen];
    return f ? f() : sky(false);
  }

  /* Alla repliker appen säger, exakt som app.js säger dem. */
  function allaMeningar() {
    var ut = [], sedda = {};
    function l(f) { if (f && !sedda[f]) { sedda[f] = 1; ut.push({ text: f, röst: 'sv' }); } }
    l(FRASER.start);
    FRASER.niva.forEach(l);
    UPPGIFTER.forEach(function (u) { l(u.fraga); l(u.forkl); });
    l(FRASER.fel1); l(FRASER.fel2); l(FRASER.klarniva); l(FRASER.klar);
    return ut;
  }

  window.DL = {
    UPPGIFTER: UPPGIFTER, FRASER: FRASER, ritaScen: ritaScen,
    allaMeningar: allaMeningar, SCENER: SCENER,
    antalUppgifter: UPPGIFTER.length
  };
})();
