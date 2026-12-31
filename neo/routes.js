/* Σκαρπάρι Άρτας: δική τους διεύθυνση για Ανακοινώσεις, ΔΣ και Οικογένειες.
   Οι σελίδες /istoria/, /anakoinoseis/, /ds/, /oikogeneies/ είναι αντίγραφα της αρχικής με δικό τους τίτλο.
   Αν η αρχική αλλάξει και το αντίγραφο μείνει πίσω, ανοίγει αυτόματα η φρέσκια αρχική στη σωστή σελίδα. */
(() => {
  const ROUTES = { story: 'istoria', announcements: 'anakoinoseis', board: 'ds', families: 'oikogeneies' };
  const HOME_TITLE = 'Σκαρπάρι Άρτας | Το χωριό και ο Πολιτιστικός & Εξωραϊστικός Σύλλογος';
  const TITLES = {
    story: 'Η ιστορία του χωριού | Σύλλογος Σκαρπαρίου Άρτας',
    announcements: 'Ανακοινώσεις | Σύλλογος Σκαρπαρίου Άρτας',
    board: 'Διοικητικό Συμβούλιο | Σύλλογος Σκαρπαρίου Άρτας',
    families: 'Οικογένειες του Σκαρπαρίου | Σύλλογος Σκαρπαρίου Άρτας'
  };
  const original = window.switchPage;
  if (typeof original !== 'function') return;

  const pageFromPath = path => {
    const first = path.split('/').filter(Boolean)[0] || '';
    return Object.keys(ROUTES).find(id => ROUTES[id] === first) || null;
  };
  const pathFor = id => (ROUTES[id] ? '/' + ROUTES[id] + '/' : '/');

  let quiet = false;
  window.switchPage = function (id) {
    original.apply(this, arguments);
    document.title = TITLES[id] || HOME_TITLE;
    if (quiet) return;
    const path = pathFor(id);
    if (location.pathname !== path) history.pushState({ page: id }, '', path);
  };
  const show = id => { quiet = true; try { window.switchPage(id); } finally { quiet = false; } };

  // Άνοιγμα από αντίγραφο (/ds/ κ.λπ.) ή από /?p=board
  const fromParam = new URLSearchParams(location.search).get('p');
  const start = document.documentElement.dataset.page || pageFromPath(location.pathname);
  if (fromParam && ROUTES[fromParam]) {
    show(fromParam);
    history.replaceState({ page: fromParam }, '', pathFor(fromParam) + location.hash);
  } else if (start && ROUTES[start]) {
    show(start);
  }

  // Πίσω και μπρος στον browser
  const visible = () => {
    const section = document.querySelector('.page-section:not(.hidden)');
    return section ? section.id.slice(5) : 'home';
  };
  window.addEventListener('popstate', () => {
    const target = pageFromPath(location.pathname);
    const now = visible();
    if (target && target !== now) show(target);
    else if (!target && ROUTES[now]) show('home');
  });

  // Αν το αντίγραφο είναι παλιότερο από την αρχική, άνοιξε τη φρέσκια αρχική στην ίδια σελίδα
  const copy = document.querySelector('meta[name="skarpari-copy"]');
  if (copy && start) {
    const hash = text => {
      let h = 5381;
      for (let i = 0; i < text.length; i++) h = (Math.imul(h, 33) ^ text.charCodeAt(i)) >>> 0;
      return h.toString(16);
    };
    fetch('/index.html', { cache: 'no-cache' })
      .then(r => (r.ok ? r.text() : ''))
      .then(text => { if (text && hash(text) !== copy.content) location.replace('/?p=' + start + location.hash); })
      .catch(() => {});
  }
})();
