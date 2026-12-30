// hei's own public repositories. Text and numbers come from each README as of 31 December 2026;
// change them there first. `image` marks the tools shown on the homepage; all are in /profile.json.
export type OpenTool = {
  id: string; name: string; description: string; result: string; limitation: string;
  stack: string[]; source: string; image?: string; imageAlt?: string;
};

export const openTools: OpenTool[] = [
  {
    id: "firstfork",
    name: "firstfork",
    description: "Compares repeated runs of two AI agent versions and finds the first step where they part.",
    result: "With 5 runs per version it named the exact faulty step in 40% of 64 held-out cases. When it named a step, it was right 98.9% of the time.",
    limitation: "Tested with faults injected into one small agent, not with natural regressions.",
    stack: ["Python", "SciPy", "FastAPI", "PostgreSQL", "Docker"],
    source: "https://github.com/hei1sme/firstfork",
    image: "/images/project/firstfork-cover.webp",
    imageAlt: "firstfork report: version B is worse, and the first fork is in the arguments of step 1",
  },
  {
    id: "docdefer",
    name: "docdefer",
    description: "Reads Vietnamese invoices locally, links each value to its place on the page and passes uncertain fields to a person.",
    result: "On five unseen layout families it accepted 73.9% of the fields, and 1.9% of those were wrong (95% interval 1.0 to 3.0).",
    limitation: "All invoices in the test are synthetic. Expect worse results on real ones.",
    stack: ["Qwen3-VL", "Tesseract", "llama.cpp", "FastAPI"],
    source: "https://github.com/hei1sme/docdefer",
    image: "/images/project/docdefer-cover.webp",
    imageAlt: "docdefer review page: a synthetic invoice beside accepted fields and fields a person should check",
  },
  {
    id: "noopgate",
    name: "noopgate",
    description: "Runs the improvements that a research loop kept again on new seeds and reports which hold up.",
    result: "In five public loops, 22 of 29 kept changes held up on ten new seeds, 1 did not and 6 lacked evidence.",
    limitation: "Five loops do not show how often published loops hold up.",
    stack: ["Python", "NumPy", "SciPy"],
    source: "https://github.com/hei1sme/noopgate",
    image: "/images/project/noopgate-cover.webp",
    imageAlt: "noopgate audit: 22 of 29 changes kept by five public loops held up on ten new seeds, 6 lacked evidence and 1 did not hold up",
  },
  {
    id: "warnworth",
    name: "warnworth",
    description: "Scores early warnings by usefulness instead of forecast error, comparing two forecasts at the same number of interruptions.",
    result: "The lowest-error model was not the best warner at 33 of 37 sites, but picking it cost only 1.9 points of exposure covered on average.",
    limitation: "One test year per domain. The held-out river data are the weakest evidence.",
    stack: ["Python", "NumPy", "pandas"],
    source: "https://github.com/hei1sme/warnworth",
    image: "/images/project/warnworth-cover.webp",
    imageAlt: "warnworth page: two forecasts compared by error, exposure covered, missed events and lead time",
  },
  {
    id: "staleline",
    name: "staleline",
    description: "Tells you when a model's alarm threshold can no longer be trusted and which few items a person should check.",
    result: "On held-out product images a new threshold needed a median of 8 human checks instead of 34. False alarms fell from 51.2% to 3.4%, while missed defects rose from 7.6% to 46.2%.",
    limitation: "Its first prediction failed on all three held-out sets, because it often refuses or does not notice a change in time.",
    stack: ["Python", "NumPy", "SciPy"],
    source: "https://github.com/hei1sme/staleline",
  },
  {
    id: "vi-devspeech",
    name: "vi-devspeech",
    description: "Tests which English programming terms local speech models miss in Vietnamese dictation.",
    result: "The best of three models found 39.7% of 121 English terms, and 44.6% after glossary correction, which is weak evidence of a benefit.",
    limitation: "One speaker reading 80 test sentences; the results do not describe Vietnamese developers in general.",
    stack: ["Python", "PyTorch", "Transformers"],
    source: "https://github.com/hei1sme/vi-devspeech",
  },
  {
    id: "neural-telemetry",
    name: "neural-telemetry",
    description: "Shows a neural network learning layer by layer in a local page and names a layer that stopped learning.",
    result: "Its layer checks found 60 of 60 planted silent faults; a loss-curve rule found 3 of 60.",
    limitation: "Two small networks with planted faults. It has no advantage on loud faults such as a very high learning rate.",
    stack: ["Python", "JavaScript", "PyTorch (optional)"],
    source: "https://github.com/hei1sme/neural-telemetry",
  },
  {
    id: "strangertest",
    name: "strangertest",
    description: "An acceptance test for binary classifiers: runs the pipeline again without whole groups, looks for leaks and gives a verdict with reasons.",
    result: "On three public datasets, 17 of 61 models that scored at least 0.95 AUC on their own test split fell below 0.90 on groups they had not seen; 5 of them clearly.",
    limitation: "Not a rate for models in general, and passing does not prove a model is safe: 54 of 270 pipelines with a planted fault were accepted in the final test.",
    stack: ["Python", "scikit-learn", "pandas", "NumPy"],
    source: "https://github.com/hei1sme/strangertest",
  },
  {
    id: "jobtrace",
    name: "JobTrace",
    description: "A data pipeline that collects job postings every day and marks a job closed only when the source says so; failed downloads and missing jobs become uncertain.",
    result: "In a seven-day study on a home server, 6 of 7 daily runs succeeded, 1 failed and 0 were missed.",
    limitation: "Three small sources with 51 distinct postings. It tests the pipeline and says nothing about the job market or scale.",
    stack: ["Apache Airflow", "PostgreSQL", "dbt", "Python", "Docker"],
    source: "https://github.com/hei1sme/jobtrace",
  },
  {
    id: "lostfeed",
    name: "lostfeed",
    description: "Wraps a model that reads several sources, leaves out the ones that look broken and stops when too little is left.",
    result: "On motion data where half of the cases had a broken sensor, errors fell from 35.9% to 24.8% with 87.9% of cases still answered. A few-line rule gets most of the way.",
    limitation: "The damage is simulated, and there is no guarantee for new kinds. Signals swapped between people mostly go unseen.",
    stack: ["Python", "NumPy"],
    source: "https://github.com/hei1sme/lostfeed",
  },
];

export const featuredTools = openTools.filter(tool => tool.image);
