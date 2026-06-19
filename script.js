/* =============================================
   script.js — Site da Livia 💖
   Animações, corações flutuantes, scroll reveal
============================================= */

// ─── 1. CORAÇÕES FLUTUANTES DE FUNDO ─────────────────────────────────────────
const heartsBg = document.getElementById('heartsBg');
const heartEmojis = ['💖','💕','💗','💓','💞','💘','🌸','✨','⭐','🎀'];

function createFloatingHeart() {
  const el = document.createElement('span');
  el.classList.add('floating-heart');
  el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

  const size   = 0.9 + Math.random() * 1.4;
  const left   = Math.random() * 100;
  const dur    = 8 + Math.random() * 10;
  const delay  = Math.random() * 4;

  el.style.cssText = `
    left: ${left}%;
    font-size: ${size}rem;
    animation-duration: ${dur}s;
    animation-delay: ${delay}s;
  `;

  heartsBg.appendChild(el);

  // Remove o elemento após a animação terminar para não acumular no DOM
  el.addEventListener('animationiteration', () => {
    // Troca o emoji a cada ciclo para variedade
    el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  });
}

// Cria 20 corações espalhados
for (let i = 0; i < 22; i++) createFloatingHeart();


// ─── 2. SCROLL REVEAL (IntersectionObserver) ──────────────────────────────────
const revealTargets = document.querySelectorAll('.photo-card, .reason-item');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0, 10);

      setTimeout(() => {
        el.classList.add('visible');
      }, delay);

      observer.unobserve(el);
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => observer.observe(el));


// ─── 3. MOTIVOS PARA AMAR A LIVIA ─────────────────────────────────────────────
const reasons = [
  { icon: '😄', title: 'Seu sorriso', text: 'Você tem o sorriso mais lindo que eu já vi na vida. Ilumina qualquer dia.' },
  { icon: '🧠', title: 'Sua inteligência', text: 'Do jeito que você pensa, enxerga o mundo e resolve as coisas — me encanta demais.' },
  { icon: '💫', title: 'Sua luz interior', text: 'Você irradia algo especial que torna tudo ao redor mais bonito e feliz.' },
  { icon: '🎶', title: 'Sua animação', text: 'A energia que você tem é contagiante. Do nada você torna qualquer momento inesquecível.' },
  { icon: '🤗', title: 'Seu carinho', text: 'A forma como você cuida das pessoas que ama mostra o tamanho do seu coração.' },
  { icon: '🌺', title: 'Sua beleza', text: 'Não importa se é de manhã ou à noite — você é simplesmente perfeita, sempre.' },
  { icon: '😂', title: 'Seu jeito de rir', text: 'Quando você gargalha de verdade, o mundo inteiro parece melhor.' },
  { icon: '💪', title: 'Sua força', text: 'Você enfrenta tudo com uma coragem que me inspira todo dia.' },
  { icon: '🌙', title: 'Sua sensibilidade', text: 'Você sente o mundo de um jeito tão profundo e bonito que me deixa sem palavras.' },
  { icon: '✨', title: 'Só você ser você', text: 'Não precisa de mais nada. Você existir já é o suficiente para o meu mundo ser completo.' },
];

const grid = document.getElementById('reasonsGrid');

reasons.forEach((r, i) => {
  const div = document.createElement('div');
  div.classList.add('reason-item');
  div.dataset.delay = i * 80;
  div.innerHTML = `
    <span class="reason-icon">${r.icon}</span>
    <h4>${r.title}</h4>
    <p>${r.text}</p>
  `;
  grid.appendChild(div);
  observer.observe(div);
});


// ─── 4. ESTRELINHAS NO FOOTER ─────────────────────────────────────────────────
const starsRow = document.getElementById('starsRow');
const starEmojis = ['⭐','🌟','✨','💫'];

for (let i = 0; i < 9; i++) {
  const span = document.createElement('span');
  span.textContent = starEmojis[i % starEmojis.length];
  span.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
  span.style.animation = `heartbeat ${1.5 + Math.random()}s ease-in-out infinite`;
  span.style.animationDelay = (Math.random() * 1.5) + 's';
  starsRow.appendChild(span);
}


// ─── 5. CORAÇÃO GRANDE NO HERO — clique para explodir ───────────────────────
const bigHeart = document.getElementById('bigHeart');

bigHeart.addEventListener('click', () => {
  // Burst de corações no clique
  const rect = bigHeart.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  for (let i = 0; i < 12; i++) {
    const burst = document.createElement('span');
    burst.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    burst.style.cssText = `
      position: fixed;
      left: ${cx}px;
      top: ${cy}px;
      font-size: ${1 + Math.random() * 1.2}rem;
      pointer-events: none;
      z-index: 9999;
      transition: none;
    `;
    document.body.appendChild(burst);

    const angle  = (Math.PI * 2 / 12) * i;
    const dist   = 80 + Math.random() * 120;
    const tx     = Math.cos(angle) * dist;
    const ty     = Math.sin(angle) * dist;

    requestAnimationFrame(() => {
      burst.style.transition = `transform 0.9s ease-out, opacity 0.9s ease-out`;
      burst.style.transform  = `translate(${tx}px, ${ty}px) scale(0.3)`;
      burst.style.opacity    = '0';
    });

    setTimeout(() => burst.remove(), 950);
  }
});
