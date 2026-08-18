# Testing Strategy & Quality Assurance

## 1. Test Automation Hierarchy
1. **Unit Testing**: Pytest coverage for all 13 recommendation modules (`content_analyzer`, `interest_inference`, `candidate_generator`, `hype_detector`, `scoring`, etc.).
2. **Integration Testing**: FastAPI endpoint testing with TestClient.
3. **Benchmark Regression Testing**: Direct validation of Trap 1, Trap 2, Trap 3, Trap 4.
4. **E2E & UI Verification**: Browser validation of the 12 primary pages and feedback loop.
