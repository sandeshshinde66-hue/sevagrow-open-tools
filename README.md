# SevaGrow Open Tools

[Open the free RO service toolkit](https://sandeshshinde66-hue.github.io/sevagrow-open-tools/)

Six English tools for reverse osmosis service technicians. No sign-in, API key or build step.

| Tool | Example |
| --- | --- |
| Service | ₹350 labour + ₹1,200 parts + ₹50 travel = ₹1,600 |
| AMC | ₹1,200 annual fee with four visits and one completed leaves three visits at ₹300 average per included visit |
| Filter | 31 January 2024 plus one calendar month lands on 29 February |
| Estimate | Add parts by quantity and unit price. Add labour and travel once. Copy the estimate or print to PDF. Taxes and discounts are excluded. |
| Fault guide | Choose a symptom, read possible causes and carry the symptom into a report. Follow the model manual and consult qualified service personnel. |
| Report | Record the work, parts, visit outcome and follow-up date. Copy or print before leaving the page. |

The guide cannot verify drinking water safety or confirm a fault. See the [EPA water treatment guide](https://www.epa.gov/system/files/documents/2025-01/ws-products-home-water-treatment-guide_v2_508.pdf) and a [sample RO manual](https://www.watts.com/dfsmedia/0533dbba17714b1ab581ab07a4cbb521/81123-source/299325-iom-wq-wqc4ro).

## Offline use and privacy

Open the site online and wait for Offline ready. Use your browser's install or add-to-home-screen menu where available. Clearing browser storage removes the offline copy. The service worker caches app files only. Entries are held in memory and reset on reload. Copied and printed content is controlled by your device. No message is sent automatically.

## JavaScript library

Use Node.js 18+ and run `node test.cjs` from the repository root. No dependencies. The GitHub workflow runs on pushes and pull requests.

```js
const {serviceCost, amcBalance, nextFilterDate, estimate} = require('./ro.js');
serviceCost('350','1200','50'); // 160000 paise
amcBalance('1200','4','1'); // [3, 30000]
nextFilterDate('2024-01-31','1'); // '2024-02-29'
estimate([['Filter','2','150']], '250', '50'); // {lines:[30000], parts:30000, total:60000}
```

Pass strings with no commas. Prices accept up to seven whole digits and two decimal places. Visit counts and quantities go up to 999. The interval is 1–120 months. Invalid fields return null for the result or estimate total. For browser use, load ro.js as a classic script and access roTools.

To test locally run `python -m http.server 8000` and visit http://localhost:8000/. Bump the cache name in sw.js when changing cached assets. Report bugs with synthetic data only.

MIT license. See [LICENSE](LICENSE).
