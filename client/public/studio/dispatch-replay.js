'use strict';
const toggle = document.getElementById('concept');
const archived = document.getElementById('original-photo');
const modern = document.getElementById('dispatch-photo');
toggle.addEventListener('click', () => {
  const original = toggle.getAttribute('aria-pressed') !== 'true';
  if (original && !archived.hasAttribute('src')) archived.src = 'crown.webp';
  toggle.setAttribute('aria-pressed', String(original));
  archived.hidden = !original;
  modern.hidden = original;
  document.getElementById('credit').hidden = original;
  document.getElementById('archive-credit').hidden = !original;
  document.getElementById('detail').hidden = original;
});
