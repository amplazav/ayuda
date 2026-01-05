window.onload = () => {
  document.body.classList.remove("container");
  createPetals(14);

  const isRosas = document.body.classList.contains('rosas-page');

  // On the index page we keep toasts and automated phrases; on rosas page we disable toasts
  if (!isRosas) {
    startPhrases();
    document.querySelectorAll('.flower').forEach(f => f.addEventListener('click', () => showRandomPhrase()));
  } else {
    // provide a subtle visual feedback on click instead of showing toasts or alerts
    document.querySelectorAll('.flower').forEach(f => f.addEventListener('click', () => {
      f.classList.add('flash');
      setTimeout(() => f.classList.remove('flash'), 500);
    }));
  }
};

function createPetals(n) {
  const container = document.querySelector('.petals');
  if (!container) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.setProperty('--left', Math.random() * 100 + '%');
    p.style.setProperty('--delay', Math.random() * 5 + 's');
    p.style.setProperty('--dur', (6 + Math.random() * 6) + 's');
    p.style.setProperty('--size', (6 + Math.random() * 18) + 'px');
    p.style.setProperty('--rot', Math.floor(Math.random() * 360) + 'deg');
    container.appendChild(p);
  }
}

const phrases = [
  'Que hoy encuentres un momento de calma.',
  'Una pequeña pausa puede mejorar el día.',
  'Pequeños detalles, grandes sonrisas.',
  'Que la tarde te regale tranquilidad.',
  'Un recordatorio para respirar y seguir.',
  'Que haya al menos un ratito agradable hoy.',
  'Espero que esto aporte un momento de descanso.'
];

function showToast(msg) {
  // Do not show toasts on the rosas page (no alerts either)
  if (document.body.classList.contains('rosas-page')) return;
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t.__timeout);
  t.__timeout = setTimeout(() => t.classList.remove('show'), 4500);
}

function showRandomPhrase() {
  const msg = phrases[Math.floor(Math.random() * phrases.length)];
  showToast(msg);
}

function startPhrases() {
  setTimeout(showRandomPhrase, 1200);
  setInterval(showRandomPhrase, 10000 + Math.random() * 5000);
}