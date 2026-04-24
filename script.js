// ============================
// CALM AMBIENT MUSIC (Web Audio API)
// ============================
let audioCtx;
let calmMusicNodes = [];

function initCalmMusic() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}

function playCalmMusic() {
  initCalmMusic();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const now = audioCtx.currentTime;

  // A-major chord cluster for peaceful ambience
  const freqs = [220.00, 275.00, 329.63, 440.00, 554.37]; // A3, C#4, E4, A4, C#5
  freqs.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.value = freq;

    // Gentle attack and long sustain
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.03, now + 2 + i * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 20);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    calmMusicNodes.push({ osc, gain });
  });
}

function stopCalmMusic() {
  const now = audioCtx ? audioCtx.currentTime : 0;
  calmMusicNodes.forEach(node => {
    try {
      node.gain.gain.cancelScheduledValues(now);
      node.gain.gain.linearRampToValueAtTime(0, now + 2);
      node.osc.stop(now + 2.5);
    } catch (e) {}
  });
  calmMusicNodes = [];
}

// ============================
// FLIP CARDS LOGIC
// ============================
const flipCards = document.querySelectorAll('.flip-card');
flipCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});

// Simple music on click
const celebrateBtn = document.getElementById('celebrate-btn');
const container = document.querySelector('.container');
const unicorn = document.querySelector('.unicorn');

let audio = new Audio("music_for_video-gabriel39s-message-christmas-piano-background-music-12205.mp3"); // soft sound; you can change

celebrateBtn.addEventListener('click', () => {
  // Cinematic background
  document.body.classList.add('cinematic-bg');
  document.body.style.background = ''; // clear inline style so class takes over

  // Show flip cards
  const flipCardsContainer = document.querySelector('.flip-cards-container');
  if (flipCardsContainer) {
    flipCardsContainer.classList.remove('hidden');
  }

  // Play calm ambient music
  playCalmMusic();

  // Existing effects
  createConfetti();
  audio.play();
  
  // Intensify animations
  container.classList.add('celebrate');
  
  // Create sparkles around unicorn
  for (let i = 0; i < 8; i++) {
    setTimeout(() => createSparkle(), i * 100);
  }

  // Create cinematic stars
  createStars();
  
  // Remove celebrate class after 3 seconds (keep cinematic bg and cards)
  setTimeout(() => {
    container.classList.remove('celebrate');
  }, 3000);
});

// light confetti (pure CSS + JS)
function createConfetti() {
  const colors = ['#ff477e', '#ff7a45', '#f5d76e', '#7bed9f', '#74b9ff'];
  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement('div');
    const size = Math.random() * 10 + 5;
    confetti.style.cssText = `
      position: fixed;
      top: 0;
      left: ${Math.random() * 100}vw;
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 50%;
      pointer-events: none;
      animation: fall ${Math.random() * 3 + 2}s ease-in forwards;
      opacity: 0.8;
      z-index: 100;
    `;
    document.body.appendChild(confetti);

    // remove after animation
    setTimeout(() => confetti.remove(), 5000);
  }
}

// Create sparkles around unicorn
function createSparkle() {
  if (!unicorn) return;
  const rect = unicorn.getBoundingClientRect();
  const sparkle = document.createElement('div');
  sparkle.classList.add('sparkle');
  
  const offsetX = (Math.random() - 0.5) * 60;
  const offsetY = (Math.random() - 0.5) * 60;
  
  sparkle.style.left = (rect.left + rect.width / 2 + offsetX) + 'px';
  sparkle.style.top = (rect.top + rect.height / 2 + offsetY) + 'px';
  sparkle.style.background = ['#ffd700', '#ff69b4', '#00bfff', '#7bed9f'][Math.floor(Math.random() * 4)];
  
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
}

// Create cinematic stars
function createStars() {
  for (let i = 0; i < 40; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (Math.random() * 4 + 2) + 's';
    document.body.appendChild(star);
  }
}

// Add animation keyframes to <style> (optional, can be in CSS)
const style = document.createElement('style');
style.textContent = `
@keyframes fall {
  0% {
    transform: translateY(-10px) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh) rotate(360deg);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);
