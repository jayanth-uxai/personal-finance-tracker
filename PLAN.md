## Phase 1 - Core App Foundation

Build a modern full-stack personal finance management web app.

Tech stack:

- Frontend: Vite + React + + TypeScript
- UI: Tailwind CSS + shadcn/ui
- State: Zustand
- Database: Supabase (PostgreSQL)

Core requirements:

- User inputs:
  - Monthly salary
  - Savings divisor (example: 50 means 1/50th rule or custom allocation logic)

- Based on input:
  - Calculate monthly investment target
  - Calculate remaining spending budget

- Dashboard:
  - Show salary breakdown:
    - Needs
    - Wants
    - Investments
  - Clean card-based UI

- Persist all data in database
- Authentication (email login)

Focus on clean architecture and modular components.

## Phase 2 - Expense Tracking System

Extend the existing app with an expense tracking module.

Requirements:

- Add expense entry:
  - Amount
  - Category (Needs, Wants, Fixed, Investment)
  - Date
  - Notes

- Features:
  - Monthly expense list
  - Category-wise breakdown
  - Total monthly spend
  - Compare against salary allocation

- UI:
  - Table + filters (by date, category)
  - Add/Edit/Delete expense

- Logic:
  - Show warnings if:
    - Needs > 50%
    - Lifestyle > 30%

- Store everything in database

## Phase 3 - Monthly Report + Insights Engine

Add a monthly financial report system.

Features:

- Generate end-of-month report:
  - Total income
  - Total expenses
  - Total invested
  - Savings rate %

- Smart insights:
  - Overspending detection
  - Category imbalance detection
  - Suggest corrections for next month

Examples:

- "You spent 35% on lifestyle. Reduce by 10%."
- "Your fixed expenses are too high. Optimize rent/EMIs."

- Add visualizations:
  - Pie chart (expenses)
  - Bar chart (monthly trend)

- Add downloadable report (PDF)

## Phase 4 - Goal Planning (Vacation System)

Add a goal planning module focused on vacation planning.

Inputs:

- Goal name (example: Goa Trip)
- Target amount
- Target date

Logic:

- Calculate:
  - Monthly savings required
  - Weekly savings required

- Display:
  - "You need to save ₹X per month"
  - Progress tracker

- Integrate with dashboard:
  - Add goal contribution into monthly investment calculation

- Allow multiple goals
