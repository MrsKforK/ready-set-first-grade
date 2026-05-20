
const bingoWins = [
  [0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24],
  [0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24],
  [0,6,12,18,24],[4,8,12,16,20]
];

let currentLang = localStorage.getItem('summerGuideLang') || 'en';

const easyIdeas = {
  en: [
    "Sidewalk chalk spelling: write 3 letters, 3 names, or 3 simple words outside.",
    "Snack math: count 10 snacks, eat 2, and ask how many are left.",
    "Podcast + coloring: play one kid podcast while your child colors or builds.",
    "Shape hunt: find circles, rectangles, and triangles around the house or car.",
    "One-sentence journal: draw a picture and write one sentence about it.",
    "Movement math: do 10 jumps, 5 toe touches, and count backward from 10.",
    "Story starter: say, “Once upon a time at the park…” and take turns adding details.",
    "Road sign letters: find 5 letters on signs while riding in the car.",
    "Kitchen helper: measure, pour, stir, count, and compare while cooking.",
    "Quiet build: build something with blocks, then explain what it is and how it works."
  ],
  es: [
    "Deletreo con tiza: escribe 3 letras, 3 nombres o 3 palabras sencillas afuera.",
    "Matemáticas con merienda: cuenta 10 meriendas, come 2 y pregunta cuántas quedan.",
    "Pódcast + colorear: pon un pódcast infantil mientras colorea o construye.",
    "Búsqueda de figuras: encuentra círculos, rectángulos y triángulos en casa o en el carro.",
    "Diario de una oración: dibuja una imagen y escribe una oración sobre ella.",
    "Matemáticas con movimiento: haz 10 saltos, toca los pies 5 veces y cuenta hacia atrás desde 10.",
    "Comienzo de cuento: di “Había una vez en el parque…” y tomen turnos agregando detalles.",
    "Letras en letreros: encuentra 5 letras en letreros mientras van en el carro.",
    "Ayudante de cocina: medir, verter, mezclar, contar y comparar mientras cocinan.",
    "Construcción tranquila: construye algo con bloques y explica qué es y cómo funciona."
  ]
};

function setLanguage(lang){
  currentLang = lang;
  localStorage.setItem('summerGuideLang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text !== null) el.textContent = text;
  });

  const toggle = document.getElementById('languageToggle');
  if (toggle) toggle.textContent = lang === 'en' ? 'Español' : 'English';

  updateBingoMessage();
  updateChecklistProgress();
  updateWeeklySummary();
}

function getBingoState(){
  return [...document.querySelectorAll('.bingo-cell')].map(btn => btn.classList.contains('active'));
}

function setBingoIndex(index, active){
  const btn = document.querySelector(`.bingo-cell[data-bingo="${index}"]`);
  const cb = document.querySelector(`input[data-bingo-list="${index}"]`);

  if(btn){
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  }
  if(cb) cb.checked = active;
}

function saveBingo(){
  localStorage.setItem('summerBingoV2', JSON.stringify(getBingoState()));
  updateBingoMessage();
}

function loadBingo(){
  const saved = JSON.parse(localStorage.getItem('summerBingoV2') || '[]');
  for(let i=0;i<25;i++) setBingoIndex(i, !!saved[i]);
  updateBingoMessage();
}

function updateBingoMessage(){
  const active = getBingoState();
  const hasWin = bingoWins.some(line => line.every(i => active[i]));
  const count = active.filter(Boolean).length;
  const msg = document.getElementById('bingoMessage');
  if(!msg) return;

  if(currentLang === 'es'){
    msg.textContent = hasWin
      ? `¡BINGO! Completaste ${count} actividades. ¡Cinco en línea es una victoria!`
      : `${count} actividades marcadas. Sigue adelante — los momentos pequeños cuentan.`;
  } else {
    msg.textContent = hasWin
      ? `BINGO! You completed ${count} activities. Five in a row is a win!`
      : `${count} activities checked. Keep going — tiny moments count.`;
  }
}

function updateChecklistProgress(){
  const boxes = [...document.querySelectorAll('[data-save]')];
  const total = boxes.length;
  const done = boxes.filter(cb => cb.checked).length;
  const el = document.getElementById('checklistProgress');
  if(!el) return;

  el.textContent = currentLang === 'es'
    ? `Progreso: ${done} de ${total} habilidades marcadas.`
    : `Progress: ${done} of ${total} skills checked.`;
}

function updateWeeklySummary(){
  const groups = ['weekly-read','weekly-move','weekly-build'];
  const chosen = groups
    .map(name => document.querySelector(`input[name="${name}"]:checked`))
    .filter(Boolean);

  const el = document.getElementById('weeklySummary');
  if(!el) return;

  if(currentLang === 'es'){
    el.textContent = chosen.length === 3
      ? '¡Listo! Ya tienes tus 3 actividades de la semana.'
      : `Has elegido ${chosen.length} de 3 actividades para esta semana.`;
  } else {
    el.textContent = chosen.length === 3
      ? 'You’re set! You picked your 3 activities for the week.'
      : `You picked ${chosen.length} of 3 activities for this week.`;
  }
}

function generateEasyIdea(){
  const randomIdeaBox = document.getElementById('randomIdeaBox');
  if(!randomIdeaBox) return;

  const list = easyIdeas[currentLang] || easyIdeas.en;
  const idea = list[Math.floor(Math.random() * list.length)];
  randomIdeaBox.textContent = idea;
}

function scrollToSection(selector, shouldFocus = true){
  const target = document.querySelector(selector);
  if(!target) return;

  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  target.classList.add('section-highlight');
  window.setTimeout(() => target.classList.remove('section-highlight'), 1800);

  if(shouldFocus){
    target.setAttribute('tabindex', '-1');
    window.setTimeout(() => target.focus({ preventScroll: true }), 450);
  }
}

function initLanguage(){
  const toggle = document.getElementById('languageToggle');
  if(toggle){
    toggle.addEventListener('click', () => {
      setLanguage(currentLang === 'en' ? 'es' : 'en');
    });
  }
}

function initBingo(){
  document.querySelectorAll('.bingo-cell').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.bingo);
      const next = !btn.classList.contains('active');
      setBingoIndex(i, next);
      saveBingo();
    });
  });

  document.querySelectorAll('input[data-bingo-list]').forEach(cb => {
    cb.addEventListener('change', () => {
      const i = Number(cb.dataset.bingoList);
      setBingoIndex(i, cb.checked);
      saveBingo();
    });
  });

  const resetBingo = document.getElementById('resetBingo');
  if(resetBingo){
    resetBingo.addEventListener('click', () => {
      for(let i=0;i<25;i++) setBingoIndex(i, false);
      saveBingo();
    });
  }

  loadBingo();
}

function initChecklist(){
  document.querySelectorAll('[data-save]').forEach(cb => {
    const key = cb.getAttribute('data-save');
    cb.checked = localStorage.getItem(key) === 'true';

    cb.addEventListener('change', () => {
      localStorage.setItem(key, cb.checked ? 'true' : 'false');
      updateChecklistProgress();
    });
  });

  const resetChecklist = document.getElementById('resetChecklist');
  if(resetChecklist){
    resetChecklist.addEventListener('click', () => {
      document.querySelectorAll('[data-save]').forEach(cb => {
        cb.checked = false;
        localStorage.setItem(cb.getAttribute('data-save'), 'false');
      });
      updateChecklistProgress();
    });
  }

  updateChecklistProgress();
}

function initWeeklyPlanner(){
  document.querySelectorAll('input[type="radio"][name^="weekly-"]').forEach(radio => {
    const saved = localStorage.getItem(`weekly-${radio.name}`);
    if(saved === radio.value) radio.checked = true;

    radio.addEventListener('change', () => {
      localStorage.setItem(`weekly-${radio.name}`, radio.value);
      updateWeeklySummary();
    });
  });

  const clearWeeklyBtn = document.getElementById('clearWeekly');
  if(clearWeeklyBtn){
    clearWeeklyBtn.addEventListener('click', () => {
      document.querySelectorAll('input[type="radio"][name^="weekly-"]').forEach(radio => {
        radio.checked = false;
        localStorage.removeItem(`weekly-${radio.name}`);
      });
      updateWeeklySummary();
    });
  }

  updateWeeklySummary();
}

function initEasyIdea(){
  const randomIdeaBtn = document.getElementById('randomIdeaBtn');
  if(randomIdeaBtn){
    randomIdeaBtn.addEventListener('click', generateEasyIdea);
  }
}

function initJumpButtons(){
  const jumpWeekly = document.getElementById('jumpWeekly');
  if(jumpWeekly){
    jumpWeekly.addEventListener('click', () => scrollToSection('#weekly3'));
  }

  const jumpIdea = document.getElementById('jumpIdea');
  if(jumpIdea){
    jumpIdea.addEventListener('click', () => {
      scrollToSection('#easyIdea');
      window.setTimeout(generateEasyIdea, 500);
    });
  }
}

function initPrintButtons(){
  const printBingo = document.getElementById('printBingo');
  if(printBingo) printBingo.addEventListener('click', () => window.print());

  const printChecklist = document.getElementById('printChecklist');
  if(printChecklist) printChecklist.addEventListener('click', () => window.print());
}

function initApp(){
  initLanguage();
  initBingo();
  initChecklist();
  initWeeklyPlanner();
  initEasyIdea();
  initJumpButtons();
  initPrintButtons();
  setLanguage(currentLang);
}

document.addEventListener('DOMContentLoaded', initApp);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  });
}
