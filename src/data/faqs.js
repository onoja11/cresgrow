import { getServiceById } from './services.js';

/**
 * General FAQs. The first seven answers come from the original Cresgrow site.
 * The educational questions are general explanations, not promises of results
 * or specific prices/timelines. Service-specific FAQs live in services.js.
 */
export const generalFAQs = [
  {
    question: 'Can I book just one service?',
    answer:
      'Absolutely. Come to us for a single ad, a brand identity or a landing page. You can also combine services or bring us in as your creative partner for a complete launch. We build the scope around what you actually need.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'Every project is scoped individually. Pricing depends on the deliverables, complexity and timeline. Share your brief and an optional budget range; we\'ll recommend an approach and provide a clear proposal before work begins.',
  },
  {
    question: 'How long will my project take?',
    answer:
      'Timing depends on the scope and how quickly feedback and content are available. A focused design task is different from a complete brand and website. We agree on milestones and a delivery schedule in your proposal. Tell us if you have a launch date in mind.',
  },
  {
    question: 'What if I don\'t have a finished brief?',
    answer:
      'That\'s a good place to start. Tell us about your business, who you want to reach and what you want to change. We\'ll help clarify the goals, priorities and creative direction during discovery.',
  },
  {
    question: 'How do feedback and revisions work?',
    answer:
      'We share work at agreed checkpoints so you can give consolidated feedback before we move forward. Your proposal sets out the revision rounds, approvals and what happens if the scope changes.',
  },
  {
    question: 'Do you work with businesses outside Nigeria?',
    answer:
      'Yes. We can collaborate remotely with businesses, startups and individuals. We agree on communication channels, meeting times and a shared feedback process at the start.',
  },
  {
    question: 'What happens after delivery?',
    answer:
      'You receive the final deliverables and handover agreed in your scope. For websites, we explain how to manage the essentials. Ongoing creative support, maintenance or future campaigns can be scoped separately.',
  },
  {
    question: 'What is the difference between SEO, AEO and GEO?',
    answer:
      'SEO (Search Engine Optimization) helps search engines understand and rank a website. AEO (Answer Engine Optimization) structures clear, direct answers so search features and assistants can surface them. GEO (Generative Engine Optimization) focuses on making accurate, well-structured information easy for generative AI systems to find, understand and cite. Thinking about all three helps your content work across search engines, answer features and AI assistants.',
  },
  {
    question: 'How can AI advertising help my business?',
    answer:
      'AI advertising can help a brand explore cinematic video creative and creative variations, turning a message into a story worth watching. Whether it fits your goals is something we discuss in discovery.',
  },
  {
    question: 'Why does a business need professional branding?',
    answer:
      'Professional branding helps define how your business is presented and remembered. It gives your team a clearer position to work from and can help your advertising, website and marketing materials feel consistent. Branding can be a standalone project or part of a wider creative launch.',
  },
];

export const getFAQsByService = (serviceId) => getServiceById(serviceId)?.faqs || [];
