/**
 * push.mjs — pushes the portfolio to GitHub using isomorphic-git
 * Run with: node push.mjs <github-token>
 */
import git from './node_modules/isomorphic-git/index.js';
import http from './node_modules/isomorphic-git/http/node/index.cjs';
import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir       = __dirname;
const REMOTE    = 'https://github.com/meghampatil41/megh.git';
const TOKEN     = process.argv[2];

if (!TOKEN) {
  console.error('Usage: node push.mjs <github-personal-access-token>');
  process.exit(1);
}

const onAuth = () => ({ username: TOKEN, password: '' });

// Files to track (exclude node_modules, push.mjs, package files)
const INCLUDE = [
  'index.html',
  'css/style.css',
  'js/main.js',
  'profile photo.jpeg',
  'assets/resume',
];

async function run() {
  console.log('→ Initialising repo...');
  await git.init({ fs, dir, defaultBranch: 'main' });

  console.log('→ Setting remote...');
  const remotes = await git.listRemotes({ fs, dir });
  const hasOrigin = remotes.some(r => r.remote === 'origin');
  if (!hasOrigin) {
    await git.addRemote({ fs, dir, remote: 'origin', url: REMOTE });
  }

  console.log('→ Staging files...');
  // Stage specific files only — skip node_modules etc.
  await git.add({ fs, dir, filepath: 'index.html' });
  await git.add({ fs, dir, filepath: 'css/style.css' });
  await git.add({ fs, dir, filepath: 'js/main.js' });
  await git.add({ fs, dir, filepath: 'profile photo.jpeg' });

  // Stage resume folder if PDF exists
  const resumeDir = path.join(dir, 'assets', 'resume');
  if (fs.existsSync(resumeDir)) {
    const files = fs.readdirSync(resumeDir);
    for (const f of files) {
      await git.add({ fs, dir, filepath: `assets/resume/${f}` });
    }
  }

  console.log('→ Committing...');
  const sha = await git.commit({
    fs,
    dir,
    author : { name: 'Megha Patil', email: 'meghampatil41@gmail.com' },
    message: 'Portfolio: complete website with particles, glow buttons, profile photo',
  });
  console.log('   Commit SHA:', sha);

  console.log('→ Pushing to GitHub...');
  await git.push({
    fs,
    http,
    dir,
    remote : 'origin',
    ref    : 'main',
    onAuth,
    force  : true,
  });

  console.log('\n✅ Done! Your portfolio is live at:');
  console.log('   https://github.com/meghampatil41/megh');
}

run().catch(err => {
  console.error('\n❌ Error:', err.message);
  process.exit(1);
});
