const characters = [
  {
    name: "Liora, a Chama Eterna",
    rarity: 5,
    image: "images/liora.png",
    passive: "Gera 100 moedas por hora"
  },
  {
    name: "Kael, o Vento Cortante",
    rarity: 4,
    image: "images/kael.png",
    passive: "Gera 60 moedas por hora"
  },
  {
    name: "Mira, Arqueira da Aurora",
    rarity: 4,
    image: "images/mira.png",
    passive: "Gera 55 moedas por hora"
  },
  {
    name: "Duran, Espadachim Errante",
    rarity: 3,
    image: "images/gutis.png",
    passive: "Gera 30 moedas por hora"
  },
  {
    name: "Tessa, a Ilusionista",
    rarity: 3,
    image: "images/tessa.png",
    passive: "Gera 25 moedas por hora"
  },
  {
    name: "Rook, o Guardião de Pedra",
    rarity: 3,
    image: "images/rook.png",
    passive: "Gera 20 moedas por hora"
  }
];

let summonQueue = [];
let currentIndex = 0;

function getRandomCharacter() {
  return characters[Math.floor(Math.random() * characters.length)];
}

function startSummon(type) {
  summonQueue = [];
  currentIndex = 0;

  const pulls = type === 'single' ? 1 : 10;
  for (let i = 0; i < pulls; i++) {
    summonQueue.push(getRandomCharacter());
  }

  const highestRarity = Math.max(...summonQueue.map(c => c.rarity));
  let cometClass = 'comet-blue';
  if (highestRarity >= 5) cometClass = 'comet-gold';
  else if (highestRarity === 4) cometClass = 'comet-purple';

  const animationWrapper = document.getElementById('comet-animation');
  const comet = document.getElementById('comet');
  const screenDark = document.getElementById('screen-dark');
  const flashWhite = document.getElementById('flash-white');

  comet.className = ''; // limpa classes
  void comet.offsetWidth; // reflow para reiniciar animação
  comet.classList.add(cometClass);

  animationWrapper.classList.remove('hidden');
  screenDark.classList.add('active');  // escurece tela
  flashWhite.style.display = 'none';

  // Após 2s (fim da animação do cometa)
  setTimeout(() => {
    // flash branco aparece
    flashWhite.style.display = 'block';
    flashWhite.style.animation = 'none';
    // reativa animação (trigger)
    void flashWhite.offsetWidth;
    flashWhite.style.animation = 'flashShow 0.5s ease forwards';

    // Depois de 0.5s do flash, mostra resultado
    setTimeout(() => {
      animationWrapper.classList.add('hidden');
      screenDark.classList.remove('active');
      flashWhite.style.display = 'none';

      document.querySelector('.banner').style.display = 'none';
      document.querySelector('.summon-result').classList.remove('hidden');
      showCharacter();
    }, 500);
  }, 2000);
}

function showCharacter() {
  const current = summonQueue[currentIndex];
  const img = document.getElementById('character-image');
  const container = document.getElementById('character-container');

  img.src = current.image;
  img.alt = current.name;

  container.classList.remove('shine-in', 'fade-in');
  void container.offsetWidth;
  container.classList.add('shine-in', 'fade-in');
}

function nextReveal() {
  currentIndex++;
  if (currentIndex < summonQueue.length) {
    showCharacter();
  } else {
    document.querySelector('.summon-result').classList.add('hidden');
    document.querySelector('.banner').style.display = 'block';
  }
}
