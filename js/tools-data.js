/**
 * OmniKit — Central Registry & Material Design 3 UI Helpers
 * Artheid Studio · Free, Private, In-Browser Utilities
 */

(function (global) {
  'use strict';

  var ARTHEID_CONFIG = {
    studioName: 'Artheid Studio',
    productName: 'OmniKit',
    tagline: 'Free, Private, In-Browser Utilities',
    email: 'artheidstudio@gmail.com',
    supportUrl: 'https://support.artheid.workers.dev',
    socials: {
      telegram: 'https://t.me/artheidstudio',
      youtube: 'https://www.youtube.com/@ArtheidStudio',
      github: 'https://github.com/artheid',
      instagram: 'https://www.instagram.com/artheid?evlk=ZzcxcGlic3hsdGRh',
    },
  };

  var OMNIKIT_CATEGORIES = ['All', 'Text & Audio', 'Image & Security', 'Calculators'];

  var OMNIKIT_TOOLS = [
    {
      id: 'qr-code',
      title: 'QR & Barcode Suite',
      desc: 'Generate high-resolution PNG QR codes with custom colors, or scan codes locally via camera and image upload.',
      category: 'Image & Security',
      icon: 'fa-solid fa-qrcode',
      meta: 'Generator & Scanner',
      tone: 'bg-[#d3e3fd]/70 text-[#0b57d0] dark:bg-[#004a77]/60 dark:text-[#a8c7fa]',
      path: './tools/qr-code.html',
    },
    {
      id: 'ocr',
      title: 'Image to Text OCR',
      desc: 'Extract editable text from images and screenshots in English and Bengali using browser-native Tesseract.js.',
      category: 'Text & Audio',
      icon: 'fa-solid fa-file-lines',
      meta: 'English & Bengali',
      tone: 'bg-[#c2e7ff]/70 text-[#00639b] dark:bg-[#004a77]/60 dark:text-[#7fcfff]',
      path: './tools/ocr.html',
    },
    {
      id: 'voice',
      title: 'Voice Typing & Audio Reader',
      desc: 'Continuous speech-to-text dictation in English and Bengali paired with a natural text-to-speech reader.',
      category: 'Text & Audio',
      icon: 'fa-solid fa-microphone-lines',
      meta: 'Web Speech API',
      tone: 'bg-[#c4eed0]/70 text-[#146c2e] dark:bg-[#0f5223]/60 dark:text-[#a6f2b8]',
      path: './tools/voice.html',
    },
    {
      id: 'metadata',
      title: 'EXIF Privacy Shield',
      desc: 'Inspect hidden camera model, date, and GPS coordinates on photos, then wipe all EXIF tags via HTML5 Canvas.',
      category: 'Image & Security',
      icon: 'fa-solid fa-shield-halved',
      meta: 'Canvas EXIF Wipe',
      tone: 'bg-[#fce8e6]/80 text-[#b3261e] dark:bg-[#601410]/60 dark:text-[#f2b8b5]',
      path: './tools/metadata.html',
    },
    {
      id: 'currency',
      title: 'Live Currency Matrix',
      desc: 'Convert global currencies with real-time European Central Bank rates, one-click swap, and rate table.',
      category: 'Calculators',
      icon: 'fa-solid fa-coins',
      meta: 'Live ECB Rates',
      tone: 'bg-[#fef3c7]/80 text-[#92400e] dark:bg-[#5c3c00]/60 dark:text-[#fcd34d]',
      path: './tools/currency.html',
    },
  ];

  function initTheme() {
    try {
      var saved = localStorage.getItem('omnikit-theme');
      var prefersDark =
        window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      var isDark = saved === 'dark' || (!saved && prefersDark);
      document.documentElement.classList.toggle('dark', isDark);
      return isDark;
    } catch (e) {
      return false;
    }
  }

  function toggleTheme() {
    var nextDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('omnikit-theme', nextDark ? 'dark' : 'light');
    } catch (e) {
      // Ignore storage errors
    }
    return nextDark;
  }

  /**
   * Material Design 3 Bottom-Center Snackbar Toast
   */
  function showToast(message, type) {
    var container = document.getElementById('omnikit-snackbar-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'omnikit-snackbar-container';
      container.setAttribute('aria-live', 'polite');
      container.className =
        'pointer-events-none fixed bottom-6 left-1/2 z-50 flex w-full max-w-md -translate-x-1/2 flex-col items-center gap-2 px-4';
      document.body.appendChild(container);
    }

    // Keep snackbar queue clean (single active snackbar per Material 3 spec)
    container.innerHTML = '';

    var iconHtml = '';
    if (type === 'error') {
      iconHtml = '<i class="fa-solid fa-circle-exclamation text-[#f2b8b5] dark:text-[#b3261e]" aria-hidden="true"></i>';
    } else if (type === 'info') {
      iconHtml = '<i class="fa-solid fa-circle-info text-[#a8c7fa] dark:text-[#0b57d0]" aria-hidden="true"></i>';
    } else {
      iconHtml = '<i class="fa-solid fa-circle-check text-[#a6f2b8] dark:text-[#146c2e]" aria-hidden="true"></i>';
    }

    var snackbar = document.createElement('div');
    snackbar.setAttribute('role', 'status');
    snackbar.className =
      'pointer-events-auto inline-flex items-center gap-3 rounded-full bg-[#303030] px-5 py-3 text-sm font-medium text-[#f2f2f2] shadow-lg transition-all duration-200 dark:bg-[#e3e3e3] dark:text-[#1f1f1f]';
    snackbar.innerHTML = iconHtml + '<span></span>';
    snackbar.querySelector('span').textContent = message;

    container.appendChild(snackbar);
    setTimeout(function () {
      snackbar.style.opacity = '0';
      snackbar.style.transform = 'translateY(8px)';
      setTimeout(function () {
        if (snackbar.parentNode) snackbar.parentNode.removeChild(snackbar);
      }, 200);
    }, 2800);
  }

  global.ARTHEID_CONFIG = ARTHEID_CONFIG;
  global.OMNIKIT_TOOLS = OMNIKIT_TOOLS;
  global.OMNIKIT_CATEGORIES = OMNIKIT_CATEGORIES;
  global.OmniKitUI = {
    initTheme: initTheme,
    toggleTheme: toggleTheme,
    showToast: showToast,
  };
})(window);
