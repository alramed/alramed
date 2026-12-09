// Execute only the published catalogue and numeric handler, with simulated DOM fields.
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/../index.html','utf8');
const data = JSON.parse(html.split('const data=')[1].split('\n];')[0]+']');
for (const suffix of ['albuminúria','TFG']) {
  const match = d=>d.title==='KDIGO — categoria de '+suffix;
  assert.ok(!html.includes('KDIGO — categoria de '+suffix));
  assert.equal(data.some(match),false);
}
const handler = html.split('function calculateResult()')[1];
const run = new Function('current','$',handler.slice(handler.indexOf("if(current.kind==='numeric')"),
  handler.indexOf("const selects=",handler.indexOf("if(current.kind==='numeric')"))));
for (const [formula,values,score] of [['cr',[0,60,1],'86,2'],['cys',[0,60,1,1],'84,8'],['cg',[0,60,1,72],'80,0']]) {
  const current = data.find(d=>d.formula===formula);
  assert.equal(current.fields.length,values.length);
  const fields = values.map((value,index)=>({
    value:String(value),
    get validity(){return {valid:this.checkValidity(),badInput:false}},
    checkValidity(){return this.value!=='' && Number.isFinite(Number(this.value))},
    getAttribute(name){return name==='aria-label'?current.fields[index][0]:this[name]},
    setAttribute(name,value){this[name]=value},
    min:current.fields[index][1], max:current.fields[index][2]
  }));
  const ui = {criteria:{querySelectorAll:()=>fields},confirmed:{checked:true},score:{},risk:{},interpretation:{}};
  const calculate = ()=>run(current,key=>ui[key]);
  calculate();
  assert.equal(ui.score.textContent,score);
  assert.equal(ui.risk.textContent,formula==='cg'?'mL/min — clearance estimado':'mL/min/1,73 m² — TFG estimada');
  for (const change of [()=>ui.confirmed.checked=false,()=>fields[2].value='',()=>fields[2].value='NaN',()=>fields[2].checkValidity=()=>false]) {
    ui.confirmed.checked=true;
    fields[2].value='1';
    calculate();
    assert.equal(ui.score.textContent,score);
    change();
    calculate();
    assert.equal(ui.score.textContent,'—');
    assert.equal(ui.risk.textContent,'Avaliação incompleta');
  }
}
console.log('2 suspensions, 3 outputs, 12 invalidation scenarios passed');
