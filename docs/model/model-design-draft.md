# Model design: draft for group review

Draft of 2026-12-04, **updated the same day to match the live site**, for the group's review. **`data/model.json` is the
source of truth** (the site reads it); this file records the reasoning behind it and, from Section 7, lists the texts the
site shows for each rule. Try the model on `simulator.html`; its rules are on `model.html`. Nothing here is final:
comment on any row, especially the point values, the drafted explanations (Section 7) and the items in Section 8.
Open confirmations are tracked in `docs/site/to-confirm.md`.

Evidence comes from the five reviews in `docs/research/reviews/` (Baysac, Nierras, Ramos, Susada, learning
outcomes). Source names below are short labels; full citations are in `data/references.json` and on the site's
References page.

**Where each part of this document appears on the site** (four pages, as the updated brief requires):

| Site page | What it shows from this document |
|---|---|
| Home (`index.html`) | Group and members, the embedded video, the scenario and stakeholders |
| Simulator (`simulator.html`) | The 9 decisions (Section 2), the 8 indicators (Section 3), the sample policies (Section 6), live "who gains, who loses" text and a trade-off line (Section 7), the four tensions (Section 7.3) |
| How the Model Works (`model.html`) | Every rule: effects (Sections 4-5), evidence, how the weight was set (Section 1), course concepts and assumption (Section 7); the model-wide limitations (Section 9) |
| References, AI Use, Contributions (`references.html`) | The 40 sources, the declaration of AI use, the who-did-what table |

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

**How the site shows a weight.** Each rule on the model page lists, per effect, its tier and what share of the tier's cap
it uses (for example "SU +5: Tier 3; 71% of the ±7 cap"). The sidebar states that the evidence tier caps the size of an
effect and that, within the cap, the group chose the size to match how large and how direct the cited finding is. **The
group should confirm that sentence matches how the numbers were actually set**; if sizes were set another way, change the
wording in `model.html` and here.

## 2. Decision variables (9)

| # | Variable | Options |
|---|---|---|
| V1 | Usage policy | Ban · Allowed with disclosure · Fully integrated |
| V2 | AI detection | None · Flag for human review · Detector output as sole evidence |
| V3 | Tool provisioning | Students bring their own (free or personal paid accounts) · Institution-licensed chatbot · Institution-licensed, tutor mode (hints, not answers) · Self-hosted open model |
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

| # | Indicator | Required dimension | What a high score means (as on the site) | Value it stands for (named in the trade-off line) |
|---|---|---|---|---|
| EQ | Equity of access | Equity and social justice | Every student, whatever their device, money or English, can use AI on equal terms | Justice in access |
| FA | Fairness of integrity enforcement | Equity and social justice | Misconduct findings are accurate and do not fall hardest on non-native English writers | Fair treatment and due process |
| AC | Accountability and transparency | Technology governance | Decisions are explainable, contestable and overseen | Accountability and transparency |
| SU | Environmental sustainability | Computing and sustainability | Lower energy and resource use from the institution's AI | Stewardship of the environment |
| PR | Student data privacy | Privacy, data and digital rights | Student data stays protected and within the Data Privacy Act (RA 10173) | Privacy and data rights |
| LE | Learning and skill development | Other: learning | Students learn the skills, not just produce the output | Learning and intellectual growth |
| AV | Assessment validity | Other: academic integrity | Grades reflect what students can do on their own | Honest, trustworthy grades |
| FW | Faculty workload capacity | Other: professional responsibility | Faculty can carry the policy without overload (mostly Tier 3) | Fair workloads for staff |

## 4. Main effects (draft points)

Blank = no effect. T = tier.

| Variable: option | EQ | FA | AC | SU | PR | LE | AV | FW | T | Main sources |
|---|---|---|---|---|---|---|---|---|---|---|
| V1 Ban | | | | +5 | | | −8 | −5 | 2/3 | HKU ban and reversal; HEPI 2026 (95% use AI anyway); SU and FW are assumptions |
| V1 Allowed with disclosure | | | +8 | | | | | | 2 | CMO 21 Sec. 8; Ateneo; DepEd DO 003 (pp. 10-11) |
| V1 Fully integrated | | | | −8 | | −12 | | | 1/2 | Bastani 2025 (−17% unassisted exam, GPT Base); IEA 2025 (demand growth) |
| V2 None | | +8 | | | +5 | | −5 | | 2/3 | Vanderbilt, Oregon State, UBC, Pitt, Waterloo, Curtin switch-offs; Turnitin repository |
| V2 Flag for human review | | −5 | | | −5 | | +5 | −5 | 1/2/3 | Liang 2023 (bias remains); CMO 21 Sec. 9(2) allows it |
| V2 Sole evidence | | −20 | −15 | | −5 | | | +5 | 1/2/3 | Liang 2023 (61.22% FPR); CMO 21 Sec. 9(2); DepEd DO 003 p. 8 |
| V3 Bring your own | −10 | | | | −15 | | | | 1/2 | DPA Secs. 14, 21 + NPC 2024-04 Sec. 2(B); HEPI; PIDS phone-first access |
| V3 Institution-licensed | +10 | | | −5 | +8 | | | | 2/3 | Mapúa ChatGPT Edu; CSU; enterprise terms (dated Dec 2026) |
| V3 Licensed, tutor mode | +10 | | | −5 | +8 | +6 | | −5 | 1/2/3 | Kestin 2025; De Simone 2025; Bastani (teacher-written hints) |
| V3 Self-hosted | +5 | | | −8 | +7 | | | −5 | 2/3 | Ahmed 2026; Rodenbeck 2025; privacy and energy are assumptions |
| V4 Unchanged | | | | | | | −5 | | 2 | TEQSA 2025 |
| V4 Partly redesigned | | +5 | | | | +5 | +8 | −8 | 2 | TEQSA 2025; Deng 2025 p. 18; CMO 21 Sec. 9(2); DepEd p. 8 |
| V4 Fully redesigned | −5 | +8 | | | | +8 | +12 | −12 | 2/3 | as above; EQ (oral tasks harder for ESL students) and FW are assumptions |
| V5 Vendor defaults | | | −5 | | −10 | | | | 1 | DPA (university stays the controller); NPC 2024-04 Sec. 2(B) |
| V5 PIA + negotiated terms | | | +8 | | +10 | | | | 1/2 | NPC 2024-04 Sec. 2(B)(2) PIA; no-training terms are vendor statements (T2) |
| V5 + no personal data in prompts | | | +8 | | +15 | | | −5 | 1/3 | DPA Sec. 11; Dai 2024; McDonald 2025; DepEd DO 003 |
| V6 Optional | −3 | | | | | +3 | | | 3 | Lehmann (prior knowledge widens gaps) |
| V6 Mandatory | +5 | +5 | | | | +5 | | −5 | 2/3 | Xiao 2026 (better prompting, same exam); Puppart 2025; CMO 21 Principle 3; UP P13 |
| V7 None | | | | | | | | −5 | 3 | forgone efficiency |
| V7 Low-impact with review | | | | | −5 | | | +8 | 2 | CMO 21 tiers; Dai 2024 (policies skip admin staff) |
| V7 High-impact automated | −10 | | −20 | | −10 | | | +7 | 1/2/3 | CMO 21 Principle 3; NPC 2(B)(2)(a) right to contest; EU AI Act Annex III (comparison) |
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
| I3 | V3 Provisioning × V5 Data governance | BYO + any negotiated terms | PR −8 | 2 | Negotiated terms cover only tools the university provides; BYO accounts stay on personal-account terms (Ramos review; vendor terms review) |
| I4 | V1 Usage × V4 Assessment | Allowed or integrated + unchanged; Integrated + fully redesigned | AV −15, LE −5; AV +5 | 1; 2 | Bastani (better with the tool, worse without, unnoticed) and Deng p. 18 (tool-assisted post-tests inflate gains); remedy from TEQSA and Deng. **Replaces PLAN.md's AI literacy × assessment pair, which no study supports** |
| I5 | V7 Admin use × V8 Governance | High-impact + administration only; High-impact + representative | AC −7; AC +5 | 3 | Oversight requirement is T1 (CMO 21, NPC); that wider bodies reduce the risk is an assumption |
| I6 | V1 Usage × V9 Model size | Fully integrated + largest; Fully integrated + right-sized | SU −10; SU +5 | 1/2 | Energy scales with volume × model size (Luccioni 2024; IEA 2025); score choices that change total use, not prompt counts (Susada review) |

## 6. Sample runs (checks that there is no single right answer)

Computed by `js/engine.js`; the same four runs are test cases in `tests/engine.test.js`. They are also the four "Start from" sample policies on the Simulator page (A Cautious ban, B Open adoption, C Guided integration, D Middle path).

| Scenario | Choices | EQ | FA | AC | SU | PR | LE | AV | FW |
|---|---|---|---|---|---|---|---|---|---|
| A. Cautious ban | Ban, sole evidence, BYO, unchanged, vendor defaults, no training, no admin use, admin-only, largest | 40 | 23 | 25 | 45 | 20 | 50 | 37 | 45 |
| B. Open adoption | Fully integrated, flag, BYO, unchanged, vendor defaults, optional, high-impact admin, admin-only, largest | 15 | 45 | 13 | 22 | 10 | 36 | 35 | 52 |
| C. Guided integration | Fully integrated, flag, tutor mode, partly redesigned, PIA + no personal data, mandatory, low-impact, representative, right-sized | 70 | 55 | 65 | 52 | 63 | 61 | 63 | **25** |
| D. Middle path | Disclosure, no detector, licensed, partly redesigned, PIA, optional, low-impact, consultation, right-sized | 57 | 63 | 71 | 55 | 68 | 55 | 53 | 50 |

Read-out: C scores best on learning, equity and validity but overloads faculty; D is balanced but learns less and
leaves validity middling; the ban (A) is the worst on fairness and accountability, not the safest. These are the
trade-offs the video can walk through.

## 7. What the site says about each rule (drafted, for review)

The Simulator page shows the chosen options' **gains** and **loses** lines live, and the **story** of any interaction that fires. The model page shows each rule's **assumption** and **course concepts**. All of it is stored in `data/model.json`. **These texts were drafted with AI help from the evidence above; the group should read them and rewrite what it disagrees with** (brief: the group justifies the model, and AI-written ethical judgments cannot replace the rule-based model). Concepts in bold on the site are the brief's three central areas (equity, governance, sustainability).

### 7.1 Decisions

| Variable: option | Who gains | Who loses | Rule-specific assumption | Course concepts |
|---|---|---|---|---|
| V1 Ban | Campuses that want a clear line, and the environment if official use really falls | Honest students, because use goes underground and grades say less; faculty, who must police the ban | A ban cuts official AI use enough to save energy, and policing it takes real faculty time. Both are design assumptions. The evidence shows only that bans were hard to sustain. | governance, ai |
| V1 Allowed with disclosure | Faculty and administrators, who can see where AI shaped the work; students who use it openly | Little in the model. Students carry a duty to declare, and declarations are not checked | Students declare honestly and someone reads the declaration. The model does not check either. | governance, ai |
| V1 Fully integrated | Students who use AI well, and anyone who values the speed and practice it gives | Unassisted learning, because students over-rely on the tool; the environment, because more queries use more energy | Bastani's result (high-school maths, a general chatbot) carries over to Philippine university courses, and energy rises roughly with use. | ai, sustainability |
| V2 None | Non-native English writers, who are flagged most often; students whose work is never uploaded to a vendor | Academic integrity, which loses one check and must rely on others | Checks other than a detector can catch enough misuse. How much validity is lost is a design guess. | equity, privacy |
| V2 Flag for human review | Faculty, who get a prompt to look closer; honest students, if the human review is fair | Non-native English writers, who are flagged more often; students whose work goes to the detector's vendor; faculty, who review each flag | Reviewers treat a flag as a reason to look and not as proof, and each review takes real faculty time. | equity, privacy, governance |
| V2 Detector output as sole evidence | Overloaded faculty, who skip the review step | Students accused on a detector's word alone, above all non-native English writers; the university's accountability | Liang's TOEFL result holds for the university's own student essays. The faculty time saved is a design guess. | equity, governance, ethics |
| V3 Students bring their own (free or personal paid accounts) | The university, which spends nothing; students who can already pay for good tools | Students on phones and free tiers; students' data, which sits on personal-account terms the university never negotiated | Free tiers have lower usage limits and weaker model access than paid plans, and personal accounts, free or paid, protect data less than institution-managed ones. Vendor terms change often, and no vendor publishes Philippines-specific terms. | equity, privacy |
| V3 Institution-licensed chatbot | Every student, who gets the same tool; students' data, now under enterprise terms | The university's budget; the environment, because more use means more energy | The licence is affordable for the institution (cost is not modelled), and a provided tool raises energy use. | equity, privacy |
| V3 Institution-licensed, tutor mode (hints, not answers) | Students, who get hints and not answers; equal access; students' data, under enterprise terms | Faculty, who must set up and tune the tutor; the budget; the environment | The tutor results (a Harvard physics course, a Nigerian after-school programme) carry over to Philippine courses, and teachers can configure the tool. | equity, ai, ethics |
| V3 Self-hosted open model | Universities with IT capacity, which keep data in-house and avoid seat fees; students, who get equal access | The IT and faculty staff who run it; the environment, if the hardware is inefficient | Self-hosting keeps data safer and its energy use is acceptable (both are assumptions), and the campus has the staff to run it. | sustainability, privacy |
| V4 Unchanged | Faculty, who do no redesign work | Honest students, and anyone who relies on a grade as a sign of skill | Take-home work is where AI is mostly used, so the validity loss applies across courses. | ai |
| V4 Partly redesigned (in-class, oral, process checkpoints) | Students, who can show unaided skill; honest students, who are not judged by a detector | Faculty, who carry the redesign; students who find oral or timed tasks harder | Secure checkpoints are feasible at this scale (class size, rooms, time), and faculty can redesign in time. | ethics, ai |
| V4 Fully redesigned | Students' learning and the meaning of grades; fairness in findings, since there is less to detect | Faculty, who carry the largest redesign; students writing in a second language or unable to attend in person | Oral and in-person tasks are harder for second-language writers (the size of that effect is a guess), and class sizes allow in-person assessment. | ethics, ai, equity |
| V5 Vendor default terms | Vendors, whose terms apply unchanged; staff, who avoid contract work | Students' data; the university's accountability, because it answers for what its vendors do with that data | Default terms allow training or retention that a student would not expect. Vendor terms differ and change. | privacy, governance |
| V5 Privacy impact assessment + negotiated no-training terms | Students, whose data is better protected; the university, which can show it checked | Procurement and legal staff, who take on the assessment and negotiation; vendors, who lose training data | A vendor honours negotiated no-training terms, which are product statements and not audited facts. | privacy, governance |
| V5 PIA + negotiated terms + no student personal data in prompts | Students, whose personal data never enters a prompt; the university, which follows data minimisation | Faculty and staff, who must follow and enforce the rule; users who would find personal data convenient to include | People follow the no-personal-data rule in practice, and the compliance work stays modest. | privacy, governance |
| V6 None | Nobody gives up time for training | Students with weaker AI habits, who get no help | Baseline: with no training, things stay as they are today. | ai |
| V6 Optional | Students who opt in, who learn to use AI better | Students who do not opt in, usually those already behind, so the gap grows | Students who opt in are the ones already ahead, and the learning effect is small. Both rest on thin evidence. | equity, ai |
| V6 Mandatory (first-year focus) | First-year students, especially those with the least prior exposure | Faculty and staff who deliver the training; students' time | Brief training does little for exam scores, so the model keeps the learning gain small. The equity, fairness and workload effects are assumptions. | ai, ethics, equity |
| V7 None | Students and staff whose records stay out of AI systems | Administrative staff, who do routine work by hand | Staff would use AI to save time on routine tasks if they were allowed to. | governance |
| V7 Low-impact with human review (drafting, FAQs) | Administrative staff, who save time on drafting and FAQs | Students and staff whose data is handled informally, because staff handling often falls outside policy | Human review catches errors in drafts, and staff data handling is the main privacy risk. | governance, privacy |
| V7 High-impact automated decisions (grading, admissions, scholarships) | Overloaded offices, which decide faster | Applicants and students whose grades, admission or scholarships are decided by a system they cannot easily contest; accountability | The system is no more accurate or biased than staff. The model counts only what is lost in oversight and access, and the time saved is a design guess. | governance, privacy, equity, ethics |
| V8 Administration only | Administrators, who decide quickly | Faculty and students, who have no say in rules that apply to them | Less outside scrutiny means less accountability. | governance |
| V8 Administration with consultation | Faculty, students and researchers, who are heard before decisions | Administrators, who accept some delay | Consultation changes decisions and is not a formality. | governance |
| V8 Representative committee (faculty and student seats) | Students and faculty, who share the decision; the public, who can see the oversight | Faculty who serve on the committee, with extra work | Faculty and student seats improve oversight, and committee work takes faculty time. | governance, ethics |
| V9 Largest model for everything | Users who want the best possible answer on every task | The environment, through energy and water | Large models use far more energy per task than small ones, as in Luccioni's measurements across task types. | sustainability |
| V9 Right-sized (small by default, large on request) | The environment and the university's electricity budget | Users who get slightly weaker answers on some tasks | Weaker answers cost a little learning. That cost is an assumption. | sustainability |

### 7.2 Interactions

| # | Pair | When | Story shown when it fires | Rule-specific assumption | Course concepts |
|---|---|---|---|---|---|
| I1 | V2 AI detection × V1 Usage policy | Usage policy: Ban and AI detection: Detector output as sole evidence | Under a ban, a detector's word alone turns bias into accusations, and non-native English writers bear most of them. | A ban raises the share of flags that become misconduct cases. The size of that amplification is a design assumption. | equity, ai, ethics |
|  |  | Usage policy: Ban and AI detection: Flag for human review | Under a ban, more flags become misconduct cases, so the bias in who gets flagged reaches more students. |  |  |
| I2 | V1 Usage policy × V3 Tool provisioning | Usage policy: Fully integrated and Tool provisioning: Students bring their own (free or personal paid accounts) | Students who cannot pay for better tools are expected to keep pace with those who can. | Students must use AI and have no other way to get the tool, and the tutor's hint-only design works as it did in the studies. | equity, ai, ethics |
|  |  | Usage policy: Fully integrated and Tool provisioning: Institution-licensed, tutor mode (hints, not answers) | Open use now comes with guardrails, so students learn instead of outsourcing; faculty carry the setup. |  |  |
| I3 | V3 Tool provisioning × V5 Data governance | Tool provisioning: Students bring their own (free or personal paid accounts) and Data governance: Privacy impact assessment + negotiated no-training terms or PIA + negotiated terms + no student personal data in prompts | The university negotiates terms that nobody uses, and students' own accounts stay uncovered. | Students who bring their own tools stay on personal-account terms even when the university has negotiated better ones for its own. Signing up with a university email can instead link the account to the institution's workspace, where an administrator may be able to access the content. | privacy, governance |
| I4 | V1 Usage policy × V4 Assessment design | Usage policy: Allowed with disclosure or Fully integrated and Assessment design: Unchanged | Grades now measure the tool, which hurts honest students and anyone who relies on the degree. | The drop in scores without AI seen in Bastani's study appears in university courses. How far grades lose their meaning is a design guess. | ai, ethics, governance |
|  |  | Usage policy: Fully integrated and Assessment design: Fully redesigned | Redesigned assessment restores the signal when AI is everywhere, which students and employers can trust. |  |  |
| I5 | V7 Administrative use × V8 Policy governance | Administrative use: High-impact automated decisions (grading, admissions, scholarships) and Policy governance: Administration only | The office that runs the system also oversees it, so affected applicants have no independent check. | A committee with faculty and student seats checks automated decisions better than the administration alone. | governance, ethics, privacy |
|  |  | Administrative use: High-impact automated decisions (grading, admissions, scholarships) and Policy governance: Representative committee (faculty and student seats) | Faculty and students sit on the body that reviews automated decisions. |  |  |
| I6 | V1 Usage policy × V9 Default model size | Usage policy: Fully integrated and Default model size: Largest model for everything | Campus-wide use of the largest model multiplies energy and water use. | Energy scales with use times model size, and campus-wide use is large compared with today's. | sustainability, ai |
|  |  | Usage policy: Fully integrated and Default model size: Right-sized (small by default, large on request) | Right-sizing recovers part of the cost when everyone uses AI. |  |  |

### 7.3 Four tensions on the Simulator page

Each card links to a sample policy. The lens and analysis are a drafted starting point. The group should name the framework(s) it wants to argue (for example utilitarian, Rawlsian, care ethics, professional codes) and rewrite them. Ethical reasoning is 30% of the grade.

| Tension | Indicators involved | Opens policy | Lens | Analysis |
|---|---|---|---|---|
| Learning or faculty time | LE, AV, FW | Guided integration | Professional responsibility | Counting benefits alone favours the policy with the largest learning gain. A professional-responsibility view asks whether faculty can honestly deliver it. The cost lands on them, and the model does not price the support they would need. |
| Catching misuse or treating students fairly | AV, FA | Cautious ban | Fairness and due process | Catching misuse protects honest students and the meaning of grades. A detector-led process puts the risk of false accusation on non-native English writers. Due process says a finding needs evidence the student can contest, which CHED CMO 21 also requires. |
| Access, privacy and footprint | EQ, PR, SU | Open adoption | Justice in access and data rights | Providing tools closes the access gap and protects data, at a cost in energy and money. Leaving students to bring their own saves the university that cost and moves it onto those who can least afford it, and onto their data. |
| Efficiency or accountability | FW, AC | Open adoption | Accountability and the right to contest | Automating high-impact decisions saves staff time. The people affected lose someone they can question and a route to contest the outcome. Shared oversight restores part of that, at some cost in speed. |

## 8. Decisions for the group

1. **Nine variables or fewer?** The brief needs 5. Candidates to merge or cut: V9 into V3, or V6 (its evidence is weak). *On the site now: all nine.*
2. **Keep Faculty workload?** It gives the clearest cost to "good" policies, but most of its rules are Tier 3. *On the site now: kept.*
3. **Point values:** do the tiers and numbers in Sections 4-5 feel right? (Each change needs a reason on the site.)
4. **V2 "None"** scores well on fairness. Should it cost more on validity than −5?
5. **Institutional cost** (licences, servers) is not an indicator. Add one, or state it as a limitation? *On the site now: stated as a limitation ("Money").*
6. **Overview framing:** incoming students arrive from senior high under DepEd DO 003, s. 2026, with uneven habits; that habits carry over is an assumption (learning-outcomes review, Section 4.5).
7. **Drafted explanations (new):** the gains, loses, assumption, story, concept and indicator-value texts in Section 7 were drafted with AI help. Read them and rewrite what you disagree with.
8. **Framework for the four tensions (new):** which ethical framework(s) does the group want to argue on each card (Section 7.3)?
9. **Weight-setting wording (new):** the site says the tier caps the size and the group chose the size within the cap (Section 1). Confirm that is what happened.
10. **Which limitations go on the site (new):** Section 9 lists what the site says now and four items that are only in the review notes.

## 9. Assumptions and limitations

### Shown on the model page now (`data/site.json`)

**What the model leaves out**

- Money. No rule counts licence fees, hardware or staffing, so a costly option is not marked down for its price
- Time. The model is a single snapshot. It does not show how habits, tools or rules change over a semester or a degree
- Differences between courses. A programming class, a nursing practicum and a philosophy seminar share one set of rules
- Vendors' own choices. Prices, terms and detector accuracy change; the model treats them as fixed at the cited values
- Minimum ages. Vendors set their own age limits (Anthropic's consumer plans: 18 and over; several others: 13 and over, with parental permission under 18), so which tools a senior high student may use differs; the model treats all students alike
- Cybersecurity. Breaches and prompt-level leaks are not modelled apart from the privacy rules on data governance

**What it simplifies**

- Effects add up. The model assumes two rules never cancel or multiply except where one of the six listed interactions says so
- Each option has one fixed effect. Real effects vary with class size, discipline, student background and how well a policy is carried out
- Scores are capped at 0 and 100 and start at 50. A score says which way and how far a policy moves a value, not what the value is worth
- Indicators are weighted equally. The model never says that fairness matters more than energy; the user decides that when reading the bars

**Whose perspectives it may miss**

- Students with disabilities, who may rely on AI as assistive technology
- Speakers of Filipino and regional languages, since the detector evidence is about English
- Contract and part-time faculty, who often carry assessment redesign without extra pay
- Non-teaching staff beyond the administrative tasks named in the model
- Students with no device or connection at home, whose use is not captured by phone-and-free-tier access
- The data workers who label and moderate content for AI vendors

**Which values are hypothetical**

- Every point value is hypothetical. The tier caps and the sizes within them are the group's judgement, set so that stronger evidence can carry a larger effect
- Every effect marked Tier 3 is an assumption with no direct evidence. It is there so a trade-off is visible, not because it was measured
- Most evidence comes from studies in other countries and settings, and some from preprints or vendor statements. It is applied to Philippine universities by analogy
- Scores rank trade-offs. They do not predict what would happen at any real university

Every Tier 3 effect is marked with its tier dots and an Assumption line on its rule, so it is not repeated here.

### In the review notes but not yet on the site (suggest adding)

- Most studies are short-term, single-site and outside the Philippines. Philippine learning evidence is two small studies (Ravelo 2026; Maghamil & Sieras 2024).
- Vendor terms are dated statements (December 2026) and change often.
- Water use appears only in explanation text: Li et al.'s figures are US-specific.
- The EU AI Act is a comparison, not Philippine law.
