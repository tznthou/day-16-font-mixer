/**
 * Font Mixer - Keyword Matcher
 * 關鍵字匹配器：將使用者輸入映射到配方
 */

const Matcher = {
  /**
   * 根據輸入文字找出最匹配的配方
   * @param {string} input - 使用者輸入的文字
   * @returns {object} - 匹配的配方物件
   */
  match(input) {
    if (!input || typeof input !== 'string') {
      return this.getDefault();
    }

    const normalizedInput = input.toLowerCase().trim();

    // 計算每個配方的匹配分數
    const scores = Object.values(RECIPES).map(recipe => ({
      recipe,
      score: this.calculateScore(normalizedInput, recipe.keywords)
    }));

    // 按分數排序，取最高分
    scores.sort((a, b) => b.score - a.score);

    // 如果最高分大於 0，返回該配方；否則返回預設
    if (scores[0].score > 0) {
      return scores[0].recipe;
    }

    return this.getDefault();
  },

  /**
   * [M04] 改進評分邏輯
   * 計算輸入與關鍵字的匹配分數
   * @param {string} input - 正規化後的輸入
   * @param {string[]} keywords - 配方的關鍵字陣列
   * @returns {number} - 匹配分數
   */
  calculateScore(input, keywords) {
    let score = 0;

    for (const keyword of keywords) {
      const normalizedKeyword = keyword.toLowerCase();

      // 完全匹配：5 分（最高優先）
      if (input === normalizedKeyword) {
        score += 5;
        continue; // 避免重複計分
      }

      // 輸入包含關鍵字：3 分（關鍵字需至少 2 字元）
      if (input.includes(normalizedKeyword) && normalizedKeyword.length >= 2) {
        score += 3;
        continue;
      }

      // 關鍵字包含輸入（部分匹配）：1 分（輸入需至少 3 字元避免誤判）
      if (normalizedKeyword.includes(input) && input.length >= 3) {
        score += 1;
        continue;
      }
    }

    return score;
  },

  /**
   * 取得預設配方（科技專業）
   * @returns {object} - 預設配方物件
   */
  getDefault() {
    return RECIPES.tech;
  },

  /**
   * 取得隨機配方
   * @returns {object} - 隨機配方物件
   */
  getRandom() {
    const recipeKeys = Object.keys(RECIPES);
    const randomIndex = Math.floor(Math.random() * recipeKeys.length);
    return RECIPES[recipeKeys[randomIndex]];
  },

  /**
   * 根據 ID 取得配方
   * @param {string} id - 配方 ID
   * @returns {object|null} - 配方物件或 null
   */
  getById(id) {
    return RECIPES[id] || null;
  },

  /**
   * 取得所有配方
   * @returns {object[]} - 所有配方的陣列
   */
  getAll() {
    return Object.values(RECIPES);
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Matcher;
}
