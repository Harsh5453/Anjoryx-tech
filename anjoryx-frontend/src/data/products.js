import { PRODUCT_URLS } from '../utils/config';

/*
 * Product copy. Keep it truthful:
 *   status: 'demo'    something people can open today, with simulated data
 *   status: 'planned' not built yet; the screens are design previews
 */
export const STATUS = {
  demo: {
    short: 'Live demo',
    note: 'A front-end demo with simulated data. The backend and AI automation are still to come.',
    caption: 'Screenshot of the live demo.',
    featureTitle: 'What the demo shows',
  },
  planned: {
    short: 'Coming soon',
    note: 'Coming soon.',
    caption: 'Design preview with sample data.',
    featureTitle: 'What’s coming',
  },
};

export const products = [
  {
    slug: 'leadvexa',
    name: 'LeadVexa',
    short: 'Lead management and reception automation',
    description: 'A business lead management and receptionist automation solution designed to help businesses handle enquiries more efficiently.',
    features: [
      ['Lead pipeline', 'Follow each enquiry from new to contacted, qualified, quoted and won.'],
      ['Follow-up reminders', 'See who has not replied and what to do next.'],
      ['Quotes', 'Prepare a quote from a lead.'],
      ['AI receptionist', 'A simulated chat that turns a customer’s message into a lead.'],
      ['Business overview', 'Lead totals, conversion and pipeline charts, using demo data.'],
    ],
    cta: 'Explore LeadVexa',
    audience: 'AC repair, plumbing, electrical, cleaning and other home-service businesses',
    liveUrl: PRODUCT_URLS.leadvexa,
    status: 'demo',
  },
  {
    slug: 'admission',
    name: 'ANJORYX Admission',
    short: 'Admission and institute management',
    description: 'A streamlined admission and institute management platform designed to simplify student registrations, admissions and administrative operations.',
    features: [
      ['Student management', 'Keep each student’s details, course and documents in one record.'],
      ['Admission tracking', 'See which applications are new, in review, confirmed or waiting.'],
      ['Fee management', 'Record instalments and see what is still due.'],
      ['Administrative dashboard', 'The day’s admissions and pending tasks on one screen.'],
      ['Reports and records', 'Pull up registers and summaries when you need them.'],
    ],
    cta: 'Explore Admission',
    audience: 'Coaching centres, schools and training institutes',
    liveUrl: PRODUCT_URLS.admission,
    status: 'planned',
  },
  {
    slug: 'gymos',
    name: 'GymOS',
    short: 'Gym management',
    description: 'A modern gym management solution designed to help fitness businesses manage members and everyday operations.',
    features: [
      ['Member management', 'Profiles, plans and contact details for every member.'],
      ['Membership tracking', 'Know whose plan is active, expiring or lapsed.'],
      ['Attendance', 'Mark check-ins and see which hours are busiest.'],
      ['Payments', 'Record payments against memberships and follow up on dues.'],
      ['Dashboard and reports', 'A clear view of the gym’s day without spreadsheets.'],
    ],
    cta: 'Explore GymOS',
    audience: 'Gyms and fitness studios',
    liveUrl: PRODUCT_URLS.gymos,
    status: 'planned',
  },
];
