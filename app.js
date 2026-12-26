/* Soundcape – Bedienung, Wiedergabe, Timer
 * Die Klangerzeugung selbst steht in sound.js.
 *
 * Zwei Ebenen: die **Bibliothek** kennt alle Kulissen nach Kategorien,
 * das **Pult** ist die Auswahl, die auf dem Bildschirm liegt. Nur was im
 * Pult liegt, kann klingen – so bleibt die Ansicht übersichtlich, auch
 * wenn die Bibliothek weiter wächst.
 */
(function () {
  'use strict';

  var APP_VERSION = '1.18';
  var LS = 'soundcape-zustand';

  /* ==================================================================
   * Bibliothek
   * ================================================================== */
  var KATEGORIEN = [
    { id: 'wasser', name: 'Wasser' },
    { id: 'feuer', name: 'Feuer' },
    { id: 'luft', name: 'Wind & Wetter' },
    { id: 'tiere', name: 'Tiere' },
    { id: 'welt', name: 'Menschenwelt' },
    { id: 'synth', name: 'Synth' },
    { id: 'rauschen', name: 'Rauschen' }
  ];

  var KULISSEN = [
    /* --- Wasser --- */
    { id: 'regen', kat: 'wasser', name: 'Regen', unter: 'Gleichmäßiger Landregen', rgb: '110,168,255',
      ikon: '<path d="M12 20a6 6 0 0 1 1.4-11.8A7.5 7.5 0 0 1 27.6 11 5 5 0 0 1 27 20z"/>' +
            '<path d="M13 25l-1.6 5M20 25l-1.6 5M27 25l-1.6 5"/>' },
    { id: 'niesel', kat: 'wasser', name: 'Nieselregen', unter: 'Einzelne Tropfen hörbar', rgb: '134,178,222',
      ikon: '<path d="M12 18a5.5 5.5 0 0 1 1.3-10.8A7 7 0 0 1 26.6 9.5 4.6 4.6 0 0 1 26 18z"/>' +
            '<path d="M11 24h.1M16 27h.1M21 24h.1M26 27h.1M13 31h.1M19 33h.1M25 31h.1"/>' },
    { id: 'strand', kat: 'wasser', name: 'Strand', unter: 'Wellen und Brandung', rgb: '84,198,214',
      ikon: '<circle cx="27.5" cy="11" r="4"/>' +
            '<path d="M5 24c3.2 0 3.2-2.6 6.4-2.6S14.6 24 17.8 24s3.2-2.6 6.4-2.6S27.4 24 30.6 24 34 21.4 35 21.4"/>' +
            '<path d="M5 31c3.2 0 3.2-2.6 6.4-2.6S14.6 31 17.8 31s3.2-2.6 6.4-2.6S27.4 31 30.6 31 34 28.4 35 28.4"/>' },
    { id: 'fluss', kat: 'wasser', name: 'Fluss', unter: 'Über Wasser', rgb: '92,204,152',
      ikon: '<path d="M9 5c0 8 6 10 6 16s-5 8-5 14M31 5c0 8-6 10-6 16s5 8 5 14"/>' +
            '<path d="M15.5 14c1.6 0 1.6 1.6 3.2 1.6s1.6-1.6 3.2-1.6M14 26c1.8 0 1.8 1.6 3.6 1.6S19.4 26 21.2 26"/>' },
    { id: 'bach', kat: 'wasser', name: 'Bach', unter: 'Plätschern über Steine', rgb: '110,206,186',
      ikon: '<path d="M4 13c5 0 5 4 10 4s5-4 10-4 5 4 8 4"/>' +
            '<path d="M4 23c5 0 5 4 10 4s5-4 10-4 5 4 8 4"/>' +
            '<circle cx="13" cy="33" r="2.4"/><circle cx="25" cy="34.5" r="3"/>' +
            '<circle cx="31" cy="8" r="2"/>' },
    { id: 'unterwasser', kat: 'wasser', name: 'Unter Wasser', unter: 'Dumpf, mit Strömung', rgb: '74,146,214',
      ikon: '<path d="M4 9c3.2 0 3.2-2.4 6.4-2.4S13.6 9 16.8 9s3.2-2.4 6.4-2.4S26.4 9 29.6 9 33 6.6 36 6.6"/>' +
            '<circle cx="13" cy="27" r="4.5"/><circle cx="24.5" cy="19.5" r="3"/><circle cx="27" cy="30" r="2"/>' },
    { id: 'blasen', kat: 'wasser', name: 'Blubberblasen', unter: 'Aufsteigende Blasen', rgb: '96,186,230',
      ikon: '<circle cx="14" cy="28" r="6"/><circle cx="26" cy="17" r="4"/>' +
            '<circle cx="17" cy="9" r="2.6"/><circle cx="29" cy="30" r="2.2"/>' },

    /* --- Feuer --- */
    { id: 'feuer', kat: 'feuer', name: 'Lagerfeuer', unter: 'Knistern und Glut', rgb: '245,150,78',
      ikon: '<path d="M20 4c1 6-5 7.5-5 13a5 5 0 0 0 10 0c0-2-1-3.2-1-3.2 3.5 2.2 6 5.6 6 9.7a10 10 0 1 1-20 0C10 15 20 13 20 4z" stroke-linejoin="round"/>' },

    { id: 'kamin', kat: 'feuer', name: 'Kamin', unter: 'Ofen mit leisem Knacken', rgb: '232,132,96',
      // Ofen mit Flamme dahinter
      ikon: '<rect x="6" y="9" width="28" height="24" rx="3"/>' +
            '<path d="M6 15h28M11 33v3M29 33v3"/>' +
            '<path d="M20 20c.6 3-2.6 3.8-2.6 6.4a2.6 2.6 0 0 0 5.2 0c0-1-.5-1.6-.5-1.6 1.8 1.1 2.9 2.6 2.9 4.4" stroke-linejoin="round"/>' },

    /* --- Wind & Wetter --- */
    { id: 'wind', kat: 'luft', name: 'Wind', unter: 'Böen und Säuseln', rgb: '162,180,204',
      ikon: '<path d="M4 13h17a4.5 4.5 0 1 0-4.5-4.5"/>' +
            '<path d="M4 21h22a5 5 0 1 1-5 5"/>' +
            '<path d="M4 29h11.5a3.6 3.6 0 1 1-3.6 3.6"/>' },
    { id: 'donner', kat: 'luft', name: 'Donnergrollen', unter: 'Fern, ohne Regen', rgb: '150,140,240',
      ikon: '<path d="M12 19a6 6 0 0 1 1.4-11.8A7.5 7.5 0 0 1 27.6 10 5 5 0 0 1 27 19z"/>' +
            '<path d="M21 21l-5 7h4.4l-2.2 6.5 7-8.5h-4.6z" stroke-linejoin="round"/>' },
    { id: 'wipfel', kat: 'luft', name: 'Baumwipfel', unter: 'Rascheln im Laub', rgb: '124,196,124',
      ikon: '<path d="M20 34V21"/>' +
            '<path d="M20 5c5.5 0 9 3.6 9 8 3 1 4.6 3.4 4.6 6 0 3.6-3 6-7 6H13.4c-4 0-7-2.4-7-6 0-2.6 1.6-5 4.6-6 0-4.4 3.5-8 9-8z" stroke-linejoin="round"/>' },

    /* --- Tiere --- */
    { id: 'grillen', kat: 'tiere', name: 'Grillen', unter: 'Sommernacht', rgb: '196,206,112',
      // die Grille selbst: Körper, Kopf mit Fühlern, angewinkeltes Sprungbein
      ikon: '<ellipse cx="23" cy="23" rx="10.5" ry="6" transform="rotate(-13 23 23)"/>' +
            '<circle cx="11" cy="27" r="4"/>' +
            '<path d="M9.5 23.5 3 13M11 21.5 5 10.5"/>' +
            '<path d="M20 18.5 24.5 8.5 32 17.5"/>' +
            '<path d="M17 28.5l-2 5.5M22.5 29.5l1 5M28 27l3.5 4.5"/>' },
    { id: 'vogelDe', kat: 'tiere', name: 'Vögel, heimisch', unter: 'Amsel, Meise, Fink', rgb: '146,196,150',
      ikon: '<path d="M13 12a4 4 0 1 1 8 0c0 5 5 5 8 9 2.6 3.4 1 10-6 10-6.5 0-11-4.6-11-11 0-3.4 1-5.6 1-8z" stroke-linejoin="round"/>' +
            '<path d="M15.5 11.2h.1M13 14l-6-2.4 5-1.6M4 34c5-1.4 9-4 11-8"/>' },
    { id: 'moewen', kat: 'tiere', name: 'Möwen', unter: 'Am Hafen', rgb: '150,196,224',
      // zwei fliegende Möwen über der Wasserlinie
      ikon: '<path d="M3 15c4.5 0 6.5-5 9-5s4.5 5 9 5"/>' +
            '<path d="M19 24c3.6 0 5.2-4 7.2-4s3.6 4 7.2 4"/>' +
            '<path d="M4 33c3.4 0 3.4-2.2 6.8-2.2S14.2 33 17.6 33s3.4-2.2 6.8-2.2S27.8 33 31.2 33 34 30.8 36 30.8"/>' },
    { id: 'vogelAfrika', kat: 'tiere', name: 'Vögel, Afrika', unter: 'Savanne am Morgen', rgb: '226,178,96',
      ikon: '<circle cx="29" cy="10" r="5"/>' +
            '<path d="M6 30h28M10 30c0-5 4-8 9-8s9 3 9 8"/>' +
            '<path d="M14 22l-3-4 5 .6"/>' },
    { id: 'wal', kat: 'tiere', name: 'Walgesang', unter: 'Tiefe, lange Rufe', rgb: '106,142,220',
      ikon: '<path d="M4 26c6 0 9-3 13-3s5 3 5 6" />' +
            '<path d="M22 29c4-1 8-4 10-9 1.4 4 3.4 6 4 10-4.6 1.6-9.6 1.4-14-1z" stroke-linejoin="round"/>' +
            '<path d="M8 14c1.6-3 4-4.6 7-4.6"/>' },
    { id: 'bauernhof', kat: 'tiere', name: 'Bauernhof', unter: 'Tauben und Kühe, dumpf', rgb: '214,186,120',
      // Kuhkopf mit Hörnern
      ikon: '<path d="M7 11c0-3 3-4 6-3M33 11c0-3-3-4-6-3"/>' +
            '<path d="M13 8c-3 3-4 8-4 12 0 6 5 11 11 11s11-5 11-11c0-4-1-9-4-12"/>' +
            '<path d="M15 18h.1M25 18h.1"/>' +
            '<path d="M15 25c0-2.5 2.2-4 5-4s5 1.5 5 4-2.2 4-5 4-5-1.5-5-4z"/>' },
    { id: 'katze', kat: 'tiere', name: 'Katzenschnurren', unter: 'Ruhiges Brummen', rgb: '212,160,196',
      ikon: '<path d="M10 16 8.6 6.6 15 11.4a13 13 0 0 1 10 0L31.4 6.6 30 16" stroke-linejoin="round"/>' +
            '<path d="M20 12c6.6 0 11 4.6 11 10.4S26.6 33 20 33 9 28.2 9 22.4 13.4 12 20 12z"/>' +
            '<path d="M16 21h.1M24 21h.1M20 25v1.6M20 26.6c-1.4 1.4-3.4 1.2-4.4-.4M20 26.6c1.4 1.4 3.4 1.2 4.4-.4"/>' },

    /* --- Menschenwelt --- */
    { id: 'froesche', kat: 'tiere', name: 'Frösche', unter: 'Tiefes Quaken am Teich', rgb: '134,196,116',
      // Frosch von vorn: Kopf mit Augen und angewinkelten Beinen
      ikon: '<circle cx="14" cy="12" r="3.5"/><circle cx="26" cy="12" r="3.5"/>' +
            '<path d="M8 20c0-5 5.4-8 12-8s12 3 12 8c0 5.5-5.4 9-12 9s-12-3.5-12-9z"/>' +
            '<path d="M16 25c1.4 1.4 6.6 1.4 8 0"/>' +
            '<path d="M8 22c-3 1-4.5 4-4 8 3 .6 5.6-1 7-3.5M32 22c3 1 4.5 4 4 8-3 .6-5.6-1-7-3.5"/>' },
    { id: 'schnarchen', kat: 'welt', name: 'Leises Schnarchen', unter: 'Ruhiger Atem', rgb: '176,168,214',
      ikon: '<path d="M4 28h12a6 6 0 0 0 6-6v-4a6 6 0 0 1 6-6h4"/>' +
            '<path d="M24 6h7l-7 7h7M28 18h5l-5 5h5"/>' },
    { id: 'zug', kat: 'welt', name: 'Zug in der Ferne', unter: 'Rollen und Stöße', rgb: '150,166,190',
      ikon: '<rect x="9" y="7" width="22" height="19" rx="4"/>' +
            '<path d="M13 13h14M12 33l3.5-5M28 33l-3.5-5"/>' +
            '<circle cx="15" cy="21" r="1.6" fill="currentColor" stroke="none"/>' +
            '<circle cx="25" cy="21" r="1.6" fill="currentColor" stroke="none"/>' },
    { id: 'strasse', kat: 'welt', name: 'Straßengeräusche', unter: 'Vorbeifahrende Autos', rgb: '168,172,180',
      ikon: '<path d="M6 34 15 6M34 34 25 6M20 9v4M20 17v4M20 25v4"/>' },
    { id: 'schale', kat: 'welt', name: 'Klangschale', unter: 'Stehender Ton', rgb: '222,190,130',
      // Schale mit Schlägel und Klangwellen
      ikon: '<path d="M9 18c0 6.5 5 11 11 11s11-4.5 11-11z"/>' +
            '<path d="M5 18h30M27 8l-4 7"/><circle cx="28.5" cy="6.5" r="2.5"/>' +
            '<path d="M6 24c-1.6 1.6-1.6 4.4 0 6M34 24c1.6 1.6 1.6 4.4 0 6"/>' },
    { id: 'glocke', kat: 'welt', name: 'Kirchturmglocke', unter: 'Gleichmäßiges Läuten, fern', rgb: '196,178,156',
      ikon: '<path d="M20 6c-5 0-8 4-8 9 0 6-2 10-3 12h22c-1-2-3-6-3-12 0-5-3-9-8-9z" stroke-linejoin="round"/>' +
            '<path d="M20 3v3M17 31c0 1.8 1.3 3 3 3s3-1.2 3-3"/>' },
    { id: 'om', kat: 'welt', name: 'OM', unter: 'Gesungen, gleichbleibend', rgb: '228,184,140',
      // Om-artiger Kreis mit ruhenden Wellen
      ikon: '<circle cx="20" cy="20" r="14"/>' +
            '<path d="M9 20c3.7 0 3.7-4 7.3-4s3.7 4 7.4 4 3.7-4 7.3-4"/>' +
            '<path d="M20 6v3M20 31v3"/>' },

    /* --- Synth --- */
    { id: 'synthWarm', kat: 'synth', name: 'Warmes Pad', unter: 'Weiche Akkordfläche', rgb: '236,166,120',
      ikon: '<path d="M5 26c0-9 4.5-14 10-14s7 4 7 9 2.5 8 6.5 8S35 25 35 19"/>' +
            '<path d="M5 32c6 0 6-3 12-3s6 3 12 3"/>' },
    { id: 'synthTief', kat: 'synth', name: 'Tiefer Drone', unter: 'Ruhender Grundton', rgb: '148,140,208',
      ikon: '<path d="M4 20h4M32 20h4"/>' +
            '<path d="M8 20c0-7 3-11 6-11s6 4 6 11 3 11 6 11 6-4 6-11"/>' },
    { id: 'synthGlitzer', kat: 'synth', name: 'Glitzern', unter: 'Einzelne helle Töne', rgb: '158,214,240',
      ikon: '<path d="M20 5v8M20 27v8M5 20h8M27 20h8"/>' +
            '<path d="M11 11l5 5M24 24l5 5M29 11l-5 5M16 24l-5 5"/>' +
            '<circle cx="20" cy="20" r="3.5"/>' },
    { id: 'synthSchweb', kat: 'synth', name: 'Schwebung', unter: 'Zwei Töne, die wandern', rgb: '132,206,196',
      ikon: '<path d="M4 15c5.5 0 5.5-7 11-7s5.5 7 11 7 5.5-7 10-7"/>' +
            '<path d="M4 26c5 0 5 7 10 7s5-7 10-7 5 7 12 7"/>' },

    /* --- Rauschen --- */
    { id: 'weiss', kat: 'rauschen', name: 'White Noise', unter: 'Volles Spektrum', rgb: '226,232,242',
      ikon: '<path d="M4 20h2l2-9 2.4 15 2.6-19 2.4 23 2.6-17 2.4 13 2.6-16 2.4 19 2.6-14 2.4 9 2.6-6H36"/>' },
    { id: 'rosa', kat: 'rauschen', name: 'Pink Noise', unter: 'Ausgewogen, sanfter', rgb: '240,168,196',
      ikon: '<path d="M4 20h3l3-7 3.5 12 3.5-16 3.5 18 3.5-11 3.5 8 3.5-6H36"/>' },
    { id: 'braun', kat: 'rauschen', name: 'Brown Noise', unter: 'Dunkel und tief', rgb: '206,164,124',
      ikon: '<path d="M4 20c4 0 4-8 8-8s4 16 8 16 4-14 8-14 4 6 8 6"/>' }
  ];

  var NACH_ID = {};
  KULISSEN.forEach(function (k) { NACH_ID[k.id] = k; });

  var PULT_STANDARD = ['regen', 'strand', 'feuer', 'grillen', 'wind', 'vogelDe'];
  var MAX_FAVORITEN = 10;

  /* ==================================================================
   * Zustand
   * ================================================================== */
  /* Geschwindigkeitsstufen. Der Faktor greift in sound.js auf alles, was ein
   * Tempo hat: Steuerkurven, Impulsdichte, Pausen zwischen Rufen. */
  var TEMPO = { '-1': 0.62, '0': 1, '1': 1.55 };
  var TEMPO_NAME = { '-1': 'langsam', '0': 'normal', '1': 'schnell' };

  /* Stand des gespeicherten Formats. 2 = die Kulissenregler rechnen quadratisch
   * (siehe pegel()). Ältere Stände werden beim Laden einmal umgerechnet. */
  var STAND = 2;

  var st = {
    stand: STAND,
    master: 70,
    pult: PULT_STANDARD.slice(),
    vol: {},
    tempo: {},          // id -> -1 | 0 | 1
    favoriten: [],      // bis zu 10 gespeicherte Mischungen
    an: {},
    fadeMin: 1,
    wach: false,
    einblenden: true,
    stereo: true,
    daemmer: true
  };
  KULISSEN.forEach(function (k) { st.vol[k.id] = 80; });

  function laden() {
    try {
      var roh = localStorage.getItem(LS);
      if (!roh) return;
      var g = JSON.parse(roh);
      if (typeof g.master === 'number') st.master = g.master;

      /* Die Kulissenregler rechnen seit Stand 2 quadratisch, wie der
       * Gesamtregler. Ein alter Stand hat seine Prozentwerte linear gemeint –
       * damit sich beim Update nichts hörbar verschiebt, wird jeder Wert so
       * umgerechnet, dass dieselbe Verstärkung herauskommt: aus 65 % wird
       * 81 %, denn 0,81² = 0,65. */
      var altesMass = !(g.stand >= 2);
      function umVol(v) {
        if (typeof v !== 'number') return v;
        return altesMass ? Math.round(Math.sqrt(Math.max(0, v) / 100) * 100) : v;
      }
      /* umbenennen() steht weiter unten, ist aber als Funktionsdeklaration
       * hochgezogen. Es muss hier mitlaufen: sonst verliert eine umbenannte
       * Kulisse ihre Lautstärke (synthOm -> om fiel durch die NACH_ID-Prüfung
       * und landete wieder auf dem Standardwert). In den Favoriten wurde das
       * schon gezogen, im Hauptvorrat bis 1.17 nicht. */
      if (g.vol) for (var id in g.vol) {
        var vid = umbenennen(id);
        if (NACH_ID[vid]) st.vol[vid] = umVol(g.vol[id]);
      }
      if (typeof g.fadeMin === 'number') st.fadeMin = g.fadeMin;
      if (typeof g.wach === 'boolean') st.wach = g.wach;
      if (typeof g.einblenden === 'boolean') st.einblenden = g.einblenden;
      if (typeof g.stereo === 'boolean') st.stereo = g.stereo;
      if (typeof g.daemmer === 'boolean') st.daemmer = g.daemmer;

      // Alte Namen umbiegen: "gewitter" wurde zu "donner" (Regen getrennt),
      // "feuerstark" ist jetzt schlicht das Feuer auf Stufe "schnell".
      function umbenennen(x) {
        if (x === 'gewitter') return 'donner';
        if (x === 'feuerstark') return 'feuer';
        if (x === 'vogelTropen') return 'moewen';   // Tropenvögel wurden zu Möwen
        if (x === 'synthOm') return 'om';           // OM wird gesungen statt erzeugt
        return x;
      }
      if (g.favoriten && g.favoriten.length) {
        /* Auch in den Favoriten umbenennen – und zwar in allen vier Feldern.
         * Nur das Pult zu ziehen reichte nicht: an/vol/tempo behielten den
         * alten Schlüssel, und beim Laden fiel die Kulisse durch die
         * NACH_ID-Prüfung heraus. Aus einem Favoriten mit OM wäre also ein
         * Favorit ohne OM geworden. */
        var umKeys = function (o, wert) {
          var neu = {};
          for (var k in o) { var z = umbenennen(k); if (NACH_ID[z]) neu[z] = wert ? wert(o[k]) : o[k]; }
          return neu;
        };
        st.favoriten = g.favoriten.slice(0, MAX_FAVORITEN).map(function (f) {
          return {
            name: String(f.name || 'Ohne Namen').slice(0, 40),
            pult: (f.pult || []).map(umbenennen).filter(function (x) { return !!NACH_ID[x]; }),
            an: umKeys(f.an || {}), vol: umKeys(f.vol || {}, umVol), tempo: umKeys(f.tempo || {})
          };
        });
      }
      if (g.tempo) for (var id3 in g.tempo) {
        var z = umbenennen(id3);
        if (NACH_ID[z]) st.tempo[z] = g.tempo[id3];
      }
      if (g.pult && g.pult.indexOf('feuerstark') >= 0 && st.tempo['feuer'] === undefined) {
        st.tempo['feuer'] = 1;    // wer das starke Feuer gewählt hatte, bekommt "schnell"
      }

      function ohneDoppelte(liste) {
        var raus = [];
        liste.forEach(function (x) { if (raus.indexOf(x) < 0) raus.push(x); });
        return raus;
      }

      if (g.pult && g.pult.length) {
        // Doppelte entfernen: aus feuer + feuerstark wird sonst zweimal feuer
        st.pult = ohneDoppelte(g.pult.map(umbenennen).filter(function (x) { return !!NACH_ID[x]; }));
      } else if (g.an) {
        // Stand aus Version 1.0: was damals gewählt war, kommt ins Pult
        var alt = ohneDoppelte(Object.keys(g.an).map(umbenennen).filter(function (x) { return !!NACH_ID[x]; }));
        if (alt.length) st.pult = alt;
      }
      if (!st.pult.length) st.pult = PULT_STANDARD.slice();

      if (g.an) for (var id2 in g.an) {
        var neu = umbenennen(id2);
        if (g.an[id2] && NACH_ID[neu] && st.pult.indexOf(neu) >= 0) st.an[neu] = true;
      }
    } catch (e) { }
  }

  var speicherWartet = 0;
  function speichern() {
    clearTimeout(speicherWartet);
    speicherWartet = setTimeout(function () {
      try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) { }
    }, 300);
  }

  /* ==================================================================
   * Tonpfad
   * ================================================================== */
  var ctx = null, bus = null, vol = null, fade = null, limit = null;
  var streamZiel = null, audioEl = null, direkt = false;
  var szenen = {};
  var laedt = {};       // Kulissen, deren Aufnahmen gerade geholt werden
  var warStumm = false; // stand der Master beim letzten Reglerschritt auf null?
  var laeuft = false;
  var wl = null;

  function aktiveIds() {
    return st.pult.filter(function (id) { return st.an[id]; });
  }
  /* Der Kulissenregler rechnet quadratisch – wie der Gesamtregler und wie das
   * Lautstärkeempfinden. Linear verteilt sich die hörbare Änderung sehr
   * ungleich: von 100 auf 50 ist nur ein Schritt von 6 dB, von 10 auf 5 ebenso,
   * und die untere Hälfte des Weges tut fast nichts. */
  function pegel(id) {
    var x = st.vol[id] / 100;
    return x * x * (Klang.ausgleich[id] || 1);
  }
  function stufe(id) { return st.tempo[id] || 0; }
  function tempoFaktor(id) { return TEMPO[String(stufe(id))] || 1; }
  function masterWert() {
    var x = st.master / 100;
    return x * x;   // quadratisch – entspricht eher dem Lautstärkeempfinden
  }

  function audioAufbau() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();

    bus = ctx.createGain(); bus.gain.value = 1;
    vol = ctx.createGain(); vol.gain.value = masterWert();
    fade = ctx.createGain(); fade.gain.value = 1;

    limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -5;
    limit.knee.value = 12;
    limit.ratio.value = 8;
    limit.attack.value = 0.006;
    limit.release.value = 0.3;

    bus.connect(vol); vol.connect(fade); fade.connect(limit);
    ausgabeVerbinden();
    return true;
  }

  /* Der Ton geht bewusst nicht direkt an ctx.destination, sondern über einen
   * MediaStream in ein <audio>-Element: nur so behandelt das Betriebssystem
   * ihn als Medienwiedergabe und lässt ihn bei gesperrtem Bildschirm laufen. */
  function ausgabeVerbinden() {
    try {
      streamZiel = ctx.createMediaStreamDestination();
      limit.connect(streamZiel);
      audioEl = document.createElement('audio');
      audioEl.setAttribute('playsinline', '');
      audioEl.preload = 'auto';
      audioEl.autoplay = true;
      audioEl.srcObject = streamZiel.stream;
      audioEl.style.display = 'none';
      document.body.appendChild(audioEl);
    } catch (e) {
      aufDirektUmstellen();
    }
  }

  function aufDirektUmstellen() {
    if (direkt) return;
    direkt = true;
    try { if (streamZiel) limit.disconnect(streamZiel); } catch (e) { }
    try { limit.connect(ctx.destination); } catch (e) { }
    try {
      if (audioEl) {
        audioEl.srcObject = null;
        audioEl.src = stilleSchleife();
        audioEl.loop = true;
        audioEl.play()['catch'](function () { });
      }
    } catch (e) { }
  }

  function stilleSchleife() {
    var sr = 8000, n = sr * 2;
    var buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
    function txt(o, s) { for (var i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); }
    txt(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); txt(8, 'WAVEfmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true);
    dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
    txt(36, 'data'); dv.setUint32(40, n * 2, true);
    for (var i = 0; i < n; i++) dv.setInt16(44 + i * 2, (i % 2) ? 1 : -1, true);
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }

  function rampe(param, ziel, sek) {
    var t = ctx.currentTime;
    var jetzt = param.value;
    try { param.cancelScheduledValues(t); } catch (e) { }
    param.setValueAtTime(jetzt, t);
    param.linearRampToValueAtTime(ziel, t + Math.max(0.02, sek));
  }

  // Kulissen mit Tierstimmen brauchen ihre Aufnahmen, bevor sie gebaut werden
  // koennen. Beim ersten Mal wird geladen, danach liegen sie im Speicher.
  // Die Bauoptionen an einer Stelle: sie gehen auch in den Puffer-Schlüssel ein
  function bauOpt(id) {
    return { stereo: st.stereo, tempo: tempoFaktor(id) };
  }

  function szeneAn(id) {
    if (szenen[id] || laedt[id] || !ctx) return;

    /* Schleifenkulissen (Blasen, Grillen) werden einmal gerendert und danach
     * als Schleife abgespielt: aus über zweitausend Web-Audio-Knoten wird
     * einer. Das Rendern dauert einen Moment, deshalb läuft es über denselben
     * Ladezustand wie das Holen einer Aufnahme. */
    if (Klang.istSchleife(id) && !Klang.loopBereit(ctx, id, bauOpt(id))) {
      laedt[id] = true;
      pultAktualisieren();
      Klang.loopPuffer(ctx, id, bauOpt(id)).then(function () {
        delete laedt[id];
        pultAktualisieren();
        if (st.an[id] && laeuft) szeneAn(id);
      })['catch'](function () {
        /* Rendern misslungen: dann eben live erzeugen, das kann die Kulisse
         * genauso. Der Eintrag wird auf 0 gesetzt, damit istSchleife() künftig
         * falsch liefert und es nicht bei jedem Einschalten neu versucht. */
        delete laedt[id];
        Klang.schleifen[id] = 0;
        pultAktualisieren();
        if (st.an[id] && laeuft) szeneAn(id);
      });
      return;
    }

    if (!Klang.bereit(ctx, id)) {
      laedt[id] = true;
      pultAktualisieren();
      Klang.laden(ctx, id).then(function () {
        delete laedt[id];
        pultAktualisieren();
        if (st.an[id] && laeuft) szeneAn(id);
      })['catch'](function (e) {
        delete laedt[id];
        delete st.an[id];
        pultAktualisieren();
        setStatus('Aufnahme für <b>' + NACH_ID[id].name + '</b> lädt nicht – bist du offline?');
      });
      return;
    }

    var g = ctx.createGain();
    g.gain.value = 0;
    g.connect(bus);
    var fertig = Klang.istSchleife(id) ? Klang.loopBereit(ctx, id, bauOpt(id)) : null;
    var b = fertig ? Klang.loopBauen(ctx, id, g, fertig)
                   : Klang.bauen(id, g, bauOpt(id));
    szenen[id] = { b: b, g: g, mess: pegelKnoten(g) };
    rampe(g.gain, pegel(id), st.einblenden ? 8 : 0.6);
    pegelStart();
  }

  // Die Geschwindigkeit geht in den Aufbau ein, also wird die Kulisse
  // neu gebaut. Der kurze Übergang läuft über die übliche Blende.
  function tempoUm(id) {
    var neu = stufe(id) + 1;
    if (neu > 1) neu = -1;
    st.tempo[id] = neu;
    if (szenen[id]) {
      szeneAus(id);
      setTimeout(function () { if (st.an[id] && laeuft) szeneAn(id); }, 260);
    }
    pultAktualisieren();
    speichern();
  }

  function szeneAus(id) {
    delete laedt[id];
    var s = szenen[id];
    if (!s) return;
    delete szenen[id];
    delete pegelGlatt[id];
    if (kachelEl[id]) kachelEl[id].style.removeProperty('--pegel');
    rampe(s.g.gain, 0, 1.2);
    setTimeout(function () {
      s.b.abbau();
      // auch den Messabzweig abhängen – sonst bliebe je Kulisse ein Knoten stehen
      if (s.mess) { try { s.mess.knoten.disconnect(); } catch (e) { } }
      try { s.g.disconnect(); } catch (e) { }
    }, 1500);
  }

  function starten() {
    if (!audioAufbau()) { setStatus('Dieser Browser beherrscht kein Web Audio.'); return; }
    if (!aktiveIds().length) {
      var erste = st.pult[0];
      if (!erste) { blattAuf('bl-bib'); return; }   // leeres Pult: Bibliothek zeigen
      st.an[erste] = true;
      pultAktualisieren(); speichern();
    }

    if (ctx.resume) ctx.resume();
    if (audioEl) { var p = audioEl.play(); if (p && p['catch']) p['catch'](function () { }); }

    aktiveIds().forEach(szeneAn);
    laeuft = true;
    pegelStart();
    daemmerWecken();
    rampe(vol.gain, masterWert(), 0.2);
    timerPlanen();
    setTimeout(ausgabePruefen, 900);
    ui();
    sessionSetzen();
  }

  function stoppen(sanft) {
    laeuft = false;
    pegelStop();
    daemmerWecken();
    Object.keys(szenen).forEach(szeneAus);
    clearTimeout(timer.tid);
    setTimeout(function () {
      if (!laeuft && ctx && ctx.suspend) ctx.suspend();
    }, sanft === false ? 200 : 1700);
    ui();
    sessionSetzen();
  }

  function ausgabePruefen() {
    if (direkt || !laeuft) return;
    var ok = audioEl && !audioEl.paused && audioEl.currentTime > 0;
    if (!ok) aufDirektUmstellen();
  }

  function namenKurz() {
    var namen = aktiveIds().map(function (id) { return NACH_ID[id].name; });
    if (!namen.length) return '';
    if (namen.length <= 2) return namen.join(' + ');
    return namen.length + ' Kulissen';
  }

  function sessionSetzen() {
    if (!('mediaSession' in navigator)) return;
    try {
      if (window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: namenKurz() || 'Soundcape',
          artist: 'Soundcape',
          album: timer.ziel ? 'Timer bis ' + uhrzeit(timer.ziel) : 'Endlos',
          artwork: [
            { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }
          ]
        });
      }
      navigator.mediaSession.playbackState = laeuft ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', function () { starten(); });
      navigator.mediaSession.setActionHandler('pause', function () { stoppen(); });
      navigator.mediaSession.setActionHandler('stop', function () { stoppen(); });
    } catch (e) { }
  }

  /* ==================================================================
   * Timer
   * ================================================================== */
  var timer = { ziel: 0, tid: 0 };

  function timerSetzen(zielMs) {
    timer.ziel = zielMs || 0;
    timerPlanen();
    ui();
    sessionSetzen();
  }

  /* Das Ausblenden wird fest in den Tonpfad geschrieben. Damit läuft es
   * sekundengenau weiter, auch wenn das Handy die JS-Zeitgeber einfriert. */
  function timerPlanen() {
    clearTimeout(timer.tid);
    if (!ctx) return;
    var t = ctx.currentTime;
    try { fade.gain.cancelScheduledValues(t); } catch (e) { }

    if (!timer.ziel) { fade.gain.setValueAtTime(1, t); return; }

    var rest = (timer.ziel - Date.now()) / 1000;
    if (rest <= 0) { timerEnde(); return; }

    var fd = Math.min(st.fadeMin * 60, Math.max(0, rest - 1));
    fade.gain.setValueAtTime(1, t);
    if (rest > fd) fade.gain.setValueAtTime(1, t + (rest - fd));
    if (fd > 0.5) fade.gain.linearRampToValueAtTime(0.0001, t + rest);
    else fade.gain.setValueAtTime(0.0001, t + rest);

    timer.tid = setTimeout(timerEnde, rest * 1000 + 400);
  }

  function timerEnde() {
    timer.ziel = 0;
    clearTimeout(timer.tid);
    stoppen(false);
    if (ctx) { try { fade.gain.cancelScheduledValues(ctx.currentTime); } catch (e) { } fade.gain.value = 1; }
    ui();
    setStatus('Timer abgelaufen – Ton beendet.');   // nach ui(), sonst überschreibt es die Meldung
  }

  function restText() {
    if (!timer.ziel) return '';
    var s = Math.max(0, Math.round((timer.ziel - Date.now()) / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sek = s % 60;
    if (h) return h + ':' + zwei(m) + ':' + zwei(sek);
    return m + ':' + zwei(sek);
  }
  function zwei(n) { return (n < 10 ? '0' : '') + n; }
  function uhrzeit(ms) {
    var d = new Date(ms);
    return zwei(d.getHours()) + ':' + zwei(d.getMinutes());
  }

  /* ==================================================================
   * Oberfläche
   * ================================================================== */
  var $ = function (id) { return document.getElementById(id); };

  /* ==================================================================
   * Pegelanzeige
   *
   * Jede laufende Kulisse bekommt einen AnalyserNode als Abzweig. Eine
   * rAF-Schleife liest ihn aus und setzt je Kachel die CSS-Variable
   * --pegel, dazu --summe für den Schein im Hintergrund.
   *
   * Das ist **reine Anzeige und hängt nicht im Klangpfad**: der Grundsatz
   * „kein Zeitgeber in sound.js" bleibt unberührt, denn hier wird nichts
   * gesteuert, nur gemessen. Die Schleife ruht, sobald der Ton steht oder
   * die Seite im Hintergrund liegt – sonst liefe sie beim Einschlafen
   * stundenlang für ein Bild, das niemand sieht.
   * ================================================================== */
  var kachelEl = {};        // id -> Kachel im Pult
  var pegelBild = 0;        // laufende rAF-Anforderung
  var pegelGlatt = {};      // geglätteter Wert je Kulisse

  function pegelKnoten(g) {
    if (!ctx.createAnalyser) return null;
    var a = ctx.createAnalyser();
    a.fftSize = 1024;                 // gut 20 ms Fenster: ruhig genug, billig
    a.smoothingTimeConstant = 0;      // geglättet wird unten, nachvollziehbar
    try { g.connect(a); } catch (e) { return null; }
    return { knoten: a, puffer: new Uint8Array(a.fftSize) };
  }

  function pegelSchritt() {
    pegelBild = 0;
    if (!laeuft || document.hidden) return;
    var summe = 0;
    for (var id in szenen) {
      var s = szenen[id];
      if (!s.mess) continue;
      s.mess.knoten.getByteTimeDomainData(s.mess.puffer);
      var p = s.mess.puffer, q = 0;
      for (var i = 0; i < p.length; i++) { var v = (p[i] - 128) / 128; q += v * v; }
      /* Die Wurzel spreizt den leisen Bereich: ohne sie stünde der Balken
       * fast immer am linken Anschlag. */
      var ziel = Math.min(1, Math.sqrt(Math.sqrt(q / p.length) * 6));
      var alt = pegelGlatt[id] || 0;
      // schnell hoch, langsam zurück – sonst zappelt der Balken
      pegelGlatt[id] = alt + (ziel - alt) * (ziel > alt ? 0.4 : 0.09);
      summe += pegelGlatt[id];
      var el = kachelEl[id];
      if (el) el.style.setProperty('--pegel', (0.05 + pegelGlatt[id] * 0.95).toFixed(3));
    }
    document.documentElement.style.setProperty('--summe', Math.min(1, summe * 0.8).toFixed(3));
    pegelBild = requestAnimationFrame(pegelSchritt);
  }

  /* ---- Dämmerung ----
   * Nach einer Minute ohne Berührung legt sich der Schleier über die
   * Oberfläche, solange Ton läuft. Der Zeitgeber ist unbedenklich: er steuert
   * nichts am Klang, und wenn das Handy ihn im Hintergrund einfriert, ist
   * ohnehin niemand da, der hinsieht. */
  var DAEMMER_MS = 60000;
  var daemmerTid = 0;

  function daemmerZeigen(an) {
    var el = $('daemmer');
    if (el) el.classList.toggle('an', !!an);
  }

  function daemmerWecken() {
    clearTimeout(daemmerTid);
    daemmerZeigen(false);
    if (!st.daemmer || !laeuft) return;
    daemmerTid = setTimeout(function () {
      if (st.daemmer && laeuft && !document.hidden) daemmerZeigen(true);
    }, DAEMMER_MS);
  }

  function pegelStart() {
    if (pegelBild || !window.requestAnimationFrame) return;
    pegelBild = requestAnimationFrame(pegelSchritt);
  }

  function pegelStop() {
    if (pegelBild) cancelAnimationFrame(pegelBild);
    pegelBild = 0;
    document.documentElement.style.setProperty('--summe', '0');
    for (var id in kachelEl) kachelEl[id].style.removeProperty('--pegel');
    pegelGlatt = {};
  }

  function ikonSvg(k, klasse) {
    return '<svg class="' + klasse + '" viewBox="0 0 40 40" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round">' + k.ikon + '</svg>';
  }

  /* ---- Das Pult: die Kacheln auf dem Bildschirm ---- */
  function pultBauen() {
    var raster = $('raster');
    raster.innerHTML = '';
    kachelEl = {};

    st.pult.forEach(function (id) {
      var k = NACH_ID[id];
      if (!k) return;
      var el = document.createElement('div');
      el.className = 'kachel';
      el.dataset.id = k.id;
      el.style.setProperty('--k-rgb', k.rgb);
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', k.name + ' – ' + k.unter);
      el.innerHTML =
        '<div class="k-kopf">' + ikonSvg(k, 'k-ikon') +
          '<div><div class="k-name">' + k.name + '</div>' +
          '<div class="k-unter">' + k.unter + '</div></div>' +
        '</div>' +
        '<div class="k-regler">' +
          '<input type="range" min="0" max="100" value="' + st.vol[k.id] + '" ' +
          'aria-label="Lautstärke ' + k.name + '">' +
          '<span class="k-proz">' + st.vol[k.id] + '%</span>' +
        '</div>' +
        '<button class="k-tempo" aria-label="Geschwindigkeit ' + k.name + '">' +
          '<span class="t-s" data-t="-1">langsam</span>' +
          '<span class="t-s" data-t="0">normal</span>' +
          '<span class="t-s" data-t="1">schnell</span>' +
        '</button>' +
        '<div class="k-pegel" aria-hidden="true"><i></i></div>';

      var regler = el.querySelector('input');
      var proz = el.querySelector('.k-proz');
      var tempoKnopf = el.querySelector('.k-tempo');

      tempoKnopf.addEventListener('click', function (e) {
        e.stopPropagation();       // sonst schaltet die Kachel mit um
        tempoUm(k.id);
      });

      ['pointerdown', 'click', 'touchstart'].forEach(function (ev) {
        regler.addEventListener(ev, function (e) { e.stopPropagation(); },
          ev === 'touchstart' ? { passive: true } : false);
      });
      regler.addEventListener('input', function () {
        st.vol[k.id] = +regler.value;
        proz.textContent = regler.value + '%';
        if (szenen[k.id]) rampe(szenen[k.id].g.gain, pegel(k.id), 0.15);
        farbeSetzen();
        speichern();
      });

      el.addEventListener('click', function () { umschalten(k.id); });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); umschalten(k.id); }
      });

      kachelEl[k.id] = el;
      raster.appendChild(el);
    });

    // Kachel zum Öffnen der Bibliothek
    var plus = document.createElement('button');
    plus.className = 'kachel kachel-plus';
    plus.id = 'kachel-plus';
    plus.setAttribute('aria-label', 'Kulissen hinzufügen oder entfernen');
    plus.innerHTML =
      '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">' +
      '<path d="M20 12v16M12 20h16"/></svg>' +
      '<span>Kulissen<br>hinzufügen</span>';
    plus.addEventListener('click', function () { blattAuf('bl-bib'); });
    raster.appendChild(plus);

    pultAktualisieren();
  }

  function pultAktualisieren() {
    var kacheln = document.querySelectorAll('.kachel[data-id]');
    for (var i = 0; i < kacheln.length; i++) {
      var el = kacheln[i];
      var id = el.dataset.id;
      var an = !!st.an[id];
      el.classList.toggle('an', an);
      // gewählt, aber pausiert: der Pegelstrich steht still statt zu fehlen
      el.classList.toggle('ruht', an && !laeuft);
      el.classList.toggle('laedt', !!laedt[id]);
      el.setAttribute('aria-pressed', an ? 'true' : 'false');

      var s = stufe(id);
      var knopf = el.querySelector('.k-tempo');
      if (knopf) {
        knopf.title = 'Geschwindigkeit: ' + TEMPO_NAME[String(s)];
        var segmente = knopf.querySelectorAll('.t-s');
        for (var j = 0; j < segmente.length; j++) {
          segmente[j].classList.toggle('gewaehlt', +segmente[j].dataset.t === s);
        }
      }
    }
    farbeSetzen();
  }

  function umschalten(id) {
    if (st.an[id]) {
      delete st.an[id];
      szeneAus(id);
      if (!aktiveIds().length && laeuft) stoppen();
    } else {
      st.an[id] = true;
      if (!laeuft) starten();
      else szeneAn(id);
    }
    pultAktualisieren();
    speichern();
    ui();
    sessionSetzen();
  }

  /* ---- Die Bibliothek: alle Kulissen nach Kategorien ---- */
  function bibliothekBauen() {
    var box = $('bib-liste');
    box.innerHTML = '';

    KATEGORIEN.forEach(function (kat) {
      var drin = KULISSEN.filter(function (k) { return k.kat === kat.id; });
      if (!drin.length) return;

      var h = document.createElement('h3');
      h.textContent = kat.name;
      box.appendChild(h);

      drin.forEach(function (k) {
        var z = document.createElement('button');
        z.className = 'bib-zeile';
        z.dataset.id = k.id;
        z.style.setProperty('--k-rgb', k.rgb);
        z.innerHTML =
          ikonSvg(k, 'bib-ikon') +
          '<span class="bib-text"><span class="bib-name">' + k.name + '</span>' +
          '<span class="bib-unter">' + k.unter + '</span></span>' +
          '<span class="bib-schalter" aria-hidden="true"></span>';
        z.addEventListener('click', function () { pultUm(k.id); });
        box.appendChild(z);
      });
    });
    bibliothekAktualisieren();
  }

  function bibliothekAktualisieren() {
    var zeilen = document.querySelectorAll('.bib-zeile');
    for (var i = 0; i < zeilen.length; i++) {
      var z = zeilen[i];
      var drin = st.pult.indexOf(z.dataset.id) >= 0;
      z.classList.toggle('drin', drin);
      z.setAttribute('aria-pressed', drin ? 'true' : 'false');
    }
    $('bib-zahl').textContent = st.pult.length === 1
      ? '1 Kulisse im Pult'
      : st.pult.length + ' Kulissen im Pult';
  }

  /* ---- Favoriten: benannte Mischungen ----
   * Gespeichert wird, was die Mischung ausmacht: welche Kulissen auf dem Pult
   * liegen, welche davon laufen, ihre Lautstärken und Geschwindigkeiten. */
  function favoritSpeichern(name) {
    var aktiv = aktiveIds();
    if (!aktiv.length) { setStatus('Erst eine Mischung starten, dann speichern.'); return false; }
    if (st.favoriten.length >= MAX_FAVORITEN) {
      setStatus('Es sind schon ' + MAX_FAVORITEN + ' Favoriten gespeichert – lösch erst einen.');
      return false;
    }
    var vol = {}, tempo = {};
    st.pult.forEach(function (id) {
      vol[id] = st.vol[id];
      if (st.tempo[id]) tempo[id] = st.tempo[id];
    });
    var an = {};
    aktiv.forEach(function (id) { an[id] = true; });
    st.favoriten.push({ name: name.slice(0, 40), pult: st.pult.slice(), an: an, vol: vol, tempo: tempo });
    speichern();
    favoritenBauen();
    return true;
  }

  function favoritLaden(i) {
    var f = st.favoriten[i];
    if (!f) return;
    // erst alles Laufende abräumen
    aktiveIds().forEach(function (id) { delete st.an[id]; szeneAus(id); });
    st.pult = (f.pult || []).filter(function (id) { return !!NACH_ID[id]; });
    for (var id in f.vol) if (NACH_ID[id]) st.vol[id] = f.vol[id];
    st.tempo = {};
    for (var id2 in f.tempo) if (NACH_ID[id2]) st.tempo[id2] = f.tempo[id2];
    st.an = {};
    for (var id3 in f.an) if (NACH_ID[id3] && st.pult.indexOf(id3) >= 0) st.an[id3] = true;
    pultBauen();
    bibliothekAktualisieren();
    if (!laeuft) starten(); else aktiveIds().forEach(szeneAn);
    speichern(); ui(); sessionSetzen();
    blattZu('bl-fav');
    setStatus('<b>' + f.name + '</b> geladen');
  }

  function favoritLoeschen(i) {
    st.favoriten.splice(i, 1);
    speichern();
    favoritenBauen();
  }

  function favoritenBauen() {
    var box = $('fav-liste');
    box.innerHTML = '';
    if (!st.favoriten.length) {
      var leer = document.createElement('p');
      leer.className = 'hinweis';
      leer.textContent = 'Noch nichts gespeichert. Stell dir eine Mischung zusammen und sichere sie unten unter einem Namen.';
      box.appendChild(leer);
    }
    st.favoriten.forEach(function (f, i) {
      var namen = (f.pult || []).filter(function (id) { return f.an[id]; })
        .map(function (id) { return NACH_ID[id] ? NACH_ID[id].name : id; });
      var z = document.createElement('div');
      z.className = 'fav-zeile';
      z.innerHTML =
        '<button class="fav-laden">' +
          '<span class="fav-name"></span>' +
          '<span class="fav-inhalt"></span>' +
        '</button>' +
        '<button class="fav-weg" aria-label="Favorit löschen">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
          '<path d="M6 6l12 12M18 6L6 18"/></svg></button>';
      z.querySelector('.fav-name').textContent = f.name;
      z.querySelector('.fav-inhalt').textContent =
        namen.length ? namen.join(' · ') : 'leer';
      z.querySelector('.fav-laden').addEventListener('click', function () { favoritLaden(i); });
      z.querySelector('.fav-weg').addEventListener('click', function () { favoritLoeschen(i); });
      box.appendChild(z);
    });
    $('fav-zahl').textContent = st.favoriten.length + ' von ' + MAX_FAVORITEN;
    $('fav-name-feld').disabled = st.favoriten.length >= MAX_FAVORITEN;
    $('fav-sichern').disabled = st.favoriten.length >= MAX_FAVORITEN;
  }

  // Kulisse ins Pult legen oder herausnehmen
  function pultUm(id) {
    var i = st.pult.indexOf(id);
    if (i >= 0) {
      st.pult.splice(i, 1);
      if (st.an[id]) {                    // lief sie noch, wird sie mit ausgeschaltet
        delete st.an[id];
        szeneAus(id);
        if (!aktiveIds().length && laeuft) stoppen();
      }
    } else {
      st.pult.push(id);
    }
    pultBauen();
    bibliothekAktualisieren();
    speichern();
    ui();
  }

  // Der Hintergrund nimmt die Farbe der lautesten aktiven Kulisse an.
  function farbeSetzen() {
    var beste = null, bester = -1;
    aktiveIds().forEach(function (id) {
      if (st.vol[id] > bester) { bester = st.vol[id]; beste = id; }
    });
    document.documentElement.style.setProperty(
      '--akzent-rgb', beste ? NACH_ID[beste].rgb : '110,168,255');
  }

  function setStatus(t) { $('status').innerHTML = t; }

  function ui() {
    pultAktualisieren();   // der ruhende Pegelstrich hängt am Wiedergabezustand
    var btn = $('btn-play');
    btn.classList.toggle('laeuft', laeuft);
    btn.setAttribute('aria-label', laeuft ? 'Pause' : 'Abspielen');
    $('play-ikon').innerHTML = laeuft
      ? '<path d="M8 5h3.4v14H8zM12.6 5H16v14h-3.4z"/>'
      : '<path d="M8 5.5v13l11-6.5z"/>';

    var kurz = namenKurz();
    if (!kurz) setStatus(st.pult.length ? 'Wähle eine Kulisse.' : 'Das Pult ist leer – füge Kulissen hinzu.');
    else if (laeuft && st.master === 0)
      // sonst steht hier "läuft", während nichts zu hören ist
      setStatus('<b>' + kurz + '</b> läuft · Gesamtlautstärke steht auf 0 %');
    else if (laeuft) setStatus('<b>' + kurz + '</b> läuft' + (timer.ziel ? ' · noch ' + restText() : ''));
    else setStatus('<b>' + kurz + '</b> · pausiert');

    $('chip-timer').classList.toggle('aktiv', !!timer.ziel);
    $('chip-timer-txt').textContent = timer.ziel ? restText() : 'Timer';

    $('master').value = st.master;
    $('master-proz').textContent = st.master + ' %';

    $('timer-lage').textContent = timer.ziel
      ? 'Der Ton endet um ' + uhrzeit(timer.ziel) + ' Uhr.'
      : 'Der Ton läuft, bis du ihn beendest.';
    $('timer-uhr').textContent = timer.ziel ? restText() : '–';
    $('timer-uhr-unter').textContent = timer.ziel
      ? (st.fadeMin > 0 ? 'letzte ' + st.fadeMin + ' Min. langsam leiser' : 'ohne Ausblenden')
      : 'kein Timer gesetzt';
  }

  /* ---- Blätter ---- */
  function blattAuf(id) { $(id).classList.add('offen'); }
  function blattZu(id) { $(id).classList.remove('offen'); }
  function blattVerdrahten(id) {
    $(id).addEventListener('click', function (e) { if (e.target === $(id)) blattZu(id); });
  }

  /* ---- Als App installieren ----
   * Chrome/Edge liefern einen echten Installationsdialog, den der Browser uns über
   * 'beforeinstallprompt' überlässt (früh mitgeschnitten im Kopf der Seite).
   * Safari auf dem iPhone hat so etwas nicht – dort hilft nur die Anleitung. */
  var pwaEreignis = null;   // der aufgehobene Dialog
  var pwaMoeglich = false;  // gab es den Dialog schon einmal? (nach Abbruch kommt er nicht wieder)

  function pwaSchonApp() {
    return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ||
      navigator.standalone === true;
  }
  function pwaIos() {
    var ua = navigator.userAgent;
    // iPadOS meldet sich seit 13 als Mac – am Touch erkennbar
    var ios = /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return ios && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  }
  function pwaKnopfZeigen() {
    // Ohne Dialog nur auf iOS anbieten: anderswo wüssten wir nicht, ob es überhaupt geht
    var zeigen = !pwaSchonApp() && (pwaEreignis || pwaMoeglich || pwaIos());
    $('btn-pwa').classList.toggle('verstecken', !zeigen);
  }
  function pwaBlattAuf() {
    var direkt = !!pwaEreignis, ios = !direkt && pwaIos();
    $('pwa-direkt').classList.toggle('verstecken', !direkt);
    $('pwa-ios').classList.toggle('verstecken', !ios);
    $('pwa-allg').classList.toggle('verstecken', direkt || ios);
    blattAuf('bl-pwa');
  }
  function pwaVerdrahten() {
    pwaEreignis = window.__pwaPrompt || null;
    pwaMoeglich = !!pwaEreignis;
    window.addEventListener('pwa-bereit', function () {
      pwaEreignis = window.__pwaPrompt; pwaMoeglich = true; pwaKnopfZeigen();
    });
    window.addEventListener('appinstalled', function () {
      pwaEreignis = window.__pwaPrompt = null; pwaMoeglich = false;
      blattZu('bl-pwa'); pwaKnopfZeigen();
    });
    $('btn-pwa').addEventListener('click', pwaBlattAuf);
    $('pwa-fertig').addEventListener('click', function () { blattZu('bl-pwa'); });
    $('pwa-los').addEventListener('click', function () {
      var e = pwaEreignis;
      if (!e) { pwaBlattAuf(); return; }
      pwaEreignis = window.__pwaPrompt = null;  // jeder Dialog gilt nur einmal
      blattZu('bl-pwa');
      e.prompt();
    });
    blattVerdrahten('bl-pwa');
    pwaKnopfZeigen();
  }

  /* ---- Wake Lock ---- */
  function wachSetzen(an) {
    if (an && navigator.wakeLock) {
      navigator.wakeLock.request('screen').then(function (l) {
        wl = l;
        l.addEventListener('release', function () { wl = null; });
      })['catch'](function () { });
    } else if (!an && wl) {
      try { wl.release(); } catch (e) { }
      wl = null;
    }
  }

  /* ==================================================================
   * Willkommen-Gruss
   * ==================================================================
   * Der Gruss steht schon im Markup (index.html, direkt unter <body>) und ist
   * beim Aufschlagen der Seite sichtbar. Hier wird er nur noch abgeraeumt:
   * nach WK_DAUER von selbst, auf Tippen oder Tastendruck sofort.
   */
  var WK_DAUER = 2300, WK_BLENDE = 500;

  function willkommenAbraeumen() {
    var el = window.__willkommen;
    if (!el) return;
    var ab = null;
    function weg() {
      if (!el.isConnected) return;
      clearTimeout(ab);
      el.classList.add('fort');
      setTimeout(function () { el.remove(); }, WK_BLENDE);
      document.removeEventListener('keydown', weg, true);
    }
    ab = setTimeout(weg, WK_DAUER);
    el.addEventListener('pointerdown', weg);
    document.addEventListener('keydown', weg, true);
  }

  /* ==================================================================
   * Start
   * ================================================================== */
  function init() {
    laden();
    willkommenAbraeumen();
    pultBauen();
    bibliothekBauen();
    ui();

    $('version').textContent = 'Soundcape ' + APP_VERSION;
    $('version2').textContent = 'Soundcape ' + APP_VERSION;

    $('btn-play').addEventListener('click', function () {
      if (laeuft) stoppen(); else starten();
    });

    $('master').addEventListener('input', function () {
      st.master = +$('master').value;
      $('master-proz').textContent = st.master + ' %';
      if (ctx) rampe(vol.gain, masterWert(), 0.1);
      // Statuszeile auffrischen, wenn die Stummstellung beginnt *oder endet* –
      // sonst bliebe der Hinweis nach dem Wiederaufdrehen stehen.
      var stumm = (st.master === 0);
      if (laeuft && (stumm || warStumm)) ui();
      warStumm = stumm;
      speichern();
    });

    $('chip-mix').addEventListener('click', function () {
      var welche = aktiveIds();
      if (welche.length) {
        welche.forEach(function (id) { delete st.an[id]; szeneAus(id); });
        if (laeuft) stoppen();
      }
      pultAktualisieren(); speichern(); ui();
    });

    $('chip-bib').addEventListener('click', function () { blattAuf('bl-bib'); });

    /* ---- Favoriten ---- */
    $('chip-fav').addEventListener('click', function () { favoritenBauen(); blattAuf('bl-fav'); });
    $('fav-fertig').addEventListener('click', function () { blattZu('bl-fav'); });
    blattVerdrahten('bl-fav');
    $('fav-sichern').addEventListener('click', function () {
      var feld = $('fav-name-feld');
      var name = (feld.value || '').trim();
      if (!name) {
        // ohne Eingabe: die laufenden Kulissen als Namen vorschlagen
        name = aktiveIds().map(function (id) { return NACH_ID[id].name; }).slice(0, 3).join(' + ');
      }
      if (!name) { setStatus('Erst eine Mischung starten, dann speichern.'); return; }
      if (favoritSpeichern(name)) {
        feld.value = '';
        setStatus('<b>' + name + '</b> gespeichert');
      }
    });
    $('fav-name-feld').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); $('fav-sichern').click(); }
    });

    /* ---- Bibliothek ---- */
    $('bib-fertig').addEventListener('click', function () { blattZu('bl-bib'); });
    blattVerdrahten('bl-bib');

    /* ---- Timer-Blatt ---- */
    $('chip-timer').addEventListener('click', function () { ui(); blattAuf('bl-timer'); });
    $('timer-fertig').addEventListener('click', function () { blattZu('bl-timer'); });
    $('timer-aus').addEventListener('click', function () { timerSetzen(0); });
    blattVerdrahten('bl-timer');

    var chips = $('timer-chips');
    [15, 30, 45, 60, 90, 120, 240].forEach(function (min) {
      var c = document.createElement('button');
      c.className = 'chip';
      c.textContent = min < 60 ? min + ' Min.' : (min / 60) + ' Std.';
      c.addEventListener('click', function () {
        timerSetzen(Date.now() + min * 60000);
        if (!laeuft) starten();
      });
      chips.appendChild(c);
    });

    $('timer-min-ok').addEventListener('click', function () {
      var m = parseInt($('timer-min').value, 10);
      if (m > 0) { timerSetzen(Date.now() + m * 60000); if (!laeuft) starten(); }
    });

    $('timer-zeit-ok').addEventListener('click', function () {
      var w = $('timer-zeit').value;
      if (!w) return;
      var teile = w.split(':');
      var d = new Date();
      d.setHours(+teile[0], +teile[1], 0, 0);
      if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);   // heute schon vorbei → morgen
      timerSetzen(d.getTime());
      if (!laeuft) starten();
    });

    /* ---- Einstellungen ---- */
    $('btn-einst').addEventListener('click', function () { blattAuf('bl-einst'); });
    $('einst-fertig').addEventListener('click', function () { blattZu('bl-einst'); });
    blattVerdrahten('bl-einst');

    $('btn-info').addEventListener('click', function () { blattAuf('bl-info'); });
    $('info-fertig').addEventListener('click', function () { blattZu('bl-info'); });
    blattVerdrahten('bl-info');

    pwaVerdrahten();
    $('info-pwa').addEventListener('click', function () { blattZu('bl-info'); pwaBlattAuf(); });

    function knebel(id, wert, beim) {
      var b = $(id);
      function zeigen() {
        b.classList.toggle('an', !!wert());
        b.setAttribute('aria-checked', wert() ? 'true' : 'false');
      }
      b.addEventListener('click', function () { beim(!wert()); zeigen(); speichern(); });
      zeigen();
    }
    knebel('sw-wach', function () { return st.wach; }, function (v) { st.wach = v; wachSetzen(v); });
    knebel('sw-einblenden', function () { return st.einblenden; }, function (v) { st.einblenden = v; });
    knebel('sw-stereo', function () { return st.stereo; }, function (v) { st.stereo = v; });
    knebel('sw-daemmer', function () { return st.daemmer; },
      function (v) { st.daemmer = v; daemmerWecken(); });

    $('fade-min').value = st.fadeMin;
    $('fade-min').addEventListener('input', function () {
      var v = parseInt($('fade-min').value, 10);
      st.fadeMin = isNaN(v) ? 0 : Math.max(0, Math.min(30, v));
      timerPlanen();
      speichern(); ui();
    });

    $('pult-zuruecksetzen').addEventListener('click', function () {
      st.pult = PULT_STANDARD.slice();
      Object.keys(st.an).forEach(function (id) {
        if (st.pult.indexOf(id) < 0) { delete st.an[id]; szeneAus(id); }
      });
      pultBauen(); bibliothekAktualisieren(); speichern(); ui();
    });

    if (st.wach) wachSetzen(true);

    setInterval(function () {
      if (timer.ziel) {
        if (timer.ziel - Date.now() <= 0) timerEnde();
        else ui();
      }
    }, 1000);

    document.addEventListener('visibilitychange', function () {
      // Die Pegelanzeige ruht im Hintergrund: der Ton läuft weiter, das Bild
      // sieht dort niemand. Sichtbar wieder anwerfen.
      if (document.visibilityState !== 'visible') { pegelStop(); return; }
      if (laeuft) pegelStart();
      daemmerWecken();   // die Minute beginnt neu, wenn man zurückkommt
      if (st.wach && !wl) wachSetzen(true);
      if (laeuft && ctx && ctx.state === 'suspended') ctx.resume();
      if (timer.ziel && timer.ziel - Date.now() <= 0) timerEnde();
      ui();
    });

    var hinweis = $('tonhinweis');
    setInterval(function () {
      hinweis.style.display = (ctx && ctx.state === 'suspended' && laeuft) ? 'block' : 'none';
    }, 1200);
    // Jede Berührung holt die Anzeige zurück und setzt die Minute neu auf
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) {
      document.addEventListener(ev, daemmerWecken, { passive: true });
    });

    document.addEventListener('pointerdown', function () {
      if (ctx && ctx.state === 'suspended' && laeuft) {
        ctx.resume();
        if (audioEl) { var p = audioEl.play(); if (p && p['catch']) p['catch'](function () { }); }
      }
    });

    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js')['catch'](function () { });
      });
    }

    // Für Messungen aus der Konsole
    window.__sc = {
      st: st, KULISSEN: KULISSEN, KATEGORIEN: KATEGORIEN,
      zustand: function () {
        return {
          laeuft: laeuft, ctx: ctx && ctx.state, direkt: direkt,
          pult: st.pult.slice(),   // Kopie: sonst zeigen alte Messwerte den Endstand
          aktiv: aktiveIds(), szenen: Object.keys(szenen),
          timer: timer.ziel ? restText() : null,
          audioEl: audioEl ? { paused: audioEl.paused, t: audioEl.currentTime } : null
        };
      },
      // misst den tatsächlichen Pegel am Ausgang – belegt, dass Ton fließt
      pegelJetzt: function (ms) {
        return new Promise(function (fertig) {
          if (!ctx) return fertig(null);
          var an = ctx.createAnalyser();
          an.fftSize = 2048;
          limit.connect(an);
          var daten = new Float32Array(an.fftSize);
          var max = 0, summe = 0, n = 0;
          var takt = setInterval(function () {
            an.getFloatTimeDomainData(daten);
            var s = 0;
            for (var i = 0; i < daten.length; i++) {
              s += daten[i] * daten[i];
              if (Math.abs(daten[i]) > max) max = Math.abs(daten[i]);
            }
            summe += Math.sqrt(s / daten.length); n++;
          }, 50);
          setTimeout(function () {
            clearInterval(takt);
            try { limit.disconnect(an); } catch (e) { }
            fertig({ rms: +(summe / Math.max(1, n)).toFixed(4), peak: +max.toFixed(3), messungen: n });
          }, ms || 2000);
        });
      }
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
