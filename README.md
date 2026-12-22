# GenAI Ethics Simulator

An interactive, rule-based policy simulator for **Scenario 4: Generative AI in Universities**, submitted in partial fulfillment of the requirements for **IS 201 (Computer Ethics)**, Master of Information Systems, **University of the Philippines Open University (UPOU)** — First Semester, AY 2026–2027.

- **Live site:** https://is-201-ctrl-alt-ethics.github.io/genai-ethics-simulator/
- **Video presentation:** https://youtu.be/yVoEmUYB6p8
- **Repository:** https://github.com/is-201-ctrl-alt-ethics/genai-ethics-simulator

> **Disclaimer:** The simulator illustrates ethical trade-offs. All scores are hypothetical and do not predict real-world outcomes at any institution.

---

## Overview

Universities adopting or restricting generative AI face competing pressures across equity, academic integrity, privacy, governance, environmental impact, learning, and faculty workload. Rather than hiding weights inside a black box, this simulator encodes **9 institutional policy decisions**, **8 ethical indicators**, and **6 cross-variable interaction rules** into a single inspectable data file backed by **40 verified primary sources**.

Users can test four preset institutional stances — *Cautious ban*, *Open adoption*, *Guided integration*, and *Middle path* — or build a custom policy, pin any configuration to compare side by side, and trace every point change back to its rule, evidence tier, and citation.

### Evidence Tiers

Every rule effect starts from a baseline of **50** (clamped to `0–100`) and is bounded by the strength of its supporting evidence:

| Tier | Basis | Max effect per rule |
| :--- | :--- | :---: |
| **Tier 1** | Empirical study or legal requirement | ±20 pts |
| **Tier 2** | Institutional precedent, guidance, preprint, or working paper | ±12 pts |
| **Tier 3** | Transparently labeled assumption (no direct empirical measurement) | ±7 pts |

---

## Site Structure

The site is four static HTML pages served directly from GitHub Pages with no runtime framework or server-side build step:

| Page | Purpose |
| :--- | :--- |
| [`index.html`](index.html) | Overview, interactive policy-balance illustration, group overview, and centered video presentation lightbox (`youtube-nocookie.com`) |
| [`simulator.html`](simulator.html) | Interactive policy builder with 9 decision controls, 8 indicator bars, 4 presets, pin-and-compare view, and live rule breakdown |
| [`model.html`](model.html) | Complete rule tables, evidence-tier caps, interaction rules, and explicit model limitations |
| [`references.html`](references.html) | All 40 verified sources, AI-use declaration, and [confirmed member contributions](https://is-201-ctrl-alt-ethics.github.io/genai-ethics-simulator/references.html#contributions) |

### Key Implementation Details

- **Zero-build static deployment:** Plain HTML, CSS, and vanilla ES modules (`js/*.js`). Tailwind CSS v4 is compiled ahead of time from `css/input.css` into the committed `css/site.css`.
- **Works over both HTTP and `file://`:** Opening `index.html` directly from disk automatically falls back to `data/bundle.js` (and offers a direct YouTube link in place of the iframe), so cloned copies work even without a local server.
- **Light and dark themes:** The header switch offers Auto (follows the device, live), Light and Dark, and remembers the choice (`js/theme.js`; dark colour tokens in `css/input.css`).
- **Smooth navigation & loading states:** Uses Cross-Document View Transitions, Speculation Rules prefetch/prerender (over HTTP/HTTPS), and surface-matched skeleton placeholders.

---

## Running Locally

### Option 1: Open directly from disk

Open `index.html` directly in any modern browser. The `file://` fallback loads `data/bundle.js` automatically with full simulator functionality.

### Option 2: Run a local web server (recommended)

Serving over HTTP enables the embedded YouTube player, Speculation Rules, and Cross-Document View Transitions:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

---

## Development & Verification

Node.js (v22+ recommended) is only required when modifying data files, editing Tailwind classes, or running automated checks.

```bash
# Install Tailwind CLI (only needed when rebuilding styles)
npm install

# Rebuild data/bundle.js after editing data/model.json, data/references.json, or data/site.json
npm run build:data

# Rebuild css/site.css after editing css/input.css or Tailwind classes in *.html / js/*.js
npm run build:css
# Or watch continuously while editing:
npm run watch:css

# Validate model minimums, distinct interaction pairs, tier caps, citations, and bundle sync
npm run check

# Run scoring engine unit tests (9 tests)
npm test
```

GitHub Actions ([`.github/workflows/check.yml`](.github/workflows/check.yml)) automatically runs `node tools/check-model.js` and `node --test tests/*.test.js` on every push and pull request.

### Updating Model Values

1. Edit [`data/model.json`](data/model.json) (keeping each effect within its evidence tier's cap) and [`data/references.json`](data/references.json) if adding or updating citations.
2. Run `npm run build:data` to regenerate [`data/bundle.js`](data/bundle.js).
3. Run `npm run check` and `npm test` (updating expected preset scores in [`tests/engine.test.js`](tests/engine.test.js) if deliberate rule adjustments change them).

---

## Repository Layout

```text
.
├── index.html, simulator.html, model.html, references.html
├── assets/            # Favicon SVG and Open Graph share card (1200x630)
├── css/               # Tailwind v4 source (input.css) and compiled stylesheet (site.css)
├── data/              # model.json, references.json, site.json, and file:// bundle.js
├── js/                # Scoring engine (engine.js), shared chrome (common.js), page scripts
├── tools/             # Data bundler (build-data.js) and model validator (check-model.js)
├── tests/             # Engine unit tests (engine.test.js)
├── docs/              # Requirements, model design notes, member intake notes, and source reviews
├── robots.txt         # Search crawler directives
└── sitemap.xml        # Site map for GitHub Pages
```

Key documentation:
- **Project requirements:** [docs/requirements/final-req.md](docs/requirements/final-req.md)
- **Model design & rationale:** [docs/model/model-design-draft.md](docs/model/model-design-draft.md)
- **Source verification notes:** [docs/research/reviews/HANDOFF.md](docs/research/reviews/HANDOFF.md)
- **Project plan:** [PLAN.md](PLAN.md)

---

## Team — Ctrl+Alt+Ethics

- **Baysac, Bianca Caitlin A.** — Foundational model concept and structure; university GenAI policy research; model review
- **Nierras, Kyle Anthony F.** — AI detection, integrity, and fairness literature review; website design critique; model review
- **Pastoril, Graeme Xyber N.** — Learning outcomes research; model operationalization, simulator and site implementation; primary source verification; video editing; model review
- **Ramos, Ma Rowena L.** — Student data privacy and vendor terms research; Philippine Data Privacy Act (RA 10173, NPC Advisory 2024-04) and EU AI Act mapping; model review
- **Susada, Romel A.** — Generative AI environmental sustainability literature review; initial video script draft; model review

Full member contributions and the group's **AI-use declaration** are published on the [References & Contributions](https://is-201-ctrl-alt-ethics.github.io/genai-ethics-simulator/references.html#contributions) page.
