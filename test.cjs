const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const calculate=require('node:vm').runInNewContext(html.split('<script id="math">')[1].split('</script>')[0]+';calculate');
const cases=[
 [0,['350','1200','50'],160000],[0,['0.1','0.20','0'],30],[0,['-1','2','3'],null],[0,['','0','0'],null],[0,['1.123','0','0'],null],
 [1,['1200','4','1'],[3,30000]],[1,['100','3','3'],[0,3333]],[1,['0','1','0'],[1,0]],[1,['500','0','0'],null],[1,['300','3','4'],null],[1,['100','2.5','1'],null],
 [2,['2024-01-31','1'],'2024-02-29'],[2,['2024-02-29','12'],'2025-02-28'],[2,['2026-12-20','6'],'2027-06-20'],[2,['2026-02-30','3'],null],[2,['2026-01-01','0'],null],[2,['2026-01-01','121'],null]
];
for(const [tool,input,expected] of cases)assert.deepEqual(structuredClone(calculate(tool,input)),expected);
console.log(cases.length+' checks passed');
