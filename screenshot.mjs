import { mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const outDir = join(__dirname, 'temporary screenshots');

// Puppeteer paths to try
const puppeteerPaths = [
  'C:/Users/nateh/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer',
  'C:/Users/User/AppData/Local/Temp/puppeteer-test/node_modules/puppeteer',
  join(__dirname, 'node_modules/puppeteer'),
  'puppeteer',
];

async function loadPuppeteer() {
  for (const p of puppeteerPaths) {
    try {
      const mod = await import(p);
      return mod.default || mod;
    } catch {}
  }
  throw new Error(
    'Puppeteer not found. Install it:\n  npm install puppeteer\nor place it at one of:\n' +
    puppeteerPaths.join('\n')
  );
}

async function nextIndex() {
  const { readdir } = await import('fs/promises');
  if (!existsSync(outDir)) return 1;
  const files = await readdir(outDir);
  const nums  = files
    .map(f => parseInt(f.match(/^screenshot-(\d+)/)?.[1] ?? '0'))
    .filter(Boolean);
  return nums.length ? Math.max(...nums) + 1 : 1;
}

async function run() {
  const url   = process.argv[2] || 'http://localhost:3000';
  const label = process.argv[3] ? `-${process.argv[3]}` : '';

  await mkdir(outDir, { recursive: true });
  const idx  = await nextIndex();
  const file = join(outDir, `screenshot-${idx}${label}.png`);

  console.log(`Taking screenshot of ${url} ...`);
  const puppeteer = await loadPuppeteer();

  // Find Chrome executable
  const chromePaths = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Users/nateh/.cache/puppeteer/chrome',
    'C:/Users/User/.cache/puppeteer/chrome',
  ];
  let executablePath;
  for (const p of chromePaths) {
    if (p.endsWith('.exe')) {
      if (existsSync(p)) { executablePath = p; break; }
    } else if (existsSync(p)) {
      const { readdirSync } = await import('fs');
      try {
        const vers = readdirSync(p);
        if (vers.length) {
          const chrome = join(p, vers[0], 'chrome-win64', 'chrome.exe');
          if (existsSync(chrome)) { executablePath = chrome; break; }
        }
      } catch {}
    }
  }

  const launchOpts = {
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  };
  if (executablePath) launchOpts.executablePath = executablePath;

  const browser = await puppeteer.launch(launchOpts);
  const page    = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.screenshot({ path: file, fullPage: true });
  await browser.close();

  console.log(`Saved → ${file}`);
}

run().catch(e => { console.error(e.message); process.exit(1); });
