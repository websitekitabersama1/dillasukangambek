// =============================================
// FADILLA GAME - MUSIC PLAYER v4 (MATCH NEW HTML)
// =============================================

const songs = [
  {
    title: 'Seamin Tak Seiman',
    artist: 'Mahen',
    album: 'Seamin Tak Seiman',
    duration: '4:02',
    file: '../Mahen - Seamin Tak Seiman Official Music Video.mp3',
    cover: 'linear-gradient(135deg, #ff69b4, #ff1493)',
    emoji: '🎶'
  },
  {
    title: 'KOMANG - RAIM LAODE',
    artist: 'Raim Laode',
    album: 'KOMANG Official',
    duration: '3:45',
    file: '../KOMANG - RAIM LAODE LYRIC OFFICIAL.mp3',
    cover: 'linear-gradient(135deg, #ff69b4, #ff4500)',
    emoji: '🎤'
  },
  {
    title: 'Mangu ft. Charita Utami',
    artist: 'Fourtwnty',
    album: 'Mangu Official',
    duration: '3:52',
    file: '../Fourtwnty - Mangu ft. Charita Utami  Official Lyric Video.mp3',
    cover: 'linear-gradient(135deg, #5a2d82, #ff69b4)',
    emoji: '🎸'
  },
  {
    title: 'Bulan Bintang Garis Menyilang',
    artist: 'Unknown',
    album: 'Bulan Bintang',
    duration: '4:30',
    file: '../Bulan Bintang, Garis Menyilang.mp3',
    cover: 'linear-gradient(135deg, #2d0b45, #5a2d82)',
    emoji: '🌙'
  },
  {
    title: 'Melukis Senja',
    artist: 'Budi Doremi',
    album: 'Painting The Evening Sky',
    duration: '3:55',
    file: '../Budi Doremi - Melukis Senja _ Painting The Evening Sky Official Video.mp3',
    cover: 'linear-gradient(135deg, #ff69b4, #da70d6)',
    emoji: '🎨'
  }
];

let currentSongIndex = -1;
let isPlaying = false;
let audio = null;
let audioContext = null;
let analyser = null;
let sourceNode = null;
let visualizerAnim = null;
let favoritesKey = 'fadilla_favorites';
let favorites = JSON.parse(localStorage.getItem(favoritesKey) || '[]');
let currentTab = 'all';
let loadErrors = {};

function saveFavorites() {
  localStorage.setItem(favoritesKey, JSON.stringify(favorites));
}

function toggleFavorite(index, btn) {
  const i = favorites.indexOf(index);
  if (i > -1) {
    favorites.splice(i, 1);
  } else {
    favorites.push(index);
    favorites.sort((a, b) => a - b);
  }
  saveFavorites();
  renderList();
}

function isFavorite(index) {
  return favorites.includes(index);
}

// =============================================
// AUDIO ENGINE
// =============================================
function initAudio() {
  if (!audio) {
    audio = new Audio();
    audio.volume = 0.8;
    audio.preload = 'metadata';
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', () => nextSong());
    audio.addEventListener('loadedmetadata', () => {
      const totalEl = document.getElementById('totTime');
      if (totalEl) totalEl.textContent = formatTime(audio.duration);
    });
    audio.addEventListener('play', () => {
      isPlaying = true;
      updatePlayBtn();
      startVisualizer();
      renderList();
    });
    audio.addEventListener('pause', () => {
      isPlaying = false;
      updatePlayBtn();
      stopVisualizer();
      renderList();
    });
    audio.addEventListener('error', (e) => {
      const idx = currentSongIndex;
      const name = idx >= 0 && idx < songs.length ? songs[idx].title : 'unknown';
      loadErrors[idx] = true;
      console.warn('Audio load error for:', name, e);
      const titleEl = document.getElementById('playerTitle');
      const artistEl = document.getElementById('playerArtist');
      if (titleEl) titleEl.textContent = 'Gagal memuat: ' + name;
      if (artistEl) artistEl.textContent = 'Cek file di: ' + songs[idx].file;
      isPlaying = false;
      updatePlayBtn();
    });
  }
}

function initAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
  }
  if (audioContext.state === 'suspended') audioContext.resume();
}

function connectVisualizer() {
  if (!sourceNode && audio && audioContext) {
    try {
      sourceNode = audioContext.createMediaElementSource(audio);
      sourceNode.connect(analyser);
      analyser.connect(audioContext.destination);
    } catch (e) {}
  }
}

// =============================================
// PLAYER CONTROLS
// =============================================
function playSong(index) {
  initAudio();
  initAudioContext();
  connectVisualizer();

  if (loadErrors[index]) delete loadErrors[index];

  if (currentSongIndex === index && isPlaying) {
    audio.pause();
    return;
  }
  if (currentSongIndex === index && !isPlaying) {
    audio.play().catch(() => {});
    return;
  }

  currentSongIndex = index;
  const song = songs[index];
  audio.src = song.file;
  audio.load();
  audio.play().then(() => {
    isPlaying = true;
    updatePlayerUI(song);
    updatePlayBtn();
    startVisualizer();
    renderList();
  }).catch(err => {
    console.warn('Playback failed:', song.title, err);
    loadErrors[index] = true;
    isPlaying = false;
    updatePlayBtn();
    const titleEl = document.getElementById('playerTitle');
    if (titleEl) titleEl.textContent = 'Gagal: ' + song.title;
  });
}

function togglePlay() {
  if (currentSongIndex === -1) { playFirst(); return; }
  if (isPlaying) {
    audio.pause();
  } else {
    if (loadErrors[currentSongIndex]) {
      playSong((currentSongIndex + 1) % songs.length);
      return;
    }
    audio.play().catch(() => {
      playSong((currentSongIndex + 1) % songs.length);
    });
  }
}

function nextSong() {
  if (!songs.length) return;
  let n = currentSongIndex + 1;
  while (n < songs.length && loadErrors[n]) n++;
  if (n >= songs.length) n = 0;
  playSong(n);
}

function prevSong() {
  if (!songs.length) return;
  let n = currentSongIndex - 1;
  while (n >= 0 && loadErrors[n]) n--;
  if (n < 0) n = songs.length - 1;
  playSong(n);
}

function playFirst() {
  if (currentSongIndex === -1) playSong(0);
  else if (!isPlaying) audio.play().catch(() => {});
}

function updatePlayBtn() {
  const btns = document.querySelectorAll('.play-main');
  btns.forEach(b => { if (b) b.textContent = isPlaying ? '⏸️' : '▶️'; });
  const hb = document.getElementById('headerPlayBtn');
  if (hb) hb.textContent = isPlaying ? '⏸️' : '▶️';
}

function updatePlayerUI(song) {
  const title = document.getElementById('playerTitle');
  const artist = document.getElementById('playerArtist');
  const cover = document.getElementById('playerCover');
  if (title) title.textContent = song.title;
  if (artist) artist.textContent = song.artist;
  if (cover) {
    cover.textContent = song.emoji;
    cover.style.background = song.cover;
  }
  const hc = document.getElementById('headerCover');
  if (hc) {
    hc.textContent = song.emoji;
    hc.style.background = song.cover;
  }
}

function updateProgress() {
  if (!audio || !audio.duration) return;
  if (audio.seeking) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  const fill = document.getElementById('progressFill');
  if (fill) fill.style.width = pct + '%';
  const ct = document.getElementById('curTime');
  if (ct) ct.textContent = formatTime(audio.currentTime);
  const tt = document.getElementById('totTime');
  if (tt) tt.textContent = formatTime(audio.duration);
}

function seekSong(e) {
  if (!audio || !audio.duration) return;
  const bar = document.getElementById('progressBar');
  if (!bar) return;
  const rect = bar.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  audio.currentTime = Math.max(0, Math.min(pct * audio.duration, audio.duration));
}

function setVol(val) {
  if (audio) audio.volume = val / 100;
}

function formatTime(sec) {
  if (!sec || isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ':' + (s < 10 ? '0' : '') + s;
}

// =============================================
// VISUALIZER
// =============================================
function startVisualizer() {
  stopVisualizer();
  if (!analyser || !audioContext) return;
  const canvas = document.getElementById('visualizer');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function draw() {
    visualizerAnim = requestAnimationFrame(draw);
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = 40;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    try {
      const buf = analyser.frequencyBinCount;
      const data = new Uint8Array(buf);
      analyser.getByteFrequencyData(data);
      const barW = (w / buf) * 2.5;
      let x = 0;
      for (let i = 0; i < buf; i++) {
        const val = data[i] / 255;
        const barH = val * h * 0.9;
        ctx.fillStyle = `rgba(255,105,180,${0.3 + val * 0.5})`;
        ctx.fillRect(x, h - barH, barW - 1, barH);
        x += barW;
        if (x > w) break;
      }
    } catch (e) {}
  }
  draw();
}

function stopVisualizer() {
  if (visualizerAnim) cancelAnimationFrame(visualizerAnim);
  visualizerAnim = null;
}

// =============================================
// RENDER
// =============================================
function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.sidebar-item').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  renderList();
}

function renderList() {
  const titleEl = document.getElementById('listTitle');
  const descEl = document.getElementById('listDesc');
  const container = document.getElementById('songList');
  if (!container) return;

  let list = [];
  if (currentTab === 'favorite') {
    list = favorites.map(i => ({ ...songs[i], _origIndex: i })).filter(Boolean);
  } else {
    list = songs.map((s, i) => ({ ...s, _origIndex: i }));
  }

  if (titleEl) titleEl.textContent = currentTab === 'favorite' ? '❤️ Favorit' : '❤️ Playlist';
  if (descEl) descEl.textContent = list.length + ' lagu';

  container.innerHTML = list.map((song, idx) => {
    const origIdx = song._origIndex !== undefined ? song._origIndex : idx;
    const isCurrent = currentSongIndex === origIdx;
    const isFav = isFavorite(origIdx);
    const hasErr = loadErrors[origIdx];
    return `
      <div class="song-row ${isCurrent ? 'playing' : ''}" onclick="playSong(${origIdx})">
        <div class="num">
          <span class="num-text">${isCurrent && isPlaying ? '🔊' : (hasErr ? '⚠️' : (idx + 1))}</span>
          <span class="play-icon" onclick="event.stopPropagation(); playSong(${origIdx})">▶️</span>
        </div>
        <div class="song-cover" style="background:${song.cover}">${song.emoji}</div>
        <div>
          <div class="song-title ${isCurrent ? 'active' : ''}">${song.title}</div>
          <div class="song-artist">${hasErr ? '⚠️ File tidak ditemukan' : song.artist}</div>
        </div>
        <div class="song-artist">${song.album}</div>
        <div class="song-dur">${song.duration}</div>
        <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${origIdx}, this)" title="Favorite">
          ${isFav ? '❤️' : '🤍'}
        </button>
      </div>`;
  }).join('');
}

// =============================================
// KEYBOARD + MOBILE
// =============================================
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
  if (e.code === 'ArrowRight' && e.ctrlKey) nextSong();
  if (e.code === 'ArrowLeft' && e.ctrlKey) prevSong();
});

const origToggle = window.toggleMobileNav;
window.toggleMobileNav = function() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.toggle('open');
  if (origToggle) origToggle();
};

// =============================================
// INIT
// =============================================
window.addEventListener('DOMContentLoaded', () => {
  renderList();
  initAudio();
  window.switchTab = switchTab;
  window.playSong = playSong;
  window.togglePlay = togglePlay;
  window.nextSong = nextSong;
  window.prevSong = prevSong;
  window.playFirst = playFirst;
  window.seekSong = seekSong;
  window.setVol = setVol;
  window.toggleFavorite = toggleFavorite;
});
