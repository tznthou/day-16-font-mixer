/**
 * Font Mixer - Main Application
 * 主應用程式：UI 互動與狀態管理
 */

(function() {
  'use strict';

  // === [H03] 全域錯誤處理 ===
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    showErrorToast('抱歉，發生了一個錯誤。請重新整理頁面再試一次。');
  });

  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    showErrorToast('操作失敗，請稍後再試。');
  });

  function showErrorToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    if (toast && toastMessage) {
      toastMessage.textContent = message;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }
  }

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
    // [H03] 檢查必要 DOM 元素是否存在
    const requiredElements = ['shaker', 'vibe-input', 'mix-btn', 'coaster', 'preview-card', 'preview-title', 'preview-body'];
    for (const id of requiredElements) {
      if (!document.getElementById(id)) {
        console.error(`Required element #${id} not found`);
        showErrorToast('頁面載入失敗，請重新整理。');
        return;
      }
    }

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

    // [M03] 事件委派：處理動態建立的複製按鈕
    elements.recipeFonts.addEventListener('click', (e) => {
      const copyFontBtn = e.target.closest('.copy-font-btn');
      if (copyFontBtn && currentRecipe) {
        const googleFontsUrl = generateGoogleFontsUrl(currentRecipe);
        const fontLinkCode = `<link href="${googleFontsUrl}" rel="stylesheet">`;
        handleCopyFontLink(fontLinkCode, copyFontBtn);
      }
    });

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

  // [M02] 改進空白字元檢查
  function handleEmptyEditable(e) {
    const el = e.target;
    const content = el.textContent.trim();

    // 檢查是否只有空白字元、換行或不可見字元
    const hasVisibleContent = content.length > 0 && /\S/.test(content);

    if (!hasVisibleContent) {
      // 清空所有內容（包含空白）後填入 placeholder
      el.textContent = '';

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
  // [H01] 修正 XSS：改用 DOM API 取代 innerHTML
  function updateRecipeCode(recipe) {
    const code = generateDisplayCSS(recipe);
    elements.recipeCode.textContent = code;

    // 更新字型連結 - 使用 DOM API 安全建構
    const googleFontsUrl = generateGoogleFontsUrl(recipe);

    // 清空容器
    elements.recipeFonts.textContent = '';

    // 建構 header
    const header = document.createElement('div');
    header.className = 'recipe-fonts-header';

    const headerText = document.createElement('p');
    headerText.textContent = 'Google Fonts 連結：';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-font-btn';

    const copyBtnText = document.createElement('span');
    copyBtnText.className = 'copy-font-btn-text';
    copyBtnText.textContent = 'Copy';
    copyBtn.appendChild(copyBtnText);

    header.appendChild(headerText);
    header.appendChild(copyBtn);

    // 建構 code block - 使用 textContent 避免 XSS
    const codeBlock = document.createElement('code');
    codeBlock.id = 'font-link-code';
    codeBlock.textContent = `<link href="${googleFontsUrl}" rel="stylesheet">`;

    // 建構提示文字
    const tip = document.createElement('p');
    tip.className = 'vibe-coding-tip';
    tip.textContent = '💡 Vibe Coding 小技巧：直接複製這行貼給你的 AI 助手（Cursor、Claude、Copilot...），告訴它「我要用這個字型」，它就懂了！';

    // 組裝 DOM
    elements.recipeFonts.appendChild(header);
    elements.recipeFonts.appendChild(codeBlock);
    elements.recipeFonts.appendChild(tip);

    // 事件由 bindEvents 的事件委派處理，不再重複綁定
  }

  // 複製 Google Fonts 連結
  function handleCopyFontLink(fontLinkCode, btn) {
    navigator.clipboard.writeText(fontLinkCode)
      .then(() => {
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

  // [M01] 加入 Google Fonts URL 驗證
  function generateGoogleFontsUrl(recipe) {
    const families = new Set();

    // 收集所有字型
    if (recipe.fonts.title.googleFamily) {
      families.add(recipe.fonts.title.googleFamily);
    }
    if (recipe.fonts.body.googleFamily) {
      families.add(recipe.fonts.body.googleFamily);
    }

    // 驗證字型名稱格式（只允許安全字元）
    const safeFamilies = Array.from(families).filter(family => {
      // Google Fonts family 格式：字母、數字、+、:、;、,、@、= 等
      const isValid = /^[a-zA-Z0-9+:\-;,@=.]+$/.test(family);
      if (!isValid) {
        console.warn(`Invalid Google Fonts family name: ${family}`);
      }
      return isValid;
    });

    // 如果沒有有效字型，使用 fallback
    if (safeFamilies.length === 0) {
      console.error('No valid font families found, using fallback');
      return 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap';
    }

    // 組合 URL
    const familyParams = safeFamilies.join('&family=');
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

  // [M06] 改進 Clipboard API 降級方案
  function fallbackCopy(text) {
    // 檢查 execCommand 是否支援
    if (!document.queryCommandSupported || !document.queryCommandSupported('copy')) {
      showCopyModal(text);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.setAttribute('readonly', ''); // 避免行動裝置鍵盤彈出
    document.body.appendChild(textarea);

    // iOS Safari 相容性
    textarea.contentEditable = true;
    textarea.readOnly = false;

    const range = document.createRange();
    range.selectNodeContents(textarea);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    textarea.setSelectionRange(0, 999999);

    try {
      const successful = document.execCommand('copy');
      if (successful) {
        showToast('已複製到剪貼簿！');
      } else {
        showCopyModal(text);
      }
    } catch (err) {
      console.error('execCommand failed:', err);
      showCopyModal(text);
    }

    document.body.removeChild(textarea);
    selection.removeAllRanges();
  }

  // 顯示手動複製 Modal
  function showCopyModal(text) {
    // 建立 Modal
    const modal = document.createElement('div');
    modal.className = 'copy-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.8);display:flex;align-items:center;justify-content:center;z-index:9999;';

    const content = document.createElement('div');
    content.style.cssText = 'background:var(--bg-card,#1e293b);padding:1.5rem;border-radius:0.5rem;max-width:90%;max-height:80%;overflow:auto;';

    const title = document.createElement('h3');
    title.textContent = '請手動複製以下內容';
    title.style.cssText = 'color:var(--text-primary,#f8fafc);margin-bottom:1rem;';

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.readOnly = true;
    textarea.style.cssText = 'width:100%;min-height:200px;background:var(--bg-secondary,#0f172a);color:var(--text-primary,#f8fafc);border:1px solid var(--bg-card,#334155);border-radius:0.25rem;padding:0.75rem;font-family:monospace;font-size:0.875rem;';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '關閉';
    closeBtn.style.cssText = 'margin-top:1rem;padding:0.5rem 1rem;background:var(--neon-cyan,#00f5d4);color:#0f172a;border:none;border-radius:0.25rem;cursor:pointer;font-weight:600;';
    closeBtn.addEventListener('click', () => modal.remove());

    content.appendChild(title);
    content.appendChild(textarea);
    content.appendChild(closeBtn);
    modal.appendChild(content);
    document.body.appendChild(modal);

    // 自動選取文字
    textarea.focus();
    textarea.select();
  }

  // === Start ===
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
