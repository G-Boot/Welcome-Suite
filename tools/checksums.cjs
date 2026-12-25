// Keep the manifest limited to Git-tracked files, even in a private workspace.
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

process.chdir(path.resolve(__dirname, '..'));
const manifest = 'SHA256SUMS';
const files = execFileSync('git', ['ls-files', '-z'], {encoding:'utf8'})
  .split('\0').filter(name => name && name !== manifest).sort();
const lines = files.map(file => {
  if (/[\r\n\\]/.test(file) || !fs.lstatSync(file).isFile()) throw Error('Unsupported file: ' + file);
  return createHash('sha256').update(fs.readFileSync(file)).digest('hex') + '  ./' + file + '\n';
});
if (process.argv[2] === '--write') {
  fs.writeFileSync(manifest, lines.join(''));
} else if (fs.readFileSync(manifest, 'utf8') !== lines.join('')) {
  console.error('SHA256SUMS is stale. Review the files, then run node tools/checksums.cjs --write.');
  process.exitCode = 1;
} else {
  console.log('Verified ' + files.length + ' tracked files.');
}
