# Product Requirements Document (PRD)

## 1. Product Overview
- **Product Name**: AI-Powered Technology Reel Recommendation Agent
- **Target Audience**: Students, aspiring developers, and tech learners who consume short-form video content.
- **Core Value Proposition**: Transform idle scrolling time into structured technological learning by inferring latent conceptual interests from surface entertainment and recommending high-value, hype-free tech content with full explainability.

## 2. Core Product Principles
1. **Abstraction over Literal Matching**: Never simply recommend more of what was watched; infer *why* the student was interested in it. (e.g. Java meme + Coding joke + Laptop comparison $\to$ Software Engineering & Computing).
2. **Hype Detection & Quality Filtering**: Actively penalize clickbait, exaggerated claims ("One skill to get rich"), and low-value tool lists.
3. **Transparent Explainability**: Provide granular explanations for every recommendation, including inferred interests, evidence chains, and component scores.
4. **Fast, Frictionless Identity**: Email-only session creation with no passwords or OTP roadblocks.

## 3. Key Functional Requirements
- **FR-1 [Email Session]**: Frictionless passwordless session management.
- **FR-2 [Interactive Reel Feed]**: Responsive reel viewer supporting video playback simulation, watch duration tracking, completion rate, replay, like, save, and skip actions.
- **FR-3 [Multi-Signal Interest Inference]**: Dynamic inference engine calculating weighted interest strengths across 20+ technology domains.
- **FR-4 [Hybrid Recommendation Engine]**: Candidate generation, semantic filtering, multi-attribute scoring (25% Interest + 20% Semantic + 15% Engagement + 15% Edu + 10% Quality + 10% Feedback + 5% Career - Hype Penalty).
- **FR-5 [Explainability System]**: Dynamic natural language justification referencing specific interaction evidence.
- **FR-6 [Admin Dashboard & Analytics]**: Real-time telemetry, precision metrics, category distributions, hype filter audit, configurable scoring weights, and automated benchmark runner.
- **FR-7 [Evaluation Suite]**: Built-in automated benchmark suite for Surface Topic Trap, AI Hype Trap, Mixed Interest, and Weak Evidence.
