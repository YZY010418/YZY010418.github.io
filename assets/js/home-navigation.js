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
