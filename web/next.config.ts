import type { NextConfig } from 'next';

const PAGES = 'sobre-nos|alemanha|recrutamento|orcamento|privacidade|termos';
const dev = process.env.NODE_ENV === 'development';
// Definido só no build do GitHub Pages (npm run build:pages).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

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

const common: NextConfig = {
  experimental: { globalNotFound: true },
  // Sem isto o Next.js pode escolher como raiz uma pasta acima que tenha um lockfile.
  turbopack: { root: import.meta.dirname }
};

const vercel: NextConfig = {
  ...common,
  images: { formats: ['image/avif', 'image/webp'], qualities: [85] },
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
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' }
      ]
    },
    {
      source: '/(videos|imagens)/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
      ]
    }
  ]
};

// O GitHub Pages só serve ficheiros: sem rewrites, redirects, headers nem otimização de imagens.
const pages: NextConfig = {
  ...common,
  output: 'export',
  basePath,
  // Sem a barra final, o Next.js pede /mr-construcoes.txt ao voltar à página inicial, fora da pasta do site.
  trailingSlash: true,
  images: { unoptimized: true }
};

export default basePath ? pages : vercel;
