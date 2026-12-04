# Vendor terms: Meta and SpaceXSI (Grok)

> Evidence table behind `docs/research/vendor-terms-review.md`. Read 2026-12-04 from the vendors' own pages. Quotes are copied from raw page text unless a row says otherwise. Row status: OK = read on the page; UNVERIFIED = not read on a primary page.

Date read: 2026-12-04. Method: Claude-in-Chrome (page text, accessibility tree, DOM text) for every row marked OK; WebFetch where noted. Rows marked UNVERIFIED are either WebFetch small-model extractions (wording not read from the raw page by me), search-result snippets, or not found.

Hypothesis tested: "Free tiers are a real step down from paid access, and consumer terms protect data less than enterprise terms." (a) free consumer tiers materially worse than paid; (b) consumer terms/privacy protect data less than enterprise/business/education terms.

---

## 0. What "SpaceXSI" resolves to

Resolved from primary sources: **SpaceX Super Intelligence LLC ("SpaceXSI")**, the current legal entity behind Grok. The domain x.ai now redirects to spacexsi.com (my fetch of `https://x.ai/legal` was redirected to `https://spacexsi.com/`), and the legal pages, footer ("© 2026 SpaceX Super Intelligence LLC") and the consumer terms all name it. Several legal texts still use x.ai addresses (privacy portal `x.ai/privacy-portal`, `support@x.ai`, `legal@x.ai`) and "xAI" in some place names. The Grok pricing site is grok.com.

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Legal entity | "At SpaceX Super Intelligence LLC ("SpaceXSI", "our", "us" or "we")" | https://spacexsi.com/legal/privacy-policy | Last Updated: October 27, 2026 (previous version) | OK |
| Entity form and address | "SpaceX Super Intelligence LLC is a Nevada company, with its principal place of business at 800 W Cesar Chavez St., Austin, TX 78701, USA." | https://spacexsi.com/legal/terms-of-service | Last Updated: October 27, 2026 (previous version) | OK |
| Relationship to SpaceX / xAI | "SpaceX announced today that it has acquired xAI." (news post "xAI joins SpaceX", Feb 2, 2026) | https://spacexsi.com/news/xai-joins-spacex | 2026-02-02 | UNVERIFIED (WebFetch extract; the rename itself is not announced on any page I found; the new name appears only in header, footer and legal text) |
| Separate from X Corp | "Please note that SpaceXSI is a separate company from X Corp. ("X", previously Twitter)." | https://spacexsi.com/legal/privacy-policy | 2026-10-27 | OK |
| Consumer terms name SpaceX as an affiliate | "...including but not limited to any X, Cursor, or SpaceX entities, who are intended third-party beneficiaries of this paragraph" | https://spacexsi.com/legal/terms-of-service | 2026-10-27 | OK |

Resolution: "SpaceXSI" = SpaceX Super Intelligence LLC = the former xAI, acquired by SpaceX (announced 2026-02-02, per WebFetch extract). The user's term is correct, not a typo. Note that the legal index lists Cursor: "For Cursor terms and policies, please refer to cursor.com/legal." and the Grok Build help page is Cursor-derived (it links Cursor's DPA and dashboard).

Regional versions: one global English version of each SpaceXSI legal page. No Philippines variant. Only variants: Europe Privacy Policy Addendum / Europe Specific Terms (EEA, UK, Switzerland), Australia and California sections in the consumer terms. Philippines users get the global text.

---

## 1. Meta

Regional version read: the default English (US) versions, reached via facebook.com redirects (web.facebook.com, free.facebook.com). Meta AI Terms have region variants for the **United Kingdom, Brazil and the European Region** only; no Philippines variant of the AI Terms. The Meta Privacy Policy page contains a separate **"Philippines Privacy Notice"** (Data Privacy Act of 2012, NPC) supplement.

Structure: Meta has **no consumer vs enterprise split for the Meta AI assistant**. Meta AI is consumer-facing, inside Facebook, Instagram, Messenger, WhatsApp and the Meta AI app, governed by the Meta AI(s) Terms and the Meta Privacy Policy. Business-side equivalents: (i) the **Meta Model API** (dev.meta.ai; the page now describes "Muse" models and "Muse Code"; the earlier "Llama API" legal pages redirect here), (ii) WhatsApp Business / Business Agent terms, (iii) open weights (Llama licence; Muse Spark Open). There is no Meta "education" plan that I found.

### 1.1 Consumer: Meta AI (free) and Meta One paid plans

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Governing terms | "These Terms of Service ("Terms") apply when you access and use Meta AIs and other software, tools, services, documentation, content, functionalities, and generative AI features that we make available to you through any Meta Product" | https://www.facebook.com/legal/ai-terms | Effective May 13, 2026 | OK |
| Regional variants | "Our AI Terms are different depending on the region you live in" (lists United Kingdom, Brazil, European Region) | https://www.facebook.com/legal/ai-terms | 2026-05-13 | OK (no Philippines variant listed) |
| Training / improvement by default | "The Meta Privacy Policy explains how we process personal information in the context of AIs, including how we use your interactions with AIs to personalize your experiences and ads, and improve AI at Meta." | https://www.facebook.com/legal/ai-terms | 2026-05-13 | OK |
| Training legal-basis row | "Develop and improve AI at Meta for Meta Products and for third parties." | https://www.facebook.com/privacy/policy/ (section "Why and how we process your information") | Effective July 23, 2026 | OK |
| WhatsApp wording | "Meta may use your prompts, the messages you share, and feedback to improve AI quality." | https://faq.whatsapp.com/2257017191175152 | undated (help article) | OK |
| Opt-out mechanism (objection, not a toggle) | "This includes the right to object to your interactions with features that are part of AI at Meta and the public information you've shared on Meta Products being used to develop and improve AI at Meta. You can submit an objection request through your Facebook, Instagram, or Meta account." | https://www.facebook.com/privacy/genai | undated (Privacy Center) | OK |
| Effect of objection | "If you submit an objection after a training run has started, we may still use your information for that training run, but we will not use it for future training." | https://www.facebook.com/privacy/genai | undated | OK |
| Region note on forms | "You may need to be logged into your account to see the appropriate forms for your region." | https://www.facebook.com/privacy/genai | undated | OK |
| Philippines rights (general) | "Under Philippines law you have the right to access, rectify, port and erase your data." ... "You also have the right to object to certain processing of your information when we rely on our legitimate interests." | https://www.facebook.com/privacy/policy/ ("Philippines Privacy Notice") | 2026-07-23 | OK |
| Can a Philippines user object to AI training specifically? | Not stated. The PH notice gives a general objection right; the AI objection page says the form depends on region. | (as above) | | UNVERIFIED (whether the AI objection form is offered in the Philippines; I did not log in to test) |
| Human review | "In some cases, Meta will review your interactions with AIs, including the content of your conversations with or messages to AIs, and this review may be automated or manual (human)." | https://www.facebook.com/legal/ai-terms | 2026-05-13 | OK |
| Human review (policy) | "We also use manual review to analyze content to train our algorithms to review content the same way a person would." | https://www.facebook.com/privacy/policy/ | 2026-07-23 | OK |
| Retention of AI chats | "When information is shared with AIs, the AIs will sometimes retain and use that information. Do not share information that you don't want the AIs to use and retain, such as information about sensitive topics." | https://www.facebook.com/legal/ai-terms | 2026-05-13 | OK |
| Retention (general) | "If you request that we delete your account or content, it may take up to 90 days to delete your information after we begin the account deletion process or receive a content deletion request." | https://www.facebook.com/privacy/policy/ | 2026-07-23 | OK |
| Training data retention | "We keep training data for as long as we need it on a case-by-case basis to ensure an AI model is operating appropriately, safely and efficiently." | https://www.facebook.com/privacy/genai | undated | OK |
| Deleting chats may not delete copy | "deleting individual messages, entire threads, or even your account may not delete our copy of your personal information" | https://www.facebook.com/legal/ai-terms | 2026-05-13 | OK |
| Role (controller) | "This Policy describes the information we, Meta Platforms, Inc., process to provide Meta Products" (no processor/DPA offered to consumers; "controller" word not used in what I read) | https://www.facebook.com/privacy/policy/ | 2026-07-23 | OK (role inferred) |
| Transfers / location | "We share the information we collect globally, both internally across our offices and data centers, and externally with our partners, measurement vendors, service providers and other third parties." | https://www.facebook.com/privacy/policy/ | 2026-07-23 | OK |
| Minimum age | "you cannot access AIs if you are under the age of 13 (or such greater age required in your country or territory)" | https://www.facebook.com/legal/ai-terms | 2026-05-13 | OK |
| Private Processing exception | "When you interact with AI chats that use Private Processing technology, Meta cannot read or access the messages you have shared" | https://www.facebook.com/legal/ai-terms | 2026-05-13 | OK |
| Free tier: still free, limits being tested | "Meta AI will still be free for everyday use." and "The core experience across our apps and Meta AI has always been free, and that's not changing." | https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/ | Sept 15, 2026 | UNVERIFIED (WebFetch extract) |
| Free-tier cap (help centre) | "If you reach your free daily usage limit, you can upgrade to a paid Meta One Core or Meta One Premium plan, or wait and try again later when your free limit refreshes." | https://www.meta.com/help/artificial-intelligence/1831790234178989/ | "Updated: a week ago" (relative; no absolute date) | OK |
| Paid vs free (usage) | "Meta One plans such as Meta One Core and Meta One Premium offer more usage than free for advanced AI features across Meta technologies, such as Meta AI, Facebook, Messenger and Instagram. Usage allowance increases as you upgrade plans." | https://www.meta.com/help/artificial-intelligence/1831790234178989/ | relative date | OK |
| Plans and prices | "Meta One Core ... $7.99/month ... More AI usage" ; "Meta One Premium ... $19.99/month ... Expanded AI usage" | https://www.meta.com/meta-one-plans/ | undated | OK |
| Availability caveat | "Meta One is currently in limited testing and isn't available everywhere yet." and "Meta One is not available in all regions." | https://www.meta.com/help/artificial-intelligence/1831790234178989/ ; https://www.meta.com/meta-one-plans/ | | OK (Philippines availability UNVERIFIED) |
| Do data terms differ free vs paid consumer? | No difference stated in the AI Terms, Privacy Policy or Meta One pages I read. Meta One page says subscribers "must agree to the Terms of Service" and the usual product terms. Meta Subscription Terms (facebook.com/legal/meta_subs_terms) not read. | https://www.meta.com/meta-one-plans/ | | UNVERIFIED (Meta Subscription Terms not read) |

### 1.2 Business / developer: Meta Model API (formerly Llama API pages), WhatsApp business, open weights

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Two tiers by model | "Contributor Models" and "Standard Models." (Services = Contributor Services or Standard Services by model) | https://dev.meta.ai/legal/terms-of-service | Last updated: December 2, 2026 | OK |
| Standard: no training, processor | "Meta will collect, use, process, and share such data as a "Service Provider" or "Processor" (each as defined in the MGPT) to you in relation to your use of the Services, and will not use Content submitted in a request to the Standard Services to train Meta Models." | https://dev.meta.ai/legal/terms-of-service (s5.1) | 2026-12-02 | OK |
| Sub-processors | "You authorize Meta to engage subprocessors included in the list located here, as may be updated by Meta from time to time." | same (s5.1) | 2026-12-02 | OK (list itself not read) |
| Contributor: training on content | "You agree that Meta may use your Content to train, develop, evaluate, and improve Meta's artificial intelligence models, products, and services." | same (s6.1) | 2026-12-02 | OK |
| Contributor: review without de-association | "Meta may use Content for evaluation, safety, abuse, quality, and policy review without first applying those steps" | same (s6.1) | 2026-12-02 | OK |
| Contributor mode is a price discount | "Contributor mode offers discounted pricing or more usage in exchange for permission to use your content ... to train future Meta models." | https://dev.meta.ai/docs/pricing-rate-limits | undated | OK |
| Standard mode | "In Standard mode, you pay standard prices and your content is not used to train Meta models." | https://dev.meta.ai/docs/pricing-rate-limits | undated | OK |
| Retention (API) | "Meta will retain your Content and Usage Data as needed: (i) to provide the Services under these Terms; (ii) to the extent necessary for compliance with applicable laws; ... (iv) when our systems flag data for a potential policy violation; and (v) for security, safety, abuse, and policy review and improvements." | https://dev.meta.ai/legal/terms-of-service (s4.4) | 2026-12-02 | OK |
| Human review (API) | "Meta may (i) monitor, including through automated or manual (human) review, your use of the Services to assess compliance with these Terms and applicable laws" | same (s10.3) | 2026-12-02 | OK |
| Minimum age | "You and your End Users must be at least 18 years of age to use the Services and Integrated Products" | same | 2026-12-02 | OK |
| Paid individual subscription defaults to training | "Muse Code subscriptions default to Contributor mode. In Contributor mode, you get more usage from your plan in exchange for letting Meta use your content to train future Meta models." | https://dev.meta.ai/docs/muse-code/subscriptions | undated | OK |
| Where the training toggle does not appear | "It doesn't appear if: You're using pay-as-you-go billing. Your account has Zero Data Retention (ZDR). Your organization manages the setting through its managed configuration." | same | undated | OK |
| Admin control | "Your organization manages the setting through its managed configuration. Contributor mode then stays off" | same | undated | OK (only admin control found; no SSO/SCIM/audit documentation read) |
| DPA | Terms reference "MGPT" (Meta's data processing terms) for Standard Services; MGPT document not read. | https://dev.meta.ai/legal/terms-of-service | | UNVERIFIED (MGPT text not read) |
| Legacy Llama API data commitments | Old URL `llama.developer.meta.com/docs/trust/data-commitments/` redirects to dev.meta.ai and the new path returns "This page isn't available." Internet Archive not reachable from this tool. A search snippet claimed prompts are excluded from training; secondary only. | https://llama.developer.meta.com/docs/trust/data-commitments/ | | UNVERIFIED (omitted) |
| WhatsApp Cloud API role | Search snippet: "Meta acts as a data processor/service provider on behalf of the business" (developers.facebook.com WhatsApp data-privacy page) | https://developers.facebook.com/documentation/business-messaging/whatsapp/data-privacy-and-security/ | | UNVERIFIED (search snippet only, page not read) |
| Meta Business Agent chats | Search snippet: chats with an AI agent are collected "to improve AI at Meta" | https://faq.whatsapp.com/291930066973116 | | UNVERIFIED (search snippet only) |
| Open weights: Llama 4 licence | "Llama 4 Version Effective Date: April 5, 2025" ; "You are granted a non-exclusive, worldwide, non-transferable and royalty- free limited license." ; 700 million monthly active users clause requires a licence from Meta above that threshold. | https://dev.meta.ai/llama/llama4/license/ (redirected from llama.com) | 2025-04-05 | UNVERIFIED (WebFetch extract) |
| Open weights: Muse Spark Open | "Today, we're releasing the weights for Muse Spark Open, the most capable US open-weight model to date." Licence: "Muse Model License". | https://research.meta.ai/blog/muse-spark-open | Oct 15, 2026 | UNVERIFIED (WebFetch extract) |

Self-hosting note: with open weights (Llama 4 licence; Muse Spark Open) an institution can run the model on its own infrastructure, so prompts need never reach Meta. Meta, not a hosted service, is then no party to the data flow. Licence terms (700M MAU clause) are not a data-protection feature.

### 1.3 Does the assumption hold? (Meta)

(a) Qualified, mostly supported. Meta states a free daily usage limit and a paid Meta One Core/Premium plan with "more usage than free" for advanced image/video AI, while the newsroom says "Meta AI will still be free for everyday use" (rows 1.1 "Free-tier cap", "Paid vs free"). So the step-down is a usage cap on compute-heavy features, not an absence of the assistant; Meta One is "in limited testing" and not available everywhere (Philippines availability UNVERIFIED), and the numeric limits are not published. (b) Contradicted for the consumer/business pair as framed, and partly inverted inside the business class. Meta's Standard API terms give processor status and "will not use Content ... to train Meta Models" (row 1.2), which is stronger than the consumer terms (training by default, objection-based opt-out, human review, deletion not guaranteed). But the same business API offers Contributor mode, where a cheaper price is the trade for training, and the paid Muse Code subscription "default[s] to Contributor mode". So paid does not imply protected; the protection is a setting or a price tier, not the account class.

Surprises: Meta's "Llama API" pages now redirect to a "Meta Model API" built around Muse models; the Meta AI assistant has no enterprise class at all; the consumer opt-out is an objection request (and a training run already under way may still use the data), not a switch; the Meta Model API Terms were updated two days before reading (2026-12-02).

---

## 2. SpaceXSI (Grok; formerly xAI)

Regional version read: the single global English version on spacexsi.com. No Philippines variant. Europe has an addendum/terms; the Philippines is not mentioned in any SpaceXSI legal page I read (the Grok help "Regions" page was read only via WebFetch and did not mention the Philippines).

Class split exists: **Consumer** (Terms of Service - Consumer, Privacy Policy, Consumer FAQ) and **Enterprise** (Terms of Service - Enterprise, DPA, Enterprise FAQ). Also in the index: Government, Startups, Grok for Startups Program Terms, X-subscription and bundled-subscription terms. No education-specific product or terms found.

### 2.1 Consumer: Grok free and paid plans

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Training: default and control | "We may use your content and interactions with Grok (e.g., prompts, searches, and other materials you submit) along with Grok's responses to train our models." ... "You control whether your data is used for training Grok." | https://spacexsi.com/legal/faq | May 12, 2025 (page date) | OK |
| Opt-out mechanism | "Mobile app: go to Settings, Data Controls, and select or deselect "Improve the model."" (web: Settings, Data, "Improve the Model") | https://spacexsi.com/legal/faq | 2025-05-12 | OK |
| Default state (opt-in vs opt-out) | Not stated in the documents. Text says users "can select whether or not" content is used. | https://spacexsi.com/legal/terms-of-service | 2026-10-27 | UNVERIFIED (default setting value not documented; verify in the app) |
| Opt-out is prospective | "Once you select that your data should not be used for training, your new conversations will not be used to train our models." | https://spacexsi.com/legal/faq | 2025-05-12 | OK |
| Feedback survives opt-out | "even if you opt out of model training, when you subsequently decide to voluntarily provide feedback, that feedback may be used for training purposes." | same | 2025-05-12 | OK |
| Logged-out use | "in some regions (excluding the EU/UK), when you use Grok without logging in, you won't have the option to opt out of model training." | same | 2025-05-12 | OK (applies to the Philippines by exclusion; not named) |
| Private Chat | "When using Private Chat, where available, your content and interactions are not used for model training." | same | 2025-05-12 | OK |
| Licence to user content | "you grant an irrevocable, perpetual, transferable, sublicensable, royalty-free, and worldwide right to SpaceXSI to use, copy, store, modify, process, adapt, transmit, distribute, reproduce, publish, upload, download, display in public forums" | https://spacexsi.com/legal/terms-of-service (s4) | 2026-10-27 | OK |
| Human review | "A limited number of our authorized personnel may review your conversations with Grok for specific business purposes, including improving model performance, investigating security incidents and potential misuse of our services, and complying with our legal obligations." | https://spacexsi.com/legal/faq | 2025-05-12 | OK |
| Retention | "if you choose to delete any or all of your conversations or if you choose to delete your account, we will delete the data within 30 days unless it is necessary to retain the data for legal, compliance, or safety purposes." | https://spacexsi.com/legal/privacy-policy | 2026-10-27 | OK |
| Private Chat retention | "when Private Chat is turned on ... your conversations will be deleted from SpaceXSI systems within 30 days" | same | 2026-10-27 | OK |
| Role | Privacy policy is the entity's own ("we"); "This Privacy Policy does not apply to data that we process on behalf of customers of our business offerings, such as the SpaceXSI API". No DPA for consumers. | https://spacexsi.com/legal/privacy-policy | 2026-10-27 | OK (controller role inferred) |
| Transfers | "your personal information will be transferred to, and/or processed in, the United States." | https://spacexsi.com/legal/terms-of-service (s7) | 2026-10-27 | OK |
| Minimum age | "You must be at least 13 years old or the minimum age required in your country to use the Service" ; ages 13-17 "must have your parent or legal guardian's permission" | https://spacexsi.com/legal/terms-of-service (s2) | 2026-10-27 | OK |
| Interaction with X | "your use of X (previously Twitter), including use of Grok on the X platform, is governed by the X Privacy Policy and X Terms, not this SpaceXSI Privacy Policy." | https://spacexsi.com/legal/privacy-policy | 2026-10-27 | OK |
| X login brings X data | "if you use your existing X credentials to log into a SpaceXSI mobile app or website, you may choose to direct X to share ... your X public profile ..., your date of birth, whether you are subscribed to X Premium, and your Grok on X conversation history." | same | 2026-10-27 | OK |
| X data personalisation toggle | "Personalize Grok using X" (Settings, Data Controls) | https://spacexsi.com/legal/faq | 2025-05-12 | OK |
| Grok on X opt-out | "If you are accessing Grok in X, to opt-out of training for Grok, please see the X Help Center for instructions." | same | 2025-05-12 | OK (X Help Center not read) |
| Do data terms differ free vs paid consumer? | The Consumer FAQ and Terms make no free/paid distinction in training, review or retention; one toggle for all logged-in users. | https://spacexsi.com/legal/faq | | OK (absence of difference) |
| Free plan | "Free ... Limited ... Limited Chat requests ... Limited Grok Build agent requests" | https://grok.com/pricing | undated | OK |
| Free vs paid usage | Table "Usage": Free "Limited", Plus "Basic", Premium "4x Plus", Super "15x Plus", Ultra "50x Plus" | https://grok.com/pricing | undated | OK |
| Free vs paid features | Image generation: Free "Limited", paid "Included". Video generation: Free "Not included", Plus "Not included", Premium and up "Included". Grok API access: Free "Not included". Chat: Free "Limited". | https://grok.com/pricing (compare table) | undated | OK |
| Prices | Premium "$30"/month, Super "$100"/month, Ultra "$200"/month (Plus price not shown in the text I read) | https://grok.com/pricing | undated | OK |
| Model access by tier | Premium lists "Latest Grok models"; Super adds "Higher usage limits", "Faster responses at peak times"; Ultra adds "Priority access at peak times" | https://grok.com/pricing | undated | OK |
| Usage-limit mechanics | "every paid plan includes one weekly pool" ; "Third-party models aren't included." | https://grok.com/help/models-and-usage/usage-limits | undated | UNVERIFIED (WebFetch extract) |
| Philippines availability of plans | Not stated. Terms: "Depending on your location, limited free access and paid subscription plans with full features of Grok unlocked are available." | https://spacexsi.com/legal/faq | 2025-05-12 | OK (Philippines specifically UNVERIFIED) |
| Rate limits at vendor's discretion | "At our sole discretion, we may implement rate limitations to accommodate system resources or usage needs." | https://spacexsi.com/legal/terms-of-service | 2026-10-27 | OK |

### 2.2 Enterprise / business: Grok Enterprise terms, API, DPA

| Fact | Verbatim quote | URL | Doc date | Status |
|---|---|---|---|---|
| Scope and age | "enterprise (business) users of the SpaceXSI API and related SpaceXSI Services (including Grok) who are at least 18 years old" ; FAQ: "You must be 18 years old or older to use the SpaceXSI API." | https://spacexsi.com/legal/terms-of-service-enterprise ; https://spacexsi.com/legal/faq-enterprise | Last Updated: October 27, 2026 ; FAQ Feb 25, 2025 | OK |
| Training | "SpaceXSI will not use any User Content to train any foundation models, large language models, or other artificial intelligence systems or to develop any new products, services, or features, subject to disclosures to Customer and Customer-controlled user settings." | https://spacexsi.com/legal/terms-of-service-enterprise (s3.1) | 2026-10-27 | OK |
| Training exception (credits) | "In some instances we may offer free credits in exchange for you agreeing to permit us to train on your business data." | https://spacexsi.com/legal/faq-enterprise | 2025-02-25 | OK |
| Human review | "A limited number of authorized SpaceXSI personnel may review your data when legally required, such as investigating security incidents and potential misuse of our services." | https://spacexsi.com/legal/faq-enterprise | 2025-02-25 | OK |
| Retention | "All User Content will be automatically and permanently deleted no later than 30 days after the end of the interaction or session in which it was submitted unless a different retention period is: (a) explicitly agreed ..." (exceptions: law; safety, security, compliance, moderation, abuse prevention) | https://spacexsi.com/legal/terms-of-service-enterprise (s3.4) | 2026-10-27 | OK |
| Zero Data Retention | "when and to the extent Customer elects to use ZDR, User Content will exist in SpaceXSI systems only transiently ... one hour after completion of the applicable inference request" | same | 2026-10-27 | OK |
| De-identified data | "Except when Customer elects to use SpaceXSI's Zero Data Retention-enabled APIs ..., SpaceXSI may create and use, for any lawful purpose, de-identified and/or aggregated data derived from Customer's use of the Services" | same (s3.3) | 2026-10-27 | OK |
| Role and DPA | "SpaceXSI will process such data as a processor on Customer's behalf, and SpaceXSI's Data Processing Addendum ... shall automatically apply." ; DPA: "SpaceXSI is a processor and you are a controller or processor of Personal Data" | same (s11.1) ; https://spacexsi.com/legal/data-processing-addendum | ToS 2026-10-27 ; DPA "Effective: September 22, 2026 (previous version)" | OK |
| Personal data must go through ZDR | "Customer represents and warrants that it will not intentionally submit ... any Personal Data to the Services except through SpaceXSI's ZDR-Enabled API." ; DPA: "SpaceXSI requires that Customer does not submit Personal Data to SpaceXSI's non-ZDR Services." | same (s11.2) ; DPA | 2026-10-27 ; 2026-09-22 | OK |
| Sub-processors | "SpaceXSI will notify you if we add or replace Subprocessors at least fifteen (15) days before such changes take effect." Termination is the "sole and exclusive remedy" for an objection. Sub-processor list names AWS, Google Cloud, Cloudflare, Oracle, Stripe, etc., all "US" plus a UK subsidiary. | https://spacexsi.com/legal/data-processing-addendum ; https://spacexsi.com/legal/subprocessor-list | 2026-09-22 ; list undated | OK (DPA) ; UNVERIFIED (list, WebFetch extract) |
| Transfers / location | "SpaceXSI may transfer and process Personal Data on a global basis outside Europe as necessary to provide the Services, including in the United States and other countries" ; EU SCCs Module Two/Three incorporated | https://spacexsi.com/legal/data-processing-addendum | 2026-09-22 | OK |
| Security | "AES-256 encryption for data at rest and TLS 1.3 for data in transit" ; "SpaceXSI has adopted the NIST 800-171 Rev.3 framework" ; incident notice "no later than 48 hours" | same (Appendix 2, s5) | 2026-09-22 | OK |
| Admin controls | "SSO, SCIM, retention and audit logs in the admin console." ; "Retention you set, no training on your data, and encryption keys you hold." | https://grok.com/enterprise | undated | OK |
| Data residency | "US-only data residency" for enterprise customers | https://grok.com/help/security-and-privacy/regions | undated | UNVERIFIED (WebFetch extract); the pricing page lists "Data residency: Control where your data lives." |
| Enterprise pricing/limits | "Custom rate limits", "SSO & SCIM", "Data residency", "Volume pricing" (contact sales; no prices published) | https://grok.com/pricing | undated | OK |
| Employer-linked consumer accounts | "If you use an email address associated with your employer or other organization, your account may be linked to that organization's Grok Enterprise subscription. In such cases, the organization's administrator may access, monitor and control your account" | https://spacexsi.com/legal/terms-of-service (s2) | 2026-10-27 | OK |
| Grok Build (Cursor-derived) individual plans | "If you are on an individual plan, the DPA does not apply; your data handling follows the Privacy Policy." ; "Privacy Mode is on by default for Enterprise teams." | https://grok.com/help/security-and-privacy/privacy | undated | OK |
| Enterprise liability and venue | "...the state and federal courts located in Wichita County, Texas shall have exclusive jurisdiction" ; class-action waiver | https://spacexsi.com/legal/terms-of-service-enterprise | 2026-10-27 | OK |

### 2.3 Does the assumption hold? (SpaceXSI / Grok)

(a) Supported. grok.com/pricing shows Free as "Limited" usage with "Limited" chat and image generation, "Not included" video generation and API access, against "4x", "15x" and "50x" Plus usage on the paid tiers, plus "Latest Grok models" and peak-time priority on higher tiers (rows 2.1 "Free vs paid usage", "Free vs paid features"). The Terms also reserve vendor-discretion rate limits. The size of the free limit is not quantified (help-page extract is UNVERIFIED). Philippines availability of each plan is not documented.

(b) Supported on the face of the documents, with caveats. Consumer terms licence content broadly ("irrevocable, perpetual ... sublicensable"), allow training under a user toggle (default unspecified), allow staff review "for improving model performance", and give no DPA. The Enterprise terms say SpaceXSI "will not use any User Content to train", make SpaceXSI a processor under a DPA, set 30-day deletion and offer ZDR (rows 2.1 vs 2.2). Caveats: (1) within consumer, free and paid get identical data terms, so a paid consumer plan buys no extra privacy; (2) enterprise protection has carve-outs: free credits "in exchange for ... train on your business data", "Customer-controlled user settings", de-identified aggregate use unless ZDR, and Grok Build individual plans fall outside the DPA; (3) Enterprise terms and the DPA require personal data to go through the ZDR API only, which narrows the practical use (an institution cannot place student personal data in non-ZDR enterprise services under these terms).

Surprises: x.ai now redirects to spacexsi.com and the legal entity is "SpaceX Super Intelligence LLC", but the rename is not announced on any page found, and several documents carry "(previous version)" beside their date (privacy policy and consumer terms dated October 27, 2026; DPA dated September 22, 2026), which suggests a newer version may exist that I could not locate; the Consumer FAQ page is dated May 12, 2025 yet is linked as current; the consumer terms add a class-action waiver extending to "any X, Cursor, or SpaceX entity".

---

## 3. Cross-vendor read for the model assumption

- Half (a) holds for both vendors (usage caps and feature gating on free), but neither publishes numeric free limits in the documents I could read. Meta's paid plans (Meta One) are "in limited testing".
- Half (b) holds as a general contrast for SpaceXSI (enterprise: no training, DPA, ZDR; consumer: training toggle, no DPA). For Meta it holds only between the consumer assistant and the Standard-mode API; Meta has no enterprise version of Meta AI, and the API itself sells a cheaper training-permitting mode.
- Better formulation for the simulator: "data protection depends on contract class (processor terms with a DPA, or an opt-out setting) and not on whether the plan is paid; free vs paid consumer tiers have the same data terms at both vendors."

## 4. Limits of this verification

- Not read: Meta Subscription Terms, Meta MGPT (data processing terms), Meta Model API sub-processor list, WhatsApp Business Agent terms, X Help Center, SpaceXSI Bundled Subscription Terms, Grok Government terms. Internet Archive unreachable from this tool.
- WebFetch-extracted rows are labelled UNVERIFIED because a summariser, not I, read the raw text.
- Philippines-specific applicability of the Meta AI objection form and of Meta One / Grok plans is not confirmed.
- Meta help-center "Updated: a week ago" is a relative date; no absolute date shown.
