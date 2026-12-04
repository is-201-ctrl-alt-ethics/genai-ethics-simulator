# **Review of Related Literature:** 

# **Sustainability of Generative AI Use**

> **Corrected 2026-12-04** against the primary sources, per `docs/research/reviews/susada-sustainability.md`
> (verdicts and evidence for every change). The raw version is in git history (commit `cf0555c`).
> Claims marked ***(Assumption)*** have no source yet; the model must label them as assumptions.

## **Introduction**

The literature agrees that generative AI (GenAI) has a real and growing resource cost. It disagrees on how large that cost is per use and on whether efficiency gains will keep it in check. Since ChatGPT launched in late 2022, GenAI has moved from research labs into daily work. Organizations now promote it as a productivity tool, while researchers ask what it costs the planet and the people who build it.

This review looks at "sustainability of GenAI use" in two senses. The first is environmental: the electricity, carbon, water and hardware that training and running models require. The second is social, economic and organizational: who carries the hidden costs, and how institutions can adopt GenAI responsibly over the long term.

The review covers peer-reviewed studies, conference papers, agency reports and company disclosures published mainly between 2019 and 2026\. It moves from the conceptual framing, to the environmental evidence, to social and organizational concerns, to policy, and ends with a synthesis and the gaps that remain.

## **Conceptual framework**

Most authors build on van Wynsberghe's (2021) split between "AI for sustainability" and "the sustainability of AI." The first asks how AI can help solve problems like climate change. The second asks whether developing and using AI is itself sustainable. This review sits in the second camp.

The sustainability of AI is usually framed with the triple bottom line: environmental, social and economic outcomes. Researchers also borrow from life-cycle assessment, which counts impacts across a model's whole life rather than at one stage:

1. Hardware manufacture (embodied carbon, minerals, chips)  
2. Training (a large one-time energy cost)  
3. Inference, the everyday use of the model (small per query, but repeated billions of times)  
4. End of life (retired servers and e-waste)

Two more ideas recur. Schwartz et al. (2020) set "Green AI," which reports efficiency alongside accuracy, against "Red AI," which buys accuracy with ever more compute. Rebound effects, or Jevons' paradox, warn that efficiency gains can raise total consumption by making use cheaper (Luccioni, Strubell, & Crawford, 2025). These ideas organize the findings below.

## **Energy and carbon footprint**

GenAI's electricity demand is rising fast at the system level, even as the cost of a single query falls. This tension runs through the whole energy literature.

**Training.** Strubell, Ganesh and McCallum (2019) were among the first to show that training large language models carries a heavy carbon cost (Table 1), and they urged researchers to report training time and sensitivity to hyperparameters so that computational costs can be compared (Sec. 5). Patterson et al. (2022) answered that four practices, which they called the "4Ms," can cut training energy by up to 100 times and emissions by up to 1,000 times. The four are efficient model design, specialized machines, cloud mechanization and choosing low-carbon locations ([Patterson et al., 2022](https://arxiv.org/abs/2204.05149)). They expected training emissions to plateau and then decline. Both the authors and the data come from a single provider, Google.

**Inference.** Later work shifted attention from training to everyday use. Luccioni, Jernite and Strubell (2024) found that general-purpose generative models use far more energy than task-specific models for the same task, even at similar size. Multi-purpose generative architectures were "orders of magnitude more expensive" than task-specific systems, even controlling for parameter count; across tasks, image generation averaged 2.9 kWh per 1,000 inferences, over 60 times text generation (Sec. 4.1). They argue that a generative model's usefulness should be weighed against that extra cost ([Luccioni et al., 2024](https://arxiv.org/abs/2311.16863)). De Vries (2023) estimated that, if projected AI server shipments materialize, those servers could use 85.4–134.0 TWh a year by 2027\. In a worst-case scenario, with AI added to every Google search, Google's AI alone could use as much electricity as Ireland (29.3 TWh a year) ([de Vries, 2023](https://doi.org/10.1016/j.joule.2023.09.004)).

Per-query figures are contested. Google's production measurement put a median Gemini text prompt at 0.24 Wh, 0.03 g CO2e and 0.26 mL of water. It also reported that energy and carbon per prompt fell 33-fold and 44-fold over one year ([Elsworth et al., 2025](https://arxiv.org/abs/2508.15734)). Counting only active accelerators would cut the figure to 0.10 Wh, which Google itself treats as an underestimate. The paper is a preprint and has not been peer reviewed. Independent researchers, Ren among them, say company figures leave out important parts of the footprint ***(Assumption)***; Li et al. (2025) make this scope argument for water. A median text prompt also says little about image, video or agentic workloads.

**System level.** The International Energy Agency projects that data-centre electricity use will more than double to about 945 TWh by 2030\. That is slightly more than Japan uses today, and AI is the main driver ([IEA, 2025](https://www.iea.org/reports/energy-and-ai/executive-summary)). That would be just under 3% of global electricity in 2030, up from about 1.5% (415 TWh) in 2024 (IEA, 2025, p. 63). The effect is concentrated, though. Data centres are expected to account for nearly half of U.S. electricity demand growth to 2030, and for more than 20% of demand growth across advanced economies. A 16 April 2026 IEA release reported that data-centre electricity demand "soared by 17% in 2025" ([IEA, 2026](https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions)).

## **Water footprint and material resources**

Water and hardware get less attention than carbon, yet the evidence suggests both are significant.

**Water.** Li, Yang, Islam and Ren (2025) separate water withdrawal from water consumption. They also distinguish on-site cooling water (scope 1\) from the water used to generate the electricity (scope 2). They estimate that training GPT-3 in Microsoft's U.S. data centres could directly evaporate about 700,000 litres of on-site (scope-1) freshwater, or 5.4 million litres including scope-2 water. Global AI demand could account for 4.2–6.6 billion cubic metres of water withdrawal in 2027 ([Li et al., 2025](https://doi.org/10.1145/3724499)). They note that model cards routinely include carbon emissions while even on-site water use is missing. The gap between their per-prompt estimates and Google's (2025) comes mostly from different scopes: Google counted on-site cooling only, while Ren counts off-site electricity water as well. Water stress is also local. The same litre matters more in a drought-prone region than in a wet one.

**E-waste and hardware.** Wang et al. (2024) applied a computational-power-driven material flow analysis to large language models. They projected that GenAI could generate 1.2–5 million tonnes of cumulative e-waste between 2020 and 2030, depending on how fast it is adopted. Circular-economy strategies such as extending server life and reusing components could cut this by 16–86% ([Wang et al., 2024](https://doi.org/10.1038/s43588-024-00712-6)). The waste comes from GPUs, circuit boards, memory and backup batteries, some of which contain hazardous materials. Crawford (2024) adds that much of this footprint is undisclosed, which makes independent checks difficult.

## **Social and economic sustainability**

The social literature argues that GenAI's costs fall unevenly: on low-wage workers in the Global South, and on communities near data centres.

**Hidden labour.** Models depend on people who collect, label and moderate data, often through outsourcing firms in Kenya, Uganda, India and the Philippines. Fieldwork at three of Sama's East African delivery centres found that commercial pressure tends to limit the social benefits that "impact sourcing" promises. The authors argue that this casts doubt on the ethics of AI products built on that work ([Muldoon et al., 2024](https://doi.org/10.1007/s00146-023-01824-9)). Fairwork's 2025 follow-up gave Sama 3 out of 10, citing gaps in living wage, social and employment security, management, and collective representation (Fairwork, 2025, p. 3). A 2026 survey of Kenyan data labellers had a small sample of 57, yet it found that medical insurance, the most common benefit, covered only about one in five workers ([Tijdens & Bhattacharya, 2026](https://wageindicator.org/ai/what-we-do/publications/2026/data-labelers-kenya/)).

**Local burdens and equity.** Data centres cluster where land, power and connectivity are cheap or close to users. That clustering strains local grids and water supplies (IEA, 2025; Li et al., 2025). The benefits, such as productivity and new services, mostly reach richer users and firms. This raises distributional and digital-divide concerns that the environmental studies rarely measure. ***(Assumption)***

**Economic sustainability.** Investment in data centres nearly doubled after 2022 to about USD 500 billion in 2024 (IEA, 2025). Some authors ask whether that spending, and the energy it locks in, is justified by the value GenAI actually delivers. De Vries (2023) warns against adding AI where it is not really needed. Luccioni et al. (2024) make the same point about using general-purpose models for narrow tasks.

## **Sustainable use in organizations and the Japan/APAC context**

Studies of sustainable GenAI use point to choices that organizations and individuals control, even though they cannot change how models are built.

**Right-sizing the model.** The clearest evidence-based practice is to match the model to the task. Smaller or task-specific models can do routine classification, extraction or translation at a fraction of the energy of a large generative model (Luccioni et al., 2024). Patterson et al.'s (2022) "map" practice adds that where and when workloads run matters, because grid carbon intensity varies widely.

**Efficiency is necessary but not sufficient.** Per-prompt efficiency has improved sharply (Elsworth et al., 2025). Luccioni, Strubell and Crawford (2025) argue that cheaper, faster AI invites more use, including energy-heavy agentic and multimodal tasks. Total impact can therefore rise even as each query gets cleaner. Governing demand, by deciding which uses are worth their cost, is part of using GenAI sustainably and not a side issue.

**Measurement inside organizations.** Tools such as the ML.ENERGY benchmark (Chung et al., 2025) and CodeCarbon, which Hugging Face's AI Energy Score uses (Elsworth et al., 2025), let teams estimate the energy of their own workloads. Most enterprise users rely on vendor APIs, however, and get no usage-level energy or water data. This limits how far corporate sustainability reports can cover AI.

**Japan and APAC.** Japan illustrates the system-level stakes. After years of falling demand, national grid forecasts reversed in 2024 because of planned data centres and chip plants ***(Assumption)***. The IEA expects data centres to account for more than 20% of electricity demand growth to 2030 across advanced economies (IEA, 2025); a Japan-specific share is not in its executive summary. The Mitsubishi Research Institute (2024) proposes two ways to keep GenAI within power limits: choosing the right AI model for each use, and developing more efficient semiconductors. Similar pressures are reported in Malaysia and other fast-growing APAC data-centre markets.

## **Policy, measurement and reporting**

Regulation is starting to require energy disclosure, but current rules cover training far better than use.

The EU AI Act is the most developed example. Under Article 53(1)(a) and Annex XI, point 2(e), providers of general-purpose AI models must document the "known or estimated energy consumption of the model". Where energy use is unknown, they may estimate it from the compute used. The General-Purpose AI Code of Practice (European Commission, July 2025) offers a Model Documentation Form for this ([Bundesnetzagentur, n.d.](https://bundesnetzagentur.de/EN/Areas/Digitalisation/AI/12_EnergyEfficiency/start.html)). Article 40(2) also asks for standards on reducing energy and resource consumption and on the energy-efficient development of general-purpose models. Article 95(2)(b) puts environmental sustainability into voluntary codes of conduct.

Critics point to two gaps. First, the duty focuses on training. De Vries-Gao (2025) notes that the Act requires general-purpose model providers to disclose energy consumption for model training, while inference accounted for most of Google's AI electricity costs in 2019-2021 and is likely an even greater factor now. Second, water and embodied hardware impacts are barely addressed. Li et al. (2025) and Wang et al. (2024) both call for water and e-waste reporting to sit beside carbon.

There is no common method for per-query footprints. Google's 2025 methodology is a step toward comparability, but it is self-reported and its boundaries are disputed. Researchers call for independent, standardized and audited measurement covering energy, carbon, water and hardware across the full life cycle (Luccioni et al., 2025; Li et al., 2025).

## **Case: data centres in Chiba and community claims**

Chiba Prefecture shows the local side of GenAI's footprint. A municipality can depend on data-centre tax revenue while its residents contest new facilities in court. Peer-reviewed work on this case is still scarce. Most of the evidence comes from news reports, municipal records and industry guidelines, so this section draws on grey literature.

**Why Inzai.** Inzai became known as Japan's "data centre Ginza" because of years of infrastructure building, rail and expressway access to Tokyo, and firm, low-risk ground. Facilities began arriving in the early 2000s, helped by tax incentives from the city and prefecture. Fixed-asset tax, much of it paid by data centres, made up 51.0% of the city's tax revenue in FY2024 ([Narihirabashi, 2025](https://www.itmedia.co.jp/business/articles/2507/06/news003.html)). Inzai hosts at least ten data centres, including one used by Google ([AFP via The Star, 2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/18/opposition-to-data-centres-grows-in-cramped-urban-japan)). Employment benefits are limited, because few staff work at a site once it is running. ***(Assumption)***

**Community claims.** The best-documented dispute is Colt's "Inzai 5," a planned data centre 52 metres tall, a five-minute walk from the nearest station ([The Japan Times via BHRRC, 2026](https://www.business-humanrights.org/fr/derni%C3%A8res-actualit%C3%A9s/Japan-Conflicts-with-local-residents-over-data-centre-construction-highlight-delays-in-laws-keeping-up-with-AI-advances/)). When plans for the station-front building surfaced in April 2025, the city "was flooded with calls of concern", and Mayor Kengo Fujishiro wrote that it was "not an appropriate location for this facility" ([Kawasumi, 2025](https://web.archive.org/web/20250719135714/https://english.kyodonews.net/articles/-/55544)). The figure of more than 100 complaints is in neither Kyodo nor the BHRRC summary ***(Assumption)***. Some asked whether a building that few people enter belongs in front of a station. In 2025 residents submitted objections to the city council against new construction (Narihirabashi, 2025). In March 2026 ten residents of three nearby condominiums sued the private inspection company that issued the building permit (The Japan Times via BHRRC, 2026). Reuters (2026) reports that residents are suing both the city and the private inspection body Japan ERI, arguing that the 32-megawatt facility was "wrongly permitted as an office". A similar suit was filed over a project in neighbouring Shiroi ([Jiji Press via Adnkronos, 2026](https://english.adnkronos.com/2026/07/23/data-center-construction-causing-friction-with-locals-in-japan/)). Residents cite noise, waste heat, safety risks from battery storage and backup fuel, blocked sunlight, traffic and visual dominance ([Cybernews, 2026](https://cybernews.com/ai-news/urban-japan-pushes-back-against-new-data-centers/)). A handout posted on Shiroi City's website summarizes residents' written objections to the "Tomigaya DC" project. Of 290 written opinions, 273 opposed the project. Objectors argued that it conflicted with a community development plan that the local residents' association drafted with the city, and that it "clearly lacks harmony" with existing homes and the natural environment ([Shiroi City, n.d.](https://www.city.shiroi.chiba.jp/material/files/group/38/R7toujitsu1.pdf)).

**Planning versus perception.** Some commentators note that the Inzai site is zoned commercial, so a data centre fits its planned use. In their view, the nearby condominiums are the departure from the zoning (Narihirabashi, 2025). Residents' lawyer Satoshi Oikawa answers that Japanese law "is not catching up with the situation" (AFP, 2026). Data centres are treated like ordinary buildings even though their effects are closer to industrial ones.

**Responses.** Inzai began considering limits on data centres near homes ([Kawasumi, 2025](https://web.archive.org/web/20250719135714/https://english.kyodonews.net/articles/-/55544)). Nearby Nagareyama withdrew a plan, first floated in 2022, for a data centre south of city hall after residents opposed it (Kawasumi, 2025). In May 2026 the Japan Data Center Council issued its *Data Center Regional Coexistence Guidelines*, which stress careful dialogue with local communities (JDCC, 2026); Jiji Press reports that they call for detailed discussions with nearby residents and local governments (Jiji Press, 2026). In Tokyo's Hino, a residents' association has asked that a planned 72-metre data centre be paused until it meets the city's 25-metre height limit for apartment buildings, and in April 2025 Koto Ward began requiring operators to post construction notices earlier and to show where heat-emitting outdoor units will go (Kawasumi, 2025). These cases suggest that Chiba is an early case of a national pattern. The literature calls this a governance gap: national energy plans welcome data centres, while municipalities lack the tools to manage where they go.

## **Pax Silica and the Philippines**

Pax Silica brings the sustainability debate to the upstream end of GenAI's supply chain: chips, critical minerals and AI-ready industrial land. There are no peer-reviewed studies on it yet. This section therefore weighs three kinds of sources differently:

| Source type | Examples | How it is used here |
| :---- | :---- | :---- |
| Official statements and news reporting | DENR via *The Philippine Star*; BCDA via *Daily Tribune*; U.S. State Department | Factual claims (what was signed, assessed or estimated) |
| Policy analysis | UP School of Economics discussion paper; ISEAS Perspective; Lowy Institute; Australian Institute of International Affairs | Arguments and interpretations, attributed to their authors |
| Advocacy and opinion | Al Jazeera opinion; Center for Environmental Concerns–Philippines policy brief | Community and civil-society claims, reported as claims, not findings |

**What it is.** Pax Silica is a U.S.-led initiative to build secure technology supply chains among partner countries. The State Department announced on 26 March 2026 that it intends, working with Congress, to allocate USD 250 million to a Pax Silica Fund ([Ramer, 2026](https://avasant.com/report/pax-silica-and-the-philippines-what-the-new-economic-security-zone-means-for-global-supply-chains/); U.S. Department of State, n.d.). The declaration was first signed in December 2025; the State Department lists signatories including Japan, Australia, India, Israel, South Korea, Singapore, the U.K., the Netherlands and the EU ([U.S. Department of State, n.d.](https://www.state.gov/pax-silica); Castillo, 2026a). On 16 April 2026, U.S. Under Secretary Jacob Helberg announced the Philippines' formal inclusion ([Ragas, 2026](https://www.internationalaffairs.org.au/?p=39635)). The Philippine component centres on about 4,000 acres (about 1,620 hectares) in New Clark City, Tarlac, planned as a "Golden Node" for "AI-native investment acceleration hubs" ([Bases Conversion and Development Authority \[BCDA\], 2026](https://www.bcda.gov.ph/news/new-clark-city-serve-ai-hub-under-us-led-pax-silica-initiative)).

**Development case.** Supporters see a chance to move beyond assembly and outsourcing. Balaoing-Pelkmans (2026) argues that success depends less on how much investment arrives than on building Filipino engineering and organizational capability. She warns against the hub becoming an enclave. Her paper does not analyse energy, water or environmental impacts, which is itself a gap. In a policy commentary, Gamboa and Baladjay (2026) support the initiative conditionally. They argue that if the economic corridor stalls, the country would keep exporting raw nickel while ASEAN neighbours move ahead ([ISEAS, 2026](https://www.iseas.edu.sg/articles-commentaries/iseas-perspective/2026-73-pax-silica-the-luzon-economic-corridor-and-the-dilemma-of-philippine-economic-security/)).

**Sustainability and community claims.** These largely mirror the concerns raised about Chiba, at a larger scale. Each point is labelled by the strength of its evidence:

* **Environmental assessment (official).** The DENR Secretary told a Senate hearing that no environmental impact assessment had been applied for or processed for Pax Silica. The Environmental Management Bureau director said the Environmental Compliance Certificate issued for BCDA's development plan covers the entire area, while the 1,600 hectares have "no specific projects" yet ([Antonio, 2026](https://www.philstar.com/headlines/2026/08/31/2552980/denr-pax-silicas-environmental-impact-not-assessed)). Gamboa and Baladjay (2026), reporting critics' arguments, call this "a more concrete and verifiable gap" than the sovereignty debate.  
* **Water (official estimate).** BCDA's initial assessment puts the hub's demand at 65–90 million litres a day, up to 36 Olympic-sized pools ([Daily Tribune, 2026](https://tribune.net.ph/2026/08/14/up-90-million-liters-of-water-per-day-needed-for-us-backed-pax-silica-says-bcda)). BCDA points to rainwater harvesting, storage and recycling, with desalination as an additional option (Gamboa & Baladjay, 2026). An advocacy brief adds that cooling demand peaks during heat and drought, when supply is lowest ([*Pax Silica and the cost of "progress"*, 2026](https://www.cecphils.org/wp-content/uploads/2026/09/Policy-Brief-Pax-Silica-and-the-Cost-of-Progress.pdf)). An opinion writer links this risk to a very strong El Niño that PAGASA expected to persist into the first half of 2027 (Qassem, 2026).  
* **Energy (mixed sources).** The same advocacy brief cites a BCDA official, via GMA News, for about 3 GW at full development; its upper figure of 5 GW has no source. At 3 GW the hub would use about 26 TWh a year, which the brief puts at roughly 20% of national electricity use; the national total behind that share is not given (*Pax Silica and the cost of "progress"*, 2026). No official document with these figures was found. Policy commentators note that the Malampaya gas field is expected to run out by 2027 (Gamboa & Baladjay, 2026). PwC Philippines notes that the country's electricity prices "have long been among the highest in the region" ([PwC, 2026](https://www.pwc.com/ph/en/tax/tax-publications/taxwise-or-otherwise/2026/pax-silica-more-than-a-tax-incentive-story.html)).  
* **Land and Indigenous peoples (contested).** An opinion piece reports that about 200 residents of the Aeta Hungey community in Sapang Kawayan could lose homes, farmland, water sources and burial grounds. It adds that their ancestral-domain claim, dating to 1994, is unresolved ([Qassem, 2026](https://www.aljazeera.com/opinions/2026/11/18/pax-silica-is-the-new-face-of-us-imperialism-in-the-philippines)). BCDA disputes this, saying the site lies outside ancestral domains (Gamboa & Baladjay, 2026).  
* **Upstream mining (advocacy).** The advocacy brief argues that the hub's footprint would extend to mining areas such as Dinagat, Zambales and Palawan if companies transport ores from them to New Clark City (*Pax Silica and the cost of "progress"*, 2026).  
* **Sovereignty (opinion versus analysis).** Critics frame the initiative as a new form of U.S. influence (Qassem, 2026). Policy analysts see a strategic chance to capture investment ([Camba, 2026](https://www.lowyinstitute.org/the-interpreter/the-philippines-has-a-golden-chance-to-get-pax-silica-right)).

**Link to this review.** Read with the Chiba case, Pax Silica shows that GenAI's footprint is also a supply-chain question. The chips, minerals, water and land behind AI services are increasingly sourced in places like Central Luzon. The main safeguards proposed are an "unbiased" EIA, consultation with Indigenous communities, published water and power plans, and investment in renewables (Gamboa & Baladjay, 2026). They match the transparency demands made of data centres in Japan and Europe.

## **Synthesis and research gaps**

Overall, the evidence shows GenAI becoming more efficient per use but more resource-hungry in total. Whether its use is sustainable depends less on technical efficiency than on how much it is used, for what, and where.

| Dimension | Key sources | Main finding | Point of debate |
| :---- | :---- | :---- | :---- |
| Energy and carbon (system) | IEA (2025, 2026); de Vries (2023) | Data-centre electricity set to roughly double to about 945 TWh by 2030, driven by AI | Projections are uncertain and depend on adoption |
| Energy (per use) | Elsworth et al. (2025); Luccioni et al. (2024) | Per-prompt energy is small and falling; generative models cost far more than task-specific ones | Company figures are self-reported, with disputed boundaries |
| Training | Strubell et al. (2019); Patterson et al. (2022) | Training is costly, but best practices can cut emissions sharply | Optimism rests largely on one provider's data |
| Water | Li et al. (2025) | Water footprint is large, local and rarely disclosed | Whether off-site electricity water is counted |
| E-waste | Wang et al. (2024) | 1.2–5 Mt cumulative by 2030; circular strategies cut 16–86% | Scenario-based, not a forecast |
| Rebound | Luccioni, Strubell, & Crawford (2025) | Efficiency gains can raise total use | Size of rebound not yet measured for AI |
| Social | Muldoon et al. (2024); Fairwork (2025) | Data work is precarious and poorly protected | Few large-sample studies |
| Policy | EU AI Act; de Vries-Gao (2025) | Disclosure exists, mainly for training energy | Inference, water and hardware left out |

The review points to five gaps:

1. **No independent per-use measurement.** Most per-query figures come from providers or from outside estimates built on assumptions. Audited, comparable data across vendors is missing.  
2. **Inference and agentic use.** Studies focus on text prompts and training. Image, video, reasoning and agent workloads are barely measured.  
3. **Rebound at the organizational level.** There is little empirical work on whether GenAI adoption raises or lowers an organization's total footprint once productivity effects are counted.  
4. **Users' awareness and behaviour.** Few studies examine whether employees know GenAI's footprint, or whether guidance such as choosing smaller models changes how they use it.  
5. **Regional evidence.** Research centres on the U.S. and Europe. Japan, the Philippines and wider APAC lack local studies of GenAI's energy, water and labour impacts, even as data-centre demand there grows quickly.

## **References**

AFP. (2026, July 18). Opposition to data centres grows in cramped urban Japan. *The Star*. [https\://www\.thestar.com.my/aseanplus/aseanplus-news/2026/07/18/opposition-to-data-centres-grows-in-cramped-urban-japan](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/18/opposition-to-data-centres-grows-in-cramped-urban-japan)

Antonio, J. (2026, August 31). DENR: Pax Silica's environmental impact not assessed. *The Philippine Star*. [https\://www\.philstar.com/headlines/2026/08/31/2552980/denr-pax-silicas-environmental-impact-not-assessed](https://www.philstar.com/headlines/2026/08/31/2552980/denr-pax-silicas-environmental-impact-not-assessed)

Ragas, K. (2026, August 27). *Dissecting the "Pax" in Pax Silica and Manila's opportunity*. Australian Institute of International Affairs. [https\://www\.internationalaffairs.org.au/?p=39635](https://www.internationalaffairs.org.au/?p=39635)

Ramer, E. (2026, May). Avasant. *Pax Silica and the Philippines: What the new economic security zone means for global supply chains*. [https\://avasant.com/report/pax-silica-and-the-philippines-what-the-new-economic-security-zone-means-for-global-supply-chains/](https://avasant.com/report/pax-silica-and-the-philippines-what-the-new-economic-security-zone-means-for-global-supply-chains/)

Balaoing-Pelkmans, E. A. (2026). *Pax Silica and the Philippine industrial upgrading challenge: A Tatak Pinoy strategy perspective* (UPSE Discussion Paper No. 2026-06). University of the Philippines School of Economics. [https\://pre.econ.upd.edu.ph/upsedp/index.php/dp/article/download/1573/1061](https://pre.econ.upd.edu.ph/upsedp/index.php/dp/article/download/1573/1061)

Bases Conversion and Development Authority. (2026, April 20). *New Clark City to serve as AI hub under US-led Pax Silica Initiative*. [https\://www\.bcda.gov.ph/news/new-clark-city-serve-ai-hub-under-us-led-pax-silica-initiative](https://www.bcda.gov.ph/news/new-clark-city-serve-ai-hub-under-us-led-pax-silica-initiative)

Bundesnetzagentur. (n.d.). *Energy and resource efficiency*. [https\://bundesnetzagentur.de/EN/Areas/Digitalisation/AI/12\_EnergyEfficiency/start.html](https://bundesnetzagentur.de/EN/Areas/Digitalisation/AI/12_EnergyEfficiency/start.html)

Chung, J.-W., Ma, J., Wu, R., Liu, J., Kweon, O. J., Xia, Y., Wu, Z., & Chowdhury, M. (2025). *The ML.ENERGY benchmark: Toward automated inference energy measurement and optimization* (arXiv:2505.06371; NeurIPS 2025 Datasets and Benchmarks track). [https\://arxiv.org/abs/2505.06371](https://arxiv.org/abs/2505.06371)

Crawford, K. (2024). Generative AI's environmental costs are soaring — and mostly secret. *Nature, 626*(8000), 693\. [https\://doi.org/10.1038/d41586-024-00478-x](https://doi.org/10.1038/d41586-024-00478-x)

Cybernews. (2026). *Urban Japan pushes back against new data centers*. [https\://cybernews.com/ai-news/urban-japan-pushes-back-against-new-data-centers/](https://cybernews.com/ai-news/urban-japan-pushes-back-against-new-data-centers/)

Daily Tribune. (2026, August 14). Up 90 million liters of water per day needed for U.S.-backed Pax Silica, says BCDA. [https\://tribune.net.ph/2026/08/14/up-90-million-liters-of-water-per-day-needed-for-us-backed-pax-silica-says-bcda](https://tribune.net.ph/2026/08/14/up-90-million-liters-of-water-per-day-needed-for-us-backed-pax-silica-says-bcda)

de Vries, A. (2023). The growing energy footprint of artificial intelligence. *Joule, 7*(10), 2191–2194. [https\://doi.org/10.1016/j.joule.2023.09.004](https://doi.org/10.1016/j.joule.2023.09.004)

Elsworth, C., et al. (2025). *Measuring the environmental impact of delivering AI at Google scale* (arXiv:2508.15734; preprint, not peer reviewed). arXiv. [https\://arxiv.org/abs/2508.15734](https://arxiv.org/abs/2508.15734)

Fairwork. (2025). *Fairwork AI supply chain assessment: Sama 2025*. Oxford Internet Institute. [https\://www\.bmz-digital.global/wp-content/uploads/2025/12/Fairwork-Report-Sama\_2025.pdf](https://www.bmz-digital.global/wp-content/uploads/2025/12/Fairwork-Report-Sama_2025.pdf) (the original oii.ox.ac.uk link returns 404)

Gamboa, F. P., & Baladjay, D. M. (2026). *Pax Silica, the Luzon Economic Corridor and the dilemma of Philippine economic security* (ISEAS Perspective 2026/73). ISEAS–Yusof Ishak Institute. [https\://www\.iseas.edu.sg/articles-commentaries/iseas-perspective/2026-73-pax-silica-the-luzon-economic-corridor-and-the-dilemma-of-philippine-economic-security/](https://www.iseas.edu.sg/articles-commentaries/iseas-perspective/2026-73-pax-silica-the-luzon-economic-corridor-and-the-dilemma-of-philippine-economic-security/)

International Energy Agency. (2025). *Energy and AI*. IEA. [https\://www\.iea.org/reports/energy-and-ai](https://www.iea.org/reports/energy-and-ai/executive-summary)

International Energy Agency. (2026, April 16). *Data centre electricity use surged in 2025, even with tightening bottlenecks driving a scramble for solutions* \[Press release\]. [https\://www\.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions](https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions)

Japan Times. (2026, June 21). Japan's AI goldrush faces backlash as data centers sprout up in urban areas \[Summarized by Business & Human Rights Resource Centre\]. [https\://www\.business-humanrights.org/fr/derni%C3%A8res-actualit%C3%A9s/Japan-Conflicts-with-local-residents-over-data-centre-construction-highlight-delays-in-laws-keeping-up-with-AI-advances/](https://www.business-humanrights.org/fr/derni%C3%A8res-actualit%C3%A9s/Japan-Conflicts-with-local-residents-over-data-centre-construction-highlight-delays-in-laws-keeping-up-with-AI-advances/)

Jiji Press. (2026, July 23). Data center construction causing friction with locals in Japan. *Adnkronos*. [https\://english.adnkronos.com/2026/07/23/data-center-construction-causing-friction-with-locals-in-japan/](https://english.adnkronos.com/2026/07/23/data-center-construction-causing-friction-with-locals-in-japan/)

Kawasumi, H. (2025, June 16). Feature: Tokyoites push back against IT giants' encroaching data behemoths. *Kyodo News*. https\://english.kyodonews.net/articles/-/55544 (expired; archived copy: [https\://web.archive.org/web/20250719135714/https\://english.kyodonews.net/articles/-/55544](https://web.archive.org/web/20250719135714/https://english.kyodonews.net/articles/-/55544)). Also reprinted by *Japan Today*.

Li, P., Yang, J., Islam, M. A., & Ren, S. (2025). Making AI less "thirsty". *Communications of the ACM, 68*(7), 54–61. [https\://doi.org/10.1145/3724499](https://doi.org/10.1145/3724499) 

Camba, A. (2026, June 12). *The Philippines has a golden chance to get Pax Silica right*. The Interpreter, Lowy Institute. [https\://www\.lowyinstitute.org/the-interpreter/the-philippines-has-a-golden-chance-to-get-pax-silica-right](https://www.lowyinstitute.org/the-interpreter/the-philippines-has-a-golden-chance-to-get-pax-silica-right)

Luccioni, A. S., Jernite, Y., & Strubell, E. (2024). Power hungry processing: Watts driving the cost of AI deployment? In *Proceedings of the 2024 ACM Conference on Fairness, Accountability, and Transparency* (pp. 85–99). ACM. [https\://doi.org/10.1145/3630106.3658542](https://doi.org/10.1145/3630106.3658542)

Luccioni, A. S., Strubell, E., & Crawford, K. (2025). From efficiency gains to rebound effects: The problem of Jevons' paradox in AI's polarized environmental debate. In *Proceedings of the 2025 ACM Conference on Fairness, Accountability, and Transparency* (pp. 76–88). ACM. [https\://doi.org/10.1145/3715275.3732007](https://doi.org/10.1145/3715275.3732007)

Castillo, J. (2026a, July 22). Pax Silica, explained. *Manila Bulletin*. [https\://mb.com.ph/2026/07/22/pax-silica-explained](https://mb.com.ph/2026/07/22/pax-silica-explained)

Lo, R. W. (2026b, July 28). Pax Silica: Boon or bane? \[Opinion\]. *Manila Bulletin*. [https\://mb.com.ph/2026/07/28/pax-silica-boon-or-bane](https://mb.com.ph/2026/07/28/pax-silica-boon-or-bane) (not cited in the text)

Narihirabashi, W. \[業平橋渉\]. (2025, July 6). “巨額の税収源”か“不気味な箱”か――データセンター建設に揺れる街の本音 \[“A huge source of tax revenue” or “an eerie box”? The real feelings of a town shaken by data-centre construction\]. *ITmedia Business Online* (Merkmal). [https\://www\.itmedia.co.jp/business/articles/2507/06/news003.html](https://www.itmedia.co.jp/business/articles/2507/06/news003.html)

Mitsubishi Research Institute. (2024). *Impact of widespread use of generative AI on Japan's electricity demand*. [https\://www\.mri.co.jp/en/knowledge/insight/20241115.html](https://www.mri.co.jp/en/knowledge/insight/20241115.html)

Muldoon, J., Cant, C., Graham, M., & Ustek Spilda, F. (2025). The poverty of ethical AI: Impact sourcing and AI supply chains. *AI & Society, 40*(2), 529–543 (first published online 2023). [https\://doi.org/10.1007/s00146-023-01824-9](https://doi.org/10.1007/s00146-023-01824-9)

Patterson, D., Gonzalez, J., Hölzle, U., Le, Q., Liang, C., Munguia, L.-M., Rothchild, D., So, D., Texier, M., & Dean, J. (2022). The carbon footprint of machine learning training will plateau, then shrink. *Computer, 55*(7), 18–28. [https\://doi.org/10.1109/MC.2022.3148714](https://doi.org/10.1109/MC.2022.3148714) (open copy: arXiv:2204.05149)

*Pax Silica and the cost of "progress"* \[Policy brief\]. (2026, September). Center for Environmental Concerns–Philippines. [https\://www\.cecphils.org/wp-content/uploads/2026/09/Policy-Brief-Pax-Silica-and-the-Cost-of-Progress.pdf](https://www.cecphils.org/wp-content/uploads/2026/09/Policy-Brief-Pax-Silica-and-the-Cost-of-Progress.pdf)

PwC Philippines. (2026). *Pax Silica: More than a tax incentive story*. [https\://www\.pwc.com/ph/en/tax/tax-publications/taxwise-or-otherwise/2026/pax-silica-more-than-a-tax-incentive-story.html](https://www.pwc.com/ph/en/tax/tax-publications/taxwise-or-otherwise/2026/pax-silica-more-than-a-tax-incentive-story.html)

Qassem, N. M. (2026, November 18). Pax Silica is the new face of US imperialism in the Philippines \[Opinion\]. *Al Jazeera*. [https\://www\.aljazeera.com/opinions/2026/11/18/pax-silica-is-the-new-face-of-us-imperialism-in-the-philippines](https://www.aljazeera.com/opinions/2026/11/18/pax-silica-is-the-new-face-of-us-imperialism-in-the-philippines)

Reuters. (2026, November 26). Japan's data center boom faces growing revolt from urban residents. *The Korea Times*. [https\://www\.koreatimes.co.kr/world/20261126/japans-data-center-boom-faces-growing-revolt-from-urban-residents](https://www.koreatimes.co.kr/world/20261126/japans-data-center-boom-faces-growing-revolt-from-urban-residents)

Schwartz, R., Dodge, J., Smith, N. A., & Etzioni, O. (2020). Green AI. *Communications of the ACM, 63*(12), 54–63. [https\://doi.org/10.1145/3381831](https://doi.org/10.1145/3381831)

Shiroi City. (n.d.). *富ヶ谷DC意見書概要 当日配布資料１* \[Summary of written opinions on the Tomigaya DC project: Handout 1\] \[Meeting handout\]. [https\://www\.city.shiroi.chiba.jp/material/files/group/38/R7toujitsu1.pdf](https://www.city.shiroi.chiba.jp/material/files/group/38/R7toujitsu1.pdf)

Japan Data Center Council. (2026, May 1). *データセンター地域共生ガイドライン* \[Data center regional coexistence guidelines\] \[Announcement\]. [https\://www\.jdcc.or.jp/%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b/7389/](https://www.jdcc.or.jp/%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b/7389/)

Strubell, E., Ganesh, A., & McCallum, A. (2019). Energy and policy considerations for deep learning in NLP. In *Proceedings of the 57th Annual Meeting of the Association for Computational Linguistics* (pp. 3645–3650). Association for Computational Linguistics. [https\://doi.org/10.18653/v1/P19-1355](https://doi.org/10.18653/v1/P19-1355)

Tijdens, K. G., & Bhattacharya, L. (2026). *Work and wages of data workers in Kenya* \[Research report\]. WageIndicator Foundation. [https\://wageindicator.org/ai/what-we-do/publications/2026/data-labelers-kenya/](https://wageindicator.org/ai/what-we-do/publications/2026/data-labelers-kenya/)

U.S. Department of State. (n.d.). *Pax Silica*. [https\://www\.state.gov/pax-silica](https://www.state.gov/pax-silica)

van Wynsberghe, A. (2021). Sustainable AI: AI for sustainability and the sustainability of AI. *AI and Ethics, 1*(3), 213–218. [https\://doi.org/10.1007/s43681-021-00043-6](https://doi.org/10.1007/s43681-021-00043-6)

de Vries-Gao, A. (2025). Artificial intelligence: Supply chain constraints and energy implications. *Joule, 9*(6), Article 101961. [https\://doi.org/10.1016/j.joule.2025.101961](https://doi.org/10.1016/j.joule.2025.101961)

VU Amsterdam. (2025). *AI rapidly on its way to becoming the largest energy consumer* \[News release on de Vries-Gao, Joule\]. [https\://vu.nl/en/news/2025/ai-rapidly-on-its-way-to-becoming-the-largest-energy-consumer](https://vu.nl/en/news/2025/ai-rapidly-on-its-way-to-becoming-the-largest-energy-consumer) (now 404; Wayback snapshot of 14 January 2026; claim checked in the paper)

Wang, P., Zhang, L.-Y., Tzachor, A., & Chen, W.-Q. (2024). E-waste challenges of generative artificial intelligence. *Nature Computational Science, 4*(11), 818–823. [https\://doi.org/10.1038/s43588-024-00712-6](https://doi.org/10.1038/s43588-024-00712-6)