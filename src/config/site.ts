/**
 * Central site configuration: the single source of truth for identity,
 * links and navigation. Edit values here, not in the pages.
 *
 * `null` means "not set yet": the UI hides that link instead of showing a
 * broken one.
 */
export const site = {
  name: 'Reino Anipuro',
  tagline: 'Data Engineering & AI student',
  location: 'Turku, Finland',
  /** One-liner used in <meta description> and the home hero. */
  description:
    'Data Engineering & AI student at Turku University of Applied Sciences and Application Developer Trainee at Crosskey in FinTech and capital markets, aiming to specialize in AI and machine learning.',
  url: 'https://reinoanipuro.github.io',
  locale: 'en',

  /**
   * Set to `true` once real content replaces the TODO placeholders. While
   * `false`, pages carry `noindex` so search engines don't index placeholders.
   */
  indexable: false,

  links: {
    github: 'https://github.com/reinoanipuro',
    linkedin: 'https://www.linkedin.com/in/reino-anipuro-843721258/' as string | null,
    email: 'reino.anipuro04@gmail.com' as string | null,
    /** TODO: put your PDF at public/cv/ and set e.g. '/cv/Reino-Anipuro-CV.pdf' */
    cv: null as string | null,
  },

  /** Highlighted at the top of the About page's skills section. */
  topSkills: ['Python', 'SQL', 'Data Engineering', 'AI', 'FinTech', 'Leadership', 'Communication'],

  /** Skills shown on the About page (and part of the future chatbot's knowledge). */
  skills: [
    {
      label: 'Programming',
      items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'PowerShell', 'Bash', 'HTML & CSS'],
    },
    {
      label: 'Data engineering',
      items: [
        'ETL pipelines',
        'Apache Airflow',
        'PostgreSQL',
        'SQLite',
        'Database design',
        'pandas',
        'NumPy',
        'Data preprocessing',
        'Data visualization (Matplotlib)',
        'Web scraping',
        'Big data engineering',
        'Data analytics',
      ],
    },
    {
      label: 'AI & machine learning',
      items: [
        'scikit-learn',
        'TensorFlow / Keras',
        'LSTM & neural networks',
        'Transformers',
        'Time-series forecasting (ARIMA)',
        'Sentiment analysis (NLP)',
        'RAG',
        'LLMs',
        'Local LLMs (Ollama)',
        'Agentic AI',
        'Financial risk analysis (VaR)',
        'Machine learning',
        'Deep learning',
        'Statistics & probability',
      ],
    },
    {
      label: 'Tools & engineering',
      items: [
        'Git & GitHub',
        'GitHub Actions',
        'Docker',
        'DevOps',
        'Cloud services',
        'Linux',
        'API development',
        'FastAPI',
        'React',
        'Playwright',
        'pytest',
        'Low-code / no-code development',
      ],
    },
    {
      label: 'Business systems',
      items: ['Microsoft Dynamics CRM', 'Service Desk operations', 'Microsoft Excel'],
    },
    {
      label: 'Engineering foundations',
      items: [
        'Data structures & algorithms',
        'Engineering mathematics & calculus',
        'Computer networks & security',
        'Sustainable development',
      ],
    },
    {
      label: 'Working style',
      items: [
        'Leadership (platoon leader, team captain)',
        'Teamwork',
        'Working under pressure',
        'Communication',
      ],
    },
    {
      label: 'Languages',
      items: ['Finnish (native)', 'English (fluent)', 'Swedish (professional)'],
    },
  ],

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Experience', href: '/experience/' },
    { label: 'Certificates', href: '/certificates/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/', cta: true },
  ],
} as const;

export type Site = typeof site;
