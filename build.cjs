// Build standalone, offline pages. With no arguments both applications are built.
const fs = require('node:fs');
const path = require('node:path');
const source = path.join(__dirname, 'src');
const outputs = {creator:'index.html', designer:'welcome-designer.html'};

function render(app) {
  if (!Object.hasOwn(outputs,app)) throw Error('Choose creator or designer');
  const read = file => fs.readFileSync(path.join(source,file),'utf8');

  // HTML includes are relative to src/. Shared panels may have a spot for
  // one app's controls. Never read a file belonging to the other app.
  function expand(file, parents = []) {
    if (parents.includes(file)) throw Error('Circular HTML include: ' + file);
    return read(file)
      .replace(/<!-- app:(creator|designer) -->([\s\S]*?)<!-- \/app -->/g,
        (_, owner, content) => owner === app ? content : '')
      .replace(/<!-- include ((shared|creator|designer)\/[\w-]+\.html) -->/g,
        (_, partial, owner) => owner === app || owner === 'shared' ? expand(partial, [...parents,file]) : '');
  }

  // Styles and scripts are relative to the app's entry file. Keep the
  // original script order and run them after the form has been parsed.
  const scripts = [];
  const html = expand(app+'/index.html')
    .replace(/<link rel="stylesheet" href="((?:\.\.\/shared\/)?[\w-]+\.css)">/g,
      (_, file) => '<style>\n' + read(app+'/'+file) + '\n</style>')
    .replace(/<script src="((?:\.\.\/shared\/)?[\w-]+\.js)" defer><\/script>/g, (_, file) => {
      scripts.push('<script>\n' + read(app+'/'+file) + '\n</script>');
      return '';
    })
    .replace('</body>', () => scripts.join('\n') + '\n</body>');
  if (/<!-- (?:include |app:|\/app )|<script src=|<link rel="stylesheet"/.test(html))
    throw Error('Unresolved include, script or stylesheet in ' + app);
  return html;
}

if (require.main === module) {
  const apps = process.argv.slice(2);
  const dist = path.join(__dirname, 'dist');
  fs.mkdirSync(dist, {recursive:true});
  for (const app of apps.length ? apps : Object.keys(outputs)) {
    const html = render(app);
    fs.writeFileSync(path.join(dist,outputs[app]),html);
  }
}
module.exports = {outputs,render};
