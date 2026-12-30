// Content transcribed from the original portfolio components and MDX.
// Evaluation numbers retain their original scope; they are not live measurements.
export const publicationRecords = [
  {
    id: "smokenet",
    year: 2025,
    status: "Published",
    venue: "AJCAI 2025 · Springer LNAI",
    title:
      "Proactive Air Quality Forecasting and Health Alert System for Melbourne",
    role: "First & corresponding author",
    authors:
      "Gia-Hung Nguyen Le, Gia-Bao Pham Hoang, Tan-Phat Vo, Thu Le, Nhu Nguyen",
    href: "https://doi.org/10.1007/978-981-95-4969-6_34",
    caseStudy: "/projects/smokenet-air-quality",
    source: "https://github.com/SpeedyLabX/melbourne-air-quality-forecast",
    sourceLabel: "Data & notebooks",
    // BibTeX from doi.org content negotiation (Crossref), fetched 2026-12-06.
    bibtex: `@inbook{le2025proactive,
  title     = {Proactive Air Quality Forecasting and Health Alert System for Melbourne},
  author    = {Le, Gia-Hung Nguyen and Hoang, Gia-Bao Pham and Vo, Tan-Phat and Le, Thu and Nguyen, Nhu},
  booktitle = {AI 2025: Advances in Artificial Intelligence},
  publisher = {Springer Nature Singapore},
  year      = {2025},
  pages     = {444--457},
  doi       = {10.1007/978-981-95-4969-6_34},
  isbn      = {9789819549696}
}`,
    note: "Transformer-based PM₂.₅ forecasting with interpretable health alerts.",
    headline: "48 hours of history. A forecast for the next day.",
    summary: "Melbourne PM₂.₅ modelling, chronological evaluation and explanations of individual predictions.",
    contribution: "I co-developed the model and its chronological evaluation with the team, and used attribution and counterfactual analysis to inspect the forecasts.",
    methods: "PyTorch · Seasonal embeddings · SHAP · Integrated Gradients · DiCE",
    figure: { src: "/images/project/smokenet-system.webp", width: 2400, height: 1350, alt: "SmokeNet system: environmental data, preprocessing, transformer forecast and interpretable health alerts", label: "Inspect the architecture", name: "SmokeNet", caption: "From environmental observations to interpretable air-quality alerts." },
  },
  {
    id: "bloom",
    year: 2027,
    status: "Submitted", // review not confirmed yet; decisions are due January 2027
    venue: "ACIIDS 2027",
    title:
      "Auditing Multi-Source Cyanobacterial Bloom Forecasts under Sparse Environmental Telemetry",
    role: "First & corresponding author",
    authors: "Gia-Hung Nguyen Le, Quoc-Viet Huynh, Thu Le",
    href: "",
    note: "A seven-lake audit of forecast timing, calibration and warning burden; no reliable fusion gain after correction.",
  },
  {
    id: "device-coverage",
    year: 2027,
    status: "Under review",
    venue: "", // venue withheld while under double-blind review
    title: "Distribution-Free Coverage of Attack Classes on Devices Absent from Training",
    role: "First author",
    authors: "Gia-Hung Nguyen Le, Thu Le, Huynh Quoc Viet",
    href: "",
    source: "https://github.com/SpeedyLabX/iot-diad-device-held-out",
    note: "The benchmark uses separate sets of IoT devices for training, conformal calibration and testing.",
  },
  {
    id: "scenecrc",
    year: 2026,
    status: "Submitted", // journal receipt 2026-12-15; review not confirmed yet
    venue: "", // journal withheld until its review model is confirmed
    title: "When Can Confidence Certify Feed-Forward 3D Reconstruction? A Scene-Level Audit of Risk and Sample Size",
    role: "First & corresponding author",
    authors: "Gia-Hung Nguyen Le, Quoc Viet Huynh",
    href: "",
    caseStudy: "/projects/scenecrc-3d",
    note: "Asks when a frozen 3D model’s confidence can certify the points it keeps, counting whole scenes rather than pixels as evidence.",
  },
  {
    id: "evening",
    year: 2026,
    status: "Published",
    venue: "AJCAI 2026 · Springer",
    title:
      "Warning Before the Evening Peak: Health-Centred Air Quality Alerts in New Zealand and Australia",
    role: "Second author",
    authors: "Thu Le, Gia-Hung Nguyen Le, Gia-Bao Pham Hoang, Quoc Viet Huynh",
    href: "https://doi.org/10.1007/978-981-92-8964-6_70",
    bibtex: `@inbook{le2026warning,
  title     = {Warning Before the Evening Peak: Health-Centred Air Quality Alerts in New Zealand and Australia},
  author    = {Le, Thu and Le, Gia-Hung Nguyen and Hoang, Gia-Bao Pham and Huynh, Quoc Viet},
  booktitle = {AI 2026: Advances in Artificial Intelligence},
  publisher = {Springer Nature Singapore},
  year      = {2026},
  pages     = {899--911},
  doi       = {10.1007/978-981-92-8964-6_70},
  isbn      = {9789819289646}
}`,
    note: "Scores PM₂.₅ warnings by the exposure they cover. About half of above-guideline exposure falls on days a daily-mean trigger never flags.",
    // Facts from the published paper.
    headline: "Half the harmful exposure falls on days a daily alert never flags.",
    summary: "Ten years of hourly data at eight Canterbury stations and four years across Melbourne. Scored by exposure covered, 56% and 50% of above-guideline exposure fell on days whose daily mean never reached the trigger.",
    methods: "Five estimators · Isotonic calibration · Four attribution methods · Exposure & day coverage",
    caseStudy: "/projects/evening-peak-air-quality-alerts",
    source: "https://github.com/SpeedyLabX/warning-before-the-evening-peak",
    sourceLabel: "Poster & results",
    figure: { src: "/images/project/evening-peak-pipeline.webp", width: 2382, height: 916, alt: "Warning pipeline from the paper: monitors, reanalysis, forecasts and network data feed a daily panel; five estimators, calibration and attribution issue or hold a warning and its reasons, scored by exposure, days and fidelity", label: "Inspect the pipeline", name: "Evening peak", caption: "From four data streams to a warning scored by the exposure it covers." },
  },
  {
    id: "anomaly",
    year: 2027,
    status: "Manuscript",
    venue: "", // no current venue
    title:
      "Trustworthy Multimodal Anomaly Detection in Time Series with Conformal Calibration and Counterfactual Attribution",
    role: "Second author",
    authors: "Thu Le, Le Nguyen Gia Hung, Huynh Quoc Viet, Nguyen Hoai My, Trieu Vuong Nguyen",
    href: "",
    note: "Calibrated anomaly detection and counterfactual attribution.",
  },
];

// Sent to a venue, no decision yet. Each paper still shows its own exact status.
export const manuscriptsInSubmission = publicationRecords.filter(paper => paper.status === "Under review" || paper.status === "Submitted");

export type ResearchProject = {
  id: string; name: string; category: string; status: string; role: string; question: string; description: string;
  image: string; stack: string[]; metrics: { value: string; label: string }[]; contributions: string[];
  evaluation: string; limitation: string; href: string; paper: string; source: string; sourceLabel?: string;
  /** Framed version of `image` for cards and thumbnails; the case page keeps the original. */
  cover?: string;
  visualCaption?: string; visualLabel?: string; demo?: string;
  /** Name of the interactive demo on the case page (its anchor is #demo). */
  interactive?: string;
};

// The four selected projects on the homepage.
export const projectRecords: ResearchProject[] = [
  {
    id: "smokenet",
    name: "SmokeNet",
    category: "Research",
    status: "Published · AJCAI 2025",
    role: "Lead researcher · First & corresponding author",
    question: "How do we forecast poor air quality and explain the warning?",
    description:
      "A transformer forecasting pipeline for Melbourne’s PM₂.₅, pairing temporal modelling with interpretable health alerts.",
    image: "/images/project/smokenet-system.webp",
    visualCaption: "SmokeNet system, redrawn from the original project diagram · Open to inspect",
    stack: ["PyTorch", "Transformers", "SHAP", "Integrated Gradients", "DiCE"],
    metrics: [
      { value: "48 h", label: "Input history" },
      { value: "Next day", label: "Mean PM₂.₅ forecast" },
      { value: "2024", label: "Held-out test year" },
    ],
    contributions: [
      "Co-developed the transformer, with seasonal embeddings and a reconstruction loss, together with the team.",
      "Worked with the team on a chronological evaluation over 4+ years of OpenWeather data.",
      "Integrated SHAP, Integrated Gradients and counterfactual analysis for interpretable alerts.",
    ],
    evaluation:
      "Chronological training and validation precede a held-out 2024 test year. The May 2024 smoke-event backtest is a separate evaluation. Numerical results are reported in the published paper.",
    limitation:
      "The linked repository holds early data and preprocessing notebooks, not the model code. The original evaluation logs are not linked here, and a baseline-table consistency check is pending. Published metrics should be read with their protocol, not treated as an independently reproduced benchmark or evidence of deployment.",
    href: "/projects/smokenet-air-quality",
    paper: "https://doi.org/10.1007/978-981-95-4969-6_34",
    source: "https://github.com/SpeedyLabX/melbourne-air-quality-forecast",
    sourceLabel: "Data & notebooks",
  },
  {
    id: "evening",
    name: "Evening Peak",
    category: "Research",
    status: "Published · AJCAI 2026",
    role: "Second author",
    question: "How much of the exposure people breathe does an air-quality warning actually cover?",
    description: "PM₂.₅ warnings for New Zealand and Australia, scored by the exposure they cover rather than by forecast error.",
    image: "/images/project/evening-peak-pipeline.webp",
    cover: "/images/project/evening-peak-cover.webp",
    visualCaption: "Warning pipeline from the paper (Fig. 2) · Open to inspect",
    stack: ["Gradient boosting", "Sequence models", "Isotonic calibration", "Tree SHAP"],
    metrics: [
      { value: "52.4%", label: "Exposure on days no daily alert flags" },
      { value: "+14.9 pts", label: "Coverage from weather forecasts, 3 days ahead" },
      { value: "65%", label: "Gain carried by the forecast stream" },
    ],
    contributions: ["Worked on the study with my mentor, as second author."],
    evaluation: "Training to 2022, tuning and calibration on 2023, reporting from 2024 onward.",
    limitation: "One held-out period; exposure is measured at the monitor, not for a person.",
    href: "/projects/evening-peak-air-quality-alerts",
    interactive: "Move the alert level",
    paper: "https://doi.org/10.1007/978-981-92-8964-6_70",
    source: "https://github.com/SpeedyLabX/warning-before-the-evening-peak",
    sourceLabel: "Poster & results",
  },
  {
    id: "morl",
    name: "Preference MORL",
    category: "Research",
    status: "Manuscript in preparation",
    role: "Lead & corresponding author · SpeedyLabX",
    question: "When does sampling boundary preferences help an on-policy multi-objective learner?",
    description:
      "A controlled comparison of three preference-sampling rules inside one PPO learner, at matched budgets and paired seeds, with the analysis frozen before the main runs.",
    image: "/images/project/morl-training-paths.webp",
    visualCaption: "Implemented training, evaluation and demo paths, redrawn from the repository figure · Open to inspect",
    stack: ["PyTorch", "PPO", "MO-Gymnasium", "pymoo", "Kaggle / RTX 4060"],
    metrics: [
      { value: "3", label: "Preference-sampling rules compared" },
      { value: "d = 3–6", label: "Objectives in Fruit Tree, with an exact oracle" },
      { value: "1", label: "Locked final test, run once" },
    ],
    contributions: [
      "Lead the paper: study design, theory and the audit gates that run before any comparison is read.",
      "Ran the matched-hardware paired sweeps and the vertex-specialist anchor runs on a local GPU and Kaggle.",
      "In the course project it grew from, designed the system architecture and built the interactive demo.",
    ],
    evaluation:
      "Paired seeds and matched budgets on Fruit Tree, Minecart and MO-LunarLander. The analysis was frozen after six pilot runs, before the main sweep, and the locked final test was run once. In the earlier course project, every fresh PPO seed made 10/10 Minecart deliveries and Lunar landings.",
    limitation:
      "Final-test results will be reported with the paper and are not summarised here. The earlier course study did not establish an advantage for adaptive preference allocation; its failed PCQN gates are kept as negative results.",
    href: "/projects/adaptive-preference-morl",
    interactive: "Try the sampling rules",
    paper: "",
    source: "https://github.com/SpeedyLabX/adaptive-preference-morl",
  },
  {
    id: "scenecrc",
    name: "SceneCRC-3D",
    category: "Research",
    status: "Submitted · December 2026",
    role: "First & corresponding author · with Quoc Viet Huynh",
    question: "When can a 3D reconstruction tell you which points to trust?",
    description:
      "Scene-level conformal risk control for frozen feed-forward 3D reconstruction models: certify the share of wrong points kept, or abstain.",
    image: "/images/project/scenecrc-method.webp",
    visualCaption: "Method schematic · not model output",
    stack: ["PyTorch", "Conformal risk control", "Feed-forward 3D models", "Python"],
    metrics: [
      { value: "Per scene", label: "Calibration unit, not per pixel" },
      { value: "Wrong points", label: "Risk controlled among retained points" },
      { value: "Certify / abstain", label: "Decision for each scene" },
    ],
    contributions: [
      "Lead the study as first and corresponding author, with Quoc Viet Huynh.",
      "Compare scene-level risk-control rules with pixel-count bounds in simulation and on grouped development splits.",
    ],
    evaluation:
      "A simulation with within-scene clustering, then scene-grouped development splits. Results are not reported publicly yet.",
    limitation:
      "Submitted, not yet accepted or published; the code repository is private until the work is released.",
    href: "/projects/scenecrc-3d",
    interactive: "Which points would you trust?",
    paper: "",
    source: "",
  },
];

// Earlier projects: off the homepage, still served by their case pages.
export const archivedProjectRecords: ResearchProject[] = [
  {
    id: "merr",
    name: "MERR-GAT",
    category: "Research",
    status: "In progress",
    role: "Contributor · Text modeling & research writing", // author order not final (owner, 2026-12-29)
    question:
      "Can a multimodal model make its emotion predictions more interpretable?",
    description:
      "WavLM and Compact Conformer audio features fused with BERT/RoBERTa text through dual-channel graph attention.",
    image: "/images/project/merr-gat-architecture.webp",
    stack: ["WavLM", "Compact Conformer", "BERT / RoBERTa", "GAT", "PyTorch"],
    metrics: [
      { value: "Audio + text", label: "Multimodal inputs" },
      { value: "Conformer + GAT", label: "Audio encoding and fusion" },
      { value: "WA / UA / F1", label: "Planned evaluation metrics" },
    ],
    contributions: [
      "Contribute BERT/RoBERTa text modeling and research writing.",
      "The team uses dual-channel graph attention to fuse audio and text representations.",
      "The study uses attention visualization, SHAP and Integrated Gradients to inspect predictions.",
    ],
    evaluation:
      "The repository lists IEMOCAP, RAVDESS and MELD as planned benchmarks, with WA, UA and Macro-F1 as evaluation metrics.",
    limitation:
      "Attention patterns can be inspected, but attention alone should not be interpreted as a causal explanation.",
    href: "/projects/conformer-gat-ser",
    paper: "",
    source: "https://github.com/SpeedyLabX/ser-conformer-gat-xai",
  },
  {
    id: "asr",
    name: "Vietnamese ASR",
    category: "Research",
    status: "Research project",
    role: "Co-researcher / co-author",
    question:
      "What can a compact speech model do with a large Vietnamese corpus?",
    description:
      "A parameter-efficient end-to-end speech recognition model with a CNN frontend and residual BiLSTM encoder.",
    image: "",
    stack: ["CNN", "Residual BiLSTM", "CTC", "Python"],
    metrics: [
      { value: "5.4M", label: "Parameters" },
      { value: "745 h", label: "Speech corpus" },
      { value: "33.09%", label: "Reported WER" },
    ],
    contributions: [
      "Built a 4-layer CNN frontend and 3-layer residual BiLSTM encoder.",
      "Trained the model with CTC on Vietnamese speech from a 745-hour corpus.",
      "Compared against PhoWhisper to investigate the efficiency–accuracy trade-off.",
    ],
    evaluation:
      "Reported in the original portfolio: WER 33.09%, CER 15.28%. Full benchmark protocol is not published in this portfolio.",
    limitation:
      "These values should not be compared across corpora without matching test data and evaluation protocols.",
    href: "/projects/vietnamese-asr",
    paper: "",
    source: "",
  },
  {
    id: "ppe",
    name: "PPE Detection",
    category: "Computer Vision",
    status: "Completed · Course project",
    role: "Developer",
    question: "How can object detections become actionable safety checks?",
    description:
      "A YOLOv8 detection pipeline, compliance logic and Streamlit interface for personal protective equipment auditing.",
    image: "",
    stack: ["YOLOv8", "OpenCV", "Streamlit", "Python"],
    metrics: [
      { value: "9", label: "PPE classes" },
      { value: "Webcam", label: "Live input support" },
      { value: "Safe / unsafe", label: "Compliance logic" },
    ],
    contributions: [
      "Implement YOLOv8 detection for 9 PPE classes.",
      "Translate detections into safe/unsafe compliance classifications.",
      "Build a Streamlit webcam interface with violation reporting.",
    ],
    evaluation:
      "The portfolio documents the implemented workflow. No measured FPS, mAP or deployment scale is claimed.",
    limitation:
      "Reliability depends on camera conditions and training data; this is a course project, not a certified safety system.",
    href: "/projects/ppe-detection-system",
    paper: "",
    source: "",
  },
];




export const skillGroups = [
  {
    title: "Models & methods",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "Transformers",
      "Hugging Face",
      "Scikit-learn",
      "OpenCV",
      "Explainable AI",
      "Time series",
    ],
  },
  {
    title: "Building & serving",
    items: [
      "Python",
      "SQL / PostgreSQL",
      "TypeScript",
      "React",
      "FastAPI",
      "Streamlit",
    ],
  },
  {
    title: "Data & experiments",
    items: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Weights & Biases",
      "Jupyter",
      "Git",
      "Docker",
      "Linux",
    ],
  },
];
export const certificationRecords = [
  ["Natural Language Processing", "DeepLearning.AI"],
  ["MLOps & Model Serving", "Coursera"],
  ["Full Stack Software Developer", "IBM"],
  ["AI Engineer Professional", "Packt"],
  ["Data Science & SQL", "IBM"],
  ["Statistics for Data Science with Python", "IBM"],
  ["Docker, Kubernetes & OpenShift", "IBM"],
];
export const academicLinks = [
  [
    "Google Scholar",
    "https://scholar.google.com/citations?user=iGODAQYAAAAJ&hl=en",
  ],
  ["ORCID", "https://orcid.org/0009-0003-7120-8167"],
  ["Scopus", "https://www.scopus.com/authid/detail.uri?authorId=60219530700"],
  [
    "Web of Science",
    "https://www.webofscience.com/wos/author/record/PCR-6096-2025",
  ],
];
