/* ==========================================================================
   VELUME STUDIOS — ROOM GALLERY & CD PLAYER CONTROLLER
   ========================================================================== */

const TRACKS = [
  {
    id: 'marigold',
    title: 'Marigold — Lowfi Remix',
    src: './nosnikwah/marigold_lofi.m4a'
  },
  {
    id: 'not-my-sun',
    title: 'Not My Sun — Lowfi Remix',
    src: './nosnikwah/Not My Sun (LowFi Smokey Jazz Mix).m4a'
  }
];

const MOODS = ['day', 'amber', 'night'];
let moodIdx = 0;
let activeTrackIndex = -1;

const audioPlayer = document.getElementById('audioPlayer');
const cdSleeve = document.getElementById('cdSleeve');
const miniDisc = document.getElementById('miniDisc');
const cdNowTitle = document.getElementById('cdNowTitle');
const cdNowTime = document.getElementById('cdNowTime');
const cdProgress = document.getElementById('cdProgress');
const cdProgressFill = document.getElementById('cdProgressFill');
const cdPlayBtn = document.getElementById('cdPlayBtn');
const trackListEl = document.getElementById('trackList');
const audioGlow = document.getElementById('audioGlow');
const projectsMenu = document.getElementById('projectsMenu');
const projectsWallBtn = document.getElementById('projectsWallBtn');

function getNaturalMoodForClock() {
  const hour = new Date().getHours();
  if (hour >= 16 && hour < 19) return 'amber';
  if (hour >= 19 || hour < 6) return 'night';
  return 'day';
}

document.addEventListener('DOMContentLoaded', () => {
  const naturalMood = getNaturalMoodForClock();
  moodIdx = Math.max(0, MOODS.indexOf(naturalMood));
  document.body.dataset.mood = naturalMood;
  renderTrackList();
  bindEvents();
});

function cycleRoomMood() {
  moodIdx = (moodIdx + 1) % MOODS.length;
  document.body.dataset.mood = MOODS[moodIdx];
}

function toggleProjectsMenu() {
  if (!projectsMenu) return;
  const willOpen = !projectsMenu.classList.contains('is-open');
  if (willOpen) {
    closeCdSleeve();
    projectsMenu.classList.add('is-open');
    projectsMenu.setAttribute('aria-hidden', 'false');
    projectsMenu.inert = false;
    if (projectsWallBtn) projectsWallBtn.setAttribute('aria-expanded', 'true');
  } else {
    closeProjectsMenu();
  }
}

function closeProjectsMenu() {
  if (!projectsMenu) return;
  projectsMenu.classList.remove('is-open');
  projectsMenu.setAttribute('aria-hidden', 'true');
  projectsMenu.inert = true;
  if (projectsWallBtn) projectsWallBtn.setAttribute('aria-expanded', 'false');
}

function toggleProjectDetail(projectId) {
  const targetItem = document.getElementById(`item-${projectId}`);
  if (!targetItem) return;

  const isExpanded = targetItem.classList.contains('expanded');

  document.querySelectorAll('.project-item').forEach((item) => {
    item.classList.remove('expanded');
    const btn = item.querySelector('.project-item-title');
    const detail = item.querySelector('.project-detail');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (detail) detail.setAttribute('aria-hidden', 'true');
  });

  if (!isExpanded) {
    targetItem.classList.add('expanded');
    const btn = targetItem.querySelector('.project-item-title');
    const detail = targetItem.querySelector('.project-detail');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (detail) detail.setAttribute('aria-hidden', 'false');
  }
}

function openCdSleeve() {
  if (!cdSleeve) return;
  closeProjectsMenu();
  cdSleeve.classList.add('is-open');
  cdSleeve.setAttribute('aria-hidden', 'false');
  cdSleeve.inert = false;
}

function closeCdSleeve() {
  if (!cdSleeve) return;
  cdSleeve.classList.remove('is-open');
  cdSleeve.setAttribute('aria-hidden', 'true');
  cdSleeve.inert = true;
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function renderTrackList() {
  if (!trackListEl) return;
  trackListEl.innerHTML = '';
  TRACKS.forEach((track, idx) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'track-btn';
    if (idx === activeTrackIndex) btn.classList.add('is-active');

    const titleSpan = document.createElement('span');
    titleSpan.textContent = track.title;

    const numSpan = document.createElement('span');
    numSpan.className = 'track-num';
    numSpan.textContent = `0${idx + 1}`;

    btn.appendChild(titleSpan);
    btn.appendChild(numSpan);
    btn.addEventListener('click', () => playTrack(idx));
    li.appendChild(btn);
    trackListEl.appendChild(li);
  });
}

function playTrack(idx) {
  const track = TRACKS[idx];
  if (!track || !audioPlayer) return;

  if (activeTrackIndex === idx) {
    togglePlayPause();
    return;
  }

  activeTrackIndex = idx;
  audioPlayer.src = track.src;
  audioPlayer.volume = 0.25;
  audioPlayer.play().catch(() => {});
  updatePlayerUI();
}

function handleQuickPlay() {
  if (activeTrackIndex === -1) {
    playTrack(0);
  } else {
    togglePlayPause();
  }
}

function togglePlayPause() {
  if (!audioPlayer) return;
  if (activeTrackIndex === -1) {
    playTrack(0);
    return;
  }
  if (audioPlayer.paused) {
    audioPlayer.play().catch(() => {});
  } else {
    audioPlayer.pause();
  }
  updatePlayerUI();
}

function prevTrack() {
  const next = activeTrackIndex <= 0 ? TRACKS.length - 1 : activeTrackIndex - 1;
  playTrack(next);
}

function nextTrack() {
  const next = (activeTrackIndex + 1) % TRACKS.length;
  playTrack(next);
}

function updatePlayerUI() {
  const isPlaying = Boolean(audioPlayer && !audioPlayer.paused && activeTrackIndex >= 0);
  const current = TRACKS[activeTrackIndex >= 0 ? activeTrackIndex : 0];

  document.body.classList.toggle('is-playing', isPlaying);
  if (cdNowTitle && current) cdNowTitle.textContent = current.title;
  if (cdPlayBtn) cdPlayBtn.innerHTML = isPlaying ? '&#10074;&#10074;' : '&#9654;';
  if (miniDisc) miniDisc.classList.toggle('is-spinning', isPlaying);
  if (audioGlow) audioGlow.classList.toggle('is-playing', isPlaying);

  renderTrackList();
}

function bindEvents() {
  if (audioPlayer) {
    audioPlayer.addEventListener('timeupdate', () => {
      const cur = audioPlayer.currentTime || 0;
      const dur = audioPlayer.duration || 0;
      if (cdNowTime) cdNowTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
      if (cdProgressFill && dur > 0) {
        cdProgressFill.style.width = `${(cur / dur) * 100}%`;
      }
    });

    audioPlayer.addEventListener('ended', () => {
      nextTrack();
    });

    audioPlayer.addEventListener('play', updatePlayerUI);
    audioPlayer.addEventListener('pause', updatePlayerUI);
  }

  if (cdProgress) {
    cdProgress.addEventListener('click', (e) => {
      if (!audioPlayer || !audioPlayer.duration) return;
      const rect = cdProgress.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      audioPlayer.currentTime = ratio * audioPlayer.duration;
    });
  }

  document.addEventListener('click', (e) => {
    if (
      projectsMenu &&
      projectsMenu.classList.contains('is-open') &&
      !projectsMenu.contains(e.target) &&
      !e.target.closest('#projectsWallBtn') &&
      !e.target.closest('#benchBookBtn')
    ) {
      closeProjectsMenu();
    }

    if (
      cdSleeve &&
      cdSleeve.classList.contains('is-open') &&
      !cdSleeve.contains(e.target) &&
      !e.target.closest('#speakerBtn')
    ) {
      closeCdSleeve();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCdSleeve();
      closeProjectsMenu();
    }
  });
}

let toastTimer = null;

function copyEmailToClipboard() {
  const email = 'hello@velumestudios.com';
  if (!navigator.clipboard) {
    window.location.href = `mailto:${email}`;
    return;
  }

  navigator.clipboard.writeText(email).then(() => {
    const toast = document.getElementById('contact-toast');
    if (!toast) return;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 1800);
  }).catch(() => {
    window.location.href = `mailto:${email}`;
  });
}
