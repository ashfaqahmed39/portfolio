# Ashfaq Ahmed: portfolio

Personal portfolio of Ashfaq Ahmed, SQA Engineer in Dhaka. It is one fixed screen: scrolling switches between six full-screen pages and the page itself never scrolls.

Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Pages

| Page | What it shows |
|---|---|
| Index | Introduction |
| Products | Live demos of [Pixel Perfect UI](https://pixelperfectui.io/) and [Test360](https://test360.vivasoftltd.dev/) |
| Work | Projects on a year timeline, 2023 to 2026 |
| Code | GitHub repositories |
| About | Role, education, courses and badminton |
| Let's talk | Contact links and CV download |

Move between pages with the mouse wheel, arrow keys, a swipe, or the dots on the right.

## Run it locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Files

```
index.html     page content
style.css      all styles
main.js        navigation, demos, animation and data
favicon.svg    browser tab icon
Images/        photo, product icons and CV
```

## Common edits

| To change | Edit |
|---|---|
| Projects on the Work page | `WORK` in `main.js` |
| Repositories on the Code page | `REPOS` in `main.js` |
| Test360 testing areas | `AREAS` in `main.js` |
| Accent colour of each theme | `THEME_ACCENT` in `main.js` |
| Colour choices in the picker | `PRESETS` in `main.js` |
| About text and contact links | `index.html` |
| CV | replace `Images/Ashfaq-Ahmed-CV.pdf`, keeping the same name |

## Notes

- The site opens in the dark theme with a light blue accent. The light theme uses lime. A visitor's choice is saved in their browser.
- Animation is switched off for visitors who ask their system for reduced motion.
- The fonts (Anton, JetBrains Mono, Manrope) load from Google Fonts.
