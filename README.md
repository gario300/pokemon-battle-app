# 🚀 Pokémon Stadium Lite - Frontend Client

This repository contains the **Frontend Client** for the Pokémon Stadium Lite application, a real-time multiplayer Pokémon battle game. 

The application is built using **Next.js (App Router)** and styled with **Tailwind CSS**, featuring a custom "Retro-Futurism / Arcade" design system with neon effects and responsive layouts. Real-time communication is handled via **Socket.IO-client**.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 15+ (React 19)
- **Styling:** Tailwind CSS v4 (Custom UI/UX pro-max theme)
- **Real-time:** Socket.IO Client
- **Architecture:** Strict MVC-inspired separation (`Views/`, `components/`, `services/`)
- **Testing:** Vitest + React Testing Library
- **Mobile App:** Capacitor (Android APK Export Ready)
- **Icons:** Lucide React

---

## 📂 Project Architecture

The frontend strictly adheres to a domain-driven architectural pattern (`nextjs-standard-architecture`):

```text
frontend/
├── app/                  # Next.js App Router (Entry point and Layouts)
├── components/           # Reusable UI components (ActionLog, PokemonCard, TurnTimer, etc.)
│   └── ComponentName/
│       ├── .component.tsx  # Pure UI
│       ├── .controller.tsx # Logic & State (Custom Hooks)
│       ├── .model.ts       # TypeScript Interfaces
│       └── .styles.css     # Specific Component Styles
├── Views/                # Page-level components with the same structure as above
│   ├── Loading/          # Server wake-up and technical sync screen
│   ├── Lobby/            # Matchmaking and Team Assignment UI
│   └── BattleArena/      # Real-time Battle Interface
├── services/             # API and Socket connections
│   ├── socket/           # Socket API wrappers and global models
│   └── main.api.ts       # Global HTTP configuration
├── contexts/             # React Context Providers (GameContext)
└── tests/                # Unit tests for UI components
```

---

## ⚙️ Environment Configuration

Before running the application, you need to tell the frontend where the backend server is located.

Create a `.env.local` file in the root of this `frontend` directory:

```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:8080
```

*(Note: Replace the URL with your backend's actual deployment URL or IP address if running on a different machine/network).*

---

## 🚀 Running Locally (Web)

1. Ensure you have Node.js 18+ installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

*Note: For the game to function, the separate **Backend API** must also be running.*

---

## 📱 Compiling for Android (APK)

This project is configured with **Capacitor** to easily wrap the web application into a native Android `.apk` file.

1. Ensure you have **Android Studio** installed and configured on your machine.
2. Generate a static export of the Next.js application:
   ```bash
   npm run build
   ```
3. Sync the web assets into the Android native project:
   ```bash
   npx cap sync android
   ```
4. Open the project in Android Studio:
   ```bash
   npx cap open android
   ```
5. Inside Android Studio, navigate to `Build > Build Bundle(s) / APK(s) > Build APK(s)` to compile your `.apk` file for testing on physical devices.

---

## 🌟 Key Features Implemented

- **Server Wake-up Strategy:** A dedicated initialization screen pings the backend (Render/Railway) to "wake it up" and synchronizes state before allowing user interaction.
- **Real-Time Synchronization:** Seamless UI updates for attacks, damage, and fainting via WebSockets.
- **Team Customization:** Players can request a new randomized team if they are not satisfied with the initial assignment (before confirming "Ready").
- **Resilience:** If the user refreshes or closes the app accidentally, the `sessionId` (stored in `localStorage`) ensures they reconnect instantly to their ongoing battle.
- **Opponent Disconnection Handling:** Non-blocking overlays inform the user if their opponent lost connection without interrupting the global battle timer.
- **Game Safety Delay:** A 5-second mandatory wait period after a battle ends before the "Play Again" button is enabled, preventing accidental resets.
- **Responsive Design:** A mobile-first approach ensuring the UI looks like a native app on smaller screens while scaling beautifully to desktop.

---

## 🧪 Running Tests

The application includes automated unit tests for critical UI components to ensure proper rendering based on state (e.g., checking if a Pokémon renders as "defeated").

To run the test suite using Vitest:

```bash
npx vitest run
```

To run tests in watch mode during development:

```bash
npx vitest
```
