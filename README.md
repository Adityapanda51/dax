# DAX Authentication System

A full-stack authentication system built with Next.js 15, MongoDB, and Zustand state management.

## Features

- ✅ User registration and login
- ✅ Password hashing with bcryptjs
- ✅ MongoDB integration
- ✅ Client-side state management with Zustand
- ✅ Responsive UI with Tailwind CSS
- ✅ TypeScript support
- ✅ Protected routes
- ✅ Form validation

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB
- **State Management**: Zustand
- **Password Hashing**: bcryptjs

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.local.example .env.local
   ```

4. Update `.env.local` with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/dax-auth
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
dax/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       ├── login/
│   │   │       │   └── route.ts
│   │   │       └── signup/
│   │   │           └── route.ts
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── auth/
│   │   │   └── AuthForm.tsx
│   │   ├── layout/
│   │   │   └── Header.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── Input.tsx
│   ├── lib/
│   │   ├── auth.ts
│   │   └── mongodb.ts
│   └── store/
│       └── authStore.ts
├── .env.local.example
└── package.json
```

## API Endpoints

### POST /api/auth/signup
Register a new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### POST /api/auth/login
Login existing user

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Development

- Run development server: `npm run dev`
- Build for production: `npm run build`
- Start production server: `npm start`
- Run linter: `npm run lint`

## Security Features

- Passwords are hashed using bcryptjs before storage
- Input validation on both client and server
- MongoDB connection with proper error handling
- Type-safe API routes with TypeScript
