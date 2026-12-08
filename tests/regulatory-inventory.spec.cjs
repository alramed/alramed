const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
test('regulatory triage covers the entire active catalogue exactly once',()=>{
  const html=fs.readFileSync('index.html','utf8');
  const data=JSON.parse(html.split('const data=')[1].split('\n];')[0]+']');
  const rows=fs.readFileSync('REGULATORY-MATRIX.md','utf8').split('\n')
    .filter(line=>/^\| .*? \| [ABC] \|/.test(line))
    .map(line=>line.split('|').slice(1,-1).map(v=>v.trim()));
  expect(rows.map(r=>r[0]).sort()).toEqual(data.map(d=>d.title).sort());
  for(const row of rows){
    expect(row).toHaveLength(4);
    expect(row.every(Boolean)).toBe(true);
  }
});
