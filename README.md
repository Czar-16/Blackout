# Blackout ![Blackout Logo](./blackout_logo.svg)

> A simple, lightweight dark‑mode toggle extension for any website.

![Release Version](https://img.shields.io/badge/release-v1.0.0-blue.svg) ![License](https://img.shields.io/badge/license-MIT-lightgray.svg)

---

## Features

- **Toggle dark mode on any site** – instantly switch the current page to a dark theme.
- **Lightweight & fast** – minimal JavaScript and CSS, negligible impact on page load.
- **Simple UI** – a clean popup with a single on/off switch.
- **No Chrome Web Store** – distributed via GitHub Releases for full transparency.

## Installation

Because Blackout isn’t published on the Chrome Web Store, you’ll need to load it as an unpacked extension:

```bash
# 1️⃣ Download the latest release
curl -L -o blackout-v1.0.0.zip https://github.com/<your-username>/Blackout/releases/download/v1.0.0/blackout-v1.0.0.zip

# 2️⃣ Unzip the archive
unzip blackout-v1.0.0.zip -d blackout

# 3️⃣ Open Chrome and navigate to the extensions page
#    (or type chrome://extensions in the address bar).

# 4️⃣ Enable *Developer mode* (top‑right toggle).

# 5️⃣ Click “Load unpacked” and select the `blackout` folder you just extracted.
```

The extension will now appear in Chrome’s toolbar.

> **Note:** Chrome will show a “Developer mode extensions” warning. This is expected and safe for locally‑loaded extensions.

## How to Use

1. Click the **Blackout** icon in the Chrome toolbar.
2. Use the toggle switch in the popup to enable or disable dark mode on the current site.
3. The change is applied instantly and persists until you toggle it off or close the tab.

## Tech Stack

- **Manifest V3** – modern Chrome extension architecture.
- **Vanilla JavaScript** – `content.js`, `background.js`, `popup.js`.
- **HTML / CSS** – UI for the popup.

## Folder Structure

```
Blackout/
├── icons/
│   └── icon.png
├── background.js
├── blackout_logo.svg
├── content.js
├── manifest.json
├── popup.html
├── popup.js
└── styles.css
```

## Contributing

Contributions are welcome! Feel free to:

- Open an **issue** to report bugs or suggest features.
- Submit a **pull request** with improvements or new functionality.

All contributions are appreciated, whether you’re polishing the UI, adding site‑specific tweaks, or improving the dark‑mode algorithm.

## License

MIT License – see the [LICENSE](LICENSE) file for details.

---

> **⚠️ Not on Chrome Web Store** – This extension is distributed only via GitHub releases. Installing it requires loading it as an unpacked extension, which triggers Chrome’s developer‑mode warning. This is normal for self‑hosted extensions and does not indicate any security risk. Enjoy a darker web!
