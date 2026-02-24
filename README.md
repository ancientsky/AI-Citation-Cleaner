# AI Citation Cleaner ✨ (AI 標籤純淨複製)

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

A lightweight Chrome Extension that cleanly copies AI-generated responses (e.g., from ChatGPT, Gemini, Claude) by stripping out annoying citation tags (like `[1]`, `+2`) while **perfectly preserving rich text formatting** (bold, bullet points, etc.).

這是一個輕量級的 Chrome 擴充功能，讓你在複製 AI 聊天機器人的回覆時，一鍵自動洗淨煩人的引用標籤（如 `[1]`、`+2`），並**完美保留原始的排版格式**（粗體、項目符號等）。

## Features (功能特色)
- [cite_start]🧹 **Smart Cleaning**: Removes tags like `[cite: 1]`, `[1, 2]`, and `+1` automatically via RegEx string manipulation.
- 🎨 **Rich Text Support**: Keeps your bold text, italics, and bullet points intact for Word/Google Docs.
- 🌍 **i18n Support**: Auto-detects browser language (English & Traditional Chinese supported).
- 🖱️ **Context Menu Integration**: Just highlight, right-click, and copy!

## Installation (安裝方式)
### 從開發者模式安裝 (Manual Install)
1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the `CleanCopyExt` folder.
5. Highlight any text, right-click, and select "✨ Clean AI Tags & Copy (Keep Format)".

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.