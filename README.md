# Travel Booking App

This is a full-stack travel booking application with:
- client: React frontend
- server: Node.js and Express backend

This file is the main procedure guide for setup, run, and troubleshooting.

## Project Structure

- client/
- server/

## Prerequisites

- Node.js 18 or later
- npm 9 or later
- MongoDB Atlas or local MongoDB

## 1) Install Dependencies

From project root:

```bash
cd client
npm install

cd ../server
npm install
```

## 2) Configure Environment Variables

### Server environment

Create server/.env with values like:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<db-name>
MONGO_LOCAL_URI=mongodb://127.0.0.1:27017/cs455_aws_main
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password_or_app_password
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.1-8b-instant
```

Notes:
- GROQ_API_KEY is required for chatbot replies.
- If Atlas is unreachable and MONGO_URI uses mongodb+srv, backend can fall back to MONGO_LOCAL_URI.

### Client environment

Create client/.env:

```env
REACT_APP_API_URL=http://localhost:5000/api/
```

## 3) Run the App

Use two terminals.

### Terminal 1 (backend)

```bash
cd server
npm start
```

Backend URL:
- http://localhost:5000

### Terminal 2 (frontend)

```bash
cd client
npm start
```

Frontend URL:
- http://localhost:3000

## 4) Normal Development Procedure

1. Start backend first.
2. Start frontend second.
3. Open the frontend in browser at http://localhost:3000.
4. Confirm backend health at http://localhost:5000/.
5. Verify major flows:
   - signup and login
   - search and filters
   - booking flow
   - provider dashboard
   - bookings and upcoming pages
   - chatbot

## 5) Frontend API Base

The frontend calls endpoints like:
- ${REACT_APP_API_URL}users/...
- ${REACT_APP_API_URL}trips/...
- ${REACT_APP_API_URL}bookings/...
- ${REACT_APP_API_URL}chat/...

Keep REACT_APP_API_URL ending with /api/.

## 6) Scripts

### client/package.json

- npm start
- npm run build
- npm test

### server/package.json

- npm start

## 7) Common Issues and Fixes

### Backend exits with code 1

Check:
1. server/.env exists and values are valid.
2. MongoDB is reachable.
3. Port 5000 is free.
4. You started server from the server folder.

### Chatbot does not respond

Check:
1. GROQ_API_KEY in server/.env.
2. Optional GROQ_MODEL value is valid.
3. Restart backend after changing env file.

### Frontend cannot hit API

Check:
1. client/.env has REACT_APP_API_URL=http://localhost:5000/api/.
2. Backend is running.
3. Restart frontend after env edits.

## 8) Production Build

```bash
cd client
npm run build
```

Build output:
- client/build/

## 9) Quick Start

```bash
# terminal 1
cd server
npm install
npm start

# terminal 2
cd client
npm install
npm start
```

## 10) Documentation Note

If routes, environment keys, or scripts change, update this README and client/README.md together.
