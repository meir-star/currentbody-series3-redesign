/* ==========================================================================
   CURRENTBODY SKIN — SERIES 3 REDESIGN
   Interactive Hero Reveal Engine, Topographic Contours & Storefront Logic
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. PRODUCT & CLINICAL DATA (Authentic CurrentBody Series 3)
  // ------------------------------------------------------------------------
  const BUNDLES = {
    mask: {
      id: 'mask',
      name: 'LED Red Light Face Mask: Series 3',
      price: 499.99,
      compareAt: null,
      sku: 'CBD-MK-110I',
      img: 'assets/currentbody/mask-front.png',
      box: [
        'LED Red Light Therapy Face Mask: Series 3',
        'Protective Storage Bag',
        'USB-C Charging Cable',
        'Smart Controller',
        'Eye Inserts',
        'User Manual'
      ]
    },
    'face-neck': {
      id: 'face-neck',
      name: 'LED Face & Neck Kit: Series 3',
      price: 854.99,
      compareAt: 949.98,
      sku: 'CB-S3-MSK-ND',
      img: 'assets/currentbody/bundle-face-neck.png',
      box: [
        'LED Red Light Therapy Mask: Series 3',
        'LED Neck & Décolletage Mask: Series 3',
        'Multi-strap × 2',
        'USB-C Charging Cord',
        'Protective Storage Bag',
        'User Manual & NFC Card'
      ]
    },
    hydration: {
      id: 'hydration',
      name: 'Hydration Boosting Bundle',
      price: 556.99,
      compareAt: 585.93,
      sku: 'CBD-S3MK-5PKF-GTS',
      img: 'assets/currentbody/bundle-hydration.png',
      box: [
        'LED Red Light Therapy Face Mask: Series 3',
        'CurrentBody Skin Hydrogel Face Mask (5 Pack)',
        'CurrentBody Skin Green Tea Serum (30ml)',
        'Protective Storage Bag & USB-C Cable',
        'Smart Controller & Eye Inserts',
        'User Manual'
      ]
    }
  };

  const WAVELENGTHS = [
    {
      id: 'red',
      nm: '633nm',
      name: 'Red Light',
      color: '#FF4D3A',
      depthLabel: '~4 mm',
      beamHeight: 122,
      stat: '+26.8% Brightness (4 wks)',
      focus: 'Collagen production & fine lines',
      desc: 'Boosts collagen production to visibly reduce fine lines and wrinkles while elevating overall skin luminosity and smoothness.'
    },
    {
      id: 'nir',
      nm: '830nm¹',
      name: 'Near-Infrared',
      color: '#DC2828',
      depthLabel: '~6 mm',
      beamHeight: 150,
      stat: '+57.1% Elasticity (4 wks)',
      focus: 'Firmness & skin tightening',
      desc: 'Invisible to the human eye (>700nm). Penetrates deeper into the dermis to visibly firm, tighten, and restore resilient skin bounce.'
    },
    {
      id: 'dnir',
      nm: '1072nm¹',
      name: 'Deep Near-Infrared',
      color: '#BC6377',
      depthLabel: 'Up to 10 mm',
      beamHeight: 204,
      stat: '−37.1% Wrinkle Volume (8 wks)',
      focus: 'Deep dermal renewal',
      desc: 'Invisible to the human eye (>700nm). Reaches up to 10mm into the skin to stimulate renewal from within and visibly smooth deeper wrinkles.'
    },
    {
      id: 'blue',
      nm: '415nm',
      name: 'Blue Light',
      color: '#2D63E2',
      depthLabel: '~1 mm',
      beamHeight: 58,
      stat: 'Blemish & Oil Control',
      focus: 'Clearing spots & irritation',
      desc: 'Targets surface blemish bacteria to support clearer, calmer-looking skin and visibly reduce excess oiliness and breakouts.'
    },
    {
      id: 'green',
      nm: '532nm',
      name: 'Green Light',
      color: '#30B26F',
      depthLabel: '~2 mm',
      beamHeight: 74,
      stat: '−4.1% Pigmentation (100% subjects)',
      focus: 'Brightening & dark spots',
      desc: 'Brightens dull complexions and reduces the appearance of hyperpigmentation and uneven dark spots across 100% of trial participants.'
    },
    {
      id: 'yellow',
      nm: '590nm',
      name: 'Yellow Light',
      color: '#F5B300',
      depthLabel: '~3 mm',
      beamHeight: 94,
      stat: '−8.6% Redness (8 wks)',
      focus: 'Calming redness & irritation',
      desc: 'Penetrates deeper than blue or green with a gentle soothing effect, reducing visible redness by 8.6% for a calmer, balanced complexion.'
    }
  ];

  const BEFORE_AFTERS = [
    {
      name: 'Jill',
      concern: 'Fine lines and wrinkles',
      cat: 'anti-ageing',
      img: 'assets/currentbody/ba-jill.png',
      quote: "I'm so pleased with the difference around my eyes. The area looks smoother and more refreshed, and I've definitely noticed my fine lines look softer.",
      protocol: 'Advanced Anti-ageing preset · 5×/week for 8 weeks'
    },
    {
      name: 'Courtney',
      concern: 'Dark spots and fine lines',
      cat: 'tone',
      img: 'assets/currentbody/ba-courtney.png',
      quote: 'My dark spots have visibly faded, my skin tone looks more even and my fine lines are much less noticeable.',
      protocol: 'Red (633nm), NIR (830nm) & Green (532nm) · 5×/wk, 8 wks'
    },
    {
      name: 'Sammi',
      concern: 'Glowing skin',
      cat: 'tone',
      img: 'assets/currentbody/ba-sammi.png',
      quote: "My skin looks so much brighter and healthier and I've noticed such a difference in my complexion.",
      protocol: 'Balance & Brighten preset · 5×/week for 8 weeks'
    },
    {
      name: 'Abiha',
      concern: 'Reduced blemishes',
      cat: 'blemishes',
      img: 'assets/currentbody/ba-abiha.png',
      quote: "I've noticed I'm getting fewer spots and my skin looks so much brighter. My complexion is clearer, more even and has a healthy glow that I didn't have before.",
      protocol: 'Red (633nm) & Blue (415nm) · 5×/week for 8 weeks'
    },
    {
      name: 'Kate',
      concern: 'Brighter, even skin tone',
      cat: 'tone',
      img: 'assets/currentbody/ba-kate.png',
      quote: "My skin looks so much brighter and healthier and I've noticed such a difference in my complexion.",
      protocol: '633nm, 830nm, 1072nm & 415nm · 5×/week for 8 weeks'
    },
    {
      name: 'Amy',
      concern: 'Redness',
      cat: 'redness',
      img: 'assets/currentbody/ba-amy.png',
      quote: "My skin looks so much brighter and more even. I've noticed a real difference in how fresh and healthy my complexion looks.",
      protocol: 'Yellow wavelength (590nm) · 5×/week for 16 weeks'
    },
    {
      name: 'Gulamira',
      concern: 'Dark spots',
      cat: 'tone',
      img: 'assets/currentbody/ba-gulamira.png',
      quote: 'The biggest change for me has been my dark spots. They look less noticeable and my skin tone looks much more even.',
      protocol: 'Balance & Brighten preset · 5×/week for 8 weeks'
    },
    {
      name: 'Ayo',
      concern: 'Spots and blemishes',
      cat: 'blemishes',
      img: 'assets/currentbody/ba-ayo.png',
      quote: 'My breakouts feel so much calmer. My skin looks clearer and feels much more balanced.',
      protocol: 'Advanced Clearing preset · 5×/week for 8 weeks'
    }
  ];

  const FAQS = [
    {
      q: 'What makes the Series 3 red light therapy mask different?',
      a: 'Series 3 is the first fully customisable LED face mask with our patented MyDose™ technology and complete control over 6 clinically proven wavelengths (750 Veritace®-certified LEDs). You choose the wavelengths, and MyDose™ calculates your optimal dose. Save and share your personalised treatment protocols in the CurrentBody app.'
    },
    {
      q: 'What does deep near-infrared LED light do for your face?',
      a: 'Penetrating up to 10mm into the skin, deep near-infrared (1072nm) LED light is associated with boosting collagen production and reducing wrinkles by 37.1% in 8 weeks. <a href="https://cdn.shopify.com/s/files/1/3097/7858/files/Series_2_SGS_Report_Veritace_LED.pdf?v=1771583471" target="_blank" rel="noopener noreferrer">View SGS study here</a>.'
    },
    {
      q: 'Can you see near-infrared and deep near-infrared light?',
      a: 'No — you cannot see near-infrared (830nm) or deep near-infrared (1072nm) light because the human eye is unable to detect light wavelengths beyond approximately 700nm.'
    },
    {
      q: 'How often should you use the LED face mask for best results?',
      a: 'Use the LED face mask 3–5 times a week for optimal results.'
    },
    {
      q: 'Is it possible to use the LED face mask more than the recommended amount?',
      a: "Using your LED face mask for longer than the recommended duration is not advised. 10 minutes of use, 3–5 times a week is the optimal session length for the device's power output."
    },
    {
      q: 'Is the LED face mask painful to use?',
      a: 'The Series 3 LED Face Mask should not be uncomfortable to use. Sessions are gentle, non-invasive, and completely painless.'
    },
    {
      q: 'How long will it take to see results from the red light mask?',
      a: 'Visible results can be seen in as little as 4 weeks when used regularly for 10 minutes a day, 3–5 times a week. For best results, pair with CurrentBody Skin Hydrogel Face Masks or Green Tea Serum.'
    },
    {
      q: 'Is the LED mask suitable for all skin types?',
      a: 'Yes — the LED face mask has been designed to be used by all skin types.'
    },
    {
      q: 'How are the LEDs in the mask tested for guaranteed quality and maximum results?',
      a: 'Veritace®, our unique end-to-end production and testing system, guarantees clinical quality in every device — every single LED is tested to emit the exact light proven in research.'
    },
    {
      q: 'What is MyDose™ technology?',
      a: 'MyDose™ technology gives you full control over every LED — you choose the wavelengths, and MyDose™ automatically calculates the optimal dose for your skin.'
    },
    {
      q: 'How do I clean my LED face mask?',
      a: 'Gently wipe your device with a soft, damp cloth after each use. Avoid submerging your LED face mask in water or using harsh or abrasive cleaners.'
    },
    {
      q: 'How do I download and set up the CurrentBody app?',
      a: 'Download the CurrentBody app for free from the App Store (iOS) or Google Play Store (Android). Open the app and follow the on-screen prompts to connect via Bluetooth® while your device is powered on and nearby.'
    },
    {
      q: 'What are the benefits of the additional wavelengths in the Series 3 Mask?',
      a: 'Blue light (415nm) targets spots to support clearer, calmer-looking skin (<a href="https://pubmed.ncbi.nlm.nih.gov/16766484/" target="_blank" rel="noopener noreferrer">Goldberg &amp; Russell, 2006</a>). Green light (532nm) improves pigmentation by 4.1% for a more balanced skin tone. Yellow light (590nm) penetrates deeper with a soothing effect, reducing redness by 8.6%.'
    }
  ];

  // ------------------------------------------------------------------------
  // 2. PRELOADER (Fast & Never Blocks)
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  function dismissPreloader() {
    if (preloader && !preloader.classList.contains('is-done')) {
      preloader.classList.add('is-done');
    }
  }
  window.addEventListener('DOMContentLoaded', () => setTimeout(dismissPreloader, 720));
  window.addEventListener('load', () => setTimeout(dismissPreloader, 850));
  setTimeout(dismissPreloader, 1600);

  // ------------------------------------------------------------------------
  // 3. TOAST UTILITY
  // ------------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2800);
  }

  // ------------------------------------------------------------------------
  // 4. ANIMATED TOPOGRAPHIC CONTOUR BACKGROUND (#topoCanvas)
  // ------------------------------------------------------------------------
  const topoCanvas = document.getElementById('topoCanvas');
  const heroEl = document.getElementById('hero');
  if (topoCanvas && heroEl) {
    const tctx = topoCanvas.getContext('2d');
    let tw = 0, th = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 };

    function resizeTopo() {
      const r = heroEl.getBoundingClientRect();
      tw = r.width;
      th = r.height;
      topoCanvas.width = Math.max(1, Math.floor(tw * dpr));
      topoCanvas.height = Math.max(1, Math.floor(th * dpr));
      tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeTopo();
    window.addEventListener('resize', resizeTopo);

    heroEl.addEventListener('pointermove', (e) => {
      const r = heroEl.getBoundingClientRect();
      pointer.tx = (e.clientX - r.left) / Math.max(1, r.width);
      pointer.ty = (e.clientY - r.top) / Math.max(1, r.height);
    }, { passive: true });

    let t = 0;
    function drawTopo() {
      t += 0.0045;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      tctx.clearRect(0, 0, tw, th);
      const px = pointer.x * tw;
      const py = pointer.y * th;
      const lines = 15;

      for (let i = 0; i < lines; i++) {
        const yBase = (th / (lines - 1)) * i;
        tctx.beginPath();
        const isAccent = i === 6 || i === 10;
        tctx.strokeStyle = isAccent
          ? 'rgba(217, 43, 43, 0.14)'
          : 'rgba(20, 19, 18, 0.065)';
        tctx.lineWidth = isAccent ? 1.1 : 0.85;

        for (let x = 0; x <= tw; x += 28) {
          const dx = x - px;
          const dy = yBase - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.exp(-(dist * dist) / (260 * 260)) * 38;
          const wave =
            Math.sin(x * 0.0045 + t + i * 0.52) * 18 +
            Math.cos(x * 0.009 - t * 0.7 + i * 0.9) * 9;
          const y = yBase + wave + (dy > 0 ? influence : -influence) * 0.55;
          if (x === 0) tctx.moveTo(x, y);
          else tctx.lineTo(x, y);
        }
        tctx.stroke();
      }
      requestAnimationFrame(drawTopo);
    }
    requestAnimationFrame(drawTopo);
  }

  // ------------------------------------------------------------------------
  // 5. LANDO-STYLE INTERACTIVE PORTRAIT REVEAL CANVAS (#revealCanvas)
  // ------------------------------------------------------------------------
  const stage = document.getElementById('revealStage');
  const revealCanvas = document.getElementById('revealCanvas');
  const splitHandle = document.getElementById('splitHandle');
  const stageLeftTag = document.getElementById('stageLeftTag');
  const stageRightTag = document.getElementById('stageRightTag');
  const revealInstruction = document.getElementById('revealInstruction');
  const revealResetBtn = document.getElementById('revealResetBtn');
  const modeBtns = document.querySelectorAll('[data-reveal-mode]');

  if (stage && revealCanvas) {
    const ctx = revealCanvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const mctx = maskCanvas.getContext('2d');

    const imgBefore = new Image();
    const imgAfter = new Image();
    const imgMask = new Image();
    imgBefore.src = 'assets/generated/hero-before.png';
    imgAfter.src = 'assets/generated/hero-after.png';
    imgMask.src = 'assets/generated/hero-mask.png';

    let mode = 'fluid'; // 'fluid' | 'mask' | 'split'
    let revealAll = false;
    let userInteracted = false;
    let splitX = 0.5;
    let cw = 480, ch = 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Organic metaball trail (Lando-inspired smooth spring cursor reveal)
    const trail = [];
    const maxTrail = 18;
    const cursor = { x: 0.5, y: 0.44, tx: 0.5, ty: 0.44, active: false };

    function resizeReveal() {
      const r = stage.getBoundingClientRect();
      cw = Math.max(1, Math.floor(r.width));
      ch = Math.max(1, Math.floor(r.height));
      revealCanvas.width = Math.floor(cw * dpr);
      revealCanvas.height = Math.floor(ch * dpr);
      maskCanvas.width = Math.floor(cw * dpr);
      maskCanvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeReveal();
    window.addEventListener('resize', resizeReveal);

    function drawImageCover(targetCtx, img, w, h) {
      if (!img.complete || !img.naturalWidth) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = w / h;
      let dw = w, dh = h, dx = 0, dy = 0;
      if (ir > cr) {
        dw = h * ir;
        dx = (w - dw) * 0.5;
      } else {
        dh = w / ir;
        dy = (h - dh) * 0.5;
      }
      targetCtx.drawImage(img, dx, dy, dw, dh);
    }

    function drawOrganicBlob(targetCtx, cx, cy, baseR, time, phase) {
      const steps = 42;
      targetCtx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const wobble =
          Math.sin(a * 3 + time * 2.2 + phase) * 0.11 +
          Math.cos(a * 5 - time * 1.6 + phase * 1.3) * 0.06 +
          Math.sin(a * 2 + time * 1.1) * 0.05;
        const r = baseR * (1 + wobble);
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) targetCtx.moveTo(x, y);
        else targetCtx.lineTo(x, y);
      }
      targetCtx.closePath();
    }

    function updatePointer(clientX, clientY) {
      const r = stage.getBoundingClientRect();
      cursor.tx = Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
      cursor.ty = Math.max(0, Math.min(1, (clientY - r.top) / Math.max(1, r.height)));
      cursor.active = true;
      userInteracted = true;
      revealAll = false;
      if (revealResetBtn) revealResetBtn.textContent = 'Reveal All';
      if (revealInstruction) revealInstruction.classList.add('is-faded');
      if (mode === 'split') {
        splitX = cursor.tx;
        splitHandle.style.left = `${splitX * 100}%`;
      }
    }

    stage.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY));
    stage.addEventListener('pointerdown', (e) => {
      updatePointer(e.clientX, e.clientY);
      if (stage.setPointerCapture) {
        try { stage.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });
    stage.addEventListener('pointerleave', () => {
      cursor.active = false;
    });

    function setMode(nextMode) {
      mode = nextMode;
      revealAll = false;
      if (revealResetBtn) revealResetBtn.textContent = 'Reveal All';
      modeBtns.forEach((b) => {
        const active = b.dataset.revealMode === nextMode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      splitHandle.classList.toggle('is-active', nextMode === 'split');
      if (nextMode === 'split') {
        splitHandle.style.left = `${splitX * 100}%`;
        stageLeftTag.textContent = 'Before · Day 0';
        stageRightTag.textContent = 'After · Week 8';
        revealInstruction.textContent = 'Drag left or right to compare';
      } else if (nextMode === 'mask') {
        stageLeftTag.textContent = 'Radiant Skin';
        stageRightTag.textContent = 'Swipe → LED Mask';
        revealInstruction.textContent = 'Swipe to X-Ray the Series 3 Mask';
      } else {
        stageLeftTag.textContent = 'Before · Day 0';
        stageRightTag.textContent = 'Swipe → After';
        revealInstruction.textContent = 'Move or swipe across face to reveal';
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.revealMode));
    });

    if (revealResetBtn) {
      revealResetBtn.addEventListener('click', () => {
        revealAll = !revealAll;
        revealResetBtn.textContent = revealAll ? 'Reset Swipe' : 'Reveal All';
        if (mode === 'split') {
          splitHandle.classList.toggle('is-active', !revealAll);
          if (!revealAll) {
            splitX = 0.5;
            splitHandle.style.left = '50%';
          }
        }
      });
    }

    let time = 0;
    function renderReveal() {
      time += 0.016;
      ctx.clearRect(0, 0, cw, ch);

      const baseImg = mode === 'mask' ? imgAfter : imgBefore;
      const topImg = mode === 'mask' ? imgMask : imgAfter;

      // Always draw base portrait underneath
      ctx.fillStyle = '#F0ECE6';
      ctx.fillRect(0, 0, cw, ch);
      drawImageCover(ctx, baseImg, cw, ch);

      if (revealAll) {
        drawImageCover(ctx, topImg, cw, ch);
      } else if (mode === 'split') {
        const cut = cw * splitX;
        ctx.save();
        ctx.beginPath();
        ctx.rect(cut, 0, cw - cut, ch);
        ctx.clip();
        drawImageCover(ctx, topImg, cw, ch);
        ctx.restore();
      } else {
        // Auto gentle figure-8 optical sweep before first interaction
        if (!userInteracted) {
          cursor.tx = 0.5 + Math.sin(time * 0.9) * 0.16;
          cursor.ty = 0.43 + Math.sin(time * 1.8) * 0.09;
        }
        cursor.x += (cursor.tx - cursor.x) * (userInteracted ? 0.22 : 0.1);
        cursor.y += (cursor.ty - cursor.y) * (userInteracted ? 0.22 : 0.1);

        trail.push({ x: cursor.x * cw, y: cursor.y * ch, life: 1, phase: time });
        if (trail.length > maxTrail) trail.shift();
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].life -= 0.022;
          if (trail[i].life <= 0) trail.splice(i, 1);
        }

        // Compose revealed image through organic multi-blob mask
        mctx.clearRect(0, 0, cw, ch);
        mctx.save();
        mctx.globalCompositeOperation = 'source-over';
        const baseRadius = Math.min(cw, ch) * 0.23;

        for (let i = 0; i < trail.length; i++) {
          const p = trail[i];
          const r = baseRadius * (0.35 + p.life * 0.72);
          drawOrganicBlob(mctx, p.x, p.y, r, time, p.phase);
          mctx.fillStyle = `rgba(255,255,255,${Math.min(1, p.life * 1.15)})`;
          mctx.fill();
        }
        // Core crisp head blob
        drawOrganicBlob(mctx, cursor.x * cw, cursor.y * ch, baseRadius * 0.95, time, 0);
        mctx.fillStyle = '#FFFFFF';
        mctx.fill();

        // Keep top portrait strictly inside mask
        mctx.globalCompositeOperation = 'source-in';
        drawImageCover(mctx, topImg, cw, ch);
        mctx.restore();

        ctx.drawImage(maskCanvas, 0, 0, cw, ch);

        // Signature subtle 633nm optical rim outline around leading reveal edge
        ctx.save();
        drawOrganicBlob(ctx, cursor.x * cw, cursor.y * ch, baseRadius * 0.95, time, 0);
        ctx.strokeStyle = mode === 'mask'
          ? 'rgba(217, 43, 43, 0.75)'
          : 'rgba(255, 77, 58, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // Soft studio edge vignette blending into hero alabaster
      requestAnimationFrame(renderReveal);
    }
    requestAnimationFrame(renderReveal);
  }

  // ------------------------------------------------------------------------
  // 6. SHOP BUNDLE SELECTOR, GALLERY & BASKET DRAWER
  // ------------------------------------------------------------------------
  let selectedBundleId = 'mask';
  let qty = 1;
  const basket = [];

  const shopMainImg = document.getElementById('shopMainImg');
  const shopMainStage = document.getElementById('shopMainStage');
  const shopSkuTag = document.getElementById('shopSkuTag');
  const boxItemsList = document.getElementById('boxItemsList');
  const boxCountLabel = document.getElementById('boxCountLabel');
  const addToBasketBtn = document.getElementById('addToBasketBtn');
  const qtyValue = document.getElementById('qtyValue');
  const basketCountEl = document.getElementById('basketCount');
  const drawerCountEl = document.getElementById('drawerCount');
  const basketItemsEl = document.getElementById('basketItems');
  const basketSubtotalEl = document.getElementById('basketSubtotal');

  function formatGBP(n) {
    return `£${n.toFixed(2)}`;
  }

  function renderBundleUI() {
    const b = BUNDLES[selectedBundleId];
    if (!b) return;
    if (shopSkuTag) shopSkuTag.textContent = `SKU · ${b.sku}`;
    if (shopMainImg) shopMainImg.src = b.img;
    if (shopMainStage) shopMainStage.classList.remove('is-photo');
    if (boxItemsList) {
      boxItemsList.innerHTML = b.box.map((item) => `<li>${item}</li>`).join('');
    }
    if (boxCountLabel) boxCountLabel.textContent = `${b.box.length} items`;
    if (addToBasketBtn) {
      addToBasketBtn.textContent = `Add to Basket — ${formatGBP(b.price * qty)}`;
    }
    document.querySelectorAll('.bundle-option').forEach((el) => {
      const sel = el.dataset.bundle === selectedBundleId;
      el.classList.toggle('is-selected', sel);
      el.setAttribute('aria-checked', String(sel));
    });
  }

  document.querySelectorAll('.bundle-option').forEach((el) => {
    el.addEventListener('click', () => {
      selectedBundleId = el.dataset.bundle;
      renderBundleUI();
    });
  });

  document.querySelectorAll('.shop-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.shop-thumb').forEach((t) => t.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (shopMainImg) shopMainImg.src = btn.dataset.src;
      if (shopMainStage) shopMainStage.classList.toggle('is-photo', btn.dataset.photo === 'true');
    });
  });

  document.getElementById('qtyMinus')?.addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    qtyValue.textContent = qty;
    renderBundleUI();
  });

  document.getElementById('qtyPlus')?.addEventListener('click', () => {
    qty = Math.min(10, qty + 1);
    qtyValue.textContent = qty;
    renderBundleUI();
  });

  function renderBasket() {
    const totalCount = basket.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = basket.reduce((sum, item) => sum + item.price * item.qty, 0);
    if (basketCountEl) basketCountEl.textContent = totalCount;
    if (drawerCountEl) drawerCountEl.textContent = totalCount;
    if (basketSubtotalEl) basketSubtotalEl.textContent = formatGBP(subtotal);

    if (!basketItemsEl) return;
    if (!basket.length) {
      basketItemsEl.innerHTML = '<p style="color:var(--ink-muted);font-size:0.9rem;">Your basket is currently empty. Add the Series 3 mask or bundle to begin.</p>';
      return;
    }
    basketItemsEl.innerHTML = basket.map((item, idx) => `
      <div class="basket-item">
        <img src="${item.img}" alt="${item.name}">
        <div>
          <div style="font-family:var(--font-display);font-weight:600;font-size:0.92rem;">${item.name}</div>
          <div class="mono" style="color:var(--ink-muted);margin-top:0.2rem;">QTY ${item.qty} · ${formatGBP(item.price)}</div>
        </div>
        <button type="button" class="mono" data-remove="${idx}" style="color:var(--cb-red);font-size:0.65rem;">Remove</button>
      </div>
    `).join('');

    basketItemsEl.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        basket.splice(Number(btn.dataset.remove), 1);
        renderBasket();
      });
    });
  }

  function addToBasket(bundleId, addQty = 1) {
    const b = BUNDLES[bundleId];
    if (!b) return;
    const existing = basket.find((i) => i.id === bundleId);
    if (existing) existing.qty += addQty;
    else basket.push({ id: b.id, name: b.name, price: b.price, img: b.img, qty: addQty });
    renderBasket();
    openOverlay('basketDrawer');
    showToast(`Added ${b.name} to basket`);
  }

  addToBasketBtn?.addEventListener('click', () => addToBasket(selectedBundleId, qty));
  document.getElementById('heroQuickAddBtn')?.addEventListener('click', () => addToBasket('mask', 1));
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (!basket.length) {
      showToast('Add a product first to proceed.');
      return;
    }
    showToast('Concept preview: Checkout handoff ready.');
  });

  renderBundleUI();

  // ------------------------------------------------------------------------
  // 7. OVERLAYS: BASKET DRAWER, MODALS & MOBILE MENU
  // ------------------------------------------------------------------------
  const backdrop = document.getElementById('backdrop');
  const overlays = ['basketDrawer', 'compareModal', 'expertModal'];

  function openOverlay(id) {
    overlays.forEach((oid) => document.getElementById(oid)?.classList.toggle('is-open', oid === id));
    backdrop?.classList.add('is-open');
  }
  function closeOverlays() {
    overlays.forEach((oid) => document.getElementById(oid)?.classList.remove('is-open'));
    backdrop?.classList.remove('is-open');
  }

  document.getElementById('openBasketBtn')?.addEventListener('click', () => openOverlay('basketDrawer'));
  document.getElementById('openCompareTop')?.addEventListener('click', () => openOverlay('compareModal'));
  document.getElementById('heroCompareBtn')?.addEventListener('click', () => openOverlay('compareModal'));
  document.getElementById('openExpertModalBtn')?.addEventListener('click', () => openOverlay('expertModal'));
  backdrop?.addEventListener('click', closeOverlays);
  document.querySelectorAll('[data-close-overlay]').forEach((b) => b.addEventListener('click', closeOverlays));

  // Mobile nav
  const mobileNav = document.getElementById('mobileNav');
  document.getElementById('menuToggle')?.addEventListener('click', () => mobileNav?.classList.add('is-open'));
  document.getElementById('closeMobileNav')?.addEventListener('click', () => mobileNav?.classList.remove('is-open'));
  mobileNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => mobileNav.classList.remove('is-open')));

  // ------------------------------------------------------------------------
  // 8. 6 WAVELENGTHS SPECTRUM LAB
  // ------------------------------------------------------------------------
  const wlSelector = document.getElementById('wlSelector');
  const wlDetailTitle = document.getElementById('wlDetailTitle');
  const wlDetailStat = document.getElementById('wlDetailStat');
  const wlDetailDesc = document.getElementById('wlDetailDesc');
  const beamRect = document.getElementById('beamRect');
  const beamDepthLine = document.getElementById('beamDepthLine');
  const beamDepthText = document.getElementById('beamDepthText');
  const beamStop0 = document.getElementById('beamStop0');
  const beamStop1 = document.getElementById('beamStop1');

  function selectWavelength(id) {
    const w = WAVELENGTHS.find((x) => x.id === id) || WAVELENGTHS[0];
    document.querySelectorAll('.wl-tab').forEach((t) => {
      const act = t.dataset.wl === w.id;
      t.classList.toggle('is-active', act);
      t.setAttribute('aria-selected', String(act));
    });
    if (wlDetailTitle) wlDetailTitle.textContent = `${w.name} · ${w.nm}`;
    if (wlDetailStat) {
      wlDetailStat.textContent = w.stat;
      wlDetailStat.style.color = w.color;
    }
    if (wlDetailDesc) wlDetailDesc.textContent = w.desc;
    if (beamRect) beamRect.setAttribute('height', String(w.beamHeight));
    if (beamDepthLine) {
      beamDepthLine.setAttribute('y1', String(w.beamHeight));
      beamDepthLine.setAttribute('y2', String(w.beamHeight));
      beamDepthLine.setAttribute('stroke', w.color);
    }
    if (beamDepthText) {
      beamDepthText.setAttribute('y', String(w.beamHeight + 4));
      beamDepthText.textContent = w.depthLabel;
    }
    if (beamStop0) beamStop0.setAttribute('stop-color', w.color);
    if (beamStop1) beamStop1.setAttribute('stop-color', w.color);
  }

  if (wlSelector) {
    wlSelector.innerHTML = WAVELENGTHS.map((w, i) => `
      <button type="button" class="wl-tab ${i === 0 ? 'is-active' : ''}" data-wl="${w.id}" role="tab" aria-selected="${i === 0}">
        <span class="wl-swatch" style="background:${w.color}"></span>
        <span class="wl-nm">${w.nm}</span>
        <span class="wl-name">${w.name}</span>
        <span class="wl-depth-badge">${w.depthLabel}</span>
      </button>
    `).join('');
    wlSelector.querySelectorAll('.wl-tab').forEach((t) => {
      t.addEventListener('click', () => selectWavelength(t.dataset.wl));
    });
    selectWavelength('red');
  }

  // ------------------------------------------------------------------------
  // 9. INTERACTIVE MYDOSE™ SIMULATOR
  // ------------------------------------------------------------------------
  const mydoseChips = document.getElementById('mydoseChips');
  const mydoseActive = new Set(['red', 'nir', 'dnir']);

  function updateMydose() {
    const chosen = WAVELENGTHS.filter((w) => mydoseActive.has(w.id));
    const count = Math.max(1, chosen.length);
    const leds = Math.min(750, Math.round((count / 6) * 750) + (count >= 3 ? 125 : 0));
    const cappedLeds = count >= 3 ? 750 : Math.max(250, leds);
    const energy = (15.6 + count * 0.8).toFixed(1);
    document.getElementById('mydoseEnergy').textContent = `${energy} J/cm²`;
    document.getElementById('mydoseLeds').textContent = `${Math.min(750, cappedLeds)}`;
    document.getElementById('mydoseDuration').textContent = '10 MIN';
    const focusText = chosen.map((c) => c.focus).join(' · ') || 'Select at least 1 wavelength';
    document.getElementById('mydoseSummary').innerHTML = `Active focus: <strong>${focusText}</strong>. MyDose™ automatically balances energy density across all selected wavelengths.`;
  }

  if (mydoseChips) {
    mydoseChips.innerHTML = WAVELENGTHS.map((w) => `
      <button type="button" class="mydose-chip ${mydoseActive.has(w.id) ? 'is-active' : ''}" data-md="${w.id}">
        <span class="dot" style="background:${w.color}"></span>
        <span>${w.nm}</span>
      </button>
    `).join('');
    mydoseChips.querySelectorAll('.mydose-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const id = chip.dataset.md;
        if (mydoseActive.has(id) && mydoseActive.size === 1) return;
        if (mydoseActive.has(id)) mydoseActive.delete(id);
        else mydoseActive.add(id);
        chip.classList.toggle('is-active', mydoseActive.has(id));
        updateMydose();
      });
    });
    updateMydose();
  }

  // ------------------------------------------------------------------------
  // 10. BEFORE & AFTERS GALLERY + FILTER TABS
  // ------------------------------------------------------------------------
  const baGrid = document.getElementById('baGrid');
  if (baGrid) {
    baGrid.innerHTML = BEFORE_AFTERS.map((b) => `
      <article class="ba-card" data-cat="${b.cat}">
        <div class="ba-img-wrap">
          <img src="${b.img}" alt="${b.name} — ${b.concern} before and after">
        </div>
        <div class="ba-body">
          <span class="ba-concern">${b.concern}</span>
          <p class="ba-quote">“${b.quote}”</p>
          <div class="ba-meta"><strong>${b.name}</strong> · ${b.protocol}</div>
        </div>
      </article>
    `).join('');
  }

  document.querySelectorAll('#baFilters .filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#baFilters .filter-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const f = tab.dataset.filter;
      document.querySelectorAll('.ba-card').forEach((card) => {
        card.classList.toggle('is-hidden', f !== 'all' && card.dataset.cat !== f);
      });
    });
  });

  // ------------------------------------------------------------------------
  // 11. RITUAL PHOTO / VIDEO TOGGLE
  // ------------------------------------------------------------------------
  const ritualPhoto = document.getElementById('ritualPhoto');
  const ritualVideo = document.getElementById('ritualVideo');
  const showRitualPhoto = document.getElementById('showRitualPhoto');
  const showRitualVideo = document.getElementById('showRitualVideo');

  showRitualPhoto?.addEventListener('click', () => {
    showRitualPhoto.classList.add('is-active');
    showRitualVideo.classList.remove('is-active');
    ritualPhoto.style.display = 'block';
    ritualVideo.style.display = 'none';
    ritualVideo.pause();
  });
  showRitualVideo?.addEventListener('click', () => {
    showRitualVideo.classList.add('is-active');
    showRitualPhoto.classList.remove('is-active');
    ritualPhoto.style.display = 'none';
    ritualVideo.style.display = 'block';
    ritualVideo.play().catch(() => {});
  });

  // ------------------------------------------------------------------------
  // 12. REVIEWS / Q&A TABS
  // ------------------------------------------------------------------------
  const tabReviewsBtn = document.getElementById('tabReviewsBtn');
  const tabQaBtn = document.getElementById('tabQaBtn');
  const reviewsPanel = document.getElementById('reviewsPanel');
  const qaPanel = document.getElementById('qaPanel');

  tabReviewsBtn?.addEventListener('click', () => {
    tabReviewsBtn.classList.add('is-active');
    tabQaBtn.classList.remove('is-active');
    reviewsPanel.style.display = 'grid';
    qaPanel.style.display = 'none';
  });
  tabQaBtn?.addEventListener('click', () => {
    tabQaBtn.classList.add('is-active');
    tabReviewsBtn.classList.remove('is-active');
    reviewsPanel.style.display = 'none';
    qaPanel.style.display = 'flex';
  });

  // ------------------------------------------------------------------------
  // 13. ALL 13 FAQS + ACCORDIONS
  // ------------------------------------------------------------------------
  const faqAccordion = document.getElementById('faqAccordion');
  if (faqAccordion) {
    faqAccordion.innerHTML = FAQS.map((f, idx) => `
      <div class="accordion-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="accordion-trigger" aria-expanded="${idx === 0}">
          <span>${f.q}</span>
          <span class="accordion-icon">+</span>
        </button>
        <div class="accordion-panel" style="${idx === 0 ? 'max-height:400px;' : ''}">
          <div class="accordion-panel-inner">${f.a}</div>
        </div>
      </div>
    `).join('');
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;
    const item = trigger.closest('.accordion-item');
    const panel = item.querySelector('.accordion-panel');
    const isOpen = item.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(isOpen));
    panel.style.maxHeight = isOpen ? `${panel.scrollHeight + 24}px` : '0px';
  });

  // ------------------------------------------------------------------------
  // 14. FORMS & SCROLL REVEAL OBSERVER
  // ------------------------------------------------------------------------
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Subscribed to CurrentBody clinical launches.');
  });

  document.getElementById('expertForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    closeOverlays();
    showToast('Protocol request received — preview confirmation.');
  });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
