const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const {serviceCost,amcBalance,nextFilterDate,estimate}=require('./ro.js');
const calculate=(tool,args)=>[serviceCost,amcBalance,nextFilterDate][tool](...args);
const cases=[
 [0,['350','1200','50'],160000],[0,['0.1','0.20','0'],30],[0,['-1','2','3'],null],[0,['','0','0'],null],[0,['1.123','0','0'],null],
 [1,['1200','4','1'],[3,30000]],[1,['100','3','3'],[0,3333]],[1,['0','1','0'],[1,0]],[1,['500','0','0'],null],[1,['300','3','4'],null],[1,['100','2.5','1'],null],
 [2,['2024-01-31','1'],'2024-02-29'],[2,['2024-02-29','12'],'2025-02-28'],[2,['2026-12-20','6'],'2027-06-20'],[2,['2026-02-30','3'],null],[2,['2026-01-01','0'],null],[2,['2026-01-01','121'],null]
];
for(const [tool,input,expected] of cases)assert.deepEqual(structuredClone(calculate(tool,input)),expected);
console.log(cases.length+' checks passed');

new Function(html.split('<script>')[1].split('</script>')[0]);
const rows=[['Sediment','2','150'],['Carbon','1','400']];
assert.deepEqual(structuredClone(estimate(rows,'250','50')),{lines:[30000,40000],parts:70000,total:100000});
assert.equal(estimate([['A','3','0.10']],'0.20','0').total,50);
assert.equal(estimate([['A','1','0']],'0','0').total,0);
for(const row of [[' ','1','3'],['A','0','1'],['A','2.5','1'],['A','1000','1'],['A','1','-5'],['A','1','1.333'],['A','1','']]){
 assert.equal(estimate([...rows,row],'0','0').total,null);
}
assert.equal(estimate(rows,'-5','0').total,null);
assert.equal(estimate(rows,'0','').total,null);
assert.equal(estimate([],'0','0').total,null);
console.log('13 estimate checks passed');
const fs=require('node:fs');
const read=name=>fs.readFileSync(__dirname+'/'+name,'utf8');
const manifest=JSON.parse(read('manifest.webmanifest'));
assert.equal(manifest.display,'standalone');
assert.ok(read(manifest.icons[0].src).includes('<svg'));
new Function(read('sw.js'));
for(const file of ['ro.js','manifest.webmanifest','icon.svg','sw.js'])assert.ok(html.includes(file));
assert.equal(/[\u0900-\u097f]/.test(html),false);
console.log('English UI and offline assets checked');
