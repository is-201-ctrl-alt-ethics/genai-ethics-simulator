# Handoff: source reviews for the GenAI Ethics Simulator

Last updated: 2026-12-04. Read this first, then the finished review(s) in this folder.

## Goal

Members compiled evidence notes for PLAN.md / `docs/plan/plan.tex` Section 5 ("Evidence to find and verify").
They sit in `docs/research/intake/`. The job is to:

1. **Verify every citation** against the source itself.
2. **Curate:** cite primary sources (the law, policy, paper, or institution's own notice). Keep a secondary
   source only when no primary exists, or when it supports a primary one.
3. Use the verified evidence to **draft the data model** (`data/model.json` + `data/references.json`;
   see PLAN.md Sections 2-4 and `docs/requirements/final-req.md`).

## Status

| Intake note | Topic | Review | State |
|---|---|---|---|
| `GenAI Policy in Universities_Baysac.md` | Policy, law, cases | `baysac-genai-policy.md` | **Done; note corrected in place** (open items labelled as assumptions, see its Section 5) |
| `RRL - AI Detection, Academic Integrity and Fairness_Nierras.docx.md` | Detection, integrity | `nierras-ai-detection.md` | **Done; note corrected in place** (open items in its Section 5) |
| `Student Data Privacy and Vendor Terms_Ramos.md` | Privacy, vendor terms | `ramos-privacy-vendors.md` | **Done; note corrected in place** (open items in its Section 5) |
| `Sustainability of Generative AI Use_Susada, Romel.docx.md` | Energy, water | `susada-sustainability.md` | **Done; note corrected in place** (open items in its Section 5) |
| (no intake note; gap search) | Learning outcomes | `learning-outcomes.md` | **Done** (open items in its Section 5) |

`docs/research/intake/` also holds verbatim Markdown transcriptions of P4 (`GenAI in Higher Education - Ateneo de Manila.md`)
and P2 (`UP PRINCIPLES FOR RESPONSIBLE ARTIFICIAL INTELLIGENCE_1383.md`). **PDFs are not committed** (every `*.pdf` in the repo
is git-ignored); keep source PDFs locally and commit a transcription with `source_url` in its front block.
Work is committed directly on `main` (no branches or PRs). The raw intake notes are committed unedited (`cf0555c`);
corrections are made in place so `git diff -M cf0555c -- 95-intake/ docs/research/intake/` shows every change.

## Team rules decided so far

- **Dead link (404):** check the Internet Archive (`archive.org/wayback/available?url=...`). If there's no
  snapshot, **omit** the source. (PNA article 1284624 was omitted this way.)
- **Blocked fetch (403, Cloudflare, timeout):** try Claude-in-Chrome. If Chrome fails too, windows-mcp may be
  used, but **ask the user first with an AskUserQuestion prompt**.
- **Sign-in required:** omit that copy, but look for a public copy of the same document first
  (e.g. Ateneo's PDF is public on `www.ateneo.edu`, though the `cms-training` copy needs a sign-in).
- Don't bypass CAPTCHAs or logins. (HEPI's Cloudflare check cleared on its own after waiting.)

## Methods that worked

- **Scanned PDFs** (e.g. CHED CMO 21): fetch with the web-fetch agent; the harness saves the PDF under the
  session `tool-results/` folder; then use `Read` with `pages` to view the pages as images.
- **Text PDFs blocked to WebFetch but open in Chrome** (TEQSA, Ateneo): in the PDF tab, run JS that
  `fetch(location.href)`, inflates each `stream ... endstream` with `DecompressionStream('deflate')`
  (trim trailing CR/LF first), then pulls strings from `Tj`/`TJ` operators. Search keywords and return short
  snippets. Strip `= ? &` and URLs from output, or the tool blocks it as "cookie/query string data".
- **PDF.js viewers in Chrome** (UNESDOC): the viewer iframe exposes `PDFViewerApplication.pdfDocument`; loop
  `getPage(i).getTextContent()` into a page array, then search it. Keep each returned string under ~1,000 characters
  or the tool truncates it.
- **Short PDFs in Chrome's viewer** (NPC advisory, 5 pp.): scroll and use `computer` `zoom` screenshots.
- A keyword pass is **not** a full read: it missed key Ateneo provisions. Read in full any primary source
  that the model leans on.

## Verified anchors (reuse; don't re-verify)

- **CHED CMO No. 21, s. 2026**: official PDF `cms-cdn.e.gov.ph/CHED/pdf/2026-CMO-21_Framework-on-AI-in-Higher-Education.pdf`;
  en banc Res. 503-2026, signed 21 July 2026. Key sections: Art. II def. 6 (high-risk list), Principle 3
  (impact tiers, human review), Sec. 8 (disclosure), Sec. 9(2) (detectors not sole basis), Sec. 14
  (governance framework mandatory only for high-risk AI), Sec. 18 (no uniform structure, no mandatory
  detection), Sec. 30 (transition). **Says nothing on sustainability.**
- **NPC Advisory 2024-04**: working URL `privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf`.
  Sec. 2(A) transparency, 2(B) accountability incl. outsourcing, 2(B)(2) PIA + "dedicated AI ethics board",
  2(B)(2)(a) human intervention + right to contest, 2(C) bias monitoring.
- **Liang et al. 2023**: 61.22% avg FPR; 19.78% all seven; 97.80% at least one; 91 TOEFL / 88 US essays;
  Turnitin not tested.
- **UP Principles** (BOR 1383rd mtg, 24 Aug 2023): 15 principles; verbatim transcription in `docs/research/intake/`. President-appointed
  AIAC/AIAB, no faculty/student seats; P10 sustainability, P13 AI literacy, P14 admin use.
- **UNESCO 2023** (Miao & Holmes): printed page = PDF page - 3; consult teachers/learners (4.2, p. 25).
- **Vanderbilt** (16 Aug 2023), **HEPI 2025** (all figures), **Russell Group** (3 July 2023, five principles),
  **HKU** (ban 17 Feb 2023; reversal press release 1 Aug 2023), **Sciences Po** (Reuters), **TEQSA 2025**,
  **EU AI Act Annex III pt 3**, **Ateneo guidelines**: details in `baysac-genai-policy.md`.
- **Detection studies** (Nierras review): Weber-Wulff 2023 *IJEI* 19:26 (14 tools, all <80%), Perkins 2024 *IJETHE* 21:53
  (39.5% baseline, -17.4 pts under evasion), Sadasivan *TMLR* (arXiv v4), Common Sense Media 2024 (p. 9), TEQSA 2023
  discussion paper, NPC IRR Secs. 9(e), 34, 36: details in `nierras-ai-detection.md`.
- Springer, arXiv and NPC PDFs download fine with `curl` + a browser User-Agent even when WebFetch is blocked;
  search them with `pdftotext` in a scratch folder.
- **Privacy and vendors** (Ramos review): DPA Secs. 11, 12, 14, 16, 20, 21 and IRR 43-44; NPC Advisory Secs. 1, 2(B),
  2(B)(2), 2(E), 2(F); Dai et al. 2024 *J. Asian Public Policy* 18(2) (cited by the member as "Chan and Hu"),
  McDonald et al. 2025 (arXiv 2402.01659), An et al. 2025; OpenAI, Google, Microsoft terms as of Dec 2026:
  details in `ramos-privacy-vendors.md`.
- Taylor & Francis shows a bot check to Chrome and curl; the open-access full text loads in the user's own Edge
  (windows-mcp), and select-all + copy to a scratch file gets the text without a download.
- **Sustainability** (Susada review): Luccioni 2024 FAccT pp. 85-99, de Vries 2023 (85.4-134.0 TWh; 29.3 TWh worst
  case), Elsworth 2025 (Google preprint), IEA 2025 exec summary and 16 Apr 2026 release, Li et al. CACM 68(7)
  (scope-1 vs scope-2), Pax Silica via state.gov; self-hosting: Ahmed 2026 (arXiv) and Rodenbeck 2025 (PEARC):
  details in `susada-sustainability.md`.
- Cloudflare sites (IEA, cell.com, tandfonline): open in the user's Edge with `Start-Process msedge <url>`, then
  `App switch` + ctrl+a/ctrl+c + `Get-Clipboard` into a scratch file. Never click a challenge; cell.com cleared on
  its own after a few seconds.
- Sources likely to recur in the other notes: Liang (Nierras), Vanderbilt (Nierras), NPC 2024-04 (Ramos),
  Luccioni FAccT '24 and Li et al. CACM 68(7) 2025 (Susada). Verify each source **once** and cross-reference.

- **Detector switch-offs** (Nierras follow-up): Vanderbilt, Oregon State (13 Sept 2023), UBC (never enabled),
  Pitt, Waterloo (Sept 2025), Curtin (1 Jan 2026); DePaul reversed. Yale/MSU/UT Austin/Northwestern are not
  cited, for the reasons given in `nierras-ai-detection.md` Section 5.
- **Wayback CDX search** finds moved pages when the exact URL is unknown:
  `web.archive.org/cdx/search/cdx?url=<host>*&filter=original:.*<word>.*&filter=statuscode:200&collapse=urlkey`.
  Fetch with `/web/<timestamp>id_/<url>` to get the raw page without the archive toolbar.
- **Search summaries can mix up institutions:** `unw.atlassian.net` is the University of Northwestern–St. Paul,
  not Northwestern University. Confirm whose site a page is before citing it.

- **Learning outcomes** (gap search): Bastani 2025 PNAS (+48%/+127% in practice, -17% unassisted exam for GPT
  Base; GPT Tutor no harm), Kestin 2025 *Sci. Rep.* (0.63; 0.73-1.3 SD), De Simone 2025 World Bank (0.31/0.23 SD),
  Lehmann, Fan, Xiao, Puppart: details in `learning-outcomes.md`. **DepEd Order 003, s. 2026** (20 Feb 2026; official PDF on
  deped.gov.ph, pp. 1-26 scanned, OCR-read): SHS-level disclosure, detectors not sole evidence, AI literacy. **Wang & Fan 2025 (HSSC) is retracted; do not cite.**

## Model implications found so far

See `baysac-genai-policy.md` Section 4. In short:
- **Policy governance:** CMO 21 does *not* require a committee; who sits on it is a real choice
  (NPC's "AI ethics board" supports having one; UP's AI bodies are president-appointed, so faculty/student
  seats are an assumption; UNESCO p. 25 supports consulting teachers and learners).
- **AI detection options:** "sole/decisive evidence" vs "flag for human review" vs "none" (CMO 21 Sec. 9(2),
  Ateneo V, TEQSA, Liang, Vanderbilt).
- **Administrative use options:** follow CMO 21's minimal / moderate / high-impact tiers.
- **Sustainability:** depends on Susada's note plus S1/S2; state this as a limitation on the site.
- **Weights:** keep Baysac's three-tier rubric (empirical/regulatory, documented guidance, assumption) and record
  each rule's tier in `model.json`.

## Next steps (recommended order)

0. ~~Ramos follow-ups~~ **Done** (see `ramos-privacy-vendors.md` Section 5): AI Act Annex III postponed to
   2 Dec 2027 by Reg. (EU) 2026/1744; Mapúa ChatGPT Edu (Feb 2026) is the Philippine case. Original task:
   (a) has the EU "digital omnibus" postponed the AI Act Annex III high-risk obligations (Art. 113: 2 Aug 2026)?
   Primary sources only (EUR-Lex, Official Journal, Council/Parliament press releases);
   (b) does any Philippine university have an institutional/enterprise GenAI deal (ChatGPT Edu, Gemini for
   Education, Microsoft Copilot)? Official university or vendor announcements first; the user knows of none.
   Self-hosting trade-offs: check during the Susada review.
1. ~~Review Susada~~ **Done** (all four intake notes reviewed), one file each in this folder, using the same format as
   `baysac-genai-policy.md` (verdict table, corrections, model implications, open items).
1a. ~~Learning-outcomes evidence~~ **Done** (2026-12-04): see `learning-outcomes.md`. Bastani (PNAS 2025) and
   Kestin (Sci. Rep. 2025) are Tier 1; draft interaction #4 is not supported and should be replaced (Section 4
   there). Weak spots to label, not research: faculty workload (Tier 3), false-accusation harms (assumption),
   formal governance seats (assumption step). Next: step 3 (model design) before step 2 (`references.json`
   depends on which sources the model uses).
2. Build a shared `data/references.json` draft from all verified sources: id, citation, type (P/S),
   URL, pinpoint (section/page) per claim, verified-by, verified-on.
3. **Prototype built 2026-12-04:** `data/model.json` + `data/references.json` (40 sources, each with its contributor),
   `js/engine.js`, `index.html`, `tools/check-model.js`, `tests/engine.test.js`, CI in `.github/workflows/check.yml`.
   Reasoning in `docs/model/model-design-draft.md` (and PDF). Awaiting group feedback (its Section 7). Model-design pass: settle variables, indicators and interactions (each interaction on a distinct pair),
   then draft the `model.json` schema with `justification`, `sources`, `tier`, and `assumption` fields per rule.

## Session conventions

- Run `bash ~/.claude/cswap-brief.sh` before expensive steps; pause if `pause` is true.
- Ask the user with AskUserQuestion choice prompts; send a PushNotification when long work finishes.
- Close Chrome tabs you open.
