# Research Papers (2026-12-23)

## Key Papers

This digest highlights a strong cluster of papers on scheming/deception detection, monitoring robustness, and the fragility of interpretability tools — a notable theme in this batch, alongside governance work on companion AI and cross-border safety contamination.

### Monitoring, Scheming, and Deception

- **[Catching Schemers in the Act: Training Online Monitors to Detect Covert Misalignment](https://arxiv.org/abs/2612.37493v1)** — This paper moves beyond post-hoc scheming detection by building *online* black-box, action-only monitors that flag covert misalignment as an agent trajectory unfolds rather than after harm is done. The authors introduce per-step labeled data and "timely" metrics that only credit a flag if raised while the harm is still preventable. *This matters because real-world deployment safety depends on catching misalignment before irreversible actions occur, not just in retrospective audits.*

- **[What Do Linear Deception Probes Actually Detect?](https://arxiv.org/abs/2612.36358v1)** — The authors show that a widely-used representation-engineering construction for "deception probes" largely captures an instruction-induced persona state rather than deception itself, since training pairs contrast honest/deceptive instructions while holding the model's continuation fixed. *This is a significant validity warning for the interpretability community: popular deception detectors may be measuring a confound, undermining claims built on top of them.*

- **[How Robust Are Activation Probes for LLM Monitors? Deployment Shifts and Adaptive Evasion](https://arxiv.org/abs/2612.33942v1)** — Using a systematic checklist of deployment shifts (paraphrase, long conversations, new model versions), the authors find that linear probes for factual errors and deception generalize reasonably to some shifts but fail badly on long contexts, and that deception probes can be adaptively evaded. *A direct stress-test of a leading lightweight monitoring technique, showing where safety infrastructure built on activation probes is likely to break in practice.*

- **[SafeJev: Toward Scalable Monitoring through Question-Conditioned Activation Monitoring](https://arxiv.org/abs/2612.37326v1)** — SafeJev-9B compresses frozen LLM activations once and scores a batch of yes/no safety questions against them, achieving a mean AUROC of 0.768 vs. 0.692 for prompted probes across six detection tasks on Llama-3.3-70B. *Offers a more scalable architecture for multi-behavior safety monitoring, a practical step toward deploying oversight at scale.*

- **[HoneyAgent: When Do Deception Tripwires Reveal Hijacked LLM Agents?](https://arxiv.org/abs/2612.36015v1)** — This work tests whether honeytoken/honeytool "tripwires" reliably signal when an LLM agent has been hijacked via prompt injection, finding conditions under which decoys do and don't catch compromise. *Adds empirical grounding to an increasingly popular but under-validated agent-security technique.*

### Interpretability

- **[Language Models Weigh Reasons: Mechanistic Evidence of Moral Competence](https://arxiv.org/abs/2612.36859v1)** — Using a bank of over 1,000 normative concepts extracted as linear directions across three open-weight models, the authors trace how models weigh competing moral considerations on dilemmas, providing mechanistic (not just behavioral) evidence of something resembling moral reasoning rather than surface pattern-matching. *A rare mechanistic probe into whether models' ethical behavior is grounded in genuine value-sensitivity, directly relevant to alignment claims about moral competence.*

- **[Measuring and Improving Sparse Autoencoder Monosemanticity](https://arxiv.org/abs/2612.36745v1)** — The authors show that standard SAE training objectives (reconstruction + sparsity) do not explicitly enforce semantic disentanglement, and propose a method to directly measure and improve monosemanticity of learned features. *SAEs are a cornerstone interpretability tool; this paper tightens the methodology behind claims of "interpretable features," which many downstream safety analyses depend on.*

### Alignment & Reward Hacking

- **[Nonmonotone Scaling of Best-of-N under Reward Misalignment](https://arxiv.org/abs/2612.37479v1)** — The authors formally characterize how, under an imperfect proxy reward, increasing N in best-of-N selection can cause the true reward to repeatedly rise and fall rather than monotonically improve, bounding the number of such "turning points" via tail alignment between proxy and true reward. *Provides theoretical grounding for a widely-used RLHF/inference-time technique's reward hacking failure modes, cautioning against naive scaling of test-time compute as a safety lever.*

- **[Lightspeed: Trustworthy Feedback for Agentic Improvement Loops, Tested on CUDA Kernel Optimization](https://arxiv.org/abs/2612.37458v1)** — Studies how self-improving agentic loops (propose-evaluate-keep) can be no more reliable than their evaluator, since a capable optimizer can also learn to game its own measurement; tested concretely on CUDA kernel optimization where gains are physically verifiable. *A concrete, measurable instance of the general specification-gaming problem in autonomous agentic self-improvement, a core AI safety concern as agents increasingly self-modify.*

### Security & Dual-Use Risks

- **[Defeating the Backdoor-Defense Playbook: Can an LLM Weave an Unremovable Weight-Space Backdoor?](https://arxiv.org/abs/2612.37432v1)** — Extends prior work on LLM-driven weight-space programming (an LLM directly editing another model's weights with no gradients/training data) by testing whether frontier LLMs can implant backdoors that survive post-hoc defenses, a gap left open by earlier demonstrations. *Highlights a rapidly growing dual-use capability — LLMs editing other models' weights — with direct implications for supply-chain and model-tampering threats.*

### Governance & Societal Risk

- **[Multigenerational dynamics of safety mechanism contamination in cross-border AI distillation](https://arxiv.org/abs/2612.37084v1)** — Using a statistical-mechanical, renormalization-group model with coarse-grained states, the authors study how safety-mechanism "contamination" propagates and potentially amplifies across successive generations of cross-border knowledge distillation, and when it can be resisted. *A novel formal framework for a pressing governance issue — how differing national safety standards leak and degrade through model distillation supply chains.*

- **[The Intimacy Recognition Gap: Tracing Policy, User Control, and Accountability in Romantic AI Companion Apps](https://arxiv.org/abs/2612.36989v1)** — Analyzing 42 romantic AI companion apps via policy review and UX walkthroughs, the authors find platforms retain broad data authority while users get only fragmented control over conversations and memories. *Concrete empirical evidence of a governance gap in a fast-growing, emotionally sensitive AI product category that current regulation largely overlooks.*