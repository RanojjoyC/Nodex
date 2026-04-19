# Nodex — Code Walkthrough & Viva Preparation Guide

This document explains the **Nodex** React (Vite) study tracker: file-by-file behavior, React hooks, props, **localStorage** placement, core concepts (**useState**, **useEffect**), and extensive **question–answer** material for oral exams.

---

## Table of contents

1. [Project structure overview](#1-project-structure-overview)
2. [File-by-file code explanation](#2-file-by-file-code-explanation)
3. [Hooks used in the project](#3-hooks-used-in-the-project)
4. [Props (component interfaces)](#4-props-component-interfaces)
5. [Where localStorage is implemented](#5-where-localstorage-is-implemented)
6. [useState and useEffect (concepts)](#6-usestate-and-useeffect-concepts)
7. [Viva Q&A — concepts](#7-viva-qa--concepts)
8. [Viva Q&A — this codebase](#8-viva-qa--this-codebase)
9. [Practice questions (self-test)](#9-practice-questions-self-test)

---

## 1. Project structure overview

| Path | Role |
|------|------|
| `main.jsx` | React 19 entry: mounts `<App />` into `#root`, enables `StrictMode`, imports global CSS. |
| `App.jsx` | Wraps app in `StudyProvider`, `BrowserRouter`, defines routes and top navigation. |
| `context/StudyContext.jsx` | **Global state**: subjects, topics, tasks; CRUD helpers; **`useStudy`**; **localStorage** read/write. |
| `hooks/useTasks.js` | Thin wrapper: task list + `toggleTask` on top of `useStudy`. |
| `hooks/useSubjects.js` | Subjects + `getTopicsForSubject`. |
| `hooks/useProgress.js` | Derived stats from tasks/topics (counts, percent). |
| `hooks/useDebounce.js` | Debounces a value for search (delays updates). |
| `pages/*.jsx` | Screen components: Dashboard, Subjects, Tasks, Revision, AITools. |
| `components/*.jsx` | Reusable UI: TaskCard, SubjectCard, SearchBar, ProgressChart, RevisionList. |
| `utils/helpers.js` | Pure functions + maps: dates, overdue, Tailwind class maps. |
| `services/aiService.js` | HTTP call to Groq OpenAI-compatible API (`askAI`). |
| `index.css` | Tailwind / global styles. |

---

## 2. File-by-file code explanation

### `src/main.jsx`

- Imports `createRoot` from `react-dom/client`.
- Selects `document.getElementById('root')` and renders `<StrictMode><App /></StrictMode>`.
- **StrictMode** helps catch unsafe patterns in development (double-invoking some effects intentionally).

### `src/App.jsx`

- **`StudyProvider`** wraps the entire UI so any child can call `useStudy()`.
- **`BrowserRouter`** enables client-side routing (URLs like `/tasks` without full page reload).
- **`navLinks`** maps paths to labels and Lucide icons; **`NavLink`** highlights the active route via `isActive`.
- **`Routes` / `Route`**: `/` redirects to `/dashboard`; each path renders one page component.
- **`ToastContainer`**: global toast notifications (theme dark, bottom-right).

### `src/context/StudyContext.jsx`

- **`createContext`** builds an empty context; **`useStudy`** returns **`useContext(StudyContext)`**.
- **`initSubjects`, `initTopics`, `initTasks`**: default seed data when nothing is stored.
- **`readStored()`**: safely reads **`localStorage`**, parses JSON, validates arrays; returns `null` if invalid.
- **`StudyProvider`**:
  - **`useState`** for `subjects`, `topics`, `tasks` — initial value is **`stored?.… ?? init…`** so first load restores saved data.
  - **`useEffect`**: whenever `subjects`, `topics`, or `tasks` change, **`localStorage.setItem`** saves a JSON snapshot (see [§5](#5-where-localstorage-is-implemented)).
  - **Mutators**: `addSubject`, `deleteSubject` (also removes topics for that subject), `addTopic`, `updateTopic`, `deleteTopic`, `addTask`, `updateTask`, `deleteTask`. New IDs use **`Date.now().toString()`**.
- **`Provider value`**: object exposing all state slices and functions to descendants.

### `src/hooks/useTasks.js`

- Reads `tasks`, `addTask`, `updateTask`, `deleteTask` from **`useStudy()`**.
- **`toggleTask(id)`**: finds task, flips status between **Completed** and **Pending**, calls **`updateTask`**.

### `src/hooks/useSubjects.js`

- Exposes **`subjects`**, **`addSubject`**, **`deleteSubject`**, and **`getTopicsForSubject(id)`** which **`filter`s** topics by `subjectId`.

### `src/hooks/useProgress.js`

- Computes **total** tasks, **completed**, **pending**, **overdue** (not completed and deadline before today), **revision** count (topics with status **Needs Revision**), and **percent** completion.

### `src/hooks/useDebounce.js`

- Holds **`debounced`** copy of **`value`** in **`useState`**.
- **`useEffect`**: on `value` or `delay` change, starts a **`setTimeout`**; cleanup **`clearTimeout`** prevents stale updates when the user types quickly.

### `src/utils/helpers.js`

- **`formatDate`**: ISO string → readable string via **date-fns** `format` / `parseISO`.
- **`isOverdue`**: false if completed; else compares today to deadline with **`isPast`**.
- **`priorityColor`, `statusColor`, `subjectColorMap`**: Tailwind class strings keyed by enums.

### `src/pages/Dashboard.jsx`

- Uses **`useProgress()`** for headline numbers and completion **percent**.
- Renders stat cards, a progress bar, **`ProgressChart`**, and **`RevisionList`**.

### `src/pages/Subjects.jsx`

- **`useSubjects()`** + **`useStudy()`** for `addTopic`, `topics`, etc.
- **Local `useState`**: search text, toggles for forms, `subForm`, `topForm`.
- **`useDebounce(search)`** for filtering subject names (reduces work while typing).
- Forms call **`addSubject` / `addTopic`**; delete uses **`deleteSubject`** + toast.

### `src/pages/Tasks.jsx`

- **`useTasks()`** for tasks and toggling; **`useStudy()`** for subjects/topics for dropdowns.
- **Tabs** (`All`, `Pending`, etc.) and filters narrow the list; **`isOverdue`** from helpers for **Overdue** tab.
- Passes **`task`**, **`subjectName`**, **`onToggle`**, **`onDelete`** into **`TaskCard`**.

### `src/pages/Revision.jsx`

- Lists **all** topics with a status **`<select>`** bound to **`updateTopic`**.
- Buttons for “Plan Revision” / “Done” adjust status; **`addDays` / `format`** for suggested date banner.
- *Note:* `useState` is imported but not used in this file (harmless; could be removed for cleanliness).

### `src/pages/AITools.jsx`

- **`useState`** for selected tool, topic id, custom text, API response, loading.
- **`askAI`** from **`aiService.js`** with a prompt built from **`TOOLS`** definitions.
- Topic picker uses **`<optgroup>`** per subject.

### `src/components/TaskCard.jsx`

- Presentational: shows title, subject name, priority/status badges, deadline, overdue styling, toggle and delete callbacks.

### `src/components/SubjectCard.jsx`

- Shows subject header, delete, topic progress bar, list of topics with status chips.

### `src/components/SearchBar.jsx`

- Controlled input: **`value`** and **`onChange`** from parent; optional **`placeholder`**.

### `src/components/ProgressChart.jsx`

- **`useStudy()`** for data; builds **Recharts** `BarChart` per subject (total vs completed tasks).

### `src/components/RevisionList.jsx`

- Filters topics where **`status === 'Needs Revision'`** and lists them with subject name.

### `src/services/aiService.js`

- **`axios.post`** to Groq chat completions API; returns assistant message text.
- **Security note for viva:** API keys should live in **environment variables** (e.g. `import.meta.env.VITE_…`), not committed in source code.

### `src/index.css`

- Global styles (Tailwind layers / utilities as configured in the project).

---

## 3. Hooks used in the project

| Hook | Where | Purpose |
|------|--------|---------|
| **`useState`** | `StudyContext`, Subjects, Tasks, Revision, AITools, `useDebounce` | Hold mutable UI or domain state. |
| **`useEffect`** | `StudyContext`, `useDebounce` | Side effects: persist to **localStorage**; debounce timer. |
| **`useContext`** | `useStudy` (in `StudyContext.jsx`) | Read nearest **`StudyProvider`** value without prop drilling. |
| **`useStudy`** | Custom (wrapper around `useContext`) | Access global study data everywhere. |
| **`useTasks` / `useSubjects` / `useProgress`** | Custom | Domain-specific selectors/helpers on top of **`useStudy`**. |
| **`useDebounce`** | Custom | Delay propagating fast-changing values (search). |

**React Router** (not React core hooks, but important): **`BrowserRouter`**, **`Routes`**, **`Route`**, **`NavLink`**, **`Navigate`** — routing and active link styling.

---

## 4. Props (component interfaces)

| Component | Props | Meaning |
|-----------|--------|---------|
| **`StudyProvider`** | `children` | React tree to wrap with context. |
| **`SearchBar`** | `value`, `onChange`, `placeholder?` | Controlled search field. |
| **`TaskCard`** | `task`, `subjectName`, `onToggle`, `onDelete` | Task object + display name + callbacks. |
| **`SubjectCard`** | `subject`, `topics`, `onDelete` | Subject object, its topics array, delete handler. |

Pages mostly compose these; data often comes from context rather than props from `App`.

---

## 5. Where localStorage is implemented

**Single place:** `src/context/StudyContext.jsx`.

1. **Read (hydrate initial state)**  
   - Function **`readStored()`** calls **`localStorage.getItem('nodex-study-v1')`**, **`JSON.parse`**, validates **`subjects` / `topics` / `tasks`** are arrays.  
   - Module-level **`const stored = readStored()`** runs when the module loads in the browser.  
   - **`useState(stored?.subjects ?? initSubjects)`** (and same for topics/tasks) seeds React state.

2. **Write (persist on change)**  
   - **`useEffect`** with dependency array **`[subjects, topics, tasks]`**.  
   - Inside: **`localStorage.setItem('nodex-study-v1', JSON.stringify({ subjects, topics, tasks }))`** in a **try/catch** (handles quota / private mode errors).

**Why here?** All CRUD paths update these three state arrays in the provider, so one effect keeps the browser storage in sync—no duplicate saves in every page.

---

## 6. useState and useEffect (concepts)

### useState

- Returns **`[state, setState]`**.  
- Updates trigger a **re-render** of the component (and children, as needed).  
- **Functional updates** `setX(prev => …)` are preferred when the new value depends on the old one (avoids stale closures).  
- Initial state can be a **function** `useState(() => expensiveRead())` so the initializer runs only once.

### useEffect

- Runs **after** the browser paints the update (asynchronously after render).  
- Signature: **`useEffect(setup, deps?)`**.  
- If **`deps`** are omitted, the effect runs **every** render (usually wrong).  
- If **`deps`** is **`[]`**, it runs **once** on mount.  
- If **`deps`** is **`[a, b]`**, it runs on mount and whenever **`a`** or **`b`** changes.  
- The **cleanup** function (return value of the setup) runs before the next effect run and on unmount—used in **`useDebounce`** to **`clearTimeout`**.

---

## 7. Viva Q&A — concepts

**Q1. What is React “state”?**  
**A.** Data that belongs to a component (or context) and, when updated, causes the UI to re-render to reflect the new value.

**Q2. What is the difference between props and state?**  
**A.** Props are inputs from a parent (read-only to the child). State is owned by the component (or provider) and updated with setters.

**Q3. What is lifting state up?**  
**A.** Moving shared state to a common ancestor so siblings can read/update it via props or context.

**Q4. What is React Context used for?**  
**A.** Avoiding “prop drilling” by providing a value from a provider to any nested consumer via **`useContext`**.

**Q5. What is client-side routing?**  
**A.** Changing the URL and rendered view in JavaScript without requesting a new HTML page from the server.

**Q6. What is a controlled input?**  
**A.** An input whose **`value`** is bound to React state and **`onChange`** updates that state—single source of truth.

**Q7. What is debouncing?**  
**A.** Delaying an action until input stops changing for a set time—here, stabilizing search text before filtering.

**Q8. What is localStorage?**  
**A.** Browser key–value storage (strings only), roughly ~5MB per origin, persists until cleared.

**Q9. Why JSON.stringify for localStorage?**  
**A.** **`localStorage`** only stores strings; objects must be serialized and parsed on read.

**Q10. What are side effects?**  
**A.** Operations outside pure render logic: timers, subscriptions, network, DOM APIs, **localStorage**—typically in **`useEffect`**.

---

## 8. Viva Q&A — this codebase

**Q1. Where is the global study data stored in memory?**  
**A.** In **`StudyProvider`** state: **`subjects`**, **`topics`**, **`tasks`**.

**Q2. How does a page access subjects without receiving them as props from `App`?**  
**A.** By calling **`useStudy()`** (or **`useSubjects`**, **`useTasks`**, etc.) inside a component that is a descendant of **`StudyProvider`**.

**Q3. Why does deleting a subject also filter topics?**  
**A.** **`deleteSubject`** calls **`setTopics(prev => prev.filter(…))`** so no orphan topics reference a removed subject.

**Q4. How are new IDs generated for new entities?**  
**A.** **`Date.now().toString()`** when adding subjects, topics, or tasks.

**Q5. Why is **`useEffect`** used with **`[subjects, topics, tasks]`** in `StudyContext`?**  
**A.** To persist the latest snapshot whenever any of the three arrays changes.

**Q6. Could you persist on every button click instead?**  
**A.** Yes, but centralizing in one effect avoids missing a code path and keeps pages simpler.

**Q7. What does `useDebounce` return?**  
**A.** A **`debounced`** value that lags behind **`value`** by **`delay`** ms, reducing filter churn while typing.

**Q8. What library draws the dashboard chart?**  
**A.** **Recharts** (`BarChart`, `Bar`, etc.).

**Q9. How does `toggleTask` know the next status?**  
**A.** It reads the current task from **`tasks`**, toggles between **Completed** and **Pending**, calls **`updateTask(id, { status })`**.

**Q10. What happens on first visit with empty localStorage?**  
**A.** **`readStored()`** returns **`null`**; **`useState`** falls back to **`initSubjects`**, **`initTopics`**, **`initTasks`**.

---

## 9. Practice questions (self-test)

### Hooks

1. Name every **built-in** React hook used in `StudyContext.jsx`.  
2. Why might **`useDebounce`** return a cleanup function from **`useEffect`**?  
3. What would happen if **`useStudy`** were called **outside** **`StudyProvider`**?  
4. When does the **`useEffect`** in **`StudyContext`** run relative to the first paint after a task is added?

### Props

5. List the props of **`TaskCard`** and say whether each is data or a function.  
6. Why does **`SearchBar`** use both **`value`** and **`onChange`**?

### localStorage

7. What is the exact storage key string used in this project?  
8. What three keys exist **inside** the JSON object saved to localStorage?  
9. Why is **`typeof window === 'undefined'`** checked in **`readStored`**?

### useState / useEffect

10. Difference between **`useState(expensive())`** and **`useState(() => expensive())`** when **`expensive()`** is costly.  
11. If **`useEffect`** had **no** dependency array, how often would it run?  
12. Why wrap **`localStorage.setItem`** in **try/catch**?

### Code reading

13. Trace the data flow when the user clicks complete on a task in **`TaskCard`**.  
14. How does **`ProgressChart`** associate a task with a subject?  
15. What is the purpose of **`StrictMode`** in **`main.jsx`**?

### Answers (short key)

1. **`useState`**, **`useEffect`**, **`useContext`** (plus custom **`useStudy`** uses **`useContext`**).  
2. To **clear the previous timer** so only the latest timeout fires.  
3. **`useContext`** returns **`undefined`** (default from **`createContext()`**) with no provider—accessing **`undefined.subjects`** etc. throws or breaks; **`StudyProvider`** must wrap the tree (as in **`App.jsx`**).  
4. After React commits the DOM update for the new state; then the effect runs and writes storage.  
5. **`task`** (object), **`subjectName`** (string), **`onToggle`**, **`onDelete`** (functions).  
6. **Controlled component** pattern: parent owns state; child notifies changes via **`onChange`**.  
7. **`nodex-study-v1`**.  
8. **`subjects`**, **`topics`**, **`tasks`**.  
9. **SSR / safety**: `localStorage` is not available on the server.  
10. **`useState(expensive())`** runs **`expensive()` on every render** (wasteful), though only the first result is used as initial state. **`useState(() => expensive())`** uses a **lazy initializer**: **`expensive()` runs only once** on mount.  
11. **After every render** (every time the component re-renders).  
12. **QuotaExceededError**, private browsing quirks, or serialization issues—avoid crashing the app.  
13. **`onToggle(task.id)`** → **`toggleTask`** in **`useTasks`** → **`updateTask`** in context → state update → re-render → **`useEffect`** saves.  
14. **`tasks.filter(t => t.subject === subject.id)`** — task’s **`subject`** field stores subject id.  
15. Extra **development checks** and highlighting unsafe lifecycles; double-invokes effects in dev to surface bugs.

---

## Suggested oral-exam “deep” follow-ups

- Compare **Context** vs **Redux** vs **URL state** for this app.  
- How would you **sync two tabs** ( **`storage` event** )?  
- How would you **migrate** localStorage when the data shape changes (versioning—already hinted by key **`nodex-study-v1`**)?  
- **Security** of API keys: use **`.env`**, never commit secrets.

---

*End of guide. Good luck with your viva.*
