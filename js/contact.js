// ***** Kontaktformular *******
const kontaktForm = document.querySelector('.contact-form');

if (kontaktForm) {
  kontaktForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const navn   = kontaktForm.querySelector('#navn').value.trim();
    const email  = kontaktForm.querySelector('#email').value.trim();
    const besked = kontaktForm.querySelector('#besked').value.trim();

    if (!navn || !email || !besked) {
      showFormMessage('Udfyld venligst navn, e-mail og besked.', 'error');
      return;
    }

    kontaktForm.reset();
    showFormMessage('Tak for din besked! Jeg vender tilbage hurtigst muligt.', 'success');
  });
}

function showFormMessage(tekst, type) {
  const existing = document.querySelector('.form-message');
  if (existing) existing.remove();

  const msg = document.createElement('p');
  msg.className = 'form-message form-message--' + type;
  msg.textContent = tekst;
  kontaktForm.insertAdjacentElement('afterend', msg);
}
