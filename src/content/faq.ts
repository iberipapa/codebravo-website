export type Faq = {
  q: string;
  a: string;
  group: 'Getting started' | 'Pricing' | 'Security' | 'Product';
};

export const faqs: Faq[] = [
  {
    group: 'Getting started',
    q: 'What is CodeBravo.ng?',
    a: 'A multi-tenant platform for managing operational teams, readiness, incident response, logistics and specialist operations, built for Nigerian organisations.',
  },
  {
    group: 'Getting started',
    q: 'Who is it for?',
    a: 'Emergency services, security agencies, facility managers, schools, estates, NGOs, and oil, gas and industrial operators in Nigeria.',
  },
  {
    group: 'Getting started',
    q: 'How do I get on the Free plan?',
    a: 'Sign up on the website. A person at CodeBravo reviews your request, may ask for more information, then validates it. You then receive a secure invitation to set up your organisation. Free access is not self-serve.',
  },
  {
    group: 'Getting started',
    q: 'How long does review take?',
    a: 'We reply to every request by email. Timing depends on how complete your request is, so include your location, team size and the modules you need.',
  },
  {
    group: 'Getting started',
    q: 'What happens if you need more information?',
    a: 'Your request moves to an awaiting-information state. We email you what we need and review resumes when you reply.',
  },
  {
    group: 'Getting started',
    q: 'Can I try Premium before I pay?',
    a: 'Yes. Request a guided demo. After validation you receive an onboarding invitation, and billing starts with your subscription.',
  },
  {
    group: 'Pricing',
    q: 'How much does it cost?',
    a: 'Free for up to 10 members, 1 team and 1 site. Premium is ₦150,000 per month. Custom plans are quoted individually.',
  },
  {
    group: 'Pricing',
    q: 'How do payments work?',
    a: 'Subscriptions are billed in naira through Paystack or Flutterwave.',
  },
  {
    group: 'Pricing',
    q: 'What are the specialist modules?',
    a: 'HazMat, K9, Lost Person and Flood Response. They are included in Premium and Custom, and attach to your incident records.',
  },
  {
    group: 'Pricing',
    q: 'What happens if a payment is late?',
    a: 'Your organisation can move to a payment-overdue state before any suspension, so you have time to fix it.',
  },
  {
    group: 'Security',
    q: 'Is my data separated from other customers?',
    a: 'Yes. Every record belongs to one organisation. Isolation is enforced in the application and again in the database with row-level security.',
  },
  {
    group: 'Security',
    q: 'Can CodeBravo staff see my data?',
    a: 'Not by default. Staff need a time-limited support session that you approve. Staff cannot approve their own request, and every action is logged.',
  },
  {
    group: 'Security',
    q: 'What stops duplicate records when a connection drops?',
    a: 'Requests that change data can carry an idempotency key. If the same key arrives again within 24 hours, you get the saved response instead of a second record.',
  },
  {
    group: 'Security',
    q: 'Who can open a specialist module?',
    a: 'Four checks must all pass: the module is present, its feature flag is on, your organisation is entitled, and your user has permission.',
  },
  {
    group: 'Product',
    q: 'How are alerts sent to my team?',
    a: 'By SMS, email or WhatsApp. Each organisation picks its own provider, such as Twilio, Sinch or Postmark.',
  },
  {
    group: 'Product',
    q: 'What reports can I generate?',
    a: 'Incidents over time, attendance, response duration, equipment use, qualification compliance and cost trends, as PDF, CSV or Excel.',
  },
  {
    group: 'Product',
    q: 'Does it support Nigerian languages and locations?',
    a: 'Reference data covers Nigerian states, local government areas and languages including Hausa, Yoruba and Igbo.',
  },
  {
    group: 'Product',
    q: 'Does it work on a phone?',
    a: 'Yes. The web application and this website are designed for mobile screens and slow connections.',
  },
  {
    group: 'Product',
    q: 'Where is my data hosted?',
    a: 'In managed PostgreSQL with serverless hosting. Contact us for hosting region details before you sign.',
  },
];
