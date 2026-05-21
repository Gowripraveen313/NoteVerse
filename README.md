# 🧠 NoteVerse — NotebookLM-inspired AI Knowledge Platform

NoteVerse is a full-stack, AI-powered knowledge management platform heavily inspired by Google NotebookLM. Designed for researchers, students, and professionals, NoteVerse allows users to build personalized knowledge bases. By uploading multi-format source materials, users can dynamically extract insights, auto-generate comprehensive summaries, take rich notes, study with AI-generated tools (quizzes, flashcards), and interact with an intelligent AI assistant completely grounded in their custom documentation.

The platform boasts a state-of-the-art **Apple Bento Grid** UI, customized glassmorphic visual treatments, smooth micro-animations using **Motion.dev**, and a robust multi-language localization engine.

---

## 🎨 UI/UX DESIGN SYSTEM & THEME
NoteVerse uses a premium **Tech Dark** first visual layout:
* **Deep Space Aesthetics**: Deep background blacks (`#080808` / `#111111`) coupled with glassmorphic cards utilizing high-contrast, semi-transparent borders `rgba(255,255,255,0.06)`.
* **Vibrant Accent Colors**: Electric Cyan-Blue (`#00D4FF`) with rich violet undertones (`#7B61FF`).
* **Typography Hierarchy**: Sleek `Sora` for headers, `Inter` for robust layout utility, and `JetBrains Mono` for streaming AI outputs or code blocks.
* **Apple Bento Layout**: Asymmetric card designs, generous padding, and responsive spacing.

---

## ✨ CORE FEATURES

- **🔐 Premium JWT Authentication**: Fully secure, cookie-persisted user sessions using JSON Web Tokens (JWT) and `bcrypt` password hashing.
- **📂 Multi-Format Source Uploader**: Seamless drag-and-drop file upload capability with automated server-side text extraction:
  - **PDF Extraction** (via `pdf-parse`)
  - **Word Documents / DOCX** (via `mammoth`)
  - **Plain Text / TXT**
- **🧠 Grounded AI Chat & Smart Suggestion Chips**: Interactive chatbot grounded entirely in your uploaded sources. Ask complex questions, find specific references, and initiate your session using pre-generated contextual suggestion chips.
- **📑 Automated Summaries Tab**: *[Newly Integrated]* Instantly triggers an AI-driven, comprehensive summary of your entire notebook immediately upon uploading a source document. Features a clean, dedicated interface displaying key takeaways and structured notes.
- **✍️ Notes Canvas with Auto-Save**: Fully-featured rich text markdown note editor supporting real-time debounce-save (500ms delay to prevent server strain), tagging, and note pinning.
- **🎓 AI-Driven Study Suites**:
  - **Flashcard Decks**: Automatically generated interactive flashcard sets with flip-animations.
  - **Quizzes**: Contextually relevant multiple-choice interactive quizzes to test understanding.
  - **Study Guides**: Full, structured study syllabus generated dynamically from your source material.
- **🌎 Full Interface Localization**: Accessible global support translated dynamically across 8 distinct languages:
  - 🇺🇸 English, 🇫🇷 French, 🇮🇳 Hindi, 🦁 Kannada, 🌴 Malayalam, 🪷 Tamil, 🐘 Telugu, and 🇨🇳 Chinese (Simplified).

---

## 🏗️ SYSTEM ARCHITECTURE & FLOW

The diagram below represents how NoteVerse processes your files and powers the AI grounding experience:

```mermaid
sequenceDiagram
    autonumber
    actor User as User Browser
    participant Server as Express API Server
    participant DB as MongoDB Database
    participant AI as Gemini 1.5 Flash API

    User->>Server: Upload document (PDF/DOCX/TXT)
    Note over Server: Multer handles file upload & passes to fileParser
    Server->>Server: Parse raw text (pdf-parse / mammoth)
    Server->>DB: Save extracted text in Source Schema
    Server->>AI: Trigger auto-summarization on new source context
    AI-->>Server: Return comprehensive source summary
    Server->>DB: Update Notebook state with new Summary
    Server-->>User: Refresh UI (Update sources & update Summaries tab)
    
    User->>Server: Send message in AI Chat Panel
    Server->>DB: Retrieve all notebook source contents
    Server->>Server: Build context-grounded Prompt (contextBuilder)
    Server->>AI: Send prompt with historical chat context
    AI-->>Server: Stream / return grounded response
    Server-->>User: Render streamed AI response to Chat Panel
```

---

## 🛠️ TECH STACK

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | React 19 + Vite (Modern, ultra-fast module bundler) |
| **Backend Framework** | Node.js + Express.js (Restful API design) |
| **Database** | MongoDB + Mongoose ODM (Scalable document storage) |
| **AI Integration** | Google Generative AI (Gemini 1.5 Flash API) & Groq SDK |
| **State Management** | Zustand (Lightweight, robust global client store) |
| **Styling & Theme** | Tailwind CSS v4 (Modern, high-performance CSS compilation) |
| **Animations** | Motion.dev (Fluid entrance sequences, spring triggers, transitions) |
| **Localization** | i18next & react-i18next (Multi-language string mapping) |
| **HTTP Client** | Axios (Custom configured instance with interceptors) |
| **Icons** | Lucide React (Sleek vector icon sets) |

---

## 📁 FOLDER STRUCTURE

```
college-project/
├── client/                          # React + Vite frontend application
│   ├── public/                      # Static assets & SVGs
│   ├── src/
│   │   ├── assets/                  # Shared images & styling files
│   │   ├── components/
│   │   │   ├── ai/                  # AI Chat panel, streaming displays
│   │   │   ├── editor/              # Rich-text note editor
│   │   │   ├── layout/              # Sidebar, TopBar, AppShell layout
│   │   │   ├── notebook/            # Notebook grids & modals
│   │   │   ├── study/               # Flashcards, Quizzes, Study guides, Summaries
│   │   │   ├── ui/                  # Reusable Bento grid components
│   │   │   └── upload/              # File dropzones & file list
│   │   ├── lib/                     # Axios clients & animation configuration
│   │   ├── locales/                 # i18n JSON translations (en, fr, hi, zh, etc.)
│   │   ├── pages/                   # Main views (Landing, Auth, Dashboard, Settings)
│   │   ├── store/                   # Zustand state stores (auth, notebook, AI)
│   │   ├── App.jsx                  # Root React routing and layout orchestration
│   │   ├── index.css                # Global stylesheet containing core design rules
│   │   ├── main.jsx                 # Entrypoint
│   │   └── i18n.js                  # Internationalization routing setup
│   ├── package.json
│   └── vite.config.js
│
├── server/                          # Node.js + Express backend service
│   ├── config/                      # Mongoose Database connection setups
│   ├── controllers/                 # Request & response logic per entity
│   ├── middleware/                  # Route protection, file uploads, error handlers
│   ├── models/                      # MongoDB Schemas (User, Notebook, Source, Note)
│   ├── routes/                      # RESTful router tables
│   ├── services/                    # Text parsing, context builder, Gemini integration
│   ├── app.js                       # Express app initial setup
│   ├── server.js                    # Web server entrypoint
│   └── package.json
```

---

## 🔌 API ENDPOINTS REFERENCE

### 🔐 Authentication (`/api/auth`)
* `POST /register` — Register a new account.
* `POST /login` — Authenticate credentials & return JWT.
* `GET /me` — Fetch currently authenticated user profiles (protected).
* `POST /logout` — Clear auth tokens.

### 📚 Notebooks (`/api/notebooks`)
* `GET /` — Fetch all notebooks owned by the user.
* `POST /` — Create a new notebook with title, emoji, and color keys.
* `GET /:id` — Load detailed notebook metadata (sources, notes, summary data).
* `PUT /:id` — Update notebook parameters.
* `DELETE /:id` — Remove notebook and cascade-delete child files.

### 📥 Sources (`/api/sources`)
* `POST /upload` — Secure file upload endpoint (Multipart data) -> triggers parser and database saving.
* `POST /text` — Inject manual text contents or web URLs as sources.
* `GET /:notebookId` — Fetch all source materials for a specific notebook.
* `DELETE /:id` — Delete source document from database and trigger cleanup.

### 📝 Notes Canvas (`/api/notes`)
* `GET /:notebookId` — Pull all notes tied to a notebook.
* `POST /` — Save a new note (both standard & AI-generated).
* `PUT /:id` — Update note content (auto-save debounced).
* `DELETE /:id` — Remove note.
* `POST /:id/pin` — Toggle pinned status to pin to dashboard top views.

### 🤖 AI Engine & Tools (`/api/ai`)
* `POST /chat` — Send prompt, return contextually-grounded message stream.
* `POST /summarize` — Generates custom summaries for all combined sources.
* `POST /generate-note` — Generates a beautifully formatted note from sources on a specific topic.
* `POST /suggest-questions` — Returns 5 custom suggestion starter questions based on notebook materials.

---

## 🚀 INSTALLATION & SETUP GUIDE

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher recommended) and [MongoDB](https://www.mongodb.com/) installed locally.

### Step 1: Clone and Navigate
```bash
git clone https://github.com/Gowripraveen313/NoteVerse.git
cd NoteVerse
```

### Step 2: Configure Backend Server
1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install server dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `server/` directory and populate it with your environment variables:
   ```env
   # Server Details
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/noteverse
   JWT_SECRET=your_super_secret_key_here
   JWT_EXPIRE=7d

   # File Upload Limits
   MAX_FILE_SIZE=10485760 # 10MB
   UPLOAD_PATH=./uploads

   # Client Connection
   VITE_API_URL=http://localhost:5000/api

   # AI Integration API Key
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```
4. Start the backend developer environment:
   ```bash
   npm run dev
   ```

### Step 3: Configure Frontend Client
1. Open a new terminal window and navigate to the client folder:
   ```bash
   cd client
   ```
2. Install client dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `client/` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Run the frontend build / developer server:
   ```bash
   npm run dev
   ```

---

## 🎨 ANIMATION PRESETS (Motion.dev)

NoteVerse uses customized structural variants to animate items on hover and entrance:
```javascript
// Beautiful Spring layout pop
export const springPop = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { type: "spring", stiffness: 350, damping: 25 }
};

// Bento grid cards entrance stagger
export const containerStagger = {
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
};
```

---

## 📜 LICENSE
Distributed under the ISC License. See `LICENSE` for more information.

---
*NoteVerse — Where knowledge meets intelligence.*
