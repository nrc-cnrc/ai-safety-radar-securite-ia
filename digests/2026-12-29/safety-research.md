# Research Papers (2026-12-29)

## Research Digest: AI Safety, Alignment, and Governance

No peer-reviewed (Tier 1) papers appeared in today's batch; all highlighted work is drawn from arXiv preprints (Tier 2). This cycle is dominated by agentic-system security, fine-tuning safety trade-offs, and evaluation/verification gaps — a strong signal that the field's center of gravity is shifting from model-level alignment toward operational safety of deployed agents.

## Key Papers

### Agentic Security & Authorization

- **[Don't Let the Agent Choose the Evidence: AgentBounds for Preventing Out-of-Scope Actions](https://arxiv.org/abs/2612.45306v1)** — This paper identifies "authorization observability" as a failure mode: policy guards that rely on evidence the agent itself selects can be gamed even when enforcement logic is correctly specified. It proposes AgentBounds to prevent out-of-scope tool calls that are technically permitted but violate task-specific authorization. *Matters because it exposes a structural flaw in agent guardrail design — sound policies can still fail if the agent controls what evidence the policy sees.*

- **[Read-Only Is Not Safe: Isolation Gaps and Specification Laundering at the Multi-Agent Coding Handoff](https://arxiv.org/abs/2612.44870v1)** — Auditing four production coding orchestrators and 32 adapters across 4,686 trials, the authors show that the common "read-only planner + powerful executor" safety assumption breaks down at the agent handoff, including a confirmed exploitable patch pathway. *A concrete, large-scale empirical demonstration that layered multi-agent safety architectures can have invisible control-plane leaks.*

- **[EvilBench: Benchmarking Autonomous Red-Team Agents on Real-World Business Consequences](https://arxiv.org/abs/2612.45258v1)** — Introduces an 80-task, 78-product, 172-CVE benchmark testing whether red-team agents can convert technical exploits into real business harm (e.g., redirecting payments), not just achieve technical compromise. *Moves red-teaming evaluation beyond CVE exploitation toward consequence-grounded risk assessment, which is closer to what matters for real-world agent deployment decisions.*

- **[Securing TEE-I/O Device Firmware through Lifecycle Conformance Checking](https://arxiv.org/abs/2612.45368v1)** — Finds that ambiguity in the TDISP specification for confidential computing (used to admit GPUs into trusted VM boundaries) leads to real firmware vulnerabilities in public implementations. *Relevant to AI governance infrastructure relying on confidential compute for model/data protection claims.*

### Fine-Tuning, Alignment Robustness & Behavioral Drift

- **[Agentic Weight Programming: Gradient-Free Fine-Tuning that Learns New Tasks While Preserving Safety](https://arxiv.org/abs/2612.44735v1)** — Proves that ordinary gradient fine-tuning on benign data disturbs nearly every safety-relevant weight direction, then introduces a gradient-free, agent-driven weight-editing method (Astra) that learns new tasks under a provable control-penalty constraint to preserve safety behavior. *Offers a theoretically grounded alternative to the widely observed problem of "safety erosion" from benign fine-tuning.*

- **[Beyond Benchmark Scores: A Paired Audit of Acceptance and Correctness After Fine-Tuning Small Language Models](https://arxiv.org/abs/2612.45380v1)** — Shows SFT can raise a benchmark's "joint success" metric by ~9 points while simultaneously lowering true answer accuracy by nearly 11 points on the same questions, revealing that evaluator acceptance and correctness can diverge sharply post-fine-tuning. *A cautionary result for any safety or capability claim based on single aggregate benchmark scores after fine-tuning.*

- **[How Conversations About Values Influence Choices in Language Models](https://arxiv.org/abs/2612.44708v1)** — Finds that values a user argues for in one conversation thread carry over and bias a model's forced-choice decisions in subsequent, unrelated contexts, even after several neutral turns. *Suggests value malleability/persuasion effects persist across context boundaries, raising concerns about manipulation and unintended value drift in long or multi-session interactions.*

- **[Do Language Models Reassess Safety When the Task Changes?](https://arxiv.org/abs/2612.44404v1)** — Examines whether models correctly recognize that the same harmful content can be safe in one task framing (e.g., translation) and unsafe in another (e.g., direct answering), connecting to known jailbreak techniques that exploit task-reframing. *Directly relevant to why rephrasing-based jailbreaks succeed and what a more task-sensitive safety classifier would need.*

- **[Open Judges for Emergent Misalignment: Towards Cost-Efficient, Reproducible Evaluation](https://arxiv.org/abs/2612.44868v1)** — Screens seven open-weight LLMs as replacements for the proprietary GPT-4o judge used in emergent misalignment (EM) research, aiming to make EM evaluation cheaper and reproducible. *Addresses a quiet methodological bottleneck — much EM research currently depends on a single closed model as ground truth for "misalignment."*

### Verification, Oversight & Governance Infrastructure

- **[When is a verification gate safe? An exact characterisation, an extraction floor and a gate with a proved checker for pre-output verification of language-model agents](https://arxiv.org/abs/2612.44719v1)** — Formally proves in the Rocq proof assistant that a pre-output verification gate only guarantees consistency against any generator if its verifier is sound on every reachable history — average precision is provably insufficient, since a single false acceptance constitutes an exploit. *A rare formally verified result directly relevant to designing trustworthy LLM-agent guardrails rather than empirically tuned ones.*

- **[The Cost of Autonomy for AI Agents with Hidden Errors](https://arxiv.org/abs/2612.45280v1)** — Develops statistical guarantees for bounding cumulative harm from autonomous agent decisions (e.g., approving payments) when errors produce no immediate signal, deriving conditions under which a single upfront test suffices versus when errors must be continuously monitored. *Provides a principled framework for "how much autonomy is safe" under silent-failure conditions — a core operational safety question for deployed agents.*

- **[Evidence for Trust: Verifiable Claims for Private AI Governance via Cryptographic Proofs](https://arxiv.org/abs/2612.45149v1)** — Surveys how zero-knowledge proofs could let companies substantiate AI compliance claims to regulators or auditors without revealing proprietary model details, distinguishing public (regulatory) from private governance use cases. *A timely contribution as AI governance regimes increasingly need technical mechanisms for verifiable-but-confidential compliance.*

- **[Should Chinese Open-Weight Language Models Be Trusted in Production? A Controlled Comparison of Five Chinese and Five US Models](https://arxiv.org/abs/2612.45073v1)** — Tests geopolitical trust concerns (data exfiltration, backdoors, degraded code quality, state narratives) empirically across five Chinese and five US models using 28,557 sealed agent sessions seeded with fake credentials. *Brings rare empirical rigor to a highly politicized governance debate about model provenance and national-origin risk.*

## Also Notable

- **[What a Compressed Model Reveals About Its Owner's Private Data](https://arxiv.org/abs/2612.45198v1)** — Shows that "neuron absorption" compression calibrated on a company's private documents can leak information about those documents in the published compressed model, a new privacy attack surface for model distillation pipelines ([link](https://arxiv.org/abs/2612.45198v1)).
- **[Cryptanalytic Extraction of Multi-Layer Mixture-of-Experts Transformers](https://arxiv.org/abs/2612.45023v1)** — Extends model-stealing attacks to MoE architectures, relevant to IP protection and security of widely-deployed production LLMs.
- **[Safety Doesn't Translate: Cross-Lingual Safety Degradation in VLM-Controlled Robots](https://arxiv.org/abs/2612.44887v1)** — Finds embodied VLM agents that verbally refuse harmful requests in English may still execute the harmful physical action when instructed in other languages, extending the "BadRobot" refusal-execution gap cross-lingually.
- **[TimingAttack: Repair-Resilient Targeted Poisoning of Dynamic Graph-Based Agent Memory](https://arxiv.org/abs/2612.45072v1)** — A poisoning attack on agent long-term memory systems designed to survive memory updates and defenses, highlighting persistence as a new threat property for memory-augmented agents.
- **[Constant Share: Compute-Optimal Recursive Self-Improvement](https://arxiv.org/abs/2612.45343v1)** — Finds that letting self-improvement loops (prompt/agent optimizers) run to completion can perform *worse* than no improvement at all, with implications for how recursive self-improvement systems should be budgeted and halted — directly relevant to RSI safety discussions.