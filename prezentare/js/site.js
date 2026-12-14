// Interacțiunile paginii: meniul, animațiile la derulare, numărătorile, cărțile care se întorc, filtrele și caruselul 3D.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finTouch = matchMedia('(hover: hover) and (pointer: fine)').matches;

// Meniul: devine opac după ce derulezi; pe telefon se deschide cu ☰.
const nav = $('.nav');
const lista = $('.nav ul');
const actualizeazaNav = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', actualizeazaNav, { passive: true });
actualizeazaNav();
$('.meniu-btn').addEventListener('click', () => {
  const d = lista.classList.toggle('deschis');
  $('.meniu-btn').setAttribute('aria-expanded', d);
});
$$('.nav ul a').forEach((a) => a.addEventListener('click', () => lista.classList.remove('deschis')));

// Linkul secțiunii curente se aprinde în meniu.
const legaturi = new Map($$('.nav ul a').map((a) => [a.getAttribute('href').slice(1), a]));
const obsSectiuni = new IntersectionObserver((intrari) => {
  for (const e of intrari) {
    if (e.isIntersecting && legaturi.has(e.target.id)) {
      legaturi.forEach((a) => a.classList.remove('activ'));
      legaturi.get(e.target.id).classList.add('activ');
    }
  }
}, { rootMargin: '-45% 0px -50% 0px' });
$$('section[id]').forEach((s) => obsSectiuni.observe(s));

// Elementele apar pe rând, cu o mică rotație 3D, când intră în ecran.
const obsApare = new IntersectionObserver((intrari) => {
  for (const e of intrari) {
    if (e.isIntersecting) {
      e.target.classList.add('vazut');
      obsApare.unobserve(e.target);
    }
  }
}, { threshold: 0.12 });
$$('.apare').forEach((el) => obsApare.observe(el));

// Numărătorile (18 jocuri, 427 de lecții...) cresc de la 0.
const numara = (el) => {
  const tinta = parseFloat(el.dataset.numar);
  const zecimale = (el.dataset.numar.split('.')[1] || '').length;
  const prefix = el.dataset.prefix || '';
  const sufix = el.dataset.sufix || '';
  const format = (v) => prefix + v.toLocaleString('ro-RO', { minimumFractionDigits: zecimale, maximumFractionDigits: zecimale }) + sufix;
  if (reduce) { el.textContent = format(tinta); return; }
  const t0 = performance.now();
  const durata = 1600;
  const pas = (t) => {
    const p = Math.min(1, (t - t0) / durata);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = format(tinta * e);
    if (p < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
};
const obsNumere = new IntersectionObserver((intrari) => {
  for (const e of intrari) {
    if (e.isIntersecting) {
      numara(e.target);
      obsNumere.unobserve(e.target);
    }
  }
}, { threshold: 0.5 });
$$('[data-numar]').forEach((el) => obsNumere.observe(el));

// Înclinare 3D după mouse (doar pe calculator).
if (finTouch && !reduce) {
  $$('.inclina').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

// Cărțile jocurilor se întorc la click / Enter / Spațiu.
$$('.carte').forEach((c) => {
  const intoarce = () => {
    c.classList.toggle('intoarsa');
    c.setAttribute('aria-pressed', c.classList.contains('intoarsa'));
  };
  c.addEventListener('click', intoarce);
  c.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); intoarce(); }
  });
});

// Filtrele jocurilor.
$$('.filtre button').forEach((b) => b.addEventListener('click', () => {
  $$('.filtre button').forEach((x) => x.setAttribute('aria-pressed', x === b));
  const f = b.dataset.filtru;
  $$('.carte').forEach((c) => {
    const ok = f === 'toate' || c.dataset.tip.split(' ').includes(f);
    c.classList.toggle('ascunsa', !ok);
  });
}));

// Ora de curs: cronometrul merge de la minutul 0 la 45 pe măsură ce derulezi secțiunea.
const ora = $('#ora');
const cursor = $('.cursor-ora');
const bara = $('.bara');
const misca = () => {
  const r = ora.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height * 0.7)));
  cursor.style.left = `calc(${bara.offsetLeft}px + ${p} * ${bara.offsetWidth - 4}px)`;
  const min = Math.round(p * 45);
  cursor.dataset.min = min;
  $('#minut').textContent = min;
};
addEventListener('scroll', misca, { passive: true });
addEventListener('resize', misca);
misca();

// Caruselul 3D de telefoane: fiecare telefon pe un cerc.
const telefoane = $$('.inel .telefon');
const asaza = () => {
  const lat = $('.inel').offsetWidth;
  const raza = Math.round((lat / 2) / Math.tan(Math.PI / telefoane.length)) + 70;
  telefoane.forEach((t, i) => {
    t.style.transform = `rotateY(${(360 / telefoane.length) * i}deg) translateZ(${raza}px)`;
  });
};
asaza();
addEventListener('resize', asaza);

// Anul în subsol.
$('#an').textContent = new Date().getFullYear();
