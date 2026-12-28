/* TRON 3.0 · v4: a website first. Content scrolls naturally; the film is the world it lives in. */
import gsap from 'gsap';
import Lenis from 'lenis';
import { Director, T } from './world/director.js';
import { loadLogos } from './world/textures.js';

const doc = document.documentElement;
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, sat = v => clamp(v, 0, 1);
const ss = t => { t = sat(t); return t * t * (3 - 2 * t); };
const film = doc.classList.contains('film');
const touch = matchMedia('(hover: none)').matches;
const mobQ = matchMedia('(max-width: 899px)');
const C = window.TRON_CONTENT || {};
let lenis = null, director = null, vh = innerHeight;
const sNow = () => (lenis ? lenis.animatedScroll : scrollY) / vh;

/* ------------------------------------------------ content (facts stay TBA until confirmed) */
const TBA = '<abbr title="To be announced">TBA</abbr>';
const dt = iso => { const t = iso ? new Date(iso) : null; return t && !isNaN(t) ? t : null; };
const launch = dt(C.launch), finale = dt(C.finale), closes = dt(C.registrationCloses), opens = dt(C.registrationOpens), launchEnd = dt(C.launchEnd);
// dates show in the visitor's own time, so the time always carries its zone (IST in India)
const tzName = t => { if (C.timezoneLabel) return ' ' + C.timezoneLabel; const p = new Intl.DateTimeFormat('en-IN', { timeZoneName: 'short' }).formatToParts(t).find(x => x.type === 'timeZoneName'); return p ? ' ' + p.value : ''; };
const fDay = t => t.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const fShort = t => t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const fTime = t => t.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) + tzName(t);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const P = C.prizes || {};
const F = { launchDay: launch ? fShort(launch) : null, launchYear: launch ? ' ' + launch.getFullYear() : '', finaleDay: finale ? fShort(finale) : null, finaleYear: finale ? ' ' + finale.getFullYear() : '', launchShort: launch ? fShort(launch) + ' ' + launch.getFullYear() : null, launchDate: launch ? fDay(launch) : null, launchTime: launch ? fTime(launch) : '', finaleDate: finale ? fDay(finale) : null, closingDate: closes ? fDay(closes) : null, venue: C.venue, teamSize: C.teamSize, prize1: P.first, prize2: P.second, prize3: P.third };
const H = { planHeadline: launch ? 'Clear your calendar for <em>' + esc(fShort(launch)) + '.</em>' : null, rewardHeadline: P.top ? 'The best agent brings home <em>' + esc(P.top) + '.</em>' : null, closingLine: closes ? 'Seats are for certified FDEs. Registration closes on <strong>' + esc(fDay(closes)) + '</strong>.' : null, rewardNote: (P.first || P.second || P.third) ? esc(P.note || '') : null,
  regState: opens && Date.now() < +opens ? 'Starts ' + esc(fShort(opens)) : closes && Date.now() > +closes ? 'Closed' : null };
$$('[data-field]').forEach(el => {
  const k = el.dataset.field;
  if (k in H) { if (H[k] !== null) { el.innerHTML = H[k]; if (H[k] === '') el.hidden = true; } return; }
  const v = F[k]; if (v === undefined) return;
  if (v === null || v === '') { if (k === 'launchTime' || k.endsWith('Year')) { el.textContent = ''; return; } el.innerHTML = TBA; el.classList.add('is-tba'); if (el.hasAttribute('data-classified')) el.classList.add('is-classified'); }
  else el.textContent = v;
});
const regSoon = () => !!opens && Date.now() < +opens;
const regClosed = closes && Date.now() > closes.getTime();
const endpoint = C.registration && C.registration.endpoint, external = C.registration && C.registration.externalUrl;

/* ------------------------------------------------ layout: each block is centred on its moment in the film */
const blocks = $$('.block').map(el => ({ el, c: +el.dataset.c, kids: Array.from(el.children) }));
let lv = vh;   // the screen without the phone's address bar (the same as vh everywhere else)
function layout() {
  vh = innerHeight;
  if (!film) return;
  lv = Math.max(vh, $('#gl').clientHeight);
  $('.track').style.height = Math.round(T.end * vh + lv) + 'px';   // the page ends exactly on the last moment: 'Join the mission', centred
  blocks.forEach(b => { if (b.el.classList.contains('hero')) return; const h = b.el.offsetHeight; b.el.style.top = (b.c * vh + (b.el === join ? lv : vh) / 2 - h / 2) + 'px'; b.h = h; });
  frameCopy();
}
/* phones: tell the camera where the copy sits, so the vehicle keeps clear of it */
function frameCopy() {
  if (!director || !mobQ.matches) return;
  const end = id => { const b = blocks.find(x => x.el.id === id); return (vh + b.h) / 2; }, off = (el, root) => { let y = 0; for (; el && el !== root; el = el.offsetParent) y += el.offsetTop; return y; };
  const facts = $('.hero-facts'), jb = blocks.find(b => b.el.id === 'register'), ms = $('#mission'), mh = $('.display', ms);
  director.frameCopy({ vh, hero: off(facts, $('.hero')) + facts.offsetHeight, mission: (vh - ms.offsetHeight) / 2 + off(mh, ms) + mh.offsetHeight, seats: end('seats'), prizes: end('prizes'), join: (lv + jb.h) / 2, cta: (lv - jb.h) / 2 + off(joinCta, jb.el) + joinCta.offsetHeight / 2 });
}
function jump(key, opts = {}) {
  const target = key === 'top' ? 0 : (blocks.find(b => b.el.id === key) || {}).c;
  if (target == null) return;
  if (!film) { (key === 'top' ? document.body : document.getElementById(key)).scrollIntoView(); return; }
  const y = target * vh, dist = Math.abs(y - (lenis ? lenis.animatedScroll : scrollY)) / vh;
  const d = opts.duration || clamp(0.9 + dist * 0.22, 0.9, 2.6), ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  if (lenis) lenis.scrollTo(y, { duration: d, easing: ease });
  else { const from = scrollY, t0 = performance.now(); const step = n => { const k = sat((n - t0) / (d * 1000)); scrollTo(0, from + (y - from) * ease(k)); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
  const el = key === 'top' ? null : document.getElementById(key); if (el) setTimeout(() => { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }, d * 1000);
}
document.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (!a) return; e.preventDefault(); closeDrawers(false); jump(a.dataset.go); });

/* ------------------------------------------------ the frame: copy emerges from, and dissolves into, the environment */
const navA = $$('.nav a'), heroCta = $('.hero-cta'), join = $('.join'), joinCta = $('.join-cta');
let lastNav = '', reg = null;
function frame(s) {
  const mid = vh / 2;
  for (const b of blocks) {
    if (b.el.classList.contains('hero')) { const k = ss(s / 0.55); b.kids.forEach((el, i) => { el.style.transform = `translate3d(0,${(-k * (40 + i * 26)).toFixed(1)}px,0)`; el.style.opacity = (1 - ss((s - 0.05 * i) / 0.45)).toFixed(3); }); continue; }
    const r = b.el.getBoundingClientRect(); const d = (r.top + r.height / 2 - mid) / vh;          // −: above centre, +: below
    if (Math.abs(d) > 1.4) { if (!b.off) { b.off = true; b.el.style.visibility = 'hidden'; } continue; }
    if (b.off) { b.off = false; b.el.style.visibility = ''; }
    const fade = 1 - ss((Math.abs(d) - 0.22) / 0.27);
    b.kids.forEach((el, i) => { const depth = 1 + i * 0.22; el.style.transform = `translate3d(0,${(d * 70 * depth).toFixed(1)}px,0)`; el.style.opacity = fade.toFixed(3); });
    b.el.toggleAttribute('inert', fade < 0.25);
  }
  // the CTA is born from the flare (scrubbed, so it reverses cleanly)
  const born = ss((s - (T.flare - 0.06)) / 0.22); joinCta.style.transform = `scale(${(0.35 + 0.65 * born).toFixed(3)})`; joinCta.style.opacity = born.toFixed(3);
  // one primary CTA at a time: the header's appears once the hero's has gone, and steps aside for the ending
  const hr = heroCta.getBoundingClientRect(), jr = join.getBoundingClientRect();
  const show = hr.bottom < 70 && !(jr.top < vh * 0.85 && jr.bottom > 0);
  if (show !== reg) { reg = show; doc.classList.toggle('show-reg', show); }
  const moved = s > 0.05; if (moved !== frame.moved) { frame.moved = moved; doc.classList.toggle('moved', moved); }
  let cur = ''; for (const id of ['mission', 'who', 'schedule', 'prizes']) { const b = blocks.find(x => x.el.id === id); if (s >= b.c - 0.45) cur = id; } if (s > T.finale + 0.05 || Math.abs(s - T.seats) < 0.42) cur = '';
  if (cur !== lastNav) { lastNav = cur; navA.forEach(a => a.toggleAttribute('aria-current', a.dataset.go === cur)); }
  // the Honk words breathe with scroll speed (extrusion) when they're on screen
  if (director && director.state) { const v = Math.round(director.state.vn * 20) / 20; if (v !== frame.v) { frame.v = v; doc.style.setProperty('--shln-v', v); $$('.trio .honk').forEach(el => el.style.setProperty('--shln', (50 + v * 50).toFixed(0))); } }
}

async function bootFilm() {
  const q = new URLSearchParams(location.search).get('q') || (touch || mobQ.matches ? 'low' : devicePixelRatio > 2 ? 'mid' : 'high');
  await new Promise(res => { const sc = document.createElement('script'); sc.src = 'js/tex-' + (q === 'low' ? 'lo' : 'hi') + '.js'; sc.onload = res; sc.onerror = res; document.head.append(sc); });
  await Promise.race([Promise.all([document.fonts.load('600 40px Lexend'), loadLogos()]), new Promise(r => setTimeout(r, 2500))]);
  director = new Director($('#gl'), { quality: q, tex: window.TRON_TEX, launch: launch ? +launch : 0, onReady: () => { if (!doc.classList.contains('ready')) scrollTo(0, 0); doc.classList.add('ready'); } });
  frameCopy();
  setTimeout(() => doc.classList.add('ready'), 7000);
  if (!touch) lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, autoRaf: false });
  let last = performance.now(), frames = 0, slow = 0;
  gsap.ticker.add(() => {
    const now = performance.now(), d = (now - last) / 1000; last = now;
    if (lenis) lenis.raf(now);
    director.setScroll(sNow()); director.update(d); frame(director.state ? director.state.s : sNow());
    if (++frames > 90 && frames < 500) { slow = d > 0.026 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45) { slow = 0; director.degrade(); } }
  });
  gsap.ticker.lagSmoothing(0);
  addEventListener('pointermove', e => director.setPointer(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1), { passive: true });
  let rw = innerWidth, rt = 0;
  addEventListener('resize', () => { if (touch && innerWidth === rw) return; rw = innerWidth; clearTimeout(rt); rt = setTimeout(() => { layout(); director.resize(); }, 120); });
}

/* ------------------------------------------------ drawers */
let openD = null, opener = null;
function openDrawer(name) {
  if (name === 'register' && external && !regSoon() && !(closes && Date.now() > +closes)) { open(external, '_blank', 'noopener'); return; }
  const d = $('#d-' + name); if (!d) return; if (openD) closeDrawers(false);
  opener = document.activeElement; openD = d; d.hidden = false; $$('[aria-controls="d-' + name + '"]').forEach(b => b.setAttribute('aria-expanded', 'true'));
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('is-open')));
  if (lenis) lenis.stop(); doc.style.overflow = 'hidden';
  setTimeout(() => { const f = d.querySelector('form:not([hidden]) input, [data-done]:not([hidden]), .menu-list a, .drawer-panel'); (f || d).focus({ preventScroll: true }); }, 80);
}
function closeDrawers(refocus = true) {
  if (!openD) return; const d = openD; openD = null; d.classList.remove('is-open'); $$('[aria-controls="' + d.id + '"]').forEach(b => b.setAttribute('aria-expanded', 'false'));
  setTimeout(() => { if (!d.classList.contains('is-open')) d.hidden = true; }, 600);
  if (lenis) lenis.start(); doc.style.overflow = '';
  if (refocus && opener && opener.focus) opener.focus({ preventScroll: true });
}
document.addEventListener('click', e => { const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openDrawer(o.dataset.open); return; } if (e.target.closest('[data-close]')) closeDrawers(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeDrawers();
  if (e.key === 'Tab' && openD) { const f = $$('a[href],button:not([disabled]),input,[tabindex="0"]', openD).filter(x => x.offsetParent !== null), a = f[0], z = f[f.length - 1]; if (!a) return; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});
/* keyboard users who tab into a block are carried to it */
document.addEventListener('focusin', e => { if (!film || e.target.closest('.drawer')) return; const b = e.target.closest('.block'); if (!b || b.classList.contains('hero')) return; const c = +b.dataset.c; if (Math.abs(sNow() - c) > 0.35) { const y = c * vh; if (lenis) lenis.scrollTo(y, { immediate: true }); else scrollTo(0, y); } });

/* ------------------------------------------------ eligibility, prizes, countdown, calendar */
$$('[data-answer]').forEach(b => b.addEventListener('click', () => {
  const yes = b.dataset.answer === 'yes'; $$('[data-answer]').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
  $('.pf-yes').hidden = !yes; $('.pf-no').hidden = yes; gsap.fromTo(yes ? '.pf-yes' : '.pf-no', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'expo.out' });
  if (film && mobQ.matches) { const over = $(yes ? '.pf-yes' : '.pf-no').getBoundingClientRect().bottom + 14 - $('.pill-reg').getBoundingClientRect().top; if (over > 0) scrollBy({ top: over, behavior: 'smooth' }); }   // small phones: lift the answer clear of the Register button
  if (yes) { const f = $('#f-fde'); f.checked = true; validate(f, true); }
}));
$$('.podium li').forEach(li => { const v = $('.pv', li); if (!v || !v.classList.contains('is-classified')) return; v.tabIndex = 0; v.setAttribute('role', 'button'); v.setAttribute('aria-label', $('b', li).textContent + ' prize: to be announced'); const t = () => li.classList.toggle('is-peek'); v.addEventListener('click', t); v.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } }); });
const cdWrap = $('[data-countdown]'), cdv = $('[data-countdown-value]');
function countdown() { if (!launch) return; cdWrap.hidden = false; const ms = launch - Date.now(); if (ms > 0) { const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), p = n => String(n).padStart(2, '0'); cdv.innerHTML = `${d}<span class="u">days</span>${p(h)}<span class="u">h</span>${p(m)}<span class="u">m</span>`; } else cdv.textContent = finale && Date.now() < finale ? 'Live now' : 'Complete'; }
/* the hero's clock is flown in the 3D scene; this is the same clock for screen readers and the still document */
const hc = $('[data-hero-clock]'), hcv = $('[data-hero-clock-value]');
function heroClock() { const m = Math.ceil((launch - Date.now()) / 60000); hc.hidden = m <= 0; if (m > 0) { const n = (v, u) => v + ' ' + u + (v === 1 ? '' : 's'), t = [n(Math.floor(m / 1440), 'day'), n(Math.floor(m % 1440 / 60), 'hour'), n(m % 60, 'minute')].join(', '); if (hcv.textContent !== t) hcv.textContent = t; } }
if (launch) { heroClock(); setInterval(heroClock, 5000); }
if (launch) { countdown(); setInterval(countdown, 30000); $$('[data-calendar]').forEach(e => e.hidden = false); }
$$('[data-ics]').forEach(b => b.addEventListener('click', () => {
  if (!launch) return; const end = launchEnd || new Date(+launch + 8 * 3600e3), f = t => t.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  saveIcs('tron-3-launch.ics', ['UID:tron3-launch@tarento', 'DTSTART:' + f(launch), 'DTEND:' + f(end), 'SUMMARY:TRON 3.0: Agentic Outbound Hackathon', 'DESCRIPTION:Build AI agents that find, reach and win customers.', C.venue ? 'LOCATION:' + C.venue : '']);
}));
function saveIcs(file, event) {
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tarento//TRON 3.0//EN', 'BEGIN:VEVENT', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''), ...event, 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = file; document.body.append(a); a.click(); a.remove();
}

/* ------------------------------------------------ registration */
const form = $('[data-form]'), done = $('[data-done]'), closedEl = $('[data-closed]'), submit = $('[data-submit]'), status = $('[data-status]');
const RX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MSG = { name: 'Enter your full name so we know who is on the crew.', email: 'Enter a valid work email, like name@company.com.', fde: 'TRON 3.0 is for certified FDEs. Tick this to confirm you are one.' };
function validate(i, quiet) {
  if (i.name === 'team') return true; const f = i.closest('.field'), err = $('.field-err', f);
  const ok = i.name === 'name' ? i.value.trim().length >= 2 : i.name === 'email' ? RX.test(i.value.trim()) : i.checked;
  f.classList.toggle('is-invalid', !ok && !quiet); f.classList.toggle('is-valid', ok && i.type !== 'checkbox' && i.value.trim() !== ''); i.setAttribute('aria-invalid', String(!ok && !quiet)); if (err) err.textContent = ok || quiet ? '' : MSG[i.name]; return ok;
}
if (!endpoint) $('[data-preview]').hidden = false;
if (regClosed) { form.hidden = true; closedEl.hidden = false; }
/* before registration opens, every Register button says when it does and the drawer offers a reminder; it all flips by itself on time */
const soonEl = $('[data-soon]'), regBtns = $$('[data-open="register"] > .btn-label'), closingEl = $('[data-field="closingLine"]'), closingHtml = closingEl.innerHTML;
const regWidth = () => { const w = $('.top-reg').offsetWidth; if (w) doc.style.setProperty('--reg-w', w + 'px'); };
function regPhase() {
  const soon = regSoon(), label = soon ? 'Registration starts on ' + fShort(opens) : 'Register';
  doc.classList.toggle('reg-soon', soon); regBtns.forEach(b => b.textContent = label); $('[data-reg-link]').textContent = soon ? label : 'Register now';
  const wait = !soon && !regClosed && !endpoint && !external;   // open by date, but no form is linked in content.js yet: never take details we can't save
  if (!regClosed) { form.hidden = soon || wait; soonEl.hidden = !(soon || wait); }
  if (wait) $('[data-seats-note]').textContent = 'Registration opens soon and closes at the end of 4 January, India time.';
  closingEl.innerHTML = soon ? 'Seats are for certified FDEs. Registration starts on <strong>' + esc(fDay(opens)) + '</strong>.' : closingHtml;
  $('[data-soon-title]').innerHTML = soon ? 'Registration starts on <span data-opening-date>' + esc(fDay(opens)) + '</span>.' : 'Registration opens soon.';
  $('[data-soon-text]').textContent = 'The first 15 teams get a place. ' + (soon ? 'Come back then' : 'Please check back shortly') + ' to register your team.'; $('[data-soon-actions]').hidden = !soon;
  if (soon) { setTimeout(regPhase, Math.min(opens - Date.now() + 50, 2e9)); } else if (opens && !regClosed) $('[data-field="regState"]').textContent = wait ? 'Opening soon' : 'Open now';
  regWidth();
}
regPhase(); document.fonts.ready.then(regWidth);
$('[data-remind]').addEventListener('click', () => {
  const day = String(C.registrationOpens).slice(0, 10).replace(/-/g, '');
  saveIcs('tron-3-registration.ics', ['UID:tron3-registration@tarento', 'DTSTART;VALUE=DATE:' + day, 'SUMMARY:TRON 3.0: registration starts', 'DESCRIPTION:The first 15 teams get a place. Register at ' + location.origin + location.pathname]);
});
$$('input', form).forEach(i => { i.addEventListener('blur', () => { if (i.value) validate(i); }); i.addEventListener('input', () => validate(i, !i.closest('.field').classList.contains('is-invalid'))); if (i.type === 'checkbox') i.addEventListener('change', () => validate(i)); });
form.addEventListener('submit', e => {
  e.preventDefault(); if (submit.classList.contains('is-loading')) return;
  const bad = $$('input[required]', form).filter(i => !validate(i));
  if (bad.length) { bad[0].focus(); status.className = 'form-status is-error'; status.textContent = bad.length === 1 ? 'One thing to fix.' : bad.length + ' things to fix.'; return; }
  const data = { name: form.name.value.trim(), email: form.email.value.trim(), team: form.team.value.trim(), fde: form.fde.checked, source: 'tron-3-website' };
  loading(true);
  send(data).then(() => { loading(false); success(data); }, err => { loading(false); status.className = 'form-status is-error'; status.textContent = err && err.message === 'timeout' ? 'The connection timed out. Your details are still here: try again.' : "We couldn't register you just now. Your details are still here: try again."; submit.classList.remove('is-error'); void submit.offsetWidth; submit.classList.add('is-error'); $('[data-submit-label]').textContent = 'Try again'; });
});
function loading(on) { submit.classList.toggle('is-loading', on); submit.disabled = on; submit.setAttribute('aria-busy', String(on)); $$('input', form).forEach(i => i.readOnly = on); if (on) { status.className = 'form-status'; status.textContent = 'Registering you…'; } else if (!status.classList.contains('is-error')) status.textContent = ''; }
function send(data) {
  if (!endpoint) return new Promise((res, rej) => setTimeout(() => /[?&]demo=error/.test(location.search) ? rej(new Error('demo')) : res(), 1300));
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 15000);
  return fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: ctrl.signal }).then(r => { clearTimeout(t); if (!r.ok) throw new Error('http'); }, e => { clearTimeout(t); throw new Error(e.name === 'AbortError' ? 'timeout' : 'network'); });
}
function success(data) {
  status.textContent = ''; $('[data-done-name]').textContent = data.name.split(/\s+/)[0]; $('[data-done-email]').textContent = data.email;
  gsap.to(form, { opacity: 0, y: -14, duration: 0.3, ease: 'power2.in', onComplete: () => { form.hidden = true; gsap.set(form, { clearProps: 'all' }); done.hidden = false; done.focus({ preventScroll: true }); gsap.from($$('.done > *', done), { y: 20, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07 }); gsap.fromTo($('.done-word', done), { '--morf': 45, '--shln': 100 }, { '--morf': 15, '--shln': 70, duration: 1.6, ease: 'power3.out' }); } });
  $$('.top-reg, .pill-reg').forEach(b => { b.classList.add('is-done'); b.querySelector('.btn-label').textContent = "You're in"; });
  const jl = $('[data-join-label]'); if (jl) jl.textContent = "You're on the manifest ✓";
  if (endpoint) try { localStorage.setItem('tron3-registered', JSON.stringify({ name: data.name, email: data.email })); } catch (e) { }
}
$('[data-edit]').addEventListener('click', () => { done.hidden = true; form.hidden = false; $('[data-submit-label]').textContent = 'Update my registration'; form.name.focus(); });
try { const sv = JSON.parse(localStorage.getItem('tron3-registered') || 'null'); if (sv && endpoint && !regClosed) { form.name.value = sv.name; form.email.value = sv.email; form.fde.checked = true; success(sv); } } catch (e) { }

/* ------------------------------------------------ tactile buttons */
if (!touch) $$('[data-magnetic]').forEach(b => { const qx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'power3.out' }), qy = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'power3.out' }); b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.2); qy((e.clientY - r.top - r.height / 2) * 0.28); }); b.addEventListener('pointerleave', () => { qx(0); qy(0); }); });

layout();
// text changes height when the real fonts arrive: measure again, or every section sits off its mark
document.fonts.ready.then(layout); document.fonts.addEventListener('loadingdone', layout);
if (film) bootFilm();   // calm / no-WebGL: a plain document, nothing to choreograph
window.TRON = { get director() { return director; }, get lenis() { return lenis; }, jump };
