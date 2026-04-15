const { spawn } = require('node:child_process');
const path = require('node:path');

const puppeteer = require('puppeteer');

const angularCliBin = require.resolve('@angular/cli/bin/ng');
const chromePath = puppeteer.executablePath();
const cliArgs = process.argv.slice(2);

const child = spawn(process.execPath, [angularCliBin, 'test', ...cliArgs], {
  stdio: 'inherit',
  env: {
    ...process.env,
    CHROME_BIN: chromePath,
  },
  cwd: path.resolve(__dirname, '..'),
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 1);
});
