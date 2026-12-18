# Campus Connect

Campus Connect is a React-based digital campus platform that combines event management, student academics, attendance, wellbeing support, e-governance, certificates, and AI assistance in one interface.

## Features

- **Student dashboard** - CGPA, attendance, timetable, announcements, and quick actions
- **Academics** - subjects, syllabus progress, assignments, and weekly schedules
- **Attendance** - faculty roll-call interface with present/absent controls and bulk actions
- **AI campus assistant** - student-context-aware chat and personalized wellness responses
- **Events hub** - event discovery, registration, QR tickets, organizer tools, and admin approvals
- **Student services** - OD, leave, bonafide, and fee or library clearance requests
- **Complaints** - categorized grievance filing with status timelines and feedback
- **Certificate vault** - digital certificates with filtering and PDF download support
- **Recommendations** - personalized events, skills, clubs, and career roadmaps
- **Wellness** - daily mood check-ins and supportive AI reflections

## Tech Stack

- React 18
- Vite 6
- React Router DOM 6
- Zustand
- Firebase Authentication and Cloud Firestore
- Tailwind CSS
- Framer Motion
- Groq SDK through a Vercel serverless function
- QR code, HTML/PDF, and notification libraries

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A Firebase project
- A Groq API key for AI features

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
VITE_SUPER_ADMIN_EMAIL=super_admin@example.com
GROQ_API_KEY=your_groq_api_key
```

The `VITE_*` variables are used by the browser. `GROQ_API_KEY` is used only by the server-side `/api/chat` handler and must not be prefixed with `VITE_`.

### Run the App

```bash
npm run dev
```

Vite normally serves the app at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`.

## Main Routes

| Route | Description |
|---|---|
| `/` | Campus Connect landing page |
| `/login` | Standalone login page |
| `/events` | Browse campus events |
| `/events/:id` | Event details and registration |
| `/my-tickets` | Registered event ticket wallet |
| `/dashboard` | Student dashboard overview |
| `/dashboard/academics` | Timetable, subjects, syllabus, and assignments |
| `/dashboard/attendance` | Faculty attendance roll-call |
| `/dashboard/ai-assistant` | Campus AI assistant |
| `/dashboard/wellness` | Mood check-ins and wellbeing support |
| `/dashboard/recommendations` | Personalized opportunities and roadmaps |
| `/dashboard/requests` | Student service requests |
| `/dashboard/complaints` | Complaints and grievance tracking |
| `/dashboard/certificates` | Digital certificate vault |
| `/dashboard/events` | Organizer event management |
| `/dashboard/create` | Create or submit an event |
| `/dashboard/admin/review` | Super-admin event review |

## Project Structure

```text
api/
  chat.js                 # Groq serverless API proxy
public/
  # Static public assets
src/
  components/
    auth/                 # Protected route handling
    layout/               # Public and dashboard layouts
    profile/              # Student profile UI
    ui/                   # Reusable interface components
    wellness/             # Mood and wellbeing components
  pages/                  # Route-level React screens
  services/               # Firebase, Firestore, AI, and domain services
  store/                  # Zustand application stores
  utils/                  # Shared constants and helpers
  App.jsx                 # Application routes
  main.jsx                # React entry point
```

## Firebase Setup

1. Create or select a Firebase project.
2. Enable Google authentication in Firebase Authentication.
3. Add `localhost` and deployed domains to the authorized domains list.
4. Create a Cloud Firestore database.
5. Add the Firebase web app configuration values to `.env`.
6. Deploy appropriate Firestore security rules before using the app in production.

## Groq AI Setup

The app sends AI requests to `/api/chat`. The serverless handler forwards those requests to Groq using `GROQ_API_KEY`.

When developing locally, run the app behind a platform that supports Vercel-style serverless functions or configure equivalent local API hosting. Without a configured API key or `/api/chat` handler, AI and mood-reflection features return a server error.

## Role Access

The current authentication service assigns a user:

- `super-admin` when their email matches `VITE_SUPER_ADMIN_EMAIL`
- `organizer` for other signed-in users

Dashboard routes require authentication. Keep authorization rules in both the UI and Firebase data layer when adding restricted operations.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Security Notes

- Never commit `.env` or API keys.
- Keep Groq and other server secrets outside client environment variables.
- Review and deploy Firebase security rules before production use.
- Protect admin-only actions with server-side and Firestore authorization checks, not just route guards.
