export const services = [
  {
    slug: 'web-development',
    title: 'Website Development',
    type: 'Website development',
    description: 'Fast, responsive websites that explain what you do and make it easy to get in touch.',
    points: ['Company and product sites', 'Landing pages', 'Basic SEO and deployment'],
    cta: 'Discuss a website',
  },
  {
    slug: 'software-development',
    title: 'Custom Software Development',
    type: 'Custom web application',
    description: 'Web applications shaped around how your business actually works, from a first MVP to a full-stack system.',
    points: ['React front ends', 'Spring Boot services', 'MySQL and MongoDB data'],
    cta: 'Describe your application',
  },
  {
    slug: 'backend-api',
    title: 'Backend & API Development',
    type: 'Backend and REST APIs',
    description: 'Secure REST APIs, authentication and the data layer behind your web or mobile product.',
    points: ['REST API design', 'JWT and role-based access', 'Third-party integrations'],
    cta: 'Talk about your API',
  },
  {
    slug: 'ai-automation',
    title: 'Business Automation',
    type: 'Business automation',
    description: 'Replace repeated manual steps with workflows that run themselves, including AI integrations where they help.',
    points: ['Enquiry and follow-up flows', 'Notifications and reports', 'AI and API integrations'],
    cta: 'Automate a workflow',
  },
  {
    slug: 'technical-support',
    title: 'Application Maintenance',
    type: 'Maintenance and support',
    description: 'Bug fixes, performance work, updates and deployment help for applications that are already running.',
    points: ['Debugging', 'Performance and updates', 'Deployment support'],
    cta: 'Get support',
  },
];

/** Older service URLs that no longer have their own card. */
export const legacyServiceSlugs = {
  'full-stack-development': 'software-development',
  'mvp-development': 'software-development',
  'cloud-deployment': 'technical-support',
};
