// Old shared URLs may point into the previous portfolio or a closed archive.
(() => {
  const technical = new Set([
    'false-pass-verification', 'case-studies', 'evidence', 'state', 'codeatlas-contribution',
    'boundaries', 'architecture', 'evidence-design', 'validation', 'related-projects',
    'agricore', 'qcore', 'archive', 'historical-material'
  ]);
  const cz = document.documentElement.lang === 'cs';
  const portfolio = cz ? 'projekty.html' : 'projects.html';
  const old = new Map([
    ['others', portfolio], ['others-link', portfolio], ['screenshots', portfolio + '#houbarsky'],
    ['screenshots-title', portfolio + '#houbarsky'], ['results', cz ? 'pripadove-studie.html' : 'engineering.html#case-studies'],
    ['approach-title', '#approach'], ['trustgate-title', cz ? 'pripadove-studie.html#cesty-windows' : 'case-windows-paths.html'],
    ['observations-title', portfolio + '#sirona'], ['sources-title', portfolio + '#golden']
  ]);
  function followFragment() {
    const key = location.hash.slice(1);
    if (!key) return;
    const target = document.getElementById(key);
    if (target) {
      let opened = false;
      for (let box = target.closest('details'); box; box = box.parentElement.closest('details')) {
        if (!box.open) { box.open = true; opened = true; }
      }
      if (opened) target.scrollIntoView({block: 'start'});
      return;
    }
    if (!document.documentElement.classList.contains('pilot-page')) return;
    if (technical.has(key)) location.replace('engineering.html#' + key);
    else if (old.has(key)) location.replace(old.get(key));
  }
  window.addEventListener('hashchange', followFragment);
  followFragment();
})();
