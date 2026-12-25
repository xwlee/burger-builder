# Burger Builder

## Available scripts

- `npm start` starts the development server at http://localhost:5173.
- `npm test` runs the test suite in watch mode. Use `npm test -- --run` for a
  single run.
- `npm run build` creates a production build in `dist/`.

## Firebase setup

1. Enable **Anonymous** under Authentication > Sign-in method in the Firebase
   console. Users are signed in automatically; they do not need to enter a
   username or password.
2. Copy `.env.example` to `.env.local` and fill in the web app configuration
   from Project settings. These `VITE_FIREBASE_*` values must also be set in
   the Netlify environment. Use the exact Realtime Database URL and project
   values shown in the Firebase console.
3. Deploy the Realtime Database rules before using the app:
   `firebase deploy --only database --project <your-project-id>`.

Ingredients remain publicly readable. Orders are written under each anonymous
user's Firebase UID and can only be read or changed by that user on that
device/browser session. Clearing browser data or switching devices creates a
different anonymous account. Existing orders at the old shared `/orders` path
have no owner information and are not migrated.
