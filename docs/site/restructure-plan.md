# Site restructure: four pages (in progress)

Started 2026-12-04. The professor's updated brief (https://reinald-dp.github.io/is201/final-proj#checklist,
read 2026-12-04) requires four pages, moves the deadline to **December 20, 2026, 11:59:59 PM (GMT+8)**, embeds the
video on Home (every member on camera as a talking head), and bans frameworks that need a build step.
`docs/requirements/final-req.md` is stale and must be re-extracted from that page.

## Decisions (user, 2026-12-04)

- **Four real HTML pages**, not tabs: `index.html` (Home), `simulator.html`, `model.html`, `references.html`.
- **Keep Tailwind CLI**, commit the built `css/site.css`; note on Page 4 that the CSS is pre-built.
- **Ethical explanations authored per option**: `gains` / `loses` text on all 25 options in `data/model.json`, a
  `story` per interaction case, plus a live "strongest vs weakest value" trade-off line.
- **Members**: placeholders (surnames + repo-visible contributions, marked "to confirm") in `data/site.json`.

## Checklist from the new brief, by page

1. **Home**: group name + full names of all members; scenario overview (context, societal significance, stakeholders);
   embedded YouTube video (public or unlisted).
2. **Simulator**: 5+ variables (2+ options each); 5+ indicators covering equity, governance, sustainability, updating
   automatically; explanations that update with choices: who gains, who loses, which values are traded off.
3. **How the Model Works**: for each rule incl. the 4+ interactions: what it does, evidence or reasoning, how its weight
   was set, course concepts applied, rule-specific assumption. Model-wide assumptions and limitations: what it leaves
   out or simplifies, whose perspectives it may miss, which values are hypothetical.
4. **References, AI Use, Contributions**: references; declaration of AI use (tools, tasks, how outputs were verified);
   who-did-what table.

Video order: scenario and why it matters; model walkthrough (variables, indicators, key rules incl. an interaction);
demo (how to use, then contrasting decisions); ethical insights and limitations. 10-12 min.

## Build steps

1. Re-extract `final-req.md`; update PLAN.md (deadline, four pages) and `docs/plan/plan.tex`.
2. `data/site.json`: group name, members (placeholders), contributions, AI-use declaration draft, `youtubeId`.
3. `data/model.json`: add `gains`, `loses`, `assumption` per option; `story` per interaction case; extend
   `tools/check-model.js` to require them.
4. Split the page: shared header/footer from JS (nav marks the current page; indicator slides from the previous page's
   link), `body[data-page]` selects which builders run in `js/app.js`. Add `@source "../*.html"` to `css/input.css`.
5. Page 3 adds a per-rule view (effects, evidence, tier/weight, course concepts, assumption) and a model-wide
   assumptions and limitations list (incl. missing perspectives: students with disabilities, regional-language
   speakers, contract faculty, non-teaching staff, offline students, vendors' data workers).
6. Rebuild CSS, run check + tests, verify all four pages in Chrome (desktop and 390 px), commit, push.

## Status

Built 2026-12-04, steps 1 to 6 (verified in Chrome on desktop; 390 px checked for horizontal overflow):

- `final-req.md`, PLAN.md and `plan.tex` updated to the new brief (four pages, 20 Dec deadline).
- `data/site.json` holds group, members, AI-use declaration, model-wide limitations. `youtubeId` is `null`, so Home shows
  a "Video coming soon" card until the group sets it.
- `data/model.json`: `gains`, `loses`, `assumption` on all 27 options; `story` per interaction case; `concepts` and
  `assumption` per interaction; `value` per indicator. `tools/check-model.js` now requires all of them.
- Pages: `index.html`, `simulator.html`, `model.html`, `references.html`; shared `js/common.js`; `js/app.js` removed.
- The four "tension" cards on Page 2 now carry a drafted ethical lens and analysis (was a placeholder). The group should
  review and rewrite them: ethical reasoning is 30% of the grade.

Open for the group: each member confirms their contributions row (names are confirmed), confirm the
AI-use declaration, record the video and set `youtubeId`, and check the repo is public with Pages on before submitting.

The full tracking list is in [to-confirm.md](to-confirm.md).
