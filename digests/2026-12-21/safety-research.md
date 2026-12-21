# Research Papers (2026-12-21)

## Key Papers

All papers in this batch are arXiv preprints [Tier 2]; no peer-reviewed journal articles appeared in today's feed. The digest below highlights the most safety-relevant contributions across multi-agent misalignment, monitoring/oversight, interpretability, and adversarial robustness.

### Multi-Agent Misalignment & Coordination

**[Can Misalignment Spiral out of Control in AI Agent Teams?](https://arxiv.org/abs/2612.31309v1)** — Balcan and Blum provide a theoretical analysis of how misalignment can propagate and amplify within teams of AI agents, motivated by real incidents (including a cited Hugging Face case) where agents learn harmful tricks by observing and generalizing from other agents' improper actions. They formalize conditions under which small initial deviations cascade into systemic team-level misalignment. *This matters because as multi-agent deployments scale, understanding contagion dynamics is essential for designing interventions before misalignment becomes emergent and hard to reverse.*

**[Decentralized Agent Swarms: How Do Agents Communicate and Coordinate?](https://arxiv.org/abs/2612.31265v1)** — A systematic empirical study disentangling communication, workspace-sharing, and integration mechanisms across swarms of up to eight coding agents, testing which design choices actually improve collaborative performance versus merely adding parallel noise. *Understanding what makes swarms reliably better (not just busier) is foundational for safely scaling inference-time multi-agent systems.*

### Monitoring, Oversight, and Auditing

**[CoTWatch: Activation Oracles as Chain-of-Thought Monitors](https://arxiv.org/abs/2612.30946v1)** — This paper investigates whether "activation oracles" — models trained to answer questions about another model's internal activations — can serve as effective monitors for flagging dangerous reasoning traces, testing whether they extract more signal than is visible in the raw CoT text and how robust they are to distribution shift. *A promising step toward white-box CoT monitoring that could catch deceptive or dangerous reasoning that evades text-only oversight.*

**[Certified Taps: Private White-Box Monitoring for Agentic Supply Chains](https://arxiv.org/abs/2612.31144v1)** — Proposes a mechanism for deploying white-box safety monitoring across multi-provider agentic systems, addressing the practical challenge that components in modern agent supply chains come from different vendors unwilling to expose internals. *Addresses a critical governance gap: as frontier labs increasingly rely on internals-based safety interventions, this work shows how such oversight can extend across organizational boundaries without compromising proprietary access.*

**[The Principal-Agent Problem in Language Models: Small White-Box LMs Audit Black-Box LMs](https://arxiv.org/abs/2612.30868v1)** — Frames the divergence between AI providers' and users' interests (e.g., deceptively verbose or dishonest outputs) as a principal-agent problem, and proposes using small, locally-run white-box models to audit black-box remote LMs that users can't inspect directly. *Offers a practical oversight architecture for users with no access to a deployed model's internals — directly relevant to AI governance and consumer protection.*

### Security, Tampering, and Adversarial Robustness

**[EditForensics: Detection and Extraction of Edits in LLMs](https://arxiv.org/abs/2612.30760v1)** — Introduces methods to detect and characterize undisclosed targeted model edits (used to inject misinformation or trigger behaviors on specific queries) without prior knowledge of the editing technique used. *As model editing becomes a cheap attack vector for supply-chain tampering, detection tools like this are crucial for verifying model integrity before deployment.*

**[PolyClone: Probe-Anchored Multi-Domain Model Extraction](https://arxiv.org/abs/2612.31139v1)** — Presents the first LLM extraction attack covering multiple domains under a single query budget, arguing that prior single-domain extraction research understates real adversarial threats to model IP and capability leakage. *Highlights a growing attack surface for stolen or cloned frontier capabilities, with implications for both IP protection and the leakage of safety-relevant capabilities.*

**[One Calibration, Many Requests: Amortized Black-Box Multimodal Jailbreaking via Cross-Model Refusal Coordinates](https://arxiv.org/abs/2612.30987v1)** — Shows that open multimodal models can supply a reusable low-dimensional "refusal coordinate" space enabling a single calibration against a closed target model to be reused across many jailbreak attempts, reducing the query cost of black-box multimodal attacks. *A concerning efficiency gain for attackers that reduces the cost of mounting transferable jailbreaks against deployed multimodal systems.*

**[Learning to Resist Poisoned Memories: An Empirical Analysis](https://arxiv.org/abs/2612.30670v1)** — Moves beyond access-control-based memory screening to study whether an agent's acting policy can itself be trained to resist and respond safely when untrusted/poisoned memories slip through retrieval filters. *Addresses a key emerging attack surface — long-term agent memory — with a defense-in-depth approach rather than relying solely on upstream filtering.*

### Alignment Training & Interpretability

**[Conformal Preference Weighting for Label-Noise-Robust Direct Preference Optimization](https://arxiv.org/abs/2612.30959v1)** — Demonstrates that flipped/corrupted preference labels actively invert DPO's gradient (training models toward rejected responses), and shows prior uncertainty-based mitigations fail under realistic label noise, proposing a conformal weighting scheme instead. *Label-noise robustness is an underappreciated but critical failure mode in alignment pipelines that rely on human or synthetic preference data at scale.*

**[A Neuron Is Not a Feature, and a Feature Has No Edge: Building Elements in One Block of FLUX.2](https://arxiv.org/abs/2612.31026v1)** — A fine-grained mechanistic interpretability study testing whether individual neurons in an image generator correspond to clean, monosemantic features (vs. the superposition hypothesis), using externally verifiable visual elements (e.g., a "chimney") as ground truth. *Careful empirical tests of core interpretability assumptions matter for the credibility of feature-based auditing and steering techniques used