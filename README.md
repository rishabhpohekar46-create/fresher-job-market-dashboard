# Launchpad — Fresher Job Market Insights Dashboard

A responsive, dark-premium dashboard portfolio project for exploring fresher and internship job-market signals.

## Important data note
This first version uses **illustrative demo records**, not live job listings or verified salary research. The "sample roles" KPI is the number of demo records matching the filters. Do not present these values as real market statistics. Replace `jobs` in `js/app.js` with a sourced, documented dataset before making factual market claims.

## Features
- Responsive dark dashboard layout
- Filters by role category and experience level
- Dynamic KPI cards, skill demand bars, salary comparison, city distribution and role table
- CSV export of the currently filtered sample
- Mobile navigation

## Run locally
No build tools or package installation required.

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Start a local server (recommended): install the VS Code **Live Server** extension, right-click `index.html`, choose **Open with Live Server**.
4. Or open `index.html` directly in a browser.

## Project structure
```text
fresher-job-market-dashboard/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## GitHub upload
1. Create a new public GitHub repository named `fresher-job-market-dashboard`.
2. In the project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Build Launchpad job market insights dashboard"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/fresher-job-market-dashboard.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for the deployment URL shown in the Pages section. It will usually look like `https://YOUR-USERNAME.github.io/fresher-job-market-dashboard/`.

## Next improvements
- Replace demo records with a reliable dataset and cite its source/date.
- Add a Python data-cleaning pipeline or a Java/Spring Boot API.
- Add search, date filters, pagination and automated tests.
- Add source notes and a methodology page.
