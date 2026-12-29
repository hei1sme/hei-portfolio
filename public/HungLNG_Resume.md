# Le Nguyen Gia Hung

AI undergraduate researcher | Explainable AI, computer vision & forecasting

heiontheway@gmail.com | +84 394 262 651 | Ho Chi Minh City, Vietnam  
github.com/hei1sme | heiisme.me | linkedin.com/in/le-nguyen-gia-hung

[ORCID: 0009-0003-7120-8167](https://orcid.org/0009-0003-7120-8167) | [Google Scholar: iGODAQYAAAAJ](https://scholar.google.com/citations?user=iGODAQYAAAAJ)

Research interests: explainable AI, and forecasting and vision models that stay reliable on data they have not seen. Open to research internships.

## Education

**FPT University** · B.Eng. in Artificial Intelligence · 2023–Present

GPA 8.62/10. Certificates of Merit: Spring, Summer and Fall 2025.

## Publications & Manuscripts

**Peer-reviewed conference publications**

Gia-Hung Nguyen Le, Gia-Bao Pham Hoang, Tan-Phat Vo, Thu Le and Nhu Nguyen. “Proactive Air Quality Forecasting and Health Alert System for Melbourne.” AJCAI 2025, Springer LNAI 16370, pp. 444–457. First and corresponding author. [DOI: 10.1007/978-981-95-4969-6_34](https://doi.org/10.1007/978-981-95-4969-6_34).

Thu Le, Gia-Hung Nguyen Le, Gia-Bao Pham Hoang and Quoc Viet Huynh. “Warning Before the Evening Peak: Health-Centred Air Quality Alerts in New Zealand and Australia.” AJCAI 2026 proceedings, Springer, pp. 899–911. Second author. [DOI: 10.1007/978-981-92-8964-6_70](https://doi.org/10.1007/978-981-92-8964-6_70).

**Manuscripts in submission**

Gia-Hung Nguyen Le, Thu Le and Huynh Quoc Viet. “Distribution-Free Coverage of Attack Classes on Devices Absent from Training.” Under review. First author.

Gia-Hung Nguyen Le, Quoc-Viet Huynh and Thu Le. “Auditing Multi-Source Cyanobacterial Bloom Forecasts under Sparse Environmental Telemetry.” Submitted to ACIIDS 2027. First and corresponding author.

Gia-Hung Nguyen Le and Quoc Viet Huynh. “When Can Confidence Certify Feed-Forward 3D Reconstruction? A Scene-Level Audit of Risk and Sample Size.” Submitted to a journal, December 2026. First and corresponding author.

## Selected Research Experience

### SmokeNet: Air Quality Forecasting

Jun–Nov 2025 · First & corresponding author, AJCAI 2025

- Co-developed a PyTorch Transformer that forecasts next-day mean PM2.5 from 48 hours of history, with seasonal embeddings and a reconstruction loss.
- Published result on a chronological 2024 hold-out: MAE 0.7470 µg/m3, R2 0.9545.
- Explained individual forecasts with SHAP, Integrated Gradients and DiCE. [Data & notebooks](https://github.com/SpeedyLabX/melbourne-air-quality-forecast)

### Device-Held-Out Conformal Prediction

First author, under review

- Co-authored a conformal prediction benchmark on CIC IoT-DIAD 2024 with separate devices for training (40), calibration (14) and testing (14); compared device-weighted and device-quantile rules.
- On the fixed test split, Extra Trees benign-class coverage was 90.4% over pooled packets but 88.4% with devices weighted equally. [Code](https://github.com/SpeedyLabX/iot-diad-device-held-out)

### Cyanobacterial Bloom Forecast Audit

Jan 2026–Present · First & corresponding author, submitted

- Co-authored an audit of 7- and 14-day forecasts across 7 New Zealand lakes, with 170 observed holdout targets per horizon.
- Multi-source fusion showed no reliable gain over chlorophyll-a history after Holm correction; only 3 of 22 apparent episode starts qualified as incidents.

### SceneCRC-3D: Risk Control for 3D Reconstruction

2026 · First & corresponding author, submitted

- Study when the share of wrong points kept by a frozen feed-forward 3D model can be certified, calibrating over whole scenes rather than treating pixels as independent samples.

### Preference Sampling for Multi-Objective RL

Oct 2026–Present · Lead author, in preparation

- Lead a comparison of 3 preference-sampling rules in one PPO learner, under matched budgets and paired seeds, with analysis plans frozen before the main runs. [Code](https://github.com/SpeedyLabX/adaptive-preference-morl)

### Warning Before the Evening Peak

Published Dec 2026 · Second author, AJCAI 2026

- Co-authored a study of alert coverage: about half of above-guideline PM2.5 exposure fell on days that daily-mean alerts never flagged.

### Multimodal Anomaly Detection in Time Series

Jan 2026–Present · Second author, manuscript

- Research on conformal calibration and counterfactual attribution for multimodal time series.

### Earlier projects

- **MERR-GAT speech emotion recognition** (in progress): BERT/RoBERTa text modeling for a system that fuses WavLM + Compact Conformer audio features through graph attention. [Code](https://github.com/SpeedyLabX/ser-conformer-gat-xai)
- **Vietnamese ASR** (co-author): 5.4M-parameter CNN–BiLSTM/CTC model on a 745-hour corpus; reported WER 33.09% and CER 15.28%.
- **PPE detection** (course project): 9-class YOLOv8 detector with a Streamlit webcam interface.

## Experience & Leadership

### Outlier · AI Evaluation Contributor

Aug–Oct 2026 · Scale AI platform

- Compared two voice models in live Vietnamese conversations; rated naturalness, engagement, audio quality, helpfulness and conversational dynamics; wrote rationales in English.

### First Cloud AI Journey · NutriTrack

Jan–May 2026 · FCAJ Cloud Intern, Team NeuraX · On-the-job training, AWS Vietnam

- Developed recipe-generation and coaching workflows with Amazon Bedrock, AWS Lambda and DynamoDB user context, returning structured JSON.
- Collaborated on AppSync integration; documented timeout handling and workshops. [Report](https://github.com/hei1sme/hei-FCAJ-intership-report)

### SpeedyLabX, student AI research group

Jun 2025–Present · Founder & Student Lead · FPT University

- Lead a 10-member undergraduate group through technical workshops, paper reading and shared research and submission workflows.

## Hackathon Projects & Competitions

### AgroTwin

Nov 2026 · Team Lead, NASA Space Apps Challenge 2026

- Led product scope and contributed to data and AI integration for a NASA POWER crop-rotation prototype with cited evidence and visible uncertainty. [Code](https://github.com/NeuraX-Lab/AgroTwin) · [Demo](https://agrotwin-fieldshift.vercel.app/)

### BioListen VN

Jul 2026 · UI & LLM, 6th in Round 1, Vietnam AI Innovation Challenge

- Built Next.js/TypeScript audio, spectrogram and alert views; integrated API data and wrote Vietnamese ranger-report prompts. [Code](https://github.com/hei1sme/BioListen-VN)

### CosmicOptic

Oct 2025 · Frontend & Backend Developer, NASA Space Apps Challenge 2025

- Built React/D3 light-curve views and a FastAPI backend, demonstrated on synthetic signals. [Code](https://github.com/hei1sme/cosmicoptic-webapp)

**Also participated:** FPT Hackathon 2025 (algorithmic programming); FPT University AI Hackathon (TeamFinder, a course-teammate website).

## Skills

- **Machine learning:** PyTorch, Transformers, TensorFlow/Keras, Scikit-learn, OpenCV, SHAP, DiCE.
- **Languages & frameworks:** Python, SQL/PostgreSQL, TypeScript, React, FastAPI.
- **Cloud & tools:** Amazon Bedrock, Lambda, DynamoDB, AppSync; Docker, Git, Linux, Pandas, NumPy.
