const viewer = document.querySelector('#viewer');
const expand = document.querySelector('#expand');
expand.hidden = false;
function expanded() {
  return document.fullscreenElement === viewer || viewer.classList.contains('expanded');
}
function updateLabel() {
  expand.textContent = expanded() ? 'Przywróć rozmiar' : 'Powiększ mapę';
  expand.setAttribute('aria-expanded', String(expanded()));
}
expand.addEventListener('click', async () => {
  if (document.fullscreenElement === viewer) await document.exitFullscreen();
  else if (viewer.classList.contains('expanded')) viewer.classList.remove('expanded');
  else if (viewer.requestFullscreen) {
    try { await viewer.requestFullscreen(); }
    catch { viewer.classList.add('expanded'); }
  } else viewer.classList.add('expanded');
  updateLabel();
});
document.addEventListener('fullscreenchange', updateLabel);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && viewer.classList.contains('expanded')) {
    viewer.classList.remove('expanded');
    updateLabel();
    expand.focus();
  }
});
updateLabel();
