# FlexTenure — MERN Stack Clone

A full-stack clone of [flextenure.com](https://flextenure.com) — a fintech product offering flexible EMI on any credit card, zero interest, and zero CIBIL impact.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| Styling | Custom CSS (no framework) |

---

## Project Structure

```
flextenure/
├── backend/
│   ├── models/
│   │   ├── User.js          # Auth model (merchant/customer/admin)
│   │   ├── Merchant.js      # Merchant profile & working capital
│   │   ├── Transaction.js   # EMI transactions (Pool 1 + Pool 2)
│   │   └── Pilot.js         # 90-day pilot applications
│   ├── routes/
│   │   ├── auth.js          # POST /login, /register, GET /me
│   │   ├── merchants.js     # Merchant dashboard & stats
│   │   ├── customers.js     # Customer EMI dashboard & payments
│   │   ├── transactions.js  # Create & list sales
│   │   └── pilot.js         # Pilot applications
│   ├── middleware/
│   │   └── auth.js          # JWT auth, role guards
│   ├── .env                 # Environment variables
│   └── server.js            # Express app entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── context/
│       │   └── AuthContext.js   # Global auth state
│       ├── components/
│       │   └── Navbar.js
│       ├── pages/
│       │   ├── Home.js              # Landing page (hero, how it works, comparison, FAQ, pilot form)
│       │   ├── HowItWorks.js        # Full explanation page
│       │   ├── Pricing.js           # Pricing tiers
│       │   ├── FAQ.js               # Full FAQ page
│       │   ├── Login.js             # Login page
│       │   ├── Register.js          # Registration (merchant/customer toggle)
│       │   ├── MerchantDashboard.js # Working capital, transactions, new sale modal
│       │   └── CustomerDashboard.js # EMI plans, payment modal, progress bars
│       ├── App.js           # Routes
│       └── App.css          # All styles
│
└── package.json             # Root scripts (concurrently)
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com))

### 1. Clone and install

```bash
git clone <your-repo>
cd flextenure

# Install root dev tools
npm install

# Install backend + frontend dependencies
npm run install:all
```

### 2. Configure environment

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/flextenure
JWT_SECRET=your_super_secret_jwt_key_here_change_this
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/flextenure
```

### 3. Run development servers

```bash
# Run both frontend and backend simultaneously
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user (merchant/customer) |
| POST | /api/auth/login | Login, returns JWT |
| GET | /api/auth/me | Get current user (auth required) |

### Merchants
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/merchants/dashboard | Merchant profile (auth) |
| POST | /api/merchants/profile | Create/update profile (auth) |
| GET | /api/merchants/stats | Working capital stats (auth) |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/transactions | Create new sale (merchant auth) |
| GET | /api/transactions | List merchant's transactions (merchant auth) |

### Customers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/customers/dashboard | EMI plans + outstanding (auth) |
| POST | /api/customers/pay/:id | Make a payment (auth) |

### Pilot Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/pilot | Submit pilot application (public) |
| GET | /api/pilot/count | Total applications count |

---

## Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, How It Works, Comparison Table, Testimonial, FAQ, Pilot Form, Footer |
| `/how-it-works` | Full model explanation with step-by-step flow for merchants and customers |
| `/pricing` | Three pricing tiers + customer cost breakdown |
| `/faq` | Categorised FAQ (General, Customers, Merchants) |
| `/login` | Login with demo account buttons |
| `/register` | Registration with Merchant/Customer role toggle |
| `/merchant/dashboard` | Working capital stats, savings comparison, transactions table, New Sale modal |
| `/customer/dashboard` | EMI plans, progress bars, payment modal (custom/preset amounts) |

---

## Demo Mode

The dashboards include realistic mock data so the UI works without a running backend. When MongoDB is connected, real data takes over automatically.

**Demo accounts** (set up these in your DB or use the pre-filled buttons on the login page):
```
Merchant: merchant@demo.com / demo1234
Customer: customer@demo.com / demo1234
```

---

## The FlexTenure Model

**Pool 1 (Security Deposit):** When a customer buys a Rs.10,000 product, their card is charged Rs.10,000 immediately — and the full amount goes to the merchant as a security deposit on Day 1.

**Pool 2 (Monthly Working Capital):** Each month, a fresh instalment (Rs.10,000 ÷ 12 = Rs.833) is debited from the customer's card and flows to the merchant.

**Net result:** Merchant holds Rs.20,000 working capital for ~19 days each month. Cost: Rs.200/month.  
Traditional bank EMI: Rs.2,500–4,000 per sale.

---

## Deployment

### Backend (Railway / Render)
1. Set environment variables in dashboard
2. Build command: `npm install`
3. Start command: `node server.js`

### Frontend (Vercel / Netlify)
1. Set `REACT_APP_API_URL` if not using proxy
2. Build command: `npm run build`
3. Output: `build/`

---

## License
MIT
"# flextenure" 
