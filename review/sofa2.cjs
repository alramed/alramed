function liver(x){return typeof x==='number'&&Number.isFinite(x)&&x>=0?(x<=1.2?0:x<=3?1:x<=6?2:x<=12?3:4):null}
function platelets(x){return typeof x==='number'&&Number.isFinite(x)&&x>=0?(x<=50?4:x<=80?3:x<=100?2:x<=150?1:0):null}
module.exports={liver,platelets};