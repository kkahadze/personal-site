const music = new Audio("/paliashvili.m4a");
music.loop = true;

// Carry the position across pages within this tab, but restart on reload.
const key = "paliashvili-position";
try {
  const position = Number(sessionStorage.getItem(key));
  sessionStorage.removeItem(key);
  if (document.referrer.startsWith(location.origin + "/") &&
      performance.getEntriesByType("navigation")[0]?.type === "navigate" &&
      position > 0) music.currentTime = position;
} catch { /* Storage may be disabled. */ }

const gestures = ["pointerdown", "touchend", "keydown", "click"];
function start() {
  music.play().then(() => {
    for (const event of gestures) window.removeEventListener(event, start, true);
  }).catch(() => {
    // Audible autoplay can require a user gesture.
    for (const event of gestures) window.addEventListener(event, start, true);
  });
}
start();
window.addEventListener("pagehide", () => {
  music.pause();
  try { sessionStorage.setItem(key, String(music.currentTime)); } catch {}
});
window.addEventListener("pageshow", event => {
  if (event.persisted) start();
});
