export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'What is CodeBravo.ng?',
    a: 'A multi-tenant platform for managing operational teams, readiness, incident response, logistics and specialist operations.',
  },
  {
    q: 'Who is it for?',
    a: 'Emergency services, security agencies, facility managers, schools, estates, NGOs, and oil, gas and industrial operators in Nigeria.',
  },
  {
    q: 'How much does it cost?',
    a: 'Free for up to 10 members, 1 team and 1 site. Premium is ?150,000 per month. Custom plans start at ?2,400,000 per year.',
  },
  {
    q: 'Can I try it before I pay?',
    a: 'Yes. The Free plan has no time limit, and you can request a guided demo of Premium.',
  },
  {
    q: 'How do I get started?',
    a: 'Request a demo. After validation you receive a secure onboarding invitation, then create your organisation, teams and sites and invite members.',
  },
  {
    q: 'What are the specialist modules?',
    a: 'HazMat, K9, Lost Person and Flood Response. They are paid add-ons that attach to your incident records.',
  },
  {
    q: 'Is my data separated from other customers?',
    a: 'Yes. Every record belongs to one organisation. Isolation is enforced in the application and again in the database with row-level security.',
  },
  {
    q: 'Can CodeBravo staff see my data?',
    a: 'Not by default. Staff need a time-limited support session that you approve. Staff cannot approve their own request, and every action is logged.',
  },
  {
    q: 'How do payments work?',
    a: 'Subscriptions are billed in naira through Paystack or Flutterwave.',
  },
  {
    q: 'How are alerts sent to my team?',
    a: 'By SMS, email or WhatsApp. Each organisation picks its own provider, such as Twilio, Sinch or Postmark.',
  },
  {
    q: 'Does it work on a phone?',
    a: 'Yes. The web application and this website are designed for mobile screens and slow connections.',
  },
  {
    q: 'Where is my data hosted?',
    a: 'In managed PostgreSQL with serverless hosting. Contact us for hosting region details before you sign.',
  },
];
