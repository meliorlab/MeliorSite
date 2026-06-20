/**
 * Builds Melior-branded Dotlogics sample service page from downloaded HTML.
 * Run: node scripts/build-dotlogics-sample.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_HTML = path.join(
  process.env.USERPROFILE || '',
  'Downloads',
  'Service Page Layout',
  'Dotlogics _ Web Design & Digital Experience Services _ Revenue-Driven Websites.html'
);
const OUT_DIR = path.join(ROOT, 'services', 'dotlogics-sample');
const OUT_HTML = path.join(OUT_DIR, 'index.html');

const ASSETS_OLD = './Dotlogics _ Web Design & Digital Experience Services _ Revenue-Driven Websites_files/';
const ASSETS_NEW = './assets/';

function stripTracking(html) {
  return html
    .replace(/<script[^>]*chrome-extension:[^"]*"[^>]*><\/script>/gi, '')
    .replace(/<scribe-shadow[\s\S]*?<\/scribe-shadow>/gi, '')
    .replace(/<script async="" src="\.\/assets\/js"><\/script>[\s\S]*?gtag\('config'[^;]*;\s*\n<\/script>/g, '')
    .replace(/<!-- Lead Generation Script -->[\s\S]*?EN4M0HLY7XOM[\s\S]*?<\/script>/g, '')
    .replace(/<!-- Google Analytics -->[\s\S]*?<!-- Google tag \(gtag\.js\) -->[\s\S]*?<\/script>\s*\n/g, '')
    .replace(/<script src="\.\/assets\/journey-tracking\.js(\.download)?"><\/script>\r?\n?/g, '');
}

function injectServicesScript(html) {
  if (html.includes('./assets/services.js')) return html;
  return html.replace(
    /(<script src="\.\/assets\/main-unminified\.js"><\/script>)/,
    '$1\n<script src="./assets/services.js"></script>'
  );
}

function fixHtml(raw) {
  let html = raw;

  // Asset paths
  html = html.replace(/\.\/Dotlogics _ Web Design &amp; Digital Experience Services _ Revenue-Driven Websites_files\//g, ASSETS_NEW);
  html = html.replace(/\.\/Dotlogics _ Web Design & Digital Experience Services _ Revenue-Driven Websites_files\//g, ASSETS_NEW);

  // Internal / external links
  html = html.replace(/https:\/\/dotlogics\.com\/CTL\/website-design-and-digital-transformation\.php/g, './');
  html = html.replace(/https:\/\/dotlogics\.com\/CTL\/website-design-and-digital-transformation/g, '.');
  html = html.replace(/https:\/\/dotlogics\.com\/CTL\/contact-us\.php/g, '#final-cta');
  html = html.replace(/https:\/\/dotlogics\.com\/CTL\/[^"#]*/g, '#');
  html = html.replace(/href="\.\.php"/g, 'href="../../index.html"');
  html = html.replace(/href="\.\/"/g, 'href="./"');
  html = html.replace(
    /<title>[^<]*<\/title>/,
    '<title>Service Page Sample | Melior</title>'
  );
  html = html.replace(/<meta name="robots" content="noindex, nofollow">/g, '');
  html = html.replace(/<meta name="googlebot" content="noindex, nofollow">/g, '');

  // Melior favicon
  html = html.replace(
    /<link rel="icon" type="image\/png"[^>]*>/,
    '<link rel="icon" type="image/png" href="../../images/favicon.png">'
  );

  // Logo → Melior
  html = html.replace(
    /src="\.\/assets\/dotlogics-ctl-black\.svg"/g,
    'src="../../images/Melior_2.svg"'
  );
  html = html.replace(/alt="Dotlogics logo"/g, 'alt="Melior"');
  html = html.replace(
    /aria-label="Dotlogics Home"/g,
    'aria-label="Melior Home"'
  );

  // Inject Melior theme after main style.css (last occurrence in head)
  const themeLinks = `
<link href="../../css/melior-revamped.webflow.css" rel="stylesheet">
<link href="./melior-dotlogics-theme.css" rel="stylesheet">`;

  html = html.replace(
    /(<link rel="stylesheet" type="text\/css" href="\.\/assets\/style\.css">)/,
    `$1${themeLinks}`
  );

  // Logo home link
  html = html.replace(/href="\.\/"/g, 'href="../../index.html"');

  html = stripTracking(html);

  // Fix .download script refs before injecting services.js
  html = html.replace(/\.download"/g, '"');

  html = injectServicesScript(html);

  return html;
}

if (!fs.existsSync(SRC_HTML)) {
  console.error('Source HTML not found:', SRC_HTML);
  process.exit(1);
}

const raw = fs.readFileSync(SRC_HTML, 'utf8');
const html = fixHtml(raw);
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_HTML, html, 'utf8');
console.log('Created', path.relative(ROOT, OUT_HTML));
