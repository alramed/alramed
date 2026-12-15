const fs=require('node:fs'), crypto=require('node:crypto');
const file=require('node:path').join(__dirname,'../index.html');
const html=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
const hash=tag=>{
  const parts=html.split('<'+tag+'>');
  if(parts.length!==2) throw Error(tag);
  return "'sha256-"+crypto.createHash('sha256').update(parts[1].split('</'+tag+'>')[0]).digest('base64')+"'";
};
const policy=`default-src 'none'; script-src ${hash('script')}; style-src ${hash('style')}; img-src 'self' data:; connect-src 'self'; frame-src 'self'; worker-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'`;
const meta='<meta http-equiv="Content-Security-Policy" content="'+policy+'">';
const next=html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,meta);
if(!next.includes(meta)) throw Error('Meta CSP ausente');
if(process.argv.includes('--check')){
  if(next!==html) throw Error('Atualize a CSP com node scripts/update-csp.cjs');
}else fs.writeFileSync(file,next);
