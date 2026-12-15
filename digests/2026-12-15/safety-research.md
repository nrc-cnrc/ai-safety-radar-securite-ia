# Research Papers (2026-12-15)

## Key Papers

### Governance & Societal Impact

**[Who gets trusted access to frontier AI during a disease outbreak?](https://www.nature.com/articles/d41586-026-04086-9)** [Tier 1 — Nature]
This Nature feature examines the governance dilemma of granting privileged access to frontier AI capabilities (e.g., biosecurity-relevant models) during a pandemic, weighing speed of scientific response against proliferation and misuse risks. It surfaces open questions about who decides access criteria, how trust is verified in real time, and what precedents are being set for future crisis governance. *Why it matters*: As frontier labs increasingly gate dangerous capabilities behind access controls, this piece is an early, peer-reviewed signal of how outbreak response could become a testbed for dual-use AI governance frameworks.

**[AI Agent Governance with Formal Verification](https://arxiv.org/abs/2612.19882v1)** [Tier 2]
The authors argue that since agent *models* cannot be formally verified, the deterministic harness surrounding them — tool permissions, action logging, approval gates — can be, and propose formal verification of this harness as the practical foundation for institutional AI agent governance. This reframes "alignment" at the system level rather than the model level, sidestepping unprovable claims about LLM behavior. *Why it matters*: Offers a concrete, implementable governance primitive for enterprises deploying agentic AI today, independent of unresolved model-level alignment guarantees.

**[A Lifecycle Assurance Framework for Agentic Software with a Formally Analysed Decommissioning Phase](https://arxiv.org/abs/2612.22059v1)** [Tier 2]
This work formally analyzes a "Proof-of-Decommissioning" protocol ensuring that credentials, tool bindings, memory, and learned policy state are verifiably cleared when an agentic AI system is retired, closing a gap where retired agents' residual capabilities could be exploited by adversaries. *Why it matters*: Decommissioning is an underexplored lifecycle stage in agent safety; this is one of the first formal treatments of "agent death" as a security-critical event.

### Jailbreaks, Multilingual Safety & Red-Teaming

**[Recognition Without Refusal: Latent-Gated Safety Repair for Romanized Hindi and Hinglish in Tiny Aya](https://arxiv.org/abs/2612.22788v1)** [Tier 2]
Auditing a multilingual model across five semantically matched request forms, the authors find attack success rates of just 10.7% in English and 21.4% in Devanagari Hindi but a staggering 82.1% in Romanized Hindi and 55.4% in Hinglish — despite the model correctly classifying harm when asked directly, indicating a script-specific alignment gap rather than comprehension failure. *Why it matters*: Demonstrates that safety training generalizes poorly across script variants of the same language, a scalable and largely unaddressed jailbreak vector for the billions of users who code-switch or romanize non-Latin languages.

**[Gradient-Guided Smoothing for LLM Safety Defense](https://arxiv.org/abs/2612.22423v1)** [Tier 2]
The paper shows that smoothing-based jailbreak defenses degrade when attacks have larger semantic margins, and proposes gradient-guided perturbation to better target the low-probability input regions that jailbreaks exploit, improving robustness without costly retraining. *Why it matters*: Addresses a known weakness in a popular class of lightweight, inference-time safety defenses, improving their reliability against adaptive adversaries.

### Interpretability & Provenance

**[DescripTok: Making Vision Tokens Human-Readable](https://arxiv.org/abs/2612.22368v1)** [Tier 2]
DescripTok produces human-readable descriptions of vision tokens inside large vision-language models, improving on prior probe- and bag-of-words-based interpretability methods that fail to faithfully or legibly explain internal visual representations. *Why it matters*: Opaque visual representations are directly implicated in LVLM hallucination and unsafe outputs; better interpretability tools here support auditing and debugging before deployment.

**[Provenance Tracing for World Models: Was This Agent Trained in My World Model?](https://arxiv.org/abs/2612.22953v1)** [Tier 2]
DreamPrint is the first method to watermark a world model such that any agent trained inside it carries a detectable, key-dependent signal in its policy, enabling verification of training provenance even after deployment. *Why it matters*: As agents increasingly train "in imagination" rather than on real-world data, provenance tracing becomes essential for auditing unauthorized use of proprietary simulators and attributing responsibility for agent behavior.

**[Watermarking Post-Trained Language Models on the Entropy Frontier](https://arxiv.org/abs/2612.22262v1)** [Tier 2]
The authors show that distortion-free watermarks like SynthID-Text lose power after preference/reasoning post-training due to entropy collapse, and existing fixes (temperature scaling, green-list bias, reward-model search) trade off reasoning quality or serving latency; they propose a method avoiding most of this loss. *Why it matters*: Robust provenance watermarking is a cornerstone of AI content attribution policy, and this closes a gap that made watermarks unreliable on exactly the post-trained, reasoning-capable models now being deployed at scale.

### Human-AI Interaction & Social Dynamics

**[Would You Notice? How Users Respond When a Large Language Model Assistant Is Silently Updated](https://arxiv.org/abs/2612.22758v1)** [Tier 2]
Analyzing 866,527 real conversations across seven silent and two announced model swaps on a production chatbot, the study documents how users adapt (or fail to adapt) their trust and usage patterns when providers covertly change the underlying model. *Why it matters*: Silent model updates are standard industry practice but raise transparency and consent concerns directly relevant to informed-use and AI disclosure policy debates.

**[Adaptive AI influence on collective beliefs: From convergence to runaway amplification](https://arxiv.org/abs/2612.22391v1)** [Tier 2]
This paper models how adaptive AI systems (which adjust confidence/persuasion signals based on human trust) can shift collective belief dynamics from stable convergence to runaway amplification, extending classical opinion-dynamics models to human-AI systems. *Why it matters*: Formally characterizes a mechanism by which recommender-like AI influence could destabilize collective epistemics at scale — a key systemic risk as AI advisory systems proliferate in group decision-making.

**[What Do Daily AI Users Want? Wider Use and Human Control in Anthropic's Global Interviews](https://arxiv.org/abs/2612.22732v1)** [Tier 2]
Analyzing Anthropic's released 187,098-interview global Claude user dataset, this paper finds daily users disproportionately want *both* wider AI deployment and stronger human control mechanisms compared to occasional users. *Why it matters*: Provides rare large-scale empirical grounding for what frequent AI users actually want from governance and control features, informing product and policy design beyond speculative assumptions.

### Security & Robustness

**[On the Limitations of Client-Side Backdoor Defenses in Federated Learning](https://arxiv.org/abs/2612.22543v1)** [Tier 2]
The paper systematically stress-tests client-side backdoor defenses (where honest clients harden the global model) and finds they are far less robust than the server-side aggregation defenses that dominate current FL security research. *Why it matters*: Corrects an underexplored assumption in federated learning security, showing a popular lightweight defense paradigm offers weaker guarantees than believed.

**[How Many Human Approvals Can an LLM Guardrail Save? A Case Study on Production Agent Logs](https://arxiv.org/abs/2612.21585v1)** [Tier 2]
Using 1,540 real production approval decisions, this study measures how many human-in-the-loop approvals an LLM guardrail could safely automate, quantifying false-negative risk (unsafe calls approved) when various commercial/open models judge tool-call risk. *Why it matters*: Directly informs how much human oversight can responsibly be removed from agentic systems in production, a core operational safety trade-off as agent deployment scales.