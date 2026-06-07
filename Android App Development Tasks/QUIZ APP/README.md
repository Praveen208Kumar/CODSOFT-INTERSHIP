# QuizMaster - Full-Stack Quiz Application

A modern, light, and friendly quiz application that challenges your knowledge with immediate feedback and detailed score reports.

## Features
- **Quiz Selection**: Choose from various categories or start a random quiz.
- **Immediate Feedback**: See if your answer is correct or incorrect instantly with vibrant visual cues.
- **Score Tracking**: Your score is calculated in real-time as you progress.
- **Detailed Results**: Review your performance with a question-by-question breakdown.
- **Light & Friendly UI**: A clean, accessible design featuring soft colors, rounded corners, and playful typography.
- **Full-Stack Resiliency**: Uses MongoDB for data storage, with a seamless fallback to local data if the database is unavailable.

## Tech Stack
- **Frontend**: React (Vite), React Router, Axios, React Icons, Custom CSS.
- **Backend**: Node.js, Express, MongoDB (Mongoose).

## Setup Instructions

### Backend
1. Navigate to the `backend` folder.
2. Run `npm install`.
3. Create a `.env` file (one is provided).
4. (Optional) Run `node seedData.js` to populate MongoDB if it's running.
5. Run `node server.js` to start the backend on port 5001.

### Frontend
1. Navigate to the `frontend` folder.
2. Run `npm install`.
3. Run `npm run dev` to start the development server.
4. Open the provided local URL in your browser.

## Unique Design
The app uses a "Light & Friendly" theme with a focus on readability and smooth user transitions, making the learning process enjoyable and engaging.
