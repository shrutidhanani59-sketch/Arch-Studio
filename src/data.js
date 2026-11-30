// Image helper — Unsplash photos (free to use). Swap any id for your own images.
const u = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export const slides = [
  {
    image: u('1486406146926-c627a92ad1ab', 2000),
    kicker: 'Commercial Architecture',
    title: 'Structures that shape skylines',
    text: 'Bold, sustainable towers and workplaces designed to inspire the people who use them every day.',
  },
  {
    image: u('1600585154340-be6161a56a0c', 2000),
    kicker: 'Residential Design',
    title: 'Homes built around light',
    text: 'Calm, minimal residences where space, material and daylight work together in harmony.',
  },
  {
    image: u('1487958449943-2429e8be8625', 2000),
    kicker: 'Urban Planning',
    title: 'Cities designed for people',
    text: 'Thoughtful public spaces and mixed-use developments that bring communities closer together.',
  },
  {
    image: u('1600607687939-ce8a6c25118c', 2000),
    kicker: 'Interior Architecture',
    title: 'Interiors with quiet confidence',
    text: 'Refined detailing, honest materials and layouts that feel effortless to live in.',
  },
];

export const aboutImages = {
  main: u('1511818966892-d7d671e672a2', 1200),
  small: u('1493809842364-78817add7ffb', 800),
};

export const services = [
  {
    icon: 'building',
    title: 'Architectural Design',
    text: 'Concept to construction drawings for residential, commercial and cultural buildings.',
  },
  {
    icon: 'sofa',
    title: 'Interior Design',
    text: 'Complete interior concepts, custom joinery, lighting and furniture selection.',
  },
  {
    icon: 'city',
    title: 'Urban Planning',
    text: 'Masterplans and public realm strategies that balance density, green space and mobility.',
  },
  {
    icon: 'leaf',
    title: 'Sustainable Design',
    text: 'Energy-efficient, low-carbon buildings with passive design and certified materials.',
  },
  {
    icon: 'cube',
    title: '3D Visualization',
    text: 'Photorealistic renders, walkthroughs and VR so you can experience a space before it exists.',
  },
  {
    icon: 'hammer',
    title: 'Project Management',
    text: 'On-site supervision, budgeting and contractor coordination through to handover.',
  },
];

export const categories = ['All', 'Residential', 'Commercial', 'Interior'];

export const projects = [
  {
    id: 1,
    title: 'Glass Horizon Tower',
    category: 'Commercial',
    location: 'Mumbai, India',
    year: 2025,
    image: u('1486406146926-c627a92ad1ab', 1200),
  },
  {
    id: 2,
    title: 'Sand Court House',
    category: 'Residential',
    location: 'Rajkot, India',
    year: 2024,
    image: u('1600585154340-be6161a56a0c', 1200),
  },
  {
    id: 3,
    title: 'Linen Loft Apartment',
    category: 'Interior',
    location: 'Ahmedabad, India',
    year: 2024,
    image: u('1493809842364-78817add7ffb', 1200),
  },
  {
    id: 4,
    title: 'Monolith Business Hub',
    category: 'Commercial',
    location: 'Pune, India',
    year: 2023,
    image: u('1487958449943-2429e8be8625', 1200),
  },
  {
    id: 5,
    title: 'Willow Pavilion Villa',
    category: 'Residential',
    location: 'Goa, India',
    year: 2023,
    image: u('1511818966892-d7d671e672a2', 1200),
  },
  {
    id: 6,
    title: 'Ember Lounge Residence',
    category: 'Interior',
    location: 'Surat, India',
    year: 2022,
    image: u('1600607687939-ce8a6c25118c', 1200),
  },
];

export const stats = [
  { value: 150, suffix: '+', label: 'Projects Completed' },
  { value: 12, suffix: '', label: 'Years of Experience' },
  { value: 28, suffix: '', label: 'Design Awards' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

export const processSteps = [
  { n: '01', title: 'Discover', text: 'We listen, study the site and define goals, budget and timeline.' },
  { n: '02', title: 'Concept', text: 'Sketches, models and mood boards translate ideas into a clear vision.' },
  { n: '03', title: 'Develop', text: 'Detailed drawings, materials and engineering are coordinated and refined.' },
  { n: '04', title: 'Build', text: 'We supervise construction closely to protect quality and detail.' },
];

export const testimonials = [
  {
    quote:
      'They turned a difficult plot into a home that feels open, warm and completely ours. The attention to detail was extraordinary.',
    name: 'Priya Mehta',
    role: 'Homeowner, Rajkot',
  },
  {
    quote:
      'Professional from the first meeting to handover. Our new headquarters came in on schedule and our team loves working there.',
    name: 'Rahul Shah',
    role: 'CEO, Nexora Group',
  },
  {
    quote:
      'The interior concept was bold yet calm. Every material and light fitting was chosen with real care.',
    name: 'Ananya Desai',
    role: 'Restaurant Owner, Ahmedabad',
  },
];
