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
    live: "https://pennypair-neon.vercel.app",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Motion", "Supabase", "PostgreSQL", "Gemini", "Web Push", "Vercel"],
    image: "assets/img/pp-desktop-light.webp",
    gallery: [["assets/img/pp-app-dark.webp", "PennyPair overview in dark mode: 224.17 euros owed across two groups, this month's share and a spending breakdown"]],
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
        "Visitors can explore the live site with sample data, without signing in.",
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
    color: "#3B8EF0",
    year: "2026",
    kind: "Web app with an AI assistant",
    role: "Everything, for my own Master's search",
    oneLiner: "A university application tracker I built to organise my own Master's search across countries.",
    live: "https://glimdy.github.io/Gradus/",
    stack: ["React 18", "Vite", "Firebase Auth", "Cloud Firestore", "Leaflet", "Recharts", "Claude & Gemini APIs", "Google Calendar API"],
    image: "assets/img/gr-dashboard-dark.webp",
    imageAlt: "Gradus dashboard: twelve Master's applications in nine countries, with a timeline of every application window up to its deadline",
    gallery: [["assets/img/gr-map-dark.webp", "Gradus map view: every programme pinned across Europe, coloured by status, with filters for degree level and status"]],
    facts: [["Views", "Map, table, dashboard"], ["AI", "Claude or Gemini"], ["Deadlines", "Google Calendar"], ["Data", "CSV in and out"]],
    sections: [
      ["Why I built it", "Applying for Master's programmes in several countries meant juggling dozens of deadlines, fees in different currencies and document lists, spread across university pages. A spreadsheet stopped being enough, so I built the tool I wanted."],
      ["What it does", [
        "Dashboard, map and table views of every programme, filtered by the degree levels you are applying for.",
        "Paste a programme's link and an AI assistant (Claude or Gemini, using your own key) fills in the form: dates, fees, language requirements, campus address.",
        "Tuition converted into one currency at the ECB reference rate, with the original kept in the notes.",
        "Every deadline pushed to Google Calendar as an all-day event with reminders a week and a day before.",
        "A documents checklist per application, CSV import and export, and full JSON export.",
        "A demo with a sample Master's search, so anyone can try it without creating an account.",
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
    image: "assets/img/ff-queue-dark.webp",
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
    id: "playus",
    name: "Playus",
    color: "#A194E6",
    year: "2026",
    kind: "Desktop and web app",
    role: "Everything",
    oneLiner: "A music and video player, for Windows and the browser, that remembers exactly where you left off in every file.",
    live: "https://glimdy.github.io/Playus/",
    stack: ["Electron", "JavaScript", "HTML", "CSS", "localStorage"],
    image: "assets/img/pu-player-dark.webp",
    imageAlt: "Playus playing a track with its generated cover art, a marker on the seek bar where it resumed, and resume points in the playlist",
    facts: [["Formats", "13 audio and video"], ["Saves", "Every few seconds"], ["Controls", "Keyboard-first"], ["Runs on", "Windows and the web"]],
    sections: [
      ["What it does", [
        "Saves your position in every file every few seconds, on pause and on close, and resumes there next time.",
        "Opening a folder queues every media file in it, in natural order (2 before 10), and jumps back to the one you were on.",
        "Launching the app restores your last playlist, paused at the exact second you stopped.",
        "Light, dark or system theme, fullscreen with controls that hide, speed control and media keys.",
      ]],
      ["The web version", "The browser version runs the same interface. A small file stands in for the desktop bridge: files come from the pickers or a drop and never leave the device, and positions are saved under a key made from each file's name, size and date, so opening the same file again resumes at the same second. Sample media, generated for the demo, lets anyone try it without their own files."],
      ["Details I cared about", "Files the built-in decoders cannot play are detected and skipped instead of failing silently, and every action has a keyboard shortcut."],
    ],
  },
];

/* Hand-drawn interface visuals for projects without screenshots. */
window.VISUALS = {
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
