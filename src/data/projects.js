export const projects = [
  {
    id: 'tangem-ai-video',
    title: 'A product story, brought to life.',
    brand: 'CRESGROW',
    category: 'Motion',
    type: 'AI video · Product storytelling · 43 seconds',
    visual: 'ai-video',
    video: '/videos/video1.mp4',
    poster: '/images/ai-video-poster.jpg',
    services: ['cinematic-ai-ads'],
    summary:
      'An example of our AI video work featuring Tangem. Cinematic product close-ups, atmospheric lighting and a clear visual sequence turn a product into a story worth watching.',
    deliverables:
      'The film moves from an early crypto desk setup and handwritten recovery phrases to close-ups of a Tangem card, a card-and-phone interaction and a final product shot.',
    isClientWork: false,
    isConcept: true,
  },
  {
    id: 'forme-branding',
    title: 'A little closer to nature.',
    brand: 'FORME',
    category: 'Branding',
    type: 'Brand identity · Packaging · Graphic design',
    visual: 'forme',
    services: ['branding', 'graphic-design'],
    summary:
      'An independent skincare identity exploration built around a simple idea: less, but considered. A restrained palette, generous typography and tactile packaging create a quiet, distinctive shelf presence.',
    deliverables:
      'Identity direction, packaging studies and campaign art direction.',
    isClientWork: false,
    isConcept: true,
  },
  {
    id: 'still-studio-web',
    title: 'Spaces with a point of view.',
    brand: 'STILL STUDIO',
    category: 'Digital',
    type: 'Web design · Art direction · SEO structure',
    visual: 'still',
    services: ['web-design'],
    summary:
      'A website concept for an architecture studio. An image-led layout gives the spaces room to speak, while clear project navigation and a direct inquiry journey help visitors take the next step.',
    deliverables:
      'Responsive homepage direction, project layout and content hierarchy.',
    isClientWork: false,
    isConcept: true,
  },
];

export const getProjectById = (id) => projects.find((p) => p.id === id);

export const getProjectsByCategory = (category) =>
  category === 'All work' ? projects : projects.filter((p) => p.category === category);

export const getProjectsByService = (serviceId) =>
  projects.filter((p) => p.services.includes(serviceId));