// =============================================
// FADILLA GAME - MAIN JAVASCRIPT
// =============================================

// --- LOADING SCREEN ---
window.addEventListener('load', () => {
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    if (ls) ls.classList.add('hidden');
  }, 1500);
});

// --- FLOATING HEARTS ---
function createFloatingHearts(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const hearts = ['❤️', '💕', '💖', '💜', '🌹', '✨', '🥰', '💗', '💝', '🌸'];
  for (let i = 0; i < count; i++) {
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    h.style.left = Math.random() * 100 + '%';
    h.style.fontSize = (14 + Math.random() * 28) + 'px';
    h.style.animationDuration = (6 + Math.random() * 10) + 's';
    h.style.animationDelay = Math.random() * 10 + 's';
    container.appendChild(h);
  }
}
createFloatingHearts('main-hearts', 35);

// --- CURSOR SPARKLE ---
document.addEventListener('mousemove', (e) => {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle-cursor';
  sparkle.style.left = e.clientX + 'px';
  sparkle.style.top = e.clientY + 'px';
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 600);
});

// --- NAVIGATION ---
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');

  document.querySelectorAll('.nav-links a[data-page]').forEach(a => a.classList.remove('active'));
  const link = document.querySelector(`.nav-links a[data-page="${pageId}"]`);
  if (link) link.classList.add('active');

  const nav = document.getElementById('navLinks');
  if (nav) nav.classList.remove('open');
  const ham = document.getElementById('hamburger');
  if (ham) ham.classList.remove('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileNav() {
  const nav = document.getElementById('navLinks');
  const ham = document.getElementById('hamburger');
  if (nav) nav.classList.toggle('open');
  if (ham) ham.classList.toggle('active');
}

function logout() {
  if (confirm('Yakin mau keluar dari Fadilla Game? 🥺💕')) {
    localStorage.removeItem('fadilla_logged_in');
    window.location.href = 'login.html';
  }
}

// --- PROFILE CANVAS ---
function drawProfileCanvas() {
  const canvas = document.getElementById('profileCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 140, 140);
  const grad = ctx.createLinearGradient(0, 0, 140, 140);
  grad.addColorStop(0, '#ff69b4');
  grad.addColorStop(1, '#5a2d82');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(70, 70, 68, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 55px Poppins, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('F', 70, 70);
  ctx.strokeStyle = '#ff69b4';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(70, 70, 66, 0, Math.PI * 2);
  ctx.stroke();
}
drawProfileCanvas();

// --- COUNTDOWN ---
function updateCountdown() {
  const target = new Date('2027-01-01T00:00:00');
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) {
    ['cd-days', 'cd-hours', 'cd-mins', 'cd-secs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '0';
    });
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);
  const el = (id) => document.getElementById(id);
  if (el('cd-days')) el('cd-days').textContent = days;
  if (el('cd-hours')) el('cd-hours').textContent = hours;
  if (el('cd-mins')) el('cd-mins').textContent = mins;
  if (el('cd-secs')) el('cd-secs').textContent = secs;
}
updateCountdown();
setInterval(updateCountdown, 1000);

// --- QUOTES ---
const quotes = [
  '"Kamu adalah alasan senyumku setiap hari ❤️"',
  '"Aku bersyukur bisa mengenalmu 💕"',
  '"Love you more every day 💜"',
  '"Dunia ini lebih cerah bersamamu ✨"',
  '"Kamu adalah segalanya untukku 💖"',
];
let quoteIndex = 0;
function rotateQuote() {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  const el = document.getElementById('quoteText');
  if (el) {
    el.style.opacity = '0';
    setTimeout(() => {
      el.textContent = quotes[quoteIndex];
      el.style.opacity = '1';
    }, 500);
  }
}
setInterval(rotateQuote, 5000);

// --- BACK TO TOP ---
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (backBtn) {
    if (window.scrollY > 400) backBtn.classList.add('visible');
    else backBtn.classList.remove('visible');
  }
});

// --- CONFETTI ---
function launchConfetti(count = 60) {
  const container = document.getElementById('confettiContainer');
  if (!container) return;
  const colors = ['#ff69b4', '#ffb6d9', '#ff6b9d', '#e91e8c', '#ff1493', '#ffa07a', '#da70d6', '#fff'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.width = (6 + Math.random() * 8) + 'px';
    piece.style.height = (6 + Math.random() * 8) + 'px';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    piece.style.animationDuration = (1.5 + Math.random() * 2) + 's';
    piece.style.animationDelay = Math.random() * 0.8 + 's';
    container.appendChild(piece);
  }
  setTimeout(() => { container.innerHTML = ''; }, 4000);
}

// --- GAME NAVIGATION ---
function openGame(gameId) {
  document.querySelectorAll('.game-panel').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.games-grid').forEach(g => g.style.display = 'none');
  const panel = document.getElementById('panel-' + gameId);
  if (panel) panel.style.display = 'block';
  const grid = document.querySelector('.games-grid');
  if (grid) grid.style.display = 'none';
  initGameById(gameId);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeGame() {
  document.querySelectorAll('.game-panel').forEach(p => p.style.display = 'none');
  const grid = document.querySelector('.games-grid');
  if (grid) grid.style.display = 'grid';
  stopCatch();
}

function initGameById(id) {
  if (id === 'guess') initGuess();
  if (id === 'memory') initMemory();
  if (id === 'catch') resetCatch();
  if (id === 'tictactoe') resetTTT();
  if (id === 'lovecalc') {}
}

// =============================================
// GAME: TEBAK ANGKA
// =============================================
let guessNumber = 0, guessAttempts = 0, guessPlaying = false;
function initGuess() {
  guessNumber = Math.floor(Math.random() * 100) + 1;
  guessAttempts = 0;
  guessPlaying = true;
  document.getElementById('guessHint').textContent = '';
  document.getElementById('guessAttempts').textContent = '';
  document.getElementById('guessInput').value = '';
  loadHighScore();
}
function checkGuess() {
  const input = document.getElementById('guessInput');
  const hint = document.getElementById('guessHint');
  const attempts = document.getElementById('guessAttempts');
  if (!guessPlaying) return;
  const val = parseInt(input.value);
  if (isNaN(val) || val < 1 || val > 100) {
    hint.textContent = 'Masukkan angka 1-100 ya!';
    return;
  }
  guessAttempts++;
  if (val === guessNumber) {
    hint.textContent = `🎉 Benar! Angkanya ${guessNumber}. Percobaan: ${guessAttempts}`;
    guessPlaying = false;
    saveHighScore();
    launchConfetti(40);
  } else if (val < guessNumber) {
    hint.textContent = '📈 Terlalu kecil! Coba yang lebih besar';
  } else {
    hint.textContent = '📉 Terlalu besar! Coba yang lebih kecil';
  }
  attempts.textContent = `Percobaan: ${guessAttempts}`;
  input.value = '';
  input.focus();
}
function resetGuess() { initGuess(); }
function saveHighScore() {
  const prev = parseInt(localStorage.getItem('guess_high') || '999');
  const best = Math.min(guessAttempts, prev);
  if (best === prev && prev !== guessAttempts) return;
  localStorage.setItem('guess_high', best);
  document.getElementById('guessHighScore').textContent = best;
}
function loadHighScore() {
  const best = localStorage.getItem('guess_high');
  document.getElementById('guessHighScore').textContent = best ? best : '-';
}
document.getElementById('guessInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkGuess();
});

// =============================================
// GAME: MEMORY LOVE CARD
// =============================================
const memoryEmojis = ['❤️', '💜', '💕', '🥰', '🌸', '✨', '💖', '🌹'];
let memoryCards = [], memoryFlipped = [], memoryMatched = [], memoryMoves = 0, memoryTimer, memorySeconds = 0, memoryLocked = false;
function initMemory() {
  stopMemory();
  const grid = document.getElementById('memoryGrid');
  grid.innerHTML = '';
  memoryCards = [...memoryEmojis, ...memoryEmojis].sort(() => Math.random() - 0.5);
  memoryFlipped = [];
  memoryMatched = [];
  memoryMoves = 0;
  memorySeconds = 0;
  memoryLocked = false;
  document.getElementById('memoryMoves').textContent = '0';
  document.getElementById('memoryTime').textContent = '0';
  document.getElementById('memoryPairs').textContent = '0';
  memoryCards.forEach((emoji, i) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.dataset.index = i;
    card.dataset.emoji = emoji;
    card.innerHTML = `<div class="card-front">💕</div><div class="card-back">${emoji}</div>`;
    card.addEventListener('click', () => flipMemoryCard(card, i));
    grid.appendChild(card);
  });
  memoryTimer = setInterval(() => {
    memorySeconds++;
    document.getElementById('memoryTime').textContent = memorySeconds;
  }, 1000);
}
function flipMemoryCard(card, i) {
  if (memoryLocked) return;
  if (memoryFlipped.includes(i)) return;
  if (memoryMatched.includes(i)) return;
  card.classList.add('flipped');
  memoryFlipped.push(i);
  if (memoryFlipped.length === 2) {
    memoryMoves++;
    document.getElementById('memoryMoves').textContent = memoryMoves;
    const [a, b] = memoryFlipped;
    if (memoryCards[a] === memoryCards[b]) {
      memoryMatched.push(a, b);
      memoryFlipped = [];
      document.getElementById('memoryPairs').textContent = memoryMatched.length / 2;
      if (memoryMatched.length === memoryCards.length) {
        stopMemory();
        launchConfetti(50);
        alert(`🎉 Selamat! Selesai dalam ${memorySeconds} detik dan ${memoryMoves} percobaan! ❤️`);
      }
    } else {
      memoryLocked = true;
      setTimeout(() => {
        document.querySelectorAll('.memory-card')[a].classList.remove('flipped');
        document.querySelectorAll('.memory-card')[b].classList.remove('flipped');
        memoryFlipped = [];
        memoryLocked = false;
      }, 700);
    }
  }
}
function stopMemory() {
  if (memoryTimer) clearInterval(memoryTimer);
  memoryTimer = null;
}

// =============================================
// GAME: CATCH THE HEART
// =============================================
let catchRunning = false, catchScore = 0, catchLevel = 1, catchInterval, catchSpeed = 2, catchHearts = [];
function startCatch() {
  if (catchRunning) return;
  catchRunning = true;
  catchSpeed = 3.5;
  const btn = document.getElementById('catchStartBtn');
  if (btn) btn.textContent = '🎮 Jalan...';
  for (let i = 0; i < 3; i++) setTimeout(() => spawnHeart(), i * 200);
}
function spawnHeart() {
  if (!catchRunning) return;
  const area = document.getElementById('catchArea');
  const basket = document.getElementById('catchBasket');
  if (!area || !basket) return;
  const heart = document.createElement('div');
  heart.className = 'catch-heart';
  heart.textContent = ['❤️', '💕', '💖', '💜', '✨'][Math.floor(Math.random() * 5)];
  const startX = 20 + Math.random() * 60;
  heart.style.left = startX + '%';
  heart.style.top = '-30px';
  area.appendChild(heart);
  catchHearts.push({ el: heart, y: -30, x: startX });
}
function updateCatch() {
  const area = document.getElementById('catchArea');
  const basket = document.getElementById('catchBasket');
  if (!area || !basket) return;
  const basketLeft = parseFloat(basket.style.left || 50);
  const basketW = 50;
  const areaW = area.offsetWidth - basketW;
  const basketPos = (basketLeft / 100) * areaW;

  const currentSpeed = 2 + catchLevel * 2.5;

  catchHearts.forEach((h, i) => {
    h.y += currentSpeed * (1 + Math.random() * 0.4);
    h.el.style.top = h.y + 'px';
    h.el.style.transform = `translateX(${Math.sin(Date.now() / 200 + i) * 15}px)`;
    const heartRect = h.el.getBoundingClientRect();
    const basketRect = basket.getBoundingClientRect();
    if (heartRect.bottom >= basketRect.top && heartRect.top <= basketRect.bottom &&
        heartRect.right >= basketRect.left && heartRect.left <= basketRect.right) {
      h.el.remove();
      catchHearts.splice(i, 1);
      catchScore++;
      document.getElementById('catchScore').textContent = catchScore;
      if (catchScore % 8 === 0) {
        catchLevel++;
        document.getElementById('catchLevel').textContent = catchLevel;
        launchConfetti(25);
        const lvl = document.getElementById('catchLevel');
        if (lvl) { lvl.style.color = '#ff69b4'; lvl.style.fontSize = '1.2rem'; setTimeout(() => { lvl.style.color = ''; lvl.style.fontSize = ''; }, 500); }
      }
    }
    if (h.y > 500) {
      h.el.remove();
      catchHearts.splice(i, 1);
    }
  });
}
const catchGameLoop = setInterval(() => { if (catchRunning) updateCatch(); }, 30);
let catchSpawnInterval;
function startCatchSpawning() {
  if (catchSpawnInterval) clearInterval(catchSpawnInterval);
  catchSpawnInterval = setInterval(() => { if (catchRunning) spawnHeart(); }, 400);
}
function resetCatch() {
  catchRunning = false;
  catchScore = 0;
  catchLevel = 1;
  clearInterval(catchSpawnInterval);
  catchHearts.forEach(h => h.el.remove());
  catchHearts = [];
  if (document.getElementById('catchScore')) document.getElementById('catchScore').textContent = '0';
  if (document.getElementById('catchLevel')) document.getElementById('catchLevel').textContent = '1';
  const btn = document.getElementById('catchStartBtn');
  if (btn) btn.textContent = '▶️ Mulai';
  const basket = document.getElementById('catchBasket');
  if (basket) basket.style.left = '50%';
}
function stopCatch() {
  catchRunning = false;
  clearInterval(catchSpawnInterval);
}
document.addEventListener('DOMContentLoaded', () => {
  const area = document.getElementById('catchArea');
  const basket = document.getElementById('catchBasket');
  if (area && basket) {
    area.addEventListener('mousemove', (e) => {
      const rect = area.getBoundingClientRect();
      let pos = ((e.clientX - rect.left) / rect.width) * 100;
      pos = Math.max(5, Math.min(85, pos));
      basket.style.left = pos + '%';
    });
    area.addEventListener('touchmove', (e) => {
      const rect = area.getBoundingClientRect();
      let pos = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
      pos = Math.max(5, Math.min(85, pos));
      basket.style.left = pos + '%';
    }, { passive: true });
  }
});
// Mulai spawning saat panel catch dimunculkan
const obsCatch = new MutationObserver(() => {
  const panel = document.getElementById('panel-catch');
  if (panel && panel.style.display !== 'none') startCatchSpawning();
});
obsCatch.observe(document.getElementById('panel-catch') || document.body, { attributes: true, subtree: true, attributeFilter: ['style'] });

// ==== START CATCH (fix reinit) ====
// Override startCatch yang sebelumnya hanya set flag
// dan panggil spawning
const originalStartCatch = window.startCatch;
window.startCatch = function() {
  originalStartCatch();
  startCatchSpawning();
};

// =============================================
// GAME: TIC TAC TOE
// =============================================
let tttBoard = [], tttTurn = 'X', tttGameOver = false;
function resetTTT() {
  tttBoard = Array(9).fill('');
  tttTurn = 'X';
  tttGameOver = false;
  document.getElementById('tttStatus').textContent = 'Giliranmu! Kamu adalah ❤️';
  const grid = document.getElementById('tttGrid');
  grid.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.className = 'ttt-cell';
    cell.addEventListener('click', () => tttMove(i));
    grid.appendChild(cell);
  }
}
function tttMove(i) {
  if (tttBoard[i] || tttGameOver) return;
  if (tttTurn !== 'X') return;
  tttBoard[i] = 'X';
  updateTTTBoard();
  if (checkWin('X')) {
    tttGameOver = true;
    document.getElementById('tttStatus').textContent = '🎉 Kamu menang! ❤️';
    launchConfetti(30);
    return;
  }
  if (!tttBoard.includes('')) {
    tttGameOver = true;
    document.getElementById('tttStatus').textContent = '🤝 Seri!';
    return;
  }
  tttTurn = 'O';
  document.getElementById('tttStatus').textContent = '💜 Giliran komputer...';
  setTimeout(() => aiMove(), 500);
}
function aiMove() {
  if (tttGameOver) return;
  const empty = tttBoard.map((v, i) => v === '' ? i : -1).filter(i => i !== -1);
  if (!empty.length) return;
  const winCombos = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let best = -1;
  for (const [a,b,c] of winCombos) {
    const vals = [tttBoard[a], tttBoard[b], tttBoard[c]];
    if (vals.filter(v => v === 'O').length === 2 && vals.includes('')) {
      best = [a,b,c][vals.indexOf('')];
      break;
    }
  }
  if (best === -1) {
    for (const [a,b,c] of winCombos) {
      const vals = [tttBoard[a], tttBoard[b], tttBoard[c]];
      if (vals.filter(v => v === 'X').length === 2 && vals.includes('')) {
        best = [a,b,c][vals.indexOf('')];
        break;
      }
    }
  }
  if (best === -1 && tttBoard[4] === '') best = 4;
  if (best === -1) best = empty[Math.floor(Math.random() * empty.length)];
  tttBoard[best] = 'O';
  updateTTTBoard();
  if (checkWin('O')) {
    tttGameOver = true;
    document.getElementById('tttStatus').textContent = '💜 Komputer menang!';
    return;
  }
  if (!tttBoard.includes('')) {
    tttGameOver = true;
    document.getElementById('tttStatus').textContent = '🤝 Seri!';
    return;
  }
  tttTurn = 'X';
  document.getElementById('tttStatus').textContent = '❤️ Giliranmu!';
}
function updateTTTBoard() {
  document.querySelectorAll('.ttt-cell').forEach((cell, i) => {
    cell.textContent = tttBoard[i];
    if (tttBoard[i]) cell.classList.add('taken');
    else cell.classList.remove('taken');
  });
}
function checkWin(player) {
  const combos = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  return combos.some(([a,b,c]) => tttBoard[a] === player && tttBoard[b] === player && tttBoard[c] === player);
}

// =============================================
// LOVECALC
// =============================================
function calcLove() {
  const n1 = document.getElementById('lcName1').value.trim();
  const n2 = document.getElementById('lcName2').value.trim();
  const result = document.getElementById('lcResult');
  if (!n1 || !n2) {
    result.innerHTML = '<p style="color:#ff6b9d">Isi nama kamu dan nama dia dulu ya! 💕</p>';
    return;
  }
  function hashStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = ((h << 5) - h) + s.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  }
  const combined = (n1 + '❤️' + n2).toLowerCase();
  let seed = hashStr(combined);
  const rng = () => { seed = (seed * 16807 + 0) % 2147483647; return (seed - 1) / 2147483646; };
  let pct = Math.floor(rng() * 26) + 72;
  if (n1.toLowerCase() === 'fadilla' || n2.toLowerCase() === 'fadilla') pct = Math.min(99, pct + 18);
  if (n1.toLowerCase().includes('fadilla') && n2.toLowerCase().includes('fadilla')) pct = 100;
  pct = Math.min(100, pct);
  const emojis = ['💕', '💖', '💜', '🥰', '✨', '💗', '🌹', '❤️'];
  const emoji = emojis[Math.floor(rng() * emojis.length)];
  let msg = '';
  if (pct >= 98) msg = 'Soulmate sejati! Match made in heaven 🌟❤️';
  else if (pct >= 90) msg = 'Sangat cocok! Akan langgeng terus 💕';
  else if (pct >= 80) msg = 'Cocok banget! Bakal serasi selalu 💖';
  else if (pct >= 70) msg = 'Cocok! Masih perlu saling mengerti 💜';
  else if (pct >= 60) msg = 'Lumayan! Masih ada kesamaan 🥰';
  else if (pct >= 50) msg = 'Sedang! Bisa saling melengkapi ✨';
  else if (pct >= 40) msg = 'Kurang cocok, tapi cinta bisa mengalahkan segalanya 💗';
  else msg = 'Masih ada kemungkinan, tetap semangat! 🌹';
  setTimeout(() => {
    launchConfetti(70);
    result.innerHTML = `
      <div style="font-size:4rem;margin-bottom:1rem">${emoji}</div>
      <div style="font-size:3.5rem;font-weight:800;color:var(--pink);margin-bottom:0.5rem">${pct}%</div>
      <div style="font-size:1rem;color:rgba(255,255,255,0.8);line-height:1.6;margin-bottom:1rem">${msg}</div>
      <div style="font-size:0.85rem;color:rgba(255,255,255,0.5)">${n1} ❤️ ${n2}</div>
    `;
  }, 300);
}
window.calcLove = calcLove;

// =============================================
// LOVE LETTER
// =============================================
function openEnvelope() {
  const env = document.getElementById('envelope');
  if (env && !env.classList.contains('opened')) {
    env.classList.add('opened');
  }
}
function virtualHug() {
  launchConfetti(100);
  alert('🤗 Peluk virtual untuk Fadilla! Aku sayang kamu selalu ❤️💕💜');
}

// =============================================
// INIT
// =============================================
window.showPage = showPage;
window.toggleMobileNav = toggleMobileNav;
window.logout = logout;
window.openGame = openGame;
window.closeGame = closeGame;
window.checkGuess = checkGuess;
window.resetGuess = resetGuess;
window.initMemory = initMemory;
window.startCatch = startCatch;
window.resetCatch = resetCatch;
  window.resetTTT = resetTTT;
  window.calcLove = calcLove;
  window.openEnvelope = openEnvelope;
window.virtualHug = virtualHug;
window.launchConfetti = launchConfetti;
