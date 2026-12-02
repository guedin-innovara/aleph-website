// Fails the build when a stylesheet in src/styles/ has unbalanced braces. Browsers recover from a
// stray "}" by silently dropping the next rule, which is how the home hero once lost its scroll
// travel without any error. Comments and strings are skipped. Usage: node scripts/check-css.mjs
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'src/styles');
const problems = [];

for (const name of (await readdir(dir)).filter((f) => f.endsWith('.css'))) {
  const css = await readFile(join(dir, name), 'utf8');
  let depth = 0;
  let line = 1;
  const opened = [];
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '\n') line++;
    else if (c === '/' && css[i + 1] === '*') {
      const end = css.indexOf('*/', i + 2);
      const stop = end === -1 ? css.length : end + 2;
      line += (css.slice(i, stop).match(/\n/g) || []).length;
      i = stop - 1;
    } else if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== c && css[j] !== '\n') j += css[j] === '\\' ? 2 : 1;
      i = j;
    } else if (c === '{') { depth++; opened.push(line); }
    else if (c === '}') {
      if (depth === 0) problems.push(`${name}:${line}  extra "}"`);
      else { depth--; opened.pop(); }
    }
  }
  for (const l of opened) problems.push(`${name}:${l}  "{" is never closed`);
}

if (problems.length) {
  console.error(`[check-css] unbalanced braces:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('[check-css] braces balanced');
