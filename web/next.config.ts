import type { NextConfig } from 'next';

const PAGES = 'alemanha|recrutamento|orcamento|privacidade|termos';
const dev = process.env.NODE_ENV === 'development';

const CSP = [
  "default-src 'self'",
  "img-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  // O Next.js injeta scripts inline nas páginas estáticas.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
  "connect-src 'self' https://formspree.io",
  "form-action 'self' https://formspree.io mailto:",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'"
].join('; ');

const config: NextConfig = {
  experimental: { globalNotFound: true },
  // Sem isto o build usa o lockfile e o Tailwind do site antigo, na pasta acima.
  turbopack: { root: import.meta.dirname },
  images: { qualities: [85] },
  // Português na raiz: /alemanha mostra /pt/alemanha.
  rewrites: async () => ({
    beforeFiles: [
      { source: '/', destination: '/pt' },
      { source: `/:page(${PAGES})`, destination: '/pt/:page' }
    ],
    afterFiles: [],
    fallback: []
  }),
  redirects: async () => [
    { source: '/', has: [{ type: 'query', key: 'lang', value: '(?<lang>en|de)' }], destination: '/:lang', permanent: true },
    { source: '/pt', destination: '/', permanent: true },
    { source: '/pt/:page*', destination: '/:page*', permanent: true },
    { source: '/index.html', destination: '/', permanent: true },
    { source: `/:page(${PAGES}).html`, destination: '/:page', permanent: true }
  ],
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: CSP },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' }
      ]
    }
  ]
};

export default config;
