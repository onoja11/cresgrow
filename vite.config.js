import process from 'node:process';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Adds optional verification meta tags and the GA4 snippet only when the
 * matching VITE_ environment variables are configured at build time.
 * No account IDs are hardcoded.
 */
function seoHeadPlugin(env) {
  return {
    name: 'cresgrow-seo-head',
    transformIndexHtml(html) {
      const tags = [];

      const googleVerification = env.VITE_GOOGLE_SITE_VERIFICATION?.trim();
      if (googleVerification) {
        tags.push(
          `<meta name="google-site-verification" content="${escapeAttr(googleVerification)}" />`
        );
      }

      const bingVerification = env.VITE_BING_SITE_VERIFICATION?.trim();
      if (bingVerification) {
        tags.push(
          `<meta name="msvalidate.01" content="${escapeAttr(bingVerification)}" />`
        );
      }

      const ga4Id = env.VITE_GA4_MEASUREMENT_ID?.trim();
      if (ga4Id && /^G-[A-Z0-9]{10}$/i.test(ga4Id)) {
        tags.push(
          `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}"></script>`,
          `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${escapeAttr(ga4Id)}',{anonymize_ip:true});</script>`
        );
      }

      if (!tags.length) return html;
      return html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), seoHeadPlugin(env)],
  };
});
