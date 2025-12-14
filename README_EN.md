# Font Mixer

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-f7df1e.svg)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Google Fonts](https://img.shields.io/badge/Google-Fonts-4285f4.svg)](https://fonts.google.com/)

[← Back to Muripo HQ](https://tznthou.github.io/muripo-hq/) | [中文](README.md)

A vibe-based font pairing tool. Enter how you feel, and the system instantly mixes a "visual cocktail" — using algorithm-level CSS tweaks to blend Google Fonts into luxury, cute, professional, and more aesthetics.

---

## Changelog

### 2025-12-14 Security & Stability Improvements

- Fixed XSS vulnerability (innerHTML → DOM API)
- Strengthened Content Security Policy (removed unsafe-inline)
- Added global error handling
- Improved keyword matching algorithm
- Enhanced Clipboard API compatibility
- Added keyboard navigation focus styles

---

## Features

- **Vibe Input**: Enter any feeling keyword for smart font recipe matching
- **Random Mix**: Leave input empty and hit mix for a surprise cocktail
- **6 Curated Recipes**: Covering luxury, tech, cute, editorial, startup, and street styles
- **Live Preview**: Shaking animation followed by instant results
- **Editable Text**: Click preview area to test your own copy
- **One-Click Export**: Copy complete CSS (including Google Fonts link)
- **Separate Font Link Copy**: Copy just the Google Fonts `<link>` tag
- **Vibe Coding Friendly**: Copy font link and paste to AI assistants (Cursor, Claude, Copilot)
- **Quick Tags**: Click preset tags to quickly experience different styles
- **Help Page**: Built-in bar-themed usage guide
- **Dark Bar Aesthetic**: Modern minimalist interface with neon accents

---

## Recipe Overview

| Recipe | Vibe | English Font | Chinese Font | Use Case |
|--------|------|--------------|--------------|----------|
| **The Luxury** | Elegant | Playfair Display | Noto Serif TC | Luxury brands, weddings |
| **The Tech Pro** | Professional | Inter | Noto Sans TC | SaaS, tech products |
| **The Bubble Pop** | Cute | Fredoka | ZCOOL KuaiLe | Kids, pets, desserts |
| **The Editorial** | Literary | Lora | Noto Serif TC | Magazines, blogs, books |
| **The Neon Startup** | Bold | Space Grotesk | Noto Sans TC | Pitch decks, landing pages |
| **The Street Art** | Urban | Bebas Neue | ZCOOL QingKe HuangYou | Streetwear, music, subculture |

---

## Quick Start

```bash
# Open directly in browser
open index.html

# Or use local server (recommended)
npx serve .
```

### How to Use

1. **Enter your vibe**: Type in the input, e.g., "luxury", "cute", "tech"
2. **Click Mix**: Press the "Mix" button or hit Enter
3. **See results**: Watch the shaking animation, preview shows the mix
4. **Edit & test**: Click preview text to input your own copy
5. **Copy & go**: Click "Copy CSS" to use in your project

---

## Project Structure

```
day-16-font-mixer/
├── index.html              # Main page
├── help.html               # Help page
├── css/
│   └── style.css           # Styles (dark bar theme)
├── js/
│   ├── app.js              # Main application
│   ├── recipes.js          # Recipe library (6 recipes)
│   └── matcher.js          # Keyword matcher
├── README.md               # Documentation (Chinese)
└── README_EN.md            # Documentation (English)
```

---

## Note on Chinese Font Support

⚠️ **Important**

The **ZCOOL font family** (ZCOOL KuaiLe, ZCOOL QingKe HuangYou) used in this tool are primarily **Simplified Chinese fonts**. Some Traditional Chinese characters may be missing.

**How the system handles this**:
```css
font-family: 'ZCOOL KuaiLe', 'Noto Sans TC', sans-serif;
```

When a character is missing, the browser automatically falls back to Noto Sans TC. There may be slight visual inconsistencies, but no broken characters.

---

## Reflections

### The Bartender's Philosophy

Fonts are like cocktails. The same base spirit (typeface), mixed with different recipes (CSS tweaks), can produce entirely different flavors.

- **Playfair Display** with `font-style: italic` and `letter-spacing: 0.05em` instantly transforms from ordinary serif to luxury brand.
- **Inter** with `letter-spacing: -0.02em` — the tighter tracking immediately gives it that Silicon Valley tech vibe.
- **Fredoka** with `transform: rotate(-1deg)` — playfulness emerges naturally.

Good design doesn't require expensive paid fonts. Know how to mix, and Google Fonts can serve up Michelin-star visual feasts.

### About "Feeling"

This tool attempts to answer a question: **Can the "feeling" in a designer's mind be quantified?**

When a client says "I want it to feel premium," they're actually saying: italic, wider letter-spacing, gold accents, serif.
When a boss says "make it look techy," they're saying: sans-serif, tight tracking, cool white, bold.

Font Mixer turns these unspoken rules into recipes, letting anyone mix professional visual cocktails.

### A Word for Vibe Coders

For many Vibe Coders, font selection has only one criterion: **if it looks good, it's good**.

With the advancement of Large Language Models, maybe you really don't need to pick fonts yourself anymore — just tell an AI "pick me a font with good vibes" and it'll give you an answer. But here's the problem: from imagination alone, you don't actually know what "looks good" means. The "luxury feel" in your head and the actual visual output often have a massive gap between them.

That's why I built this tool. It's not just about picking fonts — it's about **visualizing the "good" from your imagination**.

But there's a deeper question worth pondering:

> **When AI picks fonts for you, it's selecting the statistically "optimal solution" — the combination most people find appealing. But is that really what YOU want?**

AI gives you the average, the consensus, the safe choice. It won't surprise you, won't challenge your aesthetics, and certainly won't help you find that "niche but perfectly matching your taste" option.

Next time you let AI pick your fonts, ask yourself:

- What's the difference between this choice and picking randomly?
- Does this truly reflect my taste, or the masses' taste?
- If I chose myself, what would I pick?

Maybe the answer will be the same. But at least, it'll be **your** choice.

---

## License

This project is licensed under [Apache License 2.0](LICENSE).

All Google Fonts used are open source. Please refer to each font's license terms.
