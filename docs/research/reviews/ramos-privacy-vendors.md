# Source review: "Student Data Privacy and Vendor Terms" (Ramos)

Reviewed note: `docs/research/intake/Student Data Privacy and Vendor Terms_Ramos.md`
Review date: 2026-12-04. Checked against primary sources where they could be reached.

**Status: fixes applied.** Sections 1-3 record what was wrong in the *raw* note (commit `cf0555c`); it was
corrected in place in the same commit as this review. Only the items in Section 5 remain open.

## How to read this

Same conventions as `baysac-genai-policy.md`: `OK` / `FIX` / `DROP`; `P` = primary, `S` = secondary.
~~Struck-through~~ rows marked **Done** are already applied to the note; the text is kept as the record of what was wrong.
NPC Advisory 2024-04, the IRR and UNESCO were already read for the Baysac and Nierras reviews and were re-checked
only for the claims Ramos adds.

**How sources were read:** most of the checking was done by Haiku subagents and spot-checked here.
- An et al. and Cacho: `curl` PDFs.
- McDonald et al.: the arXiv preprint (2402.01659); the Elsevier version showed a CAPTCHA.
- Jiang et al.: abstract only (Cloudflare challenge on the PDF).
- Dai et al.: Chrome got a bot check. The open-access full text loaded in Edge on the user's desktop
  (windows-mcp, with the user's go-ahead) and was copied out as text.
- NPC Advisory, DPA (lawphil.net), EU AI Act (EUR-Lex OJ HTML): `curl`.
- Vendor pages: WebFetch, with quotes checked against the raw HTML.

No source PDFs are committed.

## 1. Source-by-source verdicts

| Source | Type | Status | What to change |
|---|---|---|---|
| UNESCO 2023 (Miao & Holmes) | P | ~~OK, tighten~~ Done | ~~Claims correct; added pinpoints (data privacy p. 18; human agency Sec. 4.2 p. 24; validation Sec. 4.3 p. 25).~~ |
| RA 10173 (2012) + IRR | P | ~~FIX (minor)~~ Done | ~~Principles confirmed but unpinned. Added Act Sec. 11 (IRR 17-18), Sec. 12 (and 13 for sensitive data), Sec. 16 rights, Sec. 20 security, and the outsourcing rule the note was missing: Secs. 14 and 21 (controller stays responsible for data "transferred to a third party for processing"); IRR Secs. 43-44 (processor contract). IRR added to references.~~ |
| NPC Advisory 2024-04 | P | ~~**FIX**~~ Done | ~~Scope is "development or deployment of AI systems, including its training and testing" (Sec. 1); the note's "and use" stage is not in the text. Accountability Sec. 2(B); PIA and privacy-by-design/default Sec. 2(B)(2); security in the Sec. 2 preamble (no standalone section). Added Sec. 2(B) outsourcing ("PICs shall remain accountable for the actions of their PIPs") and Sec. 2(F) lawful basis before processing. No explicit rule on training AI with personal data (Sec. 2(E) data minimization is the closest).~~ |
| EU AI Act 2024/1689 | P | ~~OK, tighten~~ Done | ~~Annex III point 3(a)-(d) confirmed; "monitor students during tests" tightened to "monitoring and detecting prohibited behaviour". Added Art. 6(3) (narrow procedural task exemption) to support the note's own "not every tool is high-risk" point, and Art. 4 AI literacy (deployers).~~ |
| An, Yu & James 2025, *IJETHE* 22:10 | P | ~~**FIX**~~ Done | ~~Sample is the **top 50 U.S. universities** (THE 2024), not "leading universities". **Four** topics, not three (the fourth: visual and multimodal media). "Frequently addressed ... ethical AI use" overstated: syllabus guidance 56%, privacy and security 50%, data privacy plus ethical use only **24%**. Added the Table 6 "avoid sharing sensitive or confidential information" quote.~~ |
| "Chan and Hu (2024)" | P | ~~**FIX**~~ Done | ~~**Wrong authors and journal.** The DOI is **Dai, Lai, Lim & Liu (2024), *Journal of Asian Public Policy* 18(2), 260-281**. 30 universities from the QS top 60 in Asia (none Philippine) confirmed. The privacy claim is real (Sec. 4.5.2.1: "some policies explicitly forbade instructors from entering any personal or private student information"). Added the gap that no policy targeted non-academic staff (Sec. 5.1.2.1), which backs the note's administrative-use argument. "Assessment practices" is softer in the source ("assessment policies").~~ |
| Ref. 3 (no authors) | P | ~~FIX~~ Done | ~~Is **McDonald, Johri, Ali & Collier (2025)**, *CHB: Artificial Humans* 3, 100121. 116 U.S. R1 universities; 60% raised privacy, almost all advised caution with personal or sensitive data (Sec. 4.4). Now cited in the text.~~ |
| Cacho 2024, *Online Learning* 28(3) | P | ~~FIX (minor)~~ Done | ~~Metadata confirmed; the page range 55-81 is not printed in the PDF or Crossref and was removed. A **Philippine** source (PNU–South Luzon; 118 students, 14 academics); privacy appears only as a principle. Not cited in the text yet.~~ |
| Ref. 5 (no authors) | P | ~~FIX~~ Done | ~~Is **Jiang, Xie & Cao (2025)**, *Higher Education Quarterly* 79(4), e70054. A survey of 124 students and 7 faculty at two U.S. R1 universities about how they perceive policies, **not** a policy analysis. Labelled in the reference list; not cited in the text.~~ |
| OpenAI business-data page | P (vendor) | ~~OK, tighten~~ Done | ~~"By default, we do not use data from ChatGPT Enterprise, ChatGPT Business, ChatGPT Edu, ChatGPT for Healthcare, ChatGPT for Teachers, or our API platform ... for training". The opt-in is for the API dashboard only. Retention is configurable; no fixed figure on the page.~~ |
| OpenAI consumer help article | P (vendor) | ~~**FIX**~~ Done | ~~"Users have privacy controls" hid the key fact: consumer content is used "unless you have opted out" (Settings > Data controls). Temporary Chats are not used for training. The default is implied by the wording, not stated outright.~~ |
| Google for Education AI page | P (vendor) | ~~OK, tighten~~ Done | ~~Quote confirmed. Added the Workspace Privacy Hub (updated 6 Oct 2026): no human review or training on Gemini app chats without permission; some Gemini features restricted for users designated under 18.~~ |
| Microsoft Copilot privacy page | P (vendor) | ~~**FIX**~~ Done | ~~URL redirects to `/copilot/plan/privacy-and-protections` (Copilot Chat, updated 19 Nov 2026). "Prompts and responses aren't used to train the underlying foundation models" confirmed; "accessed organizational data" is not in that sentence. Added: DPA with Microsoft as processor; prompts are logged for audit/eDiscovery; Bing web queries fall outside the protection.~~ |

## 2. Claims without a source (now labelled ***(Assumption)***)

- The whole self-hosted vs. cloud section: cloud scalability and lower staffing needs, self-hosting giving more
  control, and the infrastructure, security and energy burdens of self-hosting. No reference in the note covers
  it. Energy figures may come from the Susada note.
- Not labelled, but the author's own argument rather than a sourced claim: "enterprise subscriptions should not
  automatically be considered completely secure" and "neither deployment approach is universally superior".
  These are reasonable framing, and the vendor caveats added in Section 1 now support the first.

## 3. Corrections applied to the note

All of Section 1's FIX items, plus:
- A header block like the other corrected notes.
- References: Dai et al. replaces "Chan and Hu"; authors added for McDonald and Jiang; IRR and Google Workspace
  Privacy Hub added; NPC Advisory dated; Microsoft URL updated; Cacho's pages removed.
- Synthesis paragraph re-pointed from "Chan and Hu" to Dai et al. and McDonald et al.

## 4. Model implications

1. **Account type** (consumer / institutional enterprise / self-hosted) is the main decision variable here.
   Consumer → Privacy ↓ is Tier 1 regulatory (DPA Secs. 14, 21; Advisory Sec. 2(B): the university stays
   accountable for what its processors do) plus Tier 2 vendor terms (consumer training is opt-out, business is
   opt-in). Present vendor terms as dated statements (December 2026); they change often.
2. **Enterprise ≠ zero risk.** Model enterprise as Privacy ↑ but not maximal: Microsoft logs prompts and leaves
   Bing queries outside its commitments; retention is configurable at OpenAI. Tier 2.
3. **Restricting personal data input** (a rule that staff must not enter student personal data) is the most
   common real policy: Dai Sec. 4.5.2.1, McDonald Sec. 4.4, An Table 6. Tier 2 (precedent), with the DPA
   proportionality and minimization principles (Sec. 11; Advisory Sec. 2(E)) as Tier 1 backing.
4. **Policy scope includes administrative staff**: Dai found none of the 30 Asian policies covered non-academic
   staff. A "scope" option (students only / + faculty / + admin) → Governance is Tier 2.
5. **Self-hosting** → Privacy ↑, Sustainability ↓ (cost, staff, energy) is Tier 3 (assumption) until a source is
   found; weight it below the account-type effect.
6. **EU AI Act** is a comparison, not Philippine law: use it for explanation text ("detectors and AI grading would
   be high-risk in the EU, Annex III point 3"), not as a scored rule. If scored at all, Tier 2.
7. **PIA before rollout** (Advisory Sec. 2(B)(2)) is a natural Governance ↑ option; Tier 1 regulatory.

## 5. Open items

- ~~Whether the EU's "digital omnibus" has postponed the Annex III high-risk obligations.~~ **Resolved:**
  Regulation (EU) 2026/1744 (8 July 2026, OJ 24 July 2026) moves Annex III to **2 December 2027** and Annex I
  to 2 August 2028 (Art. 113(c) as amended). It also softened **Art. 4**: deployers must "take measures to
  support" AI literacy, with no guaranteed level. Both read on EUR-Lex; the note was updated.
- ~~A primary source for the self-hosting trade-offs.~~ **Resolved in the Susada pass:** Ahmed et al. 2026 (arXiv
  preprint, Dutch institutions, Table 2) and Rodenbeck et al. 2025 (PEARC '25, Purdue) now back the burdens
  paragraph; the cloud-scalability and self-host-control paragraphs stay labelled as assumptions. Tier 2 at best
  (one preprint, one short practice paper).
- ~~Whether a Philippine university has an enterprise AI deal.~~ **Resolved:** the Mapúa Education Group's
  ChatGPT Edu rollout (own announcement, 11 Feb 2026, phased; read here). Its privacy wording is generic, with no
  DPA or training terms, so the case shows adoption, not contract quality. FEU Tech (ChatGPT Edu, Inquirer,
  June 2026) and UST (Gemini for Education, InsiderPH, Sept 2026) rest on news only. No CHED-wide licence; the
  DepEd deals with Google and Microsoft are K-12. Added to the note. Model use: Tier 2 local precedent for the
  "institutional enterprise account" option.
- ~~McDonald et al.: published version not compared with the preprint.~~ **Resolved:** the user supplied the
  published PDF (CHB: Artificial Humans 3, 100121). Same figures (116 R1; 60% privacy; Sec. 4.4, p. 7); added
  "only 18%" mention the legal implications of entering student data.
