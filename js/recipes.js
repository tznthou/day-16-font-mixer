/**
 * Font Mixer - Recipe Library
 * 字型配方庫：6 種氛圍配方
 */

const RECIPES = {
  luxury: {
    id: 'luxury',
    name: '金萃奢華',
    nameEn: 'The Luxury',
    description: '優雅高端，適合精品、婚禮、高級餐廳',
    keywords: ['奢華', '優雅', '高級', '精品', '婚禮', '高端', '豪華', 'luxury', 'elegant', 'expensive', 'premium', 'wedding', 'fancy'],
    preview: {
      title: 'The Grand Collection 頂級典藏',
      body: '在 Manhattan 最高的天際線上，我們為您打造一座私人殿堂。每一塊 Carrara 大理石、每一道光線，都是對品味的極致追求。This is not just a home, it\'s your legacy.'
    },
    fonts: {
      title: {
        family: "'Playfair Display', 'Noto Serif TC', serif",
        googleFamily: 'Playfair+Display:ital,wght@0,400;0,600;1,400'
      },
      body: {
        family: "'Noto Serif TC', 'Georgia', serif",
        googleFamily: 'Noto+Serif+TC:wght@400;600'
      }
    },
    css: {
      title: {
        fontStyle: 'italic',
        fontWeight: '400',
        letterSpacing: '0.05em',
        lineHeight: '1.3',
        color: '#d4af37'
      },
      body: {
        fontWeight: '400',
        letterSpacing: '0.02em',
        lineHeight: '2',
        color: 'rgba(255, 255, 255, 0.85)'
      }
    },
    glowColor: 'rgba(212, 175, 55, 0.3)'
  },

  tech: {
    id: 'tech',
    name: '矽谷脈動',
    nameEn: 'The Tech Pro',
    description: '科技專業，適合 SaaS、新創、科技產品',
    keywords: ['科技', '專業', '現代', '數位', '程式', '工程', 'tech', 'professional', 'modern', 'digital', 'saas', 'startup', 'code', 'developer'],
    preview: {
      title: 'Build Fast, Ship Faster 極速開發',
      body: '我們相信，最複雜的問題都有最簡潔的 Solution。用 AI-powered 的智慧 Workflow，讓你的 Team 效率提升 300%。不只是 Tool，是你征服未來的武器。'
    },
    fonts: {
      title: {
        family: "'Inter', 'Noto Sans TC', sans-serif",
        googleFamily: 'Inter:wght@400;500;600;700'
      },
      body: {
        family: "'Inter', 'Noto Sans TC', sans-serif",
        googleFamily: 'Noto+Sans+TC:wght@400;500;700'
      }
    },
    css: {
      title: {
        fontStyle: 'normal',
        fontWeight: '700',
        letterSpacing: '-0.02em',
        lineHeight: '1.2',
        color: '#f8fafc'
      },
      body: {
        fontWeight: '400',
        letterSpacing: '-0.01em',
        lineHeight: '1.7',
        color: 'rgba(248, 250, 252, 0.8)'
      }
    },
    glowColor: 'rgba(0, 245, 212, 0.3)'
  },

  cute: {
    id: 'cute',
    name: '粉紅泡泡',
    nameEn: 'The Bubble Pop',
    description: '可愛活潑，適合兒童、寵物、甜點品牌',
    keywords: ['可愛', '活潑', '甜美', '萌', '兒童', '寵物', '甜點', 'cute', 'fun', 'sweet', 'kids', 'pet', 'kawaii', 'adorable', 'playful'],
    preview: {
      title: 'Hello Cutie! 今天也要元氣滿滿',
      body: '嘿嘿～Welcome to 夢幻糖果屋！這裡有軟綿綿的 Marshmallow、亮晶晶的 Star Cookies，還有會跳舞的 Rainbow Pudding 喔！Come play with us～'
    },
    fonts: {
      title: {
        family: "'Fredoka', 'ZCOOL KuaiLe', 'Noto Sans TC', sans-serif",
        googleFamily: 'Fredoka:wght@400;500;600'
      },
      body: {
        family: "'ZCOOL KuaiLe', 'Noto Sans TC', sans-serif",
        googleFamily: 'ZCOOL+KuaiLe'
      }
    },
    css: {
      title: {
        fontStyle: 'normal',
        fontWeight: '600',
        letterSpacing: '0.02em',
        lineHeight: '1.4',
        color: '#ff6b9d',
        transform: 'rotate(-1deg)'
      },
      body: {
        fontWeight: '400',
        letterSpacing: '0.01em',
        lineHeight: '1.9',
        color: 'rgba(255, 182, 193, 0.95)'
      }
    },
    glowColor: 'rgba(255, 107, 157, 0.4)'
  },

  editorial: {
    id: 'editorial',
    name: '墨香書卷',
    nameEn: 'The Editorial',
    description: '文青出版，適合雜誌、部落格、書籍',
    keywords: ['文青', '出版', '書卷', '雜誌', '部落格', '閱讀', '文學', 'editorial', 'magazine', 'blog', 'book', 'literary', 'reading', 'article'],
    preview: {
      title: 'Midnight Reading 深夜咖啡館的詩集',
      body: '窗外的 Neon 燈忽明忽滅，Espresso 的苦澀在舌尖化開。翻開泛黃的書頁，那些被遺忘的 Verses，像是多年前寄出卻從未抵達的 Love Letter。We are all searching for answers.'
    },
    fonts: {
      title: {
        family: "'Lora', 'Noto Serif TC', serif",
        googleFamily: 'Lora:ital,wght@0,400;0,600;1,400'
      },
      body: {
        family: "'Noto Serif TC', 'Georgia', serif",
        googleFamily: 'Noto+Serif+TC:wght@400;600'
      }
    },
    css: {
      title: {
        fontStyle: 'normal',
        fontWeight: '600',
        letterSpacing: '0.03em',
        lineHeight: '1.5',
        color: '#e2e8f0'
      },
      body: {
        fontWeight: '400',
        letterSpacing: '0.01em',
        lineHeight: '2.2',
        color: 'rgba(226, 232, 240, 0.75)'
      }
    },
    glowColor: 'rgba(148, 163, 184, 0.3)'
  },

  startup: {
    id: 'startup',
    name: '霓虹新創',
    nameEn: 'The Neon Startup',
    description: '新創大膽，適合募資簡報、Landing Page',
    keywords: ['新創', '創業', '募資', '大膽', '未來', '破壞', 'startup', 'venture', 'bold', 'disrupt', 'future', 'innovation', 'pitch'],
    preview: {
      title: 'Disrupt Everything 顛覆一切',
      body: '傳統產業說 Impossible。Investors 說風險太高。Competitors 說我們瘋了。但三年後，他們都在問：How did you do it? 答案很簡單——我們從不問「能不能」，只問「How」。'
    },
    fonts: {
      title: {
        family: "'Space Grotesk', 'Noto Sans TC', sans-serif",
        googleFamily: 'Space+Grotesk:wght@400;500;600;700'
      },
      body: {
        family: "'Noto Sans TC', sans-serif",
        googleFamily: 'Noto+Sans+TC:wght@400;500;700'
      }
    },
    css: {
      title: {
        fontStyle: 'normal',
        fontWeight: '700',
        letterSpacing: '-0.01em',
        lineHeight: '1.2',
        color: '#00f5d4'
      },
      body: {
        fontWeight: '500',
        letterSpacing: '0',
        lineHeight: '1.8',
        color: 'rgba(248, 250, 252, 0.85)'
      }
    },
    glowColor: 'rgba(0, 245, 212, 0.4)'
  },

  street: {
    id: 'street',
    name: '街頭塗鴉',
    nameEn: 'The Street Art',
    description: '潮流街頭，適合潮牌、音樂、次文化',
    keywords: ['街頭', '潮流', '塗鴉', '嘻哈', '叛逆', '潮牌', 'street', 'urban', 'graffiti', 'hiphop', 'rebel', 'hypebeast', 'skateboard'],
    preview: {
      title: 'Break The Rules 我就是風格',
      body: '他們說要 Follow the rules，我們偏要 Break it。他們說這 Underground，我們讓它成為 Mainstream。從地下室到 Global，從 Graffiti 到 Museum。Style is not bought, it\'s lived.'
    },
    fonts: {
      title: {
        family: "'Bebas Neue', 'ZCOOL QingKe HuangYou', 'Noto Sans TC', sans-serif",
        googleFamily: 'Bebas+Neue'
      },
      body: {
        family: "'ZCOOL QingKe HuangYou', 'Noto Sans TC', sans-serif",
        googleFamily: 'ZCOOL+QingKe+HuangYou'
      }
    },
    css: {
      title: {
        fontStyle: 'normal',
        fontWeight: '400',
        letterSpacing: '0.1em',
        lineHeight: '1.1',
        color: '#ff006e',
        textTransform: 'uppercase'
      },
      body: {
        fontWeight: '400',
        letterSpacing: '0.02em',
        lineHeight: '1.8',
        color: 'rgba(255, 255, 255, 0.9)'
      }
    },
    glowColor: 'rgba(255, 0, 110, 0.4)'
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RECIPES;
}
