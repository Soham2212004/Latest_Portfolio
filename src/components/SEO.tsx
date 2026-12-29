import { useEffect } from 'react';

const SITE_URL = 'https://soham-soni.vercel.app';
const DEFAULT_IMAGE = `${SITE_URL}/profile1.jpeg`;

export type SEOProps = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'profile';
  noIndex?: boolean;
};

function setMeta(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function setLink(selector: string, rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export default function SEO({
  title,
  description,
  path,
  type = 'website',
  noIndex = false,
}: SEOProps) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
    document.title = title;

    setMeta('meta[name="description"]', 'name', 'description');
    document.head.querySelector('meta[name="description"]')?.setAttribute('content', description);
    setLink('link[rel="canonical"]', 'canonical', canonicalUrl);

    setMeta('meta[name="robots"]', 'name', 'robots');
    document.head.querySelector('meta[name="robots"]')?.setAttribute(
      'content',
      noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    );

    const openGraph: Record<string, string> = {
      'og:title': title,
      'og:description': description,
      'og:type': type,
      'og:url': canonicalUrl,
      'og:site_name': 'Soham Soni',
      'og:locale': 'en_US',
      'og:image': DEFAULT_IMAGE,
    };

    Object.entries(openGraph).forEach(([property, content]) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('property', property);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    });

    const twitter: Record<string, string> = {
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': DEFAULT_IMAGE,
    };

    Object.entries(twitter).forEach(([name, content]) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    });

    let breadcrumbScript = document.head.querySelector<HTMLScriptElement>('script[data-seo="breadcrumbs"]');
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script');
      breadcrumbScript.type = 'application/ld+json';
      breadcrumbScript.setAttribute('data-seo', 'breadcrumbs');
      document.head.appendChild(breadcrumbScript);
    }

    const segments = path === '/' ? [] : path.split('/').filter(Boolean);
    const labels: Record<string, string> = {
      about: 'About',
      'ai-lab': 'AI Studio',
      skills: 'Skills',
      certifications: 'Certifications',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
    };
    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      ...segments.map((segment, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: labels[segment] ?? segment,
        item: `${SITE_URL}/${segments.slice(0, index + 1).join('/')}`,
      })),
    ];

    breadcrumbScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });

    let personScript = document.head.querySelector<HTMLScriptElement>('script[data-seo="person"]');
    if (!personScript) {
      personScript = document.createElement('script');
      personScript.type = 'application/ld+json';
      personScript.setAttribute('data-seo', 'person');
      document.head.appendChild(personScript);
    }
    personScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Soham Soni',
      url: `${SITE_URL}/`,
      image: DEFAULT_IMAGE,
      jobTitle: 'Software Engineer',
      description: 'Applied AI and full-stack software engineer building practical AI-powered systems.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vadodara',
        addressRegion: 'Gujarat',
        addressCountry: 'IN',
      },
      sameAs: [
        'https://github.com/Soham2212004',
        'https://www.linkedin.com/in/sohamsoni220104',
        'https://www.credly.com/users/soni-soham',
      ],
    });
  }, [description, noIndex, path, title, type]);

  return null;
}
