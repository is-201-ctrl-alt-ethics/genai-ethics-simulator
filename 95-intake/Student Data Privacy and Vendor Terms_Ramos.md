# **REVIEW OF RELATED LITERATURE**

# **Student Data Privacy and Vendor Terms**

> **Corrected 2026-12-04** against the primary sources, per `docs/research/reviews/ramos-privacy-vendors.md`
> (verdicts and evidence for every change). The raw version is in git history (commit `cf0555c`).
> Claims marked ***(Assumption)*** have no source yet; the model must label them as assumptions.

**Introduction**

The increasing adoption of Generative Artificial Intelligence (GenAI) in universities has introduced new considerations regarding the collection, processing, storage, and protection of student information. Universities may use GenAI tools to support teaching, assessment, research, and administrative activities. These applications can involve students, faculty members, and administrative personnel submitting information to AI platforms to generate responses, analyze documents, provide feedback, and assist with academic or institutional tasks. Although these technologies offer opportunities to improve educational processes, their use also creates privacy and data governance concerns, particularly when information is processed by external service providers.

UNESCO (2023), in its *Guidance for Generative AI in Education and Research*, emphasizes that educational institutions should adopt a human-centered approach when implementing Generative AI. The guidance identifies data privacy, human agency, inclusion, and institutional preparedness as important considerations in the adoption of AI technologies. It recommends that learners be informed about the information collected by AI systems, how such information is used, and the potential implications of sharing data with these platforms. It also emphasizes the need for institutions to validate AI applications before their adoption and establish safeguards to prevent predictable harm to students and other stakeholders (data privacy regulation: p. 18; human agency: Sec. 4.2, p. 24; validation: Sec. 4.3, p. 25).

The relevance of these recommendations extends beyond student use of AI for academic activities. Faculty members may also use Generative AI to prepare teaching materials, summarize student submissions, develop assessment questions, and provide feedback. Administrative personnel may use these tools to draft communications, summarize institutional documents, or assist with information management. Such activities may expose personal information, academic records, confidential documents, or institutional information to external AI services. Therefore, institutional AI policies should address the appropriate handling of information across teaching, assessment, and administrative operations.

In the Philippine context, Republic Act No. 10173, or the Data Privacy Act of 2012, provides the primary legal framework for protecting personal information. The Act establishes the principles of transparency, legitimate purpose and proportionality (Sec. 11; IRR Secs. 17-18), criteria for lawful processing (Sec. 12; Sec. 13 for sensitive personal information), the rights of data subjects (Sec. 16), and the duty to implement reasonable and appropriate security measures (Sec. 20). When processing is outsourced, the personal information controller stays responsible for the data, including data "transferred to a third party for processing" (Secs. 14 and 21; IRR Secs. 43-44 require a contract with the processor). These provisions are relevant when universities determine whether student or employee information may be submitted to external AI platforms and whether the processing is supported by an appropriate lawful basis.

Furthermore, the National Privacy Commission's (NPC) Advisory No. 2024-04 provides specific guidance on applying the Data Privacy Act, its Implementing Rules and Regulations, and relevant NPC issuances to Artificial Intelligence systems processing personal data. The advisory applies when personal data is processed "in the development or deployment of AI systems, including its training and testing" (Sec. 1). It emphasizes accountability (Sec. 2(B)), security measures (Sec. 2), and the conduct of privacy impact assessments and the integration of privacy-by-design and privacy-by-default (Sec. 2(B)(2)). Two provisions bear directly on vendor use: when processing is outsourced, controllers "shall remain accountable" for their processors (Sec. 2(B)), and they must determine the lawful basis under DPA Secs. 12-13 before processing (Sec. 2(F)).

Taken together, these sources indicate that university AI policies should establish clear requirements concerning the information that may be submitted to GenAI platforms, the purposes for which such information may be processed, and the safeguards required when third-party services are involved. The adoption of AI should therefore be accompanied by institutional data protection measures rather than relying solely on individual users to understand the privacy implications of each platform.

## **AI Vendor Terms of Service and Data Processing Practices**

The use of third-party Generative AI platforms requires universities to consider the contractual and privacy commitments established by AI vendors. Vendor terms of service and privacy documentation describe the conditions under which user information may be collected, processed, retained, shared, and used to operate or improve AI services. These provisions are particularly important in educational environments because users may submit student information, academic work, research materials, and confidential institutional documents.

One significant consideration is whether information submitted to an AI platform may be used for model training or service improvement. Consumer-oriented AI services may have different data usage arrangements from business, enterprise, or institutionally managed services. The distinction is important because students and faculty members may use personal accounts even when accessing AI tools for university-related activities.

OpenAI's consumer documentation states that content may be used to improve model performance "unless you have opted out" under Settings > Data controls; Temporary Chats are not used to improve models. Its business privacy page, on the other hand, states that "by default" it does not use data from ChatGPT Enterprise, Business, Edu (and its Healthcare and Teachers offerings) or the API platform for training or improving its models; API customers can opt in through the dashboard. So consumer accounts are opt-out and business accounts are opt-in. These differences demonstrate that data-handling arrangements should be evaluated according to the specific service, account type, and applicable settings.

Similarly, Google for Education states that customer data in Workspace for Education Core Services "is not used to train or improve the underlying generative AI and LLMs" outside Google Workspace without permission. Google's Workspace Privacy Hub (updated October 2026) adds that Gemini app chats in these accounts are not reviewed by humans or used for training without permission, and that some Gemini features are restricted by default for users designated as under 18. Microsoft's enterprise data protection for Copilot Chat states that "prompts and responses aren't used to train the underlying foundation models", under its Data Protection Addendum with Microsoft as data processor. Prompts and responses are still logged for audit and eDiscovery, and Bing web-search queries fall outside these commitments.

These examples demonstrate that institutional and consumer AI services may provide different levels of contractual protection and administrative control. However, the absence of model training does not automatically eliminate other privacy risks. Universities must also consider data retention, deletion procedures, third-party subprocessors, access permissions, data residency, security measures, and the responsibilities of service providers.

Accordingly, vendor assessment should be an essential component of institutional AI governance. Universities should review the applicable terms and privacy documentation before authorizing an AI platform for academic or administrative use. Institutional policies should also identify which types of information may be submitted to approved AI services and which information must remain restricted.

## **Consumer AI Services Versus Enterprise and Institutionally Managed AI Services**

The distinction between consumer and enterprise AI services is relevant when universities establish policies for the use of Generative AI. Consumer services are generally intended for individual users, while enterprise and education-oriented services are designed to support organizational use and may provide additional administrative, security, and contractual protections.

For example, OpenAI distinguishes between its consumer services and business-oriented products, including ChatGPT Business, Enterprise, and Edu. Its published business privacy commitments provide that organizational data is not used for model training by default. In comparison, consumer services have separate data controls that users may configure according to their preferences.

Google Workspace for Education and Microsoft Copilot also provide documentation describing data protection commitments for covered organizational services. These arrangements may include organizational access controls, administrative management, and restrictions on the use of submitted information for model training.

For universities, the distinction between these service categories has implications for institutional procurement and technology governance. Allowing students and faculty members to use individual consumer accounts may result in different data-handling arrangements from those available through institutionally managed subscriptions. This creates a need for universities to establish approved platforms, communicate acceptable-use requirements, and provide guidance regarding the submission of personal and confidential information.

Philippine universities have begun to adopt such services. In February 2026 the Mapúa Education Group announced that it would roll out ChatGPT Edu to its students and educators in a phased rollout, describing itself as the first academic system in the country to do so; its announcement says only that deployment "ensures appropriate privacy and security standards" and does not mention the Data Privacy Act or the training terms (Mapúa Malayan Colleges Laguna, 2026). News reports describe similar arrangements at FEU Institute of Technology (ChatGPT Edu, June 2026) and the University of Santo Tomas (Gemini for Education, September 2026), but neither institution's own announcement was found. No CHED-wide licensing arrangement was found; the DepEd agreements with Google and Microsoft cover basic education only.

However, enterprise subscriptions should not automatically be considered completely secure or compliant with every applicable privacy requirement. Institutional administrators must still examine the actual contractual terms, account configurations, available security controls, data retention arrangements, and intended processing activities.

Therefore, an effective institutional AI policy should distinguish between approved consumer and enterprise services, specify the permitted use of each service, and establish minimum privacy and security requirements for university-related information.

## **Self-Hosted AI Systems Versus Third-Party Cloud-Based AI Services**

Another important consideration in university AI governance is the choice between using externally hosted AI services and deploying self-hosted AI systems. These deployment approaches offer different advantages and limitations concerning privacy, security, institutional control, cost, and technical sustainability.

Third-party cloud-based AI platforms allow universities to access advanced AI capabilities without independently developing or maintaining the underlying infrastructure. This approach may reduce the need for specialized technical personnel, hardware investments, and ongoing infrastructure maintenance. Cloud-based services can also provide scalability and access to continuously updated AI models. ***(Assumption)***

However, the use of external providers requires universities to consider how information is transmitted, processed, stored, and managed outside their direct infrastructure. Institutions must evaluate vendor privacy commitments, contractual obligations, access controls, data retention practices, and third-party processing arrangements. Dependence on external providers may also introduce concerns regarding service availability, subscription costs, and changes in vendor policies.

In comparison, self-hosted AI systems allow universities to deploy models within infrastructure they manage or control. This approach may provide greater control over data storage, access permissions, network restrictions, and system configuration. For institutions handling sensitive student information or confidential academic records, self-hosting may offer opportunities to implement security controls that align with internal requirements. ***(Assumption)***

Nevertheless, self-hosting does not automatically guarantee data privacy or security. Universities must maintain the infrastructure, manage cybersecurity risks, monitor system performance, apply security updates, and provide the technical expertise required to operate the models. Hardware requirements, electricity consumption, maintenance expenses, and model performance must also be considered. A study of Dutch higher-education institutions lists "higher upfront cost, staffing, operations, procurement, security, and lifecycle burden" as the costs of self-hosting (Ahmed et al., 2026, Table 2; preprint). Purdue's account of its on-premises inference service makes the converse point: commercial services charge usage- or seat-based fees that cover infrastructure a university computing centre may already have (Rodenbeck et al., 2025).

From an institutional governance perspective, the choice between self-hosted and cloud-based AI should be based on the sensitivity of the information being processed, institutional resources, technical capabilities, and acceptable levels of external dependence. Neither deployment approach is universally superior. Instead, each presents different trade-offs that universities must evaluate before implementing Generative AI at an institutional level.

## **International AI Governance and the European Union Artificial Intelligence Act**

In addition to national data protection requirements, international regulatory frameworks provide useful references for evaluating the ethical and responsible use of AI in universities. One important example is Regulation (EU) 2024/1689, commonly known as the European Union Artificial Intelligence Act.

The EU AI Act adopts a risk-based approach to regulating AI systems. Annex III, point 3, lists as high-risk AI systems intended to (a) determine access or admission to educational institutions, (b) evaluate learning outcomes, (c) assess the appropriate level of education an individual will receive, and (d) monitor and detect prohibited behaviour of students during tests.

These classifications are relevant because AI systems used in educational environments may influence students' academic opportunities, educational progression, and individual rights. The regulation recognizes that certain AI applications can have significant consequences and therefore require stronger governance and risk management measures.

However, not every AI tool used in a university automatically falls under the high-risk classification. A general-purpose chatbot used for brainstorming or drafting academic materials is not automatically equivalent to an AI system used to make consequential admission or evaluation decisions. The intended purpose and actual use of the system must be examined when determining its regulatory classification; Article 6(3) also exempts an Annex III system that does not pose a significant risk of harm, for example one intended to perform a narrow procedural task. Separately, Article 4, as amended in 2026, requires providers and deployers, which can include universities, to "take measures to support the development of AI literacy of their staff"; it no longer requires a guaranteed level. The high-risk obligations for Annex III systems, originally due on 2 August 2026, were postponed to 2 December 2027 by the Digital Omnibus on AI (Regulation (EU) 2026/1744, Art. 113(c) as amended).

For universities, the EU AI Act provides a useful comparison for developing institutional AI policies. It highlights the importance of identifying the intended purpose of AI systems, assessing their potential risks, and establishing appropriate safeguards when AI is used in decisions affecting students.

When considered alongside the Philippine Data Privacy Act and NPC Advisory No. 2024-04, the EU AI Act offers an additional perspective for developing university governance practices that consider both personal data protection and the broader societal implications of AI deployment.

## **Institutional AI Governance in Teaching, Assessment, and Administrative Activities**

Institutional AI governance involves establishing policies, procedures, and responsibilities that guide the selection, adoption, and use of Generative AI technologies within universities. These policies should address the different ways AI may be used by students, faculty members, and administrative personnel.

An, Yu, and James (2025), in their study *Investigating the Higher Education Institutions' Guidelines and Policies Regarding the Use of Generative AI in Teaching, Learning, Research, and Administration*, examined the guidelines of the top 50 U.S. universities (Times Higher Education 2024 ranking). Topic modelling identified four core topics, including the integration of GenAI in learning and assessment, security and ethical considerations, and academic integrity (the fourth was GenAI in visual and multimodal media). The study also analysed the guidance provided separately to faculty members, students, researchers, and administrative stakeholders.

The researchers found that 56% of the universities gave faculty guidance on syllabus statements, and that half (50%) set out privacy and security concerns, for example advising users to avoid "sharing sensitive or confidential information with GenAI tools" (Table 6). Only 24% emphasized data privacy together with guidance on ethical use. They concluded that universities need "flexible, stakeholder-specific policies".

Similarly, the scoping review by Dai, Lai, Lim, and Liu (2024), *University Policies on Generative AI in Asia: Promising Practices, Gaps, and Future Directions*, examined the GenAI policies of 30 universities from the QS top 60 Asian universities (none from the Philippines). The policies prioritized text generation applications, student management, and academic integrity, and most included assessment policies. In their guidance for instructors, "a common concern was data privacy and cyber security": universities warned that commercial platforms could store user inputs for training, and "some policies explicitly forbade instructors from entering any personal or private student information into the GenAI platforms" (Sec. 4.5.2.1). The review also found that none of the 30 policies specifically targeted non-academic staff such as administrative and IT personnel (Sec. 5.1.2.1).

In the United States, McDonald, Johri, Ali, and Collier (2025) analysed the guidance of 116 R1 research universities: about three in five (60%) raised privacy, and almost all of these advised instructors to be cautious about sharing personal or sensitive data with GenAI, yet only 18% mentioned the legal implications of entering student data (Sec. 4.4, p. 7).

These studies suggest that university AI policies should not be limited to whether students are allowed to use ChatGPT or similar tools. They should also establish requirements for faculty members and administrative personnel who may process institutional or student information through AI platforms.

In teaching activities, policies should clarify the acceptable use of GenAI for lesson preparation, instructional materials, tutoring, and other teaching support functions. In assessment, policies should address the use of AI for grading assistance, feedback generation, student submissions, and academic evaluation. In administrative activities, institutions should consider the privacy and security implications of using AI to summarize records, draft communications, or process institutional documents.

The findings of these studies support the need for a comprehensive institutional framework that connects acceptable AI use with data privacy, vendor assessment, human accountability, and risk management.

## **Implications for Institutional Policy and Responsible AI Adoption**

The reviewed literature and regulatory frameworks demonstrate that institutional policies for Generative AI should consider more than the availability and educational usefulness of AI platforms. Universities must also establish clear requirements for data protection, vendor selection, service configuration, and the responsible use of AI across teaching, assessment, and administrative functions.

UNESCO (2023) emphasizes that educational institutions should validate GenAI systems before adopting them and ensure that learners understand how their information may be collected and used. Philippine privacy regulations further establish the importance of lawful processing, transparency, accountability, and appropriate security measures. Meanwhile, the EU AI Act demonstrates that certain educational applications require additional attention because of their potential impact on fundamental rights and educational opportunities.

Vendor documentation also shows that consumer, enterprise, and education-oriented services may have different data-handling arrangements. This supports the need for institutional procurement policies that evaluate the privacy commitments and contractual conditions of AI providers.

Furthermore, the choice between self-hosted and cloud-based AI systems introduces trade-offs involving institutional control, infrastructure costs, technical capabilities, and external dependence. Universities should therefore consider the sensitivity of the information being processed and the resources available to maintain appropriate safeguards.

These considerations can be translated into practical institutional decisions, including whether to allow consumer AI accounts, require institutionally managed services, restrict the submission of sensitive information, conduct vendor assessments, or deploy self-hosted systems for selected applications.

## **Synthesis and Research Gap**

The reviewed literature establishes that Generative AI presents opportunities for universities to improve teaching, assessment, research, and administrative processes. However, institutional adoption introduces privacy, security, contractual, and governance challenges that require systematic consideration.

UNESCO (2023) provides a human-centered framework emphasizing data privacy, institutional preparedness, and ethical validation of AI systems. The Philippine Data Privacy Act of 2012 and NPC Advisory No. 2024-04 establish relevant principles and obligations for organizations processing personal information through AI systems. Meanwhile, the EU AI Act provides an international regulatory comparison for certain high-risk educational applications.

Studies examining institutional AI policies further demonstrate that universities are developing different approaches to the use of Generative AI. An et al. (2025) highlight the need for stakeholder-specific guidance across teaching, learning, research, and administration, while Dai et al. (2024) and McDonald et al. (2025) identify privacy as a recurring concern in university AI policies, and Dai et al. found that no Asian policy in their sample addressed non-academic staff.

The examination of vendor documentation also demonstrates that consumer and enterprise AI services may differ in their commitments concerning model training, data processing, and organizational controls. Similarly, self-hosted and cloud-based AI deployment models present different trade-offs involving institutional control, operational costs, security responsibilities, and technical sustainability.

Although these sources provide important foundations for responsible AI adoption, they do not independently establish a single decision-making model that universities can use to compare alternative AI policies across privacy, governance, equity, and sustainability considerations.

This presents an opportunity for the development of a technology and society ethics simulator that allows users to examine how institutional decisions concerning AI vendors, data handling, deployment models, and privacy safeguards may affect different ethical and operational outcomes.

The proposed simulator can translate the reviewed principles into transparent, rule-based relationships. For example, selecting a consumer AI service rather than an institutionally managed enterprise service may introduce different data governance considerations. Choosing self-hosted infrastructure may increase institutional control while also increasing technical and sustainability responsibilities. Similarly, restricting the submission of personal information may improve privacy protection but limit certain AI-assisted administrative or educational activities.

Through these relationships, the simulator can demonstrate that institutional AI governance involves competing considerations rather than decisions that are universally right or wrong. Its purpose is not to predict actual university outcomes but to illustrate the potential consequences of different technological and institutional choices based on documented evidence, applicable regulations, and clearly stated assumptions.

## **References** 

### **A. Academic studies**

**1\. An, Yu, and James (2025)**

An, Y., Yu, J. H., & James, S. (2025). Investigating the higher education institutions’ guidelines and policies regarding the use of generative AI in teaching, learning, research, and administration. *International Journal of Educational Technology in Higher Education, 22*, Article 10\. [https\://doi.org/10.1186/s41239-025-00507-3](https://doi.org/10.1186/s41239-025-00507-3)

**2\. Dai, Lai, Lim, and Liu (2024)**

Dai, Y., Lai, S., Lim, C. P., & Liu, A. (2024). University policies on generative AI in Asia: Promising practices, gaps, and future directions. *Journal of Asian Public Policy, 18*(2), 260–281. [https\://doi.org/10.1080/17516234.2024.2379070](https://doi.org/10.1080/17516234.2024.2379070)

**3\. McDonald, Johri, Ali, and Collier (2025)**

McDonald, N., Johri, A., Ali, A., & Collier, A. H. (2025). Generative artificial intelligence in higher education: Evidence from an analysis of institutional policies and guidelines. *Computers in Human Behavior: Artificial Humans, 3*, Article 100121. [https\://doi.org/10.1016/j.chbah.2025.100121](https://doi.org/10.1016/j.chbah.2025.100121) (published version read; preprint: arXiv:2402.01659)

**4\. Cacho (2024)**

Cacho, R. M. (2024). Integrating generative AI in university teaching and learning: A model for balanced guidelines. *Online Learning, 28*(3). [https\://doi.org/10.24059/olj.v28i3.4508](https://doi.org/10.24059/olj.v28i3.4508) (Philippine author and setting: Philippine Normal University–South Luzon; not yet cited in the text)

**5\. Jiang, Xie, and Cao (2025)**

Jiang, Y., Xie, L., & Cao, X. (2025). Exploring the effectiveness of institutional policies and regulations for generative AI usage in higher education. *Higher Education Quarterly, 79*(4), Article e70054. [https\://doi.org/10.1111/hequ.70054](https://doi.org/10.1111/hequ.70054) (a survey of student and faculty perceptions at two U.S. universities, not a policy analysis; not yet cited in the text)

### **B. Philippine laws and regulatory guidance**

**6\. Republic Act No. 10173 (2012)**

Republic of the Philippines. (2012). *Republic Act No. 10173: Data Privacy Act of 2012\.* [https\://privacy.gov.ph/data-privacy-act](https://privacy.gov.ph/data-privacy-act)

National Privacy Commission. (2016, as amended). *Implementing rules and regulations of Republic Act No. 10173, also known as the "Data Privacy Act of 2012"*. [https\://privacy.gov.ph/wp-content/uploads/2023/06/IRR\_RA-10173-as-amended.pdf](https://privacy.gov.ph/wp-content/uploads/2023/06/IRR_RA-10173-as-amended.pdf)

**7\. NPC Advisory No. 2024-04 (2024)**

National Privacy Commission. (2024, December 19). *NPC Advisory No. 2024-04: Guidelines on the application of Republic Act No. 10173, its Implementing Rules and Regulations, and the issuances of the Commission to artificial intelligence systems processing personal data.* [https\://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf](https://privacy.gov.ph/wp-content/uploads/2025/02/Advisory-2024.12.19-Guidelines-on-Artificial-Intelligence-w-SGD.pdf)

### **C. International guidance and regulation**

**8\. UNESCO (2023)**

Miao, F., & Holmes, W. (2023). *Guidance for generative AI in education and research*. UNESCO. [https\://unesdoc.unesco.org/ark:/48223/pf0000386693](https://unesdoc.unesco.org/ark:/48223/pf0000386693) (page numbers are printed pages)

**9\. European Union AI Act (2024)**

European Parliament and Council of the European Union. (2024). *Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence.* [https\://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)

European Parliament and Council of the European Union. (2026). *Regulation (EU) 2026/1744 of 8 July 2026 amending Regulations (EU) 2024/1689, (EU) 2018/1139 and (EU) 2023/1230 as regards the simplification of the implementation of harmonised rules on artificial intelligence (Digital Omnibus on AI).* OJ L, 2026/1744, 24.7.2026. [https\://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)

### **D. Official vendor documentation**

**10\. OpenAI – Business privacy**

[Business data privacy, security, and compliance](https://openai.com/business-data)

OpenAI

**11\. OpenAI – Consumer privacy**

[How OpenAI handles data in consumer services](https://help.openai.com/en/articles/7039943-how-openai-handles-data-in-consumer-services)

OpenAI Help Center

**12\. Google for Education – AI privacy**

[Advancing Education Using Google AI](https://edu.google.com/ai/education)

Google for Education

**12a\. Google Workspace – Generative AI Privacy Hub**

[Generative AI in Google Workspace Privacy Hub](https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub) (last updated 6 October 2026)

Google Workspace Help

**12b\. Mapúa Education Group – ChatGPT Edu (2026)**

Mapúa Malayan Colleges Laguna. (2026, February 11). *Mapúa Education Group introduces ChatGPT Edu, a first for Philippine education*. [https\://mcl.edu.ph/mapua-education-group-introduces-chatgpt-edu-a-first-for-philippine-education/](https://mcl.edu.ph/mapua-education-group-introduces-chatgpt-edu-a-first-for-philippine-education/)

**12c\. Self-hosting studies**

Ahmed, A., Deb, S., Stone, T., Warris, S., Ding, A., Bengsch, J., Cox, M., de Oliveira Filho, J. A., et al. (2026). *Towards democratized academic LLM hosting: Practical insights from needs, implementations, and governance across Dutch institutions* (arXiv:2611.34383) \[Preprint\]. [https\://arxiv.org/abs/2611.34383](https://arxiv.org/abs/2611.34383)

Rodenbeck, S., Gough, E., et al. (2025). Providing on-prem GenAI inference services to a campus community. In *Practice and Experience in Advanced Research Computing 2025* (pp. 1–4). ACM. [https\://doi.org/10.1145/3708035.3736039](https://doi.org/10.1145/3708035.3736039)

**13\. Microsoft – Enterprise data protection**

[Microsoft Copilot Chat Privacy and Protections](https://learn.microsoft.com/en-us/copilot/plan/privacy-and-protections) (updated 19 November 2026)  
