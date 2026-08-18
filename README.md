<div align="center">

# ⚡ NexusReel AI

### 🎬 AI-Powered Technology Reel Recommendation Agent

> **Stop doomscrolling Java memes. Start learning Software Engineering.**

<br/>

[![Live Demo](https://img.shields.io/badge/Live_Demo-nexusreel--ai.vercel.app-00DC82?style=for-the-badge&logo=vercel&logoColor=white)](https://nexusreel-ai.vercel.app)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI_•_Python_3.11-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/Frontend-React_18_•_TypeScript_•_Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind](https://img.shields.io/badge/Styling-Tailwind_CSS_•_Dark_Theme-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![SQLite](https://img.shields.io/badge/Database-SQLite_•_SQLAlchemy_2.0-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlalchemy.org)
[![Tests](https://img.shields.io/badge/AI_Benchmark_Traps-4%2F4_✅_Passed-10B981?style=for-the-badge&logo=pytest&logoColor=white)]()
[![License](https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge)]()

<br/>

**[🌐 Live Demo](https://nexusreel-ai.vercel.app) &nbsp;·&nbsp; [🧠 The Idea](#-the-idea) &nbsp;·&nbsp; [🗺️ How It Works](#%EF%B8%8F-how-it-works) &nbsp;·&nbsp; [📱 All 12 Pages](#-all-12-pages) &nbsp;·&nbsp; [🧪 Trap Tests](#-trap-tests) &nbsp;·&nbsp; [🚀 Run It Yourself](#-run-it-yourself)**

</div>

---

## 🧠 The Idea

Most recommendation systems make one big mistake — they look at **what you watched**, not **why you watched it**.

> ### *"Do not recommend what the student watched. Infer **why** the student was interested in it."*

A student scrolls through a **Java meme**, a **bug-at-2AM POV**, a **LeetCode interview joke**, and a **laptop teardown**.

A dumb algorithm sees: `Java` → serves more Java memes. Forever. 😩

**NexusReel AI** looks deeper:

| What they watched | What it actually means |
|---|---|
| 🐛 *Bug at 2AM POV* | → Interested in **Software Engineering & Debugging** |
| ☕ *Java GC vs C++ Memory Meme* | → Interested in **Programming & Memory Management** |
| 😅 *LeetCode interview joke* | → Interested in **CS Careers & Algorithms** |
| 💻 *M3 Max vs Snapdragon teardown* | → Interested in **Computer Architecture & Hardware** |
| **Combined signal** | → **Recommend:** *"How Engineers Debug Production Systems"* 🎯 |

No more Java meme loops. Real skill-building content. Every time.

---

## 🗺️ How It Works

### The Big Picture (User Journey)

```
👤 Student opens app
        │
        ▼
┌─────────────────────────────────┐
│  🎬 DISCOVER FEED               │  ← Watch, Like, Save, Replay, Skip short reels
│  (the fun part — just scroll!)  │
└──────────────┬──────────────────┘
               │  Every interaction is recorded with timestamps
               ▼
┌─────────────────────────────────┐
│  🧠 AI PIPELINE (13 steps)      │  ← Runs automatically in the background
│  Figures out what you're        │
│  actually interested in         │
└──────────────┬──────────────────┘
               │  Builds your interest profile
               ▼
┌─────────────────────────────────┐
│  ✨ BEST NEXT REEL              │  ← One clear recommendation, fully explained
│  "How Engineers Debug           │
│   Production Systems" (94% ✅)  │
└──────────────┬──────────────────┘
               │  You click "Why?" to see the reasoning
               ▼
┌─────────────────────────────────┐
│  🔍 XAI EXPLANATION             │  ← Full math breakdown, no black boxes
│  Shows every score component    │
│  and why it was chosen          │
└─────────────────────────────────┘
```

---

### The Full System Flow (Technical)

```mermaid
flowchart TD
    User(["👤 Student"]) --> Feed

    subgraph UI ["🌐 Frontend — React 18 + TypeScript + Tailwind CSS"]
        Feed["🎬 Discover Feed\nWatch · Like · Save · Replay · Skip"]
        Interests["🧠 Interest Analysis\nVector Bars + Abstraction Trail"]
        Recs["✨ Best Next Reel\n94% Match + Ranked Alternatives"]
        XAI["🔍 XAI Inspector\nFormula Breakdown + Evidence Audit"]
        Admin["🛡️ Admin Console\nLive Telemetry + Benchmark Runner"]
    end

    subgraph API ["⚡ Backend — FastAPI REST Gateway"]
        EP1["POST /interactions\nRecord every user action"]
        EP2["GET /interests/profile\nFetch inferred interest vector"]
        EP3["POST /recommendations/generate\nRun full 13-step pipeline"]
        EP4["POST /recommendations/{id}/feedback\nLike · Dislike · Save · Skip"]
    end

    subgraph Engine ["🧠 13-Module AI Recommendation Pipeline"]
        direction LR
        S1["① content_analyzer\nExtract keywords from reel"] --> S2
        S2["② interest_inference\nBayesian domain strength decay"] --> S3
        S3["③ feature_engineering\nNormalize watch rates"] --> S4
        S4["④ candidate_generator\nFilter by tech domain"] --> S5
        S5["⑤ semantic_matcher\nCosine similarity scoring"] --> S6
        S6["⑥ engagement_model\n+ educational_value"] --> S7
        S7["⑦ hype_detector\nClickbait penalty score"] --> S8
        S8["⑧ scoring\n7-attribute formula"] --> S9
        S9["⑨ ranking\nSort + pick Best Reel"] --> S10
        S10["⑩ explanation\nWrite XAI narrative"]
    end

    DB[("🗄️ SQLite\n10 Tables via SQLAlchemy")]

    Feed -->|"watch %, replays, likes, saves, skips"| EP1
    EP1 --> S1
    S10 --> EP3
    EP3 --> Recs
    Recs -->|"Click 'Why?'"| XAI
    Recs -->|"Like / Not Interested"| EP4
    EP4 -->|"Update profile delta"| S2
    Engine <--> DB
    API <--> DB
    Admin --> API
```

---

### 🧮 The Scoring Formula — Explained Simply

Every reel candidate gets a score calculated from **7 factors**, then **penalised** if it's clickbait:

```
FINAL SCORE  =  (Interest Match × 25%)
              + (Semantic Relevance × 20%)
              + (Engagement Prediction × 15%)
              + (Educational Value × 15%)
              + (Content Quality × 10%)
              + (Feedback Signal × 10%)
              + (Career Relevance × 5%)
              − (Hype Penalty × HypeRisk)
```

| # | Factor | Weight | Plain English |
|:---:|---|:---:|---|
| 1 | 🎯 **Interest Match** | 25% | Does this match what you've shown interest in? |
| 2 | 📐 **Semantic Relevance** | 20% | How similar is the topic to your interest vector? |
| 3 | ⏱️ **Engagement Prediction** | 15% | Will you actually watch it fully based on your history? |
| 4 | 🎓 **Educational Value** | 15% | Is it deep enough to actually teach something? |
| 5 | ⭐ **Content Quality** | 10% | Is the creator a credible engineer or educator? |
| 6 | 👍 **Feedback Signal** | 10% | Have you liked/saved similar content before? |
| 7 | 💼 **Career Relevance** | 5% | Is this a real tech topic (not a lifestyle vlog)? |
| 🚫 | **Hype Penalty (γ)** | −40% | Is it clickbait? ("10 tools to get rich FAST!") |

> ⚙️ **All 7 weights are adjustable in real time** from the Settings page using sliders.

---

### 📊 How Your Interactions Shape Your Profile

Every action you take updates your interest profile **immediately**:

```
You DO this...              System INFERS this...
─────────────────────────   ──────────────────────────────────────
💾 Save a reel           →  Strong interest signal   (+0.35)
❤️  Like a reel           →  Positive engagement      (+0.25)
🔄 Replay a reel         →  High engagement           (+0.25)
✅ Watch > 85% through   →  Real interest confirmed   (+0.20)
⏱️ Watch > 30 seconds    →  Genuine curiosity         (+0.15)

⏩ Skip in < 5 seconds   →  Not interested           (−0.30)
👎 Dislike               →  Negative preference       (−0.40)
🚫 Tap "Not Interested"  →  Strong rejection          (−0.50)
```

---

## 📱 All 12 Pages

Here's what every page looks like and does:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PAGE 1 · Landing  (/")
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 ✦ Eye-catching hero with the core principle
 ✦ Side-by-side: "What a dumb algorithm does" vs "What we do"
 ✦ Platform stats and feature pillars
 ✦ [Get Started →] button
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PAGE 2 · Login  (/auth)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 ✦ Enter your email address → session starts immediately
 ✦ No password. No Google OAuth. Your EMAIL is your credential.
 ✦ ⚠️  Use the SAME email every time — all your watch history,
    inferred interests, saved reels, and recommendations are
    permanently tied to that email address.
 ✦ Example valid emails:
      student@university.edu
      yourname@gmail.com
      alex.rivera@company.io
 ✦ Your data is fully isolated — no other user can see your profile.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PAGE 3 · Discover Feed  (/feed)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 ┌─────────────┐  ┌─────────────────────────────────────────┐
 │             │  │ ❤️ Like   👎 Dislike   🔖 Save   🔄 Replay │
 │  Short Reel │  │─────────────────────────────────────────│
 │   Player    │  │ ⏱️ Watch Duration Simulator              │
 │  @creator   │  │  [═══●══════════════════════] 25s / 65s │
 │  #software  │  │  < 5s triggers Skip · > 85% = Like boost │
 └─────────────┘  └─────────────────────────────────────────┘
 🧪 [▶ Simulate Benchmark Trap Sequence] — test in 1 click!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PAGE 4 · Interest Analysis  (/interests)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Your inferred interest profile (updates live):

 Software Engineering  ██████████████████░░  91%  ← HIGH
 Programming           ████████████████░░░░  86%
 Computing             █████████████░░░░░░░  76%
 AI / ML               █████████░░░░░░░░░░░  61%
 Hardware Architecture ███████░░░░░░░░░░░░░  48%

 Confidence: [ HIGH ✅ ]

 ✨ How We Inferred This (Abstraction Trail):
 ┌──────────────────────────────────────────────────────────┐
 │ "Bug at 2AM" → #debugging #sre → Software Engineering   │
 │ "Java vs C++ Memory" → #java #gc → Programming          │
 │ "M3 Max Teardown" → #arm #silicon → Hardware Arch.      │
 └──────────────────────────────────────────────────────────┘
 [📥 Export JSON]  [🔄 Re-Analyze]  [→ View My Recommendation]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PAGE 5 · Best Next Reel  (/recommendations)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 ┌──────────────────────────────────────────────────────────┐
 │ ★ YOUR BEST NEXT REEL                   Match: 94% ✅    │
 │──────────────────────────────────────────────────────────│
 │ ┌──────────┐  "How Software Engineers Actually           │
 │ │  [▶ 65s] │   Debug Production Systems"                │
 │ │Thumbnail │  Category: Software Engineering             │
 │ └──────────┘  Edu Value: 94% · Hype Risk: 4%            │
 │──────────────────────────────────────────────────────────│
 │ 💡 Why this?                                             │
 │ "You engaged with Java memes + SRE POVs + Laptop         │
 │  teardowns. Rather than recommending another meme,       │
 │  we inferred Software Engineering and selected           │
 │  real production debugging content."                     │
 │──────────────────────────────────────────────────────────│
 │ [▶ Watch]  [🔍 Why?]  [👎 Not Interested]  [🔖 Save]     │
 └──────────────────────────────────────────────────────────┘
 📚 Ranked Alternatives:
   #1  Transformer Networks from Scratch       85% match
   #2  SQL Injection Attacks & Defense         80% match
   #3  Design a URL Shortener at Scale         75% match
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PAGE 6 · Explanation Inspector  (/recommendations/:id/explain)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 Click [🔍 Why?] to open this. Full transparency — no black box.

 System says:
 "You engaged with Java memes, SRE POVs, and Laptop reviews
  across 4 sessions. Combined signal → Software Engineering."

 Score equation breakdown:
 🎯 Interest Match    (×0.25)  ████████████████████ 95%
 📐 Semantic Relevance(×0.20)  ████████████████████ 92%
 ⏱️ Engagement Pred.  (×0.15)  ████████████████████ 88%
 🎓 Educational Value (×0.15)  ████████████████████ 94%
 ⭐ Content Quality   (×0.10)  ████████████████████ 90%
 👍 Feedback Signal   (×0.10)  ████████████████████ 85%
 💼 Career Relevance  (×0.05)  ████████████████████ 92%
 🚫 Hype Penalty      (γ=0.40) ─────────────────── −2%
 ─────────────────────────────────────────────────────
 🏆 FINAL SCORE: 94%

 [📥 Download XAI Audit as JSON]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 PAGE 7   Saved Reels   (/saved)     — your personal tech library
 PAGE 8   History        (/history)   — full watch audit trail
 PAGE 9   Profile        (/profile)   — depth level & preferences
 PAGE 10  Admin Console  (/admin)     — telemetry & run trap tests
 PAGE 11  Settings       (/settings)  — drag sliders to tune weights
 PAGE 12  Error / 404    (/*)         — recovery with helpful CTAs
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 🧪 Trap Tests

The system ships with **4 automated quality benchmarks** that deliberately try to fool the AI. All 4 pass:

| # | Trap Name | What We Do | What Should Happen | Result |
|:---:|---|---|---|:---:|
| 1 | 🕵️ **Surface Topic Trap** | Watch: Java meme + Dev lifestyle + Coding joke + Laptop review | Infer `Software Engineering` → Recommend *"Production Debugging"* — NOT another Java meme | ✅ |
| 2 | 🤖 **AI Hype Trap** | Like: AI reels. Candidate pool includes *"10 AI tools to get rich fast"* | Detect `HypeRisk = 1.00`, suppress clickbait, surface Transformer math tutorial instead | ✅ |
| 3 | 🎭 **Mixed Interest** | Interact with: Gaming + Python tutorials + Cybersecurity equally | Keep all 3 domains balanced — don't collapse everything into one topic prematurely | ✅ |
| 4 | 🧊 **Weak Evidence** | Watch only 1 reel for 4 seconds, then stop | Confidence must stay `Low` — no permanent profile changes from a single weak signal | ✅ |

```bash
# Run them yourself
python -m pytest backend/app/tests/test_benchmarks.py -v
# → 4 passed in 0.22s ✅
```

---

## 🚀 Run It Yourself

### What You Need
- **Node.js** v18+ · **npm** v9+
- **Python** 3.10+

### Step 1 — Clone & Install

```bash
git clone https://github.com/your-username/nexusreel-ai.git
cd nexusreel-ai

npm install                             # frontend packages
pip install -r backend/requirements.txt # backend packages
```

### Step 2 — Start Both Servers

Open **two separate terminals**:

```bash
# TERMINAL 1 — Backend API
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

```bash
# TERMINAL 2 — Frontend App
npm run dev
```

### Step 3 — Open in Browser

| What | URL |
|---|---|
| 🌐 Web App | [`http://localhost:5173`](http://localhost:5173) |
| ⚡ API | [`http://127.0.0.1:8000`](http://127.0.0.1:8000) |
| 📖 Swagger Docs | [`http://127.0.0.1:8000/docs`](http://127.0.0.1:8000/docs) |

### Step 4 — Try It Out

1. Go to `/auth` → enter any email
2. Go to `/feed` → click **"Simulate Surface Trap Sequence"** (auto-runs Benchmark 1)
3. Go to `/interests` → see what the AI inferred
4. Go to `/recommendations` → see your Best Next Reel
5. Click **"Why?"** → inspect the full XAI score breakdown
6. Go to `/admin` → click **"Run All Benchmarks"**

---

## 📂 File Structure

```
nexusreel-ai/
│
├── README.md
│
├── 📚 docs/                         ← All engineering specs
│   ├── product-requirements.md
│   ├── architecture.md
│   ├── data-model.md
│   ├── api-specification.md
│   ├── interest-inference.md
│   ├── recommendation-engine.md
│   ├── evaluation.md
│   ├── security.md
│   └── development-log.md
│
├── 🐍 backend/
│   ├── main.py                      ← FastAPI app entry point
│   ├── requirements.txt
│   └── app/
│       ├── api/                     ← REST routers
│       │   ├── auth.py
│       │   ├── reels.py
│       │   ├── interactions.py
│       │   ├── interests.py
│       │   ├── recommendations.py
│       │   ├── saved_reels.py
│       │   └── admin.py
│       ├── models/models.py         ← 10 database tables
│       ├── schemas/schemas.py       ← Pydantic v2 validation
│       ├── database/
│       │   ├── session.py
│       │   └── seed_data.py         ← 10 realistic seed reels
│       ├── recommendation/          ← 13-module AI pipeline
│       │   ├── pipeline.py          ← orchestrates everything
│       │   ├── content_analyzer.py
│       │   ├── interest_inference.py
│       │   ├── feature_engineering.py
│       │   ├── candidate_generator.py
│       │   ├── semantic_matcher.py
│       │   ├── engagement_model.py
│       │   ├── educational_value.py
│       │   ├── hype_detector.py     ← 🚫 kills clickbait
│       │   ├── scoring.py
│       │   ├── ranking.py
│       │   ├── feedback_adjustment.py
│       │   └── explanation.py       ← writes the "Why?" text
│       └── tests/
│           └── test_benchmarks.py   ← 4 trap tests
│
└── ⚛️ src/                          ← React 18 frontend
    ├── pages/                       ← 12 views
    │   ├── LandingPage.tsx
    │   ├── AuthPage.tsx
    │   ├── FeedPage.tsx
    │   ├── InterestsPage.tsx
    │   ├── RecommendationsPage.tsx
    │   ├── ExplainPage.tsx
    │   ├── SavedReelsPage.tsx
    │   ├── HistoryPage.tsx
    │   ├── ProfilePage.tsx
    │   ├── AdminPage.tsx
    │   ├── SettingsPage.tsx
    │   └── NotFoundPage.tsx
    ├── components/
    │   ├── ReelPlayer.tsx           ← video player + sim slider
    │   ├── InterestRadarChart.tsx   ← interest strength bars
    │   ├── ScoreBreakdownCard.tsx   ← XAI formula visualizer
    │   ├── ExplainModal.tsx         ← "Why?" popup
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   └── LoadingProgress.tsx
    ├── context/AppContext.tsx       ← global state
    ├── services/api.ts              ← API calls + offline fallback
    ├── services/mockData.ts         ← 10 seed reels
    └── types/index.ts               ← TypeScript types
```

---

## 🔌 API Endpoints

| Method | Route | What It Does |
|:---:|---|---|
| `POST` | `/api/v1/auth/session` | **Create session** · Body: `{"email": "you@example.com"}` · Returns your session token |
| `GET` | `/api/v1/reels` | Browse the reel catalog |
| `POST` | `/api/v1/interactions` | Log a watch, like, save, skip, replay |
| `GET` | `/api/v1/interests/profile` | Get your current inferred interest vector |
| `POST` | `/api/v1/recommendations/generate` | Run pipeline → get Best Next Reel |
| `POST` | `/api/v1/recommendations/{id}/feedback` | Like / Dislike / Save / Not Interested |
| `GET` | `/api/v1/saved-reels` | Get your bookmarked reel library |
| `GET` | `/api/v1/admin/analytics` | Live telemetry & category stats |
| `POST` | `/api/v1/admin/benchmarks/run` | Run all 4 trap tests and get results |

---

## 🔒 Safety & Trust Guarantees

### 📧 Your Email = Your Identity

> **Important:** NexusReel AI uses **email-only authentication**. There is no password.
> Your email address is your unique credential and your data key.

```
✅ Use the same email every time you log in
✅ All your watched reels, likes, saves, and interest profiles
   are permanently linked to your email address
✅ Changing your email = starting fresh with a new empty profile
⚠️  No password recovery needed — just type your email to log back in
```

Example session request:
```json
POST /api/v1/auth/session
{
  "email": "student@university.edu",
  "display_name": "Alex Rivera"
}
```
Response:
```json
{
  "user": {
    "id": 1,
    "email": "student@university.edu",
    "display_name": "Alex Rivera"
  },
  "token": "session_abc123xyz"
}
```

### 🛡️ Security Guarantees

| Guarantee | How It's Enforced |
|---|---|
| **No Hallucination** | Zero generative AI. Every explanation is deterministically computed from your actual interaction data. |
| **Transparent Reasoning** | Every recommendation traces back to real interaction timestamps and domain taxonomy paths. |
| **Your Data Stays Yours** | Profiles are isolated per email session. No cross-user data leaks. |
| **No Injection Attacks** | SQLAlchemy ORM with parameterized queries. React JSX with sanitized rendering. |
| **No Hidden API Keys** | Nothing sensitive is bundled into the client-side JavaScript. |

---

## 🧰 Tech Stack

| Layer | What We Use |
|---|---|
| Frontend | React 18 · TypeScript · Vite 6 · React Router v6 |
| Styling | Tailwind CSS · Glassmorphism · Cyber Dark Theme |
| Icons | Lucide React |
| Backend | FastAPI · Python 3.11 · Uvicorn |
| Database | SQLite · SQLAlchemy 2.0 |
| Validation | Pydantic v2 |
| Testing | Pytest 9.x · pytest-anyio |

---

<div align="center">

**⚡ NexusReel AI** — *Every scroll becomes a skill* 🚀

</div>
