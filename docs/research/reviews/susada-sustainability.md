# Source review: "Sustainability of Generative AI Use" (Susada)

Reviewed note: `docs/research/intake/Sustainability of Generative AI Use_Susada, Romel.docx.md`
Review date: 2026-12-04. Checked against primary sources where they could be reached.

**Status: fixes applied.** Sections 1-3 record what was wrong in the *raw* note (commit `cf0555c`); it was
corrected in place in the same commit as this review. Only the items in Section 5 remain open.

## How to read this

Same conventions as `baysac-genai-policy.md`: `OK` / `FIX` / `DROP`; `P` = primary, `S` = secondary.
~~Struck-through~~ rows marked **Done** are already applied to the note; the text is kept as the record of what was wrong.

**How sources were read:** four Haiku subagents checked the note's sources, and the key figures were spot-checked
here.
- **`curl`:**
  - arXiv preprints: Patterson, Luccioni ×2, Elsworth, Chung, Li, McDonald.
  - The ACL Anthology, Springer, State Department, UPSE, ISEAS and CEC PDFs.
- **Edge (windows-mcp):** the IEA executive summary and its 2026 release, and de Vries 2023 on cell.com. All three
  showed Cloudflare to Chrome and to curl. The text was copied out with select-all and copy, and no challenge was
  clicked.
- **Japanese sources:** read in Japanese. The ITmedia 51% passage was checked here, from the Shift-JIS page.
- **AI Act text:** checked against the EUR-Lex copy fetched for the Ramos review.

No source PDFs are committed.

## 1. Source-by-source verdicts

### Energy, carbon, water, hardware

| Source | Type | Status | What to change |
|---|---|---|---|
| Strubell et al. 2019, ACL | P | ~~FIX (minor)~~ Done | ~~Carbon cost confirmed (Table 1). They urged reporting **training time and hyperparameter sensitivity** (Sec. 5), not carbon as such.~~ |
| Patterson et al. 2022, *Computer* 55(7) | P | ~~OK, tighten~~ Done | ~~"Up to 100x" energy and "up to 1000x" CO2 confirmed (abstract); 4Ms and plateau confirmed. "Critics note" had no critic: reworded to the fact (all authors and data from Google). DOI 10.1109/MC.2022.3148714 added.~~ |
| Luccioni et al. 2024, FAccT | P | ~~OK, tighten~~ Done | ~~"Orders of magnitude more expensive", even controlling for parameters, confirmed. Added: image generation 2.9 kWh per 1,000 inferences, >60× text (Sec. 4.1; cross-task).~~ |
| Luccioni et al. 2025, FAccT | P | ~~OK~~ Done | ~~Rebound claim confirmed; pp. 76-88 added.~~ |
| de Vries 2023, *Joule* 7(10) | P | ~~**FIX**~~ Done | ~~Read on cell.com. **85.4-134.0 TWh** by 2027 is conditional on projected server shipments. The Google/Ireland figure (**29.3 TWh**) is a **worst-case scenario** of AI in every search, and the note had dropped the "worst case".~~ |
| Elsworth et al. 2025 (Google) | P (vendor) | ~~OK, tighten~~ Done | ~~0.24 Wh, 0.03 g, 0.26 mL, 33×/44×, 0.10 Wh all confirmed. It is an arXiv **preprint**, not peer reviewed. "Ren among them, say..." cites nothing: labelled.~~ |
| IEA 2025, *Energy and AI* | P | ~~**FIX**~~ Done | ~~Read in Edge. Confirmed: 945 TWh by 2030, "slightly more than Japan's", AI the main driver, nearly half of US growth, investment "half a trillion dollars in 2024". **Not in the executive summary:** "just under 3%" and Japan "more than half". Replaced with the summary's own figures (1.5%/415 TWh in 2024; >20% of advanced-economy growth). Both claims may be in the full report.~~ |
| IEA 2026 release | P | ~~OK~~ Done | ~~"Soared by 17% in 2025" confirmed; dated **16 April 2026**.~~ |
| Li et al. 2025, *CACM* 68(7) | P | ~~**FIX**~~ Done | ~~700,000 L is **scope-1 only**; 5.4 million L including scope 2 (arXiv v5). 4.2-6.6 bn m³ confirmed. "Rarely disclose water" softened to the paper's wording. Cite the CACM DOI (10.1145/3724499). The CACM text itself was blocked, so the figures come from arXiv v5.~~ |
| Wang et al. 2024, *Nat. Comput. Sci.* 4(11) | P | ~~OK~~ Done | ~~1.2-5.0 Mt and 16-86% confirmed; issue number added.~~ |
| Crawford 2024, *Nature* 626 | P | OK | Confirmed; issue 8000 added. "Mostly" is the headline's word. |
| Schwartz et al. 2020; van Wynsberghe 2021 | P | OK | Metadata confirmed (van Wynsberghe issue 3 added). "Red AI" not re-read (ACM full text blocked). |
| Chung et al. 2025 (ML.ENERGY) | P | ~~**FIX**~~ Done | ~~The paper never mentions **CodeCarbon** (it uses Zeus). CodeCarbon now cites Elsworth et al. (AI Energy Score). Venue: NeurIPS 2025 D&B (arXiv comment).~~ |
| Mitsubishi Research Institute 2024 | P | OK | Two measures confirmed (energy-saving model selection; semiconductor efficiency). |

### Policy

| Source | Type | Status | What to change |
|---|---|---|---|
| EU AI Act Art. 53, Annex XI, Arts. 40, 95 | P | ~~OK, tighten~~ Done | ~~Pinned: Art. 53(1)(a) → Annex XI point 2(e) "known or estimated energy consumption of the model"; Art. 40(2); Art. 95(2)(b) (EUR-Lex). The 2026 omnibus touched Art. 40(2) and 95(4), not these duties (secondary redline; not re-read in the OJ).~~ |
| Bundesnetzagentur | S (agency) | OK | Confirmed. It credits the Code of Practice to the AI Board; the Commission published it (July 2025). The note now names the Commission. |
| VU Amsterdam release / de Vries-Gao 2025 | S → P | ~~**FIX**~~ Done | ~~The release URL now **404s** (Wayback copy of 14 Jan 2026 confirms the quote). Primary added: *Joule* 9(6), 101961 (not read: ScienceDirect blocked). The note now attributes the claim to the release.~~ |

### Social and Chiba

| Source | Type | Status | What to change |
|---|---|---|---|
| Muldoon et al., *AI & Society* 40(2) | P | ~~FIX (minor)~~ Done | ~~Three East African centres confirmed. "Philippines" in the outsourcing list is not in the abstract (full text behind login): labelled. Year/volume corrected.~~ |
| Fairwork 2025 | P | ~~FIX (minor)~~ Done | ~~3/10 and "follow-up" confirmed (p. 3). Gaps list corrected. Original URL 404s: mirror at bmz-digital.global cited.~~ |
| Tijdens & Bhattacharya 2026 | P | ~~FIX (minor)~~ Done | ~~n = 57 confirmed. "Weak social protection" replaced with the finding (medical insurance, the commonest benefit, reaches about one in five).~~ |
| ITmedia (Narihirabashi 2025) | S | ~~**FIX**~~ Done | ~~**51.0% is fixed-asset tax's share of FY2024 city tax revenue**, not the data-centre share. The page's summary line blurs this, and the body is clear. The figure is on page 1 (news003), not page 2. "Data centre Ginza", Hokuso Line and tax incentives confirmed.~~ |
| AFP via *The Star* 2026 | S | ~~OK, tighten~~ Done | ~~Ten-plus data centres incl. Google confirmed. Oikawa quote is "is not catching up with the situation".~~ |
| Reuters via *Korea Times* 2026 | S | ~~**FIX**~~ Done | ~~32 MW, Japan ERI and city suit, "wrongly permitted as an office" confirmed. **"Ten residents sued in March 2026" is not in it**: labelled.~~ |
| Jiji via Adnkronos 2026 | S | ~~OK, tighten~~ Done | ~~Shiroi suit and May guidelines confirmed. Primary added: JDCC announcement of 1 May 2026. Nagareyama is not in this article (it comes from Japan Today).~~ |
| Cybernews 2026 | S | ~~FIX (minor)~~ Done | ~~"Fire risk" is "battery storage and backup fuel" safety risks. Names no wire source; low weight.~~ |
| Shiroi City handout | P | ~~OK, tighten~~ Done | ~~Read from the page image: 290 opinions, 273 opposed; "clearly lacks harmony" quote. The plan is a residents'-association plan made with the city, not an "agreement". Undated (file metadata 30 May 2025).~~ |
| BHRRC / Japan Times; Japan Today | S | ~~Not re-checked~~ Done | ~~BHRRC resolved from a user-saved copy. Japan Today was a reprint of a Kyodo feature (Kawasumi, **16 June 2025**, not 2026); both live pages have expired, so the archived Kyodo original is cited instead. **Akishima is not in it** (dropped); Koto is a notice rule, not a dispute (reworded).~~ See Section 5. |

### Pax Silica

| Source | Type | Status | What to change |
|---|---|---|---|
| U.S. State Department (new) | P | ~~ADD~~ Done | ~~Declaration first signed Dec 2025; signatory list; Philippines joined 16 Apr 2026; USD 250 m fund (media note, 26 Mar 2026, "intends, working with Congress"). Now the primary for the "what it is" paragraph.~~ |
| Avasant; Manila Bulletin 2026a; AIIA | S | ~~**FIX**~~ Done | ~~Member list omitted the European signatories. Authors named: Ramer (Avasant), Castillo (MB), **Ragas** (AIIA, 27 Aug 2026). Fixed the "(Manila Bulletin, 2026)a" typo.~~ |
| Balaoing-Pelkmans 2026 (UPSE DP) | S (analysis) | ~~FIX (minor)~~ Done | ~~The paper gives **4,000 acres** (≈1,620 ha). The note's figure is a conversion and is now shown as one. "AI-native", capability and enclave points confirmed. No energy/water analysis confirmed. The paper says "not for quotation or reprinting without prior approval", so paraphrase, don't quote it on the site.~~ |
| Gamboa & Baladjay 2026 (ISEAS) | S (analysis) | ~~FIX (minor)~~ Done | ~~"A more **concrete and** verifiable gap" (reporting critics). Raw-nickel point is conditional on the corridor stalling. "Unbiased" not "independent" EIA. Water options reworded.~~ |
| Antonio 2026 (*Philstar*) | S | ~~**FIX**~~ Done | ~~"No EIA" was said by the **DENR Secretary**, not the EMB. The EMB director said the ECC "covers the entire area" and the 1,600 ha have "no specific projects". "Would need its own EIA" was not in the article: removed.~~ |
| Daily Tribune 2026 | S | OK | 65-90 ML/day, 36 pools, "initial assessment of the BCDA" confirmed. |
| CEC-Philippines brief 2026 | S (advocacy) | ~~**FIX**~~ Done | ~~Its footnote (GMA News, BCDA official) supports **3 GW** only. **5 GW is unsourced**. 26 TWh arithmetic holds; the brief's 20% implies a national total (~131 TWh) it does not source. Mining link is conditional ("if companies transport ores").~~ |
| PwC Philippines | S | Not re-checked | 403. Labelled in the note. |
| Qassem 2026 (Al Jazeera, opinion) | S (opinion) | ~~OK, tighten~~ Done | ~~Confirmed; community is the Aeta Hungey; El Niño attributed to PAGASA.~~ |
| Lowy Institute 2026 | S (analysis) | ~~FIX (minor)~~ Done | ~~Author **Alvin Camba**, 12 Jun 2026; claim confirmed.~~ |
| Manila Bulletin 2026b | S (opinion) | ~~FIX (minor)~~ Done | ~~Never cited in the text (opinion by R. W. Lo); kept in the list and marked as uncited.~~ |

## 2. Claims without a source (now labelled ***(Assumption)***)

- "Independent researchers, Ren among them, say company figures leave out important parts of the footprint" (no
  citation; Li et al. make the argument for water only).
- ~~The Philippines in the outsourcing list.~~ Resolved: named in Muldoon's full text.
- Benefits of data centres mostly reach richer users and firms (distributional point).
- Japan's grid forecasts reversed in 2024.
- Few staff work at a running data centre (employment point).
- ~~Ten residents sued in March 2026.~~ Resolved: BHRRC summary. Newly labelled: ">100 complaints" (not in BHRRC).

## 3. Corrections applied to the note

All of Section 1's FIX items, plus:
- A header block like the other corrected notes.
- References: authors named for Avasant, AIIA, Lowy and both Manila Bulletin pieces. Added the State Department,
  JDCC and de Vries-Gao (*Joule*). Added DOIs, issues and pages (Patterson, Li, Luccioni, Wang, Crawford, van
  Wynsberghe, Muldoon). Dead links swapped (Fairwork mirror; VU release marked 404 with the Wayback date).
- **Shared with Ramos:** two self-hosting sources were found in this pass and added to the Ramos note instead.
  - Ahmed et al. 2026: arXiv preprint, Dutch institutions.
  - Rodenbeck et al. 2025: PEARC '25, Purdue.

## 4. Model implications

1. **Sustainability indicator.** The main inputs:
   - **Usage volume / model size:** Luccioni 2024 is Tier 1 empirical.
   - **Per-query energy:** Elsworth is a Tier 2 vendor preprint. Show it as a range against the 0.10 Wh narrow
     figure, and say that it is self-reported.
   - **Rebound:** Luccioni 2025, Tier 2 (argument, not a measurement).

   Per-prompt figures are tiny, so the model should score **policy choices that change total use** (e.g. defaulting
   to smaller models, limiting image/video generation) rather than "number of prompts".
2. **Right-sizing models** → Sustainability ↑ is the best-supported lever: Luccioni 2024 (Tier 1), MRI 2024
   (Tier 2).
3. **Self-hosting** → Sustainability ↓ (cost, staffing, operations): Ahmed 2026 and Rodenbeck 2025, Tier 2. The
   energy side is still an assumption (Tier 3).
4. **Water** should appear only in explanation text: Li et al.'s figures are US-specific and scope-dependent. There
   is no university-level number to score.
5. **Local/Philippine context** (Pax Silica): use it in narrative and "why this matters" text, not as a scored rule.
   The evidence is news, analysis and advocacy, and the energy figure (3 GW) rests on one official quoted in the
   press.
6. **Labour** (Muldoon, Fairwork): narrative or Equity explanation text, Tier 2. There is no university-level policy
   lever here unless the site adds a "vendor labour standards" procurement option. That option would be an
   assumption.

## 5. Open items

- ~~IEA full report.~~ **Resolved (user-supplied PDF):** "just under 3%" is on p. 63 and was restored. Japan's
  "more than half" is **not in the report**, so the correction stands.
- ~~Li et al. CACM figures.~~ **Resolved:** the CACM version gives the same 5.4 million L (incl. 700,000 L scope-1)
  and 4.2-6.6 bn m³.
- ~~de Vries-Gao.~~ **Resolved:** the paper says the Act requires disclosure of "energy consumption for model
  training" and that inference dominated Google's AI electricity costs (2019-2021). The note now cites the paper.
- ~~BHRRC, PwC.~~ **Resolved (user-saved pages):**
  - **BHRRC:** confirms 52 m and Colt, and that in March ten residents of three condominiums sued the private
    inspection company. That claim is restored, and its assumption label was removed. The page has no figure for
    the >100 complaints (labelled now) and does not name Chuo Station (reworded).
  - **PwC:** confirms "long been among the highest in the region".
- ~~Japan Today: access denied; the user will retry via VPN.~~ **Resolved (2026-12-04):** the user found the page
  expired (404), and so is Kyodo's original (`english.kyodonews.net/articles/-/55544`). The Wayback copy of the
  Kyodo original (19 July 2025) is read here: Kawasumi, H., "Tokyoites push back against IT giants' encroaching
  data behemoths", Kyodo News, 16 June 2025. Japan Today reprinted it, so the note now cites Kyodo, the original.
  - Confirmed: Inzai "has begun considering whether to set restrictions" near homes; Nagareyama's plan (surfaced
    2022, south of city hall) "had to be withdrawn"; Hino's 72 m data centre (Mitsui Fudosan) against a 25 m
    apartment height limit.
  - Corrected: **Koto Ward** is a rule, not a dispute (since April 2025, earlier construction signs and marked
    heat-emitting outdoor units). **Akishima** does not appear in the article and was dropped.
  - Added: in April 2025 Inzai "was flooded with calls of concern" over the >50 m station-front plan, and the
    mayor's quote. ">100 complaints" is still not in any source and stays labelled.
  - Japan Today's own archived copy hit the archive's rate limit and was not read; it is not needed.
- ~~Muldoon and the Philippines.~~ **Resolved:** the full text names India and the Philippines as BPO locations
  (citing Graham 2015). Assumption label removed.
- ~~Balaoing-Pelkmans: the discussion paper asks for approval before quotation; paraphrase only.~~ **Resolved
  (2026-12-04):** the note's only quotation tied to the paper was "AI-native" in the New Clark City sentence. That
  sentence now cites BCDA's own release of 20 April 2026 (primary: "A 4,000-acre property within New Clark City";
  "a new model for AI-native investment acceleration hubs"). The paper is now cited only for paraphrased
  arguments (capability over investment volume, the enclave risk, no energy/water analysis). Keep it that way
  in `references.json` and on the site: no verbatim text from the DP without the author's and UPSE's approval.
