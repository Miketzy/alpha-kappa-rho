# Alpha Kappa Rho — Davao Ground Council · Admin Dashboard

A full-featured, dark-themed **admin dashboard** for the Alpha Kappa Rho (ΑΚΡ) Davao
Ground Council fraternity. Manage members, events, finances, announcements, officers,
and attendance from a single, modern control panel.

> **Brotherhood • Service • Excellence**

---

## ✨ Features

| Module | What it does |
|--------|--------------|
| 🔐 **Login** | Admin authentication (session persisted in the browser) |
| 📊 **Dashboard** | KPIs, dues-collection & membership-growth charts, status donut, activity feed, upcoming events |
| 👥 **Members** | Add / edit / delete, search, and filter the roster by status |
| 📅 **Events** | Create and manage activities with capacity & registration tracking |
| 📢 **Announcements** | Post updates with priority, categories, and pinning |
| 💰 **Finances** | Record income/expenses, track dues, view net balance |
| 🎖️ **Officers** | Council leadership hierarchy — Grand Chancellor down to advisers |
| ✅ **Attendance** | Per-event attendance tracking (present / absent / excused) |
| ⚙️ **Settings** | Org profile, notification preferences, and data reset |

- **Dark UI** with an Alpha Kappa Rho gold accent.
- **Colorblind-safe charts** (validated dark palette) built with Recharts.
- **Fully responsive** — works on mobile, tablet, and desktop.
- **Persistent data** via `localStorage` — your edits stay after refresh.

## 🛠️ Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router](https://reactrouter.com/)
- [Recharts](https://recharts.org/) — data visualization
- [Lucide](https://lucide.dev/) — icons

## 🚀 Getting Started

```bash
cd Frontend
npm install
npm run dev
```

Open the URL shown in the terminal (default **http://localhost:5173**).

### Demo credentials

| Username | Password |
|----------|----------|
| `admin`  | `akrho2026` |

(Or click **"Use demo credentials"** on the login screen.)

### Build for production

```bash
npm run build     # outputs to Frontend/dist
npm run preview   # preview the production build
```

## 📁 Project Structure

```
Frontend/src/
├── components/
│   ├── charts.jsx            # Recharts wrappers (validated dark palette)
│   ├── Logo.jsx              # ΑΚΡ shield monogram
│   ├── ProtectedRoute.jsx    # Auth guard
│   ├── layout/               # Sidebar, Topbar, DashboardLayout
│   └── ui/                   # Badge, StatCard, Modal, Avatar, PageHeader
├── context/
│   ├── AuthContext.jsx       # Login / logout session
│   └── DataContext.jsx       # CRUD store persisted to localStorage
├── data/seed.js              # Sample members, events, finances, etc.
├── lib/
│   ├── theme.js              # Chart + status color tokens
│   └── format.js             # Currency / date / avatar helpers
├── pages/                    # Login, Dashboard, Members, Events, …
├── App.jsx                   # Routes
└── main.jsx                  # App entry + providers
```

## 🎨 Customization

- **Brand color** — edit the `akr` palette in [`Frontend/tailwind.config.js`](Frontend/tailwind.config.js).
- **Org name / details** — edit `ORG` in [`Frontend/src/data/seed.js`](Frontend/src/data/seed.js).
- **Sample data** — the same file seeds members, events, finances, and announcements.
- **Reset data** — Settings → Danger Zone → *Reset All Data* restores the samples.

## 📝 Notes

This is a **front-end only** application; all data lives in the browser's
`localStorage`. To make it multi-user, connect the CRUD calls in
`src/context/DataContext.jsx` and the login in `src/context/AuthContext.jsx` to a
real backend/API.

---

<p align="center"><em>Mabuhay ang AKRHO! · Davao Ground Council</em></p>
