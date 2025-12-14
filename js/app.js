/**
 * Font Mixer - Main Application
 * 主應用程式：UI 互動與狀態管理
 */

(function() {
  'use strict';

  // === DOM Elements ===
  const elements = {
    shaker: document.getElementById('shaker'),
    vibeInput: document.getElementById('vibe-input'),
    mixBtn: document.getElementById('mix-btn'),
    coaster: document.getElementById('coaster'),
    previewCard: document.getElementById('preview-card'),
    previewTitle: document.getElementById('preview-title'),
    previewBody: document.getElementById('preview-body'),
    recipeName: document.getElementById('recipe-name'),
    recipeCode: document.getElementById('recipe-code'),
    recipeFonts: document.getElementById('recipe-fonts'),
    copyBtn: document.getElementById('copy-btn'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message'),
    quickTags: document.querySelectorAll('.tag')
  };

  // === State ===
  let currentRecipe = null;
  let isAnimating = false;

  // === Quick Tag to Recipe ID Mapping ===
  const TAG_TO_RECIPE = {
    '奢華': 'luxury',
    '科技': 'tech',
    '可愛': 'cute',
    '文青': 'editorial',
    '新創': 'startup',
    '街頭': 'street'
  };

  // === Initialize ===
  function init() {
    bindEvents();
    // 初始化時顯示預設狀態
    updatePreviewPlaceholder();
  }

  // === Event Binding ===
  function bindEvents() {
    // Mix button click
    elements.mixBtn.addEventListener('click', handleMix);

    // Enter key in input
    elements.vibeInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        handleMix();
      }
    });

    // Quick tags click - 直接觸發對應配方，不填入輸入框
    elements.quickTags.forEach(tag => {
      tag.addEventListener('click', () => {
        handleQuickTag(tag.dataset.vibe);
      });
    });

    // Copy button click
    elements.copyBtn.addEventListener('click', handleCopy);

    // Prevent empty contenteditable
    elements.previewTitle.addEventListener('blur', handleEmptyEditable);
    elements.previewBody.addEventListener('blur', handleEmptyEditable);
  }

  // === Handlers ===
  function handleMix() {
    if (isAnimating) return;

    const input = elements.vibeInput.value.trim();

    // 如果沒有輸入，使用隨機配方
    const recipe = input ? Matcher.match(input) : Matcher.getRandom();

    // 開始調酒動畫
    startShakingAnimation(() => {
      applyRecipe(recipe);
    });
  }

  // 快速標籤：直接觸發對應配方，不影響輸入框
  function handleQuickTag(vibe) {
    if (isAnimating) return;

    const recipeId = TAG_TO_RECIPE[vibe];
    const recipe = recipeId ? Matcher.getById(recipeId) : Matcher.getRandom();

    // 開始調酒動畫
    startShakingAnimation(() => {
      applyRecipe(recipe);
    });
  }

  function handleCopy() {
    if (!currentRecipe) {
      showToast('請先選擇一種氛圍！');
      return;
    }

    const cssCode = generateFullCSS(currentRecipe);

    // 使用 Clipboard API
    navigator.clipboard.writeText(cssCode)
      .then(() => {
        elements.copyBtn.classList.add('copied');
        elements.copyBtn.querySelector('.copy-btn-text').textContent = 'Copied!';
        showToast('已複製到剪貼簿！');

        setTimeout(() => {
          elements.copyBtn.classList.remove('copied');
          elements.copyBtn.querySelector('.copy-btn-text').textContent = 'Copy CSS';
        }, 2000);
      })
      .catch(() => {
        // Fallback for older browsers
        fallbackCopy(cssCode);
      });
  }

  function handleEmptyEditable(e) {
    const el = e.target;
    if (!el.textContent.trim()) {
      if (el === elements.previewTitle) {
        el.textContent = '點擊輸入標題...';
      } else if (el === elements.previewBody) {
        el.textContent = '點擊輸入內文...';
      }
    }
  }

  // === Animation ===
  function startShakingAnimation(callback) {
    isAnimating = true;

    // 添加搖晃動畫
    elements.shaker.classList.add('shaking');

    // 暫時隱藏預覽
    elements.coaster.classList.remove('active');

    setTimeout(() => {
      elements.shaker.classList.remove('shaking');
      isAnimating = false;

      // 執行回調
      if (callback) callback();
    }, 500);
  }

  // === Recipe Application ===
  function applyRecipe(recipe) {
    currentRecipe = recipe;

    // 更新預覽文字
    elements.previewTitle.textContent = recipe.preview.title;
    elements.previewBody.textContent = recipe.preview.body;

    // 套用標題樣式
    applyStyles(elements.previewTitle, recipe.fonts.title.family, recipe.css.title);

    // 套用內文樣式
    applyStyles(elements.previewBody, recipe.fonts.body.family, recipe.css.body);

    // 更新發光顏色
    elements.coaster.style.setProperty('--glow-color', recipe.glowColor);
    document.querySelector('.coaster-glow').style.background =
      `radial-gradient(circle, ${recipe.glowColor} 0%, transparent 70%)`;

    // 更新配方名稱
    elements.recipeName.textContent = `${recipe.name} | ${recipe.nameEn}`;

    // 更新配方代碼
    updateRecipeCode(recipe);

    // 顯示預覽（淡入效果）
    setTimeout(() => {
      elements.coaster.classList.add('active');
    }, 100);

    // 顯示提示
    showToast(`已調製：${recipe.name}`);
  }

  function applyStyles(element, fontFamily, cssProps) {
    element.style.fontFamily = fontFamily;
    element.style.fontStyle = cssProps.fontStyle || 'normal';
    element.style.fontWeight = cssProps.fontWeight || '400';
    element.style.letterSpacing = cssProps.letterSpacing || '0';
    element.style.lineHeight = cssProps.lineHeight || '1.6';
    element.style.color = cssProps.color || '#f8fafc';

    // 特殊屬性
    if (cssProps.transform) {
      element.style.transform = cssProps.transform;
    } else {
      element.style.transform = 'none';
    }

    if (cssProps.textTransform) {
      element.style.textTransform = cssProps.textTransform;
    } else {
      element.style.textTransform = 'none';
    }
  }

  // === CSS Generation ===
  function updateRecipeCode(recipe) {
    const code = generateDisplayCSS(recipe);
    elements.recipeCode.textContent = code;

    // 更新字型連結
    const googleFontsUrl = generateGoogleFontsUrl(recipe);
    const fontLinkCode = `<link href="${googleFontsUrl}" rel="stylesheet">`;

    elements.recipeFonts.innerHTML = `
      <div class="recipe-fonts-header">
        <p>Google Fonts 連結：</p>
        <button type="button" class="copy-font-btn" id="copy-font-btn">
          <span class="copy-font-btn-text">Copy</span>
        </button>
      </div>
      <code id="font-link-code">&lt;link href="${googleFontsUrl}" rel="stylesheet"&gt;</code>
      <p class="vibe-coding-tip">💡 Vibe Coding 小技巧：直接複製這行貼給你的 AI 助手（Cursor、Claude、Copilot...），告訴它「我要用這個字型」，它就懂了！</p>
    `;

    // 綁定複製按鈕事件
    const copyFontBtn = document.getElementById('copy-font-btn');
    copyFontBtn.addEventListener('click', () => {
      handleCopyFontLink(fontLinkCode);
    });
  }

  // 複製 Google Fonts 連結
  function handleCopyFontLink(fontLinkCode) {
    navigator.clipboard.writeText(fontLinkCode)
      .then(() => {
        const btn = document.getElementById('copy-font-btn');
        btn.classList.add('copied');
        btn.querySelector('.copy-font-btn-text').textContent = 'Copied!';
        showToast('已複製 Google Fonts 連結！');

        setTimeout(() => {
          btn.classList.remove('copied');
          btn.querySelector('.copy-font-btn-text').textContent = 'Copy';
        }, 2000);
      })
      .catch(() => {
        fallbackCopy(fontLinkCode);
      });
  }

  function generateDisplayCSS(recipe) {
    return `/* ${recipe.name} - ${recipe.nameEn} */

/* 標題樣式 */
.title {
  font-family: ${recipe.fonts.title.family};
  font-style: ${recipe.css.title.fontStyle};
  font-weight: ${recipe.css.title.fontWeight};
  letter-spacing: ${recipe.css.title.letterSpacing};
  line-height: ${recipe.css.title.lineHeight};
  color: ${recipe.css.title.color};${recipe.css.title.transform ? `
  transform: ${recipe.css.title.transform};` : ''}${recipe.css.title.textTransform ? `
  text-transform: ${recipe.css.title.textTransform};` : ''}
}

/* 內文樣式 */
.body {
  font-family: ${recipe.fonts.body.family};
  font-weight: ${recipe.css.body.fontWeight};
  letter-spacing: ${recipe.css.body.letterSpacing};
  line-height: ${recipe.css.body.lineHeight};
  color: ${recipe.css.body.color};
}`;
  }

  function generateFullCSS(recipe) {
    const googleFontsUrl = generateGoogleFontsUrl(recipe);

    return `/* ===========================================
   ${recipe.name} - ${recipe.nameEn}
   Generated by Font Mixer 字型調酒師
   =========================================== */

/* Google Fonts */
@import url('${googleFontsUrl}');

/* 標題樣式 */
.title {
  font-family: ${recipe.fonts.title.family};
  font-style: ${recipe.css.title.fontStyle};
  font-weight: ${recipe.css.title.fontWeight};
  letter-spacing: ${recipe.css.title.letterSpacing};
  line-height: ${recipe.css.title.lineHeight};
  color: ${recipe.css.title.color};${recipe.css.title.transform ? `
  transform: ${recipe.css.title.transform};` : ''}${recipe.css.title.textTransform ? `
  text-transform: ${recipe.css.title.textTransform};` : ''}
}

/* 內文樣式 */
.body {
  font-family: ${recipe.fonts.body.family};
  font-weight: ${recipe.css.body.fontWeight};
  letter-spacing: ${recipe.css.body.letterSpacing};
  line-height: ${recipe.css.body.lineHeight};
  color: ${recipe.css.body.color};
}

/*
 * 注意：ZCOOL 系列字體為簡體中文為主，
 * 部分繁體字可能缺字，會自動 fallback 到 Noto 系列。
 * 如需完整繁體支援，建議使用 jf open 粉圓或芫荽等開源字體。
 */`;
  }

  function generateGoogleFontsUrl(recipe) {
    const families = new Set();

    // 收集所有字型
    if (recipe.fonts.title.googleFamily) {
      families.add(recipe.fonts.title.googleFamily);
    }
    if (recipe.fonts.body.googleFamily) {
      families.add(recipe.fonts.body.googleFamily);
    }

    // 組合 URL
    const familyParams = Array.from(families).join('&family=');
    return `https://fonts.googleapis.com/css2?family=${familyParams}&display=swap`;
  }

  // === UI Helpers ===
  function updatePreviewPlaceholder() {
    elements.previewTitle.textContent = '在這裡輸入標題';
    elements.previewBody.textContent = '這是內文的預覽區域，你可以直接點擊編輯，測試不同的文字效果。Font Mixer 會根據你選擇的氛圍，調配出最適合的字型組合。';
    elements.recipeName.textContent = '等待調酒中...';
    elements.recipeCode.textContent = '/* 選擇一種氛圍開始調酒 */';
  }

  function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');

    setTimeout(() => {
      elements.toast.classList.remove('show');
    }, 2500);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand('copy');
      showToast('已複製到剪貼簿！');
    } catch (err) {
      showToast('複製失敗，請手動複製');
    }

    document.body.removeChild(textarea);
  }

  // === Start ===
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
