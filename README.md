🧪 Saucedemo GenAI Test Automation Framework (JavaScript + Playwright)
📌 Overview
This project is part of the GenAI Technical Evaluation for AI-enabled Test Automation Engineers.
It automates 2 meaningful end-to-end scenarios for the SauceDemo application, using JavaScript + Playwright and integrating Generative AI tools (ChatGPT, GitHub Copilot) to assist in test design, code generation, and optimization.

✅ Scenarios Covered
1. Purchase Flow
Login with valid credentials

Add two products to the cart

Checkout and verify order confirmation

Negative cases: invalid login, checkout with missing postal code

2. Product Sorting & Removal
Sort products by "Price (low to high)"

Verify sorting order

Add cheapest product to cart and remove it

Negative cases: sort by "Name (Z to A)", remove from empty cart

📂 Project Structure
graphql
Copy
Edit
saucedemo-genai/
│
├── pages/                  # Page Object Model classes
│   ├── login.page.js
│   ├── inventory.page.js
│   ├── cart.page.js
│   ├── checkout.page.js
│
├── tests/                  # Test scripts
│   ├── purchase.spec.js
│   ├── sorting.spec.js
│
├── docs/                   # Documentation
│   ├── manual-testcases.md # BDD manual test cases
│   ├── ai-prompts.md       # AI prompt logs for traceability
│
├── ai/                     # Raw AI outputs (one file per prompt)
├── reports/                # Test execution reports (HTML, Allure, screenshots)
├── playwright.config.js    # Playwright config
├── package.json
└── README.md               # This file
⚙️ Tech Stack
Language: JavaScript (Node.js)

Automation Tool: Playwright Test

Design Pattern: Page Object Model (POM)

Reporting: Playwright HTML reporter (Allure optional)

Version Control: Git + GitHub

Generative AI Tools Used: ChatGPT (GPT-5), GitHub Copilot

📋 How to Install & Run
1. Clone the repository
bash
Copy
Edit
git clone <your-repo-url>
cd saucedemo-genai
2. Install dependencies
bash
Copy
Edit
npm install
npx playwright install
3. Run all tests
bash
Copy
Edit
npx playwright test
4. Run in headed mode
bash
Copy
Edit
npx playwright test --headed
5. View HTML report
bash
Copy
Edit
npx playwright show-report
📄 AI Usage & Traceability
AI tools were used to:

Generate initial Page Object Model structure

Suggest locators and methods for elements

Create E2E test scripts in Playwright

Draft BDD manual test cases

Refactor code for better readability & modularity

Traceability is maintained in:

/docs/ai-prompts.md — Full prompt history and output summary

/ai/ — Raw AI outputs for each prompt

Git commit messages linking prompt IDs to code changes

📑 Manual Test Cases
The manual BDD test cases are available in:

/docs/manual-testcases.md

These map directly to the automated tests in:

/tests/purchase.spec.js

/tests/sorting.spec.js

📊 Reports
After test execution:

HTML report is generated in /playwright-report

View report:

bash
Copy
Edit
npx playwright show-report
Optional: Allure integration can be added

🎯 Submission Checklist
 AI-generated artifacts included

 Traceability maintained (Prompt → Output → Code)

 2 meaningful E2E scenarios automated

 Manual BDD test cases documented

 Reports generated and stored

 README with setup & run instructions

📹 Bonus (Optional)
You may record a 5–10 min video explaining:

How you used Gen AI

Test design and execution

Code structure & challenges