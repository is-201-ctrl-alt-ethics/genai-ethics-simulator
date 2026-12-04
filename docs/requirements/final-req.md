<!-- Re-extracted 2026-12-04 from https://reinald-dp.github.io/is201/final-proj (the earlier copy, from final-project.html of 2026-11-24, was stale: one-page site, Dec 19 deadline). Interactive widgets are described as text; their values are the same as in the page script. -->

# Final Group Project: Technology and Society Ethics Simulator

*IS 201: Computer Ethics · Final Requirement*

Build an interactive website where users change technological decisions and a rule-based model calculates the effects on equity, governance, and sustainability. It is not a branching story or a quiz: outcomes come from combinations of decisions.

*Faculty-in-Charge: **Dr. Reinald Adrian Pugoy** — First Semester, AY 2026–2027*

> [!IMPORTANT]
> **Due:** December 20, 2026, 11:59:59 PM (GMT+8)
> Group size: 4–5 students · Output: one interactive website · Video: 10–12 min, on YouTube

## Step 1: Pick one scenario

> **Max 3 groups per scenario.** A sign-up sheet will be on the course site by **Monday, November 23**. Slots are first come, first served.

1. **Campus Surveillance**: Facial recognition for university attendance and security
2. **Employee Recruitment**: AI screening and shortlisting of job applicants
3. **Social Assistance Distribution**: Digital eligibility checks and benefit distribution
4. **Generative AI in Universities**: Institutional policy on GenAI in teaching, assessment, and admin
5. **Smart City Surveillance**: AI cameras across public spaces for public safety
6. **Healthcare Prioritization**: AI-assisted patient prioritization in a public hospital
7. **Digital Learning for Public Schools**: A unified platform, including isolated communities
8. **Device Lifecycle Management**: Software support, repair, and replacement cycles for devices
9. **Credit Scoring**: AI loan evaluation, including people with thin credit histories
10. **Content Moderation**: AI detection of misinformation, hate speech, and harmful content

## Step 2: What to build

Your group decides the variables and indicators on its own. The emphasis is on ethical reasoning, not programming sophistication.

| Requirement | Minimum | What it means |
|---|---|---|
| Decision variables | 5+ | Choices users can change, each with at least two meaningful options. |
| Consequence indicators | 5+ | Scores, ratings, or other measures, each with a clear interpretation. Each must measure a distinct consequence. |
| Variable interactions | 4+ | Where one variable's effect depends on another's value. Each must involve a different pair of variables and come with a stated justification. |

A well-justified interaction counts for more than an extra one.

### Indicators must cover

- **Equity and Social Justice**
- **Technology Governance and Responsible Innovation**
- **Computing and Sustainability**
- + other dimensions of your choice

These three areas must shape the model itself. Also apply at least two of: ethical frameworks and professional responsibility; privacy, data, and digital rights; cybersecurity; AI; software development. Just mentioning them doesn't count.

### The model must

- Update indicators automatically when decisions change
- Let several variables affect the same indicator
- Show real trade-offs, not decisions that are simply right or wrong
- Make its rules and calculations understandable to users

### The website has four pages

1. **Home**: introduces the case
2. **Simulator**: where users make decisions and see results
3. **How the Model Works**: makes the model transparent
4. **References, AI Use, and Contributions**: sources and transparency

The checklist below says what goes on each page.

## A sample simulator: the Moon Cheese Allocator

> [!NOTE]
> **Made-up example.** Everything here is invented, including the numbers. It shows only the mechanics: your decisions trigger rules, and the rules move the indicators. Use it to see how a simulator works, not as a template. Your own variables, rules, and weights must come from evidence.

The Lunar Council wants an AI to divide the weekly cheese supply among its crater villages. Stakeholders: villagers, the Council, the Cheese Workers' Guild, and the very fragile moon environment.

### Decisions (5 variables)

| Variable | Options |
|---|---|
| Allocation basis | Equal shares · By need · Crater seniority |
| Data collected | Minimal · Full nibble tracking |
| Human review | None · Spot checks · Every appeal |
| Explanations | Black box · Published |
| Server power | Diesel · Solar |

### Consequences (5 indicators, 0–100)

Each indicator starts at 50 and is shown as a bar from 0 to 100.

| Indicator | Dimension |
|---|---|
| Fairness | Equity |
| Accountability | Governance |
| Sustainability | Sustainability |
| Privacy | Other dimension |
| Worker wellbeing | Other dimension |

### Show the rules behind the numbers

| Decision | Fairness | Accountability | Sustainability | Privacy | Worker wellbeing |
|---|---|---|---|---|---|
| Allocation: equal / by need / crater seniority | +10 / +5 / −20 | | | | |
| Data: minimal / full nibble tracking | interaction 1 | | 0 / −10 | +25 / −25 + interaction 4 | |
| Human review: none / spot checks / every appeal | 0 / +5 / +10 | −15 / +5 / +15 + interaction 2 | 0 / 0 / −5 | | +10 / −5 / interaction 3 |
| Explanations: black box / published | | −10 / +15 | | | |
| Server power: diesel / solar | | | −20 / +20 | | |
| **Interaction 1** | Full tracking adds +20 fairness *only* when allocation is by need (better need estimates). Under other bases it adds nothing. | | | | |
| **Interaction 2** | Reviewing every appeal adds a further +10 accountability *only* when explanations are published, because reviewers can't check what they can't see. | | | | |
| **Interaction 3** | Reviewing every appeal costs workers −10 wellbeing, or −20 under crater seniority, which villagers dispute far more often. | | | | |
| **Interaction 4** | Full tracking costs a further −15 privacy when the system is a black box, because villagers can't see how their nibble data is used. | | | | |

Every indicator starts at 50, the rule effects are added, and the result is capped between 0 and 100. In a real project, each row would need a source and a stated assumption.

## Step 3: Justify your rules

- Ground the model in credible evidence: literature, documented cases, laws and policies, codes of ethics, or institutional guidelines.
- For each key relationship, explain **why** it exists, **what** supports it, and its **assumptions and limitations**.
- If you use scores or weights, explain how you set them.

> [!WARNING]
> The simulator illustrates ethical trade-offs. It does not predict real outcomes, so label hypothetical values clearly.

Generative AI can help with research, coding, and debugging, but your group verifies sources, justifies the model, and validates results. AI-generated ethical judgments can't replace the rule-based model.

## Step 4: Submit and get graded

### Build and host

- Build with HTML, CSS and JavaScript
- Host on **GitHub Pages** from a **public repository** and submit the link
- Libraries (e.g., Chart.js) are allowed via CDN or your repository; **frameworks that need a build step (e.g., React, Vue) are not**
- The link must load and run as submitted. It will not be fixed or set up during grading

### What to submit (by December 20, 2026, 11:59:59 PM GMT+8)

- All explanations, rules and references **inside the website**. No separate report
- A **10–12 minute YouTube video embedded on your Home page** (see the checklist for what to cover)
- **Every member** contributes and appears on camera as a talking head
- The **best project** will have the opportunity to publish its work with Doc Rein in conferences and journals

### Grading

| Criterion | Weight |
|---|---|
| Ethical reasoning and course concepts | 30% |
| Quality and justification of the model | 30% |
| Functionality and usability | 25% |
| Presentation and demo | 15% |

## Submission checklist

**Submit to the course site: what you hand in**

- [ ] **GitHub Pages link**: built with HTML, CSS and JavaScript; hosted publicly from a public repository; loads and runs for anyone with the link, with no setup or fixes

**Inside your website: what the site must contain, by page**

*Page 1 · Home: introduces the case*

- [ ] **Group name and members**: the group's name and the full names of all participating members
- [ ] **Scenario overview**: context, societal significance and affected stakeholders
- [ ] **Embedded YouTube video**: the recorded presentation and demo, playable on the Home page (public or unlisted)

*Page 2 · Simulator: where users make decisions and see results*

- [ ] **Decision interface**: 5+ decision variables, with at least two meaningful options each
- [ ] **Consequence dashboard**: 5+ distinct indicators covering equity, governance and sustainability, plus others; updates automatically
- [ ] **Ethical explanations**: explanations that update with the user's choices: who gains, who loses, and which values are traded off

*Page 3 · How the Model Works: makes the model transparent*

- [ ] **Rules and their justification**: for each rule, including the 4+ interactions: what it does, the evidence or ethical reasoning behind it, how its weight was set, the course concepts it applies, and any rule-specific assumption
- [ ] **Model-wide assumptions and limitations**: what the whole model leaves out or simplifies, whose perspectives it may miss, and which values are hypothetical

*Page 4 · References, AI Use, and Contributions: sources and transparency*

- [ ] **References**: credible sources supporting the ethical analysis and model design
- [ ] **Declaration of AI use**: which AI tools, for what tasks, and how outputs were verified (or a statement that none were used)
- [ ] **Who did what**: a table listing each member and their specific contributions

**In your video: what the recording must cover, in this order (10–12 minutes; every member speaks and appears on camera as a talking head)**

- [ ] **Scenario and why it matters**: the societal context and who is affected
- [ ] **Model walkthrough**: variables, indicators and key rules, including an interaction
- [ ] **Demo**: how to use the website, then contrasting decisions and how the outcomes differ
- [ ] **Ethical insights and limitations**: who gains and loses, and what the model can't capture

---

*Guiding question:* How can technological decisions be modeled to demonstrate their consequences for equity, governance, and sustainability?
