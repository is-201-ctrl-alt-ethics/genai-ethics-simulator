// References, declaration of AI use, who did what.
'use strict';

// One alphabetical list (APA style: by the first author's last name). Who sourced each entry stays in the data file
// (contributor, alsoSourcedBy) and is not shown on the page.
function buildReferences() {
  const byName = (x, y) => x.localeCompare(y, 'en', { sensitivity: 'base' });
  const sorted = [...S.refs].sort((x, y) => byName(x.citation, y.citation));
  document.getElementById('refs').replaceChildren(...sorted.map((r) => el('li', { id: `ref-${r.id}`, class: 'scroll-mt-20 -mx-3 rounded-lg px-3 py-2 text-[14px] leading-snug transition-colors' },
    el('p', {}, r.citation),
    r.url ? el('a', { href: r.url, rel: 'noopener', class: 'block break-all text-[13px] text-maroon underline decoration-maroon/30 underline-offset-2' }, r.url) : '',
    // A source that is really a set of documents (e.g. several vendors' legal pages) lists each one.
    r.links ? el('details', { class: 'mt-1 text-[13px]' },
      el('summary', { class: 'cursor-pointer text-maroon' }, `Documents read (${r.links.length})`),
      el('ul', { class: 'mt-1 space-y-1' }, r.links.map((l) => el('li', {},
        el('span', { class: 'text-ink-3' }, `${l.label}: `),
        el('a', { href: l.url, rel: 'noopener', class: 'break-all text-maroon underline decoration-maroon/30 underline-offset-2' }, l.url))))) : '',
    el('p', { class: 'mt-0.5 text-[12px] text-ink-3' }, `Backs: ${r.backs}`))));
}

// Mark the entry named by the address bar (#ref-<id>) and scroll any section hash into view once the dynamic lists exist.
function highlightHash(instant = false) {
  for (const old of document.querySelectorAll('[data-target]')) {
    old.classList.remove('is-target');
    old.removeAttribute('data-target');
    old.removeAttribute('aria-current');
  }
  let id = '';
  try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
  const target = id ? document.getElementById(id) : null;
  if (!target) return;
  if (id.startsWith('ref-')) {
    target.classList.add('is-target');
    target.dataset.target = '';
    target.setAttribute('aria-current', 'location');
  }
  target.scrollIntoView({ behavior: instant ? 'instant' : 'smooth' });
}

function buildAiUse() {
  const ai = S.site.aiUse;
  document.getElementById('ai-status').textContent = ai.status;
  document.getElementById('ai-tools').replaceChildren(...ai.tools.map((t) => el('div', {},
    el('p', { class: 'font-medium' }, t.name),
    el('ul', { class: 'mt-2 space-y-1.5 text-ink-2' }, t.tasks.map((x) => el('li', { class: 'grid grid-cols-[10px_1fr] gap-2' },
      el('span', { class: 'mt-[9px] size-1 rounded-full bg-ink-3', 'aria-hidden': 'true' }), el('span', {}, x)))))));
  document.getElementById('ai-verify').replaceChildren(...ai.verification.map((x) => el('li', { class: 'grid grid-cols-[10px_1fr] gap-2' },
    el('span', { class: 'mt-[9px] size-1 rounded-full bg-ink-3', 'aria-hidden': 'true' }), el('span', {}, x))));
}

function buildContributions() {
  document.getElementById('contrib-note').textContent = S.site.contributionsNote;
  const th = (t) => el('th', { class: 'border-b border-ink/10 px-4 py-2.5 text-left text-[12px] font-medium text-ink-3', scope: 'col' }, t);
  document.getElementById('contrib-table').replaceChildren(
    el('thead', {}, el('tr', {}, th('Member'), th('Contributions'))),
    el('tbody', {}, S.site.members.map((m) => el('tr', {},
      el('th', { scope: 'row', class: 'contrib-member text-left align-top font-medium text-ink' },
        m.fullName || el('span', {}, el('span', { class: 'font-normal text-ink-3' }, 'First name to add '), m.surname),
        ''),
      el('td', { class: 'contrib-items align-top text-ink-2' },
        el('ul', { class: 'space-y-1.5' }, m.contributions.map((c) => el('li', { class: 'grid grid-cols-[10px_1fr] gap-2' },
          el('span', { class: 'mt-[9px] size-1 rounded-full bg-ink-3/80', 'aria-hidden': 'true' }),
          el('span', {}, c)))))))));
  const repoUrl = S.site.repoUrl || REPO_URL;
  document.getElementById('build-note').replaceChildren(
    S.site.buildNote,
    ' ',
    el('a', {
      href: repoUrl,
      target: '_blank',
      rel: 'noopener noreferrer',
      class: 'whitespace-nowrap text-maroon underline decoration-maroon/30 underline-offset-2 transition-colors hover:decoration-maroon',
    }, 'View source on GitHub ↗'),
  );
}

(async function main() {
  if (!(await loadData(document.getElementById('refs')))) return;
  buildReferences();
  buildAiUse();
  buildContributions();
  revealLoaded();
  highlightHash(true);
  addEventListener('hashchange', () => highlightHash(false));
})();
