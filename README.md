# ✦ TaskFlow — Daily Task Manager

A clean, beautiful task manager built with **React + Vite**.  
Supports priorities, categories, filtering, sorting, and persistent storage.

---

## 📁 Project Structure

```
TaskFlow/
├── index.html               ← HTML entry point (React mounts here)
├── vite.config.js           ← Vite bundler config
├── package.json             ← Project dependencies & scripts
├── README.md                ← You are here!
│
└── src/
    ├── main.jsx             ← Renders <App /> into index.html
    ├── index.css            ← Global CSS reset + CSS variables
    ├── App.jsx              ← Root component: all state & logic
    ├── App.css              ← Layout styles for App
    │
    ├── assets/              ← Place images/icons here
    │   └── README.txt
    │
    └── components/          ← Reusable UI pieces
        ├── TaskInput.jsx    ← Input form (add new tasks)
        ├── TaskInput.css
        ├── TaskItem.jsx     ← Single task card
        ├── TaskItem.css
        ├── FilterBar.jsx    ← Filter + sort controls
        ├── FilterBar.css
        └── EmptyState.jsx   ← Shown when task list is empty
```

---

## 🚀 How to Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the dev server
```bash
npm run dev
```

Then open **http://localhost:5173** in your browser.

### 3. Build for production
```bash
npm run build
```

---

## ✨ Features

| Feature | Description |
|---|---|
| ➕ Add tasks | Type a task, pick priority & category, hit Add |
| ✅ Complete tasks | Click the checkbox to mark done |
| 🗑 Delete tasks | Click the trash icon to remove a task |
| 🔍 Filter | View All / Active / Completed tasks |
| ↕ Sort | By Newest, Oldest, Priority, or A–Z |
| 💾 Persistence | Tasks saved to localStorage — survive refresh |
| 📊 Stats | Live count of total, done, and remaining tasks |
| 📈 Progress bar | Visual % of tasks completed |
| 🧹 Clear completed | Remove all done tasks in one click |

---

## 🧠 How React Concepts Are Used

| Concept | Where |
|---|---|
| `useState` | App.jsx — tasks, filter, sort state |
| `useEffect` | App.jsx — syncs tasks → localStorage |
| Props (parent → child) | App passes handlers down to TaskInput, TaskItem |
| Conditional rendering | EmptyState shown only when list is empty |
| `.map()` to render lists | TaskItem rendered for each task |
| Derived state | filtered/sorted lists computed from tasks |
| Lifting state up | All state lives in App, passed down via props |

---

## 🎨 Customising Colors

Open `src/index.css` and edit the `:root` CSS variables:

```css
:root {
  --accent:  #7c6af7;  /* purple — change to any color! */
  --green:   #3ecf8e;  /* completion color */
  --red:     #f76a6a;  /* danger/delete color */
  --bg:      #0f0f13;  /* page background */
}
```

---

Made with ❤️ using React + Vite
