/* Σκαρπάρι Άρτας: «Ρωτήστε τον Νάσιο και τη Νίκη».
   Χωρίς τεχνητή νοημοσύνη και χωρίς σύνδεση πουθενά: οι απαντήσεις είναι γραμμένες εδώ
   ή διαβάζονται από την ίδια τη σελίδα (ΔΣ, ανακοινώσεις, λεξικό, τοπωνύμια).
   Ο Νάσιος και η Νίκη συμφώνησαν να γίνουν σκίτσο για τη σελίδα. */
(() => {
  'use strict';
  if (document.getElementById('nn-chat')) return;

  /* ---------- το σκίτσο: ο Νάσιος και η Νίκη στο παγκάκι ---------- */
  let uid = 0;
  const figures = (heads) => {
    const u = 'nn' + (++uid);
    const vb = heads ? '44 22 152 96' : '0 0 240 150';
    return `<svg class="nn-art" viewBox="${vb}" aria-hidden="true" focusable="false">
<defs>
 <pattern id="${u}p" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">
  <rect width="11" height="11" fill="#3e5175"/><rect y="3.5" width="11" height="3" fill="#dfe3ea" opacity=".85"/>
  <rect x="4.5" width="3" height="11" fill="#dfe3ea" opacity=".7"/><rect y="8.5" width="11" height="1" fill="#8e9ab2"/><rect x="9.5" width="1" height="11" fill="#8e9ab2"/>
 </pattern>
</defs>
${heads ? '' : '<path d="M0 124h240v26H0z" fill="#7fae62"/><path d="M0 131c40-5 80-4 120-1s80 4 120-2v22H0z" fill="#6d9c53"/><rect x="14" y="104" width="212" height="9" rx="2" fill="#8a5a35"/><rect x="14" y="115" width="212" height="9" rx="2" fill="#7a4d2c"/>'}
<g class="nn-p nn-nasios" transform="translate(84 0)">
 <g class="nn-body">
  <path d="M-46 152c0-24 7-37 28-42h36c21 5 28 18 28 42z" fill="url(#${u}p)"/>
  <path d="M-12 110l12 15 12-15-5-3-7 8-7-8z" fill="#e9ecf2"/>
  <rect x="-9" y="90" width="18" height="22" rx="7" fill="#c98b63"/>
 </g>
 <g class="nn-head">
  <ellipse cx="-24.5" cy="68" rx="5.5" ry="8.5" fill="#d3946c"/><ellipse cx="24.5" cy="68" rx="5.5" ry="8.5" fill="#d3946c"/>
  <ellipse cx="0" cy="63" rx="23.5" ry="31" fill="#dda27c"/>
  <path d="M-24.5 66c-4-26 7-40 24.5-40s29 13 24.5 39c-1-6-2-10-4-13-4-9-11-13-20.5-13s-17 4-21 13c-2 3-3 8-3.5 14z" fill="#c4c2bc"/>
  <path d="M-15 36c8-5 22-5 30 1M-12 31c9-3 19-2 25 2" stroke="#dcdbd6" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M-16 54.5q5-2.5 10-.5M6 54q5-2 10 .5" stroke="#66605b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <g class="nn-eyes"><ellipse cx="-10.5" cy="61" rx="2.8" ry="2.2" fill="#2f241f"/><ellipse cx="10.5" cy="61" rx="2.8" ry="2.2" fill="#2f241f"/></g>
  <path d="M-15.5 64.5q4 2 8 .5M7.5 65q4 1.5 8-.5" stroke="#bf7f58" stroke-width="1.1" fill="none" stroke-linecap="round"/>
  <path d="M0 60c-1.5 6-4 10-1.5 13 1.8 1.5 4 1 5.5-.5" stroke="#b5714b" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M-15 70c2 3 2 7 1 10M15 70c-2 3-2 7-1 10" stroke="#c78660" stroke-width="1" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M-14 81c4-6 10-6 14-3 4-3 10-3 14 3-4 2.5-9 2-14 .5-5 1.5-10 2-14-.5z" fill="#5f5853"/>
  <path d="M-9 87.5q2 1.6 3.5 1M9 87.5q-2 1.6-3.5 1" stroke="#b9734e" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse class="nn-mouth" cx="0" cy="86.5" rx="4.6" ry="1.4" fill="#7b3a31"/>
 </g>
</g>
<g class="nn-p nn-niki" transform="translate(158 3)">
 <g class="nn-body">
  <path d="M-44 149c0-22 7-34 26-39h36c19 5 26 17 26 39z" fill="#b24a60"/>
  <path d="M-15 110l15 32 15-32z" fill="#7b1d35"/>
  <path d="M-21 107c6 15 14 27 21 38 7-11 15-23 21-38h-7c-4 12-9 21-14 28-5-7-10-16-14-28z" fill="#fbf7ee"/>
  <g fill="#fbf7ee"><circle cx="-18" cy="114" r="2"/><circle cx="-14" cy="121" r="2"/><circle cx="-10" cy="128" r="2"/><circle cx="-5" cy="135" r="2"/><circle cx="0" cy="142" r="2.2"/><circle cx="5" cy="135" r="2"/><circle cx="10" cy="128" r="2"/><circle cx="14" cy="121" r="2"/><circle cx="18" cy="114" r="2"/></g>
  <rect x="-8" y="88" width="16" height="20" rx="7" fill="#dca883"/>
 </g>
 <g class="nn-head">
  <path d="M-29 66c-3-26 10-40 30-40s33 13 30 39c1 13-2 24-8 31-4-6-4-14-3-23-9 2-30 2-39 1 1 9 1 16-3 22-6-7-8-18-7-30z" fill="#9c6c44"/>
  <ellipse cx="0" cy="64" rx="22.5" ry="27" fill="#ecbe9b"/>
  <path d="M-25 60c-1-20 12-30 28-28 14 2 25 12 24 30-5-10-14-15-25-15-10 0-19 5-27 13z" fill="#a8774d"/>
  <path d="M-22 52c6-10 18-14 30-11" stroke="#c39467" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M-15 56.5q5-2.5 10-.5M5 56q5-2 10 .5" stroke="#7d5838" stroke-width="2" fill="none" stroke-linecap="round"/>
  <g class="nn-eyes"><ellipse cx="-10" cy="62.5" rx="2.6" ry="2.3" fill="#2f241f"/><ellipse cx="10" cy="62.5" rx="2.6" ry="2.3" fill="#2f241f"/></g>
  <circle cx="-13" cy="72" r="5" fill="#e48f85" opacity=".35"/><circle cx="13" cy="72" r="5" fill="#e48f85" opacity=".35"/>
  <path d="M0 63c-1 4-3 7-1 9 1.5 1 3.5.6 4.5-.4" stroke="#c98b68" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <path class="nn-smile" d="M-7 78.5q7 5 14 0" stroke="#a8464f" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <ellipse class="nn-mouth" cx="0" cy="80" rx="4.4" ry="1.2" fill="#8e3640"/>
  <path d="M-9 98q9 7 18 0" stroke="#d9b45a" stroke-width="1" fill="none"/>
 </g>
</g>
</svg>`;
  };

  /* ---------- βοηθητικά ---------- */
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ς/g, 'σ').replace(/[’'`΄«»".,;:!?()\[\]\/\\·•\-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = () => innerWidth < 700;

  const go = {
    page(id) {
      if (typeof window.switchPage === 'function') window.switchPage(id);
      if (small()) close();
    },
    home(hash) {
      const home = document.getElementById('page-home');
      if (home && home.classList.contains('hidden') && typeof window.switchPage === 'function') window.switchPage('home');
      if (small()) close();
      setTimeout(() => {
        if (location.hash === hash) { const t = document.getElementById(hash.slice(1)); if (t) t.scrollIntoView(); }
        else location.hash = hash;
      }, 60);
    },
    leaf(id) {
      const home = document.getElementById('page-home');
      if (home && home.classList.contains('hidden') && typeof window.switchPage === 'function') window.switchPage('home');
      if (small()) close();
      setTimeout(() => {
        const b = document.querySelector('button.shot[aria-controls="' + id + '"]');
        if (!b) return;
        if (b.getAttribute('aria-expanded') !== 'true') b.click();
        const leaf = document.getElementById(id);
        (leaf || b).scrollIntoView({ block: 'start' });
      }, 60);
    },
    ann(id) {
      if (typeof window.switchPage === 'function') window.switchPage('announcements');
      if (small()) close();
      setTimeout(() => { const c = document.querySelector('[data-ann="' + id + '"]'); if (c) c.click(); }, 60);
    }
  };

  /* ---------- όσα ξέρουν (από τη σελίδα) ---------- */
  const words = (() => {
    const m = new Map();
    String(window.skarpariWords || '').split('\n').forEach(line => {
      const f = line.split('|');
      if (f.length < 4 || !f[2]) return;
      const head = f[2].trim();
      const k = norm(head);
      if (k.length >= 2 && !m.has(k)) m.set(k, { w: head, d: f[3].trim(), x: (f[4] || '').trim() });
    });
    return m;
  })();
  const places = (window.skarpariStops || []).map(s => ({ name: s[0], k: norm(s[0]), alt: s[3], text: s[4] }));

  const board = () => {
    const rows = [...document.querySelectorAll('#printable-announcement .crew dl > div')]
      .map(d => [d.querySelector('dt'), d.querySelector('dd strong')])
      .filter(([a, b]) => a && b)
      .map(([a, b]) => a.textContent.replace(':', '').trim() + ': ' + b.textContent.trim());
    return rows;
  };
  const latest = () => [...document.querySelectorAll('.ann-card')].slice(0, 3).map(c => ({
    id: c.dataset.ann, date: (c.querySelector('time') || {}).textContent || '', title: (c.querySelector('h3') || {}).textContent || ''
  }));
  const leafText = id => {
    const l = document.getElementById(id);
    if (!l) return '';
    const p = l.querySelector('p');
    return p ? p.textContent.trim() : '';
  };

  const MAPS = 'https://www.google.com/maps/dir/?api=1&destination=39.41608,21.2635';
  const FB = 'https://www.facebook.com/profile.php?id=61597957234312';
  const B = {
    board: { t: 'Δείτε το ΔΣ', f: () => go.page('board') },
    contact: { t: 'Επικοινωνία', f: () => go.page('contact') },
    ann: { t: 'Ανακοινώσεις', f: () => go.page('announcements') },
    families: { t: 'Οικογένειες', f: () => go.page('families') },
    history: { t: 'Το χρονολόγιο', f: () => go.home('#history') },
    village: { t: 'Το χωριό μας', f: () => go.home('#village') },
    words: { t: 'Το λεξικό', f: () => go.home('#words') },
    weather: { t: 'Ο καιρός', f: () => go.home('#weather') },
    games: { t: 'Τα παιχνίδια', f: () => go.home('#games') },
    toponyms: { t: 'Τα τοπωνύμια στον χάρτη', f: () => go.home('#tour') },
    tour: { t: 'Το χωριό από ψηλά', href: '/tour/' },
    school360: { t: 'Το σχολείο σε 360°', href: '/tour/#8169' },
    maps: { t: 'Οδηγίες στο Google Maps', href: MAPS, ext: true },
    fb: { t: 'Η σελίδα μας στο Facebook', href: FB, ext: true },
    mail: { t: 'skarpariartas@gmail.com', href: 'mailto:skarpariartas@gmail.com' },
    tel: { t: 'Τηλέφωνο 6949802474', href: 'tel:+306949802474' },
    glitsa: { t: 'Γκλιτσομαχίες', href: '/games/glitsomachies/' },
    pouli: { t: 'Φτερά στο Σκαρπάρι', href: '/games/pouli/' }
  };
  const leafBtn = (id, t) => ({ t, f: () => go.leaf(id) });

  /* who: n = Νάσιος, k = Νίκη */
  const TOPICS = [
    { k: ['γεια', 'γειασ', 'καλημερα', 'καλησπερα', 'καληνυχτα', 'χαιρετε', 'χαιρετω', 'hello', 'hi', 'γεια σασ', 'γεια σου', 'καλωσ'], who: 'k',
      a: () => ['Γεια σας και καλώς ήρθατε στο Σκαρπάρι! Τι θέλετε να μάθετε;'] },
    { k: ['ποιοι ειστε', 'ποιοσ εισαι', 'ποια εισαι', 'νασιοσ', 'νικη', 'ποιοι εισαστε', 'εσεισ'], who: 'n',
      a: () => ['Εγώ είμαι ο Νάσιος κι από δίπλα η Νίκη. Ξέρουμε ό,τι γράφει αυτή η σελίδα για το χωριό και τον Σύλλογο. Ό,τι δεν ξέρουμε, θα σας πούμε πού να το ρωτήσετε.'] },
    { k: ['ευχαριστ', 'να σαι καλα', 'να στε καλα', 'μπραβο', 'τελεια', 'ωραια'], who: 'k',
      a: () => ['Να ’στε καλά! Κι ό,τι άλλο θέλετε, ρωτήστε μας.'] },
    { k: ['που ειναι', 'που βρισκεται', 'πωσ παω', 'πωσ θα ερθω', 'πωσ ερχομαι', 'πωσ φτανω', 'δρομο', 'διαδρομ', 'οδηγι', 'αποσταση', 'χιλιομετρ', 'κατευθυνσ', 'gps', 'τοποθεσια'], who: 'n',
      a: () => ['Το Σκαρπάρι είναι στη δεξιά όχθη του Αχελώου, λίγο πιο πέρα από τα Θεοδώριανα, στον Δήμο Κεντρικών Τζουμέρκων.', 'Από την Άρτα ο δρόμος περνά από το Βουργαρέλι, το Αθαμάνιο και τα Κάψαλα.'],
      b: () => [B.maps, B.tour] },
    { k: ['δσ', 'δ σ', 'διοικησ', 'διοικουσα', 'προεδρ', 'αντιπροεδρ', 'ταμια', 'γραμματε', 'συμβουλι', 'επιτροπ'], who: 'n',
      a: () => { const r = board(); return r.length ? ['Η Προσωρινή Διοικούσα Επιτροπή του Συλλόγου:', r.join('\n')] : ['Τα μέλη του ΔΣ τα βρίσκετε στη σελίδα ΔΣ.']; },
      b: () => [B.board] },
    { k: ['μελοσ', 'μελη', 'εγγραφ', 'γραφτω', 'γραφτουμε', 'συνδρομ', 'εθελοντ', 'συμμετοχ', 'βοηθησω', 'να βοηθησ'], who: 'k',
      a: () => ['Χαρά μας! Στη σελίδα «Επικοινωνία» υπάρχει φόρμα για εγγραφή μέλους, πρόταση δράσης ή εθελοντική συμμετοχή. Ανοίγει ένα έτοιμο email προς τον Σύλλογο και το στέλνετε εσείς.'],
      b: () => [B.contact, B.mail] },
    { k: ['επικοινων', 'τηλεφων', 'τηλ', 'email', 'e mail', 'mail', 'μειλ', 'μαιλ', 'κινητο', 'αριθμο'], who: 'k',
      a: () => ['Γράψτε μας στο skarpariartas@gmail.com ή πάρτε τηλέφωνο τον Πρόεδρο, Βασίλη Κουτσούκη, στο 6949802474.'],
      b: () => [B.mail, B.tel, B.contact] },
    { k: ['εκδηλωσ', 'δρασ', 'δρασεισ', 'προγραμμα', 'χορο', 'γλεντ', 'συναντησ'], who: 'k',
      a: () => ['Οι δράσεις του Συλλόγου θα ανακοινωθούν. Το πανηγύρι του χωριού γίνεται στην αυλή της Αγίας Παρασκευής.', 'Δείτε τις ανακοινώσεις ή ακολουθήστε μας στο Facebook για να το μάθετε πρώτοι.'],
      b: () => [B.ann, B.fb] },
    { k: ['ανακοινωσ', 'νεα', 'νεο', 'τι νεα', 'καινουρ'], who: 'k',
      a: () => { const l = latest(); return l.length ? ['Οι πιο πρόσφατες ανακοινώσεις:', l.map(x => x.date + ': ' + x.title).join('\n')] : ['Όλες οι ανακοινώσεις είναι στη σελίδα «Ανακοινώσεις».']; },
      b: () => { const l = latest(); return l.length ? l.map(x => ({ t: x.title, f: () => go.ann(x.id) })) : [B.ann]; } },
    { k: ['facebook', 'φεισμπουκ', 'φεισ', 'fb', 'φβ', 'σελιδα στο'], who: 'k',
      a: () => ['Έχουμε σελίδα στο Facebook με νέα και φωτογραφίες από το χωριό.'], b: () => [B.fb] },
    { k: ['σχολει', 'διδακτηρι', 'μαθητ', 'δασκαλ'], who: 'n',
      a: () => [leafText('leaf4') || 'Το σχολείο άνοιξε το 1956.', 'Στο χωριό από ψηλά μπορείτε να σταθείτε δίπλα στο διδακτήριο και να γυρίσετε γύρω γύρω.'],
      b: () => [B.school360, leafBtn('leaf4', 'Διαβάστε για το σχολείο')] },
    { k: ['αγια παρασκευη', 'αγιασ παρασκευησ', 'εκκλησ', 'πανηγυρ', 'καφενει'], who: 'k',
      a: () => [leafText('leaf5') || 'Το εκκλησάκι της Αγίας Παρασκευής το έχτισαν οι πρώτοι κάτοικοι του χωριού.', 'Για τις εκδηλώσεις του Συλλόγου, δείτε τις ανακοινώσεις.'],
      b: () => [leafBtn('leaf5', 'Η Αγία Παρασκευή'), B.ann] },
    { k: ['μυλο', 'νεροτριβ', 'μαντανι', 'χελων', 'κατεβασια'], who: 'n',
      a: () => [leafText('leaf2') || 'Κοντά στη σμίξη της Γκούρας με τον Αχελώο δούλευε νερόμυλος.'],
      b: () => [leafBtn('leaf2', 'Ο νερόμυλος')] },
    { k: ['γεφυρ', 'συρματογεφυρ', 'περασμα', 'κουρλιγκα', 'σκαλα'], who: 'n',
      a: () => [leafText('leaf3') || 'Το χωριό ήταν αποκομμένο από τα ποτάμια.', 'Το 1992 η παλιά συρματογέφυρα στον Αχελώο έδωσε τη θέση της στη σημερινή γέφυρα.'],
      b: () => [leafBtn('leaf3', 'Τα παλιά περάσματα')] },
    { k: ['πεστροφ', 'ψαρ', 'κοπαδι', 'χωραφ', 'καλλιεργ', 'γιδια', 'προβατ', 'αγελαδ'], who: 'n',
      a: () => [leafText('leaf1') || 'Οι κάτοικοι έσπερναν και είχαν μεγάλα κοπάδια.'],
      b: () => [leafBtn('leaf1', 'Χωράφια, κοπάδια και πέστροφες')] },
    { k: ['κλεφτ', 'ληστ', 'τσεκουρα', 'κατσαντων', 'αρματολ'], who: 'n',
      a: () => [leafText('leaf0') || 'Παλιά το Σκαρπάρι το έλεγαν Κλεφτοχώρι.'],
      b: () => [leafBtn('leaf0', 'Το Κλεφτοχώρι')] },
    { k: ['ιστορι', 'παλια', 'χρονολογ', 'παλιοτερα', 'πριν χρονια', 'μακρη', 'ρευμα', 'ιδρυθηκε το χωριο', 'πωσ φτιαχτηκε'], who: 'n',
      a: () => ['Γύρω στο 1866 έμεναν ήδη μόνιμα εδώ οι πρώτοι κάτοικοι. Το 1940 το Σκαρπάρι έγινε οικισμός της Κοινότητας Θεοδωριάνων, το 1956 άνοιξε το σχολείο και το 1985 ήρθε ο δρόμος από τα Θεοδώριανα.', 'Όλα είναι στο χρονολόγιο και στις ιστορίες του χωριού.'],
      b: () => [B.history, B.village] },
    { k: ['συλλογ', 'ιδρυσ', 'ιδρυτικ', 'καταστατικ', 'σκοπο'], who: 'k',
      a: () => ['Ο Πολιτιστικός & Εξωραϊστικός Σύλλογος Σκαρπαρίου Άρτας ιδρύθηκε στις 6 Δεκεμβρίου 2026, στην Ιδρυτική Συνέλευση στους Αγίους Αναργύρους Άρτας. Απευθύνεται σε όλους τους κατοίκους, τους καταγόμενους και τους φίλους του χωριού.'],
      b: () => [{ t: 'Η Ιδρυτική Συνέλευση', f: () => go.ann('printable-announcement') }, B.board] },
    { k: ['οικογεν', 'κουτσουκ', 'γενεαλογ', 'δεντρο', 'ριζεσ', 'παππου', 'προγον'], who: 'k',
      a: () => ['Στη σελίδα «Οικογένειες» θα βρείτε το δέντρο των Κουτσουκαίων. Αν έχετε στοιχεία για τη δική σας οικογένεια, στείλτε τα στον Σύλλογο.'],
      b: () => [B.families, B.mail] },
    { k: ['καιρ', 'βροχ', 'θερμοκρασ', 'χιον', 'κρυο', 'ζεστ', 'ηλιο'], who: 'n',
      a: () => ['Η πρόγνωση για το Σκαρπάρι είναι στην αρχική σελίδα, στο «Ο καιρός στο Σκαρπάρι».'], b: () => [B.weather] },
    { k: ['παιχνιδ', 'παιξ', 'παιζ', 'γκλιτσ', 'γλιτσ', 'φτερα', 'πουλι', 'flappy'], who: 'k',
      a: () => ['Έχουμε δύο παιχνίδια: τις «Γκλιτσομαχίες» και τα «Φτερά στο Σκαρπάρι». Ανοίγουν σε όλη την οθόνη.'], b: () => [B.glitsa, B.pouli] },
    { k: ['360', 'πανοραμ', 'street', 'βολτα', 'περιηγ', 'απο ψηλα', 'δορυφορ', 'τουρ'], who: 'n',
      a: () => ['Στο «Το χωριό από ψηλά» βλέπετε το Σκαρπάρι στον χάρτη. Πατήστε ένα σημάδι και στέκεστε εκεί, γυρίζετε γύρω γύρω και προχωράτε στο επόμενο.'],
      b: () => [B.tour] },
    { k: ['τοπωνυμ', 'τοποθεσιεσ', 'ονοματα των τοπων', 'βουνα'], who: 'n',
      a: () => ['Στον χάρτη της αρχικής σελίδας πατάτε ένα όνομα και βλέπετε τι σημαίνει. Ρωτήστε με κι εμένα: για παράδειγμα «τι είναι η Περδικόβρυση;».'],
      b: () => [B.toponyms] },
    { k: ['αχελω', 'γκουρα', 'ποταμ', 'σμιξ'], who: 'n',
      a: () => ['Το χωριό είναι στη δεξιά όχθη του Αχελώου. Δίπλα στην Αγία Παρασκευή η Γκούρα σμίγει με τον Αχελώο: αυτή είναι η Σμίξη.'],
      b: () => [B.village, B.toponyms] },
    { k: ['λεξη', 'λεξεισ', 'λεξικ', 'ντοπιολαλ', 'διαλεκτ', 'κουιζ', 'ξερεισ τι σημαινει'], who: 'k',
      a: () => ['Στο «Ξέρεις τι σημαίνει;» έχουμε παλιές λέξεις των Τζουμέρκων με τη σημασία τους, κι ένα παιχνίδι με δέκα λέξεις κάθε φορά.', 'Ρωτήστε με μια λέξη, π.χ. «τι σημαίνει αγανό;»'],
      b: () => [B.words] },
    { k: ['φωτογραφ', 'βιντεο', 'αλμπουμ'], who: 'k',
      a: () => ['Φωτογραφίες υπάρχουν στις ανακοινώσεις, π.χ. στο άλμπουμ με τον στολισμό του δέντρου, και στο «Το χωριό από ψηλά». Αν έχετε παλιές φωτογραφίες του χωριού, στείλτε τες στο skarpariartas@gmail.com.'],
      b: () => [{ t: 'Το άλμπουμ των γιορτών', f: () => go.ann('christmas-announcement') }, B.tour] }
  ];

  const STARTERS = [
    ['Πώς θα έρθω στο Σκαρπάρι;', 'πως θα ερθω'],
    ['Ποιοι είναι στο ΔΣ;', 'δσ'],
    ['Πώς γίνομαι μέλος;', 'μελος'],
    ['Τι σημαίνει «αγανό»;', 'τι σημαινει αγανο'],
    ['Εκδηλώσεις', 'εκδηλωσεις'],
    ['Το σχολείο', 'σχολειο']
  ];

  const lookWord = (q, force) => {
    const toks = q.split(' ').filter(t => t.length >= 2);
    const stop = new Set(['τι', 'σημαινει', 'ειναι', 'η', 'ο', 'το', 'τα', 'οι', 'λεξη', 'λεξεισ', 'θα', 'πει', 'μου', 'πεσ', 'πειτε', 'και', 'στο', 'στη', 'στην', 'του', 'τησ', 'τον', 'την', 'απο', 'με', 'για', 'ποιο', 'ποια', 'ποιοσ', 'λεμε', 'λενε', 'εννοει', 'εννοουμε']);
    const cand = toks.filter(t => !stop.has(t));
    for (const t of cand) { if (words.has(t)) return words.get(t); }
    if (force) for (const t of cand) {
      if (t.length < 4) continue;
      for (const [k, v] of words) if (k.length >= 4 && (k.startsWith(t) || t.startsWith(k))) return v;
    }
    return null;
  };
  const lookPlace = q => {
    for (const p of places) if (p.k.length >= 4 && q.includes(p.k)) return p;
    for (const p of places) { const w = p.k.split(' ').filter(x => x.length >= 5); if (w.some(x => q.includes(x))) return p; }
    return null;
  };

  const answer = raw => {
    const q = norm(raw);
    if (!q) return null;
    const asksMeaning = /σημαιν|τι ειναι|τι θα πει|τι πα να πει|εννοει|τι λεμε/.test(q);
    const place = lookPlace(q);
    if (place && (asksMeaning || q.split(' ').length <= 4 || /που|γιατι|λεγεται|ονομα/.test(q))) {
      return { who: 'n', a: [place.name + (place.alt ? ' (' + place.alt + ')' : '') + ': ' + place.text], b: [B.toponyms] };
    }
    if (asksMeaning || q.split(' ').length === 1) {
      const w = lookWord(q, asksMeaning);
      if (w) return { who: 'k', a: ['«' + w.w.charAt(0).toLocaleUpperCase('el') + w.w.slice(1) + '»: ' + w.d + (/[.!;…]$/.test(w.d) ? '' : '.') + (w.x ? ' ' + w.x : '')], b: [B.words] };
    }
    let best = null, score = 0;
    for (const t of TOPICS) {
      let s = 0;
      for (const key of t.k) {
        if (key.includes(' ')) { if (q.includes(key)) s += 3; }
        else if (q.split(' ').some(w => w === key || (key.length >= 4 && w.startsWith(key)))) s += key.length >= 4 ? 2 : 1.5;
      }
      if (s > score) { score = s; best = t; }
    }
    if (best) return { who: best.who, a: best.a(), b: best.b ? best.b() : [] };
    if (asksMeaning) return { who: 'k', a: ['Αυτή τη λέξη δεν την έχουμε ακόμα στο λεξικό μας. Αν την ξέρετε, στείλτε μας τη σημασία της στο skarpariartas@gmail.com να την προσθέσουμε!'], b: [B.words, B.mail] };
    return null;
  };

  /* ---------- το παράθυρο ---------- */
  const root = document.createElement('div');
  root.id = 'nn-chat';
  root.className = 'no-print';
  root.innerHTML = `
<button type="button" class="nn-open" aria-haspopup="dialog" aria-controls="nn-panel" aria-expanded="false">
 <span class="nn-face">${figures(true)}</span><span class="nn-ask">Ρωτήστε τον Νάσιο και τη Νίκη</span>
</button>
<section class="nn-panel" id="nn-panel" role="dialog" aria-modal="false" aria-labelledby="nn-title" hidden>
 <header class="nn-top">
  <div class="nn-scene">${figures(false)}</div>
  <div class="nn-hd"><h2 id="nn-title">Ρωτήστε τον Νάσιο και τη Νίκη</h2><p>Απαντούν από όσα γράφει η σελίδα</p></div>
  <button type="button" class="nn-x" aria-label="Κλείσιμο">×</button>
 </header>
 <div class="nn-log" aria-live="polite"></div>
 <div class="nn-chips"></div>
 <form class="nn-form" autocomplete="off">
  <label class="nn-sr" for="nn-q">Η ερώτησή σας</label>
  <input id="nn-q" name="q" type="text" maxlength="200" placeholder="Γράψτε την ερώτησή σας…" enterkeyhint="send">
  <button type="submit" aria-label="Αποστολή"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h14M13 6l6 6-6 6"/></svg></button>
 </form>
</section>`;
  document.body.appendChild(root);

  const openBtn = $('.nn-open', root), panel = $('.nn-panel', root), log = $('.nn-log', root), chips = $('.nn-chips', root),
    form = $('.nn-form', root), input = $('#nn-q', root), scene = $('.nn-scene', root);
  let started = false, busy = Promise.resolve();

  const NAME = { n: 'Νάσιος', k: 'Νίκη' };
  const talk = (who, on) => {
    const g = scene.querySelector(who === 'n' ? '.nn-nasios' : '.nn-niki');
    if (g) g.classList.toggle('nn-talking', on);
  };
  const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  const scrollDown = () => { log.scrollTop = log.scrollHeight; };

  const addUser = text => {
    busy = busy.then(() => {
      const d = document.createElement('div');
      d.className = 'nn-msg nn-me';
      d.textContent = text;
      log.appendChild(d); scrollDown();
    });
    return busy;
  };
  const addBot = (who, parts, buttons) => {
    busy = busy.then(async () => {
      const typing = document.createElement('div');
      typing.className = 'nn-msg nn-bot nn-typing nn-' + who;
      typing.innerHTML = '<span class="nn-who">' + NAME[who] + '</span><span class="nn-dots"><i></i><i></i><i></i></span>';
      log.appendChild(typing); scrollDown(); talk(who, true);
      await wait(520);
      typing.remove();
      for (const p of parts) {
        const d = document.createElement('div');
        d.className = 'nn-msg nn-bot nn-' + who;
        d.innerHTML = '<span class="nn-who">' + NAME[who] + '</span>' + esc(p).replace(/\n/g, '<br>');
        log.appendChild(d); scrollDown();
        await wait(Math.min(1400, 260 + p.length * 9));
      }
      talk(who, false);
      if (buttons && buttons.length) {
        const row = document.createElement('div');
        row.className = 'nn-acts';
        for (const b of buttons) {
          let el;
          if (b.href) {
            el = document.createElement('a'); el.href = b.href;
            if (b.ext) { el.target = '_blank'; el.rel = 'noopener'; }
          } else {
            el = document.createElement('button'); el.type = 'button'; el.onclick = b.f;
          }
          el.className = 'nn-act'; el.textContent = b.t;
          row.appendChild(el);
        }
        log.appendChild(row); scrollDown();
      }
    });
    return busy;
  };
  const showChips = () => {
    chips.replaceChildren(...STARTERS.map(([label, q]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'nn-chip'; b.textContent = label;
      b.onclick = () => ask(label, q);
      return b;
    }));
  };
  const ask = (shown, q) => {
    addUser(shown);
    const r = answer(q || shown);
    if (r) addBot(r.who, r.a, r.b);
    else addBot('n', ['Αυτό δεν το ξέρουμε ακόμα. Δοκιμάστε να το ρωτήσετε αλλιώς ή γράψτε στον Σύλλογο, θα σας απαντήσουν.'], [B.mail, B.contact]);
  };

  function open() {
    panel.hidden = false;
    root.classList.add('nn-on');
    openBtn.setAttribute('aria-expanded', 'true');
    if (!started) {
      started = true;
      showChips();
      addBot('k', ['Γεια σας! Εμείς είμαστε ο Νάσιος και η Νίκη.']);
      addBot('n', ['Ρωτήστε μας για το χωριό, τον Σύλλογο ή μια παλιά λέξη. Θα σας πούμε τι ξέρουμε και πού θα το βρείτε στη σελίδα.']);
    }
    setTimeout(() => { if (!small()) input.focus({ preventScroll: true }); }, 30);
  }
  function close() {
    panel.hidden = true;
    root.classList.remove('nn-on');
    openBtn.setAttribute('aria-expanded', 'false');
  }
  openBtn.addEventListener('click', () => (panel.hidden ? open() : close()));
  $('.nn-x', root).addEventListener('click', () => { close(); openBtn.focus({ preventScroll: true }); });
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); openBtn.focus({ preventScroll: true }); } });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    input.value = '';
    ask(v);
  });

  /* Στην αρχή της αρχικής σελίδας παίζει η ταινία: το κουμπί περιμένει να κατεβείτε λίγο */
  const hero = document.querySelector('#page-home .hero, #flight');
  const homeSec = document.getElementById('page-home');
  let heroIn = false;
  const sync = () => {
    const onHome = homeSec && !homeSec.classList.contains('hidden');
    root.classList.toggle('nn-wait', !!(onHome && heroIn) && panel.hidden);
  };
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(es => { heroIn = es[0].intersectionRatio > 0.35; sync(); }, { threshold: [0, 0.35, 0.6, 1] }).observe(hero);
  }
  document.addEventListener('pagechange', sync);
  sync();
})();
