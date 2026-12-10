// Summarized from Christopher's interview notes and career history.
// Leave unconfirmed dates empty rather than guessing.
export const experiences = [
  {
    id: "microsoft",
    company: "Microsoft",
    initials: "MS",
    role: "Data Science Intern",
    team: "Xbox Growth",
    period: "Jun – Aug 2026",
    focus: "Understanding what moves product metrics",
    highlights: [
      "Built a metric-intelligence framework combining forecasting, anomaly detection, and causal-impact analysis to investigate changes in Xbox daily active users.",
      "Developed SQL-driven root-cause analysis and AI-assisted investigations, with a Python modeling layer, FastAPI service, and React dashboard.",
    ],
    technologies: ["Python", "SQL", "Databricks", "FastAPI", "React"],
  },
  {
    id: "tesla",
    company: "Tesla",
    initials: "T",
    role: "Data Analytics Intern",
    team: "Residential Energy Services",
    period: "Jan – May 2026",
    focus: "Turning service data into operational insight",
    highlights: [
      "Built SQL pipelines and Python workflows to extract, preprocess, and validate operational data for internal stakeholders.",
      "Rebuilt the Channel RMA Delivery dashboard in Tableau, validating SLA metrics against source data and surfacing process issues affecting reporting accuracy.",
    ],
    technologies: ["SQL", "Python", "Tableau", "ETL", "Data Quality"],
  },
  {
    id: "centene",
    company: "Centene",
    initials: "C",
    role: "Data Science Intern",
    team: "Quality Optimization & Business Insights",
    period: "May – Dec 2025",
    focus: "Applying machine learning to claims quality",
    highlights: [
      "Developed claims-error classification models and PySpark pipelines on Databricks to help auditors prioritize potentially erroneous payments.",
      "Built SQL-based data pipelines and Power BI dashboards to track audit results, claim errors, and payment KPIs across systems, weeks, and states.",
    ],
    technologies: ["Python", "PySpark", "Databricks", "SQL", "Power BI"],
  },
  {
    id: "louis-vuitton",
    company: "Louis Vuitton",
    initials: "LV",
    role: "Data Analyst Intern",
    team: "Americas Supply Chain",
    period: null,
    focus: "Making supply-chain reporting more reliable",
    highlights: [
      "Mapped SQL and DAX KPI definitions for a Power BI semantic-model migration, identifying refresh-timing and calculation differences between regional and global dashboards.",
      "Refactored legacy Python and SQL allocation workflows and documented the handover to support ongoing maintenance by the supply-chain team.",
    ],
    technologies: ["Power BI", "SQL", "DAX", "Python", "Data Modeling"],
  },
  {
    id: "radisen",
    company: "RadiSen",
    initials: "R",
    role: "AI Research & Data Science Intern",
    team: "Medical Imaging AI",
    period: "2024",
    focus: "Applying computer vision to chest X-ray research",
    highlights: [
      "Implemented Attention U-Net and XLSor segmentation models to measure cardiothoracic ratio from chest X-rays, using Python and PyTorch to analyze imaging data alongside patient metadata.",
      "Conducted statistical hypothesis testing, ROC analysis, and decision-threshold evaluation, contributing data curation and formal analysis to a co-authored cardiovascular imaging study.",
    ],
    technologies: ["Python", "PyTorch", "pandas", "NumPy", "Computer Vision", "Statistical Analysis"],
  },
];
