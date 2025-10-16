# 🧠 UI Automation for Demo Task Management App (Playwright)

## 🌐 Project Overview
This project automates UI validation for a demo task management application using **Playwright (JavaScript)**.  
The test suite verifies login functionality and multiple task board workflows in a **data-driven** and **scalable** manner.

🔗 **Demo Application:** [https://animated-gingersnap-8cf7f2.netlify.app/](https://animated-gingersnap-8cf7f2.netlify.app/)

---

## 🚀 Features
- 🔐 Automated login using Playwright  
- 🔁 Data-driven test execution for multiple scenarios  
- 🧩 Reusable and modular helper functions (`login.js`)  
- 📊 HTML reporting for test results   

---

## 📁 Project Structure
```bash
playwright-automation/
├── data/
│   └── testCases.json         # Test data (6 data-driven scenarios)
├── tests/
│   ├── login.test.js          # Login validation
│   └── dataDriven.test.js     # Task board test suite
├── utils/
│   └── login.js               # Reusable login helper
├── playwright.config.js       # Configuration + HTML reporting
├── package.json
└── package-lock.json
```

## ⚙️ Setup & Run Instructions

### 1️⃣ Install Dependencies
npm install

### 2️⃣ Run All Tests
npx playwright test

### 3️⃣ Run in Headed Mode (to watch browser actions)
npx playwright test --headed

### 4️⃣ View HTML Report
npx playwright show-report

Create a `.env` file in the project root with your app URL and credentials