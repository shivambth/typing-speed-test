# Typing Speed Test

A real-time typing speed test application built with vanilla HTML5, CSS3, and JavaScript (ES6+). Track your words per minute (WPM), accuracy, and improve your typing skills with multiple test durations and themes.

## Features

- **Real-time WPM Calculation** - Characters typed / (time in minutes × 5)
- **Accuracy Tracking** - Correct characters / total characters typed
- **Multiple Time Options** - 30s, 60s, 90s, 120s, and Unlimited mode
- **Character-by-Character Feedback** - Visual highlighting for correct/incorrect keystrokes
- **End-of-Test Summary** - WPM, accuracy, time, and best score comparison
- **Theme Presets** - Light, Dark, Hacker (green-on-black), Retro (amber-on-brown), Nightmare (red-on-dark)
- **Persistent Best Scores** - Saved per duration type to localStorage
- **Responsive Design** - Works on desktop and mobile
- **Accessibility** - ARIA labels, semantic HTML, keyboard navigation, focus indicators

## Demo

Open `index.html` in a browser to start typing.

## Controls

| Action | Key |
|--------|-----|
| Type | Any character key |
| Backspace | Backspace (moves cursor back) |
| Open Settings | ⚙️ button or Ctrl+, |
| Close Modal | Escape |
| Restart Test | Ctrl+Enter (after completion) |
| Toggle Theme | 🌙/☀️ button in header |

## Project Structure

```
typing-speed-test/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling with 5 theme presets
├── script.js       # Test logic, WPM calculation, state management
└── README.md       # This file
```

## Technical Details

### WPM Calculation
```
WPM = (Correct Characters / 5) / Minutes Elapsed
```
Standard formula where 1 word = 5 characters.

### Accuracy Calculation
```
Accuracy = (Correct Characters / Total Characters Typed) × 100
```

### Themes
All themes use CSS variables defined in `:root` and `[data-theme="..."]` selectors:

| Theme | Colors | Use Case |
|-------|--------|----------|
| Light | Light gray background, dark text | Default, daylight |
| Dark | Dark gray background, light text | Low light, reduced eye strain |
| Hacker | Black background, green text | Terminal aesthetic |
| Retro | Brown background, amber text | Vintage terminal |
| Nightmare | Dark red background, red text | High contrast, dramatic |

### Persistence
- Best WPM per duration: `localStorage['typing_best_scores']`
- Settings (duration, theme): `localStorage['typing_settings']`

### Word Generation
Uses a 100+ word dictionary of common English words. Words are shuffled and repeated to generate an endless stream.

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

Requires: `localStorage`, `CSS Variables`, `Flexbox`, `CSS Grid`

## Accessibility

- Semantic HTML5 (`<main>`, `<section>`, `<header>`, `<footer>`)
- ARIA labels on all interactive elements
- `aria-live="polite"` for real-time stats updates
- Focus indicators on all interactive elements
- Keyboard navigation throughout
- Screen reader compatible

## Customization

### Adding Themes
Add new `[data-theme="name"]` block in `styles.css` with CSS variable overrides:
```css
[data-theme="mytheme"] {
  --bg-primary: #yourcolor;
  --bg-secondary: #yourcolor;
  --text-primary: #yourcolor;
  --text-muted: #yourcolor;
  --accent-primary: #yourcolor;
  --correct: #yourcolor;
  --incorrect: #yourcolor;
  --caret: #yourcolor;
  --border-color: #yourcolor;
}
```

### Modifying Word List
Edit the `WORDS` array in `script.js` to add/remove words.

### Adding Durations
Add `<option>` elements to `#duration-select` in `index.html`.

## Development

No build step required. Open `index.html` directly in a browser.

For local development with live reload:
```bash
npx serve .
# or
python -m http.server
```

## License

MIT License - Feel free to use and modify for your own projects.