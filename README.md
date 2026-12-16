# Christopher Damian Munene — Terminal CV & Portfolio

**Live Site:** https://chrisdamian.github.io/Munene-consult/  
**Unlisted Owner Panel (QR + Interactions):** https://chrisdamian.github.io/Munene-consult/owner-panel.html

---

## Project Evolution

1. **Initial Version (`Munene-consult` / MCD Cloud Infrastructure)**:
   - Started as a React + Vite + Tailwind consulting landing page (`src/`, `CV_26.pdf`).
2. **Digital Business Card & CV Prototype**:
   - Prototyped a standalone static site with a 3D flippable business card, vCard `.vcf` export, and tabbed CV.
3. **Terminal-Style CV & Portfolio (Current Live Site in `/docs`)**:
   - Refurbished into a clean, zero-build **Terminal-Style CV** mirroring `CV_26.pdf`, featuring:
     - **Header-Only Matrix Numbers Rain**: Classic falling green `0–9` digits in `<header>` behind a readability scrim.
     - **Interactive Terminal Shell**: `visitor@munene-cv:~$` prompt supporting `help`, `whoami`, `summary`, `skills`, `experience`, `education`, `certs`, `projects`, `play`, `references`, `contact`, and `clear`, with `Tab` autocomplete and `↑/↓` history.
     - **Micro-Animations & Scrollspy**: Magnetic CTA buttons, toggle squash feedback, origin-aware top-bar menu, snappy boot skeleton handoff, and `IntersectionObserver` active scrollspy on `./nav` pills.
     - **Interactive Engagement Game (`./play_pong.sh`)**: Built-in HTML5 `<canvas>` Terminal Ping Pong mini-game (mouse, touch, and keyboard `↑/↓` or `W/S`).
     - **Privacy & Redaction**: Referee names and phone numbers are redacted from the public page (*"References Available Upon Request"*).
     - **Cookie Consent & Privacy Policy**: Full Cookie & Privacy Policy modal + consent banner gating all analytics.
     - **Consent-Gated Analytics (`abacus.jasoncameron.dev`)**: Only when a visitor clicks **Accept Analytics**, records anonymous aggregate counters for visits, mobile vs. desktop, LinkedIn vs. direct/QR referrer, LinkedIn clicks, CV PDF downloads, vCard saves, Contact form submissions, and Ping Pong plays.
     - **Direct Email Contact Form**: Sends inquiries directly to `cdaymian@gmail.com` via `formsubmit.co` AJAX.
     - **Private Unlisted Owner Panel (`owner-panel.html`)**: Separate unlisted page for generating/downloading your shareable QR codes (`Live CV`, `vCard`, `LinkedIn`) and viewing live interaction metrics.

---

## Repository Structure

```text
Munene-consult/
├── docs/                       # Live GitHub Pages root (Deploy from main -> /docs)
│   ├── index.html              # Public Terminal CV & Portfolio
│   ├── style.css               # Terminal theme, Matrix header, animations, Pong & modal styles
│   ├── script.js               # Matrix rain, interactive shell, Pong, consent-gated analytics
│   ├── owner-panel.html        # Unlisted private QR generator & interaction dashboard
│   ├── .nojekyll
│   └── assets/
│       ├── profile.jpg
│       ├── christopher-presenting.jpg
│       ├── christopher-munene.vcf
│       └── CV_26.pdf
├── card/                       # Mirror of static site
└── README.md                   # This project documentation
```

---

## Local Development & Automated Tests

The source workspace (`munene-card/`) includes a Python `unittest` suite (`munene-card/tests/test_site.py`) covering file integrity, reference redaction, JS syntax (`node --check`), Abacus API reachability, and local HTTP serving:

```bash
# Preview locally
python -m http.server 8000 --directory docs

# Run automated tests (from parent workspace)
python -m unittest discover -s munene-card/tests -v
```
