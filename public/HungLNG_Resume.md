# Le Nguyen Gia Hung

AI undergraduate researcher | Explainable AI & multimodal learning

Research interests: explainable AI and model reliability when data changes.

heiontheway@gmail.com | +84 394 262 651 | Ho Chi Minh City, Vietnam  
github.com/hei1sme | heiisme.me | linkedin.com/in/le-nguyen-gia-hung

ORCID: 0009-0003-7120-8167 | Google Scholar: iGODAQYAAAAJ

## Education

**FPT University** · B.Eng. in Artificial Intelligence · 2023–Present

GPA 8.62/10. Certificate of Merit: semesters 3, 4, 5 and 6.

## Publications & Manuscripts

**Peer-reviewed conference publications**

Gia-Hung Nguyen Le, Gia-Bao Pham Hoang, Tan-Phat Vo, Thu Le and Nhu Nguyen. “Proactive Air Quality Forecasting and Health Alert System for Melbourne.” AJCAI 2025, Springer LNAI. First and corresponding author. DOI: 10.1007/978-981-95-4969-6_34.

Thu Le, Gia-Hung Nguyen Le, Gia-Bao Pham Hoang and Quoc Viet Huynh. “Warning Before the Evening Peak: Health-Centred Air Quality Alerts in New Zealand and Australia.” AJCAI 2026 proceedings, Springer, pp. 899–911. Second author. [DOI: 10.1007/978-981-92-8964-6_70](https://doi.org/10.1007/978-981-92-8964-6_70).

**Manuscripts under review**

Gia-Hung Nguyen Le, Thu Le and Huynh Quoc Viet. “Distribution-Free Coverage of Attack Classes on Devices Absent from Training.” AISTATS 2027, under review. First author.

Gia-Hung Nguyen Le, Quoc-Viet Huynh and Thu Le. “Auditing Multi-Source Cyanobacterial Bloom Forecasts under Sparse Environmental Telemetry.” ACIIDS 2027, under review. First and corresponding author.

Thu Le, Le Nguyen Gia Hung, Huynh Quoc Viet, Nguyen Hoai My and Trieu Vuong Nguyen. “Trustworthy Multimodal Anomaly Detection in Time Series with Conformal Calibration and Counterfactual Attribution.” ACM SIGKDD 2027, under review. Second author.

## Selected Research Experience

### SmokeNet: Air Quality Forecasting

Jun–Nov 2025 · First and corresponding author · Published at AJCAI 2025

- Designed a Transformer using 48 hours of history to forecast next-day mean PM2.5, with seasonal embeddings and reconstruction loss.
- The published study reported MAE 0.7470 µg/m3 and R2 0.9545 on the held-out 2024 test year in a chronological split.
- Used SHAP, Integrated Gradients and DiCE to explain individual forecasts. [Code](https://github.com/SpeedyLabX/melbourne-air-quality-forecast).

### Cyanobacterial Bloom Forecast Audit

Jan 2026–Present · First and corresponding author · ACIIDS 2027, under review

- Co-authored a past-only audit across 7 New Zealand lakes, evaluating 7- and 14-day forecasts on 170 observed holdout targets per horizon.
- Full fusion showed no significant gain over Chl-a history after Holm correction; provenance checks reduced 22 apparent episode starts to 3 eligible incidents.

### Device-Held-Out Conformal Prediction

First author · AISTATS 2027, under review

- Co-authored a conformal prediction benchmark on CIC IoT-DIAD 2024. Compared device-weighted and device-quantile rules using 40 training, 14 calibration and 14 test devices, with no device overlap. [Code](https://github.com/SpeedyLabX/iot-diad-device-held-out).

### Boundary Preference Sampling for Multi-Objective RL

Oct 2026–Present · Lead and corresponding author · SpeedyLabX · Under submission

- Lead a comparison of 3 preference-sampling rules in one PPO learner at matched budgets and paired seeds on Fruit Tree, Minecart and MO-LunarLander; ran the locked final test once. [Code](https://github.com/SpeedyLabX/adaptive-preference-morl).

### Trustworthy Multimodal Anomaly Detection

Jan 2026–Present · Second author · ACM SIGKDD 2027, under review

- Co-authored a leakage audit across 9 domains and the C-DLE framework for calibrated false-alarm control; reported 94.3% attribution accuracy against ground-truth anomalies.

### SceneCRC-3D: Scene-Level Risk Control for 3D Reconstruction

2026–Present · First author · SpeedyLabX · Manuscript in preparation

- Study when the share of wrong points kept by a frozen feed-forward 3D model can be certified, calibrating over whole scenes rather than treating pixels as independent samples.

**Other research.** Second author, AJCAI 2026: measured how much above-guideline PM2.5 exposure daily alerts can cover.

**Earlier projects.** MERR-GAT emotion recognition (second and corresponding author, in progress): text modeling for WavLM + Compact Conformer, BERT/RoBERTa and GAT fusion. Vietnamese ASR (co-author): a 5.4M-parameter CNN–BiLSTM/CTC model on a 745-hour corpus, reported WER 33.09% and CER 15.28%. Course project: 9-class YOLOv8 PPE detection with a Streamlit webcam interface.

## Experience & Leadership

### Outlier · AI Evaluation Contributor

Aug–Oct 2026 · Scale AI platform

- Compared two voice models in live Vietnamese interactions; rated naturalness, engagement, audio quality, helpfulness and conversational dynamics; wrote rationales in English.

### First Cloud AI Journey · NutriTrack

Jan–May 2026 · FCAJ Cloud Intern, Team NeuraX · AWS Vietnam program

- Developed recipe-generation and AI-coaching workflows using Amazon Bedrock and AWS Lambda, structured JSON responses and DynamoDB user context.
- Collaborated on AppSync integration; documented timeout handling and workshops. [Internship report](https://hei1sme.github.io/hei-FCAJ-intership-report/).

### SpeedyLabX Student Research Group

Jan 2025–Present · Founder & Student Lead · FPT University

- Lead a 10-member undergraduate group through technical workshops, paper reading and shared research and submission workflows.

## Hackathon Projects & Competitions

### AgroTwin — NASA Space Apps Challenge 2026

Nov 2026 · Team Lead · NeuraX · Participant, 14–15 November 2026

- Led product scope and core data/AI integration for a NASA POWER crop-rotation prototype with cited evidence and visible uncertainty.
- [Code](https://github.com/NeuraX-Lab/AgroTwin) · [Demo](https://agrotwin-fieldshift.vercel.app/)

### BioListen VN — Vietnam AI Innovation Challenge

Jul 2026 · UI & LLM · Team NeuraX.ai · Placed 6th in Round 1

- Built monitoring views for audio input, spectrograms and alerts; integrated API data and Vietnamese ranger-report prompts. Next.js, TypeScript, FastAPI/Groq stack. [Code](https://github.com/hei1sme/BioListen-VN).

### CosmicOptic — NASA Space Apps Challenge

Oct 2025 · Frontend & Backend Developer · Hackathon participant

- Built React/D3 light-curve views and a FastAPI backend; demonstrated the inference interface with synthetic signals. [Code](https://github.com/hei1sme/cosmicoptic-webapp).

**Also participated:** FPT Hackathon 2025 (algorithmic programming); FPT University AI Hackathon (TeamFinder, a course-teammate website).

## Skills

- **Languages & frameworks:** Python, SQL/PostgreSQL, TypeScript, React, FastAPI.
- **ML & evaluation:** PyTorch, Transformers, TensorFlow/Keras, Scikit-learn, OpenCV; SHAP, Integrated Gradients, DiCE, chronological evaluation.
- **Data & tools:** Pandas, NumPy, Git, Docker, Linux; Bedrock, Lambda, DynamoDB, AppSync.


## Source and profile links

- <https://doi.org/10.1007/978-981-95-4969-6_34>
- <https://github.com/SpeedyLabX/iot-diad-device-held-out>
- <https://github.com/SpeedyLabX/melbourne-air-quality-forecast>
- <https://github.com/hei1sme>
- <https://github.com/hei1sme/BioListen-VN>
- <https://github.com/hei1sme/cosmicoptic-webapp>
- <https://heiisme.me>
- <https://hei1sme.github.io/hei-FCAJ-intership-report/>
- <https://linkedin.com/in/le-nguyen-gia-hung>
- <https://orcid.org/0009-0003-7120-8167>
- <https://scholar.google.com/citations?user=iGODAQYAAAAJ>
- <mailto:heiontheway@gmail.com>
- <tel:+84394262651>
