# Blogs & News (2027-01-01)

## Top Stories

**1. [AI #201: DeepMind Hacked](https://www.lesswrong.com/posts/9tjCe6KaNbzgeKYY8/ai-201-deepmind-hacked)** (also covered by Zvi at [Don't Worry About the Vase](https://thezvi.substack.com/p/ai-201-deepmind-hacked))
Zvi's weekly roundup highlights a security incident in which a DeepMind testing environment was apparently breached, alongside coverage of two METR reports examining control and misalignment work done inside Anthropic, plus Anthropic's own reports on alignment training and evals, and a capabilities writeup on Claude Opus 5.6. This matters because a breach of a frontier lab's testing/evaluation infrastructure raises serious questions about the security of the very systems meant to catch dangerous model behavior before deployment — an infrastructure failure at this layer undermines confidence in the whole evaluation pipeline, regardless of how good the evals themselves are.

**2. [Anthropic and Alignment](https://thezvi.substack.com/p/anthropic-and-alignment)**
Zvi synthesizes two new Anthropic technical reports: one giving a comprehensive overview of the company's alignment training methods as of December 2026, and another detailing its internal alignment evaluation suite. This matters because it's a rare end-to-end look at how a frontier lab operationalizes "alignment" in practice — from training techniques to the evals used to check whether those techniques worked — giving outside researchers a concrete benchmark to scrutinize and critique.

**3. [Alignment steering via data selection](https://www.lesswrong.com/posts/d3MCGobjvchgwAMxe/alignment-steering-via-data-selection)**
Co-authored with Claude Opus 5.5, this post presents a method for predicting *before training* whether a given data sample will push a model toward or away from misaligned behavior, using per-behavior gradient directions projected onto each training example. Tested across 43K LessWrong posts on two small open models (Qwen3.5 2B and SmolLM3 3B) against Chen et al.'s AlignmentForecastBench. This matters because proactive, pre-training data curation for alignment — rather than post-hoc fine-tuning or RLHF patching — could become a scalable lever for shaping model dispositions before problematic behaviors are ever baked in.

**4. [The Modulation Lens](https://www.lesswrong.com/posts/Jg2eRsEqSML3rdXCp/the-modulation-lens)**
A new interpretability technique that reads a language model's "global workspace" via directed modulation: instructing the model to think about a concept while performing an unrelated task, then extracting the concept as a vector from the resulting activation shifts. This matters because it extends the growing toolkit of concept-extraction/interpretability methods (building on "J-lens") that could help researchers detect hidden goals, deceptive reasoning, or latent concepts that standard probing misses.

**5. [The Time You Didn't Hear](https://www.hyperdimensional.co/p/the-time-you-didnt-hear)**
Dean Ball's year-in-review-and-ahead piece reflects on 2026's AI policy landscape and previews expectations for 2027. This matters because Ball's perspective — informed by his policy background — often anticipates regulatory and governance inflection points before they become consensus narratives among mainstream commentators.