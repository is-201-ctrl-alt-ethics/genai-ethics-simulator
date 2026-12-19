# Source review: GenAI and learning outcomes (gap search by Pastoril)

No intake note: this review fills the gap found on 2026-12-04, when no member's note supported the
**Learning and skill development** indicator or draft interaction #4 (AI literacy × assessment design).
Review date: 2026-12-04. Checked against primary sources where they could be reached.

## How to read this

Same conventions as `baysac-genai-policy.md`: `OK` = verified and usable; `P` = primary (the study itself).
Tiers follow Baysac's rubric: **1** = empirical/regulatory, **2** = documented guidance, weaker or preprint
evidence, **3** = assumption.

**How sources were read:** two Sonnet subagents searched and read the full texts; the key quotes and figures
below were re-checked here with `curl` + `pdftotext` (Bastani via Europe PMC XML; Kestin on nature.com;
Lehmann, Fan, Kosmyna, Puppart, Xiao on arXiv; De Simone on the World Bank repository; Ravelo on the
journal site; the Wang & Fan retraction via Crossref). Darvishi and Gerlich were read by a subagent only.
No source PDFs are committed.

## 1. Source-by-source verdicts

### Does using GenAI help or harm learning?

| ID | Source | Type | Verdict | Notes |
|---|---|---|---|---|
| L1 | Bastani et al. (2025). Generative AI without guardrails can harm learning: Evidence from high school mathematics. *PNAS* 122(26), e2422633122. doi:10.1073/pnas.2422633122 (open: PMC12232635) | P | OK, **Tier 1** | RCT, Turkey, ~1,000 students in ~50 grade 9-11 classes; classrooms assigned to arms. With GPT-4 during practice, grades rose 48% (GPT Base) and 127% (GPT Tutor); on the later unassisted exam GPT Base students did 17% worse than control: "unfettered access to GPT-4 can harm educational outcomes." GPT Tutor (teacher-designed hints, no answers) "largely mitigated" the harm (no significant difference from control). Students "do not perceive any reduction in their learning". Limits (authors): one school, maths only, short-term outcomes, GPT-4 now dated. A correction (PNAS 122(34), e2518204122) fixes only an author affiliation. |
| L2 | Lehmann, Cornelius & Sting (2025). AI meets the classroom: When do large language models harm learning? arXiv:2409.09047v2 | P (preprint) | OK, **Tier 2** | Field study (113 graduate students, Netherlands; ChatGPT outages as an instrument) plus two pre-registered lab experiments (n = 107, 69; Germany), learning Python. Lab: "no effect of LLMs on overall learning outcomes"; the effect depends on use: substituting (asking for solutions) lowers understanding, complementing (asking for explanations) raises it. Field: submitting ChatGPT-identical code leaves that grade unchanged but "their grade on all subsequent questions decreases by 0.06" (IV model). LLMs "widen the gap between students with low and high prior knowledge". |
| L3 | Fan et al. (2025). Beware of metacognitive laziness. *BJET* 56(2), 489-530. doi:10.1111/bjet.13544 (read: arXiv:2412.09315) | P | OK, **Tier 2** | Randomised lab study, 117 university students (China, Australia), four arms (ChatGPT, human expert, checklist, none). ChatGPT gave the best essay revision, but "knowledge gain and transfer were not significantly different"; authors warn of metacognitive "laziness" (inferred from process data, not a validated measure). Preprint text read in full. Published abstract checked on Wiley via Chrome (2026-12-04; first published 10 Dec 2024): both quotes above match it word for word. The body is paywalled, so quote only the abstract (p. 489), and cite the statistics as given in the arXiv version. |
| L4 | Kosmyna et al. (2025). Your brain on ChatGPT. arXiv:2506.08872 | P (preprint) | OK as context, **Tier 2-3** | 54 adults from five Boston-area universities, essay task, EEG. "LLM assistance elicited the weakest overall coupling"; 83.3% (15/18) of the LLM group could not quote their own essay vs 11.1% in the other groups. Not peer reviewed; small; EEG is a proxy, with no learning test. Use in explanation text only. |
| L5 | Darvishi et al. (2024). Impact of AI assistance on student agency. *Computers & Education* 210, 104967. doi:10.1016/j.compedu.2023.104967 | P | OK with caveat, **Tier 2** | RCT, 1,625 Australian undergraduates: "students tended to rely on rather than learn from AI assistance". **Not generative AI** (rule-based feedback prompts), so it supports the dependence argument only by analogy. Subagent-read only. |
| L6 | Gerlich (2025). AI tools in society: Impacts on cognitive offloading and the future of critical thinking. *Societies* 15(1), 6. doi:10.3390/soc15010006 | P | OK with caveat, **Tier 2** | Survey, 666 UK respondents (convenience sample, mostly not students): AI use correlates with lower critical thinking (r = -0.68), partly via cognitive offloading. Correlational and self-reported; no causal claim. Subagent-read only. |
| L7 | Ravelo, Ancho, Mecha & Albakri (2026). Leveraging artificial intelligence as a Vygotskian tool... *The Palawan Scientist* 18(1), 192-206. doi:10.69721/TPS.J.2026.18.1.20 | P | OK with caveat, **Tier 2-3** | **Philippine**: 175 first-year Criminology students, five writing tasks with ChatGPT feedback; "statistically significant improvements in both English language proficiency and critical thinking skills over time". No control group, scaffold present at measurement, so gains are confounded with practice. Useful as local context only. |
| L8 | Maghamil & Sieras (2024). Impact of ChatGPT on the academic writing quality of senior high school students. *Journal of English Language Teaching and Applied Linguistics* 6(2), 115-128. doi:10.32996/jeltal.2024.6.2.14 | P | OK with caveat, **Tier 2-3** | **Philippine** (MSU-LNAC Senior High School, Lanao del Norte; found via Deng). 54 Grade 12 TVL students randomly assigned; the treatment was one hour (20 min orientation, 40 min drills generating model compositions), then a 60-min position-paper posttest the same day (p. 119). Posttest mean 8.94 vs 7.49 (t = -2.43; p. 124). Weak: one session, immediate posttest, small sample, Kappa reported as exactly 1.00 across three raters, and p. 126 says students "were exposed to sample compositions drawn from ChatGPT during the posttest", so tool-shaped output may be what was scored. Shows short-term imitation gains, not durable skill. |

### Does it depend on how GenAI is deployed? (moderators)

| ID | Source | Type | Verdict | Notes |
|---|---|---|---|---|
| M1 | Bastani et al. (2025), as L1 | P | OK, **Tier 1** | The cleanest moderator test: same model, two deployments, opposite exam outcomes. The guardrail bundles hints, the answer in the prompt and teacher effort, so it is a *package*, not one isolated feature. |
| M2 | Kestin et al. (2025). AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting. *Scientific Reports* 15, 17458. doi:10.1038/s41598-025-97652-6 | P | OK, **Tier 1** | Crossover RCT, Harvard intro physics (194 analysed). A tutor whose prompt builds in pedagogical best practice beat in-class active learning: effect size 0.63 (linear), "0.73 to 1.3 standard deviations" (quantile). Authors: "pedagogical best practices must be explicitly and carefully built into each such application." No unguided-AI arm; one course; authors are the instructors. |
| M3 | De Simone et al. (2025). *From chalkboards to chatbots: Evaluating the impact of generative AI on learning outcomes in Nigeria* (PRWP 11125). World Bank. doi:10.1596/1813-9450-11125 | P (working paper) | OK, **Tier 2** | RCT, nine public schools, Benin City; six weeks of teacher-guided after-school sessions with Copilot (GPT-4) prompted as a tutor. +0.31 SD overall, +0.23 SD English. Authors: LLMs "can improve learning when used specifically as tutors adapted to specific use cases and contexts via prompting". Largest effects for female and higher-baseline students. Not peer reviewed; heavy attrition (Lee bounds reported). A low-resource setting, closer to Philippine public HEIs than the US/EU studies. |
| M4 | Xiao et al. (2026). Bridging GenAI policy and practice: Brief instruction improves learning-oriented prompting in an introductory programming course. arXiv:2602.16033v2 | P (preprint) | OK, **Tier 2** | RCT, Univ. of Toronto Mississauga, 1,024 randomised, 431 analysed; four levels of AI-use instruction. Instruction raised learning-oriented prompting by 8 to 51 percentage points, lasting six weeks, but "final examination performance did not differ between conditions". No fully untrained arm. |
| M5 | Puppart & Aru (2025). A brief AI literacy intervention does not significantly reduce over-reliance and increases under-reliance on ChatGPT. arXiv:2503.10556v2 | P (preprint) | OK, **Tier 2** | Randomised, Estonian 12th graders, n = 36. "The intervention did not significantly reduce over-reliance" (48.68% vs 55.88%, p = .471); under-reliance rose (36.84% vs 19.12%, p = .025, d = 0.78). Tiny sample; outcome is reliance, not learning. |
| M6 | Deng, Jiang, Yu, Lu & Liu (2025). Does ChatGPT enhance student learning? A systematic review and meta-analysis of experimental studies. *Computers & Education* 227, 105224. doi:10.1016/j.compedu.2024.105224 | P | OK, **Tier 1 (with its own caveat)** | Full text read here (user-supplied PDF, 2026-12-04). 69 experimental studies, 62 meta-analysed. Academic performance g+ = 0.712 [0.497, 0.926], 51 effect sizes, I² = 91.8% (p. 12); higher-order thinking g+ = 0.703; mental effort g+ = -0.675; self-efficacy n.s. Moderators (Table 8, p. 13-14): no effect under 1 week (g+ = -0.048) or in lab settings (g+ = -0.213); subject and duration matter; application mode does not. **Key caveat (p. 18):** of the meta-analysed studies, "nine permit participants to use ChatGPT during post-intervention assessments" and 33 do not say, so gains "could be attributed to the inherent quality of ChatGPT-generated content rather than the intervention itself". Authors recommend "In-class, proctored assessments", project-based tasks and oral components. Power analysis in only 5 of 62 studies (p. 15); English-language publications only (p. 22). Includes one Philippine senior-high study (Maghamil & Sieras, 2024, *JELTAL* 6(2)), not read here. |
| X1 | Wang & Fan (2025). *Humanities and Social Sciences Communications* 12, 621. doi:10.1057/s41599-025-04787-y | P | **DROP (retracted)** | Retracted 22 April 2026 (Crossref retraction note doi:10.1057/s41599-026-07310-z). Widely cited (g = 0.867); do not cite, even if a member brings it in. |

### Senior high school policy (context for the Overview)

| ID | Source | Type | Verdict | Notes |
|---|---|---|---|---|
| D1 | Department of Education. (2026, February 20). *Foundational guidelines on artificial intelligence in basic education* (DepEd Order No. 003, s. 2026). https://www.deped.gov.ph/wp-content/uploads/DO_s2026_003r-1.pdf | P | OK, **Tier 1 (regulatory, basic education only)** | Official PDF from deped.gov.ph, 49 pp.; pp. 1-26 are scans, read here with OCR (Tesseract), so check wording against the PDF before quoting. Signed by Sec. Sonny Angara. Printed page = PDF page - 2. Relevant points: guidelines aim to keep learners from "becoming dependent on AI" (p. 6); direct learner use only from Grades 4 to 12, supervised with parental notice for ages 13 and below (p. 7); "AI detectors shall not be used as sole evidence of academic dishonesty", with in-person performance tasks to verify authenticity (Sec. VI.1.2(v), p. 8); learners declare AI use, and non-disclosure "may constitute academic dishonesty" (pp. 10-11); AI literacy and critical thinking embedded across learning areas (Sec. VI.2, p. 12); PIA and a DepEd AI Registry before any deployment. |

Leads not opened (do not cite): Nie et al., "The GPT Surprise" (arXiv:2407.09975); an OpenAI-hosted summary of a
Bocconi study; a Cebu quasi-experiment and a Grade 12 TVL study seen only in search snippets.

## 2. What the evidence says

1. **Unguided access can raise performance while lowering learning.** Bastani (Tier 1) is the anchor: better
   grades with the tool, worse grades without it, and students do not notice. Lehmann (field study) and Fan
   (no gain in knowledge or transfer despite better essays) point the same way. This is the core of the
   "Learning and skill development" indicator.
2. **Deployment design matters more than access itself.** Tutor-style, hint-giving deployments removed the harm
   (Bastani) or produced large gains (Kestin, De Simone). Lehmann shows the same split at the level of how each
   student uses the tool (substituting vs complementing).
3. **Brief AI literacy training changes behaviour, not (yet) learning.** Xiao: better prompting, same exam
   scores. Puppart: no drop in over-reliance, more under-reliance. Training alone is a weak lever.
4. **No controlled study tests assessment design as a moderator,** but the strongest pooled evidence points to it.
   Deng's large average gain (g+ = 0.712) is hard to read as learning because most of its studies either let
   students use ChatGPT in the post-test (9) or do not say (33). Deng and Bastani together show the same thing:
   measured with the tool, students look better; measured without it, they may not be. Deng's own advice is
   proctored, project-based and oral assessment. With TEQSA 2025, this makes the redesign rule Tier 1 for the
   mechanism and Tier 2 for the remedy.
5. **Equity angle:** LLMs widened the gap between low and high prior-knowledge students (Lehmann), and the
   Nigeria gains were largest for higher-baseline students (De Simone). GenAI may not close gaps by default.
6. **Philippine evidence is thin:** one uncontrolled university study (Ravelo) and one small, one-session senior
   high school trial (Maghamil & Sieras). Both report gains measured with or right after the tool. Say so on the site.
7. **Senior high school is part of the story.** SHS is the stage just before university, and many Philippine HEIs
   run their own SHS (MSU-LNAC does). The strongest harm evidence (Bastani) comes from grades 9-11, the same ages.
   Habits formed there arrive at university: first-year students differ in how they use GenAI before any
   university policy applies, and Lehmann shows that prior knowledge shapes who gains and who loses.

## 3. Corrections to the plan

- Draft interaction #4 ("redesigned assessment raises *learning* more when students and faculty are trained")
  is **not supported** as written: no study tests that pair, and training alone did not move learning (M4, M5).
- No member note cited any of these studies, so there is nothing to correct in `docs/research/intake/`.

## 4. What this changes for the model

1. **Learning and skill development indicator: keep it.** It now has Tier 1 support (Bastani, Kestin) and
   several Tier 2 studies. Explain the "performance vs learning" distinction on the site: it is the clearest
   no-right-answer trade-off in the model.
2. **Usage policy → Learning:** "Fully integrated" with general-purpose tools → Learning ↓ (Tier 1, Bastani GPT
   Base). "Ban" gives no direct learning gain in any study found; treat its effect as neutral (Tier 3).
3. **Tool provisioning gains a design dimension:** an institution-provided tool configured as a tutor (hints,
   not answers) → Learning ↑ vs bring-your-own general chatbots (Tier 1: Bastani, Kestin; Tier 2: De Simone).
   This fits the existing Tool provisioning variable (institution-licensed tools can be configured; BYO cannot)
   without a new variable.
4. **Replace interaction #4.** Best-supported candidates, each on an unused pair:
   - **Usage policy × Assessment design** → Assessment validity and Learning: full integration with
     unchanged (take-home, product-only) assessment inflates grades while learning drops; redesign with
     unassisted checkpoints exposes and limits this. Tier 1 mechanism (Bastani; Deng p. 18 on tool-assisted
     post-tests) + Tier 2 remedy (TEQSA 2025; Deng's proctored, project-based, oral recommendation).
   - If the team keeps AI literacy in the model, give **AI literacy → Learning** only a small main effect
     (Tier 2: Xiao, Puppart show behaviour change but no exam gain), with no interaction.
5. **Incoming-student framing (team decision, 2026-12-04):** treat SHS habits as part of the context. A
   university cannot set SHS policy (DepEd does), so this is not a variable. It does justify targeting AI
   literacy and redesigned assessment at **first-year** courses, and it belongs in the Overview's stakeholder text
   (incoming students arrive with uneven, unguided GenAI habits). Bastani and Maghamil & Sieras support it; the
   "habits carry over" link itself is an assumption (Tier 3), since no study found follows students from SHS into
   university. DepEd Order 003, s. 2026 (D1) shows the basic-education side now has its own rules (disclosure,
   no detector-only findings, AI literacy), which mirror CHED CMO 21 Sec. 9(2); cite it for continuity between
   SHS and university policy, not as a university lever.
6. **Equity explanation text:** cite Lehmann and De Simone for "AI can widen prior-knowledge gaps"; scoring it
   would be Tier 2 at most.
7. **Limitations to state on the site:** most studies are short-term, single-site and outside the Philippines;
   several are preprints; Philippine evidence is one uncontrolled study.

## 5. Open items

- ~~Deng et al. 2025 meta-analysis: full text not read.~~ **Done** (2026-12-04, user-supplied PDF; kept local,
  `*.pdf` is git-ignored). See M6. Cite g+ = 0.712 only with the p. 18 caveat.
- ~~Fan et al.: page numbers are from the arXiv preprint.~~ **Done** (2026-12-04): the Wiley abstract matches the
  preprint's wording; the body is paywalled. Quote only the abstract (p. 489); take statistics from the arXiv version and say so.
- ~~DepEd guidance on GenAI in K-12 not searched.~~ **Done** (2026-12-04): DepEd Order No. 003, s. 2026 (D1). Senior high
  students now arrive under a national rule that already requires disclosure, bars detector-only findings, and
  embeds AI literacy. That is policy, not evidence of practice: it took effect in 2026, so most current first-years
  finished SHS before it, and no study yet shows how it is implemented.
- ~~Bastani: the PNAS correction was not read.~~ **Done** (2026-12-04, PMC12403119): it fixes only Osbert Bastani's
  affiliation (a production error). No figures change.
