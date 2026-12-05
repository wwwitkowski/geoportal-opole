const viewer = document.querySelector('#viewer');
const toggle = document.querySelector('#expand');
const launcher = document.querySelector('#open-fullscreen');
toggle.hidden = false;
function expanded() {
  return document.fullscreenElement === viewer || viewer.classList.contains('expanded');
}
function updateLabel() {
  toggle.textContent = expanded() ? 'Exit fullscreen' : 'Fullscreen';
  toggle.setAttribute('aria-expanded', String(expanded()));
}
async function openViewer() {
  viewer.scrollIntoView({ block: 'start' });
  if (viewer.requestFullscreen) {
    try { await viewer.requestFullscreen(); }
    catch { viewer.classList.add('expanded'); }
  } else viewer.classList.add('expanded');
  updateLabel();
  toggle.focus();
}
launcher.addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openViewer();
});
toggle.addEventListener('click', async () => {
  if (document.fullscreenElement === viewer) await document.exitFullscreen();
  else if (viewer.classList.contains('expanded')) viewer.classList.remove('expanded');
  else return openViewer();
  updateLabel();
});
document.addEventListener('fullscreenchange', updateLabel);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && viewer.classList.contains('expanded')) {
    viewer.classList.remove('expanded');
    updateLabel();
    toggle.focus();
  }
});
document.querySelectorAll('[data-step]').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById(link.hash.slice(1)).open = true;
  });
});
updateLabel();
