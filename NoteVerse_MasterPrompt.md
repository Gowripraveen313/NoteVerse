# 🧠 NoteVerse — Master Prompt
### NotebookLM-inspired AI Knowledge Platform
**Stack:** MERN | **Animations:** Motion.dev | **Icons:** Lucide React | **UI:** Apple Bento + Tech Dark

---

## 📌 PROJECT OVERVIEW

Build **NoteVerse** — a full-stack, AI-powered knowledge management platform inspired by Google NotebookLM. Users upload documents, take notes, and interact with a free AI assistant that understands their content. The platform features a modern bento-grid UI with Apple-level polish, fluid Motion.dev animations, and Lucide icons throughout.

---

## 🏗️ TECH STACK

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| AI | Google Gemini API (free tier) OR Groq API (free tier, llama3) |
| Animations | Motion.dev (formerly Framer Motion) |
| Icons | Lucide React |
| File Parsing | pdf-parse, mammoth (docx), multer |
| Styling | Tailwind CSS v3 |
| State | Zustand |
| HTTP Client | Axios |

---

## 🎨 UI/UX DESIGN SYSTEM

### Visual Language
- **Theme:** Dark mode first — deep space blacks (`#080808`, `#0f0f0f`) with glass morphism cards
- **Accent:** Electric cyan-blue (`#00D4FF`) with subtle violet undertones (`#7B61FF`)
- **Font:** `Sora` (headings, display) + `JetBrains Mono` (code/AI output) + `Inter` (body — exception allowed for utility text only)
- **Pattern:** Apple Bento Grid — asymmetric card layouts, generous spacing, rounded-2xl corners (16px+)
- **Borders:** Subtle `1px` glass borders with `rgba(255,255,255,0.06)` on dark bg
- **Shadows:** Multi-layer glows matching accent color, no harsh drop shadows
- **Background texture:** Subtle noise grain overlay at 3-5% opacity + radial gradient mesh

### Motion Design Principles (Motion.dev)
```js
// Standard entrance animation
initial={{ opacity: 0, y: 24 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}

// Stagger children
transition={{ staggerChildren: 0.08 }}

// Card hover lift
whileHover={{ y: -4, scale: 1.01 }}
transition={{ type: "spring", stiffness: 300, damping: 20 }}
```

---

## 📁 PROJECT STRUCTURE

```
noteverse/
├── client/                          # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                  # Reusable UI atoms
│   │   │   │   ├── BentoCard.jsx
│   │   │   │   ├── GlassCard.jsx
│   │   │   │   ├── AnimatedButton.jsx
│   │   │   │   ├── Tooltip.jsx
│   │   │   │   └── Badge.jsx
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── TopBar.jsx
│   │   │   │   └── AppShell.jsx
│   │   │   ├── notebook/
│   │   │   │   ├── NotebookCard.jsx
│   │   │   │   ├── NotebookGrid.jsx
│   │   │   │   └── CreateNotebookModal.jsx
│   │   │   ├── editor/
│   │   │   │   ├── NoteEditor.jsx
│   │   │   │   ├── SourcePanel.jsx
│   │   │   │   └── TagInput.jsx
│   │   │   ├── ai/
│   │   │   │   ├── ChatPanel.jsx
│   │   │   │   ├── ChatMessage.jsx
│   │   │   │   ├── StreamingText.jsx
│   │   │   │   └── SuggestionChips.jsx
│   │   │   └── upload/
│   │   │       ├── FileDropzone.jsx
│   │   │       └── SourceItem.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── AuthPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── NotebookView.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── store/
│   │   │   ├── useAuthStore.js
│   │   │   ├── useNotebookStore.js
│   │   │   └── useAIStore.js
│   │   ├── lib/
│   │   │   ├── api.js               # Axios instance
│   │   │   ├── motion.js            # Shared animation variants
│   │   │   └── utils.js
│   │   ├── hooks/
│   │   │   ├── useStreamingAI.js
│   │   │   └── useDebounce.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                          # Node + Express backend
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── notebookController.js
│   │   ├── noteController.js
│   │   ├── sourceController.js
│   │   └── aiController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Notebook.js
│   │   ├── Note.js
│   │   └── Source.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── notebooks.js
│   │   ├── notes.js
│   │   ├── sources.js
│   │   └── ai.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── uploadMiddleware.js
│   │   └── errorHandler.js
│   ├── services/
│   │   ├── aiService.js             # Gemini / Groq integration
│   │   ├── fileParser.js            # PDF, DOCX, TXT parsing
│   │   └── contextBuilder.js        # Build AI context from sources
│   ├── config/
│   │   └── db.js
│   ├── app.js
│   └── server.js
│
└── .env
```

---

## 🗄️ MONGODB SCHEMAS

### User Schema
```js
{
  _id: ObjectId,
  name: String,
  email: { type: String, unique: true },
  password: String (hashed),
  avatar: String (initials-based fallback),
  plan: { type: String, enum: ['free', 'pro'], default: 'free' },
  createdAt: Date
}
```

### Notebook Schema
```js
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  description: String,
  emoji: String,              // User-picked emoji icon
  color: String,              // Accent color hex
  sources: [ObjectId],        // ref: Source
  notes: [ObjectId],          // ref: Note
  tags: [String],
  lastOpenedAt: Date,
  createdAt: Date
}
```

### Source Schema
```js
{
  _id: ObjectId,
  notebookId: ObjectId,
  userId: ObjectId,
  type: { type: String, enum: ['pdf', 'docx', 'txt', 'url', 'text'] },
  name: String,
  rawText: String,            // Extracted plain text
  fileSize: Number,
  wordCount: Number,
  uploadedAt: Date
}
```

### Note Schema
```js
{
  _id: ObjectId,
  notebookId: ObjectId,
  userId: ObjectId,
  title: String,
  content: String,            // Rich text / markdown
  tags: [String],
  isPinned: Boolean,
  color: String,
  aiGenerated: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔌 API ENDPOINTS

### Auth Routes `/api/auth`
```
POST   /register          — Register user
POST   /login             — Login, return JWT
GET    /me                — Get current user (protected)
POST   /logout            — Logout
```

### Notebook Routes `/api/notebooks`
```
GET    /                  — Get all user notebooks
POST   /                  — Create notebook
GET    /:id               — Get single notebook with sources + notes
PUT    /:id               — Update notebook
DELETE /:id               — Delete notebook
```

### Source Routes `/api/sources`
```
POST   /upload            — Upload file (multipart/form-data) → parse → save
POST   /text              — Add raw text/URL content as source
GET    /:notebookId       — Get all sources for notebook
DELETE /:id               — Remove source
```

### Note Routes `/api/notes`
```
GET    /:notebookId       — Get all notes in notebook
POST   /                  — Create note
PUT    /:id               — Update note
DELETE /:id               — Delete note
POST   /:id/pin           — Toggle pin
```

### AI Routes `/api/ai`
```
POST   /chat              — Send message, get AI response (context from sources)
POST   /summarize         — Summarize all sources in notebook
POST   /generate-note     — Generate a note from sources on a topic
POST   /suggest-questions — Return 5 starter questions about the notebook content
```

---

## 🤖 AI SERVICE ARCHITECTURE

### Free AI Options (pick one, make it configurable via ENV)

**Option A — Google Gemini (Recommended)**
```js
// aiService.js
import { GoogleGenerativeAI } from '@google/generative-ai';
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }); // FREE tier
```

**Option B — Groq (Ultra-fast, free)**
```js
import Groq from 'groq-sdk';
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
// Use: llama-3.1-8b-instant (free, very fast)
```

### Context Building Strategy
```js
// contextBuilder.js
export function buildPrompt(userMessage, sources, chatHistory) {
  const sourceContext = sources
    .map(s => `--- SOURCE: ${s.name} ---\n${s.rawText.slice(0, 3000)}`)
    .join('\n\n');

  return `You are NoteVerse AI, an intelligent assistant helping the user understand their documents.
  
SOURCES PROVIDED:
${sourceContext}

CONVERSATION HISTORY:
${chatHistory.slice(-6).map(m => `${m.role}: ${m.content}`).join('\n')}

USER: ${userMessage}

Respond helpfully, citing specific parts of the sources when relevant. Be concise but thorough.`;
}
```

---

## 🖥️ KEY PAGES & COMPONENTS

### 1. Landing Page (`/`)
- **Hero:** Large animated headline with word-by-word reveal using Motion.dev stagger
- **Bento Grid showcase:** 4-5 animated feature cards in asymmetric layout
- **CTA:** "Start for Free" glowing button
- **Features strip:** Icon + text rows with scroll-triggered entrance
- **Tech stack badges:** Logos floating in
- No navbar — full-bleed immersive

### 2. Auth Page (`/auth`)
- Split layout: Left = animated visual/branding, Right = form
- Toggle between Login / Register with layout animation
- Email + password fields with animated focus states
- JWT stored in memory (Zustand) + httpOnly cookie

### 3. Dashboard (`/dashboard`)
- **Top bar:** Search, New Notebook button, user avatar
- **Notebook bento grid:** Cards with emoji, title, source count, last opened
- **Empty state:** Animated illustration + prompt to create first notebook
- **Quick stats:** Notes count, sources count in header bento cards
- Notebooks sortable by recent / alphabetical

### 4. Notebook View (`/notebook/:id`)
Three-panel layout:
```
┌─────────────┬──────────────────────┬──────────────┐
│  Sources    │    Notes Editor      │  AI Chat     │
│  Panel      │    (center)          │  Panel       │
│  (left)     │                      │  (right)     │
└─────────────┴──────────────────────┴──────────────┘
```
- **Sources Panel:** Draggable file list, upload dropzone, source item cards
- **Notes Editor:** Contenteditable / textarea with markdown preview toggle, auto-save with debounce (500ms)
- **AI Chat Panel:** Message thread, streaming text response, suggestion chips, clear history button

### 5. Settings Page (`/settings`)
- Profile card (name, email, avatar)
- API key management (Gemini / Groq toggle)
- Danger zone: Delete account

---

## 🧩 COMPONENT SPECS

### BentoCard.jsx
```jsx
// Reusable card with optional glow, hover animation, and size variants
// Props: size ('1x1'|'2x1'|'1x2'|'2x2'), glowColor, children, onClick
// Uses: motion.div with whileHover lift + border glow transition
```

### ChatPanel.jsx
```jsx
// Right panel for AI interaction
// Features:
// - Message list with user/AI distinction (different alignment + bg)
// - Streaming text effect (typewriter via StreamingText component)
// - SuggestionChips: 3 pre-generated questions, clickable
// - Input bar: textarea + send button (Lucide: SendHorizonal icon)
// - Loading state: animated dots (motion.div with stagger)
```

### FileDropzone.jsx
```jsx
// Drag-and-drop upload zone
// Accepts: .pdf, .docx, .txt
// Shows: file preview list, upload progress bar (animated width transition)
// Lucide icons: Upload, FileText, FilePdf, X
```

### StreamingText.jsx
```jsx
// Renders AI text word by word
// Uses: useEffect to split text and reveal with setTimeout + motion.span
// Each word: initial={{ opacity: 0 }} animate={{ opacity: 1 }}
```

---

## 🔐 AUTH FLOW

```
1. User registers → POST /api/auth/register
2. Server hashes password (bcrypt, 12 rounds), creates User doc
3. Returns JWT (expires 7d) + user data
4. Frontend stores JWT in Zustand (in-memory) + sends as httpOnly cookie
5. Protected routes: authMiddleware verifies Bearer token
6. On refresh: auto-login attempt via /api/auth/me using cookie
```

---

## 📤 FILE UPLOAD FLOW

```
1. User drops/selects file in FileDropzone
2. Frontend: FormData POST to /api/sources/upload with notebookId
3. Backend: multer saves to /uploads/ temp folder
4. fileParser.js extracts raw text:
   - PDF → pdf-parse
   - DOCX → mammoth
   - TXT → fs.readFile
5. Source document created in MongoDB with rawText
6. Temp file deleted
7. Frontend updates source list via Zustand
```

---

## ✨ ANIMATION CHOREOGRAPHY

### Page Transitions
```js
// Shared layout animation between pages using Motion.dev AnimatePresence
// Each page: fade + slide from bottom (y: 20 → 0)
```

### Dashboard Load Sequence
```
1. TopBar slides down (delay: 0)
2. Stats bento cards pop in (stagger: 0.1s each)
3. Notebook grid cards cascade in (stagger: 0.08s)
4. Floating action button bounces in last (delay: 0.5s)
```

### Notebook View
```
1. Three panels slide in from their respective sides
2. Sources list items stagger up
3. Chat panel suggestion chips bounce in
4. Editor placeholder text typewriters in
```

---

## 🎨 TAILWIND CONFIG EXTENSIONS

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'nv-bg': '#080808',
        'nv-surface': '#111111',
        'nv-border': 'rgba(255,255,255,0.06)',
        'nv-accent': '#00D4FF',
        'nv-violet': '#7B61FF',
        'nv-text': '#E8E8E8',
        'nv-muted': '#6B7280',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'bento': '1.25rem',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      }
    }
  }
}
```

---

## 🚀 ENVIRONMENT VARIABLES

```env
# Server
PORT=5000
MONGODB_URI=mongodb://localhost:27017/noteverse
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d

# AI (choose one)
GEMINI_API_KEY=your_gemini_key      # https://aistudio.google.com/
GROQ_API_KEY=your_groq_key          # https://console.groq.com/

# File uploads
MAX_FILE_SIZE=10485760              # 10MB
UPLOAD_PATH=./uploads

# Client
VITE_API_URL=http://localhost:5000/api
```

---

## 📦 DEPENDENCIES

### Client (`client/package.json`)
```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "react-router-dom": "^6.26.0",
    "motion": "^11.0.0",
    "lucide-react": "^0.400.0",
    "zustand": "^4.5.0",
    "axios": "^1.7.0",
    "tailwind-merge": "^2.3.0",
    "clsx": "^2.1.0"
  },
  "devDependencies": {
    "vite": "^5.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

### Server (`server/package.json`)
```json
{
  "dependencies": {
    "express": "^4.19.0",
    "mongoose": "^8.4.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "multer": "^1.4.5",
    "pdf-parse": "^1.1.1",
    "mammoth": "^1.7.2",
    "cors": "^2.8.5",
    "dotenv": "^16.4.0",
    "cookie-parser": "^1.4.6",
    "@google/generative-ai": "^0.15.0",
    "groq-sdk": "^0.5.0",
    "express-async-errors": "^3.1.1"
  }
}
```

---

## 🛠️ BUILD INSTRUCTIONS FOR AI AGENT

When implementing this project, follow this sequence:

### Phase 1 — Backend Foundation
1. Setup Express app with CORS, cookie-parser, error handler
2. Connect MongoDB via Mongoose
3. Implement User model + auth routes (register/login/me)
4. Add JWT middleware
5. Implement Notebook + Note CRUD routes

### Phase 2 — File & AI Services
6. Setup multer for file uploads
7. Implement fileParser.js (PDF + DOCX + TXT)
8. Implement Source model + upload route
9. Integrate Gemini/Groq AI service
10. Build contextBuilder.js and AI chat/summarize routes

### Phase 3 — Frontend Foundation
11. Setup Vite + React + Tailwind + Motion.dev
12. Configure Zustand stores (auth, notebook, AI)
13. Build Axios instance with interceptors
14. Implement auth pages + protected routing

### Phase 4 — Core UI
15. Build AppShell with Sidebar + TopBar
16. Dashboard with NotebookGrid (bento layout)
17. NotebookView three-panel layout
18. FileDropzone + SourcePanel
19. NoteEditor with auto-save

### Phase 5 — AI Chat UI
20. ChatPanel with message thread
21. StreamingText component
22. SuggestionChips from `/api/ai/suggest-questions`
23. Connect all AI routes to frontend

### Phase 6 — Polish
24. Add Motion.dev animations throughout
25. Landing page with hero + bento features
26. Empty states, loading skeletons, error boundaries
27. Mobile responsive adjustments

---

## 🎯 FEATURE CHECKLIST

- [ ] JWT Auth (register, login, persist session)
- [ ] Notebook CRUD with emoji + color picker
- [ ] Multi-source upload (PDF, DOCX, TXT)
- [ ] Source text extraction + storage
- [ ] AI chat grounded in uploaded sources
- [ ] AI note generation on demand
- [ ] AI summarization of all sources
- [ ] Smart question suggestions
- [ ] Note editor with auto-save
- [ ] Pin/tag notes
- [ ] Search notebooks + notes
- [ ] Bento dashboard with stats
- [ ] Dark mode (default)
- [ ] Motion.dev page + component animations
- [ ] Lucide icons throughout
- [ ] Mobile responsive layout
- [ ] Settings page with API key config

---

*NoteVerse — Where knowledge meets intelligence.*
