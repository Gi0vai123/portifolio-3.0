const tv = document.getElementById('tv');
const screen = document.querySelector('.tv-screen');
const site = document.getElementById('site');
const btnVisitante = document.getElementById('btn-visitante');
const btnTv = document.getElementById('btn-tv');

const canvas = document.getElementById('noise');
const ctx = canvas.getContext('2d');
let noiseOn = true;

function resizeNoise() {
  canvas.width = Math.max(1, Math.ceil(window.innerWidth / 3));
  canvas.height = Math.max(1, Math.ceil(window.innerHeight / 3));
}

function drawNoise() {
  if (!noiseOn) return;
  const img = ctx.createImageData(canvas.width, canvas.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = Math.random() * 255;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  requestAnimationFrame(drawNoise);
}

resizeNoise();
window.addEventListener('resize', resizeNoise);
drawNoise();

const clock = document.getElementById('tv-clock');
function tick() {
  clock.textContent = new Date().toLocaleTimeString('pt-BR');
}
tick();
setInterval(tick, 1000);

let entering = false;

function enterSite() {
  if (entering) return;
  entering = true;
  screen.classList.add('off');

  setTimeout(() => {
    tv.classList.add('gone');
    noiseOn = false;
    document.body.classList.remove('locked');
    site.removeAttribute('aria-hidden');
    site.classList.add('on');
    window.scrollTo(0, 0);
    startTyping();
  }, 750);
}

btnVisitante.addEventListener('click', enterSite);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !tv.classList.contains('gone')) enterSite();
});

btnTv.addEventListener('click', () => {
  site.classList.remove('on');
  site.setAttribute('aria-hidden', 'true');
  document.body.classList.add('locked');
  screen.classList.remove('off');
  tv.classList.remove('gone');
  noiseOn = true;
  drawNoise();
  entering = false;
});

const roles = [
  'Desenvolvedor Júnior',
  'PHP · JavaScript · Vue.js · Node.js',
  'Designer Gráfico & UX/UI',
  'Artista 3D no Blender',
  'Game dev com Godot',
  'Estudante de ADS na Unifecaf',
];
const typed = document.getElementById('typed');
let typingStarted = false;

function startTyping() {
  if (typingStarted) return;
  typingStarted = true;
  let r = 0, c = 0, deleting = false;

  function step() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);

    let delay = deleting ? 35 : 70;
    if (!deleting && c === word.length) { deleting = true; delay = 1800; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }

    c += deleting ? -1 : 1;
    setTimeout(step, delay);
  }
  step();
}

const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

const toggle = document.getElementById('nav-toggle');
const links = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  toggle.classList.toggle('open');
  links.classList.toggle('open');
});

links.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    toggle.classList.remove('open');
    links.classList.remove('open');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const filters = document.querySelectorAll('.work-filter');
const works = document.querySelectorAll('.work');

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.filter;
    filters.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    works.forEach((w) => {
      const show = cat === 'all' || w.dataset.cat.split(' ').includes(cat);
      w.classList.toggle('hidden', !show);
    });
  });
});
