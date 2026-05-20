document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // DOM Elements
  const postCanvas = document.getElementById('post-canvas');
  const canvasWrapper = document.querySelector('.canvas-wrapper');
  
  // Inputs
  const inputHeading = document.getElementById('input-heading');
  const inputSubheading = document.getElementById('input-subheading');
  const inputCta = document.getElementById('input-cta');
  const inputBrand = document.getElementById('input-brand');
  const inputSticker = document.getElementById('input-sticker');
  
  // Preview Targets
  const canvasHeading = document.getElementById('canvas-heading');
  const canvasSubheading = document.getElementById('canvas-subheading');
  const canvasCtaText = document.getElementById('canvas-cta-text');
  const canvasBrand = document.getElementById('canvas-brand');
  const canvasStickerText = document.getElementById('canvas-sticker-text');

  // Sliders and Toggles
  const rangeGlow = document.getElementById('range-glow');
  const valGlow = document.getElementById('val-glow');
  const rangeBlur = document.getElementById('range-blur');
  const valBlur = document.getElementById('val-blur');
  
  const toggleNoise = document.getElementById('toggle-noise');
  const toggleParticles = document.getElementById('toggle-particles');
  const canvasNoise = document.getElementById('canvas-noise');
  const canvasOrbs = document.getElementById('canvas-orbs');

  const themeBtns = document.querySelectorAll('.theme-preset-btn');
  const btnExport = document.getElementById('btn-export');

  /* ==========================================
     DYNAMIC CANVAS SCALING
     ========================================== */
  function resizeCanvas() {
    if (!canvasWrapper || !postCanvas) return;
    const wrapperWidth = canvasWrapper.clientWidth;
    // Scale factor from 1080px base size
    const scale = wrapperWidth / 1080;
    
    postCanvas.style.transform = `scale(${scale})`;
    postCanvas.style.transformOrigin = 'top left';
    
    // Maintain 1:1 wrapper aspect ratio
    canvasWrapper.style.height = `${wrapperWidth}px`;
  }
  
  // Run on load and resize
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  // Re-run after a short delay to ensure rendering completes
  setTimeout(resizeCanvas, 100);

  /* ==========================================
     TEXT BINDINGS (LIVE INPUT SYNC)
     ========================================== */
  // Heading Formatter to wrap specific keywords (like HIRING) in a gradient span
  function formatHeading(text) {
    if (!text) return ' ';
    const words = text.split(' ');
    const formatted = words.map(word => {
      const cleanWord = word.replace(/[^a-zA-Z]/g, '').toUpperCase();
      if (cleanWord === 'HIRING') {
        return `<span class="gradient-text-accent">${word}</span>`;
      }
      return word;
    });
    return formatted.join(' ');
  }

  // Set initial heading format
  canvasHeading.innerHTML = formatHeading(inputHeading.value);

  inputHeading.addEventListener('input', (e) => {
    canvasHeading.innerHTML = formatHeading(e.target.value);
  });

  inputSubheading.addEventListener('input', (e) => {
    canvasSubheading.textContent = e.target.value || ' ';
  });

  inputCta.addEventListener('input', (e) => {
    canvasCtaText.textContent = e.target.value || ' ';
  });

  inputBrand.addEventListener('input', (e) => {
    canvasBrand.textContent = e.target.value || ' ';
  });

  inputSticker.addEventListener('input', (e) => {
    canvasStickerText.textContent = e.target.value || ' ';
  });

  /* ==========================================
     PERKS & ICONS HANDLERS
     ========================================== */
  const perkRows = document.querySelectorAll('.perk-row');
  
  perkRows.forEach(row => {
    const index = row.dataset.index;
    const textInput = row.querySelector('.perk-text-input');
    const iconBtn = row.querySelector('.icon-btn-select');
    const dropdown = row.querySelector('.icon-dropdown');
    const options = row.querySelectorAll('.icon-option');
    const previewText = document.getElementById(`preview-text-${index}`);

    // Update Text on Input
    textInput.addEventListener('input', (e) => {
      previewText.textContent = e.target.value || ' ';
    });

    // Toggle Dropdown
    iconBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      // Close other open dropdowns first
      document.querySelectorAll('.icon-dropdown').forEach(d => {
        if (d !== dropdown) d.classList.add('hidden');
      });
      dropdown.classList.toggle('hidden');
    });

    // Handle Icon Option Click
    options.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const iconName = opt.dataset.icon;

        // Update active class in dropdown grid
        options.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');

        // Update Button Icon
        iconBtn.innerHTML = `<i data-lucide="${iconName}"></i>`;

        // Update Canvas Icon
        const previewIconContainer = document.getElementById(`preview-icon-${index}`).parentElement;
        previewIconContainer.innerHTML = `<i data-lucide="${iconName}" id="preview-icon-${index}"></i>`;

        // Re-initialize Lucide to render SVGs
        lucide.createIcons();

        // Close Dropdown
        dropdown.classList.add('hidden');
      });
    });
  });

  // Close all icon dropdowns when clicking outside
  document.addEventListener('click', () => {
    document.querySelectorAll('.icon-dropdown').forEach(d => d.classList.add('hidden'));
  });

  /* ==========================================
     THEME SWITCHING
     ========================================== */
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class on buttons
      themeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update Canvas Theme class
      const newTheme = btn.dataset.theme;
      postCanvas.className = `post-canvas theme-${newTheme}`;
    });
  });

  /* ==========================================
     AESTHETIC CONTROLS (SLIDERS & TOGGLES)
     ========================================== */
  // Glow Intensity
  rangeGlow.addEventListener('input', (e) => {
    const val = e.target.value;
    valGlow.textContent = `${Math.round(val * 100)}%`;
    postCanvas.style.setProperty('--canvas-glow-intensity', val);
  });

  // Glass Blur Level
  rangeBlur.addEventListener('input', (e) => {
    const val = e.target.value;
    valBlur.textContent = `${val}px`;
    postCanvas.style.setProperty('--canvas-blur-level', `${val}px`);
  });

  // Noise Toggle
  toggleNoise.addEventListener('change', (e) => {
    if (e.target.checked) {
      canvasNoise.classList.remove('hidden');
    } else {
      canvasNoise.classList.add('hidden');
    }
  });

  // Particles Toggle
  toggleParticles.addEventListener('change', (e) => {
    if (e.target.checked) {
      canvasOrbs.classList.remove('hidden');
    } else {
      canvasOrbs.classList.add('hidden');
    }
  });

  /* ==========================================
     EXPORT PNG FOR INSTAGRAM (1080x1080)
     ========================================== */
  btnExport.addEventListener('click', () => {
    // Show spinner/progress text
    const originalBtnHTML = btnExport.innerHTML;
    btnExport.disabled = true;
    btnExport.innerHTML = `<span class="spinner"></span> Generating...`;

    // Wait a brief tick for UI thread to sync
    setTimeout(() => {
      // 1. Temporarily store scaling properties
      const originalTransform = postCanvas.style.transform;
      const originalTransformOrigin = postCanvas.style.transformOrigin;
      const originalWidth = postCanvas.style.width;
      const originalHeight = postCanvas.style.height;

      // 2. Remove scaling transform for pixel-perfect render
      postCanvas.style.transform = 'none';
      postCanvas.style.transformOrigin = 'initial';
      postCanvas.style.width = '1080px';
      postCanvas.style.height = '1080px';

      // 3. Trigger html2canvas
      html2canvas(postCanvas, {
        width: 1080,
        height: 1080,
        scale: 1.25, // Render at 1.25x scale for premium high-res print sharpness
        useCORS: true,
        backgroundColor: null,
        logging: false
      }).then(imageCanvas => {
        // 4. Restore original styles
        postCanvas.style.transform = originalTransform;
        postCanvas.style.transformOrigin = originalTransformOrigin;
        postCanvas.style.width = originalWidth;
        postCanvas.style.height = originalHeight;

        // 5. Generate and trigger download
        try {
          const dataUrl = imageCanvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.download = `syncup-hiring-post-${Date.now()}.png`;
          link.href = dataUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (err) {
          console.error('Failed to export image:', err);
          alert('Failed to generate image. Please try again.');
        }

        btnExport.disabled = false;
        btnExport.innerHTML = originalBtnHTML;
        alert('Render failed. Check browser console.');
      });
    }, 150);
  });

  /* ==========================================
     EXPORT FIGMA VECTOR SVG (1080x1080)
     ========================================== */
  const btnFigma = document.getElementById('btn-figma');
  btnFigma.addEventListener('click', () => {
    // Collect variables
    const activeThemeBtn = document.querySelector('.theme-preset-btn.active');
    const themeName = activeThemeBtn ? activeThemeBtn.dataset.theme : 'cyber-neon';
    
    const headingText = inputHeading.value || 'WE ARE HIRING 🚀';
    const subheadingText = inputSubheading.value || 'Business Development Intern';
    const ctaText = inputCta.value || 'Apply Now';
    const brandText = inputBrand.value || 'SyncUp';
    const stickerTextValue = inputSticker.value || 'JOIN THE TEAM ⚡';
    
    const glowValue = rangeGlow.value;
    const blurValue = rangeBlur.value;
    const isOrbsEnabled = toggleParticles.checked;
    
    // Theme Colors dictionary
    const themes = {
      'cyber-neon': {
        bg1: '#090214', bg2: '#150933', bg3: '#030d22',
        accent1: '#00f3ff', accent2: '#ff007f',
        glow1: 'rgba(0, 243, 255, 0.4)', glow2: 'rgba(255, 0, 127, 0.4)'
      },
      'midnight-cosmic': {
        bg1: '#0d0c1d', bg2: '#2a1147', bg3: '#48145c',
        accent1: '#9d26df', accent2: '#bc3cfd',
        glow1: 'rgba(157, 38, 223, 0.5)', glow2: 'rgba(188, 60, 253, 0.5)'
      },
      'sunset-cyberpunk': {
        bg1: '#14051a', bg2: '#3e0b2e', bg3: '#000000',
        accent1: '#ff4b1f', accent2: '#ff007f',
        glow1: 'rgba(255, 75, 31, 0.6)', glow2: 'rgba(255, 0, 127, 0.6)'
      },
      'monochrome-tech': {
        bg1: '#080a0c', bg2: '#111820', bg3: '#1a222a',
        accent1: '#39ff14', accent2: '#ffffff',
        glow1: 'rgba(57, 255, 20, 0.6)', glow2: 'rgba(255, 255, 255, 0.2)'
      }
    };
    
    const theme = themes[themeName] || themes['cyber-neon'];
    
    // Extract SVG paths from preview icons in DOM
    const getIconSvgContent = (idx) => {
      const el = document.getElementById(`preview-icon-${idx}`);
      if (el) {
        // If lucide replaced it, it is a svg element
        const svgEl = el.closest('svg');
        if (svgEl) {
          return svgEl.innerHTML;
        }
      }
      return `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>`;
    };
    
    // Perks texts
    const perkTexts = [];
    perkRows.forEach(row => {
      perkTexts.push(row.querySelector('.perk-text-input').value);
    });
    
    // Generate clean vector SVG content
    let svgContent = `<?xml version="1.0" encoding="utf-8"?>
<svg width="1080" height="1080" viewBox="0 0 1080 1080" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Fonts -->
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&amp;family=Syne:wght@800&amp;display=swap');
      .title-text {
        font-family: 'Syne', 'Plus Jakarta Sans', sans-serif;
        font-weight: 800;
        font-size: 78px;
        fill: #ffffff;
      }
      .body-text {
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-weight: 600;
        font-size: 26px;
        fill: #ffffff;
      }
      .heading-gradient {
        font-family: 'Syne', sans-serif;
        font-weight: 800;
        font-size: 78px;
      }
      .sticker-text {
        font-family: 'Syne', sans-serif;
        font-weight: 800;
        font-size: 18px;
        fill: #000000;
      }
    </style>

    <!-- Linear Background Gradients -->
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1080" y2="1080" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${theme.bg1}"/>
      <stop offset="50%" stop-color="${theme.bg2}"/>
      <stop offset="100%" stop-color="${theme.bg3}"/>
    </linearGradient>

    <linearGradient id="stickerGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${theme.accent1}"/>
      <stop offset="100%" stop-color="${theme.accent2}"/>
    </linearGradient>

    <linearGradient id="ctaGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${theme.accent1}"/>
      <stop offset="100%" stop-color="${theme.accent2}"/>
    </linearGradient>

    <linearGradient id="textGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${theme.accent1}"/>
      <stop offset="100%" stop-color="${theme.accent2}"/>
    </linearGradient>

    <!-- Ambient Orbs Radial Gradients -->
    <radialGradient id="orb1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${theme.accent1}" stop-opacity="${0.45 * glowValue}"/>
      <stop offset="100%" stop-color="${theme.accent1}" stop-opacity="0"/>
    </radialGradient>
    
    <radialGradient id="orb2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${theme.accent2}" stop-opacity="${0.45 * glowValue}"/>
      <stop offset="100%" stop-color="${theme.accent2}" stop-opacity="0"/>
    </radialGradient>

    <!-- Glow/Blur filters for Figma compatibility -->
    <filter id="blurOrb" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="140" />
    </filter>
  </defs>

  <!-- 1. Background Rect -->
  <rect width="1080" height="1080" fill="url(#bgGrad)"/>
`;

    // 2. Add Orbs if enabled
    if (isOrbsEnabled) {
      svgContent += `
  <!-- Ambient Glow Orbs -->
  <circle cx="150" cy="150" r="300" fill="url(#orb1)" filter="url(#blurOrb)" />
  <circle cx="930" cy="930" r="300" fill="url(#orb2)" filter="url(#blurOrb)" />
  <circle cx="525" cy="525" r="225" fill="url(#orb1)" filter="url(#blurOrb)" opacity="0.3" />
`;
    }

    // Grid Overlay Background & Crosshairs
    svgContent += `
  <!-- Background Grid -->
  <g opacity="0.08">
    <path d="M0 60 H1080 M0 120 H1080 M0 180 H1080 M0 240 H1080 M0 300 H1080 M0 360 H1080 M0 420 H1080 M0 480 H1080 M0 540 H1080 M0 600 H1080 M0 660 H1080 M0 720 H1080 M0 780 H1080 M0 840 H1080 M0 900 H1080 M0 960 H1080 M0 1020 H1080" stroke="#ffffff" stroke-width="1.5"/>
    <path d="M60 0 V1080 M120 0 V1080 M180 0 V1080 M240 0 V1080 M300 0 V1080 M360 0 V1080 M420 0 V1080 M480 0 V1080 V1080 M540 0 V1080 M600 0 V1080 M660 0 V1080 M720 0 V1080 M780 0 V1080 M840 0 V1080 M900 0 V1080 M960 0 V1080 M1020 0 V1080" stroke="#ffffff" stroke-width="1.5"/>
  </g>

  <!-- Blueprint Crosshairs -->
  <text x="40" y="65" font-family="monospace" font-size="26" fill="#ffffff" opacity="0.15">+</text>
  <text x="1025" y="65" font-family="monospace" font-size="26" fill="#ffffff" opacity="0.15">+</text>
  <text x="40" y="1050" font-family="monospace" font-size="26" fill="#ffffff" opacity="0.15">+</text>
  <text x="1025" y="1050" font-family="monospace" font-size="26" fill="#ffffff" opacity="0.15">+</text>

  <!-- Top Badge capsule -->
  <g transform="translate(360, 95)">
    <rect width="360" height="44" rx="22" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.5"/>
    <circle cx="28" cy="22" r="5" fill="${theme.accent1}"/>
    <text x="195" y="28" font-family="Plus Jakarta Sans" font-weight="800" font-size="16" fill="#9a98a6" letter-spacing="3" text-anchor="middle">SYNCUP CAREERS</text>
  </g>
`;

    // Heading Formatting
    const titleWords = headingText.split(' ');
    let firstLine = '';
    let secondLine = '';
    
    titleWords.forEach((w, i) => {
      if (i < titleWords.length - 2) {
        firstLine += w + ' ';
      } else {
        secondLine += w + ' ';
      }
    });
    
    if (titleWords.length <= 2) {
      firstLine = titleWords[0] || '';
      secondLine = titleWords[1] || '';
    }

    svgContent += `
  <!-- Main Title Heading -->
  <text x="540" y="220" class="title-text" text-anchor="middle">${firstLine.trim()}</text>
`;

    if (secondLine.toUpperCase().includes('HIRING')) {
      const subWords = secondLine.trim().split(' ');
      svgContent += `  <text x="540" y="310" class="title-text" text-anchor="middle">`;
      subWords.forEach(word => {
        const clean = word.replace(/[^a-zA-Z]/g, '').toUpperCase();
        if (clean === 'HIRING') {
          svgContent += `<tspan fill="url(#textGrad)">${word} </tspan>`;
        } else {
          svgContent += `<tspan fill="#ffffff">${word} </tspan>`;
        }
      });
      svgContent += `</text>\n`;
    } else {
      svgContent += `  <text x="540" y="310" class="title-text" text-anchor="middle">${secondLine.trim()}</text>\n`;
    }

    // Role Subheading Badge
    svgContent += `
  <!-- Subheading Badge -->
  <g transform="translate(290, 360)">
    <rect width="500" height="72" rx="16" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5"/>
    <text x="250" y="46" font-family="Plus Jakarta Sans" font-weight="700" font-size="28" fill="#ffffff" text-anchor="middle">${subheadingText}</text>
  </g>
`;

    // Glass Perks Card
    svgContent += `
  <!-- Perks Glass Card -->
  <g transform="translate(130, 470)">
    <!-- Blur card base -->
    <rect width="820" height="350" rx="32" fill="#ffffff" fill-opacity="0.04" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.5"/>
    
    <!-- Neon Glowing Corners -->
    <path d="M 0 32 A 32 32 0 0 1 32 0 H 60 M 0 0 V 60" fill="none" stroke="${theme.accent1}" stroke-width="3"/>
    <path d="M 788 0 H 820 V 60 M 820 32 A 32 32 0 0 0 788 0" fill="none" stroke="${theme.accent2}" stroke-width="3"/>
    <path d="M 0 290 V 350 H 60 M 0 318 A 32 32 0 0 0 32 350" fill="none" stroke="${theme.accent2}" stroke-width="3"/>
    <path d="M 760 350 H 820 V 290 M 820 318 A 32 32 0 0 1 788 350" fill="none" stroke="${theme.accent1}" stroke-width="3"/>

    <!-- Inner Perks Items -->
    <!-- Perk 1 -->
    <g transform="translate(40, 40)">
      <rect width="68" height="68" rx="20" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1.5"/>
      <g transform="translate(22, 22) scale(1.0)" stroke="${theme.accent1}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        ${getIconSvgContent(0)}
      </g>
      <text x="88" y="42" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#ffffff">${perkTexts[0] || ' '}</text>
    </g>

    <!-- Perk 2 -->
    <g transform="translate(430, 40)">
      <rect width="68" height="68" rx="20" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1.5"/>
      <g transform="translate(22, 22) scale(1.0)" stroke="${theme.accent2}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        ${getIconSvgContent(1)}
      </g>
      <text x="88" y="42" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#ffffff">${perkTexts[1] || ' '}</text>
    </g>

    <!-- Perk 3 -->
    <g transform="translate(40, 170)">
      <rect width="68" height="68" rx="20" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1.5"/>
      <g transform="translate(22, 22) scale(1.0)" stroke="${theme.accent2}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        ${getIconSvgContent(2)}
      </g>
      <text x="88" y="42" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#ffffff">${perkTexts[2] || ' '}</text>
    </g>

    <!-- Perk 4 -->
    <g transform="translate(430, 170)">
      <rect width="68" height="68" rx="20" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15" stroke-width="1.5"/>
      <g transform="translate(22, 22) scale(1.0)" stroke="${theme.accent1}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        ${getIconSvgContent(3)}
      </g>
      <text x="88" y="42" font-family="Plus Jakarta Sans" font-weight="700" font-size="26" fill="#ffffff">${perkTexts[3] || ' '}</text>
    </g>
  </g>
`;

    // Sticker
    svgContent += `
  <!-- Rotated Floating Sticker -->
  <g transform="translate(800, 290) rotate(6)">
    <rect x="-10" y="-10" width="220" height="60" rx="12" fill="url(#stickerGrad)" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1.5"/>
    <text x="100" y="27" class="sticker-text" text-anchor="middle">${stickerTextValue}</text>
  </g>
`;

    // CTA Button
    svgContent += `
  <!-- CTA Button -->
  <g transform="translate(390, 860)">
    <rect width="300" height="80" rx="40" fill="url(#ctaGrad)"/>
    <text x="135" y="48" font-family="Syne" font-weight="800" font-size="28" fill="#000000" text-anchor="middle">${ctaText}</text>
    <g transform="translate(200, 26) scale(1.15)" stroke="#000000" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </g>
  </g>
`;

    // Footer
    svgContent += `
  <!-- Footer Brand Section -->
  <g transform="translate(130, 980)">
    <line x1="0" y1="0" x2="820" y2="0" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1.5"/>
    
    <!-- Logo Grid Mark -->
    <g transform="translate(0, 30)">
      <circle cx="8" cy="8" r="4" fill="${theme.accent1}"/>
      <circle cx="22" cy="8" r="4" fill="${theme.accent2}"/>
      <circle cx="36" cy="8" r="4" fill="#ffffff"/>
      <circle cx="8" cy="22" r="4" fill="#ffffff"/>
      <circle cx="22" cy="22" r="4" fill="${theme.accent1}"/>
      <circle cx="36" cy="22" r="4" fill="${theme.accent2}"/>
      
      <!-- Brand Name -->
      <text x="56" y="20" font-family="Syne" font-weight="800" font-size="32" fill="#ffffff">${brandText}</text>
    </g>

    <!-- Viral Hashtag -->
    <text x="820" y="52" font-family="Plus Jakarta Sans" font-weight="700" font-size="18" fill="#62606e" text-anchor="end">#JoinTheMovement</text>
  </g>
</svg>
`;

    // Trigger download
    try {
      const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `syncup-hiring-post-${Date.now()}.svg`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to export SVG:', err);
      alert('Failed to generate SVG. Please try again.');
    }
  });
});

