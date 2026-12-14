// ============================================================
//  EDIT YOUR DETAILS HERE. This is the single source of truth
//  for your name, contact links, skills and services.
// ============================================================

export const site = {
  name: 'Nandhini K',
  firstName: 'Nandhini',
  title: 'Freelance Web Developer | Junior Full-Stack Developer',
  tagline: 'Building modern, responsive and user-friendly websites.',
  heroIntro:
    'I build modern, responsive and user-friendly websites and web applications for businesses and individuals.',
  education: 'Final-year B.E. Computer Science and Design student',
  location: 'Tamil Nadu, India',
  availability: 'Open to freelance projects',

  email: 'nandhunandhini1317@gmail.com',
  phone: '+91 9442555827',
  phoneHref: 'tel:+919442555827',
  // WhatsApp number: country code + number, digits only. Used for https://wa.me/<number>
  // NOTE: this differs by one digit from the phone number above (…558827 vs …555827). Confirm which is correct.
  whatsapp: '919442558827',
  linkedin: 'https://www.linkedin.com/in/nandhini-k-a05298330/',
  github: 'https://github.com/Nandhinisumathi',

  // Put your resume PDF in the /public folder (for example public/Nandhini-K-Resume.pdf)
  // and set the path below. While this is empty, the Download Resume button stays hidden.
  resumeUrl: '',

  photo: { jpg: '/profile.jpg', webp: '/profile.webp', smJpg: '/profile-sm.jpg', smWebp: '/profile-sm.webp' },
};

export const links = {
  mailto: `mailto:${site.email}`,
  tel: site.phoneHref,
  whatsapp: `https://wa.me/${site.whatsapp}`,
  whatsappWithText: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hello Nandhini, I found your portfolio and would like to discuss a project."
  )}`,
};

export const about = {
  paragraphs: [
    "I'm a final-year B.E. Computer Science and Design student interested in full-stack development and building practical web applications.",
    'I enjoy creating responsive websites, interactive interfaces and useful digital solutions. I learn best by building, and each project teaches me more about connecting design, front-end code, back-end logic and data into something people can actually use.',
    "I'm taking on freelance work for businesses and individuals who need a clear, well-built website or a small web application.",
  ],
  highlights: [
    { title: 'Technical interests', text: 'Full-stack web development, React interfaces and practical web apps.' },
    { title: 'Learning approach', text: 'Learn by building real projects, then refine them step by step.' },
    { title: 'Project experience', text: 'A real-world project (Vasantha Mayil), a React website demo, a machine-learning prototype and a full-stack e-commerce application (Velora Boutique).' },
    { title: 'Freelance goal', text: 'Delivering responsive, user-friendly websites for clients.' },
  ],
};

// Only technologies named in your brief or used in your listed projects.
export const skills = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'Python', 'Flask'] },
  { group: 'Database', items: ['MongoDB', 'MySQL'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
];
export const alsoExplored = ['Scikit-learn', 'Pandas', 'Streamlit'];

export const services = [
  { id: 'business', icon: 'Briefcase', title: 'Business Website Development', text: 'Professional websites that present your business clearly and help customers get in touch.' },
  { id: 'responsive', icon: 'Smartphone', title: 'Responsive Website Development', text: 'Layouts that look and work well on phones, tablets and desktops.' },
  { id: 'landing', icon: 'Rocket', title: 'Landing Page Development', text: 'Focused single pages for a product, offer or campaign.' },
  { id: 'portfolio', icon: 'UserSquare', title: 'Portfolio Website Development', text: 'Personal sites for students, freelancers and creatives.' },
  { id: 'ecommerce', icon: 'ShoppingCart', title: 'E-commerce Website Development', text: 'Simple online stores with product listings and a clear buying flow.' },
  { id: 'redesign', icon: 'Paintbrush', title: 'Website Redesign', text: 'Refresh an outdated site with a cleaner look and better usability.' },
  { id: 'react', icon: 'Atom', title: 'React.js Development', text: 'Component-based front ends built with React and Vite.' },
  { id: 'fullstack', icon: 'Layers', title: 'Basic Full-Stack Web Applications', text: 'Small apps with a front end, a back end and a database.' },
];

export const budgetOptions = ['Not sure yet', 'Under ₹5,000', '₹5,000 – ₹15,000', '₹15,000 – ₹30,000', '₹30,000+'];
