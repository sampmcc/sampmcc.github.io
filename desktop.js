// Drag a desktop icon into the trash. Every icon is still an ordinary link,
// so the page works the same without this script, by keyboard and by touch.
const bin = document.querySelector('.bin');
const count = document.getElementById('count');
const note = document.querySelector('.note');
const said = document.getElementById('said');
const restore = document.getElementById('restore');
const icons = [...document.querySelectorAll('.icons a')];
const hint = said.textContent;
let trashed = 0;

if (matchMedia('(hover:hover) and (pointer:fine)').matches) note.hidden = false;

function overBin(el) {
  const a = el.getBoundingClientRect(), b = bin.getBoundingClientRect();
  const x = a.left + a.width / 2, y = a.top + a.height / 2;
  return x > b.left && x < b.right && y > b.top && y < b.bottom;
}

function update() {
  count.textContent = trashed + 1;           // the dissertation is always in there
  restore.hidden = !trashed;
}

for (const icon of icons) {
  let start = null, moved = false;
  icon.draggable = false;
  icon.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' || e.button) return;
    start = [e.clientX, e.clientY]; moved = false; icon.setPointerCapture(e.pointerId);
  });
  icon.addEventListener('pointermove', e => {
    if (!start) return;
    const dx = e.clientX - start[0], dy = e.clientY - start[1];
    if (!moved && Math.hypot(dx, dy) < 6) return;
    if (!moved) { moved = true; icon.classList.add('held'); }
    icon.style.transform = `translate(${dx}px,${dy}px)`;
    bin.classList.toggle('over', overBin(icon));
  });
  const drop = () => {
    if (!start) return;
    start = null;
    if (!moved) return;
    if (overBin(icon)) {
      icon.classList.add('gone'); trashed++;
      said.textContent = `“${icon.textContent.trim()}” is in the trash.`;
      update();
    }
    icon.classList.remove('held'); icon.style.transform = ''; bin.classList.remove('over');
  };
  icon.addEventListener('pointerup', drop);
  icon.addEventListener('pointercancel', drop);
  icon.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } });
}

restore.addEventListener('click', () => {
  icons.forEach(i => i.classList.remove('gone'));
  trashed = 0; said.textContent = hint; update();
});
