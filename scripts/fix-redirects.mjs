import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const REDIRECTS = [
  ['services/software-development.html', 'web-development/index.html'],
  ['services/artificial-intelligence.html', 'web-development/index.html'],
  ['services/home-automation.html', 'smart-home-automations/index.html'],
  ['services/fleet-management.html', 'fleet-management-telematics/index.html'],
  ['services/consultancy.html', 'consultancy/index.html'],
  ['smart-home-automation/index.html', 'services/smart-home-automations/index.html'],
  ['fleet-management/index.html', 'services/fleet-management-telematics/index.html'],
];

REDIRECTS.forEach(([from, to]) => {
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${to}"><title>Redirecting…</title><script>location.replace("${to}");</script></head><body><p>Redirecting to <a href="${to}">${to}</a></p></body></html>`;
  const fp = path.join(ROOT, from);
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, html, 'utf8');
  console.log('Fixed redirect:', from, '->', to);
});
