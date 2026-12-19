# Source review: "GenAI Policy in Universities" (Baysac)

Reviewed note: `docs/research/intake/GenAI Policy in Universities_Baysac.md`
Review date: 2026-12-04. Checked against primary sources where they could be reached.

**Status: fixes applied.** Sections 1-3 record what was wrong in the *raw* note (commit `cf0555c`); all of it
was corrected in place in commit `aa60dfb`. Only the items in Section 5 remain open.

## How to read this

~~Struck-through~~ rows marked **Done** or **Corrected** are already applied to the note (commit `aa60dfb` and later);
the text is kept as the record of what was wrong.

- **Status:** `OK` = claim matches the source. `FIX` = source is real but the note misstates it.
  `PENDING` = could not open the source. (Second pass, same day: every blocked source was opened in Chrome;
  none is still pending.)
  `DROP` = no adequate source; remove the claim or find a new source.
- **Type:** `P` = primary (the law, policy, paper, or institution's own notice). `S` = secondary (news, summaries).
- **Curation rule:** cite the primary source. Keep a secondary source only where no primary exists
  (e.g. a contract cost reported by press) or where it adds independent support to a primary one.

## 1. Source-by-source verdicts

| ID | Source | Type | Status | What to change |
|---|---|---|---|---|
| P1 | CHED CMO No. 21, s. 2026 | P | ~~**FIX**~~ Done | ~~Real and in force. Cite the official PDF. **Omit the PNA article**: it returns 404 and the Internet Archive has no copy. Drop PTV too; the CMO itself covers every claim. Several claims overstate the text; see section 2.~~ |
| P2 | UP Principles for Responsible AI | P | ~~**FIX**~~ Done | ~~Read in full (BOR copy on `itdc.up.edu.ph`, scanned, 5 pp.; verbatim transcription in `docs/research/intake/..._1383.md`; the PDF is kept locally, not in git). Stamp: BOR 1383rd meeting, **24 Aug 2023**; header "BOR version 23 August 2023". **15 principles**, not ten (5 general, 5 "In Research and Development", 5 "In Education"). "Spirited deliberation" line: no source, dropped. **Wrong in the note and in this review's first pass:** UP does *not* support faculty/student representation in governance. It creates a "multidisciplinary" AI Advancement Committee and a "multi-sectoral" AI Advisory Board (business, government, academia, civil society), both appointed by the UP President. **Useful:** Principle 6 meaningful human control; 7 inform people "if AI-enabled tools are used" and ways to "seek remedies"; 8 bias evaluation; **10 "evaluated in terms of its impacts on sustainability"** (a PH primary for sustainability); 13 "All members of the UP community must be AI literate"; 14 AI to improve "admissions, enrollment, registration"; AIAC issuance 4 "equitable access to AI". **Second read (transcription):** also 4 informed consent; 11 pro-integration ("AI shall be used to improve the assessment"); 12 equity for "women and other groups that are often excluded"; AIAC aims for an environment where the community can "openly discuss" AI, but issuances go "for approval of the UP President" and there is no formal consultation. Nothing on student disclosure, detection or bans.~~ |
| P3 | NPC Advisory No. 2024-04 (19 Dec 2024) | P | ~~**FIX**~~ Done | ~~Read in full (5 pp.). The note's URL is dead (404); the working one is `privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf`. Confirmed: Sec. 2(A) transparency, including explaining "the impact of the AI systems on data subjects" and "applicable dispute mechanisms"; Sec. 2(B) PICs stay accountable when processing is outsourced; Sec. 2(B)(2) governance mechanisms "include ... Privacy Impact Assessments ... creation of a dedicated AI ethics board ... mechanisms for humans to intervene"; Sec. 2(B)(2)(a) "meaningful human intervention" and the right to "question and contest automated decisions" with significant risk; Sec. 2(C) bias monitoring. **Not in it:** anything about vendor contracts or training on student data, so "enterprise contracts legally shield student data" is the note's inference; label it an assumption.~~ |
| P4 | Ateneo GenAI Guidelines (Higher Education) | P | ~~**FIX**~~ Done | ~~Read in full (13 pp.; verbatim transcription in `docs/research/intake/GenAI in Higher Education - Ateneo de Manila.md`; the PDF is kept locally, not in git). Issuing memo: `https://www.ateneo.edu/document/memorandum/2025/01/13/genai-policy-higher-education-he-memoy303`. "Approved by the School Council 18 November 2024", presented to the President's Council 27 Nov 2024; issued by HE Memo Y3.03 (13 Jan 2025). **Cite the public URL** `https://www.ateneo.edu/sites/default/files/2025-01/GenAI%20in%20Higher%20Education%20-%20Ateneo%20de%20Manila.pdf`; the note's `cms-training` link needs a sign-in. **Confirmed, with fixes:** disclosure of GenAI use "in any work" by students and instructors, with a model statement (II.A.5); the *extent* of permitted use is set per course in the syllabus, "based on the policy of their School/Department/Program" (II.B.2.2.1; the extent of permitted use is the first of two items printed as 2.2.2). **Printed numbering errors:** II.B has "11." for the Students item and 2.2.2 twice; II.D.2 skips 2.3; References are numbered "VI." again (contents: VII). Cite as printed. So the baseline is "disclosure always; permission set per course", not a blanket "allowed". **Useful claims the note missed:** the University "shall endeavor to ensure that students enjoy equal access to GenAI as a learning tool" and "shall provide AI literacy education for faculty, students, and staff" (II.C.2-3); use of GenAI is "equivalent to relying on another person" and needs attribution (II.D.1.1); units may use "lockdown browsers and AI-assisted proctoring software" (II.D.2.4); instructors need students' "documented permission" before uploading student work to a GenAI tool (II.E.2.1); uploaded input may be used for "the training of AI models" (III.C.2.1); the community "should not depend fully on GenAI detection technologies ... especially when making high-stakes decisions" (V). **Not in the guidelines:** "algorithmic grading" and "prompt-injection" (these may be in the separate security appendix, HE Memo Y3.23, which was not checked); drop them or cite the appendix.~~ |
| G1 | UNESCO (Miao & Holmes, 2023) | P | OK, pinned | Read via Chrome (UNESDOC blocks automated fetches; text pulled from the PDF.js viewer). 48 pp.; printed page = PDF page - 3. Note's claims confirmed: data protection (Step 1, p. 18; institutions "the protection of user data", 3.3.3, p. 23); validate GenAI "for its ethical risks, its pedagogical appropriateness and rigour" (4.3, p. 25); human agency (4.2, p. 24); inclusion and linguistic/cultural diversity (4.1, p. 24). Also: minimum age 13 (p. 21); AI competencies (4.4, p. 25); teacher capacity (4.5, p. 26). **Governance:** "Consult researchers, teachers and learners about their views on GenAI" before institution-wide deployment (4.2, p. 25); Beijing Consensus "multistakeholder approaches" to policy planning (p. 18). That supports *consultation*, not faculty/student *seats*. "First international normative framework" -> UNESCO's own phrase is "first global guidance on GenAI in education". |
| G2 | Russell Group principles | P | ~~FIX~~ Done | ~~Dated **3 July 2023**, not 4 July. There are **five** principles (the note lists four). The paywall point is real and under principle 3: tools "may reside behind paywalls or be restricted to paying subscribers"; universities should "attempt to ensure fairness of access". The member count is not on the page. **The note's link is wrong:** it points to a 12 Feb 2024 news item; cite `russellgroup.ac.uk/policy/policy-briefings/principles-use-generative-ai-tools-education`.~~ |
| G3 | TEQSA, *Enacting assessment reform in a time of AI* (Sept 2025) | P | ~~**FIX**~~ Done | ~~Read via Chrome (20 pp.). Confirmed: detecting GenAI use "with certainty ... is, at this point, all but impossible", and institutions should redesign assessment "rather than investing primarily in detection mechanisms" (pp. 2-3). **Workload claim needs nuance:** TEQSA says it depends on the reform pathway. A program-level approach may bring "reduced workload with fewer secure moments of assessment" but "potentially high transition costs"; unit-level secure assessment brings "workload and resource intensiveness". **"Two-lane" does not appear in the TEQSA document:** cite the University of Sydney's own announcement (27 Nov 2024) for it. The 2023 discussion paper was not reached (timeouts); cite only the 2025 resource unless someone checks it.~~ |
| G4 | EU AI Act, Annex III point 3 | P | OK | Point 3(a)-(d): admission, evaluating learning outcomes, assessing education level, monitoring prohibited behaviour during tests. Cite the Official Journal (EUR-Lex) as the primary. Label it a *comparison*: it does not bind PH universities. |
| C1 | HKU ban then reversal | P (+S) | ~~**FIX**~~ Done | ~~Ban: Prof. Ian Holliday's message of **17 Feb 2023**, an "interim measure" with written instructor exemptions. Reversal: HKU press release of **1 Aug 2023** (`lead.hku.hk`), which says HKU is "embracing" GenAI and will "provide GenAI applications such as Microsoft OpenAI"; the Senate endorsed the policy in June 2023. The **20-prompt monthly cap** is reported by SCMP and RTHK only (keep one as secondary support). **Lingnan: DROP** (no source).~~ |
| C2 | Sciences Po (Reuters, 27 Jan 2023) | S | ~~**FIX**~~ Done | ~~Read via Chrome. Confirmed: ban "without transparent referencing ... except for specific course purposes, with the supervision of a course leader"; sanctions up to "exclusion from the institution, or even from French higher education". Reuters notes Sciences Po "did not specify how it would track usage", which is all that can be said. **Drop "avoided deploying automated detection software"**. Sciences Po's announcement was an email to students, so Reuters is an acceptable secondary source here.~~ |
| C3 | Vanderbilt disables Turnitin AI detector | P | ~~FIX (minor)~~ Done | ~~16 Aug 2023 page confirmed: Turnitin's claimed 1% FPR, 75,000 papers in 2022, "around 750" could be mislabeled; reasons were transparency, non-native bias, and privacy. **Drop Northwestern, Michigan State and UT Austin**: no primary notice found (one search hit was the University of *Northwestern* - St Paul, a different school). If more cases are wanted, use ones with their own notices, e.g. Oregon State (13 Sep 2023), DePaul (28 Sep 2023), UBC. Replace "certainty of falsely penalizing" with "could have been incorrectly labeled".~~ |
| C4 | CSU ChatGPT Edu | P + S | ~~**FIX**~~ Done | ~~CSU press release (4 Feb 2025; read via Chrome, 403 to WebFetch): "more than 460,000 students and 63,000 faculty and staff", 23 universities, "equitable access to cutting-edge tools"; **no cost, no training clause, no lower-income framing**. OpenAI announcement (4 Feb 2025): "ensure that all students have access to AI", "enterprise-level security"; no training clause. **No-training term:** only on OpenAI's ChatGPT Edu product page (30 May 2024): "Conversations and data are not used to train OpenAI models" (vendor product term, not a CSU contract clause). **Cost:** \$17M first year; renewed spring 2026 for 3 years at \$13M/yr (SFGate via GovTech, 25 Aug 2026; Inside Higher Ed). **Uptake** (same report): sign-ups "slower than CSU officials expected"; at least 250,000 accounts by end of spring 2026; "inconsistent usage rules, limited training". "Designed to democratize paid-tier capabilities for lower-income students" -> replaced with CSU's "equitable access".~~ |
| R1 | Liang et al. 2023, *Patterns* 4(7) | P | ~~**OK, tighten**~~ Done | ~~Checked against the full text (arXiv v3, the accepted version; Cell and PMC block automated access). Confirmed: 91 TOEFL and 88 US 8th-grade essays; seven detectors (Originality.AI, Quil.org, Sapling, OpenAI, Crossplag, GPTZero, ZeroGPT); average FPR **61.22%**; **19.78%** flagged by all seven; **97.80%** flagged by at least one. **Turnitin was not tested.** Authors call it a pilot study and "strongly caution against the use of GPT detectors in evaluative or educational settings". Cite the *Patterns* DOI, not Stanford HAI. Applying it to Filipino students is an assumption; label it.~~ |
| R2 | HEPI/Kortext 2025 (Freeman, Policy Note 61) | P | ~~**OK, tighten**~~ Done | ~~Read via Chrome (the Cloudflare check cleared on its own). All figures confirmed: 1,041 students (Savanta, Dec 2024, about ±3%); 66% to 92% any use; 53% to 88% for assessments; 67% say AI is "essential"; only 36% trained by their institution; put off by being accused of cheating 53%, hallucinations 51%, environmental impact 15%. **Fix:** the divide is in *AI use* by "male students, students on STEM and Health courses and more socioeconomically advantaged students", not specifically *paid-tier* use. UK sample: label as non-PH context. A 2026 edition exists; fine to keep 2025.~~ |
| S1 | Luccioni, Jernite & Strubell, FAccT '24 | P | OK | Overlaps the sustainability note (Susada): keep one entry in the shared reference list. |
| S2 | Li, Yang, Islam & Ren, "Making AI Less Thirsty" | P | ~~**FIX**~~ Done | ~~Published as *Communications of the ACM* 68(7): 54-61 (2025) (dblp). Cite that instead of the arXiv preprint. Overlaps Susada's note.~~ |
| T1 | EDUCAUSE Top 10 IT Issues | S | ~~**DROP / replace**~~ Done (dropped; replacement source still open) | ~~The linked page is a generic annual list; it does not carry the self-hosting cost analysis attributed to it. Find a specific source for self-hosted model costs (or reuse one from Susada/Ramos).~~ |
| E1 | ACM Code of Ethics (2018) | P | ~~OK, tighten~~ Done | ~~Principle numbers 1.1, 1.2, 1.4, 1.6, 2.5 are right. The Code addresses computing professionals, not "educational administrators": say it applies to the people who choose and run the systems.~~ |

## 2. CHED CMO No. 21, s. 2026: what it actually says

Official PDF (scanned, 10 pp.): <https://cms-cdn.e.gov.ph/CHED/pdf/2026-CMO-21_Framework-on-AI-in-Higher-Education.pdf>.
Signed **21 July 2026** by Chairperson Shirley C. Agrupis, under **Commission en banc Resolution No. 503-2026 dated 21 July 2026**
(both confirmed). Announced 22 Sept 2026; effective 15 days after publication (Sec. 31).

| Note's claim | Verdict | What the CMO says |
|---|---|---|
| "Expressly rejects nationwide blanket prohibitions" | ~~Overstated~~ Corrected | ~~No ban language. Sec. 2: nothing requires AI in every course; use is left to "institutional policy, academic judgment ... and faculty discretion". Principle 7 warns that "overly restrictive rules may hinder progress".~~ |
| Syllabus-level, task-specific rules | OK | Principle 2: syllabi "should articulate when AI use is appropriate, when it is restricted, and how it must be disclosed". |
| Detectors not the sole basis for misconduct | OK | Sec. 9(2): detection tools, "where used, shall not be the sole basis". Sec. 18 and 29: no universal detection requirement. |
| Mandates corroborating evidence "such as drafting histories and oral defenses under strict procedural due process" | ~~**Not in the CMO**~~ Corrected | ~~Sec. 9(2) *encourages* "authentic, process-based, oral, reflective" assessment redesign; it does not prescribe evidence for misconduct cases. Sec. 8(3): responses to non-disclosure follow the HEI's own policies "and due process".~~ |
| Student disclosure required | OK | Sec. 8(1); HEIs design the rules, CHED provides templates. Sec. 11 for theses. |
| Human oversight and appeal for admissions, evaluation, discipline, grading | ~~Partly~~ Corrected | ~~High-risk systems (Art. II def. 6): grading, admissions screening, faculty evaluation, proctoring, scholarship eligibility. Principle 3: high-impact systems need "human oversight in all final decisions", documentation, bias and impact assessment, periodic review. "No AI system should autonomously determine academic outcomes without meaningful human review." **Appeals are not mentioned; discipline is not named.**~~ |
| Data Privacy Act compliance | OK | Preamble: implementation consistent with RA 10173 and NPC issuances. Principle 3: no confidential material on "unsecure public AI platforms"; "vendor compliance must be institutionalized". |
| Mandates multi-stakeholder governance / AI ethics committees | ~~**Wrong**~~ Corrected | ~~Sec. 14: HEIs are "strongly encouraged" to have an Institutional AI Governance Framework; it is **mandatory only for HEIs that deploy high-risk AI**. Sec. 18 says CHED does **not** require "a uniform one-size-fits-all governance structure" or an "AI regulatory center". **No faculty or student representation is required.**~~ |
| Targeted AI literacy | ~~Partly~~ Corrected | ~~Principle 3: "Faculty and administrators must be trained". Sec. 21: CHED supports faculty training. Students: Principle 2 (learn to question and validate AI), not a mandated training programme.~~ |
| (not claimed) Equity | Useful | Principle 1: AI adoption must expand opportunity "rather than deepens inequality". Principle 8: "review equity impacts". |
| (not claimed) Sustainability | **Absent** | The CMO says nothing on energy, water or environment. The sustainability dimension must rest on other sources. |
| Transition | OK | Sec. 30: 12 months default, extendable to 18-24 months. |

## 3. Unsourced claims in the narrative sections

(Done: the wording is toned down and "statutory" replaced; the Section 4 claims are labelled ***(Assumption)***
in the note and still need sources, see Section 5.)

- Section 4: faculty ratios of "1:40 or 1:50"; "mobile-only users dependent on metered cellular data";
  "Filipino students predominantly complete coursework in English as an additional language".
  Each needs a Philippine source (e.g. CHED Higher Education statistics, PSA/DICT ICT household survey)
  or must be labelled a model assumption.
- Section 1: "catastrophic loss of credibility", "certainty of falsely penalizing", "exponentially increases
  grading hours", "catastrophic faculty burnout": tone down to what the sources show.
- Section 7: "statutory mandates": a CMO is an administrative issuance, not a statute. Say "regulatory".

## 4. What this changes for the model

1. **Policy governance variable:** do not justify it with "CMO 21 requires a committee". The honest framing is
   better for the simulator: CMO 21 requires a governance framework only when high-risk AI is deployed and leaves
   its form to the HEI, so *who sits on it* is a real institutional choice. NPC Advisory 2024-04 Sec. 2(B)(2) lists
   "creation of a dedicated AI ethics board" among expected governance mechanisms, and Sec. 2(B)(2)(a) gives data
   subjects a right to contest significant automated decisions. No source checked so far requires student or
   faculty seats: UP's own AI bodies are appointed by the UP President (P2), which is itself a useful "administration-led"
   example. UNESCO supports *consulting* teachers and learners before
   institutional deployment (G1, p. 25); formal seats remain an assumption. This gives the variable a natural ladder:
   administration-only -> administration with consultation (UNESCO) -> representative body (assumption).
2. **AI detection options:** CMO 21 permits detectors as *one* input, so the option should read "detector as
   sole/decisive evidence" (non-compliant) vs "flag for human review" vs "none". The fairness penalty rests on
   Liang et al. and Vanderbilt; the compliance point rests on Sec. 9(2).
3. **Administrative use options:** CMO 21's own risk tiers (minimal / moderate / high-impact, Principle 3) and its
   high-risk list give ready-made, citable options.
4. **Sustainability:** CMO 21 does not cover it. UP Principle 10 (P2) gives a Philippine institutional basis for
   counting environmental impact, but the size of the effect still depends on S1/S2 and Susada's note. State this
   as a limitation on the site.
5. **Weights:** keep the note's tier rubric (empirical/regulatory = large; documented guidance = medium;
   assumption = small) as the "how weights were set" explanation, and record each rule's tier in `model.json`.
   One change made in the corrected note: the Privacy credit for no-training enterprise contracts moved from
   Tier 1 to **Tier 2**, because NPC 2024-04 does not address vendor contracts. The no-training term was later found
   only as OpenAI's own ChatGPT Edu product statement (C4), not a regulatory rule or published contract clause, so
   it stays at Tier 2.

## 5. Still open (small)

Corrections applied to the intake note on 2026-12-04 (raw version: commit `cf0555c`). The items below are
marked ***(Assumption)*** or "still to be added" in the note until a source is found.

- [x] ~~Section 4 context claims.~~ **Done** (opencode/DeepSeek search; key figures re-checked here). The sources
      are listed under L1 in the note.
      - **Faculty ratios:** CHED AY 2023-24 gives 1:28 private and 1:34 public. The chart was read here. The raw "1:40-1:50"
        holds only regionally. Load cap of about 24 units (CMO 86, s. 2017).
      - **Phones:** PIDS DP 2021-13 p. 9 (85% mainly phone, 2019) was read here; PSA 2024 (98.8% cellphone) comes from a
        search snippet only. Single-campus student studies are cited too.
      - **English:** Constitution Art. XIV Sec. 7 and Gustilo 2016. Also **Bendo 2026**, read here: ZeroGPT and Copyleaks
        each flagged 5 of 10 authentic Filipino essays (n = 10, exploratory). Shared with Nierras's open ESL item.
      - **Still an assumption:** that the loads limit assessment redesign.
- [x] ~~T1 self-hosted models: find a specific cost source.~~ **Done:** Rodenbeck et al. 2025 (PEARC '25) and
      Ahmed et al. 2026 (arXiv preprint), found in the Susada pass and verified there; Tier 2. The privacy and energy
      parts stay labelled as assumptions.

Omitted per team rule (dead link, no archive copy): PNA article 1284624.
