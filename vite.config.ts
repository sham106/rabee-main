import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const SITE_URL = 'https://www.rabeeltd.com';

/**
 * Facebook and WhatsApp read link previews from the raw HTML without running JavaScript, so a
 * page that needs its own preview gets its own copy of index.html, served by the rewrites in vercel.json.
 */
const CAREERS_PATHS = ['careers', 'careers/apply'];
const CAREERS_PREVIEW = {
  title: 'Now hiring: Freelance Delivery Drivers | RABEE LTD',
  description:
    'Deliver parcels across Mauritius with your own car. Flexible days, paid per parcel. Apply online in a minute.',
  image: `${SITE_URL}/assets/aistudio/careers_driver_share.jpg`,
  imageAlt: 'RABEE LTD is hiring freelance delivery drivers across Mauritius',
};

function buildCareersHtml(html: string, pagePath: string): string {
  const url = `${SITE_URL}/${pagePath}`;
  const { title, description, image, imageAlt } = CAREERS_PREVIEW;
  const replaceTag = (source: string, pattern: RegExp, tag: string) => {
    if (!pattern.test(source)) throw new Error(`Careers preview: no match for ${pattern}`);
    return source.replace(pattern, tag);
  };
  let page = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  for (const [attribute, name, content] of [
    ['name', 'description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
  ]) {
    page = replaceTag(
      page,
      new RegExp(`<meta\\s+${attribute}="${name}"[^>]*>`),
      `<meta ${attribute}="${name}" content="${content}" />`
    );
  }
  const extraTags = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:type" content="image/jpeg" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];
  return replaceTag(page, /\s*<\/head>/, `\n    ${extraTags.join('\n    ')}\n  </head>`);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'careers-link-preview',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
          for (const pagePath of CAREERS_PATHS) {
            fs.mkdirSync(path.join(distDir, pagePath), {recursive: true});
            fs.writeFileSync(
              path.join(distDir, pagePath, 'index.html'),
              buildCareersHtml(html, pagePath)
            );
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
