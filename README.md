# BiitiMaitsed
Viktoriinljeate 2026 Maitsev Tartu
# Maitsev Tartu 2026 — Dinner Poll

Two-page poll site for choosing a restaurant menu and dinner date during [Maitsev Tartu 2026](https://www.maitsevtartu.ee/maitsev/et/).

## Pages

| Page | Purpose |
|---|---|
| `index.html` | **Menu poll** — browse all 26 restaurants with full 3-course menus, an interactive map, and checkboxes to vote |
| `dates.html` | **Date poll** — February 2026 calendar where everyone picks available evenings |

## Quick Start — GitHub Pages

1. **Fork or clone** this repo.
2. Go to **Settings → Pages** in your GitHub repository.
3. Set the source branch to `main` (or `master`) and folder to `/ (root)`.
4. GitHub will publish the site at `https://<your-username>.github.io/<repo-name>/`.

That's it — no build step, no dependencies to install.

## How Votes Work (Current Setup)

Right now votes are stored in **`localStorage`** in the browser. This means:

- ✅ Works instantly, no server needed.
- ✅ Each person's name + choices persist across page reloads on *their* device.
- ❌ Votes are **not shared** between different people's browsers.

### Sharing votes across devices (optional upgrade)

If you want everyone in the group to see each other's votes in real time, you can add a small Firebase backend:

1. Go to [firebase.google.com](https://firebase.google.com) → create a project → add a **Realtime Database** (free tier is plenty).
2. Set the database rules to allow read/write (for a private group poll this is fine):
   ```json
   {
     "rules": {
       ".read": true,
       ".write": true
     }
   }
   ```
3. In both `index.html` and `dates.html`, add these two `<script>` tags just before the closing `</body>`:
   ```html
   <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js"></script>
   <script src="https://www.gstatic.com/firebasejs/10.12.0/firebase-database-compat.js"></script>
   <script>
     const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_PROJECT.firebaseapp.com",
       databaseURL: "https://YOUR_PROJECT-default-rtdb.europe-west1.firebasedatabase.app",
       projectId: "YOUR_PROJECT",
       storageBucket: "YOUR_PROJECT.firebasestorage.app",
       messagingSenderId: "YOUR_ID",
       appId: "YOUR_APP_ID"
     };
     firebase.initializeApp(firebaseConfig);
     const db = firebase.database();

     // Override saveVotes & loadVotes in each page:
     // --- index.html (menu poll) ---
     // function saveVotes() { db.ref('menu_votes').set(votes); }
     // function loadVotes() {
     //   db.ref('menu_votes').on('value', snap => {
     //     votes = snap.val() || {};
     //     renderRestaurants();
     //   });
     // }

     // --- dates.html (date poll) ---
     // function saveVotes() { db.ref('date_votes').set(votes); }
     // function loadVotes() {
     //   db.ref('date_votes').on('value', snap => {
     //     votes = snap.val() || {};
     //     renderCalendar();
     //   });
     // }
   </script>
   ```
4. Replace the placeholder values with your actual Firebase config (copy from the Firebase Console → Project Settings).

## Files

```
├── index.html        Menu poll page
├── dates.html        Date poll page
├── restaurants.js    All restaurant data (menus, addresses, map coordinates)
└── README.md         This file
```

## Restaurant Data

All menu data comes from the official [Maitsev Tartu 2026](https://www.maitsevtartu.ee/maitsev/et/) site. The restaurants with full verified menus sourced directly are:

Antonius, Aplaus 1870, Bar Paral·lel, Chaplin, Chez André, Crepp, Dorpat, Fii, Gastronomist, Kampus, Kolm Tilli, Lihuniku Äri.

The remaining restaurants have placeholder menu descriptions — update `restaurants.js` with the real menus from their individual pages on maitsevtartu.ee if needed.

Map coordinates are approximate centred on Tartu old town.