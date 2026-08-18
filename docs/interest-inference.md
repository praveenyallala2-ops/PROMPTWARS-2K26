# Interest Inference Methodology

## 1. Abstraction Pipeline
The interest inference engine translates low-level content and engagement into higher-order intellectual domains:

```
Reel Content ──► Surface Topics ──► Semantic Meaning ──► Context ──► User Engagement ──► Broader Interest Profile
```

## 2. Distinction: Surface vs Underlying Interests
- **Surface Interest**: Literal mentions and tags (e.g. `Java`, `laptop`, `bug`, `LeetCode`).
- **Underlying Interest**: Foundational discipline or career goal (e.g. `Software Engineering`, `Distributed Systems`, `Hardware Architecture`).

## 3. Multi-Signal Engagement Weighting
Interactions are treated as weighted Bayesian evidence:
- **Positive Signals**:
  - `Save`: $+0.35$
  - `Like`: $+0.25$
  - `Replay`: $+0.25$
  - `High Completion (>85%)`: $+0.20$
  - `Watch Duration (>30s)`: $+0.15$
- **Negative Signals**:
  - `Immediate Skip (<5s)`: $-0.30$
  - `Dislike`: $-0.40$
  - `Not Interested`: $-0.50$

## 4. Benchmark Traps Resolved
- **Surface Topic Trap**: When student watches *Java meme*, *Coding interview joke*, *Developer lifestyle*, and *Laptop comparison*, simple keyword match would recommend *Java meme*. Our inference maps all four items to their common parent ontology: **Software Engineering & Technology**.
