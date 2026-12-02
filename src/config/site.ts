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
    'Data Engineering & AI student at Turku University of Applied Sciences and Application Developer Trainee at Crosskey, aiming to specialize in AI and machine learning.',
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

  /** Skills shown on the About page (and part of the future chatbot's knowledge). */
  skills: [
    {
      label: 'Programming',
      items: [
        'Python (Pandas, NumPy, Matplotlib)',
        'SQL (PostgreSQL)',
        'ETL pipelines',
        'Docker',
        'Git',
        'PowerShell',
      ],
    },
    {
      label: 'AI & ML',
      items: ['Scikit-learn', 'Data preprocessing', 'RAG / LLMs', 'Agentic AI'],
    },
    {
      label: 'Systems',
      items: ['Linux / Bash', 'Database design', 'API development', 'Microsoft Dynamics CRM'],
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
    { label: 'Contact', href: '/contact/' },
  ],
} as const;

export type Site = typeof site;
