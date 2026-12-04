**Review of Related Literature**

**AI Detection, Academic Integrity, and Fairness in the Age of Generative AI**

# **1\. Introduction**

Since the public release of ChatGPT in late 2022, universities have faced pressure to protect academic integrity while generative AI (GenAI) tools became available to every student. One of the fastest institutional responses was the adoption of AI-text detectors, software that estimates whether a piece of writing was produced by a large language model. Commercial plagiarism vendors such as Turnitin added AI-writing indicators to tools that many universities already licensed, which meant that detection could be switched on at scale almost overnight.

This review examines the literature on whether such detectors are accurate, whether their errors fall fairly across student groups, what due-process and privacy issues they raise, and how universities and policy bodies have responded. The review is organized into seven themes: (1) detector accuracy and reliability, (2) evasion and the theoretical limits of detection, (3) bias and fairness, (4) false accusations and due process, (5) institutional responses and assessment redesign, (6) privacy and data governance, and (7) professional ethics. It closes with a synthesis that identifies the research gap and maps the evidence onto the rules of the group's ethics simulator.

# **2\. Accuracy and Reliability of AI-Text Detectors**

The most cited systematic evaluation is by Weber-Wulff et al. (2023), who tested 14 detection tools, including Turnitin and PlagiarismCheck, on human-written, machine-translated, AI-generated, and AI-generated-then-edited texts. They found that all tools scored below 80% accuracy and only five scored above 70%. The tools produced both false positives (human work labelled as AI) and false negatives (AI work labelled as human). The authors conclude that the tools are neither accurate nor reliable and recommend that the systems they tested not be used in academic settings (Weber-Wulff et al., 2023).

The developer of ChatGPT reached a similar conclusion about its own product. OpenAI (2023) released an AI classifier in January 2023, reporting that it correctly identified only 26% of AI-written text and admitting that it sometimes mislabelled human writing as AI-written. On July 20, 2023, OpenAI added an update to the same page announcing that the tool had been withdrawn because of its low accuracy (OpenAI, 2023).

Vendors report much lower error rates. Turnitin stated that its document-level false-positive rate is below 1% for documents with at least 20% AI writing, and that its sentence-level false-positive rate is about 4%. Turnitin also reported that false-positive sentences cluster next to genuinely AI-written passages (Chechitelli, 2023). Critics note that no rate was published for documents under the 20% threshold, and that a small percentage becomes a large absolute number at institutional scale. Vanderbilt University, for example, estimated that a 1% false-positive rate applied to the roughly 75,000 papers it submitted in 2022 could mean about 750 papers wrongly flagged (Coley, 2023).

Perkins et al. (2024) tested six GenAI detectors on 805 samples and found a low baseline: mean accuracy on unaltered AI text was only 39.5%. They concluded that, because of their limited accuracy and the risk of false accusations, detectors cannot currently be recommended for deciding academic integrity violations, although they may still support learning when used non-punitively.

# **3\. Evasion and the Theoretical Limits of Detection**

Even where detectors perform reasonably on raw AI output, simple modifications defeat them. Weber-Wulff et al. (2023) concluded that paraphrasing tools and machine translation make the systems easy to game. Perkins et al. (2024) tested detectors against AI text that had been modified with simple evasion ("adversarial") techniques and found that accuracy fell further from an already low baseline.

Sadasivan et al. (2023) provide a theoretical explanation. They show that a light paraphrasing model placed on top of a text generator can bypass watermarking, neural-network, zero-shot, and retrieval-based detectors, while text quality degrades only slightly. They also prove that as language models become better at imitating human text, even the best possible detector may perform only marginally better than a random classifier. In other words, detector reliability is expected to get worse, not better, as GenAI improves.

The practical implication for integrity policy is that detection mostly catches students who use AI unskillfully and misses those who deliberately disguise it. Any deterrent effect therefore comes with a fairness cost: the burden falls on honest students who are falsely flagged and on students who use AI naively, not on determined cheaters.

# **4\. Bias and Fairness**

The strongest fairness evidence comes from Liang et al. (2023), published in *Patterns*. They tested seven widely used GPT detectors on TOEFL essays written by non-native English speakers and on essays by U.S. eighth-graders. The detectors were near-perfect on the U.S. essays but classified 61.22% of the TOEFL essays as AI-generated. The authors trace the bias to perplexity-based scoring. Writers with a more limited vocabulary and simpler sentence structures produce "low-perplexity" text that resembles machine output. Ironically, prompting GPT to make the non-native essays more linguistically varied removed the bias, which means a student could avoid being flagged by using AI.

This result is directly relevant to the Philippines, where many university students write academic English as a second or third language. Weber-Wulff et al. (2023) add a related finding. Human-written texts that were machine-translated into English were classified noticeably less accurately than original English texts. Students who draft in Filipino or a regional language and then machine-translate may therefore face greater risk.

Fairness concerns extend beyond language. In a nationally representative U.S. survey of more than 1,000 teens, Common Sense Media found that Black teens were more than twice as likely as White or Latino teens to report that a teacher had flagged their work as AI-generated when it was not (20% vs. 7% and 10%) (Madden et al., 2024). Perkins et al. (2024) likewise warn that high false-positive rates, especially for non-native English speakers, raise inclusivity concerns.

# **5\. False Accusations and Due Process**

A key distinction in the literature is between *evidence* and *suspicion*. Text-matching (plagiarism) software shows the matching source, so a student can see and contest the evidence. AI detectors produce only a probability score with no source that can be verified. Weber-Wulff et al. (2023) emphasize this point: text-matching software can at least provide evidence of potential misconduct, whereas AI detectors cannot. A student accused on the basis of a detector score therefore has little to rebut except their own testimony, drafts, or version history.

For this reason, guidance consistently places detectors in an advisory role, subordinate to human judgment. Vanderbilt's instructional technology support team concluded that AI detection software is not an effective tool and should not be used (Coley, 2023). Perkins et al. (2024) similarly suggest that detectors be used, if at all, in non-punitive ways that support learning. UNESCO's guidance also stresses protecting human agency in educational uses of AI (Miao & Holmes, 2023).

The harms of a false accusation are significant: grade penalties, disciplinary records, stress, and loss of trust between students and faculty. Because these harms fall disproportionately on the groups identified in Section 4, a policy that treats detector output as sufficient evidence turns a statistical bias into an institutional injustice.

# **6\. Institutional Responses and Assessment Redesign**

Several universities disabled AI detection after evaluating it. Vanderbilt University turned off Turnitin's AI detector effective August 16, 2023, citing accuracy and student-privacy concerns (Coley, 2023). Michigan State University and the University of Texas at Austin also turned off AI detection software over accuracy concerns and the risk of falsely accusing students (Bloomberg, 2023).

Rather than relying on detection, policy literature recommends redesigning assessment. Australia's higher-education regulator TEQSA published *Assessment Reform for the Age of Artificial Intelligence* (Lodge et al., 2023), which offers guiding principles and propositions, explicitly non-prescriptive, for assessment in the age of GenAI. It favours a systemic, program-level approach to assessment rather than relying on catching misconduct in individual tasks. The report won the 2024 Tracey Bretag Prize for Academic Integrity. TEQSA's 2025 follow-up, *Enacting Assessment Reform in a Time of Artificial Intelligence*, affirms that these principles remain central and describes checking assessment security at meaningful points across a program (Tertiary Education Quality and Standards Agency \[TEQSA\], 2025).

At the policy level, UNESCO's *Guidance for Generative AI in Education and Research* (Miao & Holmes, 2023\) asks institutions to validate GenAI tools for ethical and pedagogical appropriateness, recommends that governments regulate to protect data privacy, and assesses risks to human agency, inclusion, equity, and gender equality. Clear institutional rules are still often missing. In the Common Sense Media survey, about six in ten teens said their school either had no rules on GenAI use or that they were not sure, and 83% of parents said schools had not communicated with families about GenAI (Madden et al., 2024).

# **7\. Privacy and Data Governance**

AI detection usually requires sending student work to a third-party vendor. Vanderbilt raised concern about entering student data into a detector run by a separate company whose privacy and data-use policies were unclear (Coley, 2023). Turnitin's default standard paper repository adds submitted papers to its global database for future matching, although institutions can choose an institution-only repository or no storage at all (Turnitin, n.d.).

In the Philippines, the Data Privacy Act of 2012 (Republic Act No. 10173\) and its implementing rules apply to universities as personal information controllers. Under the Act, students as data subjects have the rights to be informed, to object, to access, to correct, and to data portability, and they may file complaints with the National Privacy Commission (Republic Act No. 10173, 2012; National Privacy Commission, 2016/2023). A university that uploads all student submissions to a detector without notice, a lawful basis, and appropriate retention limits may therefore create legal as well as ethical exposure.

# **8\. Professional and Ethical Frameworks**

The ACM Code of Ethics and Professional Conduct (Association for Computing Machinery \[ACM\], 2018\) provides a professional lens. Principle 1.4, which asks computing professionals to be fair and take action not to discriminate (ACM, 2018, Principle 1.4), applies to the documented bias against non-native writers. Principle 1.6, respect for privacy (ACM, 2018, Principle 1.6), applies to vendor data retention. Principle 2.5, which calls for comprehensive and thorough evaluations of computer systems and their risks (ACM, 2018, Principle 2.5), applies to the gap between vendor-reported and independently measured accuracy. From a consequentialist view, the harm of false accusations must be weighed against the deterrent benefit. From a deontological view, punishing students on evidence they cannot examine violates their right to fair treatment and due process.

# **9\. Synthesis and Research Gap**

Across independent studies, three findings are consistent. First, AI-text detectors are not accurate enough to serve as sole evidence of misconduct. Second, they are easily evaded by paraphrasing and machine translation. Third, their errors fall disproportionately on non-native English writers and other marginalized groups. Institutions and policy bodies have responded by disabling detectors, requiring human judgment rather than detector scores, and redesigning assessment.

Two gaps remain. First, this review found no published studies that measure detector bias for Filipino students or for writing in Philippine English, despite this population's high exposure to the non-native bias documented by Liang et al. (2023). Second, the cost, energy, and faculty-workload implications of institution-wide detection versus assessment redesign (the *sustainability* dimension) are rarely quantified. The group's simulator therefore treats these relationships as reasoned assumptions with hypothetical weights rather than measured effects, and labels them as such.

# **10\. Mapping the Literature to Simulator Rules**

The table below shows how the reviewed evidence supports the IF–THEN–BECAUSE rules of the ethics simulator. Weights are hypothetical and are explained on the "How the Model Works" page.

| IF (decision) | THEN (indicator) | BECAUSE (evidence) | Source |
| :---- | :---- | :---- | :---- |
| Detector role \= sole evidence for sanctions | Equity ↓, Trust ↓, Governance ↓ | Detectors are below 80% accurate and give no verifiable evidence a student can contest. | Weber-Wulff et al. (2023) |
| Flag threshold \= strict | Equity ↓ (non-native writers flagged more) | 61% of TOEFL essays were misclassified as AI because simpler, low-perplexity writing resembles machine text. | Liang et al. (2023) |
| Due process \= human review \+ appeal with drafts | Governance ↑, Trust ↑, Sustainability ↓ (workload) | Detector scores give no verifiable evidence, so human judgment must decide; reviews take faculty time. | Weber-Wulff et al. (2023); Perkins et al. (2024) |
| Detection relied on for integrity | Integrity gain is small | Paraphrasing and simple edits defeat detectors, and the theoretical limits tighten as models improve. | Sadasivan et al. (2023); Perkins et al. (2024) |
| GenAI policy \= allowed with disclosure | Trust ↑; value of detection ↓ | Many students do not know what the rules are; a clear, permitted-with-disclosure rule reduces ambiguity (reasoned assumption). | Madden et al. (2024) |
| Assessment design \= redesigned (in-class, oral, process) | Integrity ↑, Sustainability ↓ (workload) | Program-level assessment reform, with security at meaningful points, assures learning without relying on detectors. | Lodge et al. (2023); TEQSA (2025) |
| Data handling \= vendor retains papers | Privacy ↓, Governance ↓ | Students have data-subject rights, and default repositories store papers for future matching. | RA 10173 (2012); Turnitin (n.d.); Coley (2023) |
| Interaction: Threshold × Detector role | Equity harm is large only when detector \= sole evidence | Human review absorbs false positives before they become sanctions. | Weber-Wulff et al. (2023); Coley (2023) |

# **11\. Notes on Source Verification**

Every source in this review was checked through web search against its publisher or an official copy. Claims that could not be confirmed were removed. Before final submission, the group should still:

* Open each source and confirm that any figure quoted on the website matches the original.

* Quote Weber-Wulff et al. (2023) from the published journal article, not the earlier arXiv preprint.

* **AI-use declaration:** this review was drafted with the help of an AI assistant (Claude), and sources were located through web search. Record this, and how the group verified each source, on the website's References and AI Use page.

# **References**

Association for Computing Machinery. (2018). *ACM code of ethics and professional conduct*. https\://www\.acm.org/code-of-ethics

Bloomberg. (2023, September 21). *Universities rethink using AI writing detectors to vet students' work* \[Newsletter\]. https\://www\.bloomberg.com/news/newsletters/2023-09-21/universities-rethink-using-ai-writing-detectors-to-vet-students-work

Chechitelli, A. (2023). *Understanding the false positive rate for sentences of our AI writing detection capability*. Turnitin. https\://www\.turnitin.ca/blog/understanding-the-false-positive-rate-for-sentences-of-our-ai-writing-detection-capability

Coley, M. (2023, August 16). *Guidance on AI detection and why we're disabling Turnitin's AI detector*. Vanderbilt University. https\://www\.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/

Liang, W., Yuksekgonul, M., Mao, Y., Wu, E., & Zou, J. (2023). GPT detectors are biased against non-native English writers. *Patterns, 4*(7), Article 100779\. https\://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/

Lodge, J. M., Howard, S., Bearman, M., Dawson, P., & Associates. (2023). *Assessment reform for the age of artificial intelligence*. Tertiary Education Quality and Standards Agency. https\://www\.teqsa.gov.au/guides-resources/resources/corporate-publications/assessment-reform-age-artificial-intelligence

Madden, M., Calvin, A., Hasse, A., & Lenhart, A. (2024). *The dawn of the AI era: Teens, parents, and the adoption of generative AI at home and school*. Common Sense Media. https\://www\.commonsensemedia.org/research/the-dawn-of-the-ai-era-teens-parents-and-the-adoption-of-generative-ai-at-home-and-school

Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. https\://unesdoc.unesco.org/ark:/48223/pf0000386693

National Privacy Commission. (2023). *Implementing rules and regulations of Republic Act No. 10173, known as the "Data Privacy Act of 2012"* (as amended). https\://privacy.gov.ph/wp-content/uploads/2023/06/IRR\_RA-10173-as-amended.pdf (Original work published 2016\)

OpenAI. (2023, January 31). *New AI classifier for indicating AI-written text*. https\://openai.com/blog/new-ai-classifier-for-indicating-ai-written-text/

Perkins, M., Roe, J., Vu, B. H., Postma, D., Hickerson, D., McGaughran, J., & Khuat, H. Q. (2024). Simple techniques to bypass GenAI text detectors: Implications for inclusive education. *International Journal of Educational Technology in Higher Education, 21*, Article 53\. https\://doi.org/10.1186/s41239-024-00487-w

Republic Act No. 10173\. (2012). *Data Privacy Act of 2012*. Congress of the Philippines. https\://www\.privacy.gov.ph/data-privacy-act/

Sadasivan, V. S., Kumar, A., Balasubramanian, S., Wang, W., & Feizi, S. (2023). *Can AI-generated text be reliably detected?* (arXiv:2303.11156). arXiv. https\://doi.org/10.48550/arXiv.2303.11156

Tertiary Education Quality and Standards Agency. (2025). *Enacting assessment reform in a time of artificial intelligence*. https\://www\.teqsa.gov.au/sites/default/files/2025-09/enacting-assessment-reform-in-a-time-of-artificial-intelligence.pdf

Turnitin. (n.d.). *Choosing a paper repository*. Turnitin Help Center. https\://help.turnitin.com/feedback-studio/blackboard/direct/instructor/assignment-management/choosing-paper-repository.htm

Weber-Wulff, D., Anohina-Naumeca, A., Bjelobaba, S., Foltýnek, T., Guerrero-Dib, J., Popoola, O., Šigut, P., & Waddington, L. (2023). Testing of detection tools for AI-generated text. *International Journal for Educational Integrity, 19*, Article 26\. https\://doi.org/10.1007/s40979-023-00146-z