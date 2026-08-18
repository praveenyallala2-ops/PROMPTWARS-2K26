# System Architecture

## 1. High-Level Architecture Overview
The system follows a clean modular multi-tier architecture separating the React frontend client, the FastAPI REST application layer, the modular Python recommendation subsystem, and the database persistence layer.

```mermaid
graph TB
    subgraph Client ["Frontend (React 18 + TypeScript + Vite + Tailwind CSS)"]
        Pages[12 User & Admin Pages]
        State[Global App State Store]
        ClientAPI[HTTP Client / API Service]
    end

    subgraph Backend ["Backend (FastAPI + SQLAlchemy)"]
        API[API Router /api/v1]
        
        subgraph CoreRec ["Recommendation Subsystem (/app/recommendation)"]
            CA[content_analyzer.py]
            II[interest_inference.py]
            FE[feature_engineering.py]
            CG[candidate_generator.py]
            SM[semantic_matcher.py]
            EM[engagement_model.py]
            EV[educational_value.py]
            HD[hype_detector.py]
            SC[scoring.py]
            RK[ranking.py]
            FA[feedback_adjustment.py]
            EX[explanation.py]
            PL[pipeline.py]
        end

        DB[(SQLite / PostgreSQL DB)]
    end

    ClientAPI --> API
    API --> CoreRec
    CoreRec --> DB
```

## 2. Directory Structure Breakdown
```
├── docs/                      # Comprehensive technical documentation
├── backend/                   # FastAPI Backend
│   ├── app/
│   │   ├── api/               # API routes (auth, reels, recommendations, admin, etc.)
│   │   ├── core/              # Config, settings, scoring weights
│   │   ├── database/          # Session management, base classes
│   │   ├── models/            # SQLAlchemy database models
│   │   ├── schemas/           # Pydantic validation schemas
│   │   ├── services/          # Business logic services
│   │   ├── recommendation/    # 13 Dedicated recommendation modules
│   │   │   ├── content_analyzer.py
│   │   │   ├── interest_inference.py
│   │   │   ├── feature_engineering.py
│   │   │   ├── candidate_generator.py
│   │   │   ├── semantic_matcher.py
│   │   │   ├── engagement_model.py
│   │   │   ├── educational_value.py
│   │   │   ├── hype_detector.py
│   │   │   ├── scoring.py
│   │   │   ├── ranking.py
│   │   │   ├── feedback_adjustment.py
│   │   │   ├── explanation.py
│   │   │   └── pipeline.py
│   │   └── tests/             # Backend unit tests & benchmark evaluations
│   ├── main.py                # FastAPI app entrypoint
│   └── requirements.txt       # Python dependencies
├── src/                       # React + TypeScript Frontend
│   ├── components/            # Reusable UI components
│   ├── pages/                 # 12 Primary application pages
│   ├── layouts/               # Header, navigation, shell layouts
│   ├── hooks/                 # Custom React hooks
│   ├── services/              # API clients and mock fallback engines
│   ├── types/                 # Shared TypeScript interfaces
│   ├── utils/                 # Formatting, score calculation helpers
│   ├── features/              # Feature modules (recommendations, reels, profile, feedback)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css              # Custom design system styles & Tailwind directives
└── package.json
```
