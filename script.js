const TOTAL = 22; // 1 portada + 1 plantilla + 10 problemas + 10 soluciones
let cur = 1;

function goSlide(dir) {
  const next = cur + dir;
  if (next < 1 || next > TOTAL) return;
  document.getElementById('s' + cur).classList.remove('active');
  cur = next;
  document.getElementById('s' + cur).classList.add('active');
  updateNav();
}

function updateNav() {
  document.getElementById('prevBtn').disabled = cur === 1;
  document.getElementById('nextBtn').disabled = cur === TOTAL;
  document.getElementById('counter').textContent = cur + ' / ' + TOTAL;
  const dots = document.querySelectorAll('.dot');
  dots.forEach((d, i) => {
    d.classList.toggle('active', i + 1 === cur);
    d.classList.toggle('done', i + 1 < cur);
  });
}

function goTo(i) {
  cur = i - 1;
  goSlide(1);
}

// Crear puntos de progreso
const dotsContainer = document.getElementById('dots');
for (let i = 1; i <= TOTAL; i++) {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 1 ? ' active' : '');
  d.title = 'Diapositiva ' + i;
  d.onclick = () => goTo(i);
  dotsContainer.appendChild(d);
}

// Navegación con teclado
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goSlide(1);
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goSlide(-1);
});