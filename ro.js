function estimate(rows,labour,travel){
  const price=s=>/^\d{1,7}(\.\d{1,2})?$/.test(s)?Math.round(Number(s)*100):NaN;
  const lines=rows.map(([name,count,rate])=>
    name.trim() && /^\d{1,3}$/.test(count) && Number(count)>0 ? Number(count)*price(rate) : NaN);
  const parts=lines.reduce((a,b)=>a+b,0);
  const total=parts+price(labour)+price(travel);
  return {lines,parts,total:rows.length>0&&Number.isSafeInteger(total)?total:null};
}
function calculate(tool,values){
  const [a,b,c]=values;
  if(!Number.isInteger(tool)||tool<0||tool>2||values.length!==[3,3,2][tool])return null;
  if(tool===2){
    if(!/^\d{4}-\d\d-\d\d$/.test(a)||+a.slice(0,4)<1900||+a.slice(0,4)>9900)return null;
    const d=new Date(a+'T00:00:00Z');
    if(!Number.isFinite(+d)||d.toISOString().slice(0,10)!==a||!/^\d+$/.test(b)||+b<1||+b>120)return null;
    const day=d.getUTCDate();
    d.setUTCMonth(d.getUTCMonth()+Number(b)+1,0);
    d.setUTCDate(Math.min(day,d.getUTCDate()));
    return d.toISOString().slice(0,10);
  }
  const money=s=>/^\d{1,7}(\.\d{1,2})?$/.test(s)?Math.round(Number(s)*100):NaN;
  if(tool===0){
    const total=money(a)+money(b)+money(c);
    return Number.isFinite(total)?total:null;
  }
  if(!/^\d{1,3}$/.test(b)||+b<1||!/^\d{1,3}$/.test(c)||+c>+b||!Number.isFinite(money(a)))return null;
  return [Number(b)-Number(c),Math.round(money(a)/Number(b))];
}

// Prices are rupees on input and integer paise on output.
function serviceCost(labour,parts,travel){return calculate(0,[labour,parts,travel])}
function amcBalance(fee,included,completed){return calculate(1,[fee,included,completed])}
function nextFilterDate(date,months){return calculate(2,[date,months])}
const roTools={serviceCost,amcBalance,nextFilterDate,estimate};
if(typeof module!=='undefined')module.exports=roTools;
