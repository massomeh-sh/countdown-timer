# Countdown Timer Challenge

A simple React countdown timer application built as part of the React course by Maximilian Schwarzmüller.

## Features

- Start a countdown timer
- Pause and resume the timer
- Display remaining time in real-time
- Show a result modal when the timer ends
- React Hooks (`useState`, `useRef`) practice
- Timer management using `setTimeout` and `clearTimeout`

## Technologies Used

- React
- JavaScript (ES6+)
- CSS
- React Hooks

## Learning Goals

This project focuses on:

- Managing component state with `useState`
- Working with references using `useRef`
- Handling timers with `setTimeout`
- Conditional rendering
- Component communication through props
- Managing side effects and cleanup

## Project Structure

```
src/
├── components/
│   ├── TimerChallenge.jsx
│   ├── ResultModal.jsx
│   └── ...
├── App.jsx
└── index.js
```

## How It Works

1. Select a challenge difficulty.
2. Click **Start Challenge**.
3. The countdown begins.
4. Stop the timer before it reaches zero to win.
5. When the timer ends or is stopped, a result modal displays your score.

## Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd countdown-timer
npm install
```

Start the development server:

```bash
npm run dev
```

or

```bash
npm start
```

## Concepts Practiced

- React State Management
- Refs and DOM Access
- Timer Logic
- Conditional UI Rendering
- Component Composition
- Event Handling

## Author

Built while following the React course by Maximilian Schwarzmüller.

## License

This project is intended for learning purposes only.