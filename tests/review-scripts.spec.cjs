const {test,expect} = require('@playwright/test');
const {spawnSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const required = [
  'acid-base-test.cjs','ckd-test.cjs','electrolytes-test.cjs',
  'osmolality-test.cjs','renal-regression.cjs','sodium-test.cjs','water-deficit-test.cjs'
];
const discovered = fs.readdirSync(path.join(root,'review'))
  .filter(name=>/-(test|regression)\.cjs$/.test(name));
for (const name of new Set([...required,...discovered])) {
  test(name, async ({},info)=>{
    const run = spawnSync(process.execPath,[path.join(root,'review',name)],
      {cwd:root,encoding:'utf8',timeout:30000});
    const log = [run.stdout,run.stderr,run.error?.message,run.signal].filter(Boolean).join('\n');
    await info.attach(name+'.log',{body:log,contentType:'text/plain'});
    expect(run.status,log).toBe(0);
  });
}
