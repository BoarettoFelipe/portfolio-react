// Registro de nomenclatura; cadastrar uma tecnologia não implica domínio dela.
export const technologyGroups = [
  { id: 'languages', labelKey: 'projects_group_languages' },
  { id: 'web', labelKey: 'projects_group_web' },
  { id: 'desktop', labelKey: 'projects_group_desktop' },
  { id: 'data', labelKey: 'projects_group_data' },
  { id: 'cloud', labelKey: 'projects_group_cloud' },
  { id: 'ai', labelKey: 'projects_group_ai' },
];

export const technologies = {
  vba: { id: 'vba', label: 'VBA', group: 'languages' },
  'sql-server': { id: 'sql-server', label: 'SQL Server', group: 'data' },
  'power-bi': { id: 'power-bi', label: 'Power BI', group: 'data' },
  'power-apps': { id: 'power-apps', label: 'Power Apps', group: 'ai' },
  'power-automate': { id: 'power-automate', label: 'Power Automate', group: 'ai' },
  excel: { id: 'excel', label: 'Excel', group: 'ai' },
  sap: { id: 'sap', label: 'SAP', group: 'ai' },
  'microsoft-365': { id: 'microsoft-365', label: 'Microsoft 365', group: 'ai' },
  wpf: { id: 'wpf', label: 'WPF', group: 'desktop' },
  sqlite: { id: 'sqlite', label: 'SQLite', group: 'data' },
  dapper: { id: 'dapper', label: 'Dapper', group: 'data' },
  closedxml: { id: 'closedxml', label: 'ClosedXML', group: 'ai' },
  'typescript': { id: 'typescript', label: 'TypeScript', group: 'languages' },
  'postgresql': { id: 'postgresql', label: 'PostgreSQL', group: 'data' },
  'docker': { id: 'docker', label: 'Docker', group: 'cloud' },
  'terraform': { id: 'terraform', label: 'Terraform', group: 'cloud' },
  'github-actions': { id: 'github-actions', label: 'GitHub Actions', group: 'cloud' },
  'express': { id: 'express', label: 'Express', group: 'web' },
  'mysql': { id: 'mysql', label: 'MySQL', group: 'data' },
  'exceljs': { id: 'exceljs', label: 'ExcelJS', group: 'ai' },
  'ollama': { id: 'ollama', label: 'Ollama', group: 'ai' },
  'machine-learning': { id: 'machine-learning', label: 'Machine Learning', group: 'ai' },
  'computer-vision': { id: 'computer-vision', label: 'Computer Vision', group: 'ai' },
  nlp: { id: 'nlp', label: 'NLP', group: 'ai' },
  pytorch: { id: 'pytorch', label: 'PyTorch', group: 'ai' },
  'scikit-learn': { id: 'scikit-learn', label: 'scikit-learn', group: 'ai' },
  bm25: { id: 'bm25', label: 'BM25', group: 'data' },
  'bge-m3': { id: 'bge-m3', label: 'BGE-M3', group: 'ai' },
  'sentence-transformers': { id: 'sentence-transformers', label: 'Sentence Transformers', group: 'ai' },
  faiss: { id: 'faiss', label: 'FAISS', group: 'data' },
  'langchain': { id: 'langchain', label: 'LangChain', group: 'ai' },
  'speech-recognition': { id: 'speech-recognition', label: 'Speech Recognition', group: 'ai' },
  'openpyxl': { id: 'openpyxl', label: 'OpenPyXL', group: 'ai' },
  haskell: { id: 'haskell', label: 'Haskell', group: 'languages' },
  react: { id: 'react', label: 'React', group: 'web' },
  vite: { id: 'vite', label: 'Vite', group: 'web' },
  'decap-cms': { id: 'decap-cms', label: 'Decap CMS', group: 'web' },
  i18next: { id: 'i18next', label: 'i18next', group: 'web' },
  emailjs: { id: 'emailjs', label: 'EmailJS', group: 'web' },
  csharp: { id: 'csharp', label: 'C#', group: 'languages' },
  dotnet: { id: 'dotnet', label: '.NET', group: 'desktop' },
  python: { id: 'python', label: 'Python', group: 'languages' },
  aws: { id: 'aws', label: 'AWS', group: 'cloud' },
  javascript: { id: 'javascript', label: 'JavaScript', group: 'languages' },
  nodejs: { id: 'nodejs', label: 'Node.js', group: 'web' },
  css: { id: 'css', label: 'CSS', group: 'web' },
  html: { id: 'html', label: 'HTML', group: 'web' },
  sql: { id: 'sql', label: 'SQL', group: 'data' },
  git: { id: 'git', label: 'Git', group: 'cloud' },
};

export function getTechnology(id) {
  if (!Object.hasOwn(technologies, id)) {
    throw new Error('Tecnologia não cadastrada: ' + id);
  }
  return technologies[id];
}
