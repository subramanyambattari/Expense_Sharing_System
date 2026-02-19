# Full Stack Expense Sharing System (Pair-wise Owes Model)

A web application to track shared expenses and automatically calculate who owes whom, with equal split and automatic mutual debt cancellation.

## Tech Stack

- **Frontend**: React, JavaScript, CSS
- **Backend**: Node.js, Express
- **Storage**: JSON file (fs module)

## Features

- Add and view group members (no duplicate names)
- Add expense with Paid By, Amount, Description
- Equal split among all members
- Automatic recalculation of pair-wise debts after each expense
- Automatic internal cancellation between members
- Dashboard: red = owes, green = receives
- Member filter for individual calculations
- Transaction history

## Setup

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install
```

## Run

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

Or run both with:
```bash
npm run start
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5001

## Deploy to Vercel

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Vercel will auto-detect settings from `vercel.json`
4. Deploy

**Note:** Data is stored in `/tmp` on Vercel (serverless) and resets on cold starts. For persistent data, use a database.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /members | Add a member |
| GET | /members | List all members |
| POST | /expenses | Add an expense |
| GET | /expenses | List all expenses |
| GET | /debts | Get pair-wise debts (?member=id to filter) |
| GET | /transactions | Transaction history |
