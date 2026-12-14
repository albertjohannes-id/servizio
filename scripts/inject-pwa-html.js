#!/usr/bin/env node
/**
 * Expo's web export writes theme-color but not a manifest link or Apple home-screen tags.
 * Those have to be in the first HTML response, before JavaScript runs.
 */
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'dist', 'index.html');
let html = fs.readFileSync(file, 'utf8');

if (!html.includes('rel="manifest"')) {
  const tags = [
    '<link rel="manifest" href="/manifest.webmanifest" />',
    '<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />',
    '<meta name="mobile-web-app-capable" content="yes" />',
    '<meta name="apple-mobile-web-app-capable" content="yes" />',
    '<meta name="apple-mobile-web-app-status-bar-style" content="default" />',
    '<meta name="apple-mobile-web-app-title" content="Servizio" />',
  ].join('');
  html = html.replace('</head>', `${tags}</head>`);
}

html = html.replace(
  'content="width=device-width, initial-scale=1, shrink-to-fit=no"',
  'content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"'
);

fs.writeFileSync(file, html);
if (!html.includes('rel="manifest"')) {
  console.error('inject-pwa-html: manifest link missing');
  process.exit(1);
}
console.log('inject-pwa-html: manifest and Apple tags are in dist/index.html');
