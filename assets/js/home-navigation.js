(() => {
  const nav = document.getElementById('site-nav');
  const sectionLinks = nav.querySelectorAll('a[href*="#"]');

  function markSection() {
    const section = location.hash || '#research';
    for (const link of sectionLinks) {
      const current = link.hash === section;
      link.parentElement.classList.toggle('selected', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  nav.querySelector('.hidden-links').addEventListener('click', event => {
    if (event.target.closest('a[href*="#"]')) nav.querySelector('button').click();
  });
  window.addEventListener('hashchange', markSection);
  window.addEventListener('pageshow', markSection);
  markSection();
})();

// Extend native radio clicks and keyboard controls to horizontal drags.
(() => {
  const filter = document.querySelector('.publication-filter');
  if (!filter) return;

  const [lead, all] = filter.querySelectorAll('input');
  let startX;
  filter.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    startX = event.clientX;
    filter.setPointerCapture(event.pointerId);
  });

  function selectAt(event) {
    if (!filter.hasPointerCapture(event.pointerId)) return;
    // Ignore small movements before the browser takes over vertical scrolling.
    if (event.type === 'pointermove' && Math.abs(event.clientX - startX) < 8) return;
    const option = event.clientX < all.getBoundingClientRect().left ? lead : all;
    if (!option.checked) option.click();
  }

  filter.addEventListener('pointermove', selectAt);
  filter.addEventListener('pointerup', selectAt);
})();
