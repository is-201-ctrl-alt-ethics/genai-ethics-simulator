# Vendor terms: DeepSeek and OpenCode

> Evidence table behind `docs/research/vendor-terms-review.md`. Read 2026-12-04 from the vendors' own pages. Quotes are copied from raw page text unless a row says otherwise. Row status: OK = read on the page; UNVERIFIED = not read on a primary page.

Read on 2026-12-04. Primary sources only (vendor legal pages, docs, pricing, official repos). All quotes were taken from raw page text I downloaded and converted to text (whitespace and line wraps collapsed to single spaces; wording unchanged). Quotes marked "(archived)" come from the Internet Archive copy of a vendor page. Page copies were kept in a local scratch folder and are not committed.

Language/regional versions read:
- DeepSeek legal pages: English, `en-US` path (`cdn.deepseek.com/policies/en-US/...`). API docs: English (`api-docs.deepseek.com`). FAQ: `?lang=en`. No Philippines-specific section or mention of the Philippine Data Privacy Act appears in any DeepSeek or OpenCode legal document I read.
- OpenCode: English (default `opencode.ai` locale). Docs are the "latest" (V2) docs unless a row says V1.

Test assumption: "Free tiers are a real step down from paid access, and consumer terms protect data less than enterprise terms." (a) free is materially worse than paid; (b) consumer terms protect data less than enterprise/business/education terms.

---

## 1. DeepSeek

DeepSeek has three data-handling situations, and its legal text does not split them the way the model's (b) half assumes:
- App/web chat (consumer): governed by Terms of Use plus Privacy Policy.
- API / Open Platform (developer, "individual developer or on behalf of an enterprise developer"): Open Platform Terms of Service sits on top of the same Terms of Use and refers back to the same Privacy Policy. Same account as the chat service.
- Open weights (self-hosting): MIT-licensed weights on Hugging Face; no DeepSeek legal document governs data in that case.

There is no separate enterprise, business or education product or terms. Nearest equivalent: the Open Platform terms (developer/enterprise developer) plus a non-negotiable "Cooperation Agreement" framework template.

Document dates:
- Privacy Policy: "Last Update: Feb 10, 2026"
- Terms of Use: "Last Update: March 27, 2026"
- Open Platform Terms of Service: "Release date: April 22, 2026" and "Effective date: April 29, 2026"
- "Model Mechanism and Training Methods of DeepSeek": no date shown on page.
- API docs pricing and rate-limit pages: no date shown (footer "Copyright © 2026").

### 1.1 Consumer (DeepSeek app / website / chat)

Free vs paid: I found no paid consumer plan in any primary document I read. The Terms of Use do not define free or paid tiers, so data terms cannot differ between free and paid on this class. Statement on app usage limits or model access by tier: UNVERIFIED (the deepseek.com and chat pages are client-rendered and returned an application error in Chrome).

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Training on user content, default and opt-out | "To improve and develop the Services and to train and improve our technology, such as our machine learning models and algorithms." And: "the right to opt-out of using your Personal Data for training our models or optimizing our technologies." | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html | Last Update: Feb 10, 2026 | OK (default is use unless you opt out; the policy states the opt-out as a right, wording implies opt-out not opt-in) |
| Training, in the Terms (the in-app toggle) | "we may, to a minimal extent, use Inputs and Outputs to provide, maintain, operate, develop or improve the Services or the underlying technologies supporting the Services. If you refuse to allow us to process the data in the manner described above, you can opt out by turning off "Improve the model for everyone"." | https://cdn.deepseek.com/policies/en-US/deepseek-terms-of-use.html (section 4.3) | Last Update: March 27, 2026 | OK |
| Training detail | "These question-answer pairs are produced by our research team, with a small portion potentially based on user input." | https://cdn.deepseek.com/policies/en-US/model-algorithm-disclosure.html | no date on page | OK |
| Group-company processing for training | "foundation model training and optimization" (listed among functions performed by corporate group entities that process user Personal Data) | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html | Feb 10, 2026 | OK |
| Human review of conversations | Privacy Policy has no statement on human review of user chats. Closest: "We use support and safety monitoring services providers to assist us in ensuring the safety of our Services." Training disclosure: "we typically need to construct or annotate a set of question-answer pair data manually or automatically to train the model." | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html ; .../model-algorithm-disclosure.html | Feb 10, 2026 ; undated | OK for the quotes; human review of chats as a stated practice is UNVERIFIED (not stated) |
| Retention: default period | "we keep this Personal Data for as long as you have an account. This Personal Data includes your account Personal Data, input and payment Personal Data." Also: "The retention periods will be different depending on the amount, type and sensitivity of Personal Data". No fixed period stated. | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html | Feb 10, 2026 | OK |
| Retention: extra grounds | "We also retain Personal Data when necessary to comply with contractual and legal obligations, when we have a legitimate business interest to do so (such as improving and developing our Services and enhancing their safety, security and stability), and for the exercise or defense of legal claims." | same | Feb 10, 2026 | OK |
| Deletion | "you may also copy or delete your chat history via your settings." And: "If you choose to delete your account, you will not be able to reactivate your account or retrieve any of the content or Personal Data in connection with your account." FAQ: "Deleted conversations cannot be recovered." | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html ; https://static.deepseek.com/faq/index.html?lang=en#/question/chat-recovery | Feb 10, 2026 ; FAQ undated | OK |
| Storage/processing location | "we directly collect, process and store your Personal Data in People's Republic of China." | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html (section "Where We Store Your Personal Data") | Feb 10, 2026 | OK |
| Cross-border transfer | "The Personal Data we collect from you may be stored on a server located outside of the country where you live." And: "Where required, we will use appropriate safeguards for transferring Personal Data outside of certain countries" (no named mechanism; no Philippines-specific text) | same | Feb 10, 2026 | OK |
| Controller / processor role; DPA | "The Services are provided and controlled by Hangzhou DeepSeek Artificial Intelligence Co., Ltd., with its registered address in China". Policy labels DeepSeek "Data Controller" for the app. No DPA offered for consumer use. | same | Feb 10, 2026 | OK (DPA: not offered/not mentioned) |
| Minimum age / minors | Terms 2.1: "The Services are primarily intended for adults. If you are under 18 years old or the minimum age required in your country, please read these Terms with your legal guardian and use the Services only with the consent of your legal guardian." Privacy: "Our Services are not aimed at children, and we do not knowingly process Personal Data from children." | https://cdn.deepseek.com/policies/en-US/deepseek-terms-of-use.html ; .../deepseek-privacy-policy.html | Mar 27, 2026 ; Feb 10, 2026 | OK |
| Sharing links risk | "Anyone who has access to a shared link can view the linked Dialogues." | https://cdn.deepseek.com/policies/en-US/deepseek-terms-of-use.html (1.6) | Mar 27, 2026 | OK |
| Free-tier limits / model access (half a) | No tier statement for the app in the legal pages. | n/a | n/a | UNVERIFIED |

### 1.2 API / Open Platform (developer, incl. enterprise developer)

Free vs paid: no free tier is described. The pricing page mentions only "granted balance" with no detail. API is pay per token.

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Scope of the platform terms | "specifically applies to your use of the application programming interface or other developer tools provided by this platform as an individual developer or on behalf of an enterprise developer" | https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html | Effective Apr 29, 2026 | OK |
| Same account as chat | "The Open Platform Service and the chat service use the same account." | same (2.1) | Apr 29, 2026 | OK |
| Training on API inputs | The Open Platform terms contain no statement that DeepSeek trains on API inputs and no statement that it does not. They route personal information to the Privacy Policy: "We will collect and process the personal information you provide as the data subject in accordance with the "DeepSeek Privacy Policy"." The Privacy Policy training language (row 1.1) is the only governing text. Whether the "Improve the model for everyone" opt-out exists for API traffic: not stated. | same (5.5) | Apr 29, 2026 | OK for the routing quote; API training default UNVERIFIED |
| Output use by developer | "training other models (such as model distillation)" (a permitted use of Inputs and Outputs by the developer) and "You retain any rights, title, and interests—if any—in the Inputs you submit" | same (4.2) | Apr 29, 2026 | OK |
| End-user data: who is controller | "As the controller of personal information processing activities in that scenario, you should disclose the relevant privacy policy to your end users." Privacy Policy: "The developer operating the application, as the controller of the Personal Data processing activity, should disclose the relevant Personal Data protection policies to the end users." Also 3.3: "delegation of personal information processing to us" | same (5.5, 3.3) ; https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html | Apr 29, 2026 ; Feb 10, 2026 | OK (the developer is the controller; DeepSeek is not called "processor" in the text) |
| Scope carve-out in Privacy Policy | "the processing rules for Personal Data collected from end users when accessing downstream systems or applications developed by developers using our open platform services are not covered by this privacy policy." | https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html | Feb 10, 2026 | OK |
| Retention for API data | No retention period or deletion mechanism stated in the Open Platform terms. Falls back to Privacy Policy rows (1.1). | n/a | n/a | UNVERIFIED |
| Location of processing | No statement in the Open Platform terms. Section 10.1 covers law only: "governed by the laws of the People's Republic of China in the mainland". Privacy Policy storage statement (row 1.1) refers to the Services generally. | same (10.1) | Apr 29, 2026 | OK for governing law; API data location UNVERIFIED beyond the Privacy Policy PRC statement |
| DPA / negotiated terms | FAQ: "DeepSeek API is provided via a self-service and standardized model. If you have specific offline agreement needs (such as app filing or enterprise vendor onboarding), please fill out a 「Cooperation Agreement Application」ticket" and "The agreement is a standard framework agreement and cannot be modified." No DPA or data-processing addendum is mentioned in the terms. | https://static.deepseek.com/faq/index.html?lang=en#/question/cooperation-agreement | FAQ undated | OK (no DPA found; framework agreement non-modifiable) |
| Minimum age | "minors under the age of 18 shall read in the presence of a legal guardian" | https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html | Apr 29, 2026 | OK |
| Admin controls | None documented in the legal pages or API docs I read. The FAQ lists, by title only, "What is the difference between Personal and Enterprise Real-Name Verification?"; the answers were not read. | https://static.deepseek.com/faq/index.html?lang=en#/category/4 | FAQ undated | UNVERIFIED (answers not read) |
| Pricing / free tier (half a) | Page lists no free tier. "The corresponding fees will be directly deducted from your topped-up balance or granted balance, with a preference for using the granted balance first when both balances are available." | https://api-docs.deepseek.com/quick_start/pricing | undated | OK |
| Plan tiers | FAQ: "There is a unified pricing standard and no tiered plans." and "If you need higher rate limits, you can submit a Rate Limit Increase Request. We'll match it to an appropriate level based on your actual needs — at no additional cost." | https://static.deepseek.com/faq/index.html?lang=en#/question/rate-limits | FAQ undated | OK |
| Rate limits | "when the concurrency limit is exceeded, you will receive an HTTP 429 error code". Same default limits for every account: deepseek-flash 2500 concurrent, deepseek-v4-pro 500 (pricing table row "Concurrency Limit"; rate-limit page). | https://api-docs.deepseek.com/quick_start/rate_limit ; https://api-docs.deepseek.com/quick_start/pricing | undated | OK |
| Model access | Both API models listed on one price list (deepseek-flash = DeepSeek-V4.1-Flash-1017, deepseek-v4-pro = DeepSeek-V4-Pro-0813); no tier gating. | https://api-docs.deepseek.com/quick_start/pricing | undated | OK |

### 1.3 Open weights (institution self-hosts)

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Licence of current models | "This repository and the model weights are licensed under the MIT License." (model cards for DeepSeek-V4-Pro and DeepSeek-V4.1-Flash; LICENSE file begins "MIT License" and "Permission is hereby granted, free of charge, to any person obtaining a copy") | https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro ; https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash | HF metadata lastModified 2026-06-22 (V4-Pro) and 2026-10-16 (V4.1-Flash) | OK |
| Data handling when self-hosted | No legal text covers data flows; the MIT licence says nothing about data. Inference only (not a quote): inputs processed on the institution's own hardware do not go to DeepSeek unless the institution sends them, and the DeepSeek Privacy Policy scope is "DeepSeek apps, websites, software, and related services". | n/a | n/a | UNVERIFIED (inference, labelled) |
| Controller role | With self-hosting the institution is the only party deciding purposes and means. No DeepSeek document states this. | n/a | n/a | UNVERIFIED (inference) |
| Older models | The DeepSeek-V3 repository's `LICENSE-MODEL` begins "DEEPSEEK LICENSE AGREEMENT" / "Version 1.0, 23 October 2023", a custom licence, not MIT. Its use-restriction list was only seen through a summary, not verbatim. | https://github.com/deepseek-ai/DeepSeek-V3/blob/main/LICENSE-MODEL | Oct 23, 2023 | OK for title/date; restrictions UNVERIFIED |
| Self-hosting practicalities | Model card: "For local deployment, we recommend setting the sampling parameters to temperature = 1.0, top_p = 1.0." (V4-Pro; 384K context recommended for Think Max). Hardware cost is not stated. | https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro | 2026-06-22 | OK |

### 1.4 Does the assumption hold? (DeepSeek)

(a) Not supported by DeepSeek's documents. No free-versus-paid distinction exists in any primary document I read: the app has no documented paid plan, and the API has no free tier, no plan tiers ("no tiered plans") and identical default concurrency limits for all accounts (rows 1.2 pricing, plan tiers, rate limits). Any limits or model gating for the free app are UNVERIFIED. What exists is pay per token versus free chat, which the pages do not frame as a quality gap.

(b) Not supported either, for a different reason: there is no enterprise class with stronger data terms. The API terms route personal information to the same Privacy Policy (row 1.2 training routing; "5.5"), data is stored in the PRC (row 1.1 location), the only negotiable-looking path is a framework agreement that "cannot be modified" (row 1.2 DPA), and no DPA is offered. The meaningful protection difference is structural: self-hosting the MIT-licensed weights (1.3) takes DeepSeek out of the data path, and API developers become controllers for their end users (row 1.2 end-user controller). Using the app or API with student data sends it to servers in China under terms that offer an opt-out from training but no stated retention limit.

Surprises:
- Privacy Policy states storage "in People's Republic of China" in plain terms, with no named transfer mechanism and no Philippines-specific section.
- Terms of Use says data use for improvement is "to a minimal extent" with de-identification, while the Privacy Policy lists model training as a general purpose; the two are not reconciled in text.
- Open Platform terms silent on training, retention and location; everything hangs on the Privacy Policy, which itself excludes downstream apps built by developers.
- Retention has no fixed period ("as long as you have an account").
- Document dates differ: Privacy Policy Feb 10, 2026 is older than the Terms (Mar 27) and Open Platform terms (Apr 29).
- Older DeepSeek models (V3) carry a custom licence with use restrictions, but current V4 models are MIT.

---

## 2. OpenCode

OpenCode is a client plus a hosted gateway, operated by Anomaly Innovations, Inc. "Consumer vs enterprise" applies only to the hosted services (Console), not to the client:
- OpenCode app/CLI (open source, MIT): runs on the user's machine; prompts go from the device to whichever model provider is connected. Per the current Privacy Policy, for direct provider sign-in "This content doesn't pass through or get stored on Anomaly's servers."
- Signed-out free tier and free models in Console: free access, with some free models that retain and train.
- Console / "Zen" (pay-as-you-go credits, the models list page is now at `/docs/console/models/`): OpenCode acts as an AI gateway to upstream providers.
- Go subscription (individual plans: Go $10, Go Plus $40; Go Teams $20 per member), and workspaces/teams.
- Enterprise: central policy config, SSO/SCIM, budgets; sold through "Talk to our team". No separate enterprise legal terms were found.

Document dates:
- Privacy Policy: "Effective date: Dec 1, 2026 · Text last changed Nov 30, 2026" (10 versions; history at the page).
- Terms of Use: "Effective date: Nov 25, 2026".
- Docs pages (models/Zen, Go, enterprise, console): no date shown; read 2026-12-04.
- Share docs: archived copy only, "Last updated: Sep 24, 2026" (archived).
- GitHub repo `anomalyco/opencode` (previously `sst/opencode`): licence MIT per GitHub API on 2026-12-04, last push 2026-12-04.

### 2.1 Client (open-source app) and what goes where

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Licence and governing text for self-run software | "open source software that is not provided to you on a hosted basis is subject to the open source license and terms set forth on the applicable repository" ; GitHub repo licence: MIT | https://opencode.ai/legal/privacy-policy ; https://github.com/anomalyco/opencode | Dec 1, 2026 ; repo read 2026-12-04 | OK |
| Terms scope | "These Terms cover the website, the inference product and the hosted software. Open source software you run yourself is governed by its own license." | https://opencode.ai/legal/terms-of-service | Nov 25, 2026 | OK |
| Prompts with your own provider sign-in | "the app sends your sign-in and model requests, including your prompts, code, files and other content, directly from your device to that provider ... This content doesn't pass through or get stored on Anomaly's servers. The provider's own terms and privacy policy govern how it handles your content." | https://opencode.ai/legal/privacy-policy (section "Signing In to AI Providers from the OpenCode App") | Dec 1, 2026 | OK |
| Free-plan warning for that route | "For the Google AI plan, Google treats this usage as an unpaid service under its Gemini API terms and may use it to improve its products, including through human review, so don't submit sensitive, confidential or personal information." | same | Dec 1, 2026 | OK (shows free versus paid differs at the model provider, not at OpenCode) |
| Third-party model providers | "Although we will not retain your Content, we cannot and do not control the retention practices of Third Party Model providers." | https://opencode.ai/legal/terms-of-service | Nov 25, 2026 | OK |
| Telemetry in the client | Privacy Policy: "If the OpenCode desktop app crashes, it may send a crash report ... Crash reports are designed not to include your sign-in tokens, prompts or file contents." Docs: "OpenCode can send its logs and traces to an OpenTelemetry collector or an APM backend that accepts OTLP over HTTP." (user-configured export, to the user's own collector) | https://opencode.ai/legal/privacy-policy ; https://opencode.ai/docs/troubleshooting | Dec 1, 2026 ; undated | OK. No statement of default usage telemetry from the CLI found; UNVERIFIED either way beyond crash reports. |
| Website analytics | "We collect these records ourselves and don't use third-party analytics services on opencode.ai." (opt-out via page control or Global Privacy Control, with reduced records) | https://opencode.ai/legal/privacy-policy | Dec 1, 2026 | OK |
| Session sharing | (archived) "Shared conversations are publicly accessible to anyone with the link." and "Manual (default)": "By default, OpenCode uses manual sharing mode." Un-sharing: "This will remove the share link and delete the data related to the conversation." Current page `https://opencode.ai/docs/share` now returns 404, and the V1 path also 404s. | https://web.archive.org/web/20260924153530/https://opencode.ai/docs/share/ | Last updated Sep 24, 2026 (archived) | OK as archived; current status UNVERIFIED (page removed from live docs) |

### 2.2 Hosted OpenCode: free access versus paid (Console/Zen, Go)

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Training: free versus paid, in the Terms | "if you are using the Services through an unpaid account, we may use Content to further develop and improve our Services, except Content obtained or derived from a Connected Service (as defined in our Privacy Policy), which we never use for that purpose." | https://opencode.ai/legal/terms-of-service | Nov 25, 2026 | OK (a clear free-versus-paid data difference, inside one vendor's consumer terms) |
| Training, paid | "We use Content to provide our Services, comply with applicable law, enforce our terms and policies, and keep our Services safe." | same | Nov 25, 2026 | OK |
| Prompt storage | "Prompts are passed through to the upstream model provider to provide the services and are not stored, except by hosted agents, which keep sessions until 30 days without activity" | https://opencode.ai/legal/privacy-policy (Summary) | Dec 1, 2026 | OK |
| Where hosted; default retention and training (Console models) | "All our models are hosted in the US and EU. Our providers follow a zero-retention policy and do not use your data for model training, with the following exceptions:" | https://opencode.ai/docs/console/models/ (section "Privacy") | undated | OK |
| Free models that train or retain | "Tidepool Alpha Free: During its free period, collected data is retained and used to improve the model." ; "Flint 40B Free: During its free period, collected data may be used to improve the model. Data is retained for 30 days." ; "Nemotron 3.5 Lightning Free (NVIDIA free endpoints): Trial use only — do not submit personal or confidential data." | same | undated | OK |
| Free model with zero retention | "DeepSeek V4.1 Flash Free is free on OpenCode for a limited time. Its provider follows a zero-retention policy and does not use your data for model training." | same ("Free models") | undated | OK (free tier is not always the weaker one) |
| Paid upstream retention | "OpenAI APIs: Requests are retained for 30 days in accordance with OpenAI's Data Policies." ; "Google APIs: Requests are retained for up to 55 days for abuse monitoring in accordance with Google's Gemini API Terms." | same | undated | OK (retention exists on paid routes too) |
| Go: default privacy settings | "Workspace privacy settings apply to Go. By default, paid endpoints that train on request data are blocked, and allowed regions are Europe & United States." | https://opencode.ai/docs/console/go/ | undated | OK |
| Go: contributor models trade price for data | "Beam Contributor: Free in exchange for permission to use your prompts and completions to train models." ; "Muse Spark 1.3 Contributor: Heavily discounted token pricing in exchange for permission to use your prompts and completions to train future Meta models." | same ("Privacy") | undated | OK |
| DeepSeek via OpenCode Go | Table row "DeepSeek V4.1 Flash ... 0 days*" and note "DeepSeek: ZDR agreement is renewed monthly. The current agreement is valid through December 31, 2026." Enabling needs "DeepSeek V4.1 Flash and V4 Pro: select Global under Regions." Where DeepSeek models are hosted is not stated (only LongCat is stated: "Hosted in China. Requires Global regions in your workspace privacy settings."). | same | undated | OK for quotes; DeepSeek hosting location UNVERIFIED |
| Free-tier limit statement (half a) | Terms: "These limits are not guaranteed minimums and may change at any time." Docs: free models are time-limited ("free on OpenCode for a limited time"); "If you reach a limit, you can use a free model or turn on Extra Usage" | https://opencode.ai/legal/terms-of-service ; https://opencode.ai/docs/console/models/ ; https://opencode.ai/docs/console/go/ | Nov 25, 2026 ; undated | OK |
| Paid plan limits (half a) | "Go $10/month Lower-cost access to the models below" ; "Go Plus $40/month Higher usage limits" ; "Go Teams $20/member/month, 2-member minimum" ; "The 5-hour limit is 20% of your monthly allowance." ; "The weekly limit is 50% of your monthly allowance." | https://opencode.ai/docs/console/go/ | undated | OK |
| Free-tier model access | "Free-tier chat models require OpenCode; use paid models or Go from other clients." (free models usable only inside the OpenCode client) | https://opencode.ai/docs/console/models/ | undated | OK |
| Retention for hosted agents | "We delete a session and its sandbox 30 days after its last activity" ; emails: "we delete the full messages after 90 days" | https://opencode.ai/legal/privacy-policy | Dec 1, 2026 | OK |
| Deletion/rights | "Send requests to help@anoma.ly." (access, correct, delete; state-law sections only: California, Colorado, etc.; none for the Philippines) | https://opencode.ai/legal/privacy-policy | Dec 1, 2026 | OK |
| Controller / processor | "OpenCode is provided by Anomaly Innovations, Inc." ; "we may process Personal Data of our customers' end users or employees in connection with our provision of certain services to our customers. If we are processing your Personal Data as a service provider, you should contact the entity that collected your Personal Data in the first instance" (California section) | https://opencode.ai/legal/privacy-policy | Dec 1, 2026 | OK. DPA: not found in the legal pages (UNVERIFIED; "Trust Center" at https://trust.opencode.ai was not read). |
| Where Anomaly stores account data | Company address in San Francisco, United States; no cross-border transfer statement found. | https://opencode.ai/legal/privacy-policy | Dec 1, 2026 | OK for address; transfer terms UNVERIFIED |
| Minimum age | Terms: "You represent and warrant that you are an individual of legal age to form a binding contract (or if not, you've received your parent's or guardian's permission to use the Services ...)" ; COPPA paragraph: "if you are a child under 13 years of age, please do not attempt to register for or otherwise use the Services". Privacy Policy: "As noted in the Terms of Use, we do not knowingly collect or solicit Personal Data from children under 18 years of age". | https://opencode.ai/legal/terms-of-service ; https://opencode.ai/legal/privacy-policy | Nov 25, 2026 ; Dec 1, 2026 | OK (the two documents give different thresholds, 13/legal age versus 18) |

### 2.3 Enterprise / team class

OpenCode has no separately published enterprise terms or enterprise privacy policy. The enterprise offering is a sales-led configuration of the same product (policies, SSO, SCIM, budgets, privacy settings) under the same Terms and Privacy Policy. Nearest equivalent to "education" terms: none.

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Enterprise admin controls (policies) | "Use policies to control what OpenCode can use on your organization's machines. Put them in managed configuration so users and projects can't change them." ; "Policies in these files outrank user and project configuration, so a user or repository can't allow something you deny." | https://opencode.ai/docs/enterprise | undated | OK |
| Block free tier | "Deny the signed-out free tier. Everything else still works, and people can connect their own providers and accounts." | same | undated | OK |
| Restrict to approved providers | "Deny every provider, then allow the ones you approve." | same | undated | OK |
| SSO / SCIM / budgets / data handling (sales page) | "Single sign-on ... Okta, Microsoft Entra ID, Google Workspace or any OIDC or SAML 2.0 provider." ; "SCIM 2.0 adds people to the workspace when you assign them in your identity provider." ; "Owners and admins choose in Settings › Privacy whether models can train on your requests." | https://opencode.ai/console/enterprise | undated | OK |
| Security review / residency | "Have questions about data handling, retention, residency, or security requirements? Our team is here to help, or you can explore our Trust Center for security documentation and resources." No residency commitments or DPA text on the page. | https://opencode.ai/console/enterprise | undated | OK (no DPA text; Trust Center UNVERIFIED) |
| Team model control | "Owners and admins can invite members, choose which models are enabled from the Models tab, set budgets, and connect their own providers." | https://opencode.ai/docs/console/models/ | undated | OK |
| V1 enterprise page (labelled previous version) | "OpenCode does not store your code or context data. All processing happens locally or through direct API calls to your AI provider." ; "While we recommend disabling the share pages to ensure your data never leaves your organization, we can also help you self-host them on your infrastructure." (the page states "You're viewing a previous version of the docs.") | https://opencode.ai/v1/docs/enterprise/ | undated | OK as V1 text; current page does not repeat it |
| Enterprise training/retention on paid routes | Same per-model table as 2.2; training on paid endpoints blocked by default, admins can opt in. | https://opencode.ai/docs/console/go/ | undated | OK |

### 2.4 Does the assumption hold? (OpenCode)

(a) Partly supported, with caveats. Free access exists (signed-out free tier, time-limited free models) and the Terms say limits "are not guaranteed minimums" (2.2 free-tier limit row), while paid Go plans have stated allowances (2.2 paid plan limits row) and free models are only usable in the OpenCode client (2.2 free-tier model access row). Free models are explicitly temporary and some are experimental "stealth" models. But not every free model is worse: the free DeepSeek V4.1 Flash is stated to be zero-retention with no training (2.2 free zero-retention row), and Go itself is a low-cost tier ($10), so the strongest gap is between free and paid-with-credits, not a universal quality gap. Model quality itself is not stated by the vendor, so "materially worse" is UNVERIFIED.

(b) Qualified. Within OpenCode's own terms the free/paid line matters more than consumer/enterprise: "if you are using the Services through an unpaid account, we may use Content to further develop and improve our Services" (2.2 training row), and several free models retain and train (2.2 free models row). Paid accounts and Go default to blocking training endpoints, and enterprise adds admin controls (policies, SSO, SCIM, a Settings > Privacy switch) rather than different legal terms (2.3). Most data protection comes from which upstream provider is chosen, because OpenCode itself says it does not control provider retention (2.1 third-party row) and direct sign-in prompts bypass Anomaly's servers (2.1). So "consumer terms protect data less than enterprise terms" is only true here in the narrow sense of unpaid-account use of Content and free training models; enterprise differs by controls, not by documented contractual terms, and no DPA was found.

Surprises:
- OpenCode's Terms allow using Content from unpaid accounts to improve services, a free-versus-paid data difference within what is otherwise a single set of terms.
- Privacy Policy age threshold (18) is attributed to the Terms, but the Terms say 13 (COPPA) and "legal age to form a binding contract".
- Documentation was rewritten (V2): the old share page and the V1 enterprise wording about not storing data have moved or been dropped; the Privacy Policy changed three times in November 2026 (hosted agents, analytics, provider sign-in).
- OpenCode's Privacy Policy has only US state-law rights sections (California, Colorado, and others); no Philippine or GDPR-style section.
- DeepSeek models offered through OpenCode Go need a "Global" region setting, and the DeepSeek zero-retention agreement is described as "renewed monthly", valid through Dec 31, 2026, a vendor-gateway arrangement that does not appear in DeepSeek's own documents.

---

## 3. Cross-vendor note for the simulator

- DeepSeek: strongest evidence against (b). Policy text is uniform across app and API, and data location is the PRC.
- OpenCode: strongest evidence for a free-versus-paid data difference, but it sits in the Terms (unpaid accounts) and the per-model free list, not in a consumer-versus-enterprise split.
- Using DeepSeek through OpenCode places OpenCode's terms and OpenCode's per-model arrangement on top of DeepSeek's; a school using OpenCode with a DeepSeek model has to read both.
- Items to confirm before submission: DeepSeek app/API opt-out availability for API traffic; DeepSeek FAQ answers on enterprise real-name verification; OpenCode Trust Center and any DPA; OpenCode Go DeepSeek hosting location.
