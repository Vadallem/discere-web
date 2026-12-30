// Única fuente de las cabeceras de seguridad. vite.config.js las usa en
// `npm run preview` y genera con ellas dist/_headers y la CSP del HTML.
const csp = {
  'default-src': "'none'",
  'script-src': "'self'",
  'style-src': "'self'",
  'img-src': "'self'",
  'font-src': "'self'",
  'base-uri': "'none'",
  'form-action': "'none'",
  'frame-ancestors': "'none'",
  'require-trusted-types-for': "'script'",
}

const serialize = (directives) =>
  Object.entries(directives)
    .map(([name, value]) => `${name} ${value}`)
    .join('; ')

// frame-ancestors no es válida en <meta>; solo funciona como cabecera HTTP.
const { 'frame-ancestors': _, ...metaDirectives } = csp
export const metaCsp = serialize(metaDirectives)

export const securityHeaders = {
  'Content-Security-Policy': serialize(csp),
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
}
