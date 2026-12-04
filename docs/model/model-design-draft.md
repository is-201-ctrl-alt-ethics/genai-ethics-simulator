# Model design: draft for group review

Draft of 2026-12-04, for the M1 model-design meeting. **Since the prototype was built, `data/model.json` is the source of
truth**; this file records the reasoning behind it. Try the model on the prototype page (`index.html`). Nothing here is final: comment on any row, especially the
point values and the items in Section 7. When the group agrees, this becomes `data/model.json` and
`data/references.json` (PLAN.md Section 2).

Evidence comes from the five reviews in `docs/research/reviews/` (Baysac, Nierras, Ramos, Susada, learning
outcomes). Source names below are short labels; full citations will go in `references.json`.

## 1. How scoring works

- Every indicator starts at **50** and is shown as a 0-100 bar. **Higher is always better** (so the sustainability
  indicator is "Environmental sustainability", not "footprint").
- Each chosen option adds or subtracts points; interactions add more when two choices combine. The total is
  clamped to 0-100. All values are **hypothetical**, as the site will say.
- **The evidence tier caps the size of an effect** (Baysac's rubric), which is also the site's "how weights were set".
  `tools/check-model.js` fails if any effect exceeds its tier's cap:

| Tier | Evidence | Points |
|---|---|---|
| 1 | Peer-reviewed empirical study or an explicit legal/regulatory requirement | up to ±20 |
| 2 | Documented institutional precedent, convergent guidance, preprints, working papers | up to ±12 |
| 3 | Design assumption (labelled "Assumption" on the site) | up to ±7 |

Building the prototype applied this cap to seven draft values that exceeded it: V3 Self-hosted PR +8 → +7;
V4 Fully redesigned AV +15 → +12 and FW −15 → −12 (Tier 2, TEQSA); V7 High-impact FW +10 → +7; V8 Representative
AC +10 → +7; I1 −10 → −7; I5 −10 → −7. The tables below show the capped values.

## 2. Decision variables (9)

| # | Variable | Options |
|---|---|---|
| V1 | Usage policy | Ban · Allowed with disclosure · Fully integrated |
| V2 | AI detection | None · Flag for human review · Detector output as sole evidence |
| V3 | Tool provisioning | Students bring their own (free tiers) · Institution-licensed chatbot · Institution-licensed, tutor mode (hints, not answers) · Self-hosted open model |
| V4 | Assessment design | Unchanged · Partly redesigned (in-class, oral, process checkpoints) · Fully redesigned |
| V5 | Data governance | Vendor default terms · PIA + negotiated no-training terms · PIA + negotiated terms + no student personal data in prompts |
| V6 | AI literacy training | None · Optional · Mandatory (first-year focus) |
| V7 | Administrative use | None · Low-impact with human review (drafting, FAQs) · High-impact automated decisions (grading, admissions, scholarships) |
| V8 | Policy governance | Administration only · Administration with consultation · Representative committee (faculty and student seats) |
| V9 | Default model size | Largest model for everything · Right-sized (small by default, large on request) |

Changes from PLAN.md §4:
- **V3** gains a "tutor mode" option (Bastani 2025, Kestin 2025: deployment design decides whether AI helps or harms learning).
- **V5** gains "no student personal data in prompts", the most common real policy (Ramos review: Dai, McDonald, An; DPA Sec. 11; DepEd DO 003 bans personal data input).
- **V7** options follow CMO 21's impact tiers.
- **V8** has the middle "consultation" step (UNESCO p. 25); formal seats are an assumption.
- **V9** is new: right-sizing models is the best-supported sustainability lever (Susada review: Luccioni 2024).

## 3. Indicators (8)

| # | Indicator | Required dimension | What a high score means |
|---|---|---|---|
| EQ | Equity of access | Equity and social justice | Every student, whatever their device, money or English, can use AI on equal terms |
| FA | Fairness of integrity enforcement | Equity and social justice | Misconduct findings are accurate and do not fall hardest on non-native English writers |
| AC | Accountability and transparency | Technology governance | Decisions are explainable, contestable and overseen |
| SU | Environmental sustainability | Computing and sustainability | Lower energy and resource use from the institution's AI |
| PR | Student data privacy | Privacy, data and digital rights | Student data stays protected and within the law (RA 10173) |
| LE | Learning and skill development | Other: learning | Students learn the skills, not just produce the output |
| AV | Assessment validity | Other: academic integrity | Grades reflect what students can do |
| FW | Faculty workload capacity | Other: professional responsibility | Faculty can carry the policy without overload (mostly Tier 3) |

## 4. Main effects (draft points)

Blank = no effect. T = tier.

| Variable: option | EQ | FA | AC | SU | PR | LE | AV | FW | T | Main sources |
|---|---|---|---|---|---|---|---|---|---|---|
| V1 Ban | | | | +5 | | | −8 | −5 | 2/3 | HKU ban and reversal; HEPI 2025 (92% use AI anyway); SU and FW are assumptions |
| V1 Allowed with disclosure | | | +8 | | | | | | 2 | CMO 21 Sec. 8; Ateneo; DepEd DO 003 (pp. 10-11) |
| V1 Fully integrated | | | | −8 | | −12 | | | 1/2 | Bastani 2025 (−17% unassisted exam, GPT Base); IEA 2025 (demand growth) |
| V2 None | | +8 | | | +5 | | −5 | | 2 | Vanderbilt, Oregon State, UBC, Pitt, Waterloo, Curtin switch-offs; Turnitin repository |
| V2 Flag for human review | | −5 | | | −5 | | +5 | −5 | 1/3 | Liang 2023 (bias remains); CMO 21 Sec. 9(2) allows it |
| V2 Sole evidence | | −20 | −15 | | −5 | | | +5 | 1 | Liang 2023 (61.22% FPR); CMO 21 Sec. 9(2); DepEd DO 003 p. 8 |
| V3 Bring your own | −10 | | | | −15 | | | | 1/2 | DPA Secs. 14, 21 + NPC 2024-04 Sec. 2(B); HEPI; PIDS phone-first access |
| V3 Institution-licensed | +10 | | | −5 | +8 | | | | 2 | Mapúa ChatGPT Edu; CSU; enterprise terms (dated Dec 2026) |
| V3 Licensed, tutor mode | +10 | | | −5 | +8 | +6 | | −5 | 1/2 | Kestin 2025; De Simone 2025; Bastani (teacher-written hints) |
| V3 Self-hosted | +5 | | | −8 | +7 | | | −5 | 2/3 | Ahmed 2026; Rodenbeck 2025; privacy and energy are assumptions |
| V4 Unchanged | | | | | | | −5 | | 2 | TEQSA 2025 |
| V4 Partly redesigned | | +5 | | | | +5 | +8 | −8 | 2 | TEQSA 2025; Deng 2025 p. 18; CMO 21 Sec. 9(2); DepEd p. 8 |
| V4 Fully redesigned | −5 | +8 | | | | +8 | +12 | −12 | 2/3 | as above; EQ (oral tasks harder for ESL students) and FW are assumptions |
| V5 Vendor defaults | | | −5 | | −10 | | | | 1 | DPA (university stays the controller); NPC 2024-04 Sec. 2(B) |
| V5 PIA + negotiated terms | | | +8 | | +10 | | | | 1/2 | NPC 2024-04 Sec. 2(B)(2) PIA; no-training terms are vendor statements (T2) |
| V5 + no personal data in prompts | | | +8 | | +15 | | | −5 | 1/2 | DPA Sec. 11; Dai 2024; McDonald 2025; DepEd DO 003 |
| V6 Optional | −3 | | | | | +3 | | | 3 | Lehmann (prior knowledge widens gaps) |
| V6 Mandatory | +5 | +5 | | | | +5 | | −5 | 2/3 | Xiao 2026 (better prompting, same exam); Puppart 2025; CMO 21 Principle 3; UP P13 |
| V7 None | | | | | | | | −5 | 3 | forgone efficiency |
| V7 Low-impact with review | | | | | −5 | | | +8 | 2/3 | CMO 21 tiers; Dai 2024 (policies skip admin staff) |
| V7 High-impact automated | −10 | | −20 | | −10 | | | +7 | 1/3 | CMO 21 Principle 3; NPC 2(B)(2)(a) right to contest; EU AI Act Annex III (comparison) |
| V8 Administration only | | | −5 | | | | | | 3 | UP's president-appointed AI bodies as the example |
| V8 Consultation | | | +5 | | | | | | 2 | UNESCO 2023 p. 25 |
| V8 Representative committee | +5 | | +7 | | | | | −5 | 3 | NPC "AI ethics board" supports a board; seats are an assumption |
| V9 Largest model | | | | −10 | | | | | 1 | Luccioni 2024 (general-purpose models use far more energy per task) |
| V9 Right-sized | | | | +10 | | −3 | | | 1/3 | Luccioni 2024; LE cost is an assumption |

## 5. Interactions (6, each on a different pair)

| # | Pair | Rule | Effect | T | Justification |
|---|---|---|---|---|---|
| I1 | V2 Detection × V1 Usage | Ban + sole evidence; Ban + flag | FA −7; FA −5 | 3 | Under a ban every flag is a misconduct case, so Liang's bias (T1) hits more students; the amplification is an assumption |
| I2 | V1 Usage × V3 Provisioning | Fully integrated + BYO; Fully integrated + tutor mode | EQ −12; LE +10 | 2; 1 | Requiring AI without provided access widens the paid-tier gap (HEPI, PIDS). Bastani: guardrails remove the learning harm of open access |
| I3 | V3 Provisioning × V5 Data governance | BYO + any negotiated terms | PR −8 | 2 | Negotiated terms cover only tools the university provides; BYO accounts stay on consumer terms (Ramos review) |
| I4 | V1 Usage × V4 Assessment | Allowed or integrated + unchanged; Integrated + fully redesigned | AV −15, LE −5; AV +5 | 1; 2 | Bastani (better with the tool, worse without, unnoticed) and Deng p. 18 (tool-assisted post-tests inflate gains); remedy from TEQSA and Deng. **Replaces PLAN.md's AI literacy × assessment pair, which no study supports** |
| I5 | V7 Admin use × V8 Governance | High-impact + administration only; High-impact + representative | AC −7; AC +5 | 3 | Oversight requirement is T1 (CMO 21, NPC); that wider bodies reduce the risk is an assumption |
| I6 | V1 Usage × V9 Model size | Fully integrated + largest; Fully integrated + right-sized | SU −10; SU +5 | 1/2 | Energy scales with volume × model size (Luccioni 2024; IEA 2025); score choices that change total use, not prompt counts (Susada review) |

## 6. Sample runs (checks that there is no single right answer)

Computed by `js/engine.js`; the same four runs are test cases in `tests/engine.test.js`.

| Scenario | Choices | EQ | FA | AC | SU | PR | LE | AV | FW |
|---|---|---|---|---|---|---|---|---|---|
| A. Cautious ban | Ban, sole evidence, BYO, unchanged, vendor defaults, no training, no admin use, admin-only, largest | 40 | 23 | 25 | 45 | 20 | 50 | 37 | 45 |
| B. Open adoption | Fully integrated, flag, BYO, unchanged, vendor defaults, optional, high-impact admin, admin-only, largest | 15 | 45 | 13 | 22 | 10 | 36 | 35 | 52 |
| C. Guided integration | Fully integrated, flag, tutor mode, partly redesigned, PIA + no personal data, mandatory, low-impact, representative, right-sized | 70 | 55 | 65 | 52 | 63 | 61 | 63 | **25** |
| D. Middle path | Disclosure, no detector, licensed, partly redesigned, PIA, optional, low-impact, consultation, right-sized | 57 | 63 | 71 | 55 | 68 | 55 | 53 | 50 |

Read-out: C scores best on learning, equity and validity but overloads faculty; D is balanced but learns less and
leaves validity middling; the ban (A) is the worst on fairness and accountability, not the safest. These are the
trade-offs the video can walk through.

## 7. Decisions for the group

1. **Nine variables or fewer?** The brief needs 5. Candidates to merge or cut: V9 into V3, or V6 (its evidence is weak).
2. **Keep Faculty workload?** It gives the clearest cost to "good" policies, but most of its rules are Tier 3.
3. **Point values:** do the tiers and numbers in Sections 4-5 feel right? (Each change needs a reason on the site.)
4. **V2 "None"** scores well on fairness. Should it cost more on validity than −5?
5. **Institutional cost** (licences, servers) is not an indicator. Add one, or state it as a limitation?
6. **Overview framing:** incoming students arrive from senior high under DepEd DO 003, s. 2026, with uneven habits; that
   habits carry over is an assumption (learning-outcomes review, Section 4.5).

## 8. Assumptions and limitations to show on the site

- Every Tier 3 effect above, by name.
- Studies are mostly short-term, single-site and outside the Philippines; Philippine learning evidence is two small
  studies (Ravelo 2026; Maghamil & Sieras 2024).
- Vendor terms are dated statements (December 2026) and change often.
- Water use appears only in explanation text (Li et al. figures are US-specific).
- The EU AI Act is a comparison, not Philippine law.
- Scores are relative and hypothetical; they rank trade-offs, they do not predict outcomes.
