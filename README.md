# Search Toggle UI Upgrade — Runnable Project

Recreation of the uploaded **“SEARCH TOGGLE UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Search
- Small circular search button centered in a white rounded panel.
- Click expands it into a horizontal search field.
- Placeholder “Search...”.
- Clear (×) button.
- Smooth width and opacity transitions.

### Premium Search
- Teal outlined circular search button.
- Click expands into a wide rounded search field.
- Teal search icon, “Search anything...” placeholder and close/clear control.
- Soft teal glow and floating decorative particles.
- “Esc — Press Esc to close” helper.
- Smooth expansion with a cubic-bezier transition.
- Focus automatically moves to the input after opening.

## Working interactions
- Click search icon to open either search control.
- Enter text and press Enter to show a local search-ready confirmation.
- Clear (×) empties the input; when already empty, it closes the control.
- Press Escape to close an open search.
- Basic and Premium search states work independently.

## Readable source code transcribed from the video

### HTML (visible portion)

```html
<div class="premium-search" id="premiumSearch">
  <span class="premium-icon"></span>
  <input type="text" class="premium-input">
  <span class="close-btn" id="closeBtn">
    <span class="material-symbols-rounded">
      close
    </span>
  </span>
</div>
<div class="esc"></div>
```

### CSS (readable portions)

```css
.premium-search {
  width: 56px;
  height: 56px;
  border: 2px solid #24B1B1;
  border-radius: 50%;
  background: #fff;
  color: #24B1B1;
  overflow: hidden;
  z-index: 10;
  box-shadow: 0 10px 30px rgba(36, 177, 177, .12);
  transition: all .75s cubic-bezier(.16, 1, .3, 1);
}

.premium-search.open {
  width: 430px;
  height: 76px;
  border-radius: 18px;
  transform: translate(-50%, -50%);
  box-shadow: 0 18px 45px rgba(36, 177, 177, .14),
    0 0 35px rgba(36, 177, 177, .20);
}

.premium-wrap.open .particle {
  opacity: .4;
  animation: floatParticle 2.8s ease-in-out infinite;
}
```

### JavaScript (readable portion)

```js
premiumSearch.addEventListener("click", function(e) {
  if (premiumSearch.classList.contains("open")) return;
  premiumSearch.classList.add("open");
  premiumWrap.classList.add("open");
  setTimeout(function() {
    premiumInput.focus();
  }, 650);
});
```

The source snippets above preserve the readable on-screen code. The basic search, clear/close behavior, responsive sizing, particles and the rest of the standalone implementation are completed/reconstructed from the visible video behavior.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
search-toggle-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a runnable recreation based on the visible video and readable code fragments, not a byte-for-byte extraction of the creator's complete original source project. Search submission is a local demo confirmation; it is not connected to a backend search service.
