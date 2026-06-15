# MD5 Hash Checker

A browser-based web application for generating, verifying, and comparing MD5 hashes — entirely client-side with no server required.

## Features

| Feature | Description |
|---|---|
| Hash Generator | Enter any text and instantly compute its MD5 hash |
| Hash Verifier | Check whether a text string matches a given MD5 hash |
| Hash Comparator | Compare two MD5 hash values side by side |
| Copy to Clipboard | One-click copy of any generated hash |
| Clear All | Reset every field and result at once |

## Project Structure

```
project 2/
├── index.html   — App structure and markup
├── style.css    — Responsive styles and animations
├── script.js    — All logic (generate, verify, compare, copy, clear)
└── README.md    — This file
```

## How to Run

1. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Brave).
2. No installation or server needed — everything runs in the browser.

## Keyboard Shortcuts

| Context | Shortcut | Action |
|---|---|---|
| Generator textarea | `Ctrl + Enter` | Generate hash |
| Verifier fields | `Enter` | Verify hash |
| Comparator Hash B | `Enter` | Compare hashes |

## Technology Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **JavaScript (ES6)** — DOM manipulation, Clipboard API
- **CryptoJS 4.1.1** — MD5 computation via CDN

## Validation Rules

| Field | Rule |
|---|---|
| Text Input | Cannot be empty |
| Hash Input | Exactly 32 hexadecimal characters |
| Compare Inputs | Both fields required, both must be valid MD5 |

## Example

```
Input Text  : hello
MD5 Hash    : 5d41402abc4b2a76b9719d911017c592
```

## Security Note

All data is processed exclusively in your browser. Nothing is sent to any external server.

---
© 2026 MD5 Hash Checker · Built with HTML, CSS & JavaScript
