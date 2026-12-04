// References, declaration of AI use, who did what.
'use strict';

function buildReferences() {
  const groups = {};
  for (const r of S.refs) (groups[r.contributor] ||= []).push(r);
  const focus = { Baysac: 'Policy, law and cases', Nierras: 'AI detection and integrity', Ramos: 'Privacy and vendor terms',
    Susada: 'Sustainability', Pastoril: 'Learning outcomes and senior high policy' };
  // Contributors in alphabetical order of surname; within each, sources by first author's last name (APA style).
  const byName = (x, y) => x.localeCompare(y, 'en', { sensitivity: 'base' });
  for (const list of Object.values(groups)) list.sort((x, y) => byName(x.citation, y.citation));
  const ordered = Object.entries(groups).sort(([a], [b]) => byName(a, b));
  document.getElementById('refs').replaceChildren(...ordered.map(([who, list]) => el('div', {},
    el('div', { id: `group-${slug(who)}`, class: 'scroll-mt-20 -mx-3 flex items-baseline justify-between rounded-t-lg border-b border-ink/10 px-3 pb-2 pt-1 transition-colors' },
      el('h3', { class: 'font-serif text-[22px]' }, who),
      el('p', { class: 'text-[12px] text-ink-3' }, `${focus[who] || ''} · ${list.length} sources`)),
    el('ul', { class: 'divide-y divide-ink/10' }, list.map((r) => el('li', { id: `ref-${r.id}`, class: 'scroll-mt-20 -mx-3 rounded-lg px-3 py-3 text-[14px] transition-colors' },
      el('p', {}, r.citation),
      r.url ? el('a', { href: r.url, rel: 'noopener', class: 'mt-0.5 block break-all text-[13px] text-maroon underline decoration-maroon/30 underline-offset-2' }, r.url) : '',
      // A source that is really a set of documents (e.g. several vendors' legal pages) lists each one.
      r.links ? el('details', { class: 'mt-1 text-[13px]' },
        el('summary', { class: 'cursor-pointer text-maroon' }, `Documents read (${r.links.length})`),
        el('ul', { class: 'mt-1 space-y-1' }, r.links.map((l) => el('li', {},
          el('span', { class: 'text-ink-3' }, `${l.label}: `),
          el('a', { href: l.url, rel: 'noopener', class: 'break-all text-maroon underline decoration-maroon/30 underline-offset-2' }, l.url))))) : '',
      el('p', { class: 'mt-1 text-[12px] text-ink-3' }, `Backs: ${r.backs}`)))))));
  highlightHash();
  addEventListener('hashchange', highlightHash);
}

// Lowercase, hyphenated form of a contributor name, used in the id of that group's heading.
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Mark the entry or group named by the address bar (#ref-<id> or #group-<name>). The browser's own :target rule cannot do
// this, because the list is built by script after the page loads. Runs once the list exists and on every hash change.
function highlightHash() {
  for (const old of document.querySelectorAll('[data-target]')) {
    old.classList.remove('is-target');
    old.removeAttribute('data-target');
    old.removeAttribute('aria-current');
  }
  let id = '';
  try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
  const node = /^(ref|group)-/.test(id) ? document.getElementById(id) : null;
  if (!node) return;
  node.classList.add('is-target');
  node.dataset.target = '';
  node.setAttribute('aria-current', 'location');
  node.scrollIntoView(); // the browser could not scroll to it before the list existed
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
  document.getElementById('ai-confirm').textContent = `To confirm: ${ai.toConfirm}`;
}

function buildContributions() {
  document.getElementById('contrib-note').textContent = S.site.contributionsNote;
  const th = (t) => el('th', { class: 'border-b border-ink/10 px-4 py-2.5 text-left text-[12px] font-medium text-ink-3', scope: 'col' }, t);
  document.getElementById('contrib-table').replaceChildren(
    el('thead', {}, el('tr', {}, th('Member'), th('Contributions'))),
    el('tbody', {}, S.site.members.map((m) => el('tr', {},
      el('th', { scope: 'row', class: 'min-w-[200px] border-b border-ink/10 px-4 py-3 text-left align-top font-medium' },
        m.fullName || el('span', {}, el('span', { class: 'font-normal text-ink-3' }, 'First name to add '), m.surname),
        ''),
      el('td', { class: 'border-b border-ink/10 px-4 py-3 align-top text-ink-2' },
        el('ul', { class: 'space-y-1' }, m.contributions.map((c) => el('li', {}, c))))))));
  document.getElementById('build-note').textContent = S.site.buildNote;
}

(async function main() {
  if (!(await loadData(document.getElementById('refs')))) return;
  buildReferences();
  buildAiUse();
  buildContributions();
})();
