# Recommendation Engine Architecture

## 1. Modular Subsystem Design
To ensure separation of concerns and maintainability, the engine is partitioned into 13 distinct Python modules:

1. `content_analyzer.py`: Tokenizes transcript, description, and metadata into semantic concepts.
2. `interest_inference.py`: Maps surface concepts to broad interest vectors with multi-signal decay.
3. `feature_engineering.py`: Normalizes interaction times, frequency, and recency into feature matrices.
4. `candidate_generator.py`: Filters global reel pool against technology constraints.
5. `semantic_matcher.py`: Calculates cosine similarity across concept embeddings.
6. `engagement_model.py`: Predicts probability of interaction based on past patterns.
7. `educational_value.py`: Evaluates content depth, taxonomy level (Bloom's), and technical rigor.
8. `hype_detector.py`: Scans for clickbait patterns, unrealistic career claims, and shallow listicles.
9. `scoring.py`: Executes weighted multi-criteria decision formula with hype penalty subtraction.
10. `ranking.py`: Sorts candidate pool and selects primary and alternative recommendations.
11. `feedback_adjustment.py`: Updates real-time user profile weights following explicit feedback.
12. `explanation.py`: Synthesizes coherent, evidence-grounded XAI justification strings.
13. `pipeline.py`: Orchestrates the end-to-end recommendation workflow.

## 2. Configurable Formula
$$\text{Final Score} = \sum_{i=1}^7 w_i \cdot s_i - \gamma \cdot \text{HypeRisk}$$
Where default weights:
- $w_1 (\text{Interest}) = 0.25$
- $w_2 (\text{Semantic}) = 0.20$
- $w_3 (\text{Engagement}) = 0.15$
- $w_4 (\text{Educational}) = 0.15$
- $w_5 (\text{Content Quality}) = 0.10$
- $w_6 (\text{Feedback}) = 0.10$
- $w_7 (\text{Career/Tech}) = 0.05$
- $\gamma (\text{Hype Penalty Factor}) = 0.40$
