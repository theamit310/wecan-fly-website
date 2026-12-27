// WeCanFlai site script. No libraries.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const WHATSAPP = '919136850423';

  // Mobile menu
  const burger = $('.burger'), nav = $('.nav');
  const menu = open => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    $$('main, .foot, .dock').forEach(e => e.inert = open);
  };
  burger.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) menu(false); });

  // Route map
  const map = $('#routes');
  if (map) {
    const svg = $('.canvas svg', map), info = $('.info', map), chips = $$('.chips a', map), data = JSON.parse($('#places').textContent);
    const from = data.mumbai, NS = 'http://www.w3.org/2000/svg';
    const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
    const g = $('.live', svg);
    // every place is on the map and can be clicked there too
    const spots = el('g', {}, svg); svg.insertBefore(spots, g);
    const dots = data.list.map(p => {
      const s = el('g', { class: 'spot' }, spots); el('title', {}, s).textContent = p.name;
      const hit = el('circle', { cx: p.at[0], cy: p.at[1], fill: 'transparent' }, s), dot = el('circle', { class: 'dot', cx: p.at[0], cy: p.at[1] }, s);
      s.addEventListener('click', () => go(p.id));
      return [hit, dot];
    });
    const arc = [el('path', { fill: 'none', stroke: '#ffb81c', 'stroke-linecap': 'round' }, g), el('path', { fill: 'none', stroke: '#ff7fb0', 'stroke-linecap': 'round' }, g)];
    const dotA = el('circle', { fill: '#fff' }, g), dotB = el('circle', { fill: '#ff7fb0' }, g);
    const lblA = el('text', {}, g), lblB = el('text', {}, g); lblA.textContent = 'Navi Mumbai';
    const jet = el('image', { href: 'images/plane-white.png', width: 1, height: 1, x: -.5, y: -.5 }, g);
    let cam = null, raf = 0;
    const frame = to => {
      const r = svg.getBoundingClientRect(), ar = r.width / r.height;
      const x0 = Math.min(from[0], to[0]), x1 = Math.max(from[0], to[0]), y0 = Math.min(from[1], to[1]), y1 = Math.max(from[1], to[1]);
      const w = Math.max((x1 - x0) * 1.75, (y1 - y0) * 1.7 * ar, 190 * Math.min(1, ar));
      return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w, ar, px: r.width };
    };
    const quad = to => {
      const dx = to[0] - from[0], dy = to[1] - from[1], s = dx < 0 ? 1 : -1;
      return [(from[0] + to[0]) / 2 - dy * .22 * s * -1, (from[1] + to[1]) / 2 + dx * .22 * s];
    };
    const at = (c, to, t) => [0, 1].map(i => (1 - t) ** 2 * from[i] + 2 * t * (1 - t) * c[i] + t * t * to[i]);
    const draw = (v, to, t) => {
      const h = v.w / v.ar, u = v.w / v.px, c = quad(to);
      svg.setAttribute('viewBox', `${v.x - v.w / 2} ${v.y - h / 2} ${v.w} ${h}`);
      const pts = []; for (let i = 0; i <= 40; i++) pts.push(at(c, to, t * i / 40));
      const n = Math.hypot(to[0] - from[0], to[1] - from[1]);
      const ox = -(to[1] - from[1]) / n * 5 * u, oy = (to[0] - from[0]) / n * 5 * u;
      arc[0].setAttribute('d', 'M' + pts.map(p => p.join(' ')).join('L')); arc[0].setAttribute('stroke-width', 3.5 * u);
      // the second line tapers in from the first, like the pair in the logo
      arc[1].setAttribute('d', 'M' + pts.map((p, i) => { const k = Math.sin(Math.PI * t * i / 40); return [p[0] + ox * k, p[1] + oy * k].join(' '); }).join('L')); arc[1].setAttribute('stroke-width', 3 * u);
      [[dotA, from], [dotB, to]].forEach(([d, p]) => { d.setAttribute('cx', p[0]); d.setAttribute('cy', p[1]); d.setAttribute('r', 7 * u); });
      dots.forEach(([hit, dot]) => { hit.setAttribute('r', 16 * u); dot.setAttribute('r', 5 * u); });
      const south = to[1] > from[1];
      [[lblA, from, south ? -18 : 34], [lblB, to, south ? 36 : -20]].forEach(([l, p, d]) => {
        l.setAttribute('x', p[0]); l.setAttribute('y', p[1] + d * u); l.setAttribute('font-size', 19 * u); l.setAttribute('stroke-width', 4 * u); l.setAttribute('text-anchor', 'middle');
      });
      const p = at(c, to, t), q = at(c, to, Math.max(0, t - .02)), r = at(c, to, .02);
      const [ax, ay] = t > .02 ? [p[0] - q[0], p[1] - q[1]] : [r[0] - from[0], r[1] - from[1]];
      const deg = Math.atan2(ay, ax) * 180 / Math.PI, back = Math.abs(deg) > 90, s = 58 * u;
      jet.setAttribute('transform', `translate(${p}) rotate(${back ? deg + 155 : deg + 25}) scale(${back ? -s : s} ${s})`);
      jet.style.opacity = t < 1 ? 1 : 0;
    };
    let now = null;
    const go = (id, still) => {
      const d = data.list.find(p => p.id === id), target = frame(d.at), start = cam || target, t0 = performance.now();
      now = id; cancelAnimationFrame(raf);
      chips.forEach(c => c.dataset.id === id ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current'));
      $('h3', info).textContent = d.name + ', ' + d.area; $('[data-f=lead]', info).textContent = d.lead;
      $('[data-f=when]', info).textContent = d.when; $('[data-f=air]', info).textContent = d.air;
      const a = $('.txt', info); a.href = 'destinations.html#' + id; $('span', a).textContent = 'Read about ' + d.name;
      lblB.textContent = d.name;
      if (still || calm.matches) { cam = target; draw(cam, d.at, 1); return; }
      info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
      const CAM = 750, FLY = 1300, io = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      const tick = n => {
        const c = io(Math.min(1, (n - t0) / CAM)), f = Math.min(1, Math.max(0, (n - t0 - 200) / FLY)), e = 1 - (1 - f) ** 2.2;
        cam = { x: start.x + (target.x - start.x) * c, y: start.y + (target.y - start.y) * c, w: start.w * (target.w / start.w) ** c, ar: target.ar, px: target.px };
        draw(cam, d.at, e);
        if (f < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    chips.forEach(c => c.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(c.dataset.id); }));
    go('kerala', true);
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); if (now === 'kerala') go('kerala'); } }, { threshold: .45 }).observe($('.canvas', map));
    new ResizeObserver(() => { cancelAnimationFrame(raf); go(now, true); }).observe($('.canvas', map));
  }

  // Destinations: mark the place on screen in the index
  const toc = $$('.toc a');
  if (toc.length) {
    const box = $('.toc');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      toc.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('on', on); if (on && box.scrollWidth > box.clientWidth) box.scrollTo({ left: a.offsetLeft - 20, behavior: calm.matches ? 'auto' : 'smooth' }); });
    }), { rootMargin: '-30% 0px -60%' });
    $$('.place').forEach(p => io.observe(p));
  }

  // Packages: filters, kept in the address so a filtered list can be shared
  const filters = $('.filters');
  if (filters) {
    const trips = $$('.trip'), count = $('.count'), empty = $('.empty'), q = new URLSearchParams(location.search);
    ['dest', 'days', 'type', 'price'].forEach(k => { const f = filters.elements[k]; if (q.get(k) && [...f.options].some(o => o.value === q.get(k))) f.value = q.get(k); });
    const len = { short: [1, 3], medium: [4, 7], long: [8, 99] }, cost = { low: [1, 9999], mid: [10000, 30000], high: [30001, 1e9] };
    const within = (r, n) => !r || (n >= r[0] && n <= r[1]);
    const apply = () => {
      const v = Object.fromEntries(new FormData(filters)); let n = 0;
      trips.forEach(t => {
        const ok = (!v.dest || t.dataset.dest.split(' ').includes(v.dest)) && within(len[v.days], +t.dataset.days) && (!v.type || t.dataset.type === v.type) && within(cost[v.price], +t.dataset.price);
        t.hidden = !ok; n += ok;
      });
      count.textContent = n === trips.length ? `All ${n} trips` : n === 1 ? '1 trip matches' : `${n} trips match`;
      empty.hidden = n > 0;
      const s = new URLSearchParams(Object.entries(v).filter(e => e[1])).toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
    };
    const run = () => document.startViewTransition && !calm.matches ? document.startViewTransition(apply) : apply();
    filters.addEventListener('change', run);
    filters.addEventListener('reset', () => setTimeout(run));
    $('.empty button').addEventListener('click', () => filters.reset());
    apply();
    $$('[data-trip]').forEach(a => a.addEventListener('click', () => { $('#f-trip').value = a.dataset.trip; }));
  }

  // Enquiry forms: this is a static site, so the message is handed to WhatsApp or email
  $$('form[data-enquiry]').forEach(form => {
    const pick = new URLSearchParams(location.search).get('trip'), sel = form.elements.trip;
    if (pick && sel) { if (![...sel.options].some(o => o.value === pick)) sel.add(new Option(pick, pick)); sel.value = pick; }
    const date = form.elements.date; if (date) date.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    const check = f => {
      const box = f.closest('.field'), err = box && $('.err', box); if (!err) return true;
      const name = $('label', box).firstChild.textContent.trim().toLowerCase();
      const msg = f.validity.valueMissing || (f.required && !f.value.trim()) ? (f.tagName === 'SELECT' ? 'Choose an option.' : `Enter your ${name.replace(/^your /, '')}.`) : f.validity.typeMismatch ? 'Enter an email address like name@example.com.' : f.validity.rangeUnderflow ? 'Choose a date from today onwards.' : '';
      err.textContent = msg; f.setAttribute('aria-invalid', !!msg); return !msg;
    };
    form.noValidate = true;
    form.addEventListener('focusout', e => { if (e.target.matches('[aria-invalid=true]')) check(e.target); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = [...form.elements].filter(f => f.name && !check(f)); if (bad.length) { bad[0].focus(); return; }
      const lines = [...form.elements].filter(f => f.name && f.value.trim()).map(f => `${$('label', f.closest('.field')).firstChild.textContent.trim()}: ${f.value.trim()}`);
      const text = 'Hello WeCanFlai, I would like to ask about a trip.\n\n' + lines.join('\n'), done = $('.done', form);
      if (e.submitter?.value === 'email') {
        location.href = `mailto:${form.dataset.enquiry}?subject=${encodeURIComponent('Trip enquiry')}&body=${encodeURIComponent(text)}`;
        done.textContent = 'Your email app should open with the message written. Press send there to reach us.';
      } else {
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        done.textContent = 'WhatsApp should open with your message written. Press send there to reach us.';
      }
    });
  });

  // Reviews (js/reviews.js). Good-to-know cards fill the belt until there are three real reviews.
  const box = $('.reviews');
  if (box) {
    const real = window.REVIEWS || [], ready = real.length >= 3;
    const list = ready ? real : window.GOOD_TO_KNOW || [];
    if (list.length) {
      const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
      const card = r => {
        const li = el('li'), foot = el('footer');
        if (r.ask) { li.className = 'fact'; li.append(el('h3', r.ask), el('p', r.text)); return li; }
        foot.append(el('b', r.name), ...[r.from, r.trip].filter(Boolean).map(t => el('span', t)));
        li.append(el('blockquote', r.text), foot);
        return li;
      };
      // three identical thirds: one to move through, one to swipe through, one to fill the screen; short lists repeat for wide screens
      const run = $('.run', box), sets = 3 * Math.ceil(3200 / (list.length * 320));
      for (let i = 0; i < sets; i++) {
        const ul = el('ul');
        if (i) ul.setAttribute('aria-hidden', 'true');
        ul.append(...list.map(card));
        run.append(ul);
      }
      if (ready) $('h2', box).textContent = 'What our travellers say';
      box.hidden = false;
      // pixels a second: a phone shows about one card at a time, so it needs a much slower belt
      const small = matchMedia('(max-width: 900px), (pointer: coarse)');
      const pace = () => run.style.setProperty('--t', run.scrollWidth / 3 / (small.matches ? 14 : 40) + 's');
      pace(); small.addEventListener('change', pace);
      // swiping past the last card carries on from the first
      const belt = $('.belt', box);
      belt.addEventListener('scroll', () => { const third = run.scrollWidth / 3; if (!calm.matches && belt.scrollLeft >= third) belt.scrollLeft -= third; }, { passive: true });
      const stop = $('button', box);
      stop.addEventListener('click', () => {
        const paused = box.classList.toggle('paused');
        stop.textContent = paused ? 'Play' : 'Pause';
        stop.setAttribute('aria-label', paused ? 'Play moving cards' : 'Pause moving cards');
      });
    }
  }
})();
