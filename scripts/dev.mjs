import { spawn, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const APPS = ['client', 'admin'];
const DEFAULT_PORTS = { client: 3000, admin: 3001 };
const FORCE_KILL_AFTER_MS = 5000;
const IS_WINDOWS = process.platform === 'win32';
const COLORS = ['\x1b[36m', '\x1b[35m', '\x1b[33m', '\x1b[32m'];
const RESET = '\x1b[0m';

const requested = process.argv.slice(2).filter((arg) => APPS.includes(arg));
const apps = requested.length > 0 ? requested : APPS;
const children = new Map();
let shuttingDown = false;
let forceTimer = null;

function resolveFrom(dir, specifier) {
  return createRequire(path.join(dir, 'package.json')).resolve(specifier);
}

function portFor(app, dir) {
  const manifest = JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const match = /--port\s+(\d+)/.exec(manifest.scripts?.dev ?? '');
  return match ? match[1] : String(DEFAULT_PORTS[app]);
}

function pipeWithPrefix(stream, prefix, target) {
  createInterface({ input: stream }).on('line', (line) => target.write(`${prefix} ${line}\n`));
}

function buildPackages() {
  const turbo = resolveFrom(ROOT, 'turbo/bin/turbo');
  const result = spawnSync(process.execPath, [turbo, 'run', 'build', '--filter=./packages/*', '--output-logs=errors-only'], {
    cwd: ROOT,
    stdio: 'inherit',
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function startApp(app, index) {
  const dir = path.join(ROOT, 'apps', app);
  const next = resolveFrom(dir, 'next/dist/bin/next');
  const prefix = `${COLORS[index % COLORS.length]}@rastro/${app}:dev:${RESET}`;
  const child = spawn(process.execPath, [next, 'dev', '--port', portFor(app, dir)], {
    cwd: dir,
    env: { ...process.env, FORCE_COLOR: '1' },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  pipeWithPrefix(child.stdout, prefix, process.stdout);
  pipeWithPrefix(child.stderr, prefix, process.stderr);
  child.on('exit', (code) => {
    children.delete(app);
    if (!shuttingDown && code !== 0) {
      process.stderr.write(`${prefix} encerrou com código ${code}\n`);
    }
    if (children.size === 0) {
      clearTimeout(forceTimer);
      process.exit(shuttingDown ? 0 : (code ?? 0));
    }
  });
  children.set(app, child);
}

function forceKill() {
  for (const child of children.values()) {
    if (IS_WINDOWS) {
      spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      child.kill('SIGKILL');
    }
  }
}

function shutdown() {
  if (shuttingDown) {
    process.stdout.write('Forçando o encerramento...\n');
    forceKill();
    return;
  }
  shuttingDown = true;
  process.stdout.write('\nEncerrando os servidores de desenvolvimento... (Ctrl+C de novo força o encerramento)\n');
  if (!IS_WINDOWS) {
    for (const child of children.values()) {
      child.kill('SIGINT');
    }
  }
  forceTimer = setTimeout(forceKill, FORCE_KILL_AFTER_MS);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

buildPackages();
apps.forEach(startApp);
