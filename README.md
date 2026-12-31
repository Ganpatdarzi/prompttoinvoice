# PromptToInvoice

AI-powered invoice generator with a Next.js frontend and an Express/MongoDB backend.

## Features

- JWT authentication (register, login, persistent session)
- Create, edit, preview, and delete invoices
- AI invoice draft generation (Google Gemini)
- Business profile with logo, stamp, and signature uploads
- Dashboard with totals and recent invoices
- Multi-currency support (USD, EUR, and others)

## Tech Stack

**Frontend**
- Next.js (App Router) + React
- Tailwind CSS
- Lucide icons

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT auth (`bcryptjs` + `jsonwebtoken`)
- Google Gemini (`@google/genai`)
- Multer for image uploads

## Quick Start

### 1. Install dependencies

```bash
npm run install:all
```

### 2. Configure environment variables

Create `backend/.env`:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
CORS_ORIGIN=http://localhost:5173
```

Create `frontend/.env.local` (optional for local dev):

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

### 3. Run the app

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## Scripts

```bash
npm run dev            # Run frontend + backend
npm run dev:frontend   # Frontend only
npm run dev:backend    # Backend only
npm run install:all    # Install root/frontend/backend dependencies
```

## Notes

- Uploaded business assets are served from `/uploads` and require an authenticated request.
- For production, set `JWT_SECRET`, `CORS_ORIGIN`, and `NEXT_PUBLIC_API_BASE_URL` to real values.
