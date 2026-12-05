/* ==========================================================================
   Unit 3: Free Time — Sleek 4-Tab Interactive Companion
   ========================================================================== */

const STORAGE_KEY = 'velume_free_time_u3_v5';

const VOCAB_GLOSSARY = {
  racket: { term: 'tennis racket', jp: 'テニスラケット', audio: 'v_racket.m4a' },
  free_time: { term: 'in my free time', jp: '自由な時間（じゆうなじかん）に・ひまなときに', audio: 'v_free_time.m4a' },
  problem: { term: "What's the problem?", jp: 'どうしたの？・何か困ったこと（こまったこと）？', audio: 'v_problem.m4a' },
  partner: { term: 'partner', jp: 'パートナー・相手（あいて）', audio: 'v_partner.m4a' },
  canceled: { term: 'canceled', jp: 'キャンセルした・中止（ちゅうし）にした', audio: 'v_canceled.m4a' },
  exam: { term: 'big exam', jp: '大切な試験（しけん）・テスト', audio: 'v_exam.m4a' },
  too_bad: { term: "That's too bad", jp: 'それは残念（ざんねん）だね', audio: 'v_too_bad.m4a' },
  pretty_well: { term: 'pretty well', jp: 'けっこう上手（じょうず）に', audio: 'v_pretty_well.m4a' },
  kidding: { term: 'Are you kidding?', jp: '冗談（じょうだん）でしょ？（もちろん！）', audio: 'v_kidding.m4a' },
  extra: { term: 'extra', jp: '予備（よび）の・もう1本の', audio: 'v_extra.m4a' },
  serve: { term: 'serve', jp: 'サーブを打つ（うつ）', audio: 'v_serve.m4a' },
  pretty_good: { term: 'pretty good at', jp: '〜がけっこう得意（とくい）', audio: 'v_pretty_good.m4a' },
  coach: { term: 'coach', jp: 'コーチ・指導者（しどうしゃ）', audio: 'v_coach.m4a' }
};

const DIALOGUE_LINES = [
  { speaker: 'Jenny', text: 'Hi, Bill! How are you?', file: 'bj_00.m4a' },
  { speaker: 'Bill', text: "Hey, Jenny. I'm okay, thanks.", file: 'bj_01.m4a' },
  { speaker: 'Jenny', text: 'Hey, I like your tennis racket! It looks new.', file: 'bj_02.m4a', vocab: ['racket'] },
  { speaker: 'Bill', text: "Thanks! I like to play tennis in my free time, but I can't play today.", file: 'bj_03.m4a', vocab: ['free_time'] },
  { speaker: 'Jenny', text: "Oh no! What's the problem?", file: 'bj_04.m4a', vocab: ['problem'] },
  { speaker: 'Bill', text: 'My tennis partner, Taro, canceled. He has a big exam tomorrow.', file: 'bj_05.m4a', vocab: ['partner', 'canceled', 'exam'], jpHint: 'Taro canceled. ＝ 太郎がキャンセルしたんだ。' },
  { speaker: 'Jenny', text: "That's too bad... Hey, I like tennis, too! I can play pretty well.", file: 'bj_06.m4a', vocab: ['too_bad', 'pretty_well'], jpHint: "That's too bad... ＝ それは残念だね。" },
  { speaker: 'Bill', text: 'Really?! Can you play right now?', file: 'bj_07.m4a' },
  { speaker: 'Jenny', text: 'Are you kidding? Of course! Do you have an extra racket?', file: 'bj_08.m4a', vocab: ['kidding', 'extra'], jpHint: 'Are you kidding? ＝ 冗談でしょ？（もちろん！）' },
  { speaker: 'Bill', text: 'Sure! Wait — can you serve?', file: 'bj_09.m4a', vocab: ['serve'] },
  { speaker: 'Jenny', text: "Yes! I'm pretty good at serving — my dad was a tennis coach!", file: 'bj_10.m4a?v=5', vocab: ['pretty_good', 'coach'], jpHint: 'my dad was a tennis coach ＝ 父がテニスコーチだったんだ' },
  { speaker: 'Bill', text: "No problem! Let's go play tennis!", file: 'bj_11.m4a' }
];

const QUIZ_QUESTIONS = [
  {
    q: '1. Where do you think Bill and Jenny are?',
    audio: 'bjq_01.m4a',
    clue: 'bj_11.m4a',
    clueLabel: 'Scene & Line 12',
    options: [
      { label: 'At a restaurant', audio: 'bjopt_0_0.m4a' },
      { label: 'At their university campus', audio: 'bjopt_0_1.m4a' },
      { label: 'Inside a library', audio: 'bjopt_0_2.m4a' }
    ],
    answer: 1
  },
  {
    q: '2. What does Jenny like to do?',
    audio: 'bjq_02.m4a',
    clue: 'bj_06.m4a',
    clueLabel: 'Line 7',
    options: [
      { label: 'Play tennis', audio: 'bjopt_1_0.m4a' },
      { label: 'Play the guitar', audio: 'bjopt_1_1.m4a' },
      { label: 'Go skiing', audio: 'bjopt_1_2.m4a' }
    ],
    answer: 0
  },
  {
    q: "3. Why can't Bill play tennis with Taro today?",
    audio: 'bjq_03.m4a',
    clue: 'bj_05.m4a',
    clueLabel: 'Line 6',
    options: [
      { label: 'Bill forgot his racket', audio: 'bjopt_2_0.m4a' },
      { label: 'Taro has a big exam tomorrow', audio: 'bjopt_2_1.m4a' },
      { label: 'It is raining outside', audio: 'bjopt_2_2.m4a' }
    ],
    answer: 1
  },
  {
    q: '4. Why is Jenny good at tennis?',
    audio: 'bjq_04.m4a?v=5',
    clue: 'bj_10.m4a?v=5',
    clueLabel: 'Line 11',
    options: [
      { label: 'She watches tennis on TV', audio: 'bjopt_3_0.m4a?v=5' },
      { label: 'Her dad was a tennis coach', audio: 'bjopt_3_1.m4a?v=5' },
      { label: 'She plays at midnight', audio: 'bjopt_3_2.m4a?v=5' }
    ],
    answer: 1
  }
];

const LANGUAGE_BOX_ITEMS = [
  { tag: 'like + noun', html: 'He <strong>likes</strong> rock music.', file: 'lb_01.m4a' },
  { tag: 'like to + verb', html: 'He <strong>likes to</strong> sing.', file: 'lb_02.m4a' },
  { tag: 'can + verb', html: 'She <strong>can</strong> play the guitar.', file: 'lb_03.m4a' },
  { tag: "can't + verb", html: "I <strong>can't</strong> sing very well.", file: 'lb_04.m4a' }
];

const PIC_LISTEN_ROUNDS = [
  {
    audio: 'pic_l1.m4a',
    sentence: 'He likes rock music.',
    choices: [
      { img: 'pic-rock-love.jpg', alt: 'Student wearing headphones joyfully playing air guitar' },
      { img: 'pic-jazz-dislike.jpg', alt: 'Woman covering her ears annoyed next to a jazz saxophone' },
      { img: 'pic-ski-fall.jpg', alt: 'Skier tumbling in the snow with crossed skis' }
    ],
    answer: 0
  },
  {
    audio: 'pic_l2.m4a',
    sentence: 'She can swim very well.',
    choices: [
      { img: 'pic-swim-happy.jpg', alt: 'Woman swimming smoothly with a big smile in a pool' },
      { img: 'pic-draw-happy.jpg', alt: 'Woman happily sketching colorful art at a desk' },
      { img: 'pic-sing-bad.jpg', alt: 'Man singing off-key at karaoke while friends cover their ears' }
    ],
    answer: 0
  },
  {
    audio: 'pic_l3.m4a',
    sentence: "He can't sing.",
    choices: [
      { img: 'pic-guitar-play.jpg', alt: 'Woman happily strumming a guitar under campus trees' },
      { img: 'pic-sing-bad.jpg', alt: 'Man singing off-key at karaoke while friends cover their ears' },
      { img: 'pic-rock-love.jpg', alt: 'Man smiling while listening to rock music with headphones' }
    ],
    answer: 1
  },
  {
    audio: 'pic_l4.m4a',
    sentence: "She doesn't like jazz.",
    choices: [
      { img: 'pic-swim-happy.jpg', alt: 'Woman smiling while swimming in a pool' },
      { img: 'pic-jazz-dislike.jpg', alt: 'Woman covering her ears next to a jazz saxophone and record player' },
      { img: 'pic-guitar-play.jpg', alt: 'Woman playing acoustic guitar outdoors' }
    ],
    answer: 1
  }
];

const TILE_AUDIO = {
  He: 'tile_he.m4a',
  She: 'tile_she.m4a',
  can: 'tile_can.m4a',
  "can't": 'tile_cant.m4a',
  likes: 'tile_likes.m4a',
  "doesn't": 'tile_doesnt.m4a',
  to: 'tile_to.m4a',
  ski: 'tile_ski.m4a',
  draw: 'tile_draw.m4a',
  play: 'tile_play.m4a',
  'the guitar': 'tile_the_guitar.m4a',
  drive: 'tile_drive.m4a'
};

const PIC_BUILD_ROUNDS = [
  {
    img: 'pic-ski-fall.jpg',
    alt: 'Young man tumbling in snow on a ski slope',
    badgeText: '✗ ability',
    badgeClass: 'intent-no',
    answer: ['He', "can't", 'ski'],
    bank: ['ski', "can't", 'He', 'can'],
    fullAudio: 'pic_b1.m4a',
    fullText: "He can't ski."
  },
  {
    img: 'pic-draw-happy.jpg',
    alt: 'Young woman smiling while drawing in her sketchbook',
    badgeText: '😊 like',
    badgeClass: 'intent-like',
    answer: ['She', 'likes', 'to', 'draw'],
    bank: ['to', 'draw', 'She', 'likes', "doesn't"],
    fullAudio: 'pic_b2.m4a',
    fullText: 'She likes to draw.'
  },
  {
    img: 'pic-guitar-play.jpg',
    alt: 'Young woman confidently playing acoustic guitar outdoors',
    badgeText: '✓ ability',
    badgeClass: 'intent-ok',
    answer: ['She', 'can', 'play', 'the guitar'],
    bank: ['play', 'She', 'the guitar', 'can', "can't"],
    fullAudio: 'pic_b3.m4a',
    fullText: 'She can play the guitar.'
  },
  {
    img: 'pic-drive-nervous.jpg',
    alt: 'Nervous young man gripping steering wheel with a shocked driving instructor',
    badgeText: '✗ ability',
    badgeClass: 'intent-no',
    answer: ['He', "can't", 'drive'],
    bank: ['drive', 'He', "can't", 'likes'],
    fullAudio: 'pic_b4.m4a',
    fullText: "He can't drive."
  }
];

const TEXTBOOK_SPORTS = [
  { key: 'volleyball', name: 'volleyball', jp: 'バレーボール', icon: '🏐', ans: 'play', why: 'Ball & net team game → play volleyball.' },
  { key: 'basketball', name: 'basketball', jp: 'バスケットボール', icon: '🏀', ans: 'play', why: 'Ball & court team sport → play basketball.' },
  { key: 'track_and_field', name: 'track and field', jp: '陸上競技', icon: '🏃', ans: 'do', why: 'Individual athletics events → do track and field.' },
  { key: 'aerobics', name: 'aerobics', jp: 'エアロビクス', icon: '🤸', ans: 'do', why: 'Fitness exercise → do aerobics.' },
  { key: 'yoga', name: 'yoga', jp: 'ヨガ', icon: '🧘', ans: 'do', why: 'Mind-body fitness practice → do yoga.' },
  { key: 'golf', name: 'golf', jp: 'ゴルフ', icon: '⛳', ans: 'play', why: 'Ball & target game → play golf.' },
  { key: 'baseball', name: 'baseball', jp: '野球', icon: '⚾', ans: 'play', why: 'Ball & bat team sport → play baseball.' },
  { key: 'soccer', name: 'soccer', jp: 'サッカー', icon: '⚽', ans: 'play', why: 'Ball & team sport → play soccer.' },
  { key: 'tennis', name: 'tennis', jp: 'テニス', icon: '🎾', ans: 'play', why: 'Racket & ball match → play tennis.' },
  { key: 'judo', name: 'judo', jp: '柔道', icon: '🥋', ans: 'do', why: 'Martial art → do judo.' }
];

const BONUS_SPORTS = [
  { key: 'badminton', name: 'badminton', jp: 'バドミントン', icon: '🏸', ans: 'play', why: 'Racket court match → play badminton.' },
  { key: 'karate', name: 'karate', jp: '空手', icon: '🥋', ans: 'do', why: 'Martial art → do karate.' },
  { key: 'ping_pong', name: 'ping-pong', jp: '卓球', icon: '🏓', ans: 'play', why: 'Table ball game → play ping-pong.' },
  { key: 'gymnastics', name: 'gymnastics', jp: '体操', icon: '🤸', ans: 'do', why: 'Individual athletic routine → do gymnastics.' }
];

function defaultState() {
  return {
    activeTab: 'dialogue',
    jpHints: false,
    hideText: false,
    speed: 1,
    mode: 'all',
    heardLines: [],
    quizSolved: [],
    picListenSolved: [],
    picBuildSolved: [],
    arcadeBest: 0,
    arcadeCompleted: false,
    submission: null
  };
}

let state = loadState();
const quizSelected = {};
const quizFeedback = {};
let picListenRound = 0;
let picListenSelected = null;
let picListenState = 'idle'; // 'idle' | 'err' | 'ok'
let picBuildRound = 0;
let picBuildTray = []; // array of bank indices
let picBuildState = 'idle';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage limits
  }
}

function announce(msg) {
  const el = document.getElementById('sr-announcer');
  if (el) el.textContent = msg;
}

/* ==========================================================================
   Shared Single Audio Controller
   ========================================================================== */
const AudioManager = {
  el: new Audio(),
  activeBtn: null,
  timer: null,
  stopSequence: null,

  clearVisual() {
    if (this.activeBtn) {
      this.activeBtn.classList.remove('is-playing');
      if (this.activeBtn.id === 'david-intro-btn') {
        this.activeBtn.textContent = '▶ Listen (0:35)';
      }
      this.activeBtn = null;
    }
  },

  stopAll(keepSequence = false) {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.el.onended = null;
    this.el.onerror = null;
    this.el.pause();
    this.clearVisual();
    if (!keepSequence && this.stopSequence) {
      this.stopSequence();
    }
  },

  playClip(filename, triggerBtn = null, rate = 1, onDone = null) {
    this.stopAll(false);
    this._playInternal(filename, triggerBtn, rate, onDone);
  },

  _playInternal(filename, triggerBtn, rate, onDone) {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.clearVisual();
    if (triggerBtn) {
      this.activeBtn = triggerBtn;
      triggerBtn.classList.add('is-playing');
    }
    this.el.src = `assets/audio/${filename}`;
    this.el.playbackRate = rate;

    const finish = () => {
      this.clearVisual();
      if (onDone) onDone();
    };

    this.el.onended = finish;
    this.el.onerror = finish;
    this.el.play().catch(() => {
      this.clearVisual();
    });
  }
};

/* ==========================================================================
   Mastery % & 4-Tab Switching
   ========================================================================== */
function getPercent() {
  let pct = 0;
  if (state.quizSolved.length === QUIZ_QUESTIONS.length) pct += 25;
  if (state.picListenSolved.length === PIC_LISTEN_ROUNDS.length) pct += 25;
  if (state.picBuildSolved.length === PIC_BUILD_ROUNDS.length) pct += 25;
  if (state.arcadeCompleted) pct += 25;
  return pct;
}

function updateMasteryUI() {
  const pct = getPercent();
  const pill = document.getElementById('mastery-pill');
  if (pill) pill.textContent = `${pct}%`;

  const tabDone = {
    dialogue: state.quizSolved.length === QUIZ_QUESTIONS.length,
    likes: state.picListenSolved.length === PIC_LISTEN_ROUNDS.length && state.picBuildSolved.length === PIC_BUILD_ROUNDS.length,
    playdo: state.arcadeCompleted,
    submit: Boolean(state.submission)
  };

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const check = btn.querySelector('.tab-check');
    if (check) check.hidden = !tabDone[btn.dataset.tab];
  });

  if (state.activeTab === 'submit') renderSubmitPanel();
}

function switchTab(tabName) {
  state.activeTab = tabName;
  saveState();

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.hidden = panel.id !== `panel-${tabName}`;
  });

  if (tabName === 'submit') renderSubmitPanel();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initHeaderAndTabs() {
  const jpBtn = document.getElementById('jp-hint-toggle');
  const jpStateLabel = document.getElementById('jp-toggle-state');

  const applyJp = () => {
    document.documentElement.classList.toggle('show-jp-hints', state.jpHints);
    if (jpBtn) jpBtn.setAttribute('aria-pressed', String(state.jpHints));
    if (jpStateLabel) jpStateLabel.textContent = state.jpHints ? 'ON' : 'OFF';
  };

  applyJp();
  jpBtn?.addEventListener('click', () => {
    state.jpHints = !state.jpHints;
    applyJp();
    saveState();
  });

  const introBtn = document.getElementById('david-intro-btn');
  introBtn?.addEventListener('click', () => {
    const el = AudioManager.el;
    if (AudioManager.activeBtn === introBtn && !el.paused) {
      el.pause();
      introBtn.textContent = '▶ Resume';
    } else if (AudioManager.activeBtn === introBtn && el.paused && el.currentTime > 0 && !el.ended) {
      el.play().catch(() => {});
      introBtn.textContent = '⏸ Pause';
    } else {
      AudioManager.playClip('david_intro.m4a?v=6', introBtn, 1, () => {
        introBtn.textContent = '▶ Listen (0:35)';
      });
      introBtn.textContent = '⏸ Pause';
    }
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('.next-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.nextTab));
  });

  document.getElementById('reset-all-btn')?.addEventListener('click', () => {
    AudioManager.stopAll(false);
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    Object.keys(quizSelected).forEach((k) => delete quizSelected[k]);
    Object.keys(quizFeedback).forEach((k) => delete quizFeedback[k]);
    picListenRound = 0;
    picListenSelected = null;
    picListenState = 'idle';
    picBuildRound = 0;
    picBuildTray = [];
    picBuildState = 'idle';
    applyJp();
    renderAll();
    switchTab('dialogue');
    announce('All progress reset');
  });

  switchTab(state.activeTab || 'dialogue');
}

/* ==========================================================================
   TAB 1: DIALOGUE + DUOLINGO-STYLE COMPREHENSION CHECK
   ========================================================================== */
const dialoguePlayer = {
  isPlaying: false,
  currentIdx: 0,
  rows: [],
  openVocab: null // { line: number, key: string } | null
};

AudioManager.stopSequence = () => {
  if (dialoguePlayer.isPlaying) {
    dialoguePlayer.isPlaying = false;
    updateDialogueToolbar();
    document.getElementById('roleplay-banner').hidden = true;
  }
};

function updateDialogueToolbar() {
  const playBtn = document.getElementById('dialogue-play-btn');
  const statusEl = document.getElementById('dialogue-status');

  if (dialoguePlayer.isPlaying) {
    if (playBtn) playBtn.textContent = '⏸ Pause';
    if (statusEl) {
      const modeText = state.mode === 'all' ? 'Playing all lines' : `Role-Play: You are ${state.mode}`;
      statusEl.textContent = `${modeText} · Line ${dialoguePlayer.currentIdx + 1} / ${DIALOGUE_LINES.length}`;
    }
  } else {
    if (playBtn) playBtn.textContent = state.mode === 'all' ? '▶ Play All' : `▶ Start (${state.mode})`;
    if (statusEl) {
      statusEl.textContent = state.mode === 'all'
        ? 'Tap Play or any line below'
        : `Role-Play ready: You are ${state.mode}`;
    }
  }
}

function markLineHeard(idx) {
  if (!state.heardLines.includes(idx)) {
    state.heardLines.push(idx);
    saveState();
    const pill = document.getElementById('listen-done-pill');
    if (pill) pill.textContent = `${state.heardLines.length} / ${DIALOGUE_LINES.length}`;
  }
}

function highlightDialogueRow(idx) {
  dialoguePlayer.rows.forEach((row, i) => row.classList.toggle('is-active', i === idx));
}

function runDialogueStep(idx) {
  if (idx >= DIALOGUE_LINES.length) {
    dialoguePlayer.isPlaying = false;
    dialoguePlayer.currentIdx = 0;
    highlightDialogueRow(-1);
    document.getElementById('roleplay-banner').hidden = true;
    updateDialogueToolbar();
    return;
  }

  dialoguePlayer.currentIdx = idx;
  highlightDialogueRow(idx);
  updateDialogueToolbar();

  const line = DIALOGUE_LINES[idx];
  const isUserTurn = state.mode !== 'all' && line.speaker === state.mode;

  if (isUserTurn) {
    AudioManager.el.pause();
    AudioManager.clearVisual();
    const banner = document.getElementById('roleplay-banner');
    document.getElementById('roleplay-prompt').textContent = `Your turn (${line.speaker}): "${line.text}"`;
    banner.hidden = false;
    return;
  }

  document.getElementById('roleplay-banner').hidden = true;
  markLineHeard(idx);

  AudioManager._playInternal(line.file, dialoguePlayer.rows[idx], state.speed, () => {
    if (!dialoguePlayer.isPlaying) return;
    AudioManager.timer = setTimeout(() => {
      if (dialoguePlayer.isPlaying) runDialogueStep(idx + 1);
    }, 360);
  });
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function formatDialogueLineHtml(line, lineIdx) {
  if (!line.vocab || !line.vocab.length) return escapeHtml(line.text);
  const matches = [];
  line.vocab.forEach((key) => {
    const item = VOCAB_GLOSSARY[key];
    if (!item) return;
    const pos = line.text.indexOf(item.term);
    if (pos !== -1) {
      matches.push({ start: pos, end: pos + item.term.length, key, label: item.term });
    }
  });
  matches.sort((a, b) => a.start - b.start);

  let html = '';
  let cursor = 0;
  matches.forEach((m) => {
    if (m.start < cursor) return;
    html += escapeHtml(line.text.slice(cursor, m.start));
    const isOpen = dialoguePlayer.openVocab && dialoguePlayer.openVocab.line === lineIdx && dialoguePlayer.openVocab.key === m.key;
    html += `<button type="button" class="vocab-term" data-vocab="${m.key}" data-line="${lineIdx}" aria-expanded="${isOpen ? 'true' : 'false'}">${escapeHtml(line.text.slice(m.start, m.end))}</button>`;
    cursor = m.end;
  });
  html += escapeHtml(line.text.slice(cursor));
  return html;
}

function syncVocabCards() {
  dialoguePlayer.rows.forEach((row, idx) => {
    const card = row.querySelector('.vocab-card');
    if (!card) return;
    row.querySelectorAll('.vocab-term').forEach((btn) => {
      const isOpen = Boolean(dialoguePlayer.openVocab && dialoguePlayer.openVocab.line === idx && dialoguePlayer.openVocab.key === btn.dataset.vocab);
      btn.setAttribute('aria-expanded', String(isOpen));
    });

    if (dialoguePlayer.openVocab && dialoguePlayer.openVocab.line === idx) {
      const item = VOCAB_GLOSSARY[dialoguePlayer.openVocab.key];
      if (!item) return;
      card.innerHTML = `
        <span class="vocab-card-text">
          <span class="vocab-card-en">${escapeHtml(item.term)}</span>
          <span class="vocab-card-jp" lang="ja">${escapeHtml(item.jp)}</span>
        </span>
        <span class="vocab-card-actions">
          <button type="button" class="vocab-mini-btn vocab-audio-btn" data-audio="${item.audio}">🔊 Listen</button>
          <button type="button" class="vocab-mini-btn vocab-close-btn" aria-label="Close translation">✕</button>
        </span>
      `;
      card.hidden = false;
      card.querySelector('.vocab-audio-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        AudioManager.playClip(item.audio, e.currentTarget, 1);
      });
      card.querySelector('.vocab-close-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        dialoguePlayer.openVocab = null;
        syncVocabCards();
      });
    } else {
      card.hidden = true;
      card.innerHTML = '';
    }
  });
}

function renderDialogueList() {
  const list = document.getElementById('dialogue-list');
  if (!list) return;

  list.classList.toggle('is-text-hidden', state.hideText);
  list.innerHTML = DIALOGUE_LINES.map((line, i) => {
    const isJenny = line.speaker === 'Jenny';
    const isUserRole = state.mode !== 'all' && line.speaker === state.mode;
    const hint = line.jpHint ? `<span class="jp-hint" lang="ja">${line.jpHint}</span>` : '';
    return `
      <div class="dialogue-row ${isUserRole ? 'is-user-role' : ''}" data-idx="${i}">
        <span class="speaker-tag ${isJenny ? 'speaker-jenny' : 'speaker-bill'}">${line.speaker}</span>
        <div class="dialogue-body">
          <span class="dialogue-line-text">${formatDialogueLineHtml(line, i)}</span>
          ${hint}
          <div class="vocab-card" hidden></div>
        </div>
        <button type="button" class="line-play-btn" aria-label="Play ${line.speaker} line ${i + 1}">🔊</button>
      </div>
    `;
  }).join('');

  dialoguePlayer.rows = Array.from(list.querySelectorAll('.dialogue-row'));

  dialoguePlayer.rows.forEach((row, idx) => {
    const playThisLine = () => {
      dialoguePlayer.isPlaying = false;
      dialoguePlayer.currentIdx = idx;
      document.getElementById('roleplay-banner').hidden = true;
      highlightDialogueRow(idx);
      markLineHeard(idx);
      updateDialogueToolbar();
      AudioManager.playClip(DIALOGUE_LINES[idx].file, row, state.speed, () => highlightDialogueRow(-1));
    };

    row.addEventListener('click', playThisLine);
    row.querySelector('.line-play-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      playThisLine();
    });

    row.querySelectorAll('.vocab-term').forEach((vBtn) => {
      vBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = vBtn.dataset.vocab;
        const wasOpen = dialoguePlayer.openVocab && dialoguePlayer.openVocab.line === idx && dialoguePlayer.openVocab.key === key;
        dialoguePlayer.openVocab = wasOpen ? null : { line: idx, key };
        syncVocabCards();
        if (!wasOpen && VOCAB_GLOSSARY[key]) {
          announce(`${VOCAB_GLOSSARY[key].term}: ${VOCAB_GLOSSARY[key].jp}`);
        }
      });
    });
  });

  syncVocabCards();

  const pill = document.getElementById('listen-done-pill');
  if (pill) pill.textContent = `${state.heardLines.length} / ${DIALOGUE_LINES.length}`;
  updateDialogueToolbar();
}

function initDialogueControls() {
  document.getElementById('dialogue-play-btn')?.addEventListener('click', () => {
    if (dialoguePlayer.isPlaying) {
      dialoguePlayer.isPlaying = false;
      AudioManager.stopAll(false);
      updateDialogueToolbar();
    } else {
      AudioManager.stopAll(false);
      dialoguePlayer.isPlaying = true;
      runDialogueStep(dialoguePlayer.currentIdx);
    }
  });

  document.getElementById('dialogue-reset-btn')?.addEventListener('click', () => {
    dialoguePlayer.isPlaying = false;
    dialoguePlayer.currentIdx = 0;
    AudioManager.stopAll(false);
    highlightDialogueRow(-1);
    document.getElementById('roleplay-banner').hidden = true;
    updateDialogueToolbar();
  });

  document.querySelectorAll('.speed-btn').forEach((btn) => {
    const val = parseFloat(btn.dataset.speed);
    btn.setAttribute('aria-pressed', String(val === state.speed));
    btn.addEventListener('click', () => {
      state.speed = val;
      saveState();
      document.querySelectorAll('.speed-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (AudioManager.el && !AudioManager.el.paused) AudioManager.el.playbackRate = state.speed;
    });
  });

  const hideBtn = document.getElementById('hide-text-btn');
  const syncHide = () => {
    if (hideBtn) {
      hideBtn.setAttribute('aria-pressed', String(state.hideText));
      hideBtn.textContent = state.hideText ? '👁 Show Text' : '🙈 Hide Text';
    }
    document.getElementById('dialogue-list')?.classList.toggle('is-text-hidden', state.hideText);
  };
  syncHide();
  hideBtn?.addEventListener('click', () => {
    state.hideText = !state.hideText;
    saveState();
    syncHide();
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === state.mode));
    btn.addEventListener('click', () => {
      dialoguePlayer.isPlaying = false;
      dialoguePlayer.currentIdx = 0;
      AudioManager.stopAll(false);
      document.getElementById('roleplay-banner').hidden = true;
      highlightDialogueRow(-1);
      state.mode = btn.dataset.mode;
      saveState();
      document.querySelectorAll('.mode-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderDialogueList();
    });
  });

  document.getElementById('rp-hear-btn')?.addEventListener('click', (e) => {
    const line = DIALOGUE_LINES[dialoguePlayer.currentIdx];
    if (!line) return;
    markLineHeard(dialoguePlayer.currentIdx);
    AudioManager._playInternal(line.file, e.currentTarget, state.speed);
  });

  document.getElementById('rp-next-btn')?.addEventListener('click', () => {
    markLineHeard(dialoguePlayer.currentIdx);
    dialoguePlayer.isPlaying = true;
    runDialogueStep(dialoguePlayer.currentIdx + 1);
  });
}

function renderQuiz() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  container.innerHTML = QUIZ_QUESTIONS.map((item, qIdx) => {
    const solved = state.quizSolved.includes(qIdx);
    const sel = quizSelected[qIdx];
    const fb = quizFeedback[qIdx];

    return `
      <div class="quiz-card" data-q="${qIdx}">
        <div class="quiz-head">
          <div class="quiz-q">${item.q}</div>
          <div class="btn-row">
            <button type="button" class="audio-btn quiz-listen-btn" data-audio="${item.audio}">🔊 Listen</button>
            <button type="button" class="audio-btn quiz-clue-btn" data-audio="${item.clue}">🎧 Clue (${item.clueLabel})</button>
          </div>
        </div>

        <div class="quiz-options">
          ${item.options.map((opt, oIdx) => {
            let cls = '';
            if (solved && oIdx === item.answer) cls = 'is-correct';
            else if (!solved && sel === oIdx) cls = fb === 'err' ? 'is-wrong' : 'is-selected';
            return `
              <button type="button" class="quiz-opt ${cls}" data-q="${qIdx}" data-opt="${oIdx}" ${solved ? 'disabled' : ''}>
                <span>${opt.label}</span>
                <span aria-hidden="true">🔊</span>
              </button>
            `;
          }).join('')}
        </div>

        <div class="quiz-action-bar">
          <div>
            ${solved ? '<span class="duo-feedback ok">✓ Correct!</span>' : fb === 'err' ? '<span class="duo-feedback err">Not quite — listen to the 🎧 Clue and try again!</span>' : ''}
          </div>
          ${solved ? '' : `<button type="button" class="btn-duo btn-duo-green quiz-check-btn" data-q="${qIdx}" ${sel === undefined ? 'disabled' : ''}>Check</button>`}
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.quiz-listen-btn, .quiz-clue-btn').forEach((btn) => {
    btn.addEventListener('click', () => AudioManager.playClip(btn.dataset.audio, btn, 1));
  });

  container.querySelectorAll('.quiz-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.dataset.q);
      const oIdx = Number(btn.dataset.opt);
      quizSelected[qIdx] = oIdx;
      quizFeedback[qIdx] = null;
      renderQuiz();
      const chosenBtn = container.querySelector(`.quiz-opt[data-q="${qIdx}"][data-opt="${oIdx}"]`);
      AudioManager.playClip(QUIZ_QUESTIONS[qIdx].options[oIdx].audio, chosenBtn, 1);
    });
  });

  container.querySelectorAll('.quiz-check-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qIdx = Number(btn.dataset.q);
      const sel = quizSelected[qIdx];
      if (sel === undefined) return;
      if (sel === QUIZ_QUESTIONS[qIdx].answer) {
        if (!state.quizSolved.includes(qIdx)) {
          state.quizSolved.push(qIdx);
          saveState();
        }
        quizFeedback[qIdx] = 'ok';
        renderQuiz();
        updateMasteryUI();
        announce('Correct answer');
      } else {
        quizFeedback[qIdx] = 'err';
        renderQuiz();
        announce('Not quite, try again');
      }
    });
  });

  const pill = document.getElementById('quiz-score-pill');
  if (pill) pill.textContent = `${state.quizSolved.length} / ${QUIZ_QUESTIONS.length}`;
}

/* ==========================================================================
   TAB 2: LANGUAGE BOX + LISTEN & PICK PICTURE + WORD-TILE SENTENCE BUILDER
   ========================================================================== */
function renderLanguageBox() {
  const lbGrid = document.getElementById('language-box-grid');
  if (!lbGrid) return;

  lbGrid.innerHTML = LANGUAGE_BOX_ITEMS.map((item) => `
    <button type="button" class="lb-row" data-audio="${item.file}">
      <span>
        <span class="lb-tag">${item.tag}</span>
        <span class="lb-sentence">${item.html}</span>
      </span>
      <span aria-hidden="true">🔊</span>
    </button>
  `).join('');

  lbGrid.querySelectorAll('.lb-row').forEach((btn) => {
    btn.addEventListener('click', () => AudioManager.playClip(btn.dataset.audio, btn, 1));
  });
}

function renderPicListen() {
  const stage = document.getElementById('pic-listen-stage');
  const pill = document.getElementById('pic-listen-pill');
  if (!stage) return;

  if (pill) pill.textContent = `${state.picListenSolved.length} / ${PIC_LISTEN_ROUNDS.length}`;

  if (picListenRound >= PIC_LISTEN_ROUNDS.length) {
    stage.innerHTML = `
      <div class="done-banner-box">
        <div>
          <strong>✓ 4 / 4 Pictures Matched!</strong>
          <div style="font-size: 0.82rem; color: var(--ink-muted);">Great listening. Now build the 4 sentences below!</div>
        </div>
        <button type="button" id="pic-listen-replay-all" class="audio-btn">↻ Practice Again</button>
      </div>
    `;
    document.getElementById('pic-listen-replay-all')?.addEventListener('click', () => {
      picListenRound = 0;
      picListenSelected = null;
      picListenState = 'idle';
      renderPicListen();
    });
    return;
  }

  const item = PIC_LISTEN_ROUNDS[picListenRound];
  const isOk = picListenState === 'ok';

  stage.innerHTML = `
    <div class="stage-top-row">
      <span class="round-label">Round ${picListenRound + 1} / ${PIC_LISTEN_ROUNDS.length}</span>
      <div class="btn-row">
        <button type="button" id="pl-play-btn" class="btn-duo btn-duo-blue">🔊 Play Sentence</button>
        <button type="button" id="pl-slow-btn" class="audio-btn">🐢 0.8x</button>
      </div>
    </div>

    <div class="pic-grid-3">
      ${item.choices.map((c, idx) => {
        let cls = '';
        if (isOk && idx === item.answer) cls = 'is-correct';
        else if (picListenState === 'err' && idx === picListenSelected) cls = 'is-wrong';
        else if (idx === picListenSelected) cls = 'is-selected';
        return `
          <button type="button" class="pic-choice-card ${cls}" data-idx="${idx}" ${isOk ? 'disabled' : ''}>
            <img src="assets/images/${c.img}" alt="${c.alt}">
            ${isOk && idx === item.answer ? `<span class="pic-caption">"${item.sentence}"</span>` : ''}
          </button>
        `;
      }).join('')}
    </div>

    <div class="quiz-action-bar">
      <div>
        ${isOk ? `<span class="duo-feedback ok">✓ Correct! "${item.sentence}"</span>` : picListenState === 'err' ? '<span class="duo-feedback err">Not quite — listen again and pick another picture!</span>' : ''}
      </div>
      ${isOk
        ? `<button type="button" id="pl-next-btn" class="btn-duo btn-duo-green">${picListenRound + 1 >= PIC_LISTEN_ROUNDS.length ? 'Finish Part A ✓' : 'Next Picture →'}</button>`
        : `<button type="button" id="pl-check-btn" class="btn-duo btn-duo-green" ${picListenSelected === null ? 'disabled' : ''}>Check</button>`
      }
    </div>
  `;

  document.getElementById('pl-play-btn')?.addEventListener('click', (e) => {
    AudioManager.playClip(item.audio, e.currentTarget, 1);
  });
  document.getElementById('pl-slow-btn')?.addEventListener('click', (e) => {
    AudioManager.playClip(item.audio, e.currentTarget, 0.8);
  });

  stage.querySelectorAll('.pic-choice-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      picListenSelected = Number(btn.dataset.idx);
      picListenState = 'idle';
      renderPicListen();
    });
  });

  document.getElementById('pl-check-btn')?.addEventListener('click', () => {
    if (picListenSelected === item.answer) {
      picListenState = 'ok';
      if (!state.picListenSolved.includes(picListenRound)) {
        state.picListenSolved.push(picListenRound);
        saveState();
      }
      renderPicListen();
      updateMasteryUI();
      announce('Correct picture');
    } else {
      picListenState = 'err';
      renderPicListen();
      announce('Not quite, listen again and try another picture');
    }
  });

  document.getElementById('pl-next-btn')?.addEventListener('click', () => {
    picListenRound++;
    picListenSelected = null;
    picListenState = 'idle';
    renderPicListen();
  });
}

function renderPicBuild() {
  const stage = document.getElementById('pic-build-stage');
  const pill = document.getElementById('pic-build-pill');
  if (!stage) return;

  if (pill) pill.textContent = `${state.picBuildSolved.length} / ${PIC_BUILD_ROUNDS.length}`;

  if (picBuildRound >= PIC_BUILD_ROUNDS.length) {
    stage.innerHTML = `
      <div class="done-banner-box">
        <div>
          <strong>✓ 4 / 4 Sentences Built!</strong>
          <div style="font-size: 0.82rem; color: var(--ink-muted);">You nailed likes, doesn't like, can, and can't!</div>
        </div>
        <button type="button" id="pic-build-replay-all" class="audio-btn">↻ Build Again</button>
      </div>
    `;
    document.getElementById('pic-build-replay-all')?.addEventListener('click', () => {
      picBuildRound = 0;
      picBuildTray = [];
      picBuildState = 'idle';
      renderPicBuild();
    });
    return;
  }

  const item = PIC_BUILD_ROUNDS[picBuildRound];
  const isOk = picBuildState === 'ok';

  stage.innerHTML = `
    <div class="stage-top-row">
      <span class="round-label">Sentence ${picBuildRound + 1} / ${PIC_BUILD_ROUNDS.length}</span>
      ${isOk ? `<button type="button" id="pb-replay-full" class="audio-btn">🔊 Replay Full Sentence</button>` : ''}
    </div>

    <div class="builder-layout">
      <div class="builder-pic-wrap">
        <img src="assets/images/${item.img}" alt="${item.alt}">
        <span class="intent-badge ${item.badgeClass}">${item.badgeText}</span>
      </div>

      <div class="builder-right">
        <div class="answer-tray" aria-label="Your sentence">
          ${picBuildTray.length === 0
            ? '<span class="tray-placeholder">Tap word tiles below in the right order...</span>'
            : picBuildTray.map((bankIdx, pos) => `
                <button type="button" class="tile-btn is-in-tray" data-tray-pos="${pos}" ${isOk ? 'disabled' : ''}>
                  ${item.bank[bankIdx]}
                </button>
              `).join('')
          }
        </div>

        <div class="tile-bank" aria-label="Word choices">
          ${item.bank.map((word, bankIdx) => {
            const used = picBuildTray.includes(bankIdx);
            return `
              <button type="button" class="tile-btn ${used ? 'is-ghost' : ''}" data-bank-idx="${bankIdx}" ${(used || isOk) ? 'disabled' : ''}>
                ${word}
              </button>
            `;
          }).join('')}
        </div>

        <div class="quiz-action-bar">
          <div>
            ${isOk
              ? `<span class="duo-feedback ok">✓ "${item.fullText}"</span>`
              : picBuildState === 'err'
                ? '<span class="duo-feedback err">Almost! Tap a tile to adjust the order and try again.</span>'
                : ''
            }
          </div>
          <div class="btn-row">
            ${(!isOk && picBuildTray.length > 0) ? '<button type="button" id="pb-clear-btn" class="audio-btn">Clear</button>' : ''}
            ${isOk
              ? `<button type="button" id="pb-next-btn" class="btn-duo btn-duo-green">${picBuildRound + 1 >= PIC_BUILD_ROUNDS.length ? 'Finish Part B ✓' : 'Next Sentence →'}</button>`
              : `<button type="button" id="pb-check-btn" class="btn-duo btn-duo-green" ${picBuildTray.length === 0 ? 'disabled' : ''}>Check</button>`
            }
          </div>
        </div>
      </div>
    </div>
  `;

  stage.querySelectorAll('[data-bank-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bIdx = Number(btn.dataset.bankIdx);
      const word = item.bank[bIdx];
      const clip = TILE_AUDIO[word];
      if (clip) AudioManager.playClip(clip, null, 1);
      picBuildTray.push(bIdx);
      picBuildState = 'idle';
      renderPicBuild();
    });
  });

  stage.querySelectorAll('[data-tray-pos]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pos = Number(btn.dataset.trayPos);
      const word = item.bank[picBuildTray[pos]];
      const clip = TILE_AUDIO[word];
      if (clip) AudioManager.playClip(clip, null, 1);
      picBuildTray.splice(pos, 1);
      picBuildState = 'idle';
      renderPicBuild();
    });
  });

  document.getElementById('pb-clear-btn')?.addEventListener('click', () => {
    picBuildTray = [];
    picBuildState = 'idle';
    renderPicBuild();
  });

  document.getElementById('pb-check-btn')?.addEventListener('click', () => {
    const built = picBuildTray.map((idx) => item.bank[idx]);
    const isMatch = built.length === item.answer.length && built.every((w, i) => w === item.answer[i]);
    if (isMatch) {
      picBuildState = 'ok';
      if (!state.picBuildSolved.includes(picBuildRound)) {
        state.picBuildSolved.push(picBuildRound);
        saveState();
      }
      renderPicBuild();
      updateMasteryUI();
      const replayBtn = document.getElementById('pb-replay-full');
      AudioManager.playClip(item.fullAudio, replayBtn, 1);
      announce(`Correct: ${item.fullText}`);
    } else {
      picBuildState = 'err';
      renderPicBuild();
      announce('Almost, adjust the tile order and try again');
    }
  });

  document.getElementById('pb-replay-full')?.addEventListener('click', (e) => {
    AudioManager.playClip(item.fullAudio, e.currentTarget, 1);
  });

  document.getElementById('pb-next-btn')?.addEventListener('click', () => {
    picBuildRound++;
    picBuildTray = [];
    picBuildState = 'idle';
    renderPicBuild();
  });
}

/* ==========================================================================
   TAB 3: PLAY vs. DO SPORTS CHALLENGE
   ========================================================================== */
const arcade = {
  deck: TEXTBOOK_SPORTS,
  isBonus: false,
  idx: 0,
  score: 0,
  streak: 0,
  answeredCurrent: false,
  missedCurrent: false
};

function renderArcadeCard() {
  const activeWrap = document.getElementById('arcade-active-wrap');
  const summaryWrap = document.getElementById('arcade-summary');
  if (!activeWrap || !summaryWrap) return;

  if (arcade.idx >= arcade.deck.length) {
    showArcadeSummary();
    return;
  }

  activeWrap.hidden = false;
  summaryWrap.hidden = true;
  arcade.answeredCurrent = false;
  arcade.missedCurrent = false;

  const card = arcade.deck[arcade.idx];
  const prefix = arcade.isBonus ? 'Bonus' : 'Card';
  document.getElementById('arcade-round-label').textContent = `${prefix} ${arcade.idx + 1} / ${arcade.deck.length}`;
  document.getElementById('arcade-streak-badge').textContent = `🔥 Streak: ${arcade.streak}`;
  document.getElementById('arcade-best-badge').textContent = `Best: ${state.arcadeBest}`;
  document.getElementById('arcade-icon').textContent = card.icon;
  document.getElementById('arcade-sport').textContent = card.name;
  document.getElementById('arcade-gloss').textContent = card.jp;

  document.getElementById('arcade-listen-btn').dataset.audio = `sport_${card.key}.m4a`;
  document.getElementById('btn-choose-play').disabled = false;
  document.getElementById('btn-choose-do').disabled = false;
  document.getElementById('arcade-feedback').hidden = true;
  document.getElementById('arcade-next-wrap').hidden = true;
}

function handleArcadeChoice(choice) {
  if (arcade.answeredCurrent || arcade.idx >= arcade.deck.length) return;
  const card = arcade.deck[arcade.idx];
  const fb = document.getElementById('arcade-feedback');

  if (choice !== card.ans) {
    arcade.missedCurrent = true;
    arcade.streak = 0;
    document.getElementById('arcade-streak-badge').textContent = '🔥 Streak: 0';
    if (choice === 'play') document.getElementById('btn-choose-play').disabled = true;
    if (choice === 'do') document.getElementById('btn-choose-do').disabled = true;

    fb.className = 'duo-feedback err';
    fb.textContent = 'Not quite — check the rule above and try again!';
    fb.hidden = false;
    announce(fb.textContent);
    return;
  }

  arcade.answeredCurrent = true;
  if (!arcade.missedCurrent) {
    arcade.score++;
    arcade.streak++;
    if (arcade.streak > state.arcadeBest) {
      state.arcadeBest = arcade.streak;
      saveState();
    }
  }

  document.getElementById('btn-choose-play').disabled = true;
  document.getElementById('btn-choose-do').disabled = true;
  document.getElementById('arcade-streak-badge').textContent = `🔥 Streak: ${arcade.streak}`;
  document.getElementById('arcade-best-badge').textContent = `Best: ${state.arcadeBest}`;

  fb.className = 'duo-feedback ok';
  fb.textContent = `✓ ${card.ans.toUpperCase()} ${card.name} — ${card.why}`;
  fb.hidden = false;

  const nextWrap = document.getElementById('arcade-next-wrap');
  const nextBtn = document.getElementById('arcade-next-btn');
  nextBtn.textContent = arcade.idx + 1 >= arcade.deck.length ? 'See Results →' : 'Next Card →';
  nextWrap.hidden = false;

  if (!arcade.isBonus) {
    const pill = document.getElementById('arcade-progress-pill');
    if (pill) pill.textContent = `${arcade.idx + 1} / ${TEXTBOOK_SPORTS.length}`;
  }

  AudioManager.playClip(`colloc_${card.key}.m4a`, null, 1);
  announce(fb.textContent);
}

function showArcadeSummary() {
  document.getElementById('arcade-active-wrap').hidden = true;
  const summary = document.getElementById('arcade-summary');
  summary.hidden = false;

  if (!arcade.isBonus) {
    state.arcadeCompleted = true;
    saveState();
    updateMasteryUI();
  }

  document.getElementById('arcade-summary-title').textContent = arcade.isBonus
    ? 'Bonus Round Complete!'
    : '10 / 10 Sports Complete!';
  document.getElementById('arcade-summary-score').textContent =
    `First-try score: ${arcade.score} / ${arcade.deck.length} · Best Streak: ${state.arcadeBest}`;

  document.getElementById('start-bonus-btn').hidden = arcade.isBonus;

  const allSports = [...TEXTBOOK_SPORTS, ...BONUS_SPORTS];
  const buildChips = (list) => list.map((s) => `
    <button type="button" class="audio-btn cheat-chip" data-audio="colloc_${s.key}.m4a">
      🔊 ${s.ans} ${s.name}
    </button>
  `).join('');

  document.getElementById('cheatsheet-play').innerHTML = buildChips(allSports.filter((s) => s.ans === 'play'));
  document.getElementById('cheatsheet-do').innerHTML = buildChips(allSports.filter((s) => s.ans === 'do'));

  summary.querySelectorAll('.cheat-chip').forEach((btn) => {
    btn.addEventListener('click', () => AudioManager.playClip(btn.dataset.audio, btn, 1));
  });
}

function startArcade(bonusMode = false) {
  arcade.isBonus = bonusMode;
  arcade.deck = bonusMode ? BONUS_SPORTS : TEXTBOOK_SPORTS;
  arcade.idx = 0;
  arcade.score = 0;
  arcade.streak = 0;
  if (!bonusMode) {
    const pill = document.getElementById('arcade-progress-pill');
    if (pill) pill.textContent = state.arcadeCompleted ? `10 / ${TEXTBOOK_SPORTS.length}` : `0 / ${TEXTBOOK_SPORTS.length}`;
  }
  renderArcadeCard();
}

function initPlayDoControls() {
  document.getElementById('arcade-listen-btn')?.addEventListener('click', (e) => {
    AudioManager.playClip(e.currentTarget.dataset.audio, e.currentTarget, 1);
  });
  document.getElementById('btn-choose-play')?.addEventListener('click', () => handleArcadeChoice('play'));
  document.getElementById('btn-choose-do')?.addEventListener('click', () => handleArcadeChoice('do'));
  document.getElementById('arcade-next-btn')?.addEventListener('click', () => {
    arcade.idx++;
    renderArcadeCard();
  });
  document.getElementById('start-bonus-btn')?.addEventListener('click', () => startArcade(true));
  document.getElementById('restart-arcade-btn')?.addEventListener('click', () => startArcade(false));

  document.getElementById('panel-playdo')?.addEventListener('keydown', (e) => {
    const activeWrap = document.getElementById('arcade-active-wrap');
    if (!activeWrap || activeWrap.hidden) return;
    if (!arcade.answeredCurrent) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); handleArcadeChoice('play'); }
      if (e.key === 'ArrowRight') { e.preventDefault(); handleArcadeChoice('do'); }
    }
  });
}

/* ==========================================================================
   TAB 4: SUBMIT 100% SCORE TO DAVID
   ========================================================================== */
function renderSubmitPanel() {
  const pct = getPercent();
  document.getElementById('submit-percent-badge').textContent = `${pct}%`;
  document.getElementById('mastery-bar-fill').style.inlineSize = `${pct}%`;

  const milestones = [
    {
      title: '1. Dialogue Check',
      sub: `${state.quizSolved.length} / ${QUIZ_QUESTIONS.length} questions`,
      done: state.quizSolved.length === QUIZ_QUESTIONS.length,
      tab: 'dialogue'
    },
    {
      title: '2. Listen & Pick Picture',
      sub: `${state.picListenSolved.length} / ${PIC_LISTEN_ROUNDS.length} pictures`,
      done: state.picListenSolved.length === PIC_LISTEN_ROUNDS.length,
      tab: 'likes'
    },
    {
      title: '3. Build Sentences',
      sub: `${state.picBuildSolved.length} / ${PIC_BUILD_ROUNDS.length} sentences`,
      done: state.picBuildSolved.length === PIC_BUILD_ROUNDS.length,
      tab: 'likes'
    },
    {
      title: '4. PLAY vs. DO Sports',
      sub: state.arcadeCompleted ? '10 / 10 complete' : 'Incomplete',
      done: state.arcadeCompleted,
      tab: 'playdo'
    }
  ];

  const grid = document.getElementById('milestone-grid');
  grid.innerHTML = milestones.map((m) => `
    <div class="milestone-card ${m.done ? 'is-complete' : ''}">
      <div>
        <div class="milestone-title">${m.done ? '✓' : '○'} ${m.title}</div>
        <div class="milestone-sub">${m.sub} · +25%</div>
      </div>
      ${m.done ? '' : `<button type="button" class="go-btn" data-go-tab="${m.tab}">Go →</button>`}
    </div>
  `).join('');

  grid.querySelectorAll('.go-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goTab));
  });

  const submitBtn = document.getElementById('submit-score-btn');
  const blocker = document.getElementById('submit-blocker-msg');
  if (pct < 100) {
    submitBtn.disabled = true;
    blocker.textContent = `Reach 100% above to unlock submission (currently ${pct}%).`;
    blocker.hidden = false;
  } else {
    submitBtn.disabled = false;
    blocker.hidden = true;
  }

  const receipt = document.getElementById('receipt-card');
  if (state.submission) {
    document.getElementById('receipt-meta').textContent =
      `${state.submission.name} (${state.submission.studentId}) · Score: 100% · ${state.submission.time}`;
    const shareEl = document.getElementById('receipt-share-line');
    if (state.submission.share) {
      shareEl.textContent = `Class sentence: "${state.submission.share}"`;
      shareEl.hidden = false;
    } else {
      shareEl.hidden = true;
    }
    receipt.hidden = false;
  } else {
    receipt.hidden = true;
  }
}

function initSubmitForm() {
  document.getElementById('submit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const blocker = document.getElementById('submit-blocker-msg');
    if (getPercent() < 100) {
      blocker.textContent = 'Finish all 4 sections to reach 100% first.';
      blocker.hidden = false;
      return;
    }

    const name = document.getElementById('student-name').value.trim();
    const studentId = document.getElementById('student-id').value.trim();
    const share = document.getElementById('student-share').value.trim();

    if (!name || !studentId) {
      blocker.textContent = 'Please enter both your Full Name and Student ID.';
      blocker.hidden = false;
      return;
    }

    blocker.hidden = true;
    state.submission = {
      name,
      studentId,
      share,
      score: '100%',
      time: new Date().toLocaleString()
    };
    saveState();
    renderSubmitPanel();
    updateMasteryUI();
    announce('Submitted 100% score to David');
  });

  document.getElementById('copy-receipt-btn')?.addEventListener('click', async () => {
    if (!state.submission) return;
    const status = document.getElementById('copy-receipt-status');
    const txt = `Unit 3: Free Time — 100% Submitted to David\nName: ${state.submission.name}\nID: ${state.submission.studentId}\nTime: ${state.submission.time}${state.submission.share ? `\nSentence: ${state.submission.share}` : ''}`;
    try {
      await navigator.clipboard.writeText(txt);
      status.textContent = '✓ Copied!';
      setTimeout(() => { status.textContent = ''; }, 3000);
    } catch {
      status.textContent = 'Copy manually above.';
    }
  });
}

function renderAll() {
  renderDialogueList();
  renderQuiz();
  renderLanguageBox();
  renderPicListen();
  renderPicBuild();
  startArcade(false);
  updateMasteryUI();
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndTabs();
  initDialogueControls();
  initPlayDoControls();
  initSubmitForm();
  renderAll();
});
