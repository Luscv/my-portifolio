/** Personal details and résumé facts live here. Never invent a contact URL or a metric. */
export const profile = {
  name: 'Lucas Barros',
  role: 'Data Science, ML Engineering & AI Engineering',
  roles: ['Data Science', 'ML Engineering', 'AI Engineering'],
  description: 'Lucas Barros. Data science, machine learning engineering and AI engineering: forecasting, credit risk, retrieval systems, and models that run in production.',
  location: 'Belo Horizonte, Brazil',
  github: 'https://github.com/Luscv',
  resume: 'files/Lucas_Barros_Resume.pdf',
  linkedin: 'https://www.linkedin.com/in/lucas-barros-data-science',
  email: 'lucbarrospc@gmail.com',
};

/** Work results at CPE Tecnologia, as stated on the résumé. */
export const highlights = [
  { label: 'Forecast error', mark: '▼', value: '27', unit: '%', context: 'WAPE vs. existing planning' },
  { label: 'Fulfillment', value: '97.4', unit: '%', context: 'simulated, up from 94.7%' },
  { label: 'Context recall', value: '99.2', unit: '%', context: 'internal ERP assistant, RAGAS' },
  { label: 'Forecast scope', value: '362', unit: '', context: 'imported product groups' },
];

export const tracks = [
  {
    title: 'Data Science',
    text: 'Statistical and machine learning models for forecasting and financial risk, validated before anyone relies on them.',
    tags: ['Statistics', 'Time series', 'GLMs', 'Credit risk', 'Backtesting', 'R'],
  },
  {
    title: 'ML Engineering',
    text: 'Pipelines that take a model out of the notebook and into production, inside the systems a business already runs on.',
    tags: ['Python', 'scikit-learn', 'LightGBM', 'SQL Server', 'ETL', 'Deployment'],
  },
  {
    title: 'AI Engineering',
    text: 'Retrieval and tool-calling systems that cite their sources, compute numbers in code, and keep access guarded.',
    tags: ['LLMs', 'RAG', 'BM25', 'ChromaDB', 'RAGAS', 'MCP'],
  },
];

export const experience = [
  {
    code: 'CPE',
    title: 'Data Scientist',
    company: 'CPE Tecnologia',
    period: 'Jul 2025 – Present',
    current: true,
    points: [
      'Built multi-horizon demand forecasting with LightGBM and Tweedie loss, deployed it and integrated it with the Sankhya ERP; procurement adopted it.',
      'Delivered a hybrid RAG system (semantic, BM25, rank fusion, function calling) and a read-only MCP server with guardrails over the ERP database.',
      'Rebuilt 62 months of history in SQL and Python and validated the models walk-forward on 6,416 out-of-sample predictions.',
    ],
  },
  {
    code: 'DPMG',
    title: 'Data Analyst / Developer',
    company: 'Public Defender’s Office of Minas Gerais',
    period: 'Nov 2023 – Jun 2025',
    points: [
      'Developed Python and TypeScript applications on AWS for a service handling hundreds of thousands of citizen requests a year.',
      'Shipped a chatbot that became the first point of contact for about 60% of requests, and integrations with the e-Proc and PJe court systems.',
    ],
  },
  {
    code: 'CFM',
    title: 'Data Analyst',
    company: 'Cofermeta',
    period: 'Mar – Nov 2023',
    points: ['Built Sankhya ERP purchasing integrations, SQL and Tableau dashboards for finance, tax and sales, and workflow automations.'],
  },
];

export const education = [
  { title: 'Specialization, Statistics for AI and Data Science', school: 'PUC Minas', period: 'Aug 2026 – Feb 2027', note: 'In progress' },
  { title: 'Credit Risk Modeling in Python', school: '365 Data Science', period: '2026' },
  { title: 'Technologist, Systems Analysis and Development', school: 'Estácio', period: '2022 – 2024' },
];

export const languages = 'Portuguese (native) · English (C1) · Spanish (elementary)';
