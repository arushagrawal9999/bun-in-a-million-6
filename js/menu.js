(() => {
  'use strict';
  const tablist = document.querySelector('[data-menu-tabs]');
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.menu-feature-card[data-category]'));

  const applyFilter = (filter) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      tabs[nextIndex].focus();
      applyFilter(tabs[nextIndex].dataset.filter);
    });
  });

  const hash = window.location.hash.replace('#', '');
  if (['burgers', 'wraps', 'appetizers', 'shakes'].includes(hash)) {
    applyFilter(hash);
    const destination = document.getElementById(hash);
    if (destination) window.setTimeout(() => destination.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  } else {
    applyFilter('all');
  }
})();
