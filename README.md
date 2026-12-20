# SevaGrow Open Tools

Three offline calculators for RO water purifier service technicians. Open `index.html` in a modern browser. No installation, account or internet connection needed. Choose Marathi, Hindi or English at the top. Inputs stay in memory when you change languages and are discarded on reload.

**मराठी** — फोल्डरमधली `index.html` उघडा. सर्व्हिसचा खर्च, AMC मधल्या उरलेल्या भेटी किंवा फिल्टर बदलण्याची पुढची तारीख लगेच पाहता येते.

**हिन्दी** — ब्राउज़र में `index.html` खोलें। सर्विस का खर्च, AMC की बाकी विज़िट या फ़िल्टर बदलने की अगली तारीख देखें।

| Tool | Example | Result |
| --- | --- | --- |
| Service | ₹350 labour + ₹1,200 parts + ₹50 travel | ₹1,600 before taxes and discounts |
| Annual maintenance contract (AMC) | ₹1,200 annually, 4 visits included, 1 completed | 3 visits left, ₹300 average per included visit |
| Filter | 31 January 2024 + 1 month | 29 February 2024 |

Enter amounts in rupees with up to seven whole digits and two decimal places, without commas. Use 0 for unused costs. Visit counts are whole numbers up to 999. Include only completed visits covered by the contract. The average is rounded to the nearest paise and does not determine refunds.

Filter dates use calendar months (1–120) from the supplied date (years 1900–9900), clamping to the last day of shorter months. The interval is your choice. Follow manufacturer instructions and check actual filter condition. This tool does not schedule notifications or sync with a customer database.

## Development

Use Node.js 18 or newer and run `node test.cjs` from this directory. No packages are needed. The tests exercise the calculation function directly from the HTML. For UI changes, check all three languages at narrow and desktop widths. Include a reproducible example with any bug report and keep customer data private.

## License

MIT. See [LICENSE](LICENSE). This license applies only to the files in this project.
