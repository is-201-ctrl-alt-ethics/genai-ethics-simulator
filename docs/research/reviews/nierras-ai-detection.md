# Source review: "AI Detection, Academic Integrity, and Fairness" (Nierras)

Reviewed note: `docs/research/intake/RRL - AI Detection, Academic Integrity and Fairness_Nierras.docx.md`
Review date: 2026-12-04. Checked against primary sources where they could be reached.

**Status: fixes applied.** Sections 1-3 record what was wrong in the *raw* note (commit `cf0555c`); it was
corrected in place in the same commit as this review. Only the items in Section 5 remain open.

## How to read this

Same conventions as `baysac-genai-policy.md`: `OK` / `FIX` / `DROP`; `P` = primary, `S` = secondary.
~~Struck-through~~ rows marked **Done** are already applied to the note; the text is kept as the record of what was wrong.
Sources already verified in the Baysac review (Liang, Vanderbilt, TEQSA 2025, UNESCO, ACM) were reused;
only the claims Nierras adds were re-checked.

**How sources were read:** Springer (Weber-Wulff, Perkins), arXiv (Sadasivan, Liang) and the NPC IRR PDFs were
downloaded with `curl` and searched with `pdftotext` (WebFetch hit Springer's sign-in redirect and NPC's 403).
The Common Sense Media PDF came from WebFetch. TEQSA 2023 and Turnitin Guides were read in Chrome.
No source PDFs are committed.

## 1. Source-by-source verdicts

| Source | Type | Status | What to change |
|---|---|---|---|
| Weber-Wulff et al. 2023, *IJEI* 19:26 | P | ~~OK, tighten~~ Done | ~~Confirmed: 14 tools (12 public + Turnitin and PlagiarismCheck); "neither accurate nor reliable (all scored below 80% of accuracy and only 5 over 70%)" (Discussion); "should not be used in academic settings" and the text-matching "evidence" contrast (Conclusion); machine translation cut accuracy on human text by 20% (from 96%). Not "the most cited" (unsourced). Note: tools lean towards calling AI text human (false negatives), and under one alternative scoring Turnitin reached 81%; quote the authors' summary, not a per-tool figure. Received 19 July 2023, accepted 19 Oct 2023.~~ |
| OpenAI classifier (31 Jan 2023) | P | ~~FIX (minor)~~ Done | ~~26% true positives confirmed; add the **9% false-positive** figure. Withdrawal quote confirmed: "As of July 20, 2023, the AI classifier is no longer available due to its low rate of accuracy."~~ |
| Chechitelli 2023 (Turnitin blog) | P (vendor) | ~~OK, tighten~~ Done | ~~Dated **14 June 2023**; only the turnitin.ca copy is reachable. "<1% for documents with 20% or more AI writing", sentence-level "around 4%", **54%** of false-positive sentences next to AI text. The "critics note" sentence cites no critic: labelled assumption.~~ |
| Perkins et al. 2024, *IJETHE* 21:53 | P | ~~OK, tighten~~ Done | ~~Confirmed: 6 detectors, n = 805, 39.5% on unaltered AI text, a further **17.4-point** drop under evasion, only **67%** accuracy on human controls, and the "cannot currently be recommended ... non-punitively" conclusion (abstract). Published 9 Sep 2024.~~ |
| Sadasivan et al., arXiv:2303.11156 | P | ~~**FIX**~~ Done | ~~The current version (v4, Jan 2025; published in *TMLR*) uses **recursive** paraphrasing and says it "can significantly reduce detection rates" (not "bypass"), with quality "only slightly" degraded "in many cases". The "marginally better than a random classifier" line is not in v4; v4 states a theorem tying the best detector's AUROC to total-variation distance. Reworded; cite TMLR.~~ |
| Liang et al. 2023 | P | ~~**FIX**~~ Done | ~~"Removed the bias" was wrong: the word-enhancement prompt cut the average FPR **from 61.22% to 11.77%**. Added pilot-study size and "Turnitin not tested". Cite the DOI, not PMC.~~ |
| Madden et al. 2024 (Common Sense Media) | P | ~~OK, tighten~~ Done | ~~Report p. 9: Black teens 20% vs White 7%, Latino 10% (10% of all teens). Sample is **1,045 teen-parent pairs** (Ipsos, 15 Mar to 20 Apr 2024), with Black and Latino oversamples. "Six in 10" and "83%" confirmed in the 18 Sep 2024 press release. Self-reports from US teens, not a detector audit.~~ |
| Coley 2023 (Vanderbilt) | P | ~~**FIX**~~ Done | ~~Reasons were **transparency, non-native bias and privacy**, not "accuracy and student-privacy". Quote: "we do not believe that AI detection software is an effective tool that should be used." The page announces disabling; "effective August 16" was reworded.~~ |
| Bloomberg 2023 (MSU, UT Austin) | S | ~~**DROP**~~ Done | ~~Paywalled newsletter (sign-in rule), and the Baysac review found no primary notice for MSU or UT Austin. Name other cases only with their own notice (candidates: Oregon State, DePaul, UBC).~~ |
| Lodge et al. 2023 (TEQSA) | P | ~~OK, tighten~~ Done | ~~Read in Chrome. "Not intended to be prescriptive", "Guiding principles" + "Propositions", "a systemic/programmatic approach to assessment" confirmed. Dated **November 2023**. Bretag Prize confirmed by TEQSA's own news item: **one of three** 2024 winners. Cite the PDF.~~ |
| TEQSA 2025 | P | ~~**FIX**~~ Done | ~~"Affirms these principles remain central" and "security at meaningful points across a program" were not checked in the Baysac pass. Replaced with the verified pp. 2-3 quotes; restore the original claims only with a pinpoint.~~ |
| Miao & Holmes 2023 (UNESCO) | P | OK | Pinned: human agency Sec. 4.2 p. 24; validation Sec. 4.3 p. 25; data privacy regulation p. 18. |
| RA 10173 + IRR | P | ~~FIX (minor)~~ Done | ~~IRR read: rights in **Sec. 34** (informed, object, access, rectification, erasure/blocking, damages), portability **Sec. 36**, complaints **Sec. 9(e)**. The IRR is the 2016 rules with amendments noted in footnotes (e.g. NPC Circular 2020-03), not a 2023 re-issue: cited as "2016, as amended".~~ |
| Turnitin repository page | P (vendor) | ~~**FIX**~~ Done | ~~Old help.turnitin.com URL redirects; cited the current Turnitin Guides page. Confirmed: standard repository stores papers "in the global Turnitin repository"; institution-only and "Do not store" options exist. **"Default" not confirmed**: labelled.~~ |
| ACM Code (2018) | P | OK | Principles 1.4, 1.6, 2.5 correct (see Baysac E1). |

## 2. Claims without a source (now labelled ***(Assumption)***)

- Detection mostly catches unskilled AI users and misses deliberate evaders (inferred from evasion results).
- ~~Philippine students write academic English as a second or third language.~~ Sourced (see Section 5).
- Students who draft in Filipino and machine-translate face more risk (extrapolated from Weber-Wulff).
- Harms of false accusations (penalties, records, stress, trust).
- ~~Turnitin's standard repository is the default.~~ Sourced (see Section 5): Turnitin's own 2021 Blackboard
  guide, archived copy.
- Table row 2: a stricter threshold flags more non-native writers (Liang did not vary thresholds).

## 3. Corrections applied to the note

All of Section 1's FIX/DROP items, plus:
- Added **CHED CMO 21 Sec. 9(2)** ("shall not be the sole basis") and **Ateneo Part V** to Section 5 and table rows 1 and 3.
  These are the strongest Philippine anchors for the due-process rule and the raw note did not cite them.
- Added **NPC Advisory 2024-04** (transparency, outsourcing accountability, right to contest) to Section 7 and row 3.
- References: Bloomberg removed; CMO 21, Ateneo, NPC Advisory, Common Sense press release and TEQSA 2024 news added;
  URLs updated (Liang DOI, TEQSA PDF, Turnitin Guides).
- Section 11's "every source was checked" replaced with a pointer to this review.

## 4. Model implications

1. **Detector role** is the main decision variable. Three options, as in the Baysac review: *sole/decisive
   evidence* / *flag for human review* / *none*. Tier 1 evidence: Weber-Wulff, Perkins, Liang (empirical), CMO 21
   Sec. 9(2) (regulatory). "Sole evidence" should carry the largest Equity and Governance penalty.
2. **Threshold × detector role** (the note's interaction) is defensible as a distinct pair: Human review absorbs
   false positives. But the threshold effect itself is an assumption (Tier 3); weight it below the detector-role
   effect.
3. **Equity penalty for detection** rests on Liang (Tier 1, but a pilot study, n = 91) and Common Sense (US
   self-report). State on the site that no Philippine measurement exists (the note's Section 9 gap).
4. **Data handling:** detector vendor storage → Privacy ↓ is Tier 1 regulatory (RA 10173 / IRR Secs. 34, 36;
   NPC Advisory 2024-04). Turnitin documented the standard repository as the default (2021, one integration),
   but the institution's admin settings decide what instructors can pick, so still model "vendor retains papers"
   as an institutional option rather than fixed Turnitin behaviour. Turnitin's admin guide does confirm that the institution controls the
   repository options and that **AI writing detection is on by default**, so "no detector" requires an active
   switch-off (Tier 1 vendor documentation).
5. **Assessment redesign → workload ↓ Sustainability**: TEQSA 2025 says the workload effect depends on the pathway
   (see Baysac G3); keep it as an interaction, not a fixed penalty.
6. **Vendor figures** (Turnitin <1%, OpenAI 26%) are vendor statements: OpenAI's is an admission against interest
   (usable at Tier 2); Turnitin's should be shown only as a contrast with independent tests.

## 5. Open items

- ~~Primary notices for other universities that disabled detectors (Oregon State, DePaul, UBC) if the site wants
  more than Vanderbilt.~~ **Done** (2026-12-04, opencode/DeepSeek search, quotes checked by hand):
  **Pitt** Teaching Center "has disabled the AI-detection tool in Turnitin" (reason: "not yet reliable enough to be deployed without a
  substantial risk of false positives"; page last reviewed 15 Sept 2026). **DePaul** turned it off 28 Sept 2023
  and back on in January 2024, so it is cited as a reversal.
  **Follow-up pass (same day, own checks):** added to the note, each from its own notice:
  - **Oregon State** disabled it on 13 Sept 2023 (UIT notice posted 14 Sept 2023; false positives, impact on
    non-native speakers, opaque methodology). The live URL now redirects; cited from the Wayback copy of 14 Nov 2024.
  - **UBC** never enabled it (April 2023), affirmed 28 Aug 2023: will "not centrally install any AI-detection tool
    at this time". Live page is behind a bot check, so this was not bypassed; cited from the Wayback copy of 12 Nov 2023.
  - **Waterloo** discontinued it as of Sept 2025: cost in US dollars, unreliability and bias "outweigh the
    benefits" (AVPA page, live, undated; cited as 2025).
  - **Curtin** disabled it from 1 Jan 2026 (news item of 4 Sept 2025, live).
  Checked but not added to the note:
  - **Yale:** Canvas help says "The AI detection feature of Turnitin is currently disabled", but the Poorvu
    Center page says it "is exploring agreements to enable AI detectors in Canvas". The status may change, so
    use it only with a fresh check.
  - **Michigan State:** the D2L help page said "Turnitin AI Detection is not currently available at MSU" (Wayback
    copy of 12 Jul 2026; live page now 404). It gives no date or reason, so it is weak support.
  - **UT Austin:** the Provost's "AI Detection Software Guidance" bars any detector without a university contract
    but does not say Turnitin's feature is off. The only source for that is Axios (Oct 2026), which is secondary.
    Not cited.
  - **Northwestern:** not confirmed. The `unw.atlassian.net` wiki that search summaries attribute to Northwestern
    belongs to the University of Northwestern–St. Paul (its spaces include KTIS / Faith Radio), and its body
    needs a login. Do not cite it as Northwestern University.
- ~~TEQSA 2025 pinpoint for "security at meaningful points" if the program-level claim is restored.~~ **Done**:
  "security at meaningful points across a program to inform decisions about progression and completion" (p. 3,
  fifth proposition); the 2023 principles "remain central" (p. 2). Printed page numbers. Restored in the note;
  it restates the 2023 proposition and is not prescriptive.
- ~~Turnitin default repository setting (needs an admin-facing Turnitin page).~~ **Done**: the admin page
  "Account settings for Turnitin Feedback Studio and Originality Check" (updated 16 Nov 2026) shows admins choose
  the instructor options (standard or none; standard or institutional; or all papers to standard) and that AI
  writing detection "is enabled by default". The default itself is in Turnitin's own Blackboard Direct
  instructor guide, "Choosing a paper repository" (Wayback copy of 19 Apr 2021; the live URL now redirects):
  "Standard Repository is the default option and will include submitted papers into the Turnitin database."
  Turnitin's archived admin page "Changing the repository options" (Oct 2022) also says account settings
  "change the default options set at account creation". The current guides do not restate a default, so the note
  cites it as Turnitin's 2021 statement for one integration and the assumption label is removed.
- ~~A Philippine source on English as a second language.~~ **Done** (Baysac open-items pass): Constitution Art. XIV
  Sec. 7, Gustilo 2016 (*Philippine ESL Journal*), and Bendo 2026. Bendo is read here: two detectors each flagged
  5 of 10 authentic Filipino essays. It is exploratory, Tier 2 at most. The note and its references have been updated.
