# Smart Expense Splitter

A modern, fast, and intelligent expense-splitting application built within 24 hours. Features a stunning premium UI, real-time balance calculations, and mocked AI for smart categorization and spending insights.

## Architecture Details
- **Frontend Framework**: React 18 with Vite for hot-module replacement and rapid bundling.
- **Styling**: Vanilla CSS. Implements a highly customized design system leveraging CSS context variables for dark mode, glassmorphism, and responsive layouts. No external CSS frameworks like Tailwind were used.
- **State Management**: Built-in React Context API (`ExpenseContext.tsx`) manages core models: Users, Expenses, and Settlements.
- **Data Persistence**: LocalStorage ensures all people, receipts, and balances remain intact across page reloads.

## Features
- **Dynamic Group Management**: Seamlessly add and remove participants to the split group.
- **Add & Split Expenses**: Supports adding detailed expenses with two dynamic split methods (`EQUAL` distribute equally, or `CUSTOM` define exactly how much each person pays).
- **Settlement Algorithm**: An optimized algorithm calculates "who owes whom" minimizing the required number of transactions.
- **AI-Powered Capabilities (Mocked/Simulated)**:
    - *Smart Expense Categorization*: Automatically evaluates expense descriptions and assigns standard categories (Food, Transport, Accommodation, Entertainment). Built to be easily swapped with an LLM.
    - *Spending Insights & Analytics*: Reviews the dataset and highlights spending patterns (e.g., "You are spending heavily on Food & Dining").

## Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <your-repository-url>
   cd "smart expense splitter"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run locally**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` to view it in the browser.

4. **Build for Production** (Vercel/Netlify):
   ```bash
   npm run build
   ```

## Demo & Deployment
- The full demo video is provided alongside this submission.
- Fully compatible to be deployed on **Vercel** or **Netlify** using Vite defaults.
