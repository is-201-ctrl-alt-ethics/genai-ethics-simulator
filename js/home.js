// Home page: members, video embed, stakeholders.
'use strict';

const STAKEHOLDERS = [
  { name: 'Students', note: 'Including those on phones and free tiers, and those writing in a second language', inds: ['EQ', 'FA', 'LE', 'PR'] },
  { name: 'Faculty', note: 'Redesign assessment, review flagged work and learn the tools', inds: ['FW', 'AV'] },
  { name: 'Administrators and staff', note: 'Run the systems and answer for automated decisions', inds: ['AC', 'PR'] },
  { name: 'The university', note: 'Stays accountable for student data and the fairness of its findings', inds: ['AC', 'PR', 'AV'] },
  { name: 'AI vendors', note: 'Set default terms on data, training and retention', inds: ['PR'] },
  { name: 'Parents and the public', note: 'Trust that grades and degrees mean what they say', inds: ['AV', 'AC'] },
  { name: 'The environment', note: 'Bears the energy and water of every query', inds: ['SU'] },
  { name: 'Senior high graduates', note: 'Arrive with uneven AI habits formed before university', inds: ['LE', 'EQ'] },
];

function buildMembers() {
  const { site } = S;
  document.getElementById('members').replaceChildren(...site.members.map((m) => el('li', { class: 'flex flex-wrap items-baseline justify-between gap-x-3 py-2.5' },
    m.fullName
      ? el('span', {}, m.fullName)
      : el('span', {}, el('span', { class: 'text-ink-3' }, 'First name to add '), m.surname),
    !m.confirmed ? el('span', { class: 'rounded-full border border-ink/15 px-2 py-0.5 text-[11px] text-ink-3' }, 'to confirm') : '')));
  document.getElementById('members-note').textContent = site.membersNote;
}

function buildVideo() {
  const slot = document.getElementById('video-slot');
  const id = S.site.youtubeId;
  if (id) {
    slot.replaceChildren(el('iframe', {
      class: 'aspect-video w-full', src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
      title: 'Ctrl+Alt+Ethics: GenAI Ethics Simulator presentation and demo', loading: 'lazy',
      allow: 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share', allowfullscreen: true,
      referrerpolicy: 'strict-origin-when-cross-origin',
    }));
  } else {
    slot.replaceChildren(el('div', { class: 'flex aspect-video flex-col items-center justify-center gap-2 p-6 text-center' },
      el('p', { class: 'font-serif text-[22px]' }, 'Video coming soon'),
      el('p', { class: 'max-w-md text-[14px] text-ink-3' }, S.site.videoNote)));
  }
}

function buildStakeholders() {
  document.getElementById('stakeholders').replaceChildren(...STAKEHOLDERS.map((s) => el('li', { class: 'bg-sheet p-5' },
    el('p', { class: 'font-medium' }, s.name),
    el('p', { class: 'mt-1 text-[14px] text-ink-2' }, s.note),
    el('p', { class: 'mt-3 text-[12px] text-ink-3' }, s.inds.map((i) => S.ind[i].name).join(' · ')))));
}

(async function main() {
  if (!(await loadData())) return;
  buildMembers();
  buildVideo();
  buildStakeholders();
})();
