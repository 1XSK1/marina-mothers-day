const seal = document.querySelector('.seal');
const letterText = document.querySelector('#letter-text');
const sealLabel = document.querySelector('.seal-label');
const celebrateButton = document.querySelector('.celebrate');
const petalLayer = document.querySelector('.petal-layer');

seal.addEventListener('click', () => {
  const isOpen = seal.getAttribute('aria-expanded') === 'true';
  seal.setAttribute('aria-expanded', String(!isOpen));
  letterText.hidden = isOpen;
  sealLabel.textContent = isOpen ? 'Открыть письмо' : 'Свернуть письмо';
  if (!isOpen) {
    setTimeout(() => letterText.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 120);
  }
});

function releasePetals(amount = 34) {
  for (let i = 0; i < amount; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--duration', `${3.2 + Math.random() * 3}s`);
    petal.style.setProperty('--drift', `${-120 + Math.random() * 240}px`);
    petal.style.animationDelay = `${Math.random() * .8}s`;
    petal.style.background = ['#e792b5', '#f5dbe5', '#d7a55a', '#a52e61'][Math.floor(Math.random() * 4)];
    petalLayer.appendChild(petal);
    petal.addEventListener('animationend', () => petal.remove());
  }
}

celebrateButton.addEventListener('click', () => {
  releasePetals();
  celebrateButton.textContent = 'Пусть сбудется';
  celebrateButton.disabled = true;
  setTimeout(() => {
    celebrateButton.textContent = 'Нажать ещё раз';
    celebrateButton.disabled = false;
  }, 4200);
});
