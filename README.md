# Expense Sharing System (Pair-wise Owes Model)

Full-stack app to track group expenses and calculate pair-wise debts with internal cancellation.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Storage: JSON file using `fs`

## Features

- Add/view members (no duplicate names)
- Add expenses (`paidBy`, `amount`, `description`)
- Equal split among all members
- Auto debt recalculation
- Pair-wise net cancellation
- Dashboard + member filter + transaction history

## API Endpoints

- `POST /members`
- `GET /members`
- `DELETE /members/:id`
- `POST /expenses`
- `GET /expenses`
- `GET /debts`
- `GET /transactions`

## Local Setup

```bash
npm install
npm --prefix client install
```

## Local Run

```bash
# backend
npm run server

# frontend (new terminal)
npm run client
```

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5001`

## Split Deployment (Recommended)

- Backend: Render
- Frontend: Vercel

### 1) Deploy Backend on Render

1. Push repo to GitHub.
2. In Render: `New` -> `Web Service` -> select this repo.
3. Use:
   - Build Command: `npm install`
   - Start Command: `npm run server`
4. Add optional env var for CORS:
   - `CORS_ORIGIN=https://<your-frontend-domain>.vercel.app`
5. Deploy.
6. Verify backend:
   - `https://<your-render-service>.onrender.com/` should return status JSON.
   - `https://<your-render-service>.onrender.com/members` should return an array.

### 2) Deploy Frontend on Vercel

1. In Vercel: `Add New Project` -> import same GitHub repo.
2. Set **Root Directory** to `client`.
3. Add env var:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com`
4. Deploy.

Frontend API client is already configured to use `VITE_API_BASE_URL`.

## Push Code to GitHub

Run from repo root:

```bash
git add .
git commit -m "Configure split deployment: Render backend + Vercel frontend"
git push origin main
```

If your branch is not `main`, push with:

```bash
git push -u origin <your-branch-name>
```

## Notes

- Render free tier can sleep after inactivity; first request may be slow.
- Current storage is file-based; Render/Vercel filesystems are not durable for production data.
- For permanent data, migrate to a database (MongoDB/PostgreSQL/etc).
