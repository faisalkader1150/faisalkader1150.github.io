import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const name = process.argv[2] ?? 'faisalkader1150.github.io';
if (!/^[A-Za-z0-9_.-]+$/.test(name)) throw new Error('Use a simple GitHub repository name.');
const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
// This working copy is created by the local build sandbox and published by its
// owner. Trust only this exact task directory for these child commands.
const configIndex = Number(env.GIT_CONFIG_COUNT ?? '0');
env.GIT_CONFIG_COUNT = String(configIndex + 1);
env[`GIT_CONFIG_KEY_${configIndex}`] = 'safe.directory';
env[`GIT_CONFIG_VALUE_${configIndex}`] = root.replaceAll('\\', '/');
function run(command, args, quiet = false) {
  return execFileSync(command, args, { cwd: root, env, encoding: 'utf8', stdio: quiet ? ['ignore', 'pipe', 'pipe'] : 'inherit' });
}
const account = JSON.parse(run('gh', ['api', 'user'], true));
if (account.login !== 'faisalkader1150') throw new Error('Sign in to faisalkader1150 before publishing.');
const repository = `${account.login}/${name}`;
let exists = false;
try { run('gh', ['api', `repos/${repository}`], true); exists = true; }
catch (error) { if (!/404|Not Found/.test(String(error.stderr))) throw error; }
if (exists) throw new Error(`Repository ${repository} already exists. This helper will not overwrite it.`);
run(process.execPath, ['scripts/validate-content.mjs']);
run('git', ['init', '-b', 'main']);
run('git', ['config', 'user.name', account.login]);
run('git', ['config', 'user.email', `${account.id}+${account.login}@users.noreply.github.com`]);
run('git', ['add', '.']);
const staged = run('git', ['diff', '--cached', '--name-only'], true).trim().split('\n');
if (staged.some(file => /(^|\/)(\.env[^/]*|node_modules|\.next|out|private-assets|work)(\/|$)/.test(file))) throw new Error('Unexpected private or generated file staged; review before publishing.');
run('git', ['commit', '-m', 'Migrate portfolio to static GitHub Pages hosting']);
run('gh', ['repo', 'create', repository, '--public', '--description', 'Faisal Kader - mechanical engineering, laser research and automation portfolio', '--source', '.', '--remote', 'origin']);
// Git asks the authenticated CLI for credentials; no token enters source or command arguments.
run('git', ['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential', 'push', '-u', 'origin', 'main']);
try {
  run('gh', ['api', '--method', 'POST', `repos/${repository}/pages`, '-f', 'build_type=workflow'], true);
} catch (error) {
  // Profile-site repositories may have Pages enabled automatically on first push.
  if (!/409/.test(String(error.stderr))) throw error;
  run('gh', ['api', '--method', 'PUT', `repos/${repository}/pages`, '-f', 'build_type=workflow'], true);
}
run('gh', ['workflow', 'run', 'pages.yml', '--repo', repository, '--ref', 'main']);
console.log(`Repository: https://github.com/${repository}`);
console.log('Publishing requested. Verify the Pages workflow and the live website before replacing an old link.');
