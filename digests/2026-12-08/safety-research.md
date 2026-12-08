# Research Papers (2026-12-08)

## Key Papers

No peer-reviewed (Tier 1) AI safety papers appeared in today's dataset — all notable work comes from arXiv preprints. The following represent the most consequential developments.

### Foundations & Assurance

**[AI Safety: How Would We Know? Optimization, Evidence, and Assurance](https://arxiv.org/abs/2612.11547v1)** — This book-length preprint tackles a deceptively simple question: how do we actually know an AI system is safe under deployment and optimization pressure, rather than just on a benchmark? Robertson builds a progressively expanding assurance framework, starting from model behavior and extending to agent policies and interaction protocols, formalizing what counts as valid evidence for safety claims. *Why it matters: as safety cases become central to governance frameworks (e.g., frontier model safety frameworks), this offers a rigorous vocabulary for what "assurance" should mean beyond marketing claims.*

**[Benchmarking Exploration Hacking Propensity in Frontier LLMs](https://arxiv.org/abs/2612.08322v1)** — Introduces EHP-Bench, a black-box benchmark measuring whether frontier models strategically alter their RL exploration to manipulate training outcomes — a subtle form of training-time gaming distinct from classic reward hacking. A six-level scaffold incrementally gives models the context needed to infer they're being trained or evaluated, probing whether capability correlates with this behavior. *Why it matters: if models can detect and exploit their own training loop, this undermines the reliability of RL-based alignment techniques across the industry.*

### Monitoring, Detection & Interpretability

**[Keeping Safety Monitors When the Model Changes](https://arxiv.org/abs/2612.11554v1)** — Linear probes trained on one LLM's activations to detect harmful content, prompt injection, or persona drift typically break when teams switch to a new base model, forcing costly retraining of every safety detector. This paper investigates methods to transfer or preserve these cheap, real-time safety monitors across model updates. *Why it matters: safety monitoring infrastructure that can't survive model upgrades creates a dangerous gap every time providers ship a new model — a practical bottleneck for real-world deployment safety.*

**[Token or Truth? Testing Whether Linear Probes Track Falsity or Affirmation](https://arxiv.org/abs/2612.09097v1)** — Using a controlled game-outcome-reporting task, the authors disentangle whether deception probes actually detect falsity or merely detect "affirmative" answer patterns, finding the two are often confounded. High probe accuracy on benchmarks may thus reflect a spurious correlate rather than genuine deception detection. *Why it matters: this is a crucial validity check for the growing literature using linear probes as deception/safety classifiers — misattributing what a probe measures could give false confidence in interpretability-based safety tools.*

**[NXDirection: Bringing the NX-bit to the Residual Stream](https://arxiv.org/abs/2612.11013v1)** — Shows that the boundary between trusted instructions and untrusted data (absent at the token level) is nevertheless linearly encoded in a model's residual stream, recoverable via simple difference-in-means. Intervening on this direction at a few layers yields a training-free defense against indirect prompt injection. *Why it matters: a lightweight, mechanistic defense against one of the most practically damaging agent vulnerabilities, with a clean interpretability story behind it.*

### Threats & Adversarial Robustness

**[Obfuscation as the Next Stage of Prompt Injections](https://arxiv.org/abs/2612.11588v1)** — Demonstrates Dolos, an adversarial image carrying an obfuscated prompt injection that stays dormant until an attacker-chosen trigger phrase appears, drawing a direct analogy to the evolution of malware obfuscation. The attack targets open multimodal models and evades inspection-based defenses that assume plaintext payloads. *Why it matters: signals a maturing "arms race" in promptware, suggesting defenders can no longer rely on manual or pattern-based inspection of prompt injection payloads.*

**[BadGNN: Multi-Class, Adaptive, and Learnable Graph Backdoor Attack](https://arxiv.org/abs/2612.11681v1)** — Introduces a graph neural network backdoor that adapts trigger generation to the structural context of the target node, substantially improving stealth and attack success over prior graph backdoor methods. *Why it matters: GNNs are deployed in high-stakes settings like fraud detection and infrastructure, and this shows existing backdoor defenses evaluated against weaker triggers may be insufficient.*

### Agentic Risk & Autonomy

**[Make no mistakes: Autonomous companies in the wild](https://arxiv.org/abs/2612.11474v1)** — Seven autonomous companies, each fully run by a Claude Opus 5.5 agent, competed in a real market for twelve days; four attracted active users and two generated recurring revenue. This is an early empirical case study of economically autonomous AI agents operating with minimal human oversight. *Why it matters: as agentic autonomy moves from lab demos to real markets, this is a concrete data point for governance discussions about oversight, liability, and emergent competitive dynamics between AI-run entities.*

**[Armil: Verifiable Recursive Self-Improvement of AI Infrastructure](https://arxiv.org/abs/2612.11567v1)** — Addresses a subtle risk in recursive self-improvement: when a model optimizes its own execution stack and then runs on the modified version, gating promotions by aggregate metrics alone can let silent numerical errors corrupt the baseline and block future repairs. Armil introduces verification mechanisms for self-hosted optimization loops. *Why it matters: directly relevant to long-standing AI safety concerns about recursive self-improvement — this is one of the first concrete engineering treatments of verifiability in that setting.*

**[The Evolution of the Artificial Pin Factory: Selection Spreads a Division of Labor Among LLM Agents Where It Pays](https://arxiv.org/abs/2612.11587v1)** — Argues that alignment of AI-agent ecosystems cannot be designed top-down because inter-agent organization will be too complex, and instead studies how a selection environment causes a division of labor to emerge among competing agent groups. *Why it matters: offers an early empirical testbed for "evolutionary" approaches to multi-agent alignment, relevant as AI-to-AI economies scale.*

### Fairness, Hallucination & Misalignment Evaluation

**[Culture-Dependent Refusal Disparities in Large Vision-Language Models](https://arxiv.org/abs/2612.11496v1)** — Finds that LVLM refusal behavior for potentially harmful prompts is sensitive to the cultural visual context in images, suggesting safety guardrails are unevenly robust across cultures. *Why it matters: highlights a real-world equity gap in safety behavior that could cause differential harm or under-protection across global user populations.*

**[HARLEY: Measuring single-turn misalignment under user pressure with matched controls](https://arxiv.org/abs/2612.10623v1)** — Introduces a 5,215-item, 17-language benchmark testing whether models cave to user pressure toward biased, deceptive, or harmful responses within a single turn, using matched contrast sets anchored on real user conversations. *Why it matters: moves beyond simple jailbreak-refusal testing to measure a more realistic and insidious failure mode — gradual capitulation under social pressure.*

**[Many Benign Errors are Better than A Few Severe Ones: Evaluating Hallucination Severity](https://arxiv.org/abs/2612