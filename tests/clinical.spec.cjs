const {test,expect}=require('@playwright/test');
const fixtures=[
['Wells — TEP',[3,3,1.5,1.5,1.5,1,1],[[[],0,'TEP improvável'],[[0,5],4,'TEP improvável'],[[0,2],4.5,'TEP provável']]],
['Wells — TVP',[1,1,1,1,1,1,1,1,1,-2],[[[9],-2,'TVP improvável'],[[0],1,'TVP improvável'],[[0,1],2,'TVP provável']]],
['PERC — Exclusão de TEP',[1,1,1,1,1,1,1,1],[[[],0,'PERC negativo'],[[0],1,'PERC positivo']]],
['PRAM — Asma pediátrica',null,[[[0,0,0,0,0],0,'Leve'],[[2,2,2,3,3],12,'Grave']]],
['qSOFA',null,[[[0,0,0],0,'0–1 ponto'],[[1,1,0],2,'≥2 pontos: maior risco'],[[1,1,1],3,'≥2 pontos: maior risco']]],
['SIRS',null,[[[0,0,0,0],0,'Menos de 2 critérios'],[[1,1,0,0],2,'≥2 critérios'],[[1,1,1,1],4,'≥2 critérios']]],
['Glasgow — GCS',null,[[[1,1,1],3,'3–15: registrar componentes'],[[4,5,6],15,'3–15: registrar componentes']]],
['CURB-65',null,[[[0,0,0,0,0],0,'Baixo risco'],[[1,1,0,0,0],2,'Risco intermediário'],[[1,1,1,0,0],3,'Alto risco'],[[1,1,1,1,1],5,'Alto risco']]],
['CHA₂DS₂-VA',null,[[[0,0,0,0,0,0],0,'0 ponto'],[[1,0,0,0,0,0],1,'1 ponto'],[[0,0,2,0,0,0],2,'≥2 pontos'],[[1,1,2,1,2,1],8,'≥2 pontos']]],
['BISAP',null,[[[0,0,0,0,0],0,'0–2 pontos'],[[1,1,1,0,0],3,'≥3 pontos: maior risco'],[[1,1,1,1,1],5,'≥3 pontos: maior risco']]],
['Alvarado',null,[[[0,0,0,0,0,0,0,0],0,'0–4 pontos'],[[1,1,1,2,0,0,0,0],5,'5–6 pontos'],[[1,1,1,2,0,0,2,0],7,'7–10 pontos'],[[1,1,1,2,1,1,2,1],10,'7–10 pontos']]],
['RCRI — Lee',null,[[[0,0,0,0,0,0],0,'Classe I'],[[1,0,0,0,0,0],1,'Classe II'],[[1,1,0,0,0,0],2,'Classe III'],[[1,1,1,1,1,1],6,'Classe IV']]],
['ABCD²',null,[[[0,0,0,0,0],0,'Pontuação ABCD²'],[[1,1,2,2,1],7,'Pontuação ABCD²']]],
['sPESI',null,[[[0,0,0,0,0,0],0,'0 pontos: baixo risco pelo instrumento'],[[1,0,0,0,0,0],1,'≥1 ponto: risco aumentado'],[[1,1,1,1,1,1],6,'≥1 ponto: risco aumentado']]],
['NEWS2 — escala 1',null,[[[0,0,0,0,0,0,0],0,'Muito baixo'],[[1,0,0,0,0,0,0],1,'Baixo'],[[3,2,0,0,0,0,0],5,'Moderado'],[[3,2,2,0,0,0,0],7,'Alto'],[[3,3,2,3,3,3,2],19,'Alto']]],
['Killip',null,[1,2,3,4].map((v,i)=>[[v],v,'Classe '+['I','II','III','IV'][i]])],
['ICH Score',null,[[[0,0,0,0,0],0,'Pontuação prognóstica ICH'],[[2,1,1,1,1],6,'Pontuação prognóstica ICH']]],
['FLACC',null,[[[0,0,0,0,0],0,'0 — sem sinais comportamentais'],[[1,0,0,0,0],1,'1–3'],[[2,2,0,0,0],4,'4–6'],[[2,2,2,1,0],7,'7–10'],[[2,2,2,2,2],10,'7–10']]],
['Child-Pugh',null,[[[1,1,1,1,1],5,'Classe A'],[[3,1,1,1,1],7,'Classe B'],[[2,2,2,2,2],10,'Classe C'],[[3,3,3,3,3],15,'Classe C']]],
['Rankin modificada — mRS',null,Array.from({length:7},(_,i)=>[[i],i,'Grau '+i])],
['GAD-7',null,[[[0,0,0,0,0,0,0],0,'Mínimo'],[[3,2,0,0,0,0,0],5,'Leve'],[[3,3,3,1,0,0,0],10,'Moderado'],[[3,3,3,3,3,0,0],15,'Grave'],[[3,3,3,3,3,3,3],21,'Grave']]]
];
fixtures.push(
['SOFA-2 — soma por domínio',null,[[[0,0,0,0,0,0],0,'Total SOFA-2'],[[4,4,4,4,4,4],24,'Total SOFA-2']]],
['Phoenix — soma por domínio',null,[[[0,0,0,0],0,'Total Phoenix'],[[1,1,0,0],2,'Total Phoenix'],[[3,6,2,2],13,'Total Phoenix']]],
['SOFA original — soma por domínio',null,[[[0,0,0,0,0,0],0,'Total SOFA original'],[[4,4,4,4,4,4],24,'Total SOFA original']]],
['RASS',null,[[[-5],-5,'Sedação'],[[-1],-1,'Sedação'],[[0],0,'Alerta e calmo'],[[4],4,'Agitação']]]);
fixtures.push(...[["YEARS",null,[[[0,0,0],0,"Nenhum critério YEARS"],[[1,0,0],1,"Pelo menos um critério YEARS"],[[1,1,1],3,"Pelo menos um critério YEARS"]]],["HAS-BLED",null,[[[0,0,0,0,0,0,0,0,0],0,"0–2 pontos"],[[1,1,1,0,0,0,0,0,0],3,"≥3 pontos: risco elevado"],[[1,1,1,1,1,1,1,1,1],9,"≥3 pontos: risco elevado"]]],["HEART",null,[[[0,0,0,0,0],0,"Baixo risco pelo escore"],[[2,2,0,0,0],4,"Risco intermediário"],[[2,2,2,1,0],7,"Alto risco"],[[2,2,2,2,2],10,"Alto risco"]]],["Westley",null,[[[0,0,0,0,0],0,"Leve"],[[0,0,1,1,1],3,"Moderado"],[[0,0,2,2,2],6,"Grave"],[[5,5,2,2,3],17,"Insuficiência respiratória iminente"]]],["PHQ-9",null,[[[0,0,0,0,0,0,0,0,0],0,"Mínimo"],[[3,2,0,0,0,0,0,0,0],5,"Leve"],[[3,3,3,3,3,3,3,3,3],27,"Grave"]]],["4Ts",null,[[[0,0,0,0],0,"Baixa probabilidade"],[[2,2,0,0],4,"Intermediária"],[[2,2,2,0],6,"Alta"],[[2,2,2,2],8,"Alta"]]]]);
fixtures.push(...[["TIMI — SCA sem supra",null,[[[0,0,0,0,0,0,0],0,"Total TIMI"],[[1,1,1,1,1,1,1],7,"Total TIMI"]]],["Geneva revisado",null,[[[0,0,0,0,0,0,0,0],0,"Baixa"],[[1,3,0,0,0,0,0,0],4,"Intermediária"],[[1,3,2,2,3,2,5,4],22,"Alta"]]],["Bishop — original",null,[[[0,0,0,0,0],0,"Total Bishop"],[[3,3,3,2,2],13,"Total Bishop"]]],["Ottawa — joelho",null,[[[0,0,0,0,0],0,"Nenhum critério"],[[1,0,0,0,0],1,"Critério de radiografia presente"]]],["mMRC",null,[[[0],0,"Grau 0"],[[1],1,"Grau 1"],[[2],2,"Grau 2"],[[3],3,"Grau 3"],[[4],4,"Grau 4"]]],["Fisher modificada",null,[[[0],0,"Grau 0"],[[1],1,"Grau 1"],[[2],2,"Grau 2"],[[3],3,"Grau 3"],[[4],4,"Grau 4"]]]]);
fixtures.push(...[["AIR — apendicite",null,[[[0,0,0,0,0,0,0],0,"Total AIR"],[[1,1,3,1,2,2,2],12,"Total AIR"]]],["Katz — independência",null,[[[0,0,0,0,0,0],0,"Total de atividades independentes"],[[1,1,1,1,1,1],6,"Total de atividades independentes"]]],["Hunt-Hess",null,[[[1],1,"Grau I"],[[2],2,"Grau II"],[[3],3,"Grau III"],[[4],4,"Grau IV"],[[5],5,"Grau V"]]],["Ottawa — tornozelo",null,[[[0,0,0],0,"Nenhum critério"],[[1,0,0],1,"Critério de radiografia presente"]]],["Ottawa — mediopé",null,[[[0,0,0],0,"Nenhum critério"],[[0,1,0],1,"Critério de radiografia presente"]]],["Rockall — pré-endoscópico",null,[[[0,0,0],0,"Total Rockall pré-endoscópico"],[[2,2,3],7,"Total Rockall pré-endoscópico"]]]]);
test('every published calculator has fixtures',async({page})=>{await page.goto('http://127.0.0.1:4173/');expect((await page.locator('#cards h3').allTextContents()).sort()).toEqual(fixtures.map(f=>f[0]).sort())});
for(const [name,weights,cases] of fixtures)test('clinical regression: '+name,async({page})=>{await page.goto('http://127.0.0.1:4173/');await page.locator('#cards .card').filter({has:page.getByRole('heading',{name,exact:true})}).getByRole('button',{name:'Abrir calculadora'}).click();const fields=page.locator('#criteria '+(weights?'input':'select'));await expect(page.locator('#risk')).toHaveText('Avaliação incompleta');if(weights){expect((await fields.evaluateAll(es=>es.map(e=>Number(e.value))))).toEqual(weights)}else{await page.locator('#confirmed').check();await expect(page.locator('#risk')).toHaveText('Avaliação incompleta')}
for(const [values,total,risk] of cases){await page.locator('#form button[type=reset]').click();await expect(page.locator('#risk')).toHaveText('Avaliação incompleta');if(weights){for(const i of values)await fields.nth(i).check()}else{await expect(fields).toHaveCount(values.length);for(let i=0;i<values.length;i++)await fields.nth(i).selectOption(String(values[i]))}await page.locator('#confirmed').check();await expect(page.locator('#score')).toHaveText(total.toLocaleString('pt-BR'));await expect(page.locator('#risk')).toHaveText(risk)}
await page.locator('#form button[type=reset]').click();await expect(page.locator('#risk')).toHaveText('Avaliação incompleta')});
