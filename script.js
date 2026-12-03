// Dynamic copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Dual personality theme switcher: DARK_PASSENGER <-> DAYLIGHT_MASK
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const modeIcon = document.getElementById('modeIcon');
const modeLabel = document.getElementById('modeLabel');

function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('yungsander_theme', theme);

  if (theme === 'aero') {
    modeIcon.textContent = '🫧';
    modeLabel.textContent = 'DAYLIGHT_MASK';
  } else {
    modeIcon.textContent = '👁️';
    modeLabel.textContent = 'DARK_PASSENGER';
  }
}

const savedTheme = localStorage.getItem('yungsander_theme') || 'horror';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  applyTheme(current === 'horror' ? 'aero' : 'horror');
});

// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Copy GitHub handle to clipboard
const copyHandleBtn = document.getElementById('copyHandleBtn');
const copyFeedback = document.getElementById('copyFeedback');

copyHandleBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('yungsander');
    copyFeedback.textContent = '[+] SUBJECT "yungsander" COPIED TO CLIPBOARD.';
    setTimeout(() => (copyFeedback.textContent = ''), 3000);
  } catch {
    copyFeedback.textContent = '[!] COPY_ERROR: yungsander';
  }
});