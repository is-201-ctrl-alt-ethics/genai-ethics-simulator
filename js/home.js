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
  document.getElementById('members').replaceChildren(...site.members.map((m) => el('li', { class: 'flex flex-wrap items-baseline justify-between gap-x-3 py-2 sm:border-b sm:border-ink/10 sm:py-2.5' },
    m.fullName
      ? el('span', {}, m.fullName)
      : el('span', {}, el('span', { class: 'text-ink-3' }, 'First name to add '), m.surname),
    !m.confirmed ? el('span', { class: 'rounded-full border border-ink/15 px-2 py-0.5 text-[11px] text-ink-3' }, 'to confirm') : '')));
}

function setupPolicyScale() {
  const svg = document.getElementById('policy-scale');
  if (!svg) return;

  const pans = [...svg.querySelectorAll('[data-side]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visibleMq = window.matchMedia('(min-width: 1024px)');

  const AMP = 8.5; // gentle seesaw amplitude in degrees
  const PIN_DEG = 9.5; // tilt angle when hovering or holding a side
  const PERIOD = 7.4; // seconds per full left-right cycle

  // Start at -6deg (matches initial CSS --tilt) so first frame never jumps.
  let angle = -6;
  let velocity = 0;
  let phase = Math.asin(-6 / AMP);
  let paused = reduceMotion.matches || !visibleMq.matches;
  let pinned = null; // 'left' | 'right' | null
  let hovered = null; // 'left' | 'right' | null
  let rafId = 0;
  let lastTs = 0;

  const render = (deg, sway) => {
    svg.style.setProperty('--tilt', `${deg.toFixed(3)}deg`);
    svg.style.setProperty('--sway', `${sway.toFixed(3)}deg`);
  };

  const kick = () => {
    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    }
  };

  const tick = (ts) => {
    rafId = 0;
    const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
    lastTs = ts;

    const activeSide = pinned || hovered;
    let target = angle;
    if (activeSide === 'left') target = -PIN_DEG;
    else if (activeSide === 'right') target = PIN_DEG;
    else if (!paused) {
      phase += (dt * Math.PI * 2) / PERIOD;
      target = Math.sin(phase) * AMP;
    }

    // Soft mechanical spring toward the target angle; hanging trays lag slightly.
    const stiffness = activeSide ? 36 : 18;
    const damping = activeSide ? 8.5 : 7.5;
    const accel = (target - angle) * stiffness - velocity * damping;
    velocity += accel * dt;
    angle += velocity * dt;

    const sway = Math.max(-3.2, Math.min(3.2, -velocity * 0.14));
    render(angle, sway);

    const moving = !paused && !activeSide;
    const settling = Math.abs(target - angle) > 0.02 || Math.abs(velocity) > 0.02;
    if (moving || settling) rafId = requestAnimationFrame(tick);
    else render(target, 0);
  };

  const toggleSide = (side) => {
    pinned = pinned === side ? null : side;
    if (!pinned && !paused) phase = Math.asin(Math.max(-1, Math.min(1, angle / AMP)));
    kick();
  };

  for (const p of pans) {
    p.addEventListener('click', () => toggleSide(p.dataset.side));
    p.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || pinned) return;
      hovered = p.dataset.side;
      kick();
    });
    p.addEventListener('pointerleave', () => {
      if (!hovered) return;
      hovered = null;
      if (!paused) phase = Math.asin(Math.max(-1, Math.min(1, angle / AMP)));
      kick();
    });
  }

  const syncPaused = () => {
    const shouldPause = reduceMotion.matches || !visibleMq.matches;
    paused = shouldPause;
    if (shouldPause) {
      pinned = null;
      hovered = null;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else {
      phase = Math.asin(Math.max(-1, Math.min(1, angle / AMP)));
      kick();
    }
  };

  reduceMotion.addEventListener('change', syncPaused);
  visibleMq.addEventListener('change', syncPaused);

  render(angle, 0);
  if (!paused) kick();
}

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

function buildVideo() {
  const section = document.getElementById('video');
  const dialog = document.getElementById('video-dialog');
  const openBtn = document.getElementById('video-open');
  const closeBtn = document.getElementById('video-close');
  const externalLink = document.getElementById('video-external');
  const slot = document.getElementById('video-slot');
  const id = S.site.youtubeId;

  section.hidden = !id;
  if (!id || !dialog || !openBtn || !slot) return;

  const encodedId = encodeURIComponent(id);
  const watchUrl = `https://youtu.be/${encodedId}`;
  const embedSrc = `https://www.youtube-nocookie.com/embed/${encodedId}?autoplay=1&rel=0`;
  if (externalLink) externalLink.href = watchUrl;

  const unmountPlayer = () => slot.replaceChildren();
  const mountPlayer = () => {
    if (location.protocol === 'file:') {
      slot.replaceChildren(el('div', { class: 'flex h-full w-full flex-col items-center justify-center gap-4 bg-[#141922] p-6 text-center text-night-ink' },
        el('p', { class: 'max-w-md font-serif text-[22px] leading-snug text-night-ink' }, 'YouTube embeds require a web server'),
        el('p', { class: 'max-w-md text-[14px] text-night-ink/75' }, 'Because this page was opened directly from disk (file://), YouTube blocks inline playback. Watch the presentation directly on YouTube, or serve the folder locally.'),
        el('a', {
          href: watchUrl,
          target: '_blank',
          rel: 'noopener noreferrer',
          class: 'inline-flex h-11 items-center gap-2 rounded-[10px] bg-maroon-fill px-5 text-[15px] font-medium text-white transition-colors hover:bg-maroon-fill-hover',
        }, 'Watch on YouTube ↗')));
      return;
    }
    slot.replaceChildren(el('iframe', {
      class: 'block h-full w-full border-0',
      src: embedSrc,
      title: 'Ctrl+Alt+Ethics: GenAI Ethics Simulator presentation and demo',
      allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
      allowfullscreen: true,
      referrerpolicy: 'strict-origin-when-cross-origin',
    }));
  };

  // The presentation is mostly white, so in dark theme ask before putting it on screen.
  // One "Proceed" covers the rest of the browser session (per tab).
  const BRIGHT_OK_KEY = 'genai-ethics-bright-video-ok';
  let brightOk = false;
  try { brightOk = sessionStorage.getItem(BRIGHT_OK_KEY) === '1'; } catch (_) { /* storage unavailable */ }
  const acceptBright = () => {
    brightOk = true;
    try { sessionStorage.setItem(BRIGHT_OK_KEY, '1'); } catch (_) { /* remembered until the page is left */ }
  };
  const warnBright = () => {
    const button = (label, cls, onclick) => el('button', { type: 'button', class: `inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] px-5 text-[14px] font-medium transition-colors ${cls}`, onclick }, label);
    slot.replaceChildren(el('div', { class: 'flex h-full w-full flex-col items-center justify-center gap-2 bg-[#141922] px-4 text-center text-night-ink sm:gap-4' },
      el('p', { class: 'font-serif text-[18px] leading-snug sm:text-[22px]' }, 'This video is bright'),
      el('p', { class: 'max-w-md text-[13px] text-night-ink/75 sm:text-[14px]' }, 'Its slides have light backgrounds. Would you like to proceed?'),
      el('div', { class: 'mt-1 flex gap-2.5' },
        button('Proceed', 'bg-maroon-fill text-white hover:bg-maroon-fill-hover', () => { acceptBright(); mountPlayer(); closeBtn?.focus(); }),
        button('Cancel', 'border border-white/15 bg-white/10 text-night-ink hover:bg-white/20', () => closeVideo()))));
  };

  async function closeVideo() {
    if (!dialog.open || dialog.hasAttribute('data-closing')) return;
    unmountPlayer();
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  }

  openBtn.addEventListener('click', () => {
    dialog.removeAttribute('data-closing');
    if (document.documentElement.dataset.theme === 'dark' && !brightOk) warnBright();
    else mountPlayer();
    dialog.showModal();
  });

  closeBtn?.addEventListener('click', () => closeVideo());

  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeVideo();
    }
  });

  dialog.addEventListener('close', () => {
    dialog.removeAttribute('data-closing');
    dialog.returnValue = '';
    unmountPlayer();
  });

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> (e.g., Safari).
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
    dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) closeVideo(); });
  }
}

function buildStakeholders() {
  document.getElementById('stakeholders').replaceChildren(...STAKEHOLDERS.map((s) => el('li', { class: 'bg-sheet p-5' },
    el('p', { class: 'font-medium' }, s.name),
    el('p', { class: 'mt-1 text-[14px] text-ink-2' }, s.note),
    el('p', { class: 'mt-3 text-[12px] text-ink-3' }, s.inds.map((i) => S.ind[i].name).join(' · ')))));
}

setupPolicyScale();
bootPage(null, () => {
  buildMembers();
  buildVideo();
  buildStakeholders();
  revealLoaded();
});
