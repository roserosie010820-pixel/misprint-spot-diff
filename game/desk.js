'use strict';
/*
 * Misprint — desk surface.
 * Pointer, keyboard, loupe, overlays and every sheet the player
 * can open (pause, guide, collection, outcome). All coordinates
 * stay in plate space (W x H) however the pages are laid out.
 */

function plateCoords(page, event) {
  const bounds = page.querySelector('canvas').getBoundingClientRect();
  return [
    ((event.clientX - bounds.left) * W) / bounds.width,
    ((event.clientY - bounds.top) * H) / bounds.height,
  ];
}

for (const page of pages) {
  const loupe = document.createElement('canvas');
  loupe.className = 'lens';
  loupe.hidden = true;
  loupe.width = loupe.height = 300;
  page.append(loupe);
  page.addEventListener('pointermove', (e) => {
    point = plateCoords(page, e);
    aim();
  });
  page.addEventListener('pointerleave', () => {
    point = null;
    aim();
  });
  page.addEventListener('click', (e) => {
    if (e.button === 0) hit(...plateCoords(page, e));
  });
}

function toggleLoupe(on) {
  magnified = on;
  $('zoom').setAttribute('aria-pressed', String(on));
  if (on) point ??= [360, 265];
  aim();
}

function aim() {
  pages.forEach((page, n) => {
    const lens = page.querySelector('.lens');
    const cross = page.querySelector('.cursor');
    if (!cross) return;
    const live = point && !book.open && !round.ended;
    lens.hidden = !(live && magnified);
    cross.style.display = live ? '' : 'none';
    if (!live) return;
    const [x, y] = point;
    cross.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    if (magnified) {
      lens.style.left = (x / W) * 100 + '%';
      lens.style.top = (y / H) * 100 + '%';
      const c = lens.getContext('2d');
      c.fillStyle = '#142f2b';
      c.fillRect(0, 0, 300, 300);
      c.drawImage(canvases[n], x * 2 - 74, y * 2 - 74, 148, 148, 0, 0, 300, 300);
    }
  });
}

function cluePool(n) {
  const [bx, by] = round.plate.blocks[round.clue.id];
  const x = 60 + 120 * Math.floor(bx / 120);
  const y = 53 + 106 * Math.floor(by / 106);
  return (
    '<defs><mask id="pool' + n + '">' +
    '<rect width="720" height="530" fill="white"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="96"/></mask></defs>' +
    '<rect width="720" height="530" fill="#0d241e99" mask="url(#pool' + n + ')"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="96" stroke-dasharray="6 6" ' +
    'stroke="#fff3a1" stroke-width="3" fill="none"/>'
  );
}

function proofStamp(id) {
  const [x, y, size] = round.plate.blocks[id];
  const R = size + 12;
  const badge = R * 0.77;
  return (
    '<g transform="translate(' + x + ',' + y + ')"><g class="proof">' +
    '<circle r="' + R + '" stroke="#fff6cd" stroke-width="8" fill="none"/>' +
    '<circle r="' + R + '" stroke="#087961" stroke-width="5" fill="none"/>' +
    '<g transform="translate(' + badge + ' ' + -badge + ')">' +
    '<circle r="12" fill="#026953" stroke="#fff5cd" stroke-width="2"/>' +
    '<path d="M-5 0l3 4 7-8" stroke="white" stroke-width="3" ' +
    'stroke-linecap="round" stroke-linejoin="round" fill="none"/>' +
    '</g></g></g>'
  );
}

function overlay() {
  const cursor =
    '<g class="cursor" fill="none">' +
    '<circle r="10" stroke="#122c28" stroke-width="3"/>' +
    '<circle r="10" stroke="#fff4ce" stroke-width="1.8"/></g>';
  for (let n = 0; n < 2; n++) {
    let html = '';
    if (round.clue) html += cluePool(n);
    for (const id of round.found) html += proofStamp(id);
    pages[n].querySelector('svg').innerHTML = html + cursor;
  }
  aim();
}

function burst(x, y, bad) {
  for (const page of pages) {
    const svg = page.querySelector('svg');
    if (!bad) {
      const stamps = svg.querySelectorAll('.proof');
      stamps[stamps.length - 1]?.classList.add('stamp');
    }
    const g = document.createElementNS(svg.namespaceURI, 'g');
    g.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    g.innerHTML = bad
      ? '<path d="M-11 -11L11 11M-11 11L11 -11" stroke="#90251b" ' +
        'stroke-width="7" stroke-linecap="round"/>'
      : '<circle class="ripple" r="26" fill="none" stroke="#fff8d8" ' +
        'stroke-width="6"/>';
    svg.append(g);
    setTimeout(() => g.remove(), 460);
  }
}

let back;
let mode;

function sheet(title, text, buttons, kind = 'pause') {
  mode = kind;
  point = null;
  aim();
  const host = $('sheet');
  host.innerHTML =
    '<span class="label">MISPRINT &nbsp; / &nbsp; ' + serial(round.i) +
    '</span><h3 id="heading">' + title + '</h3>' + text +
    '<div class="tools"></div>';
  const tools = host.lastElementChild;
  buttons.forEach(([label, action], i) => {
    const el = document.createElement('button');
    el.textContent = label;
    el.className = i ? '' : 'primary';
    el.onclick = action;
    tools.append(el);
  });
  if (!book.open) book.showModal();
  book.scrollTop = 0;
  host.querySelector('.primary')?.focus({ preventScroll: true });
  back = kind === 'result' ? null : buttons[0][1];
}

function dismiss() {
  if (round.ended) {
    outcome();
    return;
  }
  book.close();
  round.last = performance.now();
  point = null;
  aim();
}

function pause() {
  if (book.open || round.ended) return;
  tick();
  if (round.ended) return;
  sheet(
    'Press paused',
    '<p>' + round.plate.name + ' · ' + round.errors.size +
      ' left to find</p>',
    [
      ['Resume', dismiss],
      ['Start over', () => openPlate(round.i, round.proof, round.study)],
    ],
  );
}

function plateButton(p, i) {
  const state = !unlocked(i)
    ? 'LOCKED'
    : record.scores[i]
      ? (record.mint[i] ? '★ ' : '') + record.scores[i] + ' PTS'
      : 'OPEN';
  return (
    '<button data-plate="' + i + '"' + (unlocked(i) ? '' : ' disabled') +
    '><small>' + serial(i) + ' · ' + state + '</small>' + p.name +
    '</button>'
  );
}

function collection() {
  if (!round.ended) tick();
  const grid = plates.map(plateButton).join('');
  sheet(
    'The collection',
    '<div class="plates">' + grid + '</div>' +
      '<p>Reprint a plate for a different set of errors. ' +
      'Opening another plate ends this attempt.</p>',
    [['Back', dismiss]],
    'collection',
  );
  for (const btn of book.querySelectorAll('[data-plate]')) {
    btn.onclick = () => {
      const i = Number(btn.dataset.plate);
      if (!record.scores[i]) return openPlate(i);
      const canvas = document.createElement('canvas');
      canvas.width = W * 2;
      canvas.height = H * 2;
      edition(i)(canvas, new Set());
      sheet(
        plates[i].name,
        '<img alt="Restored plate" src="' +
          canvas.toDataURL('image/jpeg', 0.89) + '">',
        [
          ['Collection', collection],
          ['Reprint', () => openPlate(i)],
        ],
        'print',
      );
    };
  }
}

function outcome() {
  const r = round;
  const win = r.success;
  const final = r.i === plates.length - 1;
  const next = win && !r.study && !final;
  const title = !win
    ? 'The ink dried'
    : r.study
      ? 'Study complete'
      : final
        ? 'The volume is complete'
        : r.plate.name;
  let intro;
  if (!win) {
    intro =
      r.errors.size +
      ' differences remain. Study the same proof without a timer, or try again.';
  } else if (r.study) {
    intro =
      'Practice does not change your record. Try this proof against ' +
      'the clock to unlock the next plate.';
  } else {
    intro =
      r.found.length + ' repairs · ' + r.misses + ' slips · ' +
      (2 - r.hints) + ' hints. ' +
      (r.misses === 0 && r.hints === 2
        ? 'Mint condition! 250 extra points.'
        : '');
  }
  const actions = [
    [
      next ? 'Next plate' : win && !r.study ? 'New edition' : 'Retry',
      () =>
        openPlate(
          next ? r.i + 1 : r.i,
          win && !r.study ? undefined : r.proof,
        ),
    ],
    ['Collection', collection],
  ];
  if (!win) actions.push(['Study', () => openPlate(r.i, r.proof, true)]);
  const scoreLine =
    win && !r.study
      ? r.points + ' pts  ·  Best ' + record.scores[r.i]
      : '';
  sheet(
    title,
    '<p>' + intro + '</p><p>' + scoreLine +
      (storage ? '' : ' · Local saving unavailable') + '</p>',
    actions,
    'result',
  );
}

book.oncancel = (e) => {
  e.preventDefault();
  back?.();
};

$('guide').onclick = () => {
  tick();
  if (round.ended) return;
  sheet(
    'The printer needs you',
    '<p>Restore the right print by clicking any mismatch on either page. ' +
      'Every three finds without a slip recover up to five seconds. ' +
      'A wrong mark costs four seconds.</p>' +
      '<p>Press H for a four-second search area, L for the twin loupe, ' +
      'or P to pause. Move with the arrow keys and press Enter to mark. ' +
      'Hold Shift for fine adjustments.</p>' +
      '<p>Finish without hints or misses to earn a gold star. ' +
      'Each second left is worth four points.</p>',
    [['Continue', dismiss]],
    'guide',
  );
};
$('pause').onclick = pause;
$('album').onclick = collection;
$('zoom').onclick = () => toggleLoupe(!magnified);
$('hint').onclick = hint;
$('audio').onclick = () => {
  record.audio = !record.audio;
  keep();
  display();
  ding([440, 660]);
};

const ARROWS = {
  arrowup: [0, -1],
  arrowdown: [0, 1],
  arrowleft: [-1, 0],
  arrowright: [1, 0],
};

addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const key = e.key.toLowerCase();
  if (book.open) {
    if (key === 'p' && !e.repeat && mode === 'pause') dismiss();
    return;
  }
  const step = ARROWS[key];
  if (step) {
    e.preventDefault();
    document.activeElement.blur();
    point ??= [360, 265];
    const stride = e.shiftKey ? 3 : 12;
    point = [
      Math.max(0, Math.min(W, point[0] + step[0] * stride)),
      Math.max(0, Math.min(H, point[1] + step[1] * stride)),
    ];
    aim();
    return;
  }
  if (e.repeat) return;
  if (key === 'enter' && point &&
      document.activeElement.tagName !== 'BUTTON') {
    e.preventDefault();
    hit(...point);
  }
  if (key === 'p' || key === 'escape') pause();
  if (key === 'h') hint();
  if (key === 'l') toggleLoupe(!magnified);
  if (key === 'c') collection();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});

openPlate(0);
setInterval(tick, 80);
