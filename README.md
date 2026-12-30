\# FileSure – Company Search



A responsive company search application that helps users find and identify Indian companies using company names, previous names, and Corporate Identification Numbers (CIN).



## Live Demo

[Open FileSure Company Search](https://filesure-company-search-wheat-ten.vercel.app/)



\## Features



\- \*\*Company Search:\*\* Search by current company name, previous name, or CIN.

\- \*\*Typo Tolerance:\*\* Find companies despite minor spelling mistakes.

\- \*\*State Filter:\*\* Filter companies by registered state.

\- \*\*Status Filter:\*\* Filter by Active, Strike Off, Amalgamated, or Under Liquidation.

\- \*\*Company Information:\*\* View CIN, company name, previous name, state, incorporation date, status, and paid-up capital.

\- \*\*Responsive Design:\*\* Works on desktop and mobile.

\- \*\*Helpful Search States:\*\* Loading, error handling, and no-results messages.

\- \*\*Pagination:\*\* Browse results in manageable pages.



\## Technology Stack



| Technology | Purpose |

|---|---|

| React | User interface |

| Vite | Development and build tool |

| JavaScript | Application logic |

| Tailwind CSS | Styling |

| PapaParse | CSV parsing |

| Fuse.js | Fuzzy search library |

| Lucide React | Icons |



\## Dataset



The application uses a CSV dataset containing 600 fictional Indian company records.



\*\*Source:\*\* \[FileSure Companies Dataset](https://careers.filesure.in/public/data/companies.csv)



Dataset fields:

\- Company number (CIN)

\- Current company name

\- Previous company name

\- State

\- Incorporation date

\- Company status

\- Paid-up capital



\## How It Works



1\. The application loads the company CSV dataset.

2\. PapaParse converts CSV records into JavaScript objects.

3\. Users search by company name, previous name, or CIN.

4\. Search logic checks exact and partial matches, followed by typo-tolerant matching.

5\. State and status filters narrow down the results.

6\. Matching companies are displayed with their key details.



\## Project Structure



```text

filesure-company-search/

├── public/

├── src/

│   ├── data/

│   │   └── companies.csv

│   ├── hooks/

│   │   └── useCompanies.js

│   ├── utils/

│   │   ├── csvParser.js

│   │   └── search.js

│   ├── App.jsx

│   ├── App.css

│   ├── index.css

│   └── main.jsx

├── index.html

├── package.json

└── vite.config.js

```



\## Run Locally



\### Prerequisites



\- Node.js

\- npm



\### Installation



```bash

git clone https://github.com/yashkalbhor1300/filesure-company-search.git

cd filesure-company-search

npm install

npm run dev

```



Open the local URL displayed in your terminal.



\### Production Build



```bash

npm run build

```



The production files are generated in the `dist` directory.



\## Testing



The application was manually checked for:



\- Empty search input

\- Exact company name search

\- Previous company name search

\- Exact and partial CIN search

\- Minor spelling mistakes

\- State and status filters

\- Combined filters

\- No-results scenarios

\- Long search inputs

\- Mobile responsiveness



\## Design Goals



The application aims to make company discovery simple and useful for chartered accountants, lawyers, and business owners.



\## Disclaimer



This project uses fictional company data for demonstration and evaluation purposes. It is not an official government company registry and should not be used for legal or regulatory verification.



\## Author



\*\*Yash Kalbhor\*\*



\- GitHub: \[@yashkalbhor1300](https://github.com/yashkalbhor1300)

\- LinkedIn: \[Yash Kalbhor](https://www.linkedin.com/in/yash-kalbhor-419454297/)



\---



Built as part of the FileSure AI Builder Internship assessment.

