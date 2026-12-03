import { cpSync, existsSync, mkdirSync, rmSync, createWriteStream } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const artifacts = '/opt/cursor/artifacts';
const zipName = 'taccess-public-html.zip';
const zipPath = join(artifacts, zipName);

if (!existsSync(dist)) {
  console.error('dist/ não encontrado. Rode vite build antes.');
  process.exit(1);
}

// Garantir que PHP de servidor não entre no pacote estático
for (const name of ['contato.php', 'contato.config.php', 'contato.config.example.php']) {
  const p = join(dist, name);
  if (existsSync(p)) rmSync(p);
}

mkdirSync(artifacts, { recursive: true });
if (existsSync(zipPath)) rmSync(zipPath);

execFileSync('zip', ['-r', zipPath, '.'], { cwd: dist, stdio: 'inherit' });

// Cópia auxiliar no repo para inspeção local
const localZip = join(root, zipName);
cpSync(zipPath, localZip);

console.log(`Pacote Locaweb: ${zipPath}`);
console.log(`Cópia local: ${localZip}`);
