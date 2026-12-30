/**
 * Response headers for the preview server, so the tests run under a strict
 * policy: scripts, styles and workers from this site only, and nothing sent
 * anywhere. Faces and scenes are SVG in `data:` addresses. GitHub Pages cannot
 * set headers, so a host that can should send these too.
 */
export const headers = {
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}
