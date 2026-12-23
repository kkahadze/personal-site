// The 25-second fade is encoded in the clip so it also works on mobile.
const music = new Audio("/paliashvili-25.m4a");
const key = "paliashvili-25-position";
const gestures = ["pointerdown", "touchend", "keydown", "click"];

function start() {
  music.play().then(() => {
    for (const event of gestures) window.removeEventListener(event, start, true);
  }).catch(() => {
    // Audible autoplay can require a user gesture.
    for (const event of gestures) window.addEventListener(event, start, true);
  });
}

let finished = false;
function resume(internal) {
  finished = false;
  let position = null;
  try {
    if (internal) position = sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
  } catch { /* Storage may be disabled. */ }
  if (position === "finished") { finished = true; return; }
  music.currentTime = Number(position) || 0;
  start();
}

const navigation = performance.getEntriesByType("navigation")[0]?.type;
resume(navigation === "back_forward" ||
  (navigation === "navigate" && document.referrer.startsWith(location.origin + "/")));

window.addEventListener("pagehide", () => {
  music.pause();
  try {
    sessionStorage.setItem(key, finished || music.ended || music.currentTime >= 25
      ? "finished" : String(music.currentTime));
  } catch { /* Storage may be disabled. */ }
});
window.addEventListener("pageshow", event => {
  if (event.persisted) resume(true);
});
