// Astro Design Audit CLI - starter scaffold (MVP v1)

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const steps = [
  'node scripts/start-server.js',
  'node scripts/crawl-pages.js',
  'node scripts/capture-screenshots.js',
  'node scripts/analyze-spacing.js',
  'node scripts/analyze-typography.js',
  'node scripts/analyze-colors.js',
  'node scripts/analyze-layout.js',
  'node scripts/analyze-responsive.js',
  'node scripts/analyze-components.js',
  'node scripts/analyze-tailwind.js',
  'node scripts/analyze-accessibility.js',
  'node scripts/analyze-performance.js',
  'node scripts/analyze-landing.js',
  'node scripts/generate-report.js'
];

function run() {
  console.log('Starting Astro Design Audit...');

  for (const step of steps) {
    console.log(`Running: ${step}`);
    try {
      execSync(step, { stdio: 'inherit' });
    } catch (error) {
      console.error(`Failed: ${step}`);
      process.exit(1);
    }
  }

  console.log('Audit completed. Report generated in .audit/reports/design-audit.md');
}

run();

/* =========================
   SCRIPTS IMPLEMENTATION
   ========================= */

// scripts/start-server.js
// Starts Astro dev server for crawling

const startServer = () => {
  console.log('Starting Astro dev server...');

  const child = spawn('npm', ['run', 'dev'], {
    stdio: 'inherit',
    shell: true
  });

  process.on('exit', () => child.kill());
  process.on('SIGINT', () => child.kill());
};

if (require.main === module) {
  startServer();
}

/*
Next scripts to implement:
- crawl-pages.js
- capture-screenshots.js
- analyze-spacing.js
- analyze-typography.js
- analyze-colors.js
- analyze-layout.js
- analyze-responsive.js
- analyze-components.js
- analyze-tailwind.js
- analyze-accessibility.js
- analyze-performance.js
- analyze-landing.js
- generate-report.js
*/
