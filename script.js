
const COLORS = [
  '#8B1A1A', '#C0392B', '#E74C3C', '#FF6B6B', '#E67E22',
  '#F39C12', '#F1C40F', '#2ECC71', '#27AE60', '#1ABC9C',
  '#4ECDC4', '#3498DB', '#2980B9', '#9B59B6',
  '#8E44AD', '#E91E63', '#FF5722', '#795548', '#607D8B',
  '#AAAAAA', '#FFFFFF', '#FF8A80', '#69F0AE', '#40C4FF'
];


let currentColor = '#8B1A1A';
let count = 0;

const counterEl  = document.getElementById('counterNum');
const swatchEl   = document.getElementById('mainSwatch');
const popupEl    = document.getElementById('pickerPopup');
const minusBtn   = document.getElementById('minusBtn');
const plusBtn    = document.getElementById('plusBtn');
const sendBtn    = document.getElementById('sendBtn');
const textInput  = document.getElementById('textInput');


function renderColors() {
  popupEl.innerHTML = '';
  COLORS.forEach(function(c) {
    var el = document.createElement('div');
    el.className = 'color-option' + (c === currentColor ? ' selected' : '');
    el.style.background = c;
    if (c === '#FFFFFF') el.style.border = '2px solid #666';
    el.addEventListener('click', function() { selectColor(c); });
    popupEl.appendChild(el);
  });
}

function selectColor(c) {
  currentColor = c;
  swatchEl.style.background = c;
  counterEl.style.color = c;
  popupEl.classList.remove('open');
  renderColors();
}

swatchEl.addEventListener('click', function(e) {
  e.stopPropagation();
  popupEl.classList.toggle('open');
});

document.addEventListener('click', function(e) {
  if (!e.target.closest('.swatch-wrap')) {
    popupEl.classList.remove('open');
  }
});


function updateCounter() {
  counterEl.textContent = count;
}

minusBtn.addEventListener('click', function() {
  count--;
  updateCounter();
});

plusBtn.addEventListener('click', function() {
  count++;
  updateCounter();
});


sendBtn.addEventListener('click', function() {
  var val = textInput.value.trim();
  if (val !== '') {
    count = parseInt(val, 10);
    updateCounter();
  }
});


selectColor(currentColor);
updateCounter();