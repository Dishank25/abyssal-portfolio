(() => {
  'use strict';
  // Preserve links from earlier portfolio editions.
  function openBookmarkedProject() {
    const project = document.getElementById(window.location.hash.slice(1));
    const link = project?.classList.contains('project') && project.querySelector('.project-link');
    if (link) window.location.replace(link.href);
  }
  openBookmarkedProject();
  window.addEventListener('hashchange', openBookmarkedProject);
  const character = document.querySelector('img[data-fallback]');
  if (character) {
    const showFallback = () => { character.src = character.dataset.fallback; };
    if (character.complete && !character.naturalWidth) showFallback();
    else character.addEventListener('error', showFallback, {once: true});
  }
  const links = [...document.querySelectorAll('.main-nav a, .section-nav a, .desktop-nav a')].filter(link => link.hash && link.hash !== '#top');
  if ('IntersectionObserver' in window) {
    const active = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.add(entry.target.id);
        else active.delete(entry.target.id);
      }
      const current = links.find(link => active.has(link.hash.slice(1)));
      for (const link of links) {
        if (current && link.hash === current.hash) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }, {rootMargin: '-12% 0px -40% 0px'});
    for (const link of links) {
      const target = document.getElementById(link.hash.slice(1));
      if (target) observer.observe(target);
    }
  }
})();
