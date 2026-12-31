const $ = (id) => document.getElementById(id);
const anthem = $('anthem');

// A ?teszt=15 paraméter 15 másodperces próba-visszaszámlálást indít.
const test = Number(new URLSearchParams(location.search).get('teszt'));
const target = test > 0 ? new Date(Date.now() + test * 1000) : new Date(2027, 0, 1);

let audio = null;
let lastSecond = null;
let celebrated = remaining(new Date(), target).seconds === 0;

function beep(frequency) {
  if (!audio) return;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.3, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.2);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.2);
}

async function keepAwake() {
  try {
    await navigator.wakeLock.request('screen');
  } catch {
    // Nem támogatott vagy elutasított: a kijelzőt kézzel kell ébren tartani.
  }
}

// A böngésző csak koppintás után enged hangot, ezért itt oldjuk fel mindkét hangforrást.
function enableSound() {
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  audio = new (window.AudioContext || window.webkitAudioContext)();
  beep(880);
  anthem.muted = true;
  anthem.play().then(() => {
    anthem.pause();
    anthem.currentTime = 0;
    anthem.muted = false;
    $('sound').hidden = true;
    $('hint').textContent = 'Hang bekapcsolva ✅ Hagyd nyitva ezt az oldalt, feltekert hangerővel.';
  }).catch(() => {
    $('hint').textContent = 'A hangot nem sikerült bekapcsolni, koppints újra.';
  });
  keepAwake();
}

function fireworks() {
  const colors = ['#ffd000', '#ff4d4d', '#3ddc84', '#4da3ff', '#ff7ad9'];
  const x = 10 + Math.random() * 80;
  const y = 10 + Math.random() * 60;
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 24; i++) {
    const spark = document.createElement('span');
    const angle = (i / 24) * 2 * Math.PI;
    spark.className = 'spark';
    spark.style.cssText = `left:${x}vw;top:${y}vh;background:${color};--x:${Math.cos(angle) * 110}px;--y:${Math.sin(angle) * 110}px`;
    spark.addEventListener('animationend', () => spark.remove());
    document.body.append(spark);
  }
}

function showGreeting() {
  $('title').textContent = '🎆 Boldog új évet! 🎆';
  $('clock').textContent = '2027';
  $('clock').classList.remove('final');
  $('flag').hidden = false;
  setInterval(fireworks, 600);
}

function playAnthem() {
  anthem.currentTime = 0;
  anthem.play().then(() => {
    $('sound').hidden = true;
    $('hint').textContent = 'Himnusz';
  }).catch(() => {
    $('sound').hidden = false;
    $('sound').textContent = '🎵 Himnusz indítása';
    $('hint').textContent = 'Koppints a gombra a Himnuszhoz.';
  });
}

function tick() {
  if (celebrated) return;
  const { seconds, text } = remaining(new Date(), target);
  if (seconds === 0) {
    celebrated = true;
    showGreeting();
    playAnthem();
    return;
  }
  const final = seconds <= 60;
  $('clock').textContent = final ? seconds : text;
  $('clock').classList.toggle('final', final);
  if (seconds <= 10 && seconds !== lastSecond) beep(660);
  lastSecond = seconds;
}

$('sound').addEventListener('click', () => (celebrated ? playAnthem() : enableSound()));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && audio) {
    audio.resume();
    keepAwake();
  }
});

if (celebrated) {
  showGreeting();
  $('sound').textContent = '🎵 Himnusz indítása';
  $('hint').textContent = '';
} else {
  tick();
  setInterval(tick, 200);
}
