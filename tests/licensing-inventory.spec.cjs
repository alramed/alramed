const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
test('commercial review covers each active title and its current source once',()=>{
  const html=fs.readFileSync('index.html','utf8');
  const data=JSON.parse(html.split('const data=')[1].split('\n];')[0]+']');
  const rows=fs.readFileSync('ROUND-79-REVIEW.md','utf8').split('\n')
    .filter(line=>line.includes('| [Cadastro]('))
    .map(line=>line.split('|').slice(1,-1).map(x=>x.trim()));
  expect(rows.map(r=>r[0]).sort()).toEqual(data.map(d=>d.title).sort());
  for(const [title,group,rights,source,action] of rows){
    expect(group).toMatch(/^[REQM]$/);
    expect(rights).toBeTruthy();
    expect(action).toBeTruthy();
    expect(source).toBe('[Cadastro]('+data.find(d=>d.title===title).ref+')');
  }
});
