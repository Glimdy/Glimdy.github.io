/* ═══════════════════════════════════════════════════════════════
   Project data, shared by the home page cards and project.html.
   To add a project: copy an entry, give it a new id, and add a card
   with data-project="<id>" to index.html (or it appears only on
   project.html?id=<id>).
   ═══════════════════════════════════════════════════════════════ */
window.PROJECTS = [
  {
    id: "pennypair",
    name: "PennyPair",
    color: "#E2895C",
    year: "2026",
    kind: "Full-stack web app",
    role: "Design, front end, back end, deployment",
    oneLiner: "Shared expenses for couples and small groups: who paid, who it was for, and who owes whom.",
    live: "https://pennypair.vercel.app",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Motion", "Supabase", "PostgreSQL", "Gemini", "Web Push", "Vercel"],
    image: "assets/img/pp-desktop-light.webp",
    imageAlt: "PennyPair on desktop: a London weekend group, owed 149.64 euros, with three suggested payments and a spending breakdown",
    facts: [["Split types", "5"], ["Currencies", "ECB daily rates"], ["Sync", "Real-time"], ["Install", "PWA, no store"]],
    sections: [
      ["The problem", "Splitting costs fairly gets messy quickly: a trip paid in pounds, a bill only one person covered, rent that repeats every month, a supermarket receipt where only some items were shared. Most apps handle one of these well. I wanted one that handled all of them without making people think."],
      ["What it does", [
        "Groups of any size, joined by an invite link with Google sign-in, or with name-only members for people who will never install anything.",
        "Equal, exact, percentage, share and item-by-item splits. A photo of a receipt is read by Gemini, which lists and translates the items so each one can be assigned.",
        "Foreign currencies converted at the European Central Bank rate for that day, and still editable.",
        "Repeating expenses: fixed ones post themselves, varying bills ask for the amount when they are due.",
        "Live sync between everyone in a group, an activity feed, push notifications and undo for every action.",
        "Insights per group and across groups, search, filters and CSV export. Light and dark modes, installable on phones.",
      ]],
      ["How it is built", "Next.js 16 with the App Router and React 19 on the front end, styled with Tailwind CSS 4 and animated with Motion. Supabase provides Postgres, Google sign-in and real-time updates. Row-level security means the database itself only returns groups a person belongs to. Joining by invite and posting repeating expenses run as SQL functions. A daily Vercel Cron job posts due expenses and sends Web Push notifications."],
      ["Decisions that mattered", [
        "Money is stored as integer cents in the group's currency, never as floating-point numbers.",
        "Each expense stores its final per-person shares, which always add up exactly to the amount. Balances are then a plain sum, so there is no rounding drift between screens.",
        "Settling up is simplified to the fewest possible payments, so a four-person trip ends with three transfers rather than a tangle.",
        "Without database keys the app runs in a demo mode with sample data kept in the browser, which made it fast to design and test every screen.",
      ]],
    ],
  },
  {
    id: "gradus",
    name: "Gradus",
    color: "#2BB3A3",
    year: "2026",
    kind: "Web app with an AI assistant",
    role: "Everything, for my own Master's search",
    oneLiner: "A university application tracker I built to organise my own Master's search across countries.",
    live: "https://glimdy.github.io/Gradus/",
    stack: ["React 18", "Vite", "Firebase Auth", "Cloud Firestore", "Leaflet", "Recharts", "Claude & Gemini APIs", "Google Calendar API"],
    visual: "gradus",
    facts: [["Views", "Map, table, dashboard"], ["AI", "Claude or Gemini"], ["Deadlines", "Google Calendar"], ["Data", "CSV in and out"]],
    sections: [
      ["Why I built it", "Applying for Master's programmes in several countries meant juggling dozens of deadlines, fees in different currencies and document lists, spread across university pages. A spreadsheet stopped being enough, so I built the tool I wanted."],
      ["What it does", [
        "Dashboard, map and table views of every programme, filtered by the degree levels you are applying for.",
        "Paste a programme's link and an AI assistant (Claude or Gemini, using your own key) fills in the form: dates, fees, language requirements, campus address.",
        "Tuition converted into one currency at the ECB reference rate, with the original kept in the notes.",
        "Every deadline pushed to Google Calendar as an all-day event with reminders a week and a day before.",
        "A documents checklist per application, CSV import and export, and full JSON export.",
      ]],
      ["Getting AI output I could trust", [
        "The model is told to report only what a source states and to return null for anything it cannot confirm. A wrong deadline is worse than an empty field.",
        "Responses must be one strict JSON object, validated before anything is saved.",
        "Gemini's free models are often briefly overloaded, so the app retries across several models automatically.",
        "Campus addresses are looked up on OpenStreetMap without AI, and used only when the result is in the stated city.",
      ]],
    ],
  },
  {
    id: "fileforge",
    name: "FileForge",
    color: "#FF7A2F",
    year: "2026",
    kind: "Browser-based tool",
    role: "Everything",
    oneLiner: "Converts images, documents, audio, video and data files inside the browser tab. Nothing is uploaded.",
    live: "https://glimdy.github.io/FileForge/",
    stack: ["JavaScript", "FFmpeg.wasm", "pdf.js", "JSZip", "Web Workers"],
    image: "assets/img/ff-desktop-dark.webp",
    imageAlt: "FileForge home page: convert files without uploading them, with a HEIC to JPG example and a drop zone",
    facts: [["Categories", "6"], ["Uploads", "None"], ["Video engine", "31 MB, once"], ["Backend", "None"]],
    sections: [
      ["The idea", "Online converters ask you to upload private photos and documents to someone else's server. Modern browsers are powerful enough to do the conversion themselves, so FileForge does everything locally."],
      ["What it does", [
        "Images (PNG, JPG, WebP, AVIF, HEIC and more), documents (PDF, DOCX, Markdown, HTML, TXT), audio, video, data and archives.",
        "Drop several files or paste from the clipboard, then convert them all at once.",
        "Audio and video use FFmpeg compiled to WebAssembly, downloaded once (31 MB) and cached.",
      ]],
      ["What I learned", "Running heavy work in the browser means keeping the interface responsive while it happens. The large converter only loads when a file needs it, and everything else stays light enough to open instantly."],
    ],
  },
  {
    id: "eurocontrol",
    name: "Document Q&A at EUROCONTROL",
    short: "EUROCONTROL RAG",
    color: "#5B8CFF",
    year: "2026",
    kind: "Internship project · AI/Data Science Trainee",
    role: "Design and build of the full pipeline",
    oneLiner: "A retrieval-augmented generation (RAG) pipeline that answers questions from technical documents with local language models.",
    stack: ["Python", "Ollama", "Tesseract OCR", "Pandas", "GeoPandas", "Shapely", "DuckDB", "Streamlit", "Linux"],
    visual: "rag",
    note: "Internal work: there is no public code or screenshots, so this page describes the approach.",
    facts: [["Where", "Paris, Jul to Sep 2026"], ["Models", "Local, via Ollama"], ["Input", "PDFs, scans, diagrams"], ["Ran on", "Remote Linux machines"]],
    sections: [
      ["The task", "EUROCONTROL works with large amounts of technical documentation about air traffic management. The goal was an assistant that answers questions from those documents accurately, using models that run locally rather than an external service."],
      ["How it works", [
        "Ingestion: documents are collected and their text extracted. Scanned pages and diagrams go through Tesseract OCR first.",
        "Retrieval: the text is split into passages, and the passages most relevant to a question are found first.",
        "Generation: a local LLM, served with Ollama, answers using only those passages, so answers stay grounded in the documents.",
        "Everything ran in Python on remote Linux machines, worked on over SSH.",
      ]],
      ["Alongside it", "I also built Python tools and Streamlit apps for analysing aircraft trajectories and other geospatial aviation data with Pandas, GeoPandas, Shapely and DuckDB."],
    ],
  },
  {
    id: "satisplanner",
    name: "SatisPlanner",
    color: "#F5A524",
    year: "2026",
    kind: "Planning tool for a factory game",
    role: "Everything",
    oneLiner: "A factory planner for the game Satisfactory: lay out machines, connect belts and see production rates update live.",
    stack: ["React 19", "TypeScript", "React Flow", "Zustand", "Vite"],
    visual: "satis",
    note: "Runs locally for now; not yet published online.",
    facts: [["Data", "Game 1.2 recipes"], ["Sharing", "Codes that fit in Discord"], ["Storage", "Local, exportable"], ["Scale", "Real in-game sizes"]],
    sections: [
      ["What it does", [
        "Drag machines onto a grid drawn at real in-game size, then drag belts between ports.",
        "Every machine shows its input against what it needs (fed, surplus or short) and belts turn red when over capacity.",
        "Power planning: generators with real fuels and water use, and a one-click fix that adds the generators a plan is missing.",
        "Build cost broken down into parts and raw resources, minus what is already in the player's inventory.",
        "Plans shared as compact text codes; plans up to about 50 blocks fit in one Discord message.",
      ]],
      ["What it taught me", "It is a small simulation: rates flow through a graph of machines, splitters and mergers, and every change has to update the whole plan instantly. Keeping that fast and correct shaped how the state is stored."],
    ],
  },
  {
    id: "playus",
    name: "Playus",
    color: "#7FA7FF",
    year: "2026",
    kind: "Desktop app",
    role: "Everything",
    oneLiner: "A music and video player for Windows that remembers exactly where you left off in every file.",
    stack: ["Electron", "JavaScript", "HTML", "CSS"],
    visual: "playus",
    facts: [["Formats", "13 audio and video"], ["Saves", "Every few seconds"], ["Controls", "Keyboard-first"], ["Ships as", "Windows installer"]],
    sections: [
      ["What it does", [
        "Saves your position in every file every few seconds, on pause and on close, and resumes there next time.",
        "Opening a folder queues every media file in it, in natural order (2 before 10), and jumps back to the one you were on.",
        "Launching the app restores your last playlist, paused at the exact second you stopped.",
        "Light, dark or system theme, fullscreen with controls that hide, speed control and media keys.",
      ]],
      ["Details I cared about", "Files the built-in decoders cannot play are detected and skipped instead of failing silently, and every action has a keyboard shortcut."],
    ],
  },
];

/* Hand-drawn interface visuals for projects without screenshots. */
window.VISUALS = {
  gradus: `
<div class="viz viz-gradus" aria-hidden="true">
  <div class="vg-next">
    <small>Next deadline</small>
    <strong>12<span> days</span></strong>
    <p>MSc Artificial Intelligence<br><i>Amsterdam · 15 Jan</i></p>
    <div class="vg-docs"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i></div>
    <small>Documents 4 of 6</small>
  </div>
  <div class="vg-list">
    <div class="vg-months"><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><b style="--x:.32"></b><b style="--x:.48"></b><b style="--x:.55"></b><b style="--x:.71"></b><b class="hot" style="--x:.22"></b></div>
    <div class="vg-row"><span><b>MSc Artificial Intelligence</b><i>Netherlands</i></span><em class="due">12 days</em></div>
    <div class="vg-row"><span><b>MSc Data Science</b><i>Sweden</i></span><em>Submitted</em></div>
    <div class="vg-row"><span><b>MSc Machine Learning</b><i>Germany</i></span><em>Docs 4/6</em></div>
  </div>
</div>`,
  satis: `
<div class="viz viz-satis" aria-hidden="true">
  <svg viewBox="0 0 340 200">
    <defs><pattern id="sp-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" class="sp-gl"/></pattern></defs>
    <rect width="340" height="200" fill="url(#sp-grid)"/>
    <g class="sp-belts">
      <path d="M78 52H118"/><path d="M190 52h20v-22h22"/><path d="M190 52h20v28h22"/><path d="M290 30h12v26h10"/><path d="M290 80h12v-24h10"/><path d="M80 142h40"/><path d="M190 142h44"/>
    </g>
    <g class="sp-flow"><path d="M78 52H118"/><path d="M80 142h40"/><path d="M190 142h44"/></g>
    <g class="sp-node"><rect x="18" y="32" width="60" height="40" rx="7"/><text x="48" y="50">Miner</text><text class="r" x="48" y="62">120/min</text></g>
    <g class="sp-node"><rect x="118" y="32" width="72" height="40" rx="7"/><text x="154" y="50">Smelter ×4</text><text class="r" x="154" y="62">120/min</text></g>
    <g class="sp-node"><rect x="232" y="12" width="58" height="36" rx="7"/><text x="261" y="28">Constructor</text><text class="r" x="261" y="40">Plates</text></g>
    <g class="sp-node"><rect x="232" y="62" width="58" height="36" rx="7"/><text x="261" y="78">Constructor</text><text class="r" x="261" y="90">Rods</text></g>
    <g class="sp-node warn"><rect x="20" y="122" width="60" height="40" rx="7"/><text x="50" y="140">Miner</text><text class="r" x="50" y="152">60/min</text></g>
    <g class="sp-node"><rect x="120" y="122" width="70" height="40" rx="7"/><text x="155" y="140">Smelter ×2</text><text class="r" x="155" y="152">Copper</text></g>
    <g class="sp-node out"><rect x="234" y="122" width="66" height="40" rx="7"/><text x="267" y="140">Output</text><text class="r" x="267" y="152">Wire 90/min</text></g>
  </svg>
</div>`,
  playus: `
<div class="viz viz-playus" aria-hidden="true">
  <div class="pu-screen">
    <div class="pu-art"><span></span><span></span><span></span></div>
    <div class="pu-bar"><i style="--p:.62"></i></div>
    <div class="pu-ctrl"><b></b><b class="play"></b><b></b><em>24:18 / 39:02</em></div>
  </div>
  <div class="pu-list">
    <div class="pu-row now"><span>Lecture 07 · Neural networks</span><i style="--p:.62"></i><em>Resume at 24:18</em></div>
    <div class="pu-row"><span>Lecture 06 · Optimisation</span><i style="--p:1"></i><em>Played</em></div>
    <div class="pu-row"><span>Lecture 08 · Convolutions</span><i style="--p:0"></i><em></em></div>
  </div>
</div>`,
  rag: `
<div class="viz viz-rag" aria-hidden="true">
  <div class="rg-col">
    <div class="rg-doc"><i></i><i></i><i></i><b>PDF</b></div>
    <div class="rg-doc scan"><i></i><i></i><i></i><b>Scan · OCR</b></div>
  </div>
  <div class="rg-arrow"></div>
  <div class="rg-chunks"><i></i><i class="hit"></i><i></i><i></i><i class="hit"></i><i></i><i></i><i class="hit"></i><i></i></div>
  <div class="rg-arrow"></div>
  <div class="rg-answer">
    <span class="q">Which separation minimum applies here?</span>
    <span class="a"><i></i><i></i><i class="s"></i></span>
    <span class="src">Local LLM · 3 sources</span>
  </div>
</div>`,
};
