// Topic keys match the sections on both Research pages.
const researchTopics = {
  exposure:  {en: "Environmental Toxicology", ko: "환경 독성학"},
  mixtures:  {en: "Mixture Toxicology", ko: "혼합물 독성학"},
  responses: {en: "Insect Behavior & Physiology", ko: "곤충 행동 및 생리학"},
  education: {en: "Environmental Education & Policy", ko: "환경교육 및 정책"}
};

// Year, authors, title, source, link. Links identify works across languages.
const papers = [
  ["2026", "J Yoon and JH Tak", "Computer vision–aided classification of insecticide-induced behavioral patterns in Aphis gossypii (Hemiptera: Aphididae)", "Journal of Economic Entomology, toag246", "https://doi.org/10.1093/jee/toag246"],
  ["2026", "J Yoon†, S Jung†, JH Tak, and HW Kwak", "Biodegradation of PBAT/PLA Mulch Films Synergizes Lethal and Sublethal Ecotoxicity of Insecticides to Soil Invertebrates", "Environmental Pollution 406, 128445", "https://doi.org/10.1016/j.envpol.2026.128445"],
  ["2026", "J Yoon and JH Tak", "Synergistic transition from type-I-like to type-II-like symptomology in a pyrethroid mixture and its impact on knockdown–mortality relationships in Musca domestica L.", "Pest Management Science 82(10), 9614-9627", "https://doi.org/10.1002/ps.70998"],
  ["2025", "J Yoon and JH Tak", "Prediction of mixture toxicity of essential oil constituents using non-parametric and parametric models against Musca domestica L.", "Pest Management Science 81(12), 8595-8606", "https://doi.org/10.1002/ps.70164"],
  ["2025", "J Yoon and JH Tak", "Utilization and validation of the polynomial models for insecticidal synergy in thyme essential oils against the housefly, Musca domestica L.", "Industrial Crops and Products 233, 121405", "https://www.sciencedirect.com/science/article/pii/S0926669025009513"],
  ["2025", "J Yoon and JH Tak", "Comparison of null models predicting mixture toxicity of conventional insecticides against Musca domestica L.", "Journal of Economic Entomology 118(4), 1950-1958", "https://doi.org/10.1093/jee/toaf131"],
  ["2025", "J Yoon", "Comparison of Statistical Models for Time-Dependent Repellency in No-Choice Tests Using a Novel Bioassay Against Tetranychus urticae Koch", "Experimental and Applied Acarology 95, 34", "https://doi.org/10.1007/s10493-025-01058-y"],
  ["2024", "J Yoon and JH Tak", "Compositional optimization of miticidal activity, ecotoxicity, and phytotoxicity in rosemary essential oils as biorational pesticides", "Journal of Agricultural and Food Chemistry 72(37), 20362−20373", "https://doi.org/10.1021/acs.jafc.4c01592"],
  ["2024", "J Yoon, T Yun and JH Tak", "Development and evaluation of test methods for commercial spatial repellent products using the common fruit flies in laboratory and simulated-use scenarios", "Journal of Asia-Pacific Entomology 27, 102268", "https://www.sciencedirect.com/science/article/pii/S1226861524000736"],
  ["2023", "J Yoon and JH Tak", "Cuticular property affects the insecticidal synergy of major constituents in thyme oil against houseflies, Musca domestica", "Scientific Reports 13, 12654", "https://doi.org/10.1038/s41598-023-39898-6"],
  ["2023", "J Yoon and JH Tak", "Potential utilization of the brewery’s hop wastes as an insecticidal synergist and repellent against Spodoptera frugiperda", "Journal of Pest Science 96, 1-14", "https://doi.org/10.1007/s10340-023-01640-6"],
  ["2022", "J Yoon and JH Tak", "Synergistic modes of interaction between the plant essential oils and the respiratory blocker chlorfenapyr", "Pesticide Biochemistry and Physiology 188, 105274", "https://www.sciencedirect.com/science/article/pii/S0048357522002413"],
  ["2022", "J Yoon and JH Tak", "Toxicity and context-dependent repellency of temporally granted repellents under new biocidal products regulations in South Korea against Drosophila melanogaster (Diptera: Drosophilidae)", "Journal of Asia-Pacific Entomology 25(2), 101911", "https://www.sciencedirect.com/science/article/abs/pii/S1226861522000449"],
  ["2021", "S Kim, J Yoon, and JH Tak", "Synergistic mechanism of insecticidal activity in basil and mandarin essential oils against the tobacco cutworm", "Journal of Pest Science 94(4), 1119-1131", "https://doi.org/10.1007/s10340-021-01345-8"],
  ["2020", "J Yoon, H An, N Kim, and JH Tak", "Efficacy of seven commercial household aerosol insecticides and formulation-dependent toxicity against Asian Tiger Mosquito (Diptera: Culicidae)", "Journal of Medical Entomology 57(5), 1560-1566", "https://academic.oup.com/jme/article/57/5/1560/5821109"],
  ["2018", "J Yoon and JH Tak", "Toxicity and repellent activity of plant essential oils and their blending effects against two spotted spider mites, Tetranychus urticae Koch", "Korean Journal of Applied Entomology 57(3), 199-207", "https://koreascience.kr/article/JAKO201825757675643.page"],
  ["2026", "J Yoon, H Jeon, and JH Tak", "Natural Products as Insecticidal Synergists", "Green Chemistry for Pest Management (Green Chemistry Series), Royal Society of Chemistry", "https://doi.org/10.1039/9781837676842"]
];

if (typeof module !== 'undefined') module.exports = {papers, researchTopics};
