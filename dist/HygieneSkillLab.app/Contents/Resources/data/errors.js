export const MEDAL_THRESHOLDS = [
  { p: 37, name: 'GOLD-MEDAILLE', title: 'Hygiene-Experte', color: '#FFD700', stars: 5, icon: '🥇' },
  { p: 29, name: 'SILBER-MEDAILLE', title: 'Hygiene-Profi', color: '#C0C0C0', stars: 4, icon: '🥈' },
  { p: 21, name: 'BRONZE-MEDAILLE', title: 'Hygiene-Kenner', color: '#CD7F32', stars: 3, icon: '🥉' },
  { p: 0, name: 'TEILNAHME-ZERTIFIKAT', title: 'Hygiene-Lernender', color: '#4169E1', stars: 2, icon: '📋' }
];

export const SCENES = {
  counter: {
    id: 'counter',
    name: 'Richten-Theke',
    image: 'assets/counter_scene.png',
    maxPoints: 21.4,
    objects: [
      // ERRORS (6) - 2.0 Pkt each
      { id: 'c1', x: 19, y: 53, w: 5, h: 10, name: 'Octenisept-Flasche', type: 'error', points: 2.0, info: 'Octenisept - Antiseptikum zur Hautdesinfektion...', explanation: 'Octenisept ist kein Händedesinfektionsmittel für die Infusionsvorbereitung. Hier muss Softa-Man verwendet werden.' },
      { id: 'c3', x: 63, y: 46, w: 10, h: 6, name: 'Essen in Handschuhbox', type: 'error', points: 2.0, info: 'Lebensmittel in der Handschuhbox.', explanation: 'Lebensmittel gehören nie auf sterile Arbeitsflächen oder in Handschuhboxen! Kontaminationsgefahr durch Keime.' },
      { id: 'c4', x: 64, y: 52, w: 10, h: 8, name: 'Handschuhbox (offen)', type: 'error', points: 2.0, info: 'Aufgerissene Box mit losen Handschuhen.', explanation: 'Box ist aufgerissen. Einmalhandschuhe müssen steril entnommen werden.' },
      { id: 'c5', x: 73, y: 58, w: 3, h: 3, name: 'Ring/Schmuck', type: 'error', points: 2.0, info: 'Ein goldener Ring liegt auf der Theke.', explanation: 'Ringe und Uhren sind in der Pflege aus hygienischen Gründen untersagt.' },
      { id: 'c6', x: 79, y: 58, w: 8, h: 4, name: 'Kanüle (offen)', type: 'error', points: 2.0, info: 'Gebrauchte Spritze ohne Schutzkappe.', explanation: 'Gebrauchte Kanülen müssen sofort im Abwurfbehälter entsorgt werden (Stichverletzungsgefahr).' },
      { id: 'c7', x: 93, y: 31, w: 4, h: 8, name: 'Händedesinfektions-Spender (leer)', type: 'error', points: 2.0, info: 'Der Wandspender an der üblichen Stelle.', explanation: 'Der Spender ist leer – Händedesinfektion vor aseptischen Tätigkeiten ist Pflicht.' },

      // CORRECT OBJECTS (9) - 0.6 Pkt each
      { id: 'c8', x: 31, y: 43, w: 8, h: 10, name: 'Infusionsbeutel (steril)', type: 'info', points: 0.6, info: 'NaCl 0,9% - Sterile Kochsalzlösung zur intravenösen Gabe.' },
      { id: 'c9', x: 51, y: 46, w: 8, h: 8, name: 'Sterile Kompressen', type: 'info', points: 0.6, info: 'Steril verpackte Kompressen zur Wundversorgung.' },
      { id: 'c10', x: 79, y: 52, w: 4, h: 4, name: 'Angebrochenes Medikament ohne Datum', type: 'error', points: 2.0, info: 'Medikamentenflasche ohne Anbruchdatum.', explanation: 'Angebrochene Medikamente müssen mit Datum und Uhrzeit beschriftet werden. Anbruchsfristen sind strikt einzuhalten!' },
      { id: 'c11', x: 79, y: 56, w: 4, h: 4, name: 'Perfusor-Spritze', type: 'info', points: 0.6, info: 'Für präzise Medikamentengabe über Spritzenpumpe.' },
      { id: 'c12', x: 40, y: 48, w: 10, h: 8, name: 'Korrekt beschriftetes Med.', type: 'info', points: 0.6, info: 'Enthält: Name, Dosis, Datum, Uhrzeit, Unterschrift.' },
      { id: 'c13', x: 88, y: 54, w: 8, h: 12, name: 'Abwurfbehälter (zu)', type: 'info', points: 0.6, info: 'Für sichere Entsorgung von Kanülen und scharfen Gegenständen.' },
      { id: 'c14', x: 24, y: 53, w: 5, h: 10, name: 'Flächendesinfektion', type: 'info', points: 0.6, info: 'Bacillol/Incidin - Zur Flächendesinfektion vor aseptischen Tätigkeiten.' },
      { id: 'c15', x: 40, y: 20, w: 15, h: 15, name: 'Medikamentenschrank', type: 'info', points: 0.6, info: 'Sichere Lagerung von Arzneimitteln bei korrekter Temperatur.' },
      { id: 'c16', x: 47, y: 48, w: 10, h: 10, name: 'Kaffeepott', type: 'error', points: 2.0, info: 'Ein Kaffeepott auf der Arbeitsfläche.', explanation: 'Getränke gehören nicht auf sterile Arbeitsflächen - Kontaminationsgefahr!' },
      { id: 'c17', x: 13, y: 52, w: 6, h: 12, name: 'Händedesinfektion (gefüllt)', type: 'info', points: 0.6, info: 'Softa-Man - Händedesinfektionsmittel vor und nach jedem Patientenkontakt.' }
    ]
  },
  room: {
    id: 'room',
    name: 'Patientenzimmer',
    maxPoints: 21,
    image: 'assets/room_scene.png',
    objects: [
      // ERRORS (7) - 2.5 Pkt each
      { id: 'r2', x: 55, y: 38, w: 8, h: 8, name: 'ZVK (Zoom)', type: 'zoom', target: 'zvk_zoom', info: 'Zentraler Venenkatheter. Klicken zum Zoomen.', explanation: 'Zugeführte Leitungen sind ungeordnet und kreuzen sich.' },
      { id: 'r3', x: 67, y: 19, w: 8, h: 10, name: '"Super Medikament"', type: 'error', points: 2.5, info: 'Beschriftung: SUPER MEDIKAMENT.', explanation: 'Infusionen müssen korrekt mit Patient, Medikament und Dosis beschriftet sein.' },
      { id: 'r4', x: 74, y: 19, w: 8, h: 10, name: 'Leeres Etikett', type: 'error', points: 2.5, info: 'Transparenter Beutel ohne Daten.', explanation: 'Unbeschriftete Infusionsbeutel sind ein hohes Sicherheitsrisiko.' },
      { id: 'r5', x: 17, y: 53, w: 8, h: 10, name: 'Flecken am Bettgitter', type: 'error', points: 2.5, info: 'Verschmutzung am Rahmen.', explanation: 'Sichtbare Kontaminationen am Bettgitter müssen sofort desinfiziert werden.' },
      { id: 'r6', x: 10, y: 70, w: 12, h: 15, name: 'Müllbeutel offen', type: 'error', points: 2.5, info: 'Abfall ragt heraus.', explanation: 'Medizinischer Abfall muss in geschlossenen Behältern entsorgt werden.' },
      { id: 'r8', x: 83, y: 53, w: 12, h: 8, name: 'Essen & Medizin gemischt', type: 'error', points: 2.5, info: 'Nachttisch kontaminiert.', explanation: 'Essen und medizinische Utensilien dürfen nie auf der gleichen Fläche liegen.' },
      // Hidden Zoom Errors (part of Room total)
      { id: 'z1', x: 0, y: 0, w: 0, h: 0, name: 'ZVK Blut im Lumen', type: 'error', hidden: true, points: 2.5, explanation: 'Blut im Lumen deutet auf mangelnde Spülung hin.' },
      { id: 'z2', x: 0, y: 0, w: 0, h: 0, name: 'ZVK Lumen offen', type: 'error', hidden: true, points: 2.5, explanation: 'Ein offener Anschluss ist eine Eintrittspforte für Keime.' },

      // CORRECT OBJECTS (7) - 0.5 Pkt each
      { id: 'r9', x: 91, y: 14, w: 8, h: 12, name: 'Vitalmonitor', type: 'info', points: 0.5, info: 'Überwacht Puls, Blutdruck, Sauerstoffsättigung und EKG.' },
      { id: 'r10', x: 80, y: 36, w: 6, h: 8, name: 'Infusionspumpe', type: 'info', points: 0.5, info: 'Elektronische Dosierung - präzise Tropfgeschwindigkeit.' },
      { id: 'r11', x: 74, y: 58, w: 4, h: 4, name: 'Patientenklingel', type: 'info', points: 0.5, info: 'Muss für Patient jederzeit erreichbar sein.' },
      { id: 'r12', x: 83, y: 33, w: 4, h: 4, name: 'Sauerstoffanschluss', type: 'info', points: 0.5, info: 'Medizinischer Sauerstoff - grün gekennzeichnet.' },
      { id: 'r14', x: 50, y: 68, w: 10, h: 6, name: 'Elektr. Bettgitter', type: 'info', points: 0.5, info: 'Sturzprophylaxe - nach Bedarf einsetzbar.' },
      { id: 'r15', x: 59, y: 51, w: 5, h: 5, name: 'Venenverweilkanüle', type: 'info', points: 0.5, info: 'Peripherer Zugang - korrekt fixiert.' },
      { id: 'r18', x: 93, y: 52, w: 4, h: 8, name: 'Handdesinfektion (Bett)', type: 'info', points: 0.5, info: 'Muss bei jedem Patientenkontakt verfügbar sein.' }
    ]
  },
  zvk_zoom: {
    id: 'zvk_zoom',
    name: 'ZVK Detail',
    image: 'assets/zvk_zoom_scene.png',
    objects: [
      { id: 'z1', x: 28, y: 14, w: 15, h: 15, name: 'Blut und Luft im Schlauch', type: 'error', points: 2.5, info: 'Sichtbares Blut und Luftblasen im ZVK-Lumen.', explanation: 'Blut im Lumen deutet auf mangelnde Spülung hin. Luftblasen können zu Embolien führen!' },
      { id: 'z2', x: 20, y: 63, w: 6, h: 6, name: 'Offenes Lumen', type: 'error', points: 2.5, info: 'ZVK-Anschluss ohne Verschlusskappe. Klemme fehlt!', explanation: 'Ein offener ZVK-Anschluss ist eine Eintrittspforte für Keime. Fehlende Klemme - Gefahr!' },
      { id: 'z3', x: 60, y: 65, w: 20, h: 20, name: 'Diskonnektion', type: 'error', points: 2.5, info: 'Flüssigkeit tritt aus, 3-Wegehahn ist offen.', explanation: 'Diskonnektion mit Flüssigkeitsaustritt. Der 3-Wegehahn ist offen - akute Kontaminationsgefahr!' },
      { id: 'z4', x: 44, y: 20, w: 30, h: 30, name: 'Verschmutzter Verband', type: 'error', points: 2.5, info: 'Der ZVK-Verband zeigt Verschmutzungen oder Ablösungen.', explanation: 'Der ZVK-Verband ist abgelöst oder verschmutzt.' }
    ]
  }
};
