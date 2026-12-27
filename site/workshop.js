const TOOLS = {
  paneshift: {
    name: 'PaneShift',
    badge: '$2.99 · one-time for life',
    icon: 'img/app-paneshift.webp',
    tagline: 'Keyboard-first window moving across monitors.',
    summaryParts: [
      'Move and snap the front window across displays with five shortcuts. Hitting an edge cycles ½, ⅓, and ⅔ widths, with configurable window gaps and a fully sandboxed Mac App Store build.',
    ],
    screenshots: [],
    screenshotNote: 'Screenshots coming soon — macOS 13 Ventura+',
    specs: [
      {
        label: 'Shortcuts',
        parts: [
          { kbd: '⌃⌥ ← → ↑ ↓ C', spoken: 'Control-Option with Left, Right, Up, Down arrows, or C' },
          ' (customizable)',
        ],
      },
      { label: 'Edge sizing', value: 'Cycles ½, ⅓, and ⅔ widths' },
      { label: 'Requirements', value: 'macOS 13 Ventura or later' },
      { label: 'Pricing', value: '$2.99 one-time for life — no subscriptions' },
    ],
    storeHref: '',
    storeLabel: 'Mac App Store (Coming Soon)',
    privacyHref: 'privacy.html#paneshift',
  },
  pastedeck: {
    name: 'PasteDeck',
    badge: '$14.99 · one-time for life',
    icon: 'img/app-pastedeck.webp',
    tagline: 'Local clipboard shelf with Vision OCR and Paste Stack.',
    summaryParts: [
      'Opens anywhere with ',
      { kbd: '⇧⌘V', spoken: 'Shift-Command-V' },
      ', keeps a searchable history of text and screenshots, indexes text inside images using on-device Apple Vision OCR, and lets you queue items with Paste Stack.',
    ],
    screenshots: [],
    screenshotNote: 'Screenshots coming soon — macOS 13 Ventura+',
    specs: [
      {
        label: 'Hotkey',
        parts: [{ kbd: '⇧⌘V', spoken: 'Shift-Command-V' }, ' global shelf'],
      },
      { label: 'Image search', value: 'On-device Apple Vision OCR' },
      { label: 'Requirements', value: 'macOS 13 Ventura or later' },
      { label: 'Pricing', value: '$14.99 one-time for life — no subscriptions' },
    ],
    storeHref: '',
    storeLabel: 'Mac App Store (Coming Soon)',
    privacyHref: 'privacy.html#pastedeck',
  },
  shutterlock: {
    name: 'ShutterLock',
    badge: 'In progress · one-time for life',
    icon: 'img/app-shutterlock.webp',
    tagline: 'Native camera controls and GPU video tuning.',
    summaryParts: [
      'Dial in exposure, white balance, focus, and GPU image adjustments for UVC webcams and built-in Mac cameras without heavy background suites.',
    ],
    screenshots: [],
    screenshotNote: 'In progress — screenshots coming soon',
    specs: [
      { label: 'Cameras', value: 'UVC USB webcams & built-in Mac cameras' },
      { label: 'Processing', value: 'Native GPU video pipeline' },
      { label: 'Requirements', value: 'macOS 14 Sonoma or later' },
      { label: 'Pricing', value: 'One-time purchase for life — no subscriptions' },
    ],
    storeHref: '',
    storeLabel: 'Mac App Store (Coming Soon)',
    privacyHref: '',
  },
  tuskql: {
    name: 'TuskQL Postgres',
    badge: 'In progress · one-time for life',
    icon: 'img/app-tuskql.webp',
    tagline: 'Fast, native macOS PostgreSQL client.',
    summaryParts: [
      'Connects cleanly with macOS Keychain credentials, keeps automatic query history, and streams large CSV and SQL exports without choking memory.',
    ],
    screenshots: [],
    screenshotNote: 'In progress — screenshots coming soon',
    specs: [
      { label: 'Credentials', value: 'macOS Keychain integration' },
      { label: 'Exports', value: 'Streaming CSV and SQL' },
      { label: 'Requirements', value: 'macOS 14 Sonoma or later' },
      { label: 'Pricing', value: 'One-time purchase for life — no subscriptions' },
    ],
    storeHref: '',
    storeLabel: 'Mac App Store (Coming Soon)',
    privacyHref: '',
  },
};

const dialog = document.getElementById('tool-bench');

if (dialog) {
  const iconEl = document.getElementById('bench-icon');
  const titleEl = document.getElementById('bench-title');
  const badgeEl = document.getElementById('bench-badge');
  const taglineEl = document.getElementById('bench-tagline');
  const galleryEl = document.getElementById('bench-gallery');
  const summaryEl = document.getElementById('bench-summary');
  const specsEl = document.getElementById('bench-specs');
  const storeEl = document.getElementById('bench-store');
  const privacyEl = document.getElementById('bench-privacy');

  let lastTrigger = null;
  let supportsDisplayTransition;

  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  function appendRichParts(container, parts) {
    container.textContent = '';
    for (const part of parts) {
      if (typeof part === 'string') {
        container.append(document.createTextNode(part));
      } else if (part && part.kbd) {
        const kbd = document.createElement('kbd');
        const visual = document.createElement('span');
        visual.setAttribute('aria-hidden', 'true');
        visual.textContent = part.kbd;
        const sr = document.createElement('span');
        sr.className = 'visually-hidden';
        sr.textContent = part.spoken;
        kbd.append(visual, sr);
        container.append(kbd);
      }
    }
  }

  function setOffBoard(toolId) {
    for (const slot of document.querySelectorAll('.tool-slot[data-off-board="true"]')) {
      slot.removeAttribute('data-off-board');
    }
    if (toolId) {
      const slot = document.querySelector(`.tool-slot[data-slot="${toolId}"]`);
      if (slot) slot.setAttribute('data-off-board', 'true');
    }
  }

  function renderGallery(tool) {
    galleryEl.textContent = '';

    if (tool.screenshots.length > 0) {
      const frame = document.createElement('figure');
      frame.className = 'bench-shot-frame';

      const img = document.createElement('img');
      img.src = tool.screenshots[0].src;
      img.alt = tool.screenshots[0].alt;
      img.className = 'bench-shot-img';
      frame.appendChild(img);

      if (tool.screenshots[0].caption) {
        const cap = document.createElement('figcaption');
        cap.className = 'bench-shot-caption';
        cap.textContent = tool.screenshots[0].caption;
        frame.appendChild(cap);
      }

      galleryEl.appendChild(frame);

      if (tool.screenshots.length > 1) {
        const thumbs = document.createElement('div');
        thumbs.className = 'bench-thumbs';
        tool.screenshots.forEach((shot, index) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'bench-thumb';
          btn.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
          btn.textContent = shot.label || `View ${index + 1}`;
          btn.addEventListener('click', () => {
            img.src = shot.src;
            img.alt = shot.alt;
            for (const sibling of thumbs.querySelectorAll('.bench-thumb')) {
              sibling.setAttribute('aria-pressed', 'false');
            }
            btn.setAttribute('aria-pressed', 'true');
          });
          thumbs.appendChild(btn);
        });
        galleryEl.appendChild(thumbs);
      }
      return;
    }

    const empty = document.createElement('div');
    empty.className = 'bench-shot-empty';
    const dotRow = document.createElement('span');
    dotRow.className = 'bench-window-dots';
    dotRow.setAttribute('aria-hidden', 'true');
    const note = document.createElement('span');
    note.textContent = tool.screenshotNote;
    empty.append(dotRow, note);
    galleryEl.appendChild(empty);
  }

  function renderSpecs(specs) {
    specsEl.textContent = '';
    for (const item of specs) {
      const row = document.createElement('div');
      row.className = 'bench-spec-row';
      const dt = document.createElement('dt');
      dt.textContent = item.label;
      const dd = document.createElement('dd');
      if (item.parts) {
        appendRichParts(dd, item.parts);
      } else {
        dd.textContent = item.value;
      }
      row.append(dt, dd);
      specsEl.appendChild(row);
    }
  }

  function renderStoreLink(tool) {
    storeEl.textContent = '';
    storeEl.append(document.createTextNode(tool.storeLabel));
    const sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = ` for ${tool.name}`;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = ' →';
    storeEl.append(sr, arrow);

    if (tool.storeHref) {
      storeEl.setAttribute('href', tool.storeHref);
      storeEl.removeAttribute('role');
      storeEl.removeAttribute('aria-disabled');
    } else {
      storeEl.removeAttribute('href');
      storeEl.setAttribute('role', 'link');
      storeEl.setAttribute('aria-disabled', 'true');
    }
  }

  function openTool(toolId) {
    const tool = TOOLS[toolId];
    if (!tool) return;

    lastTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    iconEl.src = tool.icon;
    titleEl.textContent = tool.name;
    badgeEl.textContent = tool.badge;
    taglineEl.textContent = tool.tagline;
    appendRichParts(summaryEl, tool.summaryParts);
    renderStoreLink(tool);

    if (tool.privacyHref) {
      privacyEl.href = tool.privacyHref;
      privacyEl.textContent = '';
      privacyEl.append(document.createTextNode('Privacy'));
      const sr = document.createElement('span');
      sr.className = 'visually-hidden';
      sr.textContent = ` for ${tool.name}`;
      privacyEl.append(sr);
      privacyEl.hidden = false;
    } else {
      privacyEl.hidden = true;
    }

    renderGallery(tool);
    renderSpecs(tool.specs);
    setOffBoard(toolId);

    dialog.removeAttribute('data-closing');
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  async function closeBench() {
    if (!dialog.open || dialog.hasAttribute('data-closing')) return;

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    dialog.close();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-tool]');
    if (trigger) {
      openTool(trigger.getAttribute('data-tool'));
      return;
    }
    if (event.target.closest('[data-bench-close]')) {
      closeBench();
    }
  });

  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeBench();
    }
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
    setOffBoard(null);
    lastTrigger?.focus();
    lastTrigger = null;
  });

  // Fallback for browsers without native closedby="any" (e.g. Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) {
        closeBench();
      }
      pressedOutside = false;
    });
  }
}
