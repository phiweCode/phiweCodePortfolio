// Everything the site says lives here. Edit this file to update the portfolio.
// Copy follows the design system's content rules: first person, outcome before stack,
// sentence case, no invented metrics.

import dpmCard from './assets/work/dpm-16x10.webp'
import dpmShot from './assets/work/dpm-16x9.webp'
import nexifiedCard from './assets/work/nexified-16x10.webp'

const base = import.meta.env.BASE_URL // "/phiweCodePortfolio/" in production

export const routes = {
  home: base,
  caseStudy: `${base}work/dpm-academy/`,
  contact: `${base}contact/`,
}

export const profile = {
  name: 'Thabo Mngoma',
  wordmark: 'Thabo',
  email: 'thabo.s.mngoma@gmail.com',
  location: 'Johannesburg, South Africa',
  // Set to a PDF path (e.g. `${base}thabo-mngoma-cv.pdf` after adding it to /public) to show "Download CV".
  cvUrl: null,
  social: [
    { label: 'GitHub', href: 'https://github.com/phiweCode' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thabo-siphiwe-mngoma' },
    { label: 'Credly', href: 'https://www.credly.com/users/thabo-siphiwe-mngoma' },
  ],
}

export const nav = {
  home: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: routes.contact },
  ],
  other: [
    { label: 'Work', href: `${routes.home}#work` },
    { label: 'About', href: `${routes.home}#about` },
    { label: 'Experience', href: `${routes.home}#experience` },
    { label: 'Contact', href: routes.contact },
  ],
  cta: { label: 'Get in touch', href: routes.contact },
}

export const home = {
  eyebrow: 'Software developer',
  eyebrowPlace: 'South Africa',
  title: 'Web platforms, built end to end.',
  lead:
    "I'm Thabo, a full-stack developer and co-founder of Nexified Solutions. I design and build web platforms — Django and Wagtail behind, Next.js in front — for South African businesses and learners.",
  now: [
    "Leading the redesign of DPM Academy's public site and student portals.",
    'Co-running Nexified Solutions, a software company for small South African businesses.',
    'Working on an AI engineering initiative as an FNB FirstJob intern.',
  ],
  stack: ['Django', 'Wagtail', 'Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Celery', 'Docker', 'Sentry', 'Cloudflare'],
  projects: {
    featured: {
      tone: 'teal',
      title: 'DPM Academy',
      role: 'Full-stack build',
      summary:
        'Tutoring platform for Grade 9–12 learners and their parents: applications, enrolment, scheduling and billing in one place.',
      tags: ['Django', 'Wagtail', 'Next.js', 'PostgreSQL', 'Celery'],
      href: routes.caseStudy,
      image: dpmCard,
      imageAlt: 'DPM Academy home page: "Expert tutoring that moves with you."',
    },
    more: [
      {
        tone: 'deep',
        title: 'Nexified Solutions',
        role: 'Co-founder · Company website',
        summary:
          'Website for my software company, with a contact-to-CRM pipeline that never loses a lead and no cookies or trackers.',
        tags: ['Next.js', 'Wagtail', 'GitLab CI/CD'],
        image: nexifiedCard,
        imageAlt: 'Nexified Solutions home page: "Turn your business goal into a working system."',
      },
    ],
  },
  about: [
    'I work across the whole stack: Django and Wagtail on the back end, Next.js and React on the front, PostgreSQL underneath, with Celery, Docker and Sentry keeping it running.',
    'I also co-run Nexified Solutions, a software company for small and medium businesses, where every engagement starts with discovery before anything gets built.',
  ],
  principles: [
    { n: '01', title: 'Discovery first', text: 'Every engagement starts with discovery; scope and approach come after.' },
    { n: '02', title: 'Privacy by design', text: 'POPIA-minded consent, audit trails and careful handling of personal data.' },
    { n: '03', title: 'Built to run', text: 'Error tracking with Sentry, background jobs with Celery, everything in Docker.' },
    { n: '04', title: 'Clean history', text: 'Trunk-based Git, peer-reviewed merge requests and dated release tags.' },
  ],
  experience: [
    {
      role: 'Intern',
      org: 'FNB FirstJob',
      period: '2026 – now',
      current: true,
      summary:
        'I work on an AI engineering initiative: prototyping AI-assisted assessments, designing human-in-the-loop review and validating source data. I started in the Project Management Office.',
      tags: ['Streamlit', 'Applied AI', 'Data validation'],
    },
    {
      role: 'Co-founder and director',
      org: 'Nexified Solutions',
      period: '2024 – now',
      current: true,
      summary:
        'I co-run a two-director software company that builds and maintains software for small South African businesses, from discovery through delivery and support.',
      tags: ['Discovery', 'Delivery', 'Django', 'Next.js'],
    },
    {
      role: 'Full-stack developer',
      org: 'DPM Academy',
      period: '2025 – now',
      current: true,
      summary:
        "I built the academy's LMS and public site from first commit to go-live, and I now maintain it and lead the redesign of its public site and student portals.",
      tags: ['Django', 'Next.js', 'PayFast', 'Wagtail'],
    },
    {
      role: 'Full-stack developer',
      org: 'Umuzi',
      period: '2024 – 2026',
      summary:
        'A learnership, then a contract: PostgreSQL schema design, Node.js and Express APIs, and test-first front-end work with Jasmine.',
      tags: ['Node.js', 'Express', 'PostgreSQL'],
    },
  ],
}

export const caseStudy = {
  eyebrow: 'Full-stack build',
  title: 'DPM Academy',
  lead:
    'A tutoring platform for Grade 9–12 learners and their parents: applications, enrolment, schedules, assessments and billing, run from one Django and Next.js codebase.',
  facts: [
    { k: 'Role', v: 'Full-stack developer' },
    { k: 'Stack', v: 'Django, Wagtail, Next.js, PostgreSQL' },
    { k: 'Runs on', v: 'Docker Compose, Celery, Cloudflare Tunnel' },
    { k: 'Status', v: 'In use; redesign under way' },
  ],
  screenshot: dpmShot,
  screenshotAlt: 'The DPM Academy home page, built on the Next.js and Wagtail platform',
  overview: [
    'DPM Academy runs the whole journey for a Grade 9–12 learner: applying, enrolling, seeing a weekly schedule, writing assessments and paying for tuition. Parents and guardians are part of the flow from the first form, because most learners are minors.',
    "I've worked across every layer — the Next.js App Router front end, the Django and Wagtail back end, authentication, billing and the infrastructure it runs on — and that foundation is still the one in use.",
  ],
  architecture:
    "Every public page — home, contact, login, application — pulls its content from Wagtail's headless API through one repeatable pattern, so a new page is a new content model rather than a new piece of plumbing.",
  pipeline: [
    { n: '01', title: 'StreamField', text: 'Editors build pages from blocks in Wagtail.' },
    { n: '02', title: 'api_fields', text: 'Each model exposes exactly the fields the front end needs.' },
    { n: '03', title: 'Typed fetcher', text: 'A TypeScript fetcher per page turns the API into typed data.' },
    { n: '04', title: 'Server component', text: 'Next.js renders the page on the server.' },
    { n: '05', title: 'Client layer', text: 'A small "use client" layer adds interaction, with fallbacks if content is missing.' },
  ],
  auth: 'Sign-in uses Djoser with JWTs kept in httpOnly cookies; tokens refresh through Next.js Route Handlers, so the browser never holds a token in script.',
  billing:
    "Billing redirects to PayFast, then Celery manages each subscription's cycle across three models: registration payments, subscriptions and individual payments.",
  privacy:
    'The Privacy Policy and Terms of Use are managed in Wagtail, and guardian consent is captured in the application flow and kept with an audit trail. I also wrote a plain-language summary for the client.',
  lessons: [
    {
      title: 'A tunnel speaking the wrong protocol',
      text: 'cloudflared was sending TLS to nginx on port 80. Pointing the tunnel at an HTTP origin fixed it.',
    },
    {
      title: 'DNS that only failed sometimes',
      text: 'Celery workers in WSL2 and Docker intermittently could not resolve the database pooler. I tracked down the DNS flakiness and fixed it.',
    },
    {
      title: 'Logs you can actually read',
      text: 'Django logging goes to stdout and Docker Compose collects it, so one command shows what every service is doing.',
    },
  ],
  next:
    "I'm now redesigning the public site and the private portals for the people who use them most — high-school learners and their parents — on one design system, so every screen speaks the same language.",
}

export const contact = {
  steps: [
    { n: '01', title: 'Discovery', text: 'We pin down what you need, who it is for and what success looks like.' },
    { n: '02', title: 'Milestones', text: 'I build and deliver in agreed stages, so you see progress early.' },
    { n: '03', title: 'Support', text: 'After launch, an optional retainer keeps things running and improving.' },
  ],
}
