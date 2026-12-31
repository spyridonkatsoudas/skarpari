/* Σκαρπάρι Άρτας: οι ανακοινώσεις φαίνονται ως κάρτες.
   Πατώντας μια κάρτα ανοίγει μόνο εκείνη η ανακοίνωση, με δική της διεύθυνση
   (π.χ. /anakoinoseis/#christmas-announcement), και το «Πίσω» του browser γυρίζει στις κάρτες.
   Για νέα ανακοίνωση: μία κάρτα στο ul.ann-list και ένα article class="ann-item" με το ίδιο id. */
(() => {
  const sec = document.getElementById('page-announcements');
  if (!sec) return;
  const items = [...sec.querySelectorAll('.ann-item')];
  const backs = [...sec.querySelectorAll('.ann-back')];
  const LIST_TITLE = 'Ανακοινώσεις | Σύλλογος Σκαρπαρίου Άρτας';
  const SUFFIX = ' | Σύλλογος Σκαρπαρίου Άρτας';

  const itemFor = hash => {
    if (!hash || hash.length < 2) return null;
    let el = null;
    try { el = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return null; }
    return el ? el.closest('.ann-item') : null;
  };
  const toTop = () => {
    const bar = backs[0];
    if (bar && !bar.hidden) bar.scrollIntoView({ block: 'start' });
  };
  const render = (item, scroll) => {
    sec.classList.toggle('reading', !!item);
    items.forEach(a => a.classList.toggle('open', a === item));
    backs.forEach(b => { b.hidden = !item; });
    if (!sec.classList.contains('hidden')) {
      const card = item && sec.querySelector('[data-ann="' + item.id + '"] h3');
      const h = card || (item && item.querySelector('h2'));
      document.title = h ? h.textContent.trim() + SUFFIX : LIST_TITLE;
    }
    if (item && scroll) requestAnimationFrame(toTop);
  };
  const sync = scroll => render(itemFor(location.hash), scroll);

  sec.addEventListener('click', e => {
    const card = e.target.closest('[data-ann]');
    if (card) {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const item = document.getElementById(card.dataset.ann);
      if (!item) return;
      e.preventDefault();
      history.pushState({ page: 'announcements', ann: item.id }, '', location.pathname + location.search + '#' + item.id);
      render(item, true);
      return;
    }
    if (e.target.closest('[data-ann-close]')) {
      e.preventDefault();
      if (history.state && history.state.ann) { history.back(); return; }
      history.pushState({ page: 'announcements' }, '', location.pathname + location.search);
      render(null);
      sec.querySelector('.ann-list').scrollIntoView({ block: 'start' });
    }
  });

  window.addEventListener('popstate', () => sync(true));
  window.addEventListener('hashchange', () => sync(true));
  document.addEventListener('pagechange', () => setTimeout(() => sync(true), 0));

  // Η αλλαγή σελίδας στο φόρτωμα σβήνει το #, οπότε το κρατάμε εδώ και το ξαναβάζουμε.
  const first = location.hash;
  document.addEventListener('DOMContentLoaded', () => {
    if (first && !location.hash && itemFor(first) && !sec.classList.contains('hidden')) {
      history.replaceState(history.state, '', location.pathname + location.search + first);
    }
    sync(true);
  });
  sync(false);
})();
