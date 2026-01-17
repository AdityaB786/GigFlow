---

# GigFlow – Mini Freelance Marketplace (Full Stack)

GigFlow is a mini freelance marketplace platform where users can post jobs (Gigs) and freelancers can bid on them.
The project demonstrates **secure authentication**, **complex database relationships**, and **transaction-safe hiring logic**.

---

## 🚀 Tech Stack

### Frontend

* React.js (Vite)
* Axios
* Context-based state handling
* Ready for Tailwind CSS integration

### Backend

* Node.js
* Express.js
* MongoDB with Mongoose
* JWT Authentication (HttpOnly Cookies)

### Database

* MongoDB
* Mongoose ODM

---

## 📌 Core Features

### 1. Authentication

* Secure user registration and login
* JWT stored in **HttpOnly cookies**
* No fixed roles (any user can post gigs or bid)

### 2. Gig Management

* Create a gig with title, description, and budget
* Browse all **open gigs**
* Gig status automatically updates on hiring

### 3. Bidding System

* Freelancers can place bids on gigs
* Bid includes message and proposed price
* Gig owners can view all bids for their gig

### 4. Hiring Logic (Key Feature)

* Gig owner can **hire exactly one bid**
* On hiring:

  * Gig status → `assigned`
  * Selected bid → `hired`
  * All other bids → `rejected`

---

## 🔐 Transaction-Safe Hiring (Race Condition Protection)

The hiring process is implemented using **MongoDB transactions**.

### Why this matters

If two users attempt to hire different freelancers at the same time:

* Only **one transaction succeeds**
* The other automatically fails
* Data consistency is guaranteed

### How it works

* The gig is checked for `status: open`
* All updates (gig + bids) run inside a single transaction
* If any step fails, all changes are rolled back

---

## 📂 Project Structure

```
GigFlow/
│
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Gig.js
│   │   │   └── Bid.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── gigs.js
│   │   │   └── bids.js
│   │   └── middleware/
│   │       └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   └── App.jsx
│   │   ├── api/
│   │   │   └── api.js
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
```

---

## 🔗 API Endpoints

### Auth

| Method | Endpoint             | Description          |
| ------ | -------------------- | -------------------- |
| POST   | `/api/auth/register` | Register a user      |
| POST   | `/api/auth/login`    | Login and set cookie |

### Gigs

| Method | Endpoint    | Description                  |
| ------ | ----------- | ---------------------------- |
| GET    | `/api/gigs` | Fetch all open gigs          |
| POST   | `/api/gigs` | Create a gig (auth required) |

### Bids

| Method | Endpoint                | Description        |
| ------ | ----------------------- | ------------------ |
| POST   | `/api/bids`             | Place a bid        |
| GET    | `/api/bids/:gigId`      | Get bids for a gig |
| PATCH  | `/api/bids/:bidId/hire` | Hire a freelancer  |

---

## ⚙️ Environment Variables

Create a `.env` file inside `/backend`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

A `.env.example` file is included.

---

## ▶️ How to Run Locally

### Backend

```bash
cd backend
npm install
npm run dev
```

Runs on: `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on: `http://localhost:5173`

---

## 🎥 Demo

A Loom video walkthrough explaining the hiring logic and transaction safety can be added as required.

---
