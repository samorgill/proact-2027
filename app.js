import {
  chapters,
  clientTiers,
  deliveryMethod,
  diamond,
  events,
  journey,
  methodology,
  metrics,
  partners,
  pillars,
  proactPrinciples,
  roadmap,
  samKeynote,
  serviceAreas,
  vision,
} from './content.js';

const app = document.querySelector('#app');
const count = chapters.length;
const pad = (n) => String(n).padStart(2, '0');
const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const logo =
  '<span class="brand"><img src="assets/proact-logo.png" alt="ProACT Partnership" width="600" height="155"></span>';
const arrow = '<span aria-hidden="true">↗</span>';
const frontier = {
  partners: { items: partners, caption: 'Overseas partnerships' },
  events: { items: events, caption: 'ProACT Events objectives' },
  methodology: { items: methodology, caption: 'The ProACT Way methodology', services: serviceAreas },
  diamond: { items: diamond, caption: 'Proposed Diamond client service', tiers: clientTiers },
};
const selected = new Map();
let mode = 'home';
let index = 0;
let controls = true;
let notes = false;
let started = Date.now();

function header() {
  return `<header class="topbar"><button class="brand-button" data-action="home" aria-label="Go to the home page">${logo}</button>
    <nav aria-label="Main navigation">
      <button data-action="explore" ${mode === 'explore' ? 'aria-current="page"' : ''}>Explore the vision</button>
      <button class="nav-present" data-action="present">Presentation mode ${arrow}</button>
    </nav></header>`;
}

function footer() {
  return `<footer><span>© PROACT PARTNERSHIP</span><span>INTERNAL STRATEGIC VISION · ${vision.year}</span>
    <button data-action="home">BACK TO THE BEGINNING <span aria-hidden="true">↑</span></button></footer>`;
}

function home() {
  const chapterLinks = Object.keys(frontier)
    .map((kind) => {
      const chapterIndex = chapters.findIndex((chapter) => chapter.kind === kind);
      return `<button data-chapter="${chapterIndex}"><strong>${chapters[chapterIndex].title}</strong>${arrow}</button>`;
    })
    .join('');
  return `${header()}<main>
    <section class="hero">
      <div class="hero-photo" aria-hidden="true"></div>
      <div class="hero-copy">
        <div class="eyebrow"><span></span> THE ${vision.year} STRATEGIC VISION</div>
        <h1>${vision.title}<span>.</span></h1>
        <p class="hero-theme">${vision.theme}</p>
        <p class="hero-intro">${vision.introduction}</p>
        <div class="hero-actions">
          <button class="button primary" data-action="present">Begin the presentation ${arrow}</button>
          <button class="text-link" data-action="explore">Explore the vision <span aria-hidden="true">↓</span></button>
        </div>
      </div>
    </section>
    <section class="intro">
      <div class="eyebrow"><span></span> OUR AMBITION</div>
      <h2>The first call<br><em>when life crosses borders.</em></h2>
      <p>${vision.statement}</p>
    </section>
    <section class="chapter-preview" aria-labelledby="strategy-anchors">
      <h2 id="strategy-anchors">How we’ll get there</h2>
      <div class="preview-grid">${chapterLinks}</div>
    </section>
  </main>${footer()}`;
}

function selectionButtons(key, labels) {
  const activeIndex = selected.get(key) ?? 0;
  return labels
    .map(
      (label, i) =>
        `<button type="button" data-selection="${key}" data-option="${i}" aria-pressed="${i === activeIndex}">${label}</button>`,
    )
    .join('');
}

function detailPanel(label, description, example = '') {
  return `<div class="selection" aria-live="polite"><h3>${label}</h3><p>${description}</p>
    ${example ? `<p><strong>In practice.</strong> ${example}</p>` : ''}</div>`;
}

function commitments(items, label) {
  return `<ul class="commitments" aria-label="${label}">${items
    .map(({ title, description }) => `<li><h3>${title}</h3><p>${description}</p></li>`)
    .join('')}</ul>`;
}

function keynoteQuote(kind, exploreMode) {
  const quote = samKeynote[kind];
  if (!quote?.line) return '';
  const attribution = exploreMode ? `<a href="${quote.source}">ProACT Sam Says</a>` : 'ProACT Sam Says';
  return `<figure class="keynote-quote"><blockquote cite="${quote.source}">${escape(quote.line)}</blockquote><figcaption>${attribution}</figcaption></figure>`;
}

function keynoteRemarks(kind) {
  const keynote = samKeynote[kind];
  if (!keynote) return '';
  return `<section class="keynote-remarks" aria-label="Suggested words for Sam">
    <h4>Suggested words for Sam</h4>
    ${keynote.remarks.map((paragraph) => `<p>${escape(paragraph)}</p>`).join('')}
    ${keynote.cue ? `<p class="stage-cue"><strong>Delivery cue.</strong> ${escape(keynote.cue)}</p>` : ''}
  </section>`;
}

function chapterFeature(kind) {
  const activeIndex = selected.get(kind) ?? 0;
  const feature = frontier[kind];
  if (feature) {
    const { items, caption, services, tiers } = feature;
    const active = items[activeIndex];
    return `<div class="interactive feature" data-feature="${kind}">
      ${tiers ? `<ul class="client-tiers" aria-label="Proposed client tiers">${tiers.map((tier) => `<li>${tier}</li>`).join('')}</ul>` : ''}
      <div class="feature-tabs" role="group" aria-label="${caption}">${selectionButtons(
        kind,
        items.map((item) => item.label),
      )}</div>
      ${detailPanel(active.title, active.description)}
      ${services ? `<ul class="service-areas" aria-label="Service areas">${services.map((service) => `<li>${service}</li>`).join('')}</ul>` : ''}
    </div>`;
  }
  switch (kind) {
    case 'mission':
      return commitments(deliveryMethod, 'How we deliver the ProACT mission');
    case 'standards':
      return commitments(proactPrinciples, 'The ProACT Way principles');
    case 'pillars': {
      const [label, description, example] = pillars[activeIndex];
      return `<div class="interactive pillars" data-feature="${kind}"><div class="pillar-list" role="group" aria-label="Strategic pillars">${selectionButtons(
        kind,
        pillars.map((pillar) => pillar[0]),
      )}</div>${detailPanel(label, description, example)}</div>`;
    }
    case 'roadmap': {
      const [quarter, title, priorities] = roadmap[activeIndex];
      return `<div class="interactive roadmap" data-feature="${kind}"><div class="quarter-tabs" role="group" aria-label="Roadmap quarters">${selectionButtons(
        kind,
        roadmap.map((row) => row[0]),
      )}</div>
        <div class="quarter-content" aria-live="polite"><span class="overline">PROPOSED · ${quarter} ${vision.year}</span><h3>${title}</h3><ul>${priorities.map((item) => `<li>${item}</li>`).join('')}</ul></div></div>`;
    }
    case 'journey':
      return `<div class="journey" data-feature="${kind}"><div class="journey-track" role="group" aria-label="Client journey stages">${selectionButtons(
        kind,
        journey.map(
          (stage, i) => `<span class="sr-only">${stage}</span><span aria-hidden="true">${pad(i + 1)}</span>`,
        ),
      )}</div><p aria-live="polite">${journey[activeIndex]}</p></div>`;
    case 'metrics':
      return `<ul class="metrics">${metrics.map((metric) => `<li>${metric.name}</li>`).join('')}</ul>`;
    case 'formula':
      return '<div class="formula">Expertise <i>+</i> People <i>+</i> Relationships <i>+</i> Technology <i>+</i> Commercial Focus</div>';
    case 'vision':
      return '<div class="concepts"><span>PROACT EXPATRIATE ADVICE</span><span>LOCAL SPECIALISTS</span><span>RECIPROCAL REFERRALS</span></div>';
    case 'together':
      return '<div class="connected" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><b>ONE PROACT</b></div>';
    case 'digital':
      return '<div class="comparison"><div><small>DISCONNECTED PROCESS</small><p>Repeat the same updates. Search several places for the latest information.</p></div><span aria-hidden="true">→</span><div><small>SHARED WORKFLOW</small><p>Find the status and next action in one place. Spend more time with clients.</p></div></div>';
    case 'closing':
      return `<div class="concepts closing-signoff"><span>One ProACT.</span><span>${vision.title}.</span><span>${vision.year}.</span></div>`;
    default:
      return '';
  }
}

function chapter(scene, chapterIndex, exploreMode = false) {
  const heading = escape(scene.headline).replaceAll('\n', '<br>');
  return `<section class="story-section kind-${scene.kind} ${exploreMode ? 'explore-section' : ''}" id="chapter-${chapterIndex + 1}" aria-labelledby="scene-${chapterIndex + 1}">
    <div class="story-meta"><span>${pad(chapterIndex + 1)} / ${count}</span><span>${scene.kicker}</span><span>${scene.status.toUpperCase()}</span></div>
    <div class="story-main"><div class="story-index">${pad(chapterIndex + 1)} <span>${scene.title.toUpperCase()}</span></div>
      <h2 id="scene-${chapterIndex + 1}" tabindex="-1">${heading}</h2><p class="story-lead">${scene.body}</p>
      ${chapterFeature(scene.kind)}
      ${keynoteQuote(scene.kind, exploreMode)}
      ${exploreMode ? `<details><summary>Explore this chapter</summary><p>${scene.detail}</p></details>` : ''}
    </div><div class="story-end"><span>ONE PROACT. ${vision.title.toUpperCase()}.</span><span>${vision.year}</span></div>
  </section>`;
}

function chapterOptions() {
  return chapters
    .map(
      (scene, i) =>
        `<option value="${i}" ${mode === 'present' && i === index ? 'selected' : ''}>${pad(i + 1)} — ${scene.title}</option>`,
    )
    .join('');
}

function presentation() {
  const scene = chapters[index];
  return `<div class="presentation ${controls ? '' : 'controls-hidden'}">
    ${
      controls
        ? `<div class="present-top">${logo}<div>
      <button data-action="notes" aria-expanded="${notes}">Presenter notes</button><button data-action="fullscreen" aria-label="Toggle fullscreen">⛶</button><button data-action="home" aria-label="Exit presentation">✕</button>
    </div></div>`
        : ''
    }
    <main>${chapter(scene, index)}</main>
    ${
      controls
        ? `<div class="present-bottom"><button data-action="previous" aria-label="Previous chapter" ${index === 0 ? 'disabled' : ''}>←</button><button data-action="next" aria-label="Next chapter" ${index === count - 1 ? 'disabled' : ''}>→</button>
      <label class="chapter-select"><span>${pad(index + 1)} / ${count}</span><select aria-label="Jump to chapter">${chapterOptions()}</select></label>
      <div class="progress" role="progressbar" aria-label="Presentation progress" aria-valuenow="${index + 1}" aria-valuemax="${count}" aria-valuemin="0"><span style="width:${((index + 1) / count) * 100}%"></span></div><button data-action="hide">Hide controls</button></div>`
        : '<button class="restore" data-action="show">Show controls</button>'
    }
    ${
      notes
        ? `<aside class="notes" aria-label="Presenter notes"><button data-action="notes" aria-label="Close presenter notes">✕</button>
      <span class="overline">PRESENTER NOTES · APPROX. ${scene.minutes} MIN</span><h3>${scene.title}</h3>${keynoteRemarks(scene.kind)}<p>${scene.notes}</p><p><strong>Key message.</strong> ${scene.body}</p><p><strong>Practical context.</strong> ${scene.detail}</p>
      <div class="notes-next">UP NEXT <strong>${chapters[index + 1]?.title ?? 'End of presentation'}</strong></div><span id="timer"></span></aside>`
        : ''
    }
    </div>`;
}

function explore() {
  return `${header()}<main><div class="explore-head"><div class="eyebrow"><span></span> THE ${vision.year} STRATEGIC VISION</div>
     <h1>${vision.title}<span>.</span></h1><p class="hero-theme">${vision.theme}</p><p>${vision.introduction}</p>
    </div><div class="explore-nav"><label for="explore-chapters">EXPLORE THE STRATEGY</label>
      <select id="explore-chapters" aria-label="Jump to chapter in explore mode"><option value="">Jump to a chapter</option>${chapterOptions()}</select><button data-action="present">Open presentation ${arrow}</button></div>
    ${chapters.map((scene, i) => chapter(scene, i, true)).join('')}</main>${footer()}`;
}

function render(focusSelector) {
  app.innerHTML = mode === 'home' ? home() : mode === 'present' ? presentation() : explore();
  if (focusSelector) app.querySelector(focusSelector)?.focus({ preventScroll: true });
  if (notes) updateTimer();
}

function navigate(nextIndex, focusSelector = '.story-main h2') {
  const next = Math.max(0, Math.min(count - 1, nextIndex));
  if (next === index) return;
  index = next;
  render(focusSelector);
}

function goToExploreChapter(chapterIndex) {
  const section = app.querySelector(`#chapter-${chapterIndex + 1}`);
  section?.querySelector('h2')?.focus({ preventScroll: true });
  section?.scrollIntoView();
  const select = app.querySelector('#explore-chapters');
  if (select) select.value = chapterIndex;
}

app.addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const { action, chapter: chapterIndex, selection, option } = button.dataset;
  if (selection !== undefined) {
    selected.set(selection, Number(option));
    const feature = button.closest('[data-feature]');
    const container = feature.parentElement;
    feature.outerHTML = chapterFeature(selection);
    container
      .querySelector(`[data-selection="${selection}"][data-option="${option}"]`)
      ?.focus({ preventScroll: true });
    return;
  }
  if (chapterIndex !== undefined) {
    mode = 'explore';
    render();
    goToExploreChapter(Number(chapterIndex));
    return;
  }
  switch (action) {
    case 'home':
    case 'present':
    case 'explore':
      if (mode === 'present' && document.fullscreenElement) await document.exitFullscreen();
      mode = action;
      notes = false;
      if (mode === 'present') {
        index = 0;
        controls = true;
        started = Date.now();
      }
      render(mode === 'present' ? '.story-main h2' : undefined);
      window.scrollTo(0, 0);
      break;
    case 'next':
      navigate(index + 1);
      break;
    case 'previous':
      navigate(index - 1);
      break;
    case 'notes':
      notes = !notes;
      render(notes ? '.notes button' : '[data-action="notes"]');
      break;
    case 'hide':
      controls = false;
      notes = false;
      render('.restore');
      break;
    case 'show':
      controls = true;
      render('.story-main h2');
      break;
    case 'fullscreen':
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen?.();
      } catch (error) {
        console.warn('Fullscreen is unavailable:', error.message);
      }
      break;
  }
});

app.addEventListener('change', (event) => {
  if (event.target.closest('.chapter-select')) navigate(Number(event.target.value), '.chapter-select select');
  if (event.target.id === 'explore-chapters' && event.target.value)
    goToExploreChapter(Number(event.target.value));
});

window.addEventListener('keydown', (event) => {
  if (mode !== 'present') return;
  if (event.key === 'Escape' && notes) {
    notes = false;
    render('[data-action="notes"]');
    return;
  }
  if (
    event.target.closest?.('select, input, textarea, .notes') ||
    (event.key === ' ' && event.target.matches?.('button'))
  )
    return;
  if (['ArrowRight', 'ArrowDown', ' '].includes(event.key)) {
    event.preventDefault();
    navigate(index + 1);
  }
  if (['ArrowLeft', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    navigate(index - 1);
  }
});

let touchStart;
app.addEventListener(
  'touchstart',
  (event) => {
    touchStart = event.changedTouches[0];
  },
  { passive: true },
);
app.addEventListener(
  'touchend',
  (event) => {
    if (mode !== 'present' || !touchStart || event.target.closest('.notes, button, select')) return;
    const touchEnd = event.changedTouches[0];
    const dx = touchEnd.screenX - touchStart.screenX;
    const dy = touchEnd.screenY - touchStart.screenY;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(index + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);

function updateTimer() {
  const timer = app.querySelector('#timer');
  if (!timer) return;
  const seconds = Math.floor((Date.now() - started) / 1000);
  timer.textContent = `ELAPSED ${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
}

setInterval(updateTimer, 1000);
render();
