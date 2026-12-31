const $ = (selector) => document.querySelector(selector);

const opening = $('#opening');
const siteContent = $('#siteContent');
const music = $('#backgroundMusic');
const musicToggle = $('#musicToggle');
const musicLabel = $('#musicLabel');
const toast = $('#toast');

let toastTimer;

// ======================================
// TOAST NOTIFICATION
// ======================================

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ======================================
// OPEN BIRTHDAY GIFT
// ======================================

$('#openGift').addEventListener('click', async () => {
  opening.classList.add('hidden');
  siteContent.classList.remove('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  try {
    await music.play();
    musicLabel.textContent = 'Pause music';
    musicToggle.classList.add('playing');
  } catch {
    showToast('Tekan Play music untuk memulai musik ♫');
  }
});

// ======================================
// BACKGROUND MUSIC
// ======================================

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = 'Pause music';
      musicToggle.classList.add('playing');
    } catch {
      showToast('Tambahkan file musik assets/music.mp3 terlebih dahulu.');
    }
  } else {
    music.pause();
    musicLabel.textContent = 'Play music';
    musicToggle.classList.remove('playing');
  }
});

// ======================================
// BIRTHDAY CANDLE + CUT CAKE
// ======================================

const flame = $('#flame');
const cakeMessage = $('#cakeMessage');
const cutCakeButton = $('#cutCake');
const cutCakeMessage = $('#cutCakeMessage');
const cake = $('#cake');

let candleBlown = false;
let cakeCut = false;

function blowCandle() {
  if (candleBlown) {
    cakeMessage.textContent = 'Your wish is already on its way. ♡';
    return;
  }

  candleBlown = true;
  flame.classList.add('out');
  cakeMessage.textContent = 'Wish sent to the universe. Happy Birthday! ✨';
  cutCakeButton.classList.remove('hidden');
  cutCakeMessage.textContent = 'Now you can cut your birthday cake! 🎂';
  launchConfetti(90);
  showToast('Yayy! Happy birthday Lovee! 🎂');
}

function cutCake() {
  if (!candleBlown) {
    showToast('Blow the candle first! 🎂');
    return;
  }

  if (cakeCut) return;

  cakeCut = true;
  cake.classList.add('cake-cut');
  cutCakeMessage.textContent = 'A little slice of happiness, just for you. ♡';
  cutCakeButton.textContent = 'Cake Cut! ♡';
  cutCakeButton.disabled = true;
  launchConfetti(60);
}

$('#blowCandle').addEventListener('click', blowCandle);
cake.addEventListener('click', blowCandle);
cake.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    blowCandle();
  }
});
cutCakeButton.addEventListener('click', cutCake);

// ======================================
// CONFETTI
// ======================================

function launchConfetti(amount = 50) {
  const shapes = ['✦', '•', '♡'];
  const colors = ['#d8bd83', '#b9a5d6', '#f0d7df', '#fff0bd'];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.fontSize = `${10 + Math.random() * 14}px`;
    piece.style.animationDuration = `${2 + Math.random() * 2.5}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

// ======================================
// SECRET GAME UNLOCK - 10 CLICKS
// Clicks 1-9 cause no visible reaction.
// ======================================

const unlockButton = $('#unlock-btn');
const gameSection = $('#gameSection');
let unlockClicks = 0;
const requiredClicks = 10;

unlockButton.addEventListener('click', () => {
  unlockClicks++;
  if (unlockClicks === requiredClicks) {
    gameSection.classList.remove('hidden');
  }
});

// ======================================
// MINI GAME - CATCH LOVE
// ======================================

const gameBoard = $('#gameBoard');
const gameIntro = $('#gameIntro');
const gameTime = $('#gameTime');
const gameScore = $('#gameScore');
const gameResult = $('#gameResult');

let gameRunning = false;
let score = 0;
let timeLeft = 15;
let gameInterval;
let heartInterval;

const loveImage = 'assets/malove.png';

function startGame() {
  if (gameRunning) return;

  gameRunning = true;
  score = 0;
  timeLeft = 15;
  gameScore.textContent = score;
  gameTime.textContent = timeLeft;
  gameResult.textContent = '';
  gameIntro.classList.add('hidden');

  gameBoard.querySelectorAll('.falling-heart').forEach(el => el.remove());

  heartInterval = setInterval(spawnHeart, 650);
  gameInterval = setInterval(() => {
    timeLeft--;
    gameTime.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);

  spawnHeart();
}

function spawnHeart() {
  if (!gameRunning) return;

  const heart = document.createElement('button');
  heart.type = 'button';
  heart.className = 'falling-heart';

  const img = document.createElement('img');
  img.src = loveImage;
  img.alt = 'Love';
  img.className = 'love-image';
  img.onerror = () => {
    img.remove();
    heart.textContent = '♡';
    heart.style.color = '#f0d7df';
    heart.style.fontSize = '2.5rem';
  };
  heart.appendChild(img);

  heart.style.left = `${5 + Math.random() * 85}%`;
  heart.style.top = `${-10 - Math.random() * 20}px`;
  heart.style.animationDuration = `${2.2 + Math.random() * 1.2}s`;
  heart.setAttribute('aria-label', 'Tangkap love');

  heart.addEventListener('click', () => {
    if (!gameRunning) return;
    score++;
    gameScore.textContent = score;
    heart.innerHTML = '✦';
    heart.style.color = '#d8bd83';
    heart.style.fontSize = '2rem';
    heart.style.animation = 'pop .2s ease forwards';
    setTimeout(() => heart.remove(), 200);
  });

  heart.addEventListener('animationend', () => heart.remove());
  gameBoard.appendChild(heart);
}

function endGame() {
  gameRunning = false;
  clearInterval(gameInterval);
  clearInterval(heartInterval);
  gameBoard.querySelectorAll('.falling-heart').forEach(el => el.remove());

  gameIntro.classList.remove('hidden');
  gameIntro.querySelector('span').textContent = '♡';
  gameIntro.querySelector('p').textContent =
    `You collected ${score} hearts! Every single one is for you.`;

  $('#startGame').textContent = 'Play again';
  gameResult.textContent = score >= 10
    ? 'A heart collector extraordinaire! ✨'
    : 'A little love goes a long way. ♡';
}

$('#startGame').addEventListener('click', startGame);

// ======================================
// CHAT BUBBLE INTERACTIVE
// ======================================

const replies = {
  "I'm feeling happy!":
    'That makes me happy too! You deserve a day full of warmth, laughter, and lovely surprises. ♡',
  'Tell me something sweet.':
    'The world became a little more beautiful the day you became part of it. Never forget how special you are. ✨',
  "What's my birthday wish?":
    'My wish for you: may you always find reasons to smile, courage to chase your dreams, and people who cherish your heart. 🎂'
};

$('#chatOptions').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-message]');
  if (!button) return;

  const message = button.dataset.message;
  addBubble(message, 'sent');

  setTimeout(() => {
    addBubble(replies[message] || 'You are loved more than you know. ♡', 'received');
  }, 550);
});

function addBubble(message, type) {
  const bubble = document.createElement('div');
  bubble.className = `bubble ${type}`;
  bubble.textContent = message;
  $('#chatMessages').appendChild(bubble);
  $('#chatMessages').scrollTop = $('#chatMessages').scrollHeight;
}

// ======================================
// SUBTLE CARD TILT
// ======================================

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      card.style.transform =
        `perspective(700px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}


 // ======================================
 // MEMORY BLUR FADE SLIDESHOW
 // ======================================

const memoryImages = [
  'assets/photo1.jpg',
  'assets/photo2.jpg',
  'assets/photo3.jpg',
  'assets/photo4.jpg'
];

const memoryCards = document.querySelectorAll('.memory-card');

memoryCards.forEach((card, cardIndex) => {
  const img = card.querySelector('img');

  // Menentukan foto awal berdasarkan gambar yang sedang tampil
  let currentIndex = memoryImages.indexOf(img.getAttribute('src'));

  if (currentIndex === -1) {
    currentIndex = cardIndex % memoryImages.length;
  }

  // Fungsi pergantian foto dengan efek blur
  function changeMemoryImage() {
    if (document.hidden) return;

    // Tahap 1: Foto mulai blur
    img.classList.add('memory-blur');

    // Tahap 2: Ganti foto ketika blur
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % memoryImages.length;

      img.src = memoryImages[currentIndex];

      // Tahap 3: Foto kembali tajam
      setTimeout(() => {
        img.classList.remove('memory-blur');
      }, 100);

    }, 700);
  }

  // Setiap card memiliki jeda awal berbeda
  setTimeout(() => {
    setInterval(changeMemoryImage, 4500);
  }, cardIndex * 1000);
});
