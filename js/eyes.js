// The Tono name, drawn so that its two o's are eyes. Every [data-eyes] element gets a copy.
// The expression comes from the voice on <body>, or from a mood such as "reading" or "sorry".
const Eyes = (() => {
  const copies = [];
  const isStill = matchMedia('(prefers-reduced-motion: reduce)');
  const CENTRES = [204, 558];

  function eye(centre, id) {
    return `<g class="eye">
      <circle class="eye-ring" cx="${centre}" cy="140" r="82"/>
      <circle cx="${centre}" cy="140" r="53" fill="#fff"/>
      <g clip-path="url(#${id})">
        <g class="pupil"><circle cx="${centre}" cy="140" r="26" fill="#161618"/></g>
        <circle class="lid-low" cx="${centre}" cy="312" r="102"/>
        <rect class="lid-top" x="${centre - 60}" y="-46" width="120" height="112"/>
      </g>
    </g>`;
  }

  // Draws the word into an element.
  function draw(host, index) {
    const ids = CENTRES.map((_, side) => `eye-${index}-${side}`);
    host.innerHTML = `<svg viewBox="14 12 628 212" aria-hidden="true">
      <defs>${CENTRES.map((centre, side) => `<clipPath id="${ids[side]}"><circle cx="${centre}" cy="140" r="53.5"/></clipPath>`).join('')}</defs>
      <g class="eye-letters"><path d="M57 14V166Q57 201 92 201H110M16 79H110"/><path d="M333 58V222M333 79H387M333 222V133a54 54 0 0 1 108 0V222"/></g>
      ${eye(CENTRES[0], ids[0])}${eye(CENTRES[1], ids[1])}
    </svg>`;
    copies.push({ svg: host.firstElementChild, pupils: [...host.querySelectorAll('.pupil')] });
  }

  // Turns every visible pair of eyes toward a point on the screen.
  function lookAt(left, top) {
    copies.forEach(({ svg, pupils }) => {
      const box = svg.getBoundingClientRect();
      if (!box.width) return;
      const scale = box.width / 628;
      pupils.forEach((pupil, side) => {
        const across = left - box.left - (CENTRES[side] - 14) * scale;
        const down = top - box.top - 128 * scale;
        const distance = Math.hypot(across, down) || 1;
        const reach = Math.min(21, distance / scale / 7);
        pupil.style.transform = `translate(${across / distance * reach}px, ${down / distance * reach}px)`;
      });
    });
  }

  // "reading" while Tono writes, "sorry" when something failed, or nothing for the voice's own look.
  function setMood(mood) {
    if (mood) document.body.dataset.mood = mood;
    else delete document.body.dataset.mood;
  }

  // Blinks at uneven gaps, the way people do.
  function blink() {
    if (!isStill.matches && !document.hidden) {
      document.body.classList.add('is-blinking');
      setTimeout(() => document.body.classList.remove('is-blinking'), 130);
    }
    setTimeout(blink, 2400 + Math.random() * 3600);
  }

  document.querySelectorAll('[data-eyes]').forEach(draw);
  document.addEventListener('pointermove', event => lookAt(event.clientX, event.clientY), { passive: true });
  document.addEventListener('pointerdown', event => lookAt(event.clientX, event.clientY), { passive: true });
  setTimeout(blink, 1800);

  return { lookAt, setMood };
})();
