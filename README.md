# 🚀 Pokémon Stadium Lite - Frontend Client

This repository contains the **Frontend Client** for the Pokémon Stadium Lite application, a real-time multiplayer Pokémon battle game. 

The application is built using **Next.js (App Router)** and styled with **Tailwind CSS**, featuring a custom "Retro-Futurism / Arcade" design system.

---

## 🛠️ Technology Stack

- **Framework:** Next.js 15+ (React 19)
- **Styling:** Tailwind CSS v4
- **Real-time:** Socket.IO Client
- **Mobile App:** Capacitor (Android Ready)
- **Testing:** Vitest + React Testing Library

---

## 📂 Project Architecture

```text
frontend/
├── app/                  # Routes and layouts
├── components/           # UI Components (ResultModal, ActionLog, etc.)
├── Views/                # Screen-level views (Loading, Lobby, BattleArena)
├── services/             # API and Socket providers
└── contexts/             # Global game state (GameContext)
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

```bash
npx vitest run
```

---

## 📱 Mobile (Android)

1. Build static export: `npm run build`
2. Sync Capacitor: `npx cap sync android`
3. Open in Studio: `npx cap open android`
