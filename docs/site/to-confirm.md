# To confirm before submission

Tracking list for the group. Deadline: **December 20, 2026, 11:59:59 PM (GMT+8)**. Tick a box when done, and
delete the "Draft" wording on the site where it applies. Opened 2026-12-04.

## 1. Members and contributions (`data/site.json`, shown on Home and Page 4)

Names are confirmed (Last Name, First Name MI.). The contributions below were drafted from the repository's history
and file names, so each member should check or rewrite their own row.

- [ ] **Baysac, Bianca Caitlin A.**: research note on GenAI policy in universities (policies, laws, documented cases); source corrections of 4 Dec 2026
- [ ] **Nierras, Kyle Anthony F.**: review of related literature on AI detection, academic integrity and fairness
- [ ] **Pastoril, Graeme Xyber N.**: learning-outcomes and senior high policy research; model design draft, data-driven model file, simulator and website; source verification against primary texts
- [ ] **Ramos, Ma Rowena L.**: review of related literature on student data privacy and vendor terms
- [ ] **Susada, Romel A.**: review of related literature on the sustainability of generative AI use
- [ ] Anything missing: who did the video script, recording, editing, usability testing, the "tensions" analysis? Add rows or lines in `data/site.json`

## 2. Declaration of AI use (`data/site.json` → `aiUse`, Page 4)

Drafted from what the repository shows (Claude through Claude Code). It must be true for the whole group.

- [ ] Each member says whether they used any AI tool for their own research notes (which tool, for what, how they checked it), and it is added to the declaration
- [ ] The listed tasks are accurate: checking sources against originals, drafting the model file, site code and page text, writing the checks and tests, drafting the plan and design notes
- [ ] The verification statements are accurate, in particular: every source opened and compared with its claim; dead links checked in the Internet Archive and omitted if no copy; the group owns rule values and reasons
- [ ] Remove the "Draft declaration" status line and the "To confirm" line once settled

## 3. Ethical text drafted by AI, for the group to review and own (`data/model.json`, `js/simulator.js`)

The brief says the group must justify the model and that AI-generated ethical judgments cannot replace the rule-based
model. These texts explain rules already in the model, but the group should read them and rewrite what it disagrees
with. Ethical reasoning is 30% of the grade.

- [ ] **Who gains / who loses** (`gains`, `loses`) on all 27 options: check each names the right stakeholders and does not claim more than the evidence
- [ ] **Rule-specific assumptions** (`assumption`) on all 27 options and 6 interactions: check each states the assumption you actually hold
- [ ] **Interaction stories** (`story`, 11 cases) and **course concepts** tags on the interactions
- [ ] **"Value" named by each indicator** (`value`, used in the trade-off line on the Simulator page)
- [ ] **Four tension cards** on the Simulator page (`TRADEOFFS` in `js/simulator.js`): the ethical lens and analysis under each were drafted as a starting point; name the framework you want to argue (e.g. utilitarian, Rawlsian, care ethics, professional codes) and rewrite
- [ ] **How weights were set** (sidebar on Page 3): says the tier caps the size and the group chose the size within the cap. Confirm that matches what happened, or reword
- [ ] **Model-wide assumptions and limitations** (`data/site.json` → `limitations`): left-out items, simplifications, missing perspectives, hypothetical values. Add or cut so it reflects the group's view

- [ ] Read `docs/model/model-design-draft.pdf` Sections 7-9, which list every drafted text above in one place, plus four limitations from the review notes that are not yet on the site (suggest adding)

## 4. Video (Home page)

- [ ] Script follows the brief's order: scenario and why it matters; model walkthrough (variables, indicators, key rules, one interaction); demo (how to use, then contrasting decisions); ethical insights and limitations
- [ ] 10 to 12 minutes; every member speaks and appears on camera as a talking head
- [ ] Uploaded to YouTube as public or unlisted
- [ ] `youtubeId` set in `data/site.json` (the part after `v=`); Home shows the player, not "Video coming soon"

## 5. Publishing

- [ ] Repository is public
- [ ] GitHub Pages is on and serves `main`; the live site opens the four pages with no setup (the brief says it will not be fixed during grading)
- [ ] Open the live link in a fresh browser (and on a phone) and click through all four pages and the video
- [ ] Pushed: nothing has been pushed from this working copy yet (commits are local on `main`)
- [ ] README "Live site" URL matches the real Pages address
- [x] Header label "Draft model, 4 Dec 2026" removed (`js/common.js`) and `meta.status` in `data/model.json` set to "final" after the co-members' review
- [ ] Link submitted to the course site

## 6. Content still open from the research reviews

- [ ] Any open items listed in `docs/research/reviews/HANDOFF.md` and at the end of each review in `docs/research/reviews/`
- [ ] Source labels: confirm every reference on Page 4 is still reachable (`verified` dates in `data/references.json`)
- [ ] Vendor terms (`docs/research/vendor-terms-review.md`): the group decides whether to rename the "Students bring their own (free tiers)" option to cover paid personal accounts, since the evidence shows the data penalty applies to them too. Also re-open the vendor pages just before submission, because vendors change their terms often (the Meta, Google and Microsoft pages changed within days of reading)
