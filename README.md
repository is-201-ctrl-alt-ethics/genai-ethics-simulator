# GenAI Ethics Simulator

IS 201 (Computer Ethics) final group project by **Ctrl+Alt+Ethics**, University of the Philippines.

An interactive, rule-based simulator for **Scenario 4: Generative AI in Universities**. Users set institutional policy on generative AI in teaching, assessment and administration, and the model shows the effects on equity, governance, sustainability and other dimensions.

- **Live site:** https://is-201-ctrl-alt-ethics.github.io/genai-ethics-simulator/
- **Requirements:** [docs/requirements/final-req.md](docs/requirements/final-req.md)
- **Plan:** [PLAN.md](PLAN.md)
- **Due:** December 20, 2026, 11:59:59 PM (GMT+8)

> The simulator illustrates ethical trade-offs. It does not predict real outcomes; all scores are hypothetical.

## Site (four pages)

`index.html` Home · `simulator.html` Simulator · `model.html` How the Model Works · `references.html` References, AI use and
contributions. The header, footer and shared helpers come from `js/common.js`. Group, members, the AI-use declaration and the
model-wide limitations are in `data/site.json`; set `youtubeId` there once the video is uploaded.

## Draft model

The simulator runs from one data file: `data/model.json` (variables, indicators, rules, interactions) with
citations in `data/references.json`. The reasoning behind each value is in
[docs/model/model-design-draft.md](docs/model/model-design-draft.md) (PDF: build `docs/model/model-design-draft.tex`).

- **Preview locally:** the page loads JSON, so open it through a server, not as a file:
  `python -m http.server 8000`, then visit http://localhost:8000/.
- **Styles:** Tailwind CSS v4. Edit classes in the four `*.html` pages or `js/*.js` (keep class names as whole strings), then
  `npm install` once and `npm run build:css` (or `npm run watch:css` while working). Commit the rebuilt `css/site.css`:
  Pages serves it as is, with no build step. Design tokens (paper neutrals, ink text, UP maroon accent, moss/clay for
  gains/losses, Instrument Sans + Newsreader) live in `css/input.css`.
- **Check the model:** `node tools/check-model.js` (counts, distinct interaction pairs, tier caps, sources).
- **Run the tests:** `node --test tests/*.test.js`. CI runs both on every push.
- **Change a value:** edit `data/model.json`, keep each effect within its tier's cap, and update the sample-run
  expectations in `tests/engine.test.js` if they change.
