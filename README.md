# 🚀 Pokémon Stadium Lite - Frontend Client

This repository contains the **Frontend Client** for the Pokémon Stadium Lite application, a real-time multiplayer Pokémon battle game. 

The application is built using **Next.js (App Router)** and styled with **Tailwind CSS**, featuring a custom "Retro-Futurism / Arcade" design system with neon effects and responsive layouts.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 15+ (React 19)
- **Styling:** Tailwind CSS v4 (Custom theme)
- **Real-time:** Socket.IO Client
- **Mobile App:** Capacitor (Android Ready)
- **Testing:** Vitest + React Testing Library
- **Icons:** Lucide React

---

## 📂 Project Architecture

The frontend strictly adheres to a domain-driven architectural pattern (`nextjs-standard-architecture`):

```text
frontend/
├── app/                  # Next.js App Router (Entry point and Layouts)
├── components/           # Reusable UI components
│   └── ComponentName/
│       ├── .component.tsx  # Pure UI (JSX/TSX)
│       ├── .controller.tsx # Logic & State (Custom Hooks)
│       ├── .model.ts       # TypeScript Interfaces
│       └── .styles.css     # Specific Component Styles
├── Views/                # Page-level components (Screens)
│   ├── Loading/          # Server wake-up and technical sync
│   ├── Lobby/            # Matchmaking and Team Selection
│   └── BattleArena/      # Real-time Battle UI
├── services/             # API and Socket providers
│   ├── socket/           # Socket API wrappers and global models
│   └── main.api.ts       # Global HTTP configuration
├── contexts/             # Global state (GameContext)
└── tests/                # Unit tests for components and controllers
```

---

## 🚀 Running Locally

1. Create `.env.local`:
   ```env
   NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
   ```
2. Run development:
   ```bash
   npm install && npm run dev
   ```

---

## 🧪 Running Tests

Automated tests cover component rendering and critical controller logic (timers, state transitions).

```bash
npx vitest run
```

---

## 📱 Mobile (Android)

1. Build static export: `npm run build`
2. Sync Capacitor: `npx cap sync android`
3. Open in Studio: `npx cap open android`

---

## 🌟 UX & Resilience Patterns

- **Informational Snapshots:** When a match concludes, the frontend captures a local "photo" (`battleResult`) of the final state. This allows the modal to remain visible and informative for the user while the backend automatically resets itself for the next game in the background.
- **Server Wake-up (Render/Railway):** Implements a pre-connection health check to "wake up" cloud servers that might be in sleep mode, preventing WebSocket connection timeouts.
- **Inverted Timer Control:** The frontend is responsible for signaling the end of a turn when the local 60-second timer hits zero. This provides an immediate, lag-free UI experience.
- **Connection Lost Overlay:** A non-blocking UI state that appears when the opponent disconnects, allowing the player to remain in the arena while the timer continues to run.
- **Session Persistence:** Uses `localStorage` to store `sessionId` and `nickname`, enabling instant re-joining of an active match after a page refresh or crash.
