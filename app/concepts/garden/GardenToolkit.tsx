"use client";

import Icon from "../../components/portfolio/Icon";

import { useState } from "react";
import Link from "next/link";
type Tool = { name: string };
const stages: { name: string; description: string; tools: Tool[] }[] = [
  { name: "Read the data", description: "Prepare and explore", tools: [
    { name: "Python" }, { name: "SQL / PostgreSQL" },
    { name: "Pandas" }, { name: "NumPy" }, { name: "Matplotlib" },
  ] },
  { name: "Build the model", description: "Represent and learn", tools: [
    { name: "PyTorch" }, { name: "TensorFlow / Keras" },
    { name: "Transformers" }, { name: "Hugging Face" },
    { name: "Scikit-learn" }, { name: "OpenCV" }, { name: "Time series" },
    { name: "MO-Gymnasium" }, { name: "Amazon Bedrock" },
  ] },
  { name: "Inspect the decision", description: "Evaluate and explain", tools: [
    { name: "Explainable AI" }, { name: "SHAP" },
    { name: "Integrated Gradients" }, { name: "DiCE" },
  ] },
  { name: "Make it usable", description: "Interfaces and serving", tools: [
    { name: "FastAPI" }, { name: "Streamlit" },
    { name: "TypeScript" }, { name: "React" }, { name: "Docker" },
    { name: "AWS Lambda" }, { name: "DynamoDB" }, { name: "AppSync" },
  ] },
];
const labTools: Tool[] = [{ name: "Git" }, { name: "Linux" }, { name: "Jupyter" }, { name: "Weights & Biases" }];

const workflows = [
  { id: "smokenet", name: "SmokeNet", tools: ["Python", "PyTorch", "Transformers", "Time series", "Explainable AI", "SHAP", "Integrated Gradients", "DiCE"], steps: ["OpenWeather time series", "Seasonal Transformer", "SHAP / IG / DiCE", "Interpretable health alerts"], href: "/projects/smokenet-air-quality" },
  { id: "evening", name: "Evening Peak", tools: ["Time series", "Explainable AI", "SHAP"], steps: ["Hourly PM₂.₅ + weather forecasts", "Boosted trees vs. sequence models", "Exposure covered, not error", "Alerts before the evening peak"], href: "/projects/evening-peak-air-quality-alerts" },
  { id: "morl", name: "Preference MORL", tools: ["Python", "NumPy", "PyTorch", "MO-Gymnasium"], steps: ["Three preference-sampling rules", "One PPO learner", "Paired seeds, equal budgets", "Locked final test"], href: "/projects/adaptive-preference-morl" },
  { id: "scenecrc", name: "SceneCRC-3D", tools: ["Python", "PyTorch"], steps: ["A few photos of a scene", "Frozen 3D model", "Scene-level risk control", "Certify or abstain"], href: "/projects/scenecrc-3d" },
  { id: "merr", name: "MERR-GAT", tools: ["Python", "PyTorch", "Transformers"], steps: ["Audio + text", "WavLM + Conformer / RoBERTa → GAT", "Attribution methods planned", "Emotion recognition · In progress"], href: "/projects/conformer-gat-ser" },
  { id: "asr", name: "Vietnamese ASR", tools: ["Python"], steps: ["Vietnamese speech corpus", "CNN + residual BiLSTM", "WER / CER evaluation", "CTC speech recognition"], href: "/projects/vietnamese-asr" },
  { id: "ppe", name: "PPE Detection", tools: ["Python", "OpenCV", "Streamlit"], steps: ["Webcam images", "YOLOv8", "PPE compliance logic", "Streamlit reports"], href: "/projects/ppe-detection-system" },
  { id: "nutritrack", name: "NutriTrack", tools: ["Amazon Bedrock", "AWS Lambda", "DynamoDB", "AppSync", "TypeScript"], steps: ["DynamoDB user context", "Bedrock + Lambda", "Structured JSON responses", "AppSync app features"], href: "/projects/nutritrack-ai-workflows" },
];

// Every tool gets the same inventory slot; a filled slot means the selected project used it.
function ToolLabel({ tool, active = false }: { tool: Tool; active?: boolean }) {
  return <li className="garden-tool-label" data-highlighted={active}><span className="garden-tool-slot" aria-hidden="true" /><span>{tool.name}</span>{active ? <span className="sr-only"> (used in the selected project)</span> : null}</li>;
}

const toolCount = stages.reduce((total, stage) => total + stage.tools.length, 0);

export default function GardenToolkit() {
  const [selected, setSelected] = useState(0);
  const workflow = workflows[selected];
  return <section className="garden-visual-toolkit" id="garden-toolkit" aria-labelledby="garden-toolkit-title">
    <div className="garden-toolkit-heading"><h2 id="garden-toolkit-title">Tools I use.</h2><p>Choose a project to see which tools it used.</p></div>
    <div className="garden-workflow-bar">
      <div className="garden-workflow-choices" role="group" aria-label="Choose a project">{workflows.map((item, index) => <button type="button" key={item.id} aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.name}</button>)}</div>
      <p className="garden-toolkit-legend" aria-live="polite"><span><span className="garden-tool-slot" data-filled="true" aria-hidden="true" />{workflow.tools.length} of {toolCount} used in {workflow.name}</span><span><span className="garden-tool-slot" aria-hidden="true" />Wider toolkit</span></p>
    </div>
    <ol className="garden-tool-stages">{stages.map((stage, index) => <li key={stage.name}><div className="garden-tool-stage-head"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{stage.name}</h3><p>{stage.description}</p></div></div><ul>{stage.tools.map(tool => <ToolLabel tool={tool} active={workflow.tools.includes(tool.name)} key={tool.name} />)}</ul></li>)}</ol>
    <div className="garden-workflow-proof" aria-live="polite" aria-atomic="true"><h3>{workflow.name}<span> workflow</span></h3><ol>{workflow.steps.map(step => <li key={step}>{step}</li>)}</ol>{workflow.href ? <Link href={workflow.href}>Read the case study <Icon name="right" /></Link> : null}</div>
    <div className="garden-lab-tools"><h3>Everyday setup</h3><ul>{labTools.map(tool => <li key={tool.name}>{tool.name}</li>)}</ul></div>
  </section>;
}
