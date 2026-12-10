// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// Project modal: each card's data-project matches a <template id="p-...">
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalTag = document.getElementById('modal-tag');
const modalContent = document.getElementById('modal-content');

function openProject(key) {
  const tpl = document.getElementById('p-' + key);
  if (!tpl) return;
  modalTitle.textContent = tpl.dataset.title;
  modalTag.innerHTML = tpl.dataset.tag;
  modalContent.replaceChildren(tpl.content.cloneNode(true));
  modal.showModal();
  modal.scrollTop = 0;
  history.replaceState(null, '', '#' + key);
}
document.querySelectorAll('[data-project]').forEach(card =>
  card.addEventListener('click', () => openProject(card.dataset.project))
);
modal.querySelector('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => history.replaceState(null, '', location.pathname + '#work'));

// Deep link: /#tvbc opens that project
const hash = location.hash.slice(1);
if (hash && document.getElementById('p-' + hash)) openProject(hash);

// Fade-in on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Tally: load the embed even if the widget script is slow
function loadTally() {
  if (typeof Tally !== 'undefined') { Tally.loadEmbeds(); return; }
  document.querySelectorAll('iframe[data-tally-src]:not([src])').forEach(f => { f.src = f.dataset.tallySrc; });
}
window.addEventListener('load', () => setTimeout(loadTally, 300));
