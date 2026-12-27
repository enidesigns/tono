// The opening screen: rewrites one message in the chosen voice. The lines are written by hand,
// so this costs nothing to run and works before anyone types.
const LINES = {
  warm: {
    title: "We couldn't take your payment",
    body: "Our connection dropped, so it's not you. Nothing's left your account. Give it another go?",
    main: 'Try again',
    other: "I'll do it later"
  },
  professional: {
    title: 'Payment unsuccessful',
    body: 'Your payment could not be completed because the connection was lost. Your account has not been charged. Please try again.',
    main: 'Retry payment',
    other: 'Cancel'
  },
  direct: {
    title: 'Not paid',
    body: 'Connection lost. No charge.',
    main: 'Retry',
    other: 'Cancel'
  },
  detailed: {
    title: 'Your payment did not go through',
    body: 'The connection dropped before your payment reached the bank, so no money has left your account. The invoice is still open until Friday. Check your internet and try again.',
    main: 'Try the payment again',
    other: 'Go back to the invoice'
  }
};

const opening   = document.getElementById('step0');
const message   = document.getElementById('message');
const voiceMark = opening.querySelector('.voices-mark');

// Slides the coloured pill under the chosen voice.
function placeMark() {
  const label = opening.querySelector('.voices input:checked').parentElement;
  voiceMark.style.width = `${label.offsetWidth}px`;
  voiceMark.style.transform = `translateX(${label.offsetLeft}px)`;
}

// Swaps every line on the phone for the same line in the chosen voice.
function setVoice(voice, isFirst) {
  opening.dataset.voice = voice;
  const box = message.parentElement;
  box.style.height = `${box.offsetHeight}px`;
  let count = 0;
  message.querySelectorAll('[data-line]').forEach(line => {
    const text = LINES[voice][line.dataset.line];
    if (isFirst) { line.textContent = text; return; }
    line.replaceChildren(...text.split(' ').flatMap(word => {
      const span = document.createElement('span');
      span.className = 'word';
      span.style.setProperty('--n', count++);
      span.textContent = word;
      return [span, ' '];
    }));
  });
  box.style.height = `${message.offsetHeight}px`;
  placeMark();
}

opening.querySelectorAll('.voices input').forEach(input => {
  input.addEventListener('change', () => setVoice(input.value, false));
});

// Opens the form with the chosen voice already picked.
opening.querySelectorAll('[data-start]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector(`.tone-card[data-tone="${opening.dataset.voice}"]`).click();
    showStep(1);
    textarea.focus();
  });
});
document.getElementById('homeBtn').addEventListener('click', () => { location.href = '/'; });

// Browsers can remember the last choice after a refresh, so start from what is checked.
function settle() { setVoice(opening.querySelector('.voices input:checked').value, true); }
settle();
document.fonts?.ready.then(settle);
window.addEventListener('resize', () => { if (opening.classList.contains('active')) { message.parentElement.style.height = 'auto'; settle(); } });

// The React opening links here with the chosen voice in the address, so start on the form.
const chosen = new URLSearchParams(location.search).get('voice');
document.querySelector(`.tone-card[data-tone="${LINES[chosen] ? chosen : 'warm'}"]`).click();
showStep(1);
const typed = new URLSearchParams(location.search).get('product');
if (typed) { textarea.value = typed.slice(0, 200); textarea.dispatchEvent(new Event('input')); }
