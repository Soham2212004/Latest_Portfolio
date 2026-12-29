import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const baseTemplate = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const siteUrl = 'https://soham-soni.vercel.app';

const routes = {
  '/': {
    title: 'Soham Soni — Software Engineer (Applied AI & Full-Stack)',
    description: 'Soham Soni is a Software Engineer focused on Applied AI and Full-Stack development, building practical AI-powered software with LLMs, retrieval-augmented generation, and automation.',
  },
  '/about': {
    title: 'About Soham Soni | Applied AI & Full-Stack Software Engineer',
    description: 'Learn about Soham Soni, an Applied AI and Full-Stack software engineer building practical AI systems, RAG pipelines, automation, and full-stack products.',
  },
  '/ai-lab': {
    title: 'AI Studio | Soham Soni',
    description: "Explore Soham Soni's interactive AI Studio and ask a resume-aware chatbot about his experience, projects, skills, education, and software engineering approach.",
  },
  '/skills': {
    title: 'Technical Skills | AI, RAG, Full-Stack & Cloud',
    description: "Explore Soham Soni's technical skills in Python, React, FastAPI, RAG, LLM applications, computer vision, cloud infrastructure, and full-stack engineering.",
  },
  '/certifications': {
    title: 'Certifications | Soham Soni',
    description: "Browse Soham Soni's certifications and learning credentials across generative AI, cloud platforms, software engineering, cybersecurity, and data.",
  },
  '/projects': {
    title: 'AI and Full-Stack Projects | Soham Soni',
    description: "Explore Soham Soni's AI, RAG, automation, computer vision, mobile, and full-stack software projects with architecture, tools, and source links.",
  },
  '/experience': {
    title: 'Work Experience | Software Engineer Soham Soni',
    description: "View Soham Soni's software engineering roles, internships, freelance work, and experience across Applied AI, full-stack development, cloud, and automation.",
  },
  '/contact': {
    title: 'Contact Soham Soni | Software Engineer',
    description: 'Contact Soham Soni to discuss software engineering, Applied AI, full-stack development, AI workflows, product ideas, and collaboration opportunities.',
  },
};

const labels = {
  about: 'About',
  'ai-lab': 'AI Studio',
  skills: 'Skills',
  certifications: 'Certifications',
  projects: 'Projects',
  experience: 'Experience',
  contact: 'Contact',
};

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function replaceOrAdd(html, pattern, replacement) {
  if (pattern.test(html)) {
    html = html.replace(pattern, '');
  }
  return html.replace('</head>', `${replacement}\n</head>`);
}

for (const [route, metadata] of Object.entries(routes)) {
  if (route === '/') continue;

  const canonical = `${siteUrl}${route}`;
  let html = baseTemplate;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(metadata.title)}</title>`);
  html = replaceOrAdd(html, /<meta\s+name="description"\s+[^>]*>/, `<meta name="description" content="${escapeHtml(metadata.description)}" />`);
  html = replaceOrAdd(html, /<link\s+rel="canonical"\s+[^>]*>/, `<link rel="canonical" href="${canonical}" />`);
  html = replaceOrAdd(html, /<meta\s+property="og:title"\s+[^>]*>/, `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`);
  html = replaceOrAdd(html, /<meta\s+property="og:description"\s+[^>]*>/, `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`);
  html = replaceOrAdd(html, /<meta\s+property="og:url"\s+[^>]*>/, `<meta property="og:url" content="${canonical}" />`);
  html = replaceOrAdd(html, /<meta\s+name="twitter:title"\s+[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`);
  html = replaceOrAdd(html, /<meta\s+name="twitter:description"\s+[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`);

  const segment = route.slice(1);
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: labels[segment], item: canonical },
    ],
  };
  html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>\n</head>`);
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Soham Soni',
    url: `${siteUrl}/`,
    image: `${siteUrl}/profile1.jpeg`,
    jobTitle: 'Software Engineer',
    description: 'Applied AI and full-stack software engineer building practical AI-powered systems.',
  };
  html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(person)}</script>\n</head>`);

  const outputDir = path.join(distDir, route.slice(1));
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, 'index.html'), html);
}
