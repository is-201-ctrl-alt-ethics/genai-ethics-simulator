# Vendor terms review: consumer vs enterprise accounts

Review date: 2026-12-04. Requested for the assumption under **Tool provisioning → Students bring their own
(free tiers)** (`data/model.json`, variable `tools`, option `byo`):

> Free tiers are a real step down from paid access, and consumer terms protect data less than enterprise terms.

The assumption has two halves, checked separately:

- **(a)** Free tiers are materially worse than paid access.
- **(b)** A vendor's consumer terms and privacy policy protect data less than its enterprise, business or education terms.

## How to read this

Same conventions as the other reviews in this folder. Everything below comes from the **vendors' own pages**
(terms, privacy policies, help centres, pricing pages), all primary sources. The full quote tables are in
`docs/research/vendor-terms/`; this note keeps only the short quotes needed to follow the argument.

- **Dated statements.** These are product statements read on 4 December 2026. Vendors change them often (several
  pages had been updated within days of reading). They are Tier 2 evidence, not audited facts.
- **How the pages were read.** Anthropic, OpenAI, DeepSeek and OpenCode: downloaded as raw HTML, quotes copied from
  the text. Meta and SpaceXSI: read in Claude-in-Chrome. Google, Microsoft and Mistral: first read through a
  summarising tool, then **re-checked against raw page text**; five quotes were corrected and the corrected wording is
  what the table uses.
- **"SpaceXSI"** resolves to SpaceX Super Intelligence LLC, the entity behind Grok (formerly xAI). `x.ai` redirects to
  `spacexsi.com` and the legal pages name that entity. The rename itself is not announced on any page found.
- **Regions.** No vendor publishes a Philippines version of its terms. Google and Microsoft terms were read in their
  Philippine locale (`en-PH`, no Philippine-specific text). Meta's Privacy Policy has a "Philippines Privacy Notice"; its
  AI Terms have variants only for the UK, Brazil and the EU. Philippine users fall under each vendor's global or
  rest-of-world text.

## 1. Bottom line

1. **Half (b) holds at the level of account class, not price.** At the six vendors that sell both classes (Anthropic,
   OpenAI, Google, Microsoft, SpaceXSI, Mistral at its Enterprise tier), personal accounts may be used for model
   training unless the user opts out, while business and education plans are not trained on by default, with the vendor
   as data processor under a DPA. Meta, DeepSeek and OpenCode do not fit the pattern (Section 3).
2. **The "free tiers" wording does not hold for data.** Anthropic, OpenAI, Mistral and SpaceXSI state the same terms
   for free and paid personal plans; Google and Meta draw no distinction in the documents read (absence, not an explicit
   statement); Microsoft's one exception is users of Copilot inside Microsoft 365 Personal or Family apps, who are
   excluded from training. Only OpenCode ties training to unpaid versus paid use. So the privacy penalty on `byo`
   (PR −15) applies to a student on a personal paid plan much as to one on a free tier; what lowers it is an
   institution-managed account.
3. **Half (a) holds for usage and model access, as a matter of degree.** Pricing pages show capped usage and withheld
   models on free plans (Section 4). Basic use stays free and capable, and for education accounts the free tier is the
   better-protected one.
4. **Enterprise is not zero risk** (Section 5), which matches the "Enterprise ≠ zero risk" point already in the Ramos review.

## 2. Comparison

"Personal" = free and paid individual plans. "Business" = business, enterprise, education and API plans. Quotes are
exact; dates are the page's own date or, where none is printed, the read date.

| Vendor | Personal accounts: training | Personal: free vs paid data terms | Business / education |
|---|---|---|---|
| **Anthropic** (Consumer Terms 8 Oct 2025; Privacy Policy 10 Sep 2026) | "We may use your Inputs and Outputs to train and improve Anthropic AI models, unless you opt out through your account settings." Safety-flagged content is still used after opt-out. De-identified data kept up to 5 years if training is allowed. Users must be 18+. | Identical. The pricing table shows "Opt-out" for Free, Pro, Max and Ultra. | "Anthropic may not train models on Customer Content from Services." (Commercial Terms, 17 Jun 2025). DPA incorporated; Anthropic is processor. Enterprise chats are kept "indefinitely unless a custom retention period is set". |
| **OpenAI** (Terms 1 Jan 2026; Privacy Policy 30 Jul 2026) | "When you use our services for individuals (Free, Plus, Pro), we may use your content to train our models. You can choose whether your conversations help improve our models." Sharing is on by default. Users 13+, with parental permission under 18. | Identical. Pricing table: "Opt-out available" for Free, Go, Plus, Pro. | "OpenAI will not use Customer Content to develop or improve the Services, unless Customer explicitly agrees to such use." (Business Terms, 1 Dec 2025). DPA incorporated; OpenAI is processor. Business and API allow review by "specialized third-party contractors ... solely to review for abuse and misuse". |
| **Google** (Gemini Apps Privacy Hub, 2 Dec 2026) | "Google uses the content of your chats to train generative AI models." while History is on. "A subset of chats are reviewed by human reviewers". "Reviewed chats are saved for up to 3 years, even if you delete them." | No distinction found on the hub; training turns on the History setting, not the plan. | "Workspace does not use customer data for training models without customer's prior permission or instruction." (Workspace Privacy Hub, updated 6 Oct and 3 Dec 2026). Cloud DPA: Google is processor. Education chats "won't be reviewed by human reviewers or otherwise used to train generative AI models without your permission." Admin retention defaults to 18 months. |
| **Microsoft** (Copilot Privacy FAQ, metadata date 2 Dec 2026) | "Except for certain categories of users or users who have opted out, Microsoft uses data from Bing, MSN, Copilot, and interactions with ads on Microsoft for AI training." Human review: "an opt-out of human review is not available." Kept 18 months. | Mostly the same. Exception: users of Copilot inside Microsoft 365 apps with Personal or Family subscriptions are excluded from training, as are signed-in users under 18. | "Prompts and responses aren't used to train the underlying foundation models." (Copilot Chat privacy page, updated 19 Nov 2026). DPA; Microsoft is processor. But Bing web queries: "Microsoft acts as an independent data controller". |
| **Mistral** (Consumer ROW Terms 12 Oct 2026) | "We do not use Your Data to train our artificial intelligence models except (a) when you have not opted-out of training or (b) when you provide Feedback to us." Users 13+. | Identical. Pricing table: "Opt-out available" for Free, Pro and Team. | Enterprise: "Opt-out" (no training by default). **Team is grouped with the consumer plans.** Commercial Terms 4.2 (25 Sep 2026) still allow training for Feedback and for Labs or Preview models. DPA (27 Jul 2026): customer is controller. |
| **SpaceXSI / Grok** (Privacy Policy and Terms 27 Oct 2026) | "You control whether your data is used for training Grok." The default setting is not documented. Staff "may review your conversations ... including improving model performance". Deleted within 30 days. Users 13+. | Identical. The consumer FAQ makes no free/paid distinction. | "SpaceXSI will not use any User Content to train any foundation models" (Enterprise Terms, 27 Oct 2026, with carve-outs). Processor under a DPA; 30-day deletion; zero-data-retention option. Personal data may be submitted only through the zero-data-retention API. |
| **Meta** (AI Terms 13 May 2026; Privacy Policy 23 Jul 2026) | Used to "improve AI at Meta". Opt-out is an objection request, and "If you submit an objection after a training run has started, we may still use your information for that training run". Review "may be automated or manual (human)". Users 13+. | No difference stated (Meta Subscription Terms not read). Meta One is in limited testing. | **Meta AI has no enterprise class.** The Meta Model API (Terms 2 Dec 2026): Standard mode, Meta is processor and "will not use Content ... to train Meta Models". Contributor mode trades a discount for training, and "Muse Code subscriptions default to Contributor mode". |
| **DeepSeek** (Privacy Policy 10 Feb 2026; Terms 27 Mar 2026) | Opt-out via "Improve the model for everyone". "we directly collect, process and store your Personal Data in People's Republic of China." Kept "for as long as you have an account". | No paid consumer plan exists in the documents. | **No enterprise class.** The API terms (29 Apr 2026) say nothing on training, retention or location and point back to the same Privacy Policy. No DPA; the framework agreement "cannot be modified". Open weights are MIT-licensed. |
| **OpenCode** (Terms 25 Nov 2026; Privacy Policy 1 Dec 2026) | The client sends prompts straight to the model provider the user signs in to: "This content doesn't pass through or get stored on Anomaly's servers." | **Differs.** "if you are using the Services through an unpaid account, we may use Content to further develop and improve our Services". Several free models retain and train; the free DeepSeek model is zero-retention. | No separate enterprise terms. Enterprise adds policies, SSO, SCIM and a privacy switch. No DPA found. |

## 3. Where the pattern breaks

- **Meta:** the consumer assistant has no business twin. The comparison is consumer Meta AI against the developer API,
  and inside the API protection depends on the mode chosen, not on being a paying customer.
- **DeepSeek:** nothing in its documents offers stronger terms to institutions. The structural difference is
  self-hosting the open weights, which takes DeepSeek out of the data path. That last step is an inference; no DeepSeek
  document describes data flows for self-hosting.
- **OpenCode:** it is a client, so what matters is the provider behind it. Its own terms draw the line at unpaid versus
  paid. Using an OpenCode model from DeepSeek means reading both sets of terms.
- **Mistral Team** and Microsoft's Bing queries show that a paid or "business" label alone does not guarantee
  enterprise-grade terms.

## 4. Half (a): free tiers against paid access

All from the vendors' pricing or plan pages, read 4 December 2026 (most carry no date).

| Vendor | What the page says about the free tier |
|---|---|
| Anthropic | Free: "Limited usage every 5 hours and every week". Opus is "No" on Free. Sonnet, Haiku, web search and file creation are included. |
| OpenAI | Free: "Unlimited text chats", but "Limited" uploads, image creation, voice, deep research and memory. The top models are "No" on Free. Ads on Free and Go "in certain countries" (Philippines not confirmed). |
| Google | Free is "Standard limits"; paid plans are "2x", "4x" and "5x or 20x" higher. "Limits may change without notice, including due to capacity constraints." |
| Microsoft | Paid: "higher usage than free". Free-tier limits are not published on that page, so the size of the gap is unverified. |
| Mistral | Free: "Limited messages and web searches"; Pro "More"; Team "Even higher limits". |
| SpaceXSI | Free: "Limited"; paid tiers "4x", "15x" and "50x" Plus. Video generation and API access "Not included" on Free. |
| Meta | "Meta AI will still be free for everyday use" (news page, read through a summariser, so unverified), with a free daily limit on advanced features. Paid plans give "more usage than free". Numbers unpublished. |
| DeepSeek | No tiers in the documents. The API has "no tiered plans". App limits unverified. |
| OpenCode | Limits "are not guaranteed minimums". Free models are time-limited. Whether free models are materially worse is unverified. |

Reading: the step down is real for heavy or advanced use. It is not a step down in everyday text chat, and for education
accounts at Google the free Gemini for Education is described as stronger on data protection than paid consumer Google AI plans.

## 5. Enterprise is not zero risk

- Anthropic Enterprise keeps chats indefinitely unless an admin sets a period; its "covered models" force 30-day
  retention even for zero-data-retention customers; safety-flagged content is kept up to 2 years on both sides.
- OpenAI Business and API allow third-party contractor review for abuse; API content may be kept 30 days.
- Microsoft's Bing web queries sit outside the data protection commitments.
- Mistral's commercial terms allow training on Labs and Preview models, and the confidentiality clause excludes
  training data.
- SpaceXSI Enterprise may create de-identified aggregate data unless zero data retention is used, and offers free
  credits "in exchange for you agreeing to permit us to train on your business data".

## 6. What this changes in the model

- **`byo` assumption and justification** are reworded in `data/model.json` (and the design draft) to say that
  personal accounts, free or paid, may be trained on unless the user opts out, and that business and education plans
  are not by default. The sources move from the placeholder `vendor-terms-2026` to a real list of documents read.
- **Unchanged:** the point values. PR −15 (Tier 1) rests mainly on the NPC Advisory and DPA accountability, with the
  vendor terms as Tier 2 support. EQ −10 rests on half (a) plus the connectivity evidence.
- **Not changed, for the group to decide:** the option label still says "(free tiers)". The evidence says the data
  penalty also applies to paid personal plans, so "personal accounts" would be more accurate for privacy, while
  "free tiers" is accurate for equity. Renaming touches the site, the simulator text, the plan and the design draft.

Other points the evidence raises, not yet in the model:

- **Institution-linked sign-ups.** Anthropic: "If you use an email address owned by your employer or another
  organization, your Account may be linked to the organization's Anthropic enterprise account, and the organization's
  administrator may be able to monitor and control the Account, including having access to Materials". OpenAI and Grok
  say the same. A student who signs up with a university email may therefore not stay on purely personal terms. This cuts
  against interaction I3's assumption in one case and is worth a line in the limitations.
- **Minors.** Anthropic consumer accounts require 18+. OpenAI, Google (personal or school accounts), Meta, Mistral and
  SpaceXSI allow 13+ (OpenAI and SpaceXSI with parental permission under 18). DeepSeek: under 18 only with guardian
  consent. Relevant to senior high students.
- **DeepSeek** stores app data in China with no Philippines-specific text and no DPA. This ties to NPC Advisory 2024-04
  Sec. 2(B): the university stays accountable for what its processors do.
- **Self-hosting** stays a Tier 3 inference (no document describes data flows for open weights), as in the Ramos review.

## 7. Not verified or not found

- OpenAI: an explicit consumer human-review rule; whether ads run in the Philippines; business data residency.
- Anthropic: a general human-review statement for business products; a minimum age for Team or Education end users.
- Google: no plan-based data distinction found on the hub (absence, not a statement of equality); the Workspace Terms URL
  tried returned 404 and was omitted.
- Microsoft: the DPA body; the Microsoft 365 Copilot price; the under-13 education rule. The consumer privacy FAQ
  says its model-training section applies only to the older app (updated app available from 18 Aug 2026).
- Mistral: admin controls (SSO, audit logs); the legal pages say "Vibe", never "Le Chat", so the mapping to Le Chat is unconfirmed.
- Meta: Subscription Terms, the data-processing terms (MGPT) and the sub-processor list; whether the AI objection form
  is offered in the Philippines. The Internet Archive was unreachable from that tool, so one legacy page was omitted.
- SpaceXSI: the default state of the training toggle; several documents are marked "(previous version)", so newer
  texts may exist.
- DeepSeek: app usage limits; the FAQ answers on enterprise verification; API training default and retention.
- OpenCode: Trust Center and any DPA; where DeepSeek models are hosted for OpenCode Go.

## 8. Method notes

Vendor pages were fetched by research subagents and checked as described above; the Google, Microsoft and Mistral
table has a second, raw-text pass at the end. Pages that blocked plain fetches were opened in Claude-in-Chrome; no
desktop control, CAPTCHA or login workaround was used. No page copies are committed.
