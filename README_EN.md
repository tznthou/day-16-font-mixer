# Font Mixer

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-f7df1e.svg)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Google Fonts](https://img.shields.io/badge/Google-Fonts-4285f4.svg)](https://fonts.google.com/)

[← Back to Muripo HQ](https://tznthou.github.io/muripo-hq/) | [中文](README.md)

A vibe-based font pairing tool. Enter how you feel, and the system instantly mixes a "visual cocktail" — using algorithm-level CSS tweaks to blend Google Fonts into luxury, cute, professional, and more aesthetics.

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

## License

This project is licensed under [Apache License 2.0](LICENSE).

All Google Fonts used are open source. Please refer to each font's license terms.
