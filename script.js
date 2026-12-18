{
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const form = document.getElementById('form');
  if (form) {
    const note = document.getElementById('f-note');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('f-name').value.trim();
      const contact = document.getElementById('f-contact').value.trim();
      const topic = document.getElementById('f-topic').value;
      const msg = document.getElementById('f-msg').value.trim();
      if (!name || !contact || !msg) {
        note.textContent = 'Uzupełnij imię i nazwisko, dane kontaktowe i treść wiadomości.';
        note.classList.add('on');
        return;
      }
      const body = msg + '\n\n' + name + '\n' + contact;
      const href = 'mailto:jaceklubas@instytutpl.pl?subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
      note.textContent = 'Otwieramy program pocztowy z gotową wiadomością. Jeśli się nie otworzy, napisz na jaceklubas@instytutpl.pl lub zadzwoń: 501 580 901.';
      note.classList.add('on');
      window.location.href = href;
    });
  }
}
