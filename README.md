# Expense Sharing System (Pair-wise Owes Model)

Full-stack app to track group expenses and calculate pair-wise debts with internal cancellation.

## 📋 Overview

The Expense Sharing System is a comprehensive solution designed to simplify the process of splitting expenses among group members. Whether you're organizing a trip, running a shared household, or managing group finances, this application automates debt calculations and provides clear insights into who owes whom.

### Key Problem Solved
Managing shared expenses manually is tedious and error-prone. This system:
- Automatically calculates who owes whom
- Minimizes the number of transactions needed to settle debts
- Prevents double-counting and ensures fairness
- Provides a clear transaction history for reference

## 🛠️ Tech Stack

- **Frontend:** React + Vite (Fast development and optimized builds)
- **Backend:** Node.js + Express (Lightweight and efficient)
- **Storage:** JSON file using `fs` (Simple file-based persistence)

## ✨ Features

- ✅ **Member Management** - Add and view group members (no duplicate names allowed)
- ✅ **Expense Tracking** - Record expenses with payer, amount, and description
- ✅ **Equal Split** - Automatically split expenses equally among all members
- ✅ **Smart Debt Calculation** - Auto-recalculate debts after each transaction
- ✅ **Internal Cancellation** - Pair-wise net cancellation to minimize settlements
- ✅ **Comprehensive Dashboard** - View all expenses and debts at a glance
- ✅ **Member Filter** - Filter transactions by specific members
- ✅ **Transaction History** - Complete audit trail of all transactions

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/members` | Add a new member |
| GET  | `/members` | Retrieve all members |
| DELETE | `/members/:id` | Remove a member |
| POST | `/expenses` | Record a new expense |
| GET  | `/expenses` | Get all expenses |
| GET  | `/debts` | Calculate and retrieve current debts |
| GET  | `/transactions` | View complete transaction history |

## 🚀 Quick Start

### Local Setup

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
npm --prefix client install
```

### Local Run

```bash
# Terminal 1: Start backend server
npm run server

# Terminal 2: Start frontend development server
npm run client
```

**Access the application:**
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5001`

## 🌍 Deployment Guide

### Recommended Architecture: Split Deployment

- **Backend:** Render
- **Frontend:** Vercel

This approach ensures optimal performance and scalability for both services.

### Step 1: Deploy Backend on Render

1. Push your repository to GitHub
2. Create a new Web Service on Render from your GitHub repo
3. Configure build and start commands:
   - Build Command: `npm install`
   - Start Command: `npm run server`
4. (Optional) Set CORS environment variable:
   - `CORS_ORIGIN=https://<your-frontend-domain>.vercel.app`
5. Complete the deployment
6. Verify the backend is working:
   - `https://<your-render-service>.onrender.com/` should return status JSON
   - `https://<your-render-service>.onrender.com/members` should return an array

### Step 2: Deploy Frontend on Vercel

1. Add the same GitHub repository to Vercel
2. Set the **Root Directory** to `client`
3. Add the backend API URL as an environment variable:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com`
4. Deploy the application

The frontend is pre-configured to use the `VITE_API_BASE_URL` environment variable for API communication.

## 📝 Push Code to GitHub

From your repository root directory:

```bash
git add .
git commit -m "Configure split deployment: Render backend + Vercel frontend"
git push origin main
```

If using a different branch:

```bash
git push -u origin <your-branch-name>
```

## 💡 How It Works

### Expense Flow
1. **Add Members:** Register group members who will share expenses
2. **Record Expenses:** Log expenses paid by group members
3. **Automatic Calculation:** System calculates who owes whom
4. **View Debts:** Check pair-wise debts with internal cancellation applied
5. **Settle:** Use transaction history to settle debts efficiently

### Debt Calculation Algorithm
- Each expense is split equally among all members
- System maintains a balance for each pair of members
- Internal cancellation is applied (if A owes B $50 and B owes A $30, it simplifies to A owes B $20)

## ⚙️ Configuration

### Environment Variables (Backend)
- `PORT` - Server port (default: 5001)
- `CORS_ORIGIN` - Frontend URL for CORS configuration

### Environment Variables (Frontend)
- `VITE_API_BASE_URL` - Backend API base URL

## 📊 Database Considerations

**Current Implementation:**
- File-based storage using JSON
- Suitable for small groups and development

**Production Considerations:**
- Render and Vercel have temporary filesystems
- Data persists only during the dyno/deployment lifecycle
- **For production use, migrate to a persistent database:**
  - MongoDB (NoSQL, flexible schema)
  - PostgreSQL (Relational, strong consistency)
  - Firebase/Supabase (Serverless alternatives)

## 🔒 Security Notes

- Implement authentication before production use
- Validate all inputs on both frontend and backend
- Use HTTPS for all communications
- Sanitize user input to prevent injection attacks
- Consider rate limiting for API endpoints

## 🐛 Troubleshooting

### Backend not responding
- Ensure backend is running: `npm run server`
- Check if port 5001 is available
- Verify CORS configuration if using different origin

### Frontend can't reach backend
- Confirm `VITE_API_BASE_URL` is set correctly
- Check browser console for CORS errors
- Ensure backend is accessible from frontend URL

### Render deployment sleeping
- Free tier instances sleep after 15 minutes of inactivity
- First request after sleep may take 30-60 seconds
- Consider upgrading to paid tier for production

## 📈 Future Enhancements

- [ ] User authentication and authorization
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Payment integration (Stripe/PayPal)
- [ ] Mobile app (React Native)
- [ ] Real-time updates (WebSocket)
- [ ] Export reports (PDF/CSV)
- [ ] Multiple expense groups/organizations
- [ ] Advanced analytics and visualizations

## 📄 License

MIT License - Feel free to use this project for personal and commercial purposes.

## 👥 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Contact & Support

**Author:** Subramanyam Battari

**Email:** subramanyambattari@gmail.com

**GitHub:** [@subramanyambattari](https://github.com/subramanyambattari)

**LinkedIn:** [Subramanyam Battari](https://www.linkedin.com/in/subramanyam-battari/)

**Project Repository:** [Expense Sharing System](https://github.com/subramanyambattari/Expense_Sharing_System)

For questions, suggestions, or bug reports:
- Open an issue on GitHub
- Email: subramanyambattari@gmail.com
- Connect on LinkedIn for professional inquiries

---

**Last Updated:** March 2026
**Version:** 1.0.0
