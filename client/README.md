# Travel Booking App - Procedure Guide

This README documents the full procedure to set up and run the project locally.
It covers both frontend and backend because the app is full-stack.

## Project Structure

- `client/` - React frontend (Create React App)
- `server/` - Node.js + Express backend

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB (Atlas or local MongoDB)

## 1. Install Dependencies

Run these commands from project root:

```bash
cd client
npm install

cd ../server
npm install
```

## 2. Configure Environment Variables

### Backend env file

Create `server/.env` with values like:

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
- `GROQ_API_KEY` is required for chatbot API.
- If Atlas is unavailable and `MONGO_URI` uses `mongodb+srv://`, backend tries `MONGO_LOCAL_URI` fallback.

### Frontend env file

Create `client/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api/
```

## 3. Run the Application

Open two terminals.

### Terminal A - backend

```bash
cd server
npm start
```

Backend runs on: `http://localhost:5000`

### Terminal B - frontend

```bash
cd client
npm start
```

Frontend runs on: `http://localhost:3000`

## 4. Standard Development Procedure

1. Start backend first (`server`).
2. Start frontend (`client`).
3. Open `http://localhost:3000`.
4. Verify API root: `http://localhost:5000/` returns `Api is working`.
5. Test major flows:
   - signup/login
   - search/filter trips
   - booking flow
   - provider dashboard (add/edit trips)
   - bookings/upcoming pages
   - chatbot

## 5. API Base Used by Frontend

Frontend expects API path prefix:

- `${REACT_APP_API_URL}users/...`
- `${REACT_APP_API_URL}trips/...`
- `${REACT_APP_API_URL}bookings/...`
- `${REACT_APP_API_URL}chat/...`

So `REACT_APP_API_URL` should end with `/api/`.

## 6. Available Scripts

### Client (`client/package.json`)

- `npm start` - run React app in dev mode
- `npm run build` - build production bundle
- `npm test` - run tests

### Server (`server/package.json`)

- `npm start` - run backend with nodemon (`index.js`)

## 7. Common Issues and Fixes

### Backend exits with code 1

Check:

1. `server/.env` exists and has valid `MONGO_URI` or `MONGO_LOCAL_URI`.
2. `PORT` is not already in use.
3. MongoDB is reachable.
4. Run backend from `server` directory:

```bash
cd server
npm start
```

### Chatbot returns server error

Check:

1. `GROQ_API_KEY` is present in `server/.env`.
2. Optional model is valid in `GROQ_MODEL`.
3. Restart backend after env changes.

### Frontend cannot call API

Check:

1. `client/.env` contains `REACT_APP_API_URL=http://localhost:5000/api/`.
2. Backend is running on port `5000`.
3. Restart frontend after `.env` changes.

## 8. Build for Production

```bash
cd client
npm run build
```

This creates a production build in `client/build/`.

## 9. Quick Start (copy-paste)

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

## 10. Maintainer Note

If you add new env variables or change endpoints, update this README immediately so setup stays reproducible.
