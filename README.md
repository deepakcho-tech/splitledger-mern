# SplitLedger

SplitLedger is a full-stack MERN shared expense tracker built for the Frigga Cloud technical assessment. It supports creating expenses, viewing live open/settled totals, toggling settlement status, filtering expenses, and deleting entries.

## Features
- Create, read, and delete shared expenses (title, amount, paidBy, category, status).
- Toggle settlement status via PATCH /api/expenses/:id/settle (open <-> settled).
- Filter expenses by ALL, OPEN, and SETTLED.
- Live SummaryBar displaying open and settled totals.

## Tech Stack
- Frontend: React, Vite (client/)
- Backend: Node.js, Express (server/)
- Database: MongoDB Atlas (Mongoose)

## Architecture
- client/ (Vite dev server on http://localhost:5173) calls the REST API via VITE_API_URL.
- server/ (Express API on http://localhost:5001) validates requests, handles CRUD and settlement toggles, and persists documents in MongoDB Atlas.

## Setup & Installation
1. Clone the repository:
   git clone https://github.com/deepakcho-tech/splitledger-mern.git
   cd splitledger-mern
2. Configure environment variables from the examples (never commit .env files):
   - Copy server/.env.example to server/.env and set MONGODB_URI and PORT=5001.
   - Copy client/.env.example to client/.env and set VITE_API_URL=http://localhost:5001/api.
3. Install dependencies:
   cd server && npm install
   cd ../client && npm install

## Running Locally
- Backend (port 5001): Uses 5001 instead of 5000 to avoid macOS AirPlay Receiver conflicts.
  cd server && npm run dev
- Frontend (port 5173):
  cd client && npm run dev

## Screenshots / Demo
Add screenshots under docs/ (for example, docs/dashboard.png) after removing any test entries like Smoke test and using realistic Paid by names.

## AI Development Experience (Code0)
Used Code0 to scaffold full-stack structure, wire frontend API calls, and iterate on integration issues. Key tasks and independent verification:
1. MongoDB Atlas URI encoding: Verified connection behavior and credentials handling with .env kept out of Git.
2. Backend port 5001 migration: Confirmed Express bound to 5001 and CORS/Vite pointed to http://localhost:5001/api.
3. Settlement route alignment: Audited server/src/routes/expenseRoutes.js (PATCH /:id/settle) and updated client/src/api/expenses.js to match.
4. Frontend CRUD & status filters: Tested create, settle/reopen persistence across reloads, ALL/OPEN/SETTLED filtering, and delete flows in the browser.
5. Repository hygiene: Verified server/.env and client/.env are ignored by root .gitignore before pushing.

## Known Limitations
- No user authentication or multi-user accounts (single shared ledger).
- Minimal styling; no automated test suite yet.
