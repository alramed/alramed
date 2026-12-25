// Append-only IDs. Changing an index would point a saved selection to another tool.
const catalog=[
  ["Wells — TEP","Emergência","Pneumologia","Cardiologia","Clínica Médica"],
  ["Wells — TVP","Emergência","Angiologia e Cirurgia Vascular","Clínica Médica"],
  ["PRAM — Asma pediátrica","Pediatria","Emergência","Pneumologia"],
  ["PERC — Exclusão de TEP","Emergência","Pneumologia","Cardiologia","Clínica Médica"],
  ["qSOFA","Emergência","Infectologia","Terapia Intensiva","Clínica Médica"],
  ["SIRS","Emergência","Infectologia","Terapia Intensiva","Clínica Médica"],
  ["CURB-65","Pneumologia","Emergência","Clínica Médica"],
  ["BISAP","Gastroenterologia","Emergência","Terapia Intensiva"],
  ["Alvarado","Cirurgia Geral","Emergência"],
  ["RCRI — Lee","Cirurgia Geral","Cardiologia"],
  ["ABCD²","Neurologia","Emergência"],
  ["sPESI","Pneumologia","Cardiologia","Emergência"],
  ["Killip","Cardiologia","Emergência"],
  ["ICH Score","Neurologia","Emergência","Terapia Intensiva"],
  ["Child-Pugh","Gastroenterologia","Clínica Médica"],
  ["Rankin modificada — mRS","Neurologia","Geriatria"],
  ["GAD-7","Psiquiatria","Clínica Médica"],
  ["SOFA original — soma por domínio","Terapia Intensiva","Emergência","Infectologia"],
  ["YEARS","Emergência","Pneumologia"],
  ["HAS-BLED","Cardiologia","Clínica Médica"],
  ["HEART","Emergência","Cardiologia"],
  ["Westley","Pediatria","Emergência"],
  ["PHQ-9","Psiquiatria","Clínica Médica"],
  ["4Ts","Hematologia","Terapia Intensiva"],
  ["TIMI — SCA sem supra","Cardiologia","Emergência"],
  ["Geneva revisado","Pneumologia","Emergência"],
  ["Bishop — original","Ginecologia e Obstetrícia"],
  ["Ottawa — joelho","Ortopedia","Emergência"],
  ["Fisher modificada","Neurologia","Terapia Intensiva"],
  ["AIR — apendicite","Cirurgia Geral","Emergência"],
  ["Katz — independência","Geriatria","Clínica Médica"],
  ["Hunt-Hess","Neurologia","Terapia Intensiva"],
  ["Ottawa — tornozelo","Ortopedia","Emergência"],
  ["Ottawa — mediopé","Ortopedia","Emergência"],
  ["Rockall — pré-endoscópico","Gastroenterologia","Emergência"],
  ["CKD-EPI 2021 — creatinina","Nefrologia","Clínica Médica"],
  ["CKD-EPI 2021 — creatinina e cistatina C","Nefrologia","Clínica Médica"],
  ["Cockcroft-Gault","Nefrologia","Clínica Médica"],
  ["Glasgow-Blatchford","Gastroenterologia","Emergência"],
  ["MEWS — original","Emergência","Terapia Intensiva"],
  ["Centor — original","Infectologia","Clínica Médica"],
  ["McIsaac","Infectologia","Pediatria","Clínica Médica"],
  ["AIMS65","Gastroenterologia","Emergência"],
  ["Rockall — completo","Gastroenterologia","Emergência"],
  ["H₂FPEF","Cardiologia"],
  ["TIMI — STEMI","Cardiologia","Emergência"],
  ["GRACE — escore original","Cardiologia","Emergência"],
  ["PESI","Pneumologia","Emergência"],
  ["PSI — etapa por pontos (II–V)","Pneumologia","Infectologia","Emergência"],
  ["Índice de choque","Emergência","Terapia Intensiva","Cirurgia Geral"],
  ["MELD 3.0 — adultos","Gastroenterologia","Clínica Médica"],
  ["Robson — classificação obstétrica","Ginecologia e Obstetrícia"]
];
const titles=catalog.map(([title])=>title);
const entries=catalog.flatMap(([title,...areas])=>areas.map(area=>({title,area})));
export function encode(kind,values){
  if(!Array.isArray(values))throw Error('invalid');
  const ids=values.map(item=>{
    if(kind==='fav')return titles.indexOf(item)+1;
    if(kind!=='study'||typeof item?.reviewed!=='boolean')throw Error('invalid');
    const id=entries.findIndex(e=>e.title===item.title && e.area===item.area)+1;
    return item.reviewed ? -id : id;
  });
  decode(kind,ids);
  return ids;
}
export function decode(kind,ids){
  if(!['fav','study'].includes(kind)||!Array.isArray(ids))throw Error('invalid');
  const seen=new Set();
  return ids.map(id=>{
    const index=Math.abs(id)-1;
    if(!Number.isInteger(id)||index<0||seen.has(index))throw Error('invalid');
    seen.add(index);
    if(kind==='fav' && id>0 && titles[index])return titles[index];
    if(kind==='study' && entries[index])return {...entries[index],reviewed:id<0};
    throw Error('invalid');
  });
}

// No cloud ID until the new instrument is supported by deployed rules.
export function partitionList(kind,items){
  if(!Array.isArray(items))throw Error("invalid");
  const local=[],online=[];
  for(const item of items){
    const title=kind==='fav'?item:item?.title;
    const keep=title==='IVCF-20 — Vulnerabilidade clínico-funcional' &&
      (kind==='fav'||(kind==='study'&&item.area==='Geriatria'&&typeof item.reviewed==='boolean'));
    (keep?local:online).push(item);
  }
  return {local,online};
}
