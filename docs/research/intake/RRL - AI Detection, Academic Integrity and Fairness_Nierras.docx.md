**Review of Related Literature**

**AI Detection, Academic Integrity, and Fairness in the Age of Generative AI**

> **Corrected 2026-12-04** against the primary sources, per `docs/research/reviews/nierras-ai-detection.md`
> (verdicts and evidence for every change). The raw version is in git history (commit `cf0555c`).
> Claims marked ***(Assumption)*** have no source yet; the model must label them as assumptions.

# **1\. Introduction**

Since the public release of ChatGPT in late 2022, universities have faced pressure to protect academic integrity while generative AI (GenAI) tools became available to every student. One of the fastest institutional responses was the adoption of AI-text detectors, software that estimates whether a piece of writing was produced by a large language model. Commercial plagiarism vendors such as Turnitin added AI-writing indicators to tools that many universities already licensed, which meant that detection could be switched on at scale almost overnight.

This review examines the literature on whether such detectors are accurate, whether their errors fall fairly across student groups, what due-process and privacy issues they raise, and how universities and policy bodies have responded. The review is organized into seven themes: (1) detector accuracy and reliability, (2) evasion and the theoretical limits of detection, (3) bias and fairness, (4) false accusations and due process, (5) institutional responses and assessment redesign, (6) privacy and data governance, and (7) professional ethics. It closes with a synthesis that identifies the research gap and maps the evidence onto the rules of the group's ethics simulator.

# **2\. Accuracy and Reliability of AI-Text Detectors**

A widely cited systematic evaluation is by Weber-Wulff et al. (2023), who tested 14 detection tools (12 publicly available tools plus two commercial systems, Turnitin and PlagiarismCheck) on human-written, machine-translated, AI-generated, and AI-generated-then-edited texts. They found the tools "neither accurate nor reliable (all scored below 80% of accuracy and only 5 over 70%)" (Discussion). The tools produced both false positives (human work labelled as AI) and false negatives (AI work labelled as human), with a main bias towards classifying AI output as human-written. The authors conclude "that the systems we tested should not be used in academic settings" (Conclusion) (Weber-Wulff et al., 2023).

The developer of ChatGPT reached a similar conclusion about its own product. OpenAI (2023) released an AI classifier in January 2023, reporting that on its challenge set it correctly identified only 26% of AI-written text and incorrectly labelled human-written text as AI-written 9% of the time. An update at the top of the same page reads: "As of July 20, 2023, the AI classifier is no longer available due to its low rate of accuracy" (OpenAI, 2023).

Vendors report much lower error rates. Turnitin stated that its document-level false-positive rate is "less than 1% for documents with 20% or more AI writing", and that its sentence-level false-positive rate is "around 4%". Turnitin also reported that 54% of false-positive sentences sit right next to actual AI writing (Chechitelli, 14 June 2023). The post gives no rate for documents under the 20% threshold ***(the critics' point; no critic is cited)***, and that a small percentage becomes a large absolute number at institutional scale. Vanderbilt University, for example, noted that a 1% false-positive rate applied to the roughly 75,000 papers it submitted in 2022 would mean "around 750" papers could have been incorrectly labelled as AI-written (Coley, 2023).

Perkins et al. (2024) tested six GenAI detectors on 805 samples and found a low baseline: mean accuracy on unaltered AI text was only 39.5%, and only 67% of tests on the human-written control samples were accurate. They concluded that, because of their limited accuracy and the risk of false accusations, detectors cannot currently be recommended for deciding academic integrity violations, although they may still support learning when used non-punitively.

# **3\. Evasion and the Theoretical Limits of Detection**

Even where detectors perform reasonably on raw AI output, simple modifications defeat them. Weber-Wulff et al. (2023) concluded that paraphrasing tools and machine translation make the systems easy to game. Perkins et al. (2024) tested detectors against AI text that had been modified with simple evasion ("adversarial") techniques and found that accuracy fell by a further 17.4 percentage points.

Sadasivan et al. (2023) provide a theoretical explanation. They show that recursive paraphrasing "can significantly reduce detection rates" of watermarking, neural-network, zero-shot, and retrieval-based detectors, while it "only slightly degrades text quality in many cases" (in one setting, a watermark's detection rate fell from 99.3% to 9.7%). Their theorem links the best possible detector's performance (AUROC) to how different human and AI text are: as AI text becomes more like human text, even the best possible detector becomes unreliable (published in *Transactions on Machine Learning Research*; arXiv v4, 2025). In other words, detector reliability is expected to get worse, not better, as GenAI improves.

The practical implication for integrity policy is that detection mostly catches students who use AI unskillfully and misses those who deliberately disguise it ***(Assumption, inferred from the evasion results above)***. Any deterrent effect therefore comes with a fairness cost: the burden falls on honest students who are falsely flagged and on students who use AI naively, not on determined cheaters.

# **4\. Bias and Fairness**

The strongest fairness evidence comes from Liang et al. (2023), published in *Patterns*. They tested seven widely used GPT detectors on TOEFL essays written by non-native English speakers and on essays by U.S. eighth-graders. The detectors were near-perfect on the U.S. essays but misclassified an average of 61.22% of the TOEFL essays as AI-generated (a pilot study of 91 TOEFL and 88 U.S. essays; Turnitin was not tested). The authors trace the bias to perplexity-based scoring. Writers with a more limited vocabulary and simpler sentence structures produce "low-perplexity" text that resembles machine output. Ironically, prompting ChatGPT to "enhance the word choices" of the non-native essays cut the average false-positive rate from 61.22% to 11.77%, which means a student could avoid being flagged by using AI.

This result is directly relevant to the Philippines, where English is an official language of instruction alongside Filipino (1987 Constitution, Art. XIV, Sec. 7) and many university students write academic English as a second or third language (Gustilo, 2016, describes Filipino college writers as ESL students). A small 2026 test on ten authentic essays from a Philippine state university found that ZeroGPT and Copyleaks each flagged half of them as AI-generated (Bendo, 2026, Sec. 4.1, Table 2); the sample is too small to generalize, but it is consistent with Liang et al. Weber-Wulff et al. (2023) add a related finding. Accuracy on original human-written texts was 96%, but it dropped by 20% for human texts written in other languages and machine-translated into English. Students who draft in Filipino or a regional language and then machine-translate may therefore face greater risk ***(Assumption, extrapolated; the study did not test Philippine languages)***.

Fairness concerns extend beyond language. In a nationally representative U.S. survey of 1,045 teens aged 13 to 18 and their parents (Ipsos, 15 March to 20 April 2024), Common Sense Media found that Black teens were more than twice as likely as White or Latino teens to report that a teacher had flagged their work as AI-generated when it was not (20% vs. 7% and 10%; 10% of all teens) (Madden et al., 2024, p. 9). These are teens' own reports, not an audit of detector output. Perkins et al. (2024) likewise warn that high false-positive rates, especially for non-native English speakers, raise inclusivity concerns.

# **5\. False Accusations and Due Process**

A key distinction in the literature is between *evidence* and *suspicion*. Text-matching (plagiarism) software shows the matching source, so a student can see and contest the evidence. AI detectors produce only a probability score with no source that can be verified. Weber-Wulff et al. (2023) emphasize this point: with text-matching software "at least it is possible to provide evidence of potential misconduct", but not with AI detectors (Conclusion). A student accused on the basis of a detector score therefore has little to rebut except their own testimony, drafts, or version history.

For this reason, guidance consistently places detectors in an advisory role, subordinate to human judgment. In the Philippines, CHED Memorandum Order No. 21, s. 2026 provides that detection tools, where used, "shall not be the sole basis" for a finding (Sec. 9(2)); Ateneo's guidelines say integrity processes "should not depend fully on GenAI detection technologies" (Part V). Vanderbilt concluded: "we do not believe that AI detection software is an effective tool that should be used" (Coley, 2023). Perkins et al. (2024) similarly suggest that detectors be used, if at all, in non-punitive ways that support learning. UNESCO's guidance also stresses protecting human agency in educational uses of AI (Miao & Holmes, 2023, Sec. 4.2, p. 24).

The harms of a false accusation are significant: grade penalties, disciplinary records, stress, and loss of trust between students and faculty ***(Assumption; no source here measures these harms)***. Because these harms fall disproportionately on the groups identified in Section 4, a policy that treats detector output as sufficient evidence turns a statistical bias into an institutional injustice.

# **6\. Institutional Responses and Assessment Redesign**

Several universities disabled AI detection after evaluating it. Vanderbilt University announced on 16 August 2023 that it was disabling Turnitin's AI detector, citing the tool's lack of transparency, evidence of bias against non-native English writers, and student-data privacy (Coley, 2023). Oregon State University disabled it on 13 September 2023, citing frequent false positives, a "disproportionate impact on non-native English speakers" and Turnitin's undocumented methodology (Oregon State University, 2023). The University of British Columbia never enabled the feature, and in August 2023 affirmed that it "will not centrally install any AI-detection tool at this time" (University of British Columbia, 2023). The University of Pittsburgh's Teaching Center concluded that "current AI detection software is not yet reliable enough to be deployed without a substantial risk of false positives" and states that it "has disabled the AI-detection tool in Turnitin" (University of Pittsburgh, 2026). Later decisions add cost to reliability: the University of Waterloo discontinued the feature as of September 2025 because, "given the expense of the tool in U.S. dollars, unreliability, and bias", its costs "outweigh the benefits" (University of Waterloo, 2025), and Curtin University in Australia disabled it across all campuses from 1 January 2026 (Curtin University, 2025). Not every switch-off lasted: DePaul University turned AI detection off "for all DePaul Turnitin accounts" on 28 September 2023, then decided "to turn the tool back on in January 2024" (DePaul University, n.d.).

Rather than relying on detection, policy literature recommends redesigning assessment. Australia's higher-education regulator TEQSA published *Assessment Reform for the Age of Artificial Intelligence* (Lodge et al., November 2023), which sets out guiding principles and propositions and states that it "is not intended to be prescriptive". It favours "a systemic/programmatic approach to assessment" over relying on individual tasks. The work was one of three winners of the 2024 Tracey Bretag Prize for Academic Integrity (TEQSA, 2024). TEQSA's 2025 follow-up, *Enacting Assessment Reform in a Time of Artificial Intelligence*, states that detecting GenAI use "with certainty ... is, at this point, all but impossible" and that institutions should redesign assessment "rather than investing primarily in detection mechanisms" (pp. 2-3) (Tertiary Education Quality and Standards Agency \[TEQSA\], 2025). It states that the 2023 principles "remain central to addressing gen AI risks for the assurance of learning" (p. 2) and restates the call for "security at meaningful points across a program to inform decisions about progression and completion" (p. 3).

At the policy level, UNESCO's *Guidance for Generative AI in Education and Research* (Miao & Holmes, 2023\) asks institutions to validate GenAI tools for ethical and pedagogical appropriateness (Sec. 4.3, p. 25), recommends that governments regulate to protect data privacy (p. 18), and assesses risks to human agency, inclusion, equity, and gender equality. Clear institutional rules are still often missing. In the Common Sense Media survey, about six in ten teens said their school either had no rules on GenAI use or that they were not sure, and 83% of parents said schools had not communicated with families about GenAI (Madden et al., 2024; Common Sense Media press release, 18 September 2024).

# **7\. Privacy and Data Governance**

AI detection usually requires sending student work to a third-party vendor. Vanderbilt raised "real privacy concerns about taking student data and entering it into a detector that is managed by a separate company with unknown privacy and data usage policies" (Coley, 2023). In Turnitin's assignment settings, the standard paper repository stores submissions "in the global Turnitin repository"; instructors can instead choose an institution-only repository or "Do not store the submitted papers" (Turnitin, n.d.). Turnitin's administrator guide shows that the institution decides which of these options instructors see: it can limit them to the standard repository or none, offer the standard or institutional repository, or "Submit all papers to the standard repository" for the whole account (Turnitin, 2026). Turnitin's 2021 guide for its Blackboard integration stated that "Standard Repository is the default option and will include submitted papers into the Turnitin database" (Turnitin, 2021); the current guides do not restate a default. The same page states that "AI writing detection is enabled by default", so it runs unless an administrator turns it off (Turnitin, 2026).

In the Philippines, the Data Privacy Act of 2012 (Republic Act No. 10173\) and its implementing rules apply to universities as personal information controllers. Under the Act and its implementing rules, students as data subjects have the rights to be informed, to object, to access, to rectification, to erasure or blocking, and to damages (IRR Sec. 34), and to data portability (IRR Sec. 36); the National Privacy Commission adjudicates complaints (IRR Sec. 9(e)) (Republic Act No. 10173, 2012; National Privacy Commission, 2016, as amended). A university that uploads all student submissions to a detector without notice, a lawful basis, and appropriate retention limits may therefore create legal as well as ethical exposure. NPC Advisory 2024-04 also applies to AI systems that process personal data: transparency (Sec. 2(A)), accountability including outsourcing (Sec. 2(B)), and human intervention and the right to contest (Sec. 2(B)(2)(a)).

# **8\. Professional and Ethical Frameworks**

The ACM Code of Ethics and Professional Conduct (Association for Computing Machinery \[ACM\], 2018\) provides a professional lens. Principle 1.4, which asks computing professionals to be fair and take action not to discriminate (ACM, 2018, Principle 1.4), applies to the documented bias against non-native writers. Principle 1.6, respect for privacy (ACM, 2018, Principle 1.6), applies to vendor data retention. Principle 2.5, which calls for comprehensive and thorough evaluations of computer systems and their risks (ACM, 2018, Principle 2.5), applies to the gap between vendor-reported and independently measured accuracy. From a consequentialist view, the harm of false accusations must be weighed against the deterrent benefit. From a deontological view, punishing students on evidence they cannot examine violates their right to fair treatment and due process.

# **9\. Synthesis and Research Gap**

Across independent studies, three findings are consistent. First, AI-text detectors are not accurate enough to serve as sole evidence of misconduct. Second, they are easily evaded by paraphrasing and machine translation. Third, their errors fall disproportionately on non-native English writers and other marginalized groups. Institutions and policy bodies have responded by disabling detectors, requiring human judgment rather than detector scores, and redesigning assessment.

Two gaps remain. First, this review found no published studies that measure detector bias for Filipino students or for writing in Philippine English, despite this population's high exposure to the non-native bias documented by Liang et al. (2023). Second, the cost, energy, and faculty-workload implications of institution-wide detection versus assessment redesign (the *sustainability* dimension) are rarely quantified. The group's simulator therefore treats these relationships as reasoned assumptions with hypothetical weights rather than measured effects, and labels them as such.

# **10\. Mapping the Literature to Simulator Rules**

The table below shows how the reviewed evidence supports the IF–THEN–BECAUSE rules of the ethics simulator. Weights are hypothetical and are explained on the "How the Model Works" page.

| IF (decision) | THEN (indicator) | BECAUSE (evidence) | Source |
| :---- | :---- | :---- | :---- |
| Detector role \= sole evidence for sanctions | Equity ↓, Trust ↓, Governance ↓ | Detectors are below 80% accurate and give no verifiable evidence a student can contest; CMO 21 says detector results "shall not be the sole basis". | Weber-Wulff et al. (2023); CHED CMO 21 (2026) Sec. 9(2) |
| Flag threshold \= strict | Equity ↓ (non-native writers flagged more) | Seven detectors misclassified an average of 61.22% of TOEFL essays as AI because simpler, low-perplexity writing resembles machine text (pilot study; Turnitin not tested). That a stricter threshold flags more of them is ***(Assumption)***: thresholds were not varied. | Liang et al. (2023) |
| Due process \= human review \+ appeal with drafts | Governance ↑, Trust ↑, Sustainability ↓ (workload) | Detector scores give no verifiable evidence, so human judgment must decide; reviews take faculty time. | Weber-Wulff et al. (2023); Perkins et al. (2024); CHED CMO 21 (2026) Sec. 9(2); NPC Advisory 2024-04 Sec. 2(B)(2)(a) |
| Detection relied on for integrity | Integrity gain is small | Paraphrasing and simple edits defeat detectors, and the theoretical limits tighten as models improve. | Sadasivan et al. (2023); Perkins et al. (2024) |
| GenAI policy \= allowed with disclosure | Trust ↑; value of detection ↓ | Many students do not know what the rules are; a clear, permitted-with-disclosure rule reduces ambiguity (reasoned assumption). | Madden et al. (2024) |
| Assessment design \= redesigned (in-class, oral, process) | Integrity ↑, Sustainability ↓ (workload) | Program-level assessment reform, with security at meaningful points, assures learning without relying on detectors. | Lodge et al. (2023); TEQSA (2025) |
| Data handling \= vendor retains papers | Privacy ↓, Governance ↓ | Students have data-subject rights (IRR Secs. 34, 36), and the standard repository stores papers in Turnitin's global repository for future matching. | RA 10173 (2012) and IRR; Turnitin (n.d.); Coley (2023) |
| Interaction: Threshold × Detector role | Equity harm is large only when detector \= sole evidence | Human review absorbs false positives before they become sanctions. | Weber-Wulff et al. (2023); Coley (2023) |

# **11\. Notes on Source Verification**

**Review 2026-12-04:** each source was opened and checked against the original; see `docs/research/reviews/nierras-ai-detection.md`. (The raw note said every source had been checked through web search.) Before final submission, the group should still:

* Open each source and confirm that any figure quoted on the website matches the original.

* Quote Weber-Wulff et al. (2023) from the published journal article, not the earlier arXiv preprint.

* **AI-use declaration:** this review was drafted with the help of an AI assistant (Claude), and sources were located through web search. Record this, and how the group verified each source, on the website's References and AI Use page.

# **References**

Association for Computing Machinery. (2018). *ACM code of ethics and professional conduct*. https\://www\.acm.org/code-of-ethics

Ateneo de Manila University. (2025). *Guidelines on the responsible use of GenAI in higher education*. https\://www\.ateneo.edu/document/memorandum/2025/01/13/genai-policy-higher-education-he-memoy303 (verbatim transcription in `docs/research/intake/GenAI in Higher Education - Ateneo de Manila.md`)

Commission on Higher Education. (2026). *CHED Memorandum Order No. 21, s. 2026: Policies, standards and guidelines for the framework on AI in higher education*. https\://cms-cdn.e.gov.ph/CHED/pdf/2026-CMO-21\_Framework-on-AI-in-Higher-Education.pdf

Common Sense Media. (2024, September 18). *New report shows students are embracing artificial intelligence despite lack of parent awareness and school guidance* \[Press release\]. https\://about.commonsensemedia.org/press-room/press-releases/new-report-shows-students-are-embracing-artificial-intelligence-despite-lack-of-parent-awareness-and

Bendo, M. C. D. (2026). False positives in AI writing detection: A small-scale empirical study using authentic Filipino student essays. *ASEAN Journal of Open and Distance Learning, 18*(1), 12–19. https\://ajodl.oum.edu.my/wp-content/uploads/2026/04/02.-False-Positives-in-AI-Writing-Detection.pdf

Chechitelli, A. (2023, June 14). *Understanding the false positive rate for sentences of our AI writing detection capability*. Turnitin. https\://www\.turnitin.ca/blog/understanding-the-false-positive-rate-for-sentences-of-our-ai-writing-detection-capability

Coley, M. (2023, August 16). *Guidance on AI detection and why we're disabling Turnitin's AI detector*. Vanderbilt University. https\://www\.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/

Curtin University. (2025, September 4). *Update on Turnitin AI-detection tool*. https\://www\.curtin.edu.au/news/oasis-news/update-on-turnitin-ai-detection-tool/

DePaul University. (n.d.). *AI detectors*. Teaching Commons. https\://resources.depaul.edu/teaching-commons/teaching-guides/technology/artificial-intelligence/Pages/ai-detectors.aspx

Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. *Patterns, 4*(7), Article 100779\. https\://doi.org/10.1016/j.patter.2023.100779 (open copy: arXiv:2304.02819)

Gustilo, L. E. (2016). Differences in less proficient and more proficient ESL college writing in the Philippine setting. *The Philippine ESL Journal, 16*, 27–45. https\://files.eric.ed.gov/fulltext/ED566412.pdf

Lodge, J. M., Howard, S., Bearman, M., Dawson, P., & Associates. (2023). *Assessment reform for the age of artificial intelligence*. Tertiary Education Quality and Standards Agency. https\://www\.teqsa.gov.au/sites/default/files/2023-09/assessment-reform-age-artificial-intelligence-discussion-paper.pdf

Madden, M., Calvin, A., Hasse, A., & Lenhart, A. (2024). *The dawn of the AI era: Teens, parents, and the adoption of generative AI at home and school*. Common Sense Media. https\://www\.commonsensemedia.org/research/the-dawn-of-the-ai-era-teens-parents-and-the-adoption-of-generative-ai-at-home-and-school

Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. https\://unesdoc.unesco.org/ark:/48223/pf0000386693 (page numbers are printed pages)

National Privacy Commission. (2016, as amended). *Implementing rules and regulations of Republic Act No. 10173, also known as the "Data Privacy Act of 2012"*. https\://privacy.gov.ph/wp-content/uploads/2023/06/IRR\_RA-10173-as-amended.pdf

National Privacy Commission. (2024, December 19). *NPC Advisory No. 2024-04: Guidelines on artificial intelligence systems processing personal data*. https\://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf

OpenAI. (2023, January 31). *New AI classifier for indicating AI-written text*. https\://openai.com/blog/new-ai-classifier-for-indicating-ai-written-text/

Oregon State University, UIT Academic Technologies. (2023, September 14). *Turnitin AI detection disabled*. https\://uit-at.oregonstate.edu/turnitin-ai-detection-disabled/ (now redirects; archived copy: https\://web.archive.org/web/20241114040320/https\://uit-at.oregonstate.edu/turnitin-ai-detection-disabled/)

Perkins, M., Roe, J., Vu, B. H., Postma, D., Hickerson, D., McGaughran, J., & Khuat, H. Q. (2024). Simple techniques to bypass GenAI text detectors: Implications for inclusive education. *International Journal of Educational Technology in Higher Education, 21*, Article 53\. https\://doi.org/10.1186/s41239-024-00487-w

Republic Act No. 10173\. (2012). *Data Privacy Act of 2012*. Congress of the Philippines. https\://www\.privacy.gov.ph/data-privacy-act/

Sadasivan, V. S., Kumar, A., Balasubramanian, S., Wang, W., & Feizi, S. (2023). *Can AI-generated text be reliably detected?* *Transactions on Machine Learning Research*. arXiv:2303.11156v4. https\://doi.org/10.48550/arXiv.2303.11156

Tertiary Education Quality and Standards Agency. (2024). *TEQSA initiative wins global recognition*. https\://www\.teqsa.gov.au/about-us/news-and-events/latest-news/teqsa-initiative-wins-global-recognition

Tertiary Education Quality and Standards Agency. (2025). *Enacting assessment reform in a time of artificial intelligence*. https\://www\.teqsa.gov.au/sites/default/files/2025-09/enacting-assessment-reform-in-a-time-of-artificial-intelligence.pdf

Turnitin. (2021). *Choosing a paper repository* \[Blackboard Direct instructor guide\]. Turnitin Help. https\://help.turnitin.com/feedback-studio/blackboard/direct/instructor/assignment-management/choosing-paper-repository.htm (now redirects; archived copy of 19 April 2021: https\://web.archive.org/web/20210419033657/https\://help.turnitin.com/feedback-studio/blackboard/direct/instructor/assignment-management/choosing-paper-repository.htm)

Turnitin. (2026). *Account settings for Turnitin Feedback Studio and Originality Check*. Turnitin Guides. https\://guides.turnitin.com/hc/en-us/articles/21340839902477-Account-settings-for-Turnitin-Feedback-Studio-and-Originality-Check

Turnitin. (n.d.). *Optional Standard (Classic) assignment settings*. Turnitin Guides. https\://guides.turnitin.com/hc/en-us/articles/23617707787149-Optional-Standard-Classic-assignment-settings

University of British Columbia, LT Hub. (2023, August 28). *Winter 2023 update: UBC affirms decision to not enable Turnitin's AI-detection feature*. https\://lthub.ubc.ca/2023/08/28/ubc-affirms-decision-to-not-enable-turnitin-ai-detection/ (live page behind a bot check; archived copy: https\://web.archive.org/web/20231112074446/https\://lthub.ubc.ca/2023/08/28/ubc-affirms-decision-to-not-enable-turnitin-ai-detection/)

University of Pittsburgh, University Center for Teaching and Learning. (2026). *The Prompt: Encouraging academic integrity*. https\://teaching.pitt.edu/resources/encouraging-academic-integrity/

University of Waterloo, Associate Vice-President, Academic. (2025). *Discontinuing use of AI detection functionality in Turnitin: September 2025*. https\://uwaterloo.ca/associate-vice-president-academic/discontinuing-use-ai-detection-functionality-turnitin

Weber-Wulff, D., Anohina-Naumeca, A., Bjelobaba, S., Foltýnek, T., Guerrero-Dib, J., Popoola, O., Šigut, P., & Waddington, L. (2023). Testing of detection tools for AI-generated text. *International Journal for Educational Integrity, 19*, Article 26\. https\://doi.org/10.1007/s40979-023-00146-z
