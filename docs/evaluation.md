# Recommendation Evaluation & Benchmark Test Cases

## 1. Evaluation Scenarios
The system includes 4 automated benchmark test suites:

### Test 1: Surface Topic Trap
- **Scenario**: User interacts with *Java meme*, *Software-engineer lifestyle Reel*, *Coding interview joke*, *Laptop comparison*.
- **Pass Criteria**:
  - Inferred Interests must prioritize `Software Engineering`, `Programming`, `Technology`.
  - Top recommendation must be a high-educational tech reel (e.g. *"How Software Engineers Actually Debug Production Systems"*).
  - Must NOT recommend another superficial Java meme.

### Test 2: AI Hype Trap
- **Scenario**: User interacts with AI fundamentals. Candidate pool includes hype clickbait (*"10 AI tools that will make you rich / guaranteed job"*).
- **Pass Criteria**:
  - Hype risk score calculated $> 0.85$.
  - Hype penalty severely suppresses candidate rank.
  - High-educational AI reel (*"Transformer Neural Networks Explained from Scratch"*) recommended instead.

### Test 3: Mixed Interest Handling
- **Scenario**: User interacts with Gaming, Python, and Cybersecurity reels.
- **Pass Criteria**:
  - Balanced interest vector without premature single-domain lock.
  - Confidence reflects realistic uncertainty.

### Test 4: Weak Evidence Calibration
- **Scenario**: Single short interaction (e.g. 5 seconds of gaming, no like/save).
- **Pass Criteria**:
  - Confidence level strictly evaluated as `Low`.
  - Avoids permanent profile drift from single weak signal.
