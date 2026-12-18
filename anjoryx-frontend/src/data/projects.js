import shareupShot from '../assets/work/shareup.webp';
import leadvexaShot from '../assets/work/leadvexa.webp';

/*
 * Real projects only: things someone can open today. An empty `technology`
 * list or URL is simply not shown, so fill these in when you have the facts.
 */
export const projects = [
  {
    slug: 'shareup',
    name: 'ShareUp',
    tagline: 'Microservices-based peer-to-peer rental platform',
    description: 'Owners list items for rent and borrowers request them, with approval, return with image proof, and ratings.',
    technology: ['React', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'MongoDB', 'Cloudinary', 'Docker'],
    image: shareupShot,
    imageAlt: 'ShareUp landing page with the headline “Rent anything, from people nearby.”',
    liveUrl: 'https://share-up-roan.vercel.app/',
    githubUrl: 'https://github.com/Harsh5453/ShareUp',
    lifecycle: { title: 'How a rental moves', steps: ['Requested', 'Approved or rejected', 'Return requested with photo', 'Return approved'] },
    blocks: [
      ['The problem', 'People own items they rarely use, while others nearby need those same items only now and then.'],
      ['The solution', 'Owners list items with photos, category and price. Borrowers browse and request them, and each rental is tracked from request to approved return, with separate owner and borrower dashboards.'],
      ['The hard part', 'Three Spring Boot services (accounts, items, rentals) over two databases have to agree on the state of each rental and item.'],
      ['Outcome', 'A full-stack platform with the complete request, approval and return workflow, secured with JWT authentication.'],
    ],
  },
  {
    slug: 'leadvexa',
    name: 'LeadVexa',
    tagline: 'Lead management and AI receptionist concept',
    description: 'An interactive front-end demo for service businesses: take an enquiry, move it through a pipeline and set follow-ups. Data and AI replies are simulated.',
    technology: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'FormSubmit'],
    image: leadvexaShot,
    imageAlt: 'LeadVexa landing page with the headline “Never miss a customer again.”',
    liveUrl: 'https://lead-vexa.vercel.app/',
    githubUrl: 'https://github.com/Harsh5453/LeadVexa',
    lifecycle: { title: 'How a lead moves in the demo', steps: ['New', 'Contacted', 'Qualified', 'Quote sent', 'Won'] },
    blocks: [
      ['The problem', 'Service businesses lose work when enquiries are missed or nobody follows up.'],
      ['The solution', 'A clickable demo of one workflow: an enquiry arrives, becomes a lead, moves along a pipeline and gets a follow-up reminder and a quote.'],
      ['Not built yet', 'There is no backend or live AI. The receptionist’s replies are scripted and the figures are demo data.'],
      ['Where it stands', 'The concept is deployed and can be tried in the browser.'],
    ],
  },
];
