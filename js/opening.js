// The opening: one message in four voices, then the same voice across three app screens.
// The lines are written by hand, so this costs nothing to run.
const VOICES = {
  warm: {
    size: 76,
    say: "We couldn’t take your payment. It’s not you, our connection dropped. Give it another go?",
    error:  { title: "We couldn’t take your payment", body: "Our connection dropped, so it’s not you. Nothing’s left your account.", main: 'Try again', other: "I'll do it later" },
    empty:  { title: 'No clients yet', body: "Add your first one and we’ll keep their details safe here for you.", main: 'Add a client' },
    remove: { title: 'Want to delete this invoice?', body: "You won’t be able to get it back, so take a second to be sure.", main: 'Delete it', other: 'Keep it' }
  },
  professional: {
    size: 66,
    say: 'Your payment could not be completed. Your account has not been charged. Please try again.',
    error:  { title: 'Payment unsuccessful', body: 'Your payment could not be completed. Your account has not been charged.', main: 'Retry payment', other: 'Cancel' },
    empty:  { title: 'Your client list is empty', body: 'Clients you add will be listed here with their contact details.', main: 'Add client' },
    remove: { title: 'Delete this invoice?', body: 'The invoice will be permanently deleted and cannot be recovered.', main: 'Delete invoice', other: 'Cancel' }
  },
  direct: {
    size: 230,
    say: 'Not paid. Retry.',
    error:  { title: 'Not paid', body: 'Connection lost. No charge.', main: 'Retry', other: 'Cancel' },
    empty:  { title: 'No clients', body: 'Add one to start.', main: 'Add' },
    remove: { title: 'Delete invoice?', body: 'This is permanent.', main: 'Delete', other: 'Keep' }
  },
  detailed: {
    size: 50,
    say: 'The connection dropped before your payment reached the bank, so no money has left your account. The invoice is still open until Friday. Check your internet and try again.',
    error:  { title: 'Your payment did not go through', body: 'The connection dropped before it reached the bank, so no money has left your account. The invoice is still open.', main: 'Try the payment again', other: 'Go back to the invoice' },
    empty:  { title: 'You have not added any clients', body: 'Each client you add appears here with their contact details and every invoice you have sent them.', main: 'Add your first client' },
    remove: { title: 'Delete invoice 014 for good?', body: "It will be removed from your records and your reports. Bisi’s Studio keeps the copy you emailed.", main: 'Delete the invoice', other: 'Keep the invoice' }
  }
};

const opening = document.getElementById('step0');
const say = document.getElementById('say');

// Finds the biggest text size that fits the space, up to the voice's own size.
function fitSay() {
  if (!opening.classList.contains('active')) return;
  let low = 16, high = VOICES[document.body.dataset.voice].size * Math.max(1, innerWidth / 1374);
  const doesFit = size => {
    say.style.fontSize = `${size}px`;
    return say.scrollHeight <= say.parentElement.clientHeight && say.scrollWidth <= say.clientWidth;
  };
  if (doesFit(high)) return;
  while (high - low > 1) {
    const middle = (low + high) / 2;
    if (doesFit(middle)) low = middle; else high = middle;
  }
  doesFit(low);
}

// Puts text on the page word by word, so each word can come into focus.
function writeWords(element, text) {
  element.replaceChildren(...text.split(' ').flatMap((word, index) => {
    const span = document.createElement('span');
    span.className = 'word';
    span.style.setProperty('--n', index);
    span.textContent = word;
    return [span, ' '];
  }));
}

// Changes the voice everywhere: colours, eyes, message, app screens and the form's choice.
function setVoice(voice) {
  document.body.dataset.voice = voice;
  writeWords(say, VOICES[voice].say);
  document.querySelectorAll('[data-screen]').forEach(screen => {
    const lines = VOICES[voice][screen.dataset.screen];
    screen.querySelectorAll('[data-line]').forEach(line => writeWords(line, lines[line.dataset.line]));
  });
  opening.querySelector(`input[value="${voice}"]`).checked = true;
  fitSay();
}

opening.querySelectorAll('.voices input').forEach(input => {
  input.addEventListener('change', () => setVoice(input.value));
});

// The form's tone cards change the voice too, so the page and eyes always match the choice.
document.querySelectorAll('.tone-card').forEach(card => {
  card.addEventListener('click', () => setVoice(card.dataset.tone));
});

// Opens the form with the chosen voice already picked.
document.querySelectorAll('[data-start]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector(`.tone-card[data-tone="${document.body.dataset.voice}"]`).click();
    showStep(1);
    textarea.focus({ preventScroll: true });
    watchTyping();
  });
});
document.getElementById('homeBtn').addEventListener('click', () => { showStep(0); fitSay(); });

// The eyes follow the words as they are typed.
function watchTyping() {
  const box = textarea.getBoundingClientRect();
  Eyes.lookAt(box.left + 24 + (textarea.value.length * 9) % (box.width - 48), box.top + 40);
}
textarea.addEventListener('input', watchTyping);

setVoice(opening.querySelector('.voices input:checked').value);
document.fonts?.ready.then(fitSay);
window.addEventListener('resize', fitSay);
