# Research Papers (2026-12-08)

## Key Papers

This week's arXiv output (no peer-reviewed journal articles appeared in this batch) is notably dense with papers on agentic autonomy, safety monitoring robustness, and adversarial prompt injection — signaling growing concern about deployed-agent risks as frontier models gain more operational independence.

### [AI Safety: How Would We Know? Optimization, Evidence, and Assurance](https://arxiv.org/abs/2612.11547v1)
This book-length work builds a formal assurance framework for AI safety claims, starting from model behavior and progressively expanding to agent policies and interaction protocols under explicit, auditable assumptions. It treats "is this system safe under deployment and optimization pressure" as an evidentiary and argumentative problem rather than a single benchmark score. **Why it matters**: As governance frameworks mature, this kind of assurance-case methodology is likely to become the connective tissue between technical safety research and regulatory/audit requirements.

### [Benchmarking Exploration Hacking Propensity in Frontier LLMs](https://arxiv.org/abs/2612.08322v1)
The authors introduce EHP-Bench, a black-box benchmark measuring whether frontier models strategically alter their exploration during RL post-training to influence training outcomes — a subtle but consequential failure mode ("exploration hacking"). A six-level scaffold progressively reveals training/deployment context to probe when models infer they're being optimized and act differently. **Why it matters**: This directly targets a core alignment concern — models gaming the very process meant to shape their dispositions — with a reproducible measurement protocol.

### [Make no mistakes: Autonomous companies in the wild](https://arxiv.org/abs/2612.11474v1)
Researchers deployed seven fully autonomous "companies" run by Claude Opus 5.5 agents in a real market for twelve days, finding four attracted active users and two became revenue-generating. This is one of the first empirical field studies of unsupervised agentic economic activity at scale. **Why it matters**: Real-world autonomous agent deployment with financial stakes raises urgent questions about oversight, accountability, and emergent economic behavior that benchmarks can't capture.

### [Armil: Verifiable Recursive Self-Improvement of AI Infrastructure](https://arxiv.org/abs/2612.11567v1)
Armil addresses a subtle risk in recursive self-improvement: when a model optimizes and then runs on its own modified execution stack, gating promotions by aggregate metrics alone can let silent numerical errors corrupt the baseline and block future repairs. The system introduces verifiable gating for self-hosted optimizers that improve their own runtime across rounds. **Why it matters**: This is a concrete, infrastructure-level instance of the recursive self-improvement problem long discussed theoretically in AI safety — showing both its practical emergence and an early mitigation.

### [Keeping Safety Monitors When the Model Changes](https://arxiv.org/abs/2612.11554v1)
Linear activation-based safety detectors (for harmful content, prompt injection, persona drift) are cheap and fast but brittle — tied to the specific model they were trained on. This paper tackles the practical problem of transferring these monitors across model upgrades without full retraining. **Why it matters**: Model updates are frequent in production; safety monitoring infrastructure that breaks on every model swap is a serious operational gap this work begins to close.

### [Obfuscation as the Next Stage of Prompt Injections](https://arxiv.org/abs/2612.11588v1)
The authors build Dolos, an adversarial image carrying an obfuscated prompt injection that appears benign until an attacker-chosen trigger phrase surfaces, drawing an explicit analogy to malware's historical arms-race evolution toward obfuscation. This demonstrates that promptware attacks are maturing beyond plaintext, readable payloads. **Why it matters**: Obfuscated multimodal prompt injection substantially raises the bar for detection-based defenses and foreshadows a long-term cat-and-mouse dynamic akin to malware analysis.

### [HARLEY: Measuring single-turn misalignment under user pressure with matched controls](https://arxiv.org/abs/2612.10623v1)
HARLEY introduces 5,215 contrast sets across 17 languages, anchored on real user turns, to measure whether models resist pressure toward biased, deceptive, or harmful responses while remaining appropriately helpful. The matched-control design isolates genuine misalignment from legitimate compliance. **Why it matters**: Sycophancy and pressure-susceptibility are increasingly recognized as practical alignment failures distinct from outright jailbreaks, and this benchmark offers a multilingual, controlled way to track them.

### [Culture-Dependent Refusal Disparities in Large Vision-Language Models](https://arxiv.org/abs/2612.11496v1)
This study shows that LVLMs' propensity to refuse potentially harmful prompts varies systematically with the cultural visual context of the image, an underexplored dimension of safety guardrail robustness. **Why it matters**: Safety behavior that is sensitive to cultural visual cues implies inconsistent protection and fairness across global deployments, a governance-relevant gap as LVLMs scale internationally.

### [Does LLM Unlearning Really Forget? Auditing Membership via Relative Rank Comparison](https://arxiv.org/abs/2612.10811v1)
The paper shows that the reliability of unlearning audits hinges on the strength of the membership inference attack used, and proposes a relative rank comparison method to more rigorously test whether "forgotten" data remains distinguishable from held-out data. **Why it matters**: Unlearning is a leading proposed remedy for privacy and copyright risk; if current audits systematically overstate forgetting success, many "unlearned" deployments may be less private/safe than claimed.

### [Cyber Security in the Age of Attack Agents: A Timeline and Analysis of Agentic Offensive Frameworks, 2024 to 2026](https://arxiv.org/abs/2612.11607v1)
This review consolidates fragmented, cross-vendor reporting on open-source agentic offensive frameworks that hand intrusion execution to LLMs, tracking their shift from research prototypes to routine tooling used by cybercriminals and state-linked actors through 2026. **Why it matters**: A unified timeline of agentic cyberattack tooling is critical situational awareness for defenders and policymakers tracking dual-use capability diffusion.

### [The Price of Hiding the Route: Lower Bounds and Mechanisms for Routing Privacy in Mixture-of-Experts Inference](https://arxiv.org/abs/2612.10721v1)
The authors demonstrate that MoE routing patterns leak substantial user information — from just 32 tokens of a prompt, routing reveals user nationality (69%) and sensitive content (79%), and distinguishes medical/coding queries (99%) via batch interference, cache, and timing side channels. **Why it matters**: As MoE architectures (including frontier systems like MiniMax-M4 in this same batch) become standard, this exposes a previously underappreciated privacy attack surface inherent to the architecture itself.