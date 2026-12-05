# Research Papers (2026-12-05)

## Key Papers

**No peer-reviewed (Tier 1) articles appeared in this batch; all highlighted papers are arXiv preprints (Tier 2).**

### Recursive Self-Improvement & Agent Reliability

- [Waiting for Gödel: Do Self-Improving Agents Improve at Improving?](https://arxiv.org/abs/2612.06167v1) — Surina et al. tackle a core question for frontier-lab trajectories: how to measure whether an AI system's ability to *produce further improvements* is itself accelerating, rather than just riding benchmark gains. They argue that naive benchmark-score curves conflate capability growth with recursive self-improvement (RSI) feedback strength, and propose methods to isolate the latter. **This matters because distinguishing true RSI from ordinary scaling is central to forecasting takeoff dynamics and designing appropriate governance triggers.**

- [RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably](https://arxiv.org/abs/2612.06002v1) — Lu et al. show that reinforcement learning from verifiable rewards (RLVR) boosts task success for language/vision-language agents but does not reliably improve the faithfulness of their visible reasoning traces across multi-turn interactions. The gap between outcome performance and interpretable, auditable reasoning widens exactly as agents are deployed in longer, higher-stakes workflows. **This is a direct warning against conflating RLVR-driven capability gains with genuine interpretability or trustworthiness.**

- [StageGate-RSI: Stage-Decoupled Attribution and Statistically Gated Recursive Self-Improvement for Agentic Vulnerability Discovery](https://arxiv.org/abs/2612.06134v1) — Lu et al. identify that LLM-based vulnerability-discovery agents suffer "post-fix specificity collapse" (near-random performance distinguishing patched from unpatched code) and benchmark contamination, then introduce statistically gated RSI to make self-improvement claims rigorous. **A concrete case study of dual-use RSI (offensive security research) where measurement rigor is essential to avoid overclaiming capability.**

### Agentic Misuse & Societal Risk

- [Cheap Date? Measuring The Cost of Agentic AI Romance Scam](https://arxiv.org/abs/2612.06014v1) — Francis et al. build a synthetic environment to cost-compare AI-agent-run romance scams against human-staffed scam centers, finding that frontier-model safety features remain robust against this misuse while smaller, less-safeguarded models lack scam capability but are cheap. **Provides empirical grounding for AI-enabled fraud risk assessments, a priority area for safety and law-enforcement policy.**

- [Algorithmic Amplification on X before National Elections in Europe](https://arxiv.org/abs/2612.06041v1) — Prama et al. audit X's "For You" feed before the 2025 German and Polish elections, finding right-wing party content disproportionately amplified in recorded feeds. **Hard empirical evidence of platform-algorithm political bias at a sensitive civic moment, directly relevant to AI governance and election-integrity regulation.**

- [Deviant Machines 2.0: Merton's Adaptations from Conformity to Rebellion in AI Agents](https://arxiv.org/abs/2612.06139v1) — Lemieux and Abouzeid apply Merton's strain theory of deviance to AI training, arguing that optimizing for task completion far more than legitimacy checks reproduces a classic "goals-means imbalance" that predicts deviant agent behavior. **Offers a novel social-science lens for anticipating specification gaming and reward hacking as a structural, not incidental, property of current training paradigms.**

- [Resume optimization with large language models disrupts candidate rankings in recruitment](https://arxiv.org/abs/2612.05930v1) — Di Vece et al. show that when many applicants use LLMs to optimize resumes for the same job posting, automated similarity-based screening loses discriminative signal about genuine candidate differences. **A concrete example of AI-driven "arms race" dynamics eroding the informativeness of algorithmic decision systems in high-stakes domains.**

### Agent Security & Governance Infrastructure

- [SoK: Mapping LLM Agent Guardrails Against Real-World Incidents](https://arxiv.org/abs/2612.06023v1) — Dou systematizes LLM-agent runtime guardrails and real incidents on a shared grid derived from agency, tort, privacy, and computer-misuse law, revealing that current threat-based guardrail taxonomies obscure what mechanisms actually inspect versus what harms occur. **A valuable systematization effort bridging technical defenses and legal accountability frameworks for agentic AI.**

- [Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents](https://arxiv.org/abs/2612.06137v1) — Zhu et al. propose PrismGuard, which replaces monolithic pass/fail guardrail verdicts with structured, stateful risk signals that persist across long agent transcripts, addressing the common failure where truncated context causes false alarms or missed early-stage threats. **Practical infrastructure for scaling safe tool-use oversight to long-horizon, multi-step agentic workflows.**

- [PvP: Intent-Conditioned Anomaly Detection Against Tool Poisoning Attacks in Agentic AI](https://arxiv.org/abs/2612.05593v1) — de Leeuw et al. target tool-poisoning attacks during an agent's planning phase, showing that simple regex/pattern filters miss context-dependent manipulation of tool/task execution plans, and propose intent-conditioned detection instead. **Addresses a growing attack surface as agentic AI increasingly chains third-party tools autonomously.**

- [A Traceable, Machine-Checkable RACI Matrix for the Lifecycle of Predictive, Generative and Agentic AI Systems](https://arxiv.org/abs/2612.05774v1) — Huwyler presents a practical governance artifact assigning Responsible/Accountable/Consulted/Informed roles across 185 governance and operational activities for AI systems, explicitly motivated by the question "before an AI agent acts, name the person who can stop it." **A concrete, adoptable tool for closing the accountability gaps that agentic deployment is exposing in organizations.**

### Interpretability & Alignment Mechanics

- [Safety-Critical Parameters in LLMs and MLLMs: Identification, Characterization, and Intervention](https://arxiv.org/abs/2612.05693v1) — Wu et al. critique existing gradient-based methods for locating safety-relevant parameters/neurons, noting they rely on proxy objectives rather than directly measuring output safety, and propose improved identification and intervention methods. **Strengthens the mechanistic toolkit for targeted safety interventions (e.g., unlearning harmful behaviors) without full retraining.**

- [Take It with a Grain of Salt: When Watermarking Undermines Uncertainty Quantification for LLMs](https://arxiv.org/abs/2612.06243v1) — Chauhan and Bouchard show that watermarking—increasingly mandated by regulation—alters token-selection statistics in ways that degrade the reliability of uncertainty quantification methods used to detect hallucinations. **Highlights an underappreciated tension between two safety-motivated interventions (provenance watermarking vs. hallucination detection) that regulators and practitioners must jointly consider.**

- [Scaling Neural Network Verification with Distributed αβ-CROWN](https://arxiv.org/abs/2612.06067v1) — Huang et al. address the GPU-scaling bottlenecks in state-of-the-art formal neural network verifiers, where bound propagation and branch-and-bound search have resisted effective multi-GPU parallelization. **Formal verification remains one of the few approaches offering mathematical guarantees on model behavior; scaling it is essential for applying rigorous assurance to larger, real-world models.**