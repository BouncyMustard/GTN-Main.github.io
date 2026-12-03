const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const overdriveToggle = document.querySelector('.vibe-toggle');

function setOverdrive(enabled) {
  Slopstrap.setLevel(enabled ? 4 : 1);
  overdriveToggle.setAttribute('aria-pressed', String(enabled));
}

setOverdrive(!motionPreference.matches);
overdriveToggle.hidden = false;

overdriveToggle.addEventListener('click', () => {
  setOverdrive(overdriveToggle.getAttribute('aria-pressed') === 'false');
});

motionPreference.addEventListener('change', (event) => {
  setOverdrive(!event.matches);
});
