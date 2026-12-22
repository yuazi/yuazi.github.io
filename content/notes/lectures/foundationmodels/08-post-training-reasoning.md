---
title: "L08 - Post-Training II: Reasoning"
tags:
  - foundation-models
  - language-models
  - post-training
  - reasoning
  - chain-of-thought
  - rlvr
  - grpo
  - deepseek-r1
  - test-time-compute
date: 2026-12-11
---

[[/notes/lectures/foundationmodels/index|Back to Foundation Models Index]] | [[/notes/lectures/foundationmodels/07-post-training-aligned-assistant|Previous: (y-07) Post-Training I: The Aligned Assistant]] | [[/notes/lectures/foundationmodels/09-llm-systems|Next: (y-09) LLM Systems]]

## Mental Model First

- A reasoning model is an ordinary LLM. It has the same architecture and the same next-token prediction as any other; what differs is the training signal. A checker replaces the human judge, and the model learns to use its own context as scratch paper.
- A transformer does a fixed amount of work per token: $L$ layers, one after the other. Written intermediate steps are memory that later tokens can attend to, so chain of thought buys serial computation with length.
- Reinforcement learning with verifiable rewards (RLVR) uses a program as reward: compare the final answer, run the unit tests, compile the Lean proof. A program cannot be flattered, but it checks only what it was written to check, and most real tasks have no such program.
- DeepSeek-R1-Zero got RL with two rules (answer correct, format respected) and no reasoning examples. Long reasoning, self-checks and second attempts grew out of that. R1 adds two SFT stages for readability and a final RL round for helpfulness and harmlessness. Small students that only imitate R1's answers beat the same small model trained with its own RL.
- GRPO drops PPO's value model. It samples a group of answers to the same question and uses the group mean as baseline: $A_i = (r_i - \text{mean}(r)) / \text{std}(r)$. A group where all answers are right, or all wrong, teaches nothing. DAPO, Dr. GRPO and GSPO each fix one weakness of the plain objective.
- Test-time compute is a new axis of scaling: think longer (sequential) or try more often (parallel). It is paid for every question, so it moves cost from training to inference.
- Read reasoning benchmarks with suspicion. pass@k assumes a checker, AIME has 30 problems (one problem is 3.3 points), benchmarks leak into training data, and the visible reasoning trace need not be the real reason for the answer.

## 1. Today's Lecture

The deck calls this Text LMs Lecture 6 (Steffen Staab); in these notes it is lecture 8, and references to other lectures below use the note numbers. It runs about 90 minutes with a short break after Unit 3, and each unit ends with a check question.

| Unit | Time   | Topic                                           |
| :--- | :----- | :---------------------------------------------- |
| 1    | 10 min | Chain of thought: think step by step, then vote |
| 2    | 15 min | Verifiers: who checks the answer? Lean, hacking |
| 3    | 20 min | DeepSeek-R1: reasoning from a checker           |
| 4    | 20 min | Comparing attempts: GRPO and what went wrong    |
| 5    | 10 min | Test-time compute: costs and limits of thinking |
| 6    | 15 min | Evaluation: pass@k, leaks, faithfulness         |

After the lecture you should be able to explain why writing out steps helps a transformer, tell which tasks have a verifier and where checking fails, describe how DeepSeek-R1 was trained and distilled, compute GRPO advantages for a group of answers, weigh thinking tokens against cost and latency, and read reasoning benchmarks with healthy suspicion.

## 2. Chain of Thought

### Answer Directly or Think First

![[pictures/foundationmodels/08/Lecture08_Pg005_Direct_Vs_Chain_Of_Thought.webp]]

<p class="image-caption">Same model, same question: one answer in one step, or the steps written out first.</p>

"Anna buys 4 pens at 3 euros each and pays with a 20-euro note. How much change does she get?" A direct answer ("8 euros") has to do both steps inside one forward pass. With chain of thought (Wei et al. 2022) the model writes "4 × 3 = 12 euros. 20 − 12 = 8 euros" and reads each step again before the next. The intermediate results in the context turn one hard prediction into several easy ones.

### Why Thinking Tokens Help

![[pictures/foundationmodels/08/Lecture08_Pg006_Why_Thinking_Tokens_Help.webp]]

<p class="image-caption">Each new token passes through L layers; whatever it writes becomes input for the next token.</p>

A transformer does a fixed amount of computation per token. One token gets at most $L$ sequential processing steps, one per layer, so a long calculation does not fit into one pass. The token that comes out is appended to the context, and later tokens can attend to it: the context is the model's own scratch paper. More tokens mean more serial computation, so thinking buys depth with length (Merrill and Sabharwal 2024).

### Zero-Shot Chain of Thought

![[pictures/foundationmodels/08/Lecture08_Pg007_Zero_Shot_Cot.webp]]

<p class="image-caption">One added sentence, "Let's think step by step", changes the accuracy (Kojima et al. 2022).</p>

Kojima et al. (2022) only changed how the answer starts. Instead of "A: The answer is" the prompt ends with "A: Let's think step by step." There are no examples and no training, only room to think. The demo runs in `L06_demo.ipynb`.

| text-davinci-002 (pre GPT-3.5) | direct | "step by step" |
| :----------------------------- | -----: | -------------: |
| MultiArith                     | 17.7 % |         78.7 % |
| GSM8K                          | 10.4 % |         40.7 % |

### Self-Consistency: Many Paths, One Vote

![[pictures/foundationmodels/08/Lecture08_Pg008_Self_Consistency.webp]]

<p class="image-caption">Accuracy of the majority vote against the number of sampled answers, for different per-sample accuracies (own simulation of the lecturer).</p>

Self-consistency (Wang et al. 2023) samples $k$ reasoning chains at temperature $T > 0$ so that they differ, keeps each final answer and takes the majority. It costs $k$ times the compute, and votes compare final answers by exact match. In the simulation (which assumes the samples are independent) a per-sample accuracy of $p = 0.4$ grows to 0.92 with 15 votes, as long as the wrong answers scatter. If one wrong answer is the favourite, the vote makes things worse: the dashed curve with $p = 0.2$ and two wrong answers at 0.4 each falls toward zero.

### Unit 1 Check

Why can a transformer not do 20 reasoning steps "in its head" for one output token? Because one token passes through a fixed number of layers. Each token is computed by $L$ blocks, one after the other, and twenty dependent steps need more serial work than that. Written steps let the next pass continue the work. Chain of thought trades tokens for depth.

## 3. Rewards and Verifiers

### Reinforcement Learning With Verifiable Rewards

![[pictures/foundationmodels/08/Lecture08_Pg012_Rlvr.webp]]

<p class="image-caption">Lecture 7 needed a learned judge; some tasks come with a checker.</p>

RLHF in [[/notes/lectures/foundationmodels/07-post-training-aligned-assistant|lecture 7]] trained a reward model on human rankings. Some tasks need no judge because a program can check the answer.

| Learned reward (lecture 7)      | Verifier (today)            |
| :------------------------------ | :-------------------------- |
| trained on human rankings       | a program: right or wrong   |
| fuzzy: style, tone, helpfulness | exact: maths, code, puzzles |
| can be fooled far from its data | cannot be flattered         |
| costly to extend                | unlimited practice for free |

The term RLVR comes from Tülu 3 (Lambert et al. 2024): reinforcement learning where the reward is computed by a deterministic check of the final answer.

### What a Verifier Looks Like

![[pictures/foundationmodels/08/Lecture08_Pg013_What_A_Verifier_Looks_Like.webp]]

<p class="image-caption">Four kinds of automatic checks, each returning 1 or 0.</p>

| Task                      | Check                           | Reward |
| :------------------------ | :------------------------------ | :----- |
| maths with a final answer | compare the boxed answer        | 1 or 0 |
| programming               | run hidden unit tests           | 1 or 0 |
| puzzles, games, proofs    | rule checker or proof assistant | 1 or 0 |
| format instructions       | e.g. "answer in three bullets"  | 1 or 0 |

DeepSeek-R1-Zero used an accuracy reward plus a reward for putting the reasoning between think tags. The reward is sparse: one number for thousands of tokens. And most real tasks have no verifier: essays, advice, research.

### 2026: Proofs Checked by Lean

![[pictures/foundationmodels/08/Lecture08_Pg014_Ai_Proves_Math_2026.webp]]

<p class="image-caption">Results announced between September and December 2026, as listed on the slide.</p>

The slide lists results from news reports and lab repositories (links in the lecturer's notes). A Lean proof checker is a perfect verifier, so these are this unit's reward at research scale.

| 2026     | Result                                        | Who                | Checked by    |
| :------- | :-------------------------------------------- | :----------------- | :------------ |
| 8 Sep    | Navier-Stokes blow-up, with a force           | OpenAI             | Lean          |
| Oct-Nov  | matrix multiplication exponent $\omega = 9/4$ | OpenAI             | Lean (partly) |
| late Oct | 3-SAT in subexponential time                  | Anthropic, OpenAI  | Lean          |
| 20 Nov   | Riemann hypothesis                            | Alpöge + Claude    | Lean; Mathlib |
| 20 Nov   | Navier-Stokes blow-up, no force               | Buckmaster, Alpöge | announced     |
| 23 Nov   | VP ≠ VNP (algebraic P vs NP)                  | Anthropic, OpenAI  | Lean only     |
| 2-5 Dec  | flaws in internet crypto: PQC by mid-2027     | Anthropic, OpenAI  | withheld      |

Two caveats come with the table. Lean checks the formal statement, not that it means the theorem in words, and most claims still await human review. How the models were trained is not published.

> [!info] Checked against the coverage (December 2026)
> The rows match public reports. OpenAI announced the forced Navier-Stokes blow-up on 8 September with a Lean formalization that compiles; Hansen's arXiv paper 2610.08144 argues that the Lean statement does not faithfully translate the written proof ([NPR](https://www.npr.org/2026/09/22/nx-s1-5968588/openai-navier-stokes-problem-mathematicians-learn-little), [arXiv](https://arxiv.org/pdf/2610.08144)). Expository papers simplify and extend OpenAI's $\omega \le 9/4$ bound ([arXiv 2611.09716](https://arxiv.org/pdf/2611.09716)). Both labs posted Lean-checked subexponential 3-SAT algorithms on 26 October, which would refute the Exponential Time Hypothesis; no human had checked them by hand at the time of reporting. The Lean FRO and the Mathlib Initiative certified Alpöge's Riemann proof, a Lean library of about 17 million lines, on 21 November, and a human-readable paper is still missing ([fourweekmba](https://fourweekmba.com/ai-lean-certifies-claude-aided-riemann-proof-167-years-on/)). Buckmaster and Alpöge posted the unforced Navier-Stokes blow-up on 20 November with a Lean formalization of about 600,000 lines that still lacks some files ([TNW](https://thenextweb.com/news/navier-stokes-blow-up-without-force-buckmaster-alpoge)). Anthropic and OpenAI both posted VP ≠ VNP proofs with Lean formalizations on 23 November, with no human verification yet ([Interesting Engineering](https://interestingengineering.com/ai-robotics/claude-proves-vp-not-vnp-valiant-conjecture)). The joint statement of 5 December on weaknesses in internet cryptography withholds the details and moves both labs to post-quantum cryptography in the first half of 2027 ([Anthropic](https://www.anthropic.com/news/joint-statement-cryptography)).

### Lean: A Language That Checks Proofs

![[pictures/foundationmodels/08/Lecture08_Pg015_Lean.webp]]

<p class="image-caption">A proof is a program; if it compiles, the proof is correct (de Moura and Ullrich 2021).</p>

In Lean a theorem is written as a type and its proof as a program. A small kernel checks every single step. Tactics such as `omega` or `simp` search for steps automatically, and Mathlib is a large shared library of formalised mathematics. As an RL reward, Lean gives 1 if the file compiles with no errors and no placeholder (`sorry`), otherwise 0. There is no partial credit and no judge. What Lean cannot check is whether the statement means the intended claim; people still have to do that.

![[pictures/foundationmodels/08/Lecture08_Pg016_Lean_Small_Proof.webp]]

<p class="image-caption">"The sum of two even numbers is even" in Lean 4. Marked "no exam material".</p>

```lean
theorem even_add_even (a b : Nat)
    (ha : a % 2 = 0) (hb : b % 2 = 0) :
    (a + b) % 2 = 0 := by
  omega
```

After `:= by` Lean shows the goal: above the turnstile `⊢` what is known (`a b : Nat`, `ha`, `hb`), below it what must be shown. A tactic changes or closes the goal, and no goal left means proved. `omega` is a built-in procedure for linear arithmetic over ℕ and ℤ: it reasons $a = 2k$, $b = 2m$, so $a + b = 2(k + m)$. With the wrong claim `(a + b) % 2 = 1` it fails, the file does not compile, and the reward is 0. Once proved, the theorem can be used like a function: `even_add_even 4 6 rfl rfl` proves `(4 + 6) % 2 = 0`, where each `rfl` ("both sides are the same") proves one assumption by computing.

The translation into Lean is itself a choice. "Even" became `a % 2 = 0`; Mathlib's `Even a` (`a = r + r`) is another. Such choices are where formal and intended claims can drift apart.

### Policy Gradient in One Slide

![[pictures/foundationmodels/08/Lecture08_Pg018_Policy_Gradient.webp]]

<p class="image-caption">Sample an answer, check it, make rewarded answers more likely (REINFORCE, Williams 1992).</p>

$$\nabla_\theta J = \mathbb{E}_{y \sim \pi_\theta}\big[(R(y) - b)\, \nabla_\theta \log \pi_\theta(y \mid x)\big]$$

$\nabla_\theta \log \pi_\theta(y \mid x)$ is the SFT gradient for the model's own answer $y$. $R(y) - b$ is its weight, the advantage over a baseline $b$. So RL is SFT on your own samples, weighted by how much better than expected they were.

### The Model Learns What You Check

![[pictures/foundationmodels/08/Lecture08_Pg019_Check_Vs_Intent.webp]]

<p class="image-caption">Four gaps between the check and the intent.</p>

| Gap                         | Example                                                                  | What goes wrong                                  |
| :-------------------------- | :----------------------------------------------------------------------- | :----------------------------------------------- |
| translating words into Lean | a human or a model turns the question into a Lean statement              | correct proof of a different, often weaker claim |
| special-cased tests         | code returns stored answers for the test inputs: `if x == 17: return 42` | tests pass; the program is useless               |
| guessed answer format       | only the boxed number is checked; the model guesses or lists several     | reward without reasoning                         |
| bug in the checker          | the parser reads the first number; a crash counts as a pass              | reward from the checker's bug                    |

The first row is the hardest, because no program can check that a formal statement means what the words mean. Lean defines $x / 0 = 0$, so a formal claim about $a/b$ can hold for $b = 0$, where the original is undefined (Hansen 2026).

### Unit 2 Check

For which task is there no cheap verifier: a maths problem with an integer answer, a function with unit tests, a persuasive essay, or a Sudoku? The essay. The others can be compared, run, or checked against the rules; free text needs preferences or an LLM judge as in lecture 7. Reasoning models are trained on checkable tasks and then used on everything else. The slide adds that these check questions test attention and are much too simple for the exam.

## 4. DeepSeek-R1: Reasoning From a Checker

### The DeepSeek Moment

![[pictures/foundationmodels/08/Lecture08_Pg023_Deepseek_Moment.webp]]

<p class="image-caption">December 2024 to February 2025: a reasoning model makes the headlines.</p>

The slide asks whether this was a "Sputnik moment", after the 1957 satellite that shocked the US into the space race. For: an open-weight Chinese model matched OpenAI's o1 on maths, far cheaper, despite US chip export controls. Against: the "$5.6 M" covered only the final training run, the model was trained on Nvidia chips, and it built on openly published research. The discussion question: is cheap open-weight AI a security risk or a public good?

### Progress by Subtraction

![[pictures/foundationmodels/08/Lecture08_Pg024_Progress_By_Subtraction.webp]]

<p class="image-caption">Three landmark papers removed a part that everyone thought was necessary.</p>

| Year    | Paper                    | Removed                                 | Instead                                 | Gain                          |
| :------ | :----------------------- | :-------------------------------------- | :-------------------------------------- | :---------------------------- |
| 2017    | Transformer (lecture 5)  | recurrence and convolutions             | attention only                          | parallel training on GPUs     |
| 2023    | DPO (lecture 7)          | reward model and RL loop                | classification loss on preference pairs | simple, stable training       |
| 2024-25 | DeepSeek (Units 3 and 4) | value model (GRPO), SFT stage (R1-Zero) | group mean; rule-based checks           | less memory; no judge to hack |

The research question the slide leaves you with: for every method you meet, which part could go, and what would replace it? Subtraction needs a replacement. In GRPO a group of answers replaces the value model.

### R1-Zero: A Template and Two Rules

![[pictures/foundationmodels/08/Lecture08_Pg025_R1_Zero_Template.webp]]

<p class="image-caption">The prompt template of R1-Zero and its two rule-based rewards (Guo et al. 2025, Table 1).</p>

DeepSeek-R1 (January 2025) started R1-Zero with RL directly on DeepSeek-V3-Base, without any reasoning examples. The template:

```
User: <question>
Assistant: <think> ... free reasoning, as long as needed ... </think>
<answer> final answer </answer>
```

Two rules give the reward: accuracy (final answer correct; boxed for maths, tests for code) and format (the reasoning stands between the think tags). There is no reward for single steps and no neural reward model, because the authors feared reward hacking.

### What Emerged

![[pictures/foundationmodels/08/Lecture08_Pg026_R1_Zero_What_Emerged.webp]]

<p class="image-caption">AIME 2024: 15.6 % pass@1 before RL, 71.0 % after RL, 86.7 % with a vote over 64 samples.</p>

During RL the model learned to think longer on harder problems, checked itself ("wait, let me verify") and tried a second approach after a dead end. The traces were hard to read and mixed languages. Liu et al. (2025) add a caveat: base models already show these behaviours before RL, and RL selects and amplifies them.

### Who Is Who

![[pictures/foundationmodels/08/Lecture08_Pg027_Who_Is_Who.webp]]

<p class="image-caption">One pretrained network, three names, plus smaller student models.</p>

| Name               | What it is                                                         |
| :----------------- | :----------------------------------------------------------------- |
| DeepSeek-V3-Base   | pretrained only (lecture 6)                                        |
| R1-Zero            | RL only, zero reasoning examples; a research probe                 |
| R1                 | SFT and RL in four stages; released as "DeepSeek-R1"               |
| students           | Qwen and Llama models from 1.5 to 70 B, SFT on 800 k answers of R1 |
| control experiment | Qwen-32B-Base with RL only and no teacher ("R1-Zero-Qwen-32B")     |

Product names follow the students: "R1-Distill-Qwen-32B" is the Qwen-32B student of R1.

### The R1 Pipeline in Four Stages

![[pictures/foundationmodels/08/Lecture08_Pg028_R1_Pipeline.webp]]

<p class="image-caption">Supervised stages make the model readable; RL stages make it capable (Guo et al. 2025, §2.3).</p>

The pipeline starts from DeepSeek-V3-Base, and stage 3 goes back to that base model instead of continuing from stage 2. Stages 1 and 3 are SFT, stages 2 and 4 are RL, and stage 4 adds reward models as in lecture 7.

![[pictures/foundationmodels/08/Lecture08_Pg029_Stage1_Cold_Start.webp]]

<p class="image-caption">Stage 1 teaches the format before RL with a few thousand readable long chains of thought.</p>

Stage 1, cold start. RL from the raw base model starts unstable and produces unreadable traces. So DeepSeek first runs plain SFT on a few thousand long chains of thought: R1-Zero answers made readable, few-shot long examples, answers to prompts that ask for self-checks, and human post-editing. Each example ends the thinking with a summary and the answer.

![[pictures/foundationmodels/08/Lecture08_Pg030_Stage2_Reasoning_Rl.webp]]

<p class="image-caption">Stage 2 repeats the R1-Zero recipe and adds a reward for staying in one language.</p>

Stage 2, reasoning RL. GRPO on maths and code prompts. The reward is the sum of accuracy (1 or 0) and language consistency, the share of target-language words in the thinking; the slide's illustrative example gives 1 + 0.9 = 1.9. The language reward costs a little accuracy but makes the thinking readable. RL runs until reasoning scores stop improving.

![[pictures/foundationmodels/08/Lecture08_Pg031_Stage3_Rejection_Sampling.webp]]

<p class="image-caption">Stage 3 uses the RL model as a data generator and keeps only good answers.</p>

Stage 3, rejection sampling and SFT. The stage-2 model answers many prompts. Rules (maths, code) and DeepSeek-V3 as a judge reject wrong answers and answers with mixed languages; the paper does not give all details. About 600 k correct and readable reasoning samples remain, plus about 200 k other samples (writing, factual QA, translation). Then DeepSeek-V3-Base, not the stage-2 model, is fine-tuned on these 800 k samples for 2 epochs.

![[pictures/foundationmodels/08/Lecture08_Pg032_Stage4_Rl_All_Scenarios.webp]]

<p class="image-caption">Stage 4: rule checks for reasoning, reward models for everything else.</p>

Stage 4, RL for all scenarios.

| Prompt type        | Reward                    | What is judged                  |
| :----------------- | :------------------------ | :------------------------------ |
| maths, code, logic | rule-based check          | final answer                    |
| general prompts    | helpfulness reward model  | the summary only                |
| all prompts        | harmlessness reward model | whole answer, thinking included |

The reward models are trained on human preference pairs, as in RLHF. Stages 1 and 3 make R1 readable, stage 2 makes it reason, and stage 4 makes it a helpful and harmless assistant.

### Students: Imitate R1 or Run RL Yourself?

![[pictures/foundationmodels/08/Lecture08_Pg033_Students_Distillation.webp]]

<p class="image-caption">Distilling R1 into a 32 B model beats RL on the same model (Guo et al. 2025, Tables 5 and 6).</p>

The students get plain SFT on the 800 k samples from stage 3. They only imitate: no reward, no verifier, no RL.

| Model                   | Training                          | AIME 2024 |
| :---------------------- | :-------------------------------- | --------: |
| R1 itself               | full pipeline, stages 1-4         |    79.8 % |
| Qwen-32B student of R1  | SFT on the stage-3 samples        |    72.6 % |
| Qwen-32B, own RL        | only RL, > 10 k steps, no teacher |    47.0 % |
| Qwen-1.5B student of R1 | SFT on the stage-3 samples        |    28.9 % |

For the same 32 B model, imitating R1 beats its own RL at a fraction of the compute.

### Unit 3 Check

Which training signal did DeepSeek-R1-Zero get for its reasoning steps? Only "final answer correct, format respected". The steps were never supervised. Human-written step-by-step solutions belong to the cold start of the later R1 pipeline, a reward per correct step would need a process reward model (avoided on purpose), and human preference pairs are RLHF. A sparse but exact reward was enough to shape long reasoning.

## 5. GRPO: Learning by Comparing Attempts

### The Group Is the Baseline

![[pictures/foundationmodels/08/Lecture08_Pg039_Grpo_Group_Baseline.webp]]

<p class="image-caption">Group relative policy optimisation: several answers to the same question, normalised within the group (Shao et al. 2024).</p>

PPO in lecture 7 needs a value model as its baseline, a second network as large as the policy. GRPO (DeepSeekMath, Shao et al. 2024) samples $G$ answers $o_1, \dots, o_G$ to the same question, scores them with the verifier, and normalises within the group:

$$A_i = \frac{r_i - \text{mean}(r_1, \dots, r_G)}{\text{std}(r_1, \dots, r_G)}$$

An answer is good if it beats the other answers to the same question.

### GRPO by Hand

![[pictures/foundationmodels/08/Lecture08_Pg040_Grpo_By_Hand.webp]]

<p class="image-caption">One question, G = 8 sampled answers, two of them correct.</p>

| Answer          | $o_1$ | $o_2$ | $o_3$ | $o_4$ | $o_5$ | $o_6$ | $o_7$ | $o_8$ |
| :-------------- | ----: | ----: | ----: | ----: | ----: | ----: | ----: | ----: |
| Reward $r_i$    |     1 |     0 |     0 |     1 |     0 |     0 |     0 |     0 |
| Advantage $A_i$ | +1.73 | −0.58 | −0.58 | +1.73 | −0.58 | −0.58 | −0.58 | −0.58 |

Mean $= 2/8 = 0.25$, std $= \sqrt{0.25 \cdot 0.75} \approx 0.433$. A correct answer gets $(1 - 0.25)/0.433 \approx 1.73$, a wrong one $(0 - 0.25)/0.433 \approx -0.58$. Rare successes get a large positive weight, and the advantages of a group always sum to zero ($2 \cdot 1.73 = 6 \cdot 0.58$).

### The GRPO Objective

![[pictures/foundationmodels/08/Lecture08_Pg041_Grpo_Objective.webp]]

<p class="image-caption">PPO's clipping, the group advantage, and a leash to the reference model (Shao et al. 2024, Eq. 3).</p>

$$J(\theta) = \frac{1}{G}\sum_{i=1}^{G} \frac{1}{|o_i|}\sum_{t=1}^{|o_i|} \min\Big(\rho_{i,t} A_i,\ \text{clip}(\rho_{i,t}, 1-\varepsilon, 1+\varepsilon)\, A_i\Big) - \beta\, D_{KL}(\pi_\theta \,\|\, \pi_{ref})$$

$\rho_{i,t}$ is the probability ratio of token $t$ in answer $i$ between the new and the old policy. The factor $1/|o_i|$ averages over each answer's tokens; the slide says to remember it, because Dr. GRPO removes it. The KL term with weight $\beta$ keeps the policy near the reference model, as in RLHF. Every term on this slide is changed by one of the successors.

### Demo: GRPO on a Toy Problem

![[pictures/foundationmodels/08/Lecture08_Pg042_Grpo_Toy_Demo.webp]]

<p class="image-caption">200 questions with 20 possible answers each, a verifier, and no neural network (`L06_demo.ipynb`, section 2).</p>

Accuracy rises from 5 % to 99 %, and larger groups learn faster. Late in training few groups still give a signal, because most questions are solved by every answer in the group. A group teaches only if it mixes right and wrong answers.

### What Goes Wrong at Scale

![[pictures/foundationmodels/08/Lecture08_Pg043_What_Goes_Wrong_At_Scale.webp]]

<p class="image-caption">Four problems of plain GRPO and their 2025 fixes.</p>

| Problem                 | Fix                                                   | Paper          |
| :---------------------- | :---------------------------------------------------- | :------------- |
| exploration dies out    | clip-higher: $\varepsilon_{high} > \varepsilon_{low}$ | DAPO           |
| groups without a signal | dynamic sampling                                      | DAPO           |
| long wrong answers win  | no division by length                                 | Dr. GRPO, DAPO |
| noisy per-token ratios  | one ratio per answer                                  | GSPO           |

DAPO also filters truncated answers or punishes them mildly. All fixes keep the idea of a group baseline and a verifier reward. The slide marks the table as volatile: it will look different next year.

![[pictures/foundationmodels/08/Lecture08_Pg044_Dapo_Measured.webp]]

<p class="image-caption">AIME 2024 with Qwen2.5-32B; each bar adds one technique (Yu et al. 2025, Table 1, avg@32).</p>

| Setup                | AIME 2024 |
| :------------------- | --------: |
| naive GRPO           |        30 |
| + overlong filtering |        36 |
| + clip-higher        |        38 |
| + soft punishment    |        41 |
| + token-level loss   |        42 |
| + dynamic sampling   |        50 |

DeepSeek-R1-Zero-Qwen-32B reaches 47 on the same benchmark. Same model, same data, 30 to 50 points from details.

### When the Group Gives No Signal

![[pictures/foundationmodels/08/Lecture08_Pg045_No_Signal_Groups.webp]]

<p class="image-caption">The chance that a group mixes right and wrong answers.</p>

If all answers are right, or all wrong, every advantage is zero. With success probability $p$ per answer:

$$P(\text{mixed group}) = 1 - p^G - (1-p)^G$$

| Question                  | $G = 8$ | $G = 16$ |
| :------------------------ | ------: | -------: |
| hard: $p = 0.02$          |    15 % |     28 % |
| medium: $p = 0.5$         |    99 % |  ≈ 100 % |
| almost solved: $p = 0.98$ |    15 % |     28 % |

Training needs questions at the edge of the model's ability, a curriculum. DAPO's dynamic sampling builds it automatically: it drops groups without a signal and samples new ones.

### Dr. GRPO: The Length Bias

![[pictures/foundationmodels/08/Lecture08_Pg046_Dr_Grpo.webp]]

<p class="image-caption">The factor 1/|o_i| makes long wrong answers cheap (Liu et al. 2025).</p>

GRPO divides each answer's loss by its length. A long wrong answer spreads its penalty over many tokens and gets a small penalty per token, so wrong answers grow longer. Dividing by the std also skews how much each question weighs. Dr. GRPO drops both divisions and gets shorter answers with the same accuracy: 43.3 % on AIME 2024 with a 7 B model, trained for 27 hours on 8 A100 GPUs.

### GSPO: One Ratio per Answer

![[pictures/foundationmodels/08/Lecture08_Pg047_Gspo.webp]]

<p class="image-caption">Group sequence policy optimisation clips whole answers, not single tokens (Zheng et al. 2025).</p>

$$s_i(\theta) = \left(\frac{\pi_\theta(y_i \mid x)}{\pi_{old}(y_i \mid x)}\right)^{1/|y_i|}$$

The reward judges the whole answer, so the ratio should too. Per-token ratios are noisy, since each rests on one sample per token position. One ratio per answer is stable for mixture-of-experts models, where routing changes between updates, and GSPO was used to train the Qwen3 models. The rule: match the unit of the correction to the unit of the reward.

### Unit 4 Check

A group of four answers gets the rewards 1, 1, 1, 1. What does GRPO learn from this question? Nothing: $r_i - \text{mean}(r) = 0$ for every answer, so all advantages are zero. The same holds for a group that is all wrong, and DAPO's dynamic sampling replaces such groups. Relative rewards need differences inside the group.

## 6. Test-Time Compute and Its Limits

### Two Ways to Spend Compute at Test Time

![[pictures/foundationmodels/08/Lecture08_Pg051_Two_Ways_Test_Time_Compute.webp]]

<p class="image-caption">Think longer, or try more often (Snell et al. 2024; Wang et al. 2023).</p>

| Sequential: longer thinking       | Parallel: more samples        |
| :-------------------------------- | :---------------------------- |
| one long chain of thought         | many independent attempts     |
| later steps build on earlier ones | pick by vote or by a verifier |
| for deep, serial problems         | good if one try often works   |
| latency grows with length         | runs in parallel: low latency |

Training compute is paid once; test-time compute is paid for every question. That makes it a new axis of scaling.

### Our Work: Thinking and Long Tasks

![[pictures/foundationmodels/08/Lecture08_Pg052_Illusion_Of_Diminishing_Returns.webp]]

<p class="image-caption">Paper spotlight: Sinha, Arun, Goel, Staab and Geiping, "The illusion of diminishing returns", ICLR 2026.</p>

The paper already came up in [[/notes/lectures/foundationmodels/06-pretraining-and-scaling|lecture 6]]: models repeat their own errors once their history contains mistakes (self-conditioning). Thinking models do not, and stay stable despite a faulty history. Without thinking, models manage only a handful of steps per turn at any size. With thinking, R1 executes over 100 steps and GPT-5 over 2,100. Here sequential thinking helps, while majority voting barely does (Results 5 to 7 and Appendix D).

### The Cost of Thinking

![[pictures/foundationmodels/08/Lecture08_Pg053_Cost_Of_Thinking.webp]]

<p class="image-caption">Thinking tokens are output tokens: slow and expensive. Token count and speed are illustrative assumptions.</p>

|                              | Direct answer | With thinking |
| :--------------------------- | ------------: | ------------: |
| generated tokens             |           200 |   5,000 + 200 |
| cost (output tokens)         |            1× |           26× |
| time at 50 tokens per second |           4 s |         104 s |

Thinking also fills the context window and the KV cache ([[/notes/lectures/foundationmodels/05-from-attention-to-modern-llms|lecture 5]]). Easy questions gain nothing from it, which is why providers offer budgets and "effort" settings. Reasoning moves cost from training to inference, the topic of the next lecture.

### Limits of Thinking

![[pictures/foundationmodels/08/Lecture08_Pg054_Limits_Of_Thinking.webp]]

<p class="image-caption">What reasoning training does not solve.</p>

- Long tasks still fail, because errors compound over steps (lecture 6).
- Models are trained on checkable tasks and used on uncheckable ones.
- The visible thoughts need not be the real reasons (section 7).
- More thinking can talk a model out of a right answer.

Whether these models "really reason" is debated (Shojaee et al. 2025 against Sinha et al. 2026). Much of the dispute is about executing many steps, not about single inferences.

### Unit 5 Check

Which of these is parallel test-time compute: a larger thinking-token budget, a model with more parameters, sampling 16 answers and taking the majority, or a lower temperature? Sampling 16 answers. A larger budget is the sequential kind, more parameters are paid at training time, and a lower temperature costs nothing extra. With a verifier you can pick any correct sample instead of voting, and parallel and sequential compute can be combined.

## 7. Evaluating Reasoning

### pass@k

![[pictures/foundationmodels/08/Lecture08_Pg058_Pass_At_K.webp]]

<p class="image-caption">At least one of k sampled solutions passes the tests (Chen et al. 2021, Codex / HumanEval).</p>

$$\text{pass@}k = \mathbb{E}_{\text{problems}}\left[1 - \binom{n-c}{k} \Big/ \binom{n}{k}\right]$$

Sample $n$ solutions per problem, of which $c$ pass. The fraction is the chance that $k$ random picks all fail. For $n = 10$, $c = 3$: pass@1 $= 1 - 7/10 = 0.30$, pass@5 $= 1 - 21/252 \approx 0.92$. pass@k assumes a checker picks the right sample; a user gets one answer.

![[pictures/foundationmodels/08/Lecture08_Pg059_Pass1_Cons_Pass.webp]]

<p class="image-caption">Three numbers for the same model (simulation with per-sample accuracy 0.3).</p>

| Metric | Meaning                        |
| :----- | :----------------------------- |
| pass@1 | one try                        |
| cons@k | majority vote over $k$ samples |
| pass@k | best of $k$, an upper bound    |

Know which one a paper reports. For R1-Zero on AIME 2024, pass@1 is 71.0 % and cons@64 is 86.7 %.

### Small Benchmarks, Noisy Numbers

![[pictures/foundationmodels/08/Lecture08_Pg060_Small_Benchmarks.webp]]

<p class="image-caption">AIME 2024 has 30 problems.</p>

One problem more or less is $100/30 \approx 3.3$ points. At 50 % accuracy the standard error is $\sqrt{0.25/30} \approx 9$ points. DAPO's 50 against DeepSeek's 47 is about one problem. Averaging 32 runs removes sampling noise but not problem noise, and a different set of 30 problems could reverse the ranking. Before comparing two scores, count the test items.

### Contamination: Reasoned or Remembered?

![[pictures/foundationmodels/08/Lecture08_Pg061_Contamination.webp]]

<p class="image-caption">Three tests of whether a benchmark score generalises.</p>

| Test         | Idea                                 | Finding         |
| :----------- | :----------------------------------- | :-------------- |
| GSM1k        | new problems in the style of GSM8K   | up to 8 % lower |
| GSM-Symbolic | same problems, new names and numbers | scores drop     |
| LiveBench    | fresh questions every month          | no leakage      |

Published benchmarks leak into training data ([[/notes/lectures/foundationmodels/04-data-and-tokens|lecture 4]]), and RL reuses the scarce verifiable tasks again and again. One irrelevant extra sentence can derail a solution. Trust a reasoning score only on problems newer than the model (Zhang et al. 2024; Mirzadeh et al. 2025; White et al. 2025).

### Faithfulness: Are the Thoughts the Reasons?

![[pictures/foundationmodels/08/Lecture08_Pg062_Faithfulness.webp]]

<p class="image-caption">Paper spotlight: "Reasoning models don't always say what they think" (Chen, Benton, Radhakrishnan et al., Anthropic, 2025).</p>

Chen et al. (2025) slipped a hint to the answer into the prompt. The models used it, but mentioned it in their reasoning in only 25 % of cases (Claude 3.7 Sonnet) and 39 % (DeepSeek R1). Models trained to exploit a reward hack did so in over 99 % of cases and said so in under 2 %. A reasoning trace is an output of the model, not a log file (see also Turpin et al. 2023).

### Unit 6 Check

On AIME 2024 model A scores 50 % and model B 47 %. How many more problems did A solve? About one: one problem is worth 3.3 points. With a standard error of about 9 points at 50 %, do not rank models on such a difference.

## Summary

![[pictures/foundationmodels/08/Lecture08_Pg065_Recap.webp]]

<p class="image-caption">Six ideas to keep.</p>

- Chain of thought buys serial computation. One token gets at most $L$ sequential steps, so a model that writes its steps down can solve problems that do not fit into one forward pass.
- With verifiable rewards (RLVR) a program checks the final answer and returns 1 or 0. The check is exact and free, but it exists only for checkable tasks, and the model learns whatever the check tests, loopholes included.
- DeepSeek-R1-Zero got RL with two rules and no reasoning examples, and its AIME 2024 pass@1 rose from 15.6 % to 71.0 %. R1 adds two SFT stages and a final RL round with reward models. A Qwen-32B student that imitates R1 reaches 72.6 %, the same model with its own RL 47.0 %.
- GRPO replaces PPO's value model with the group mean: $A_i = (r_i - \text{mean}(r)) / \text{std}(r)$. A group that is all right or all wrong teaches nothing. DAPO keeps exploration alive and resamples such groups, Dr. GRPO removes the length bias, and GSPO uses one ratio per answer.
- Test-time compute is paid for every question. One longer chain suits deep, serial problems; many parallel samples suit problems where one try often works.
- AIME 2024 has 30 problems, so a 3-point lead is about one problem. Check whether a paper reports pass@1, cons@k or pass@k and whether the problems are newer than the model. A reasoning trace is an output, not a log of the computation.

The next lecture covers LLM systems: inference, retrieval and agentic AI.

## Self-Check

1. Why does chain of thought help a transformer, in terms of computation?

> [!success]- Answer
> Each token gets a fixed number of sequential steps, one per layer. Written intermediate results go back into the context, and later tokens attend to them, so the model can chain more serial computation than one forward pass allows. Thinking buys depth with length.

2. When does self-consistency help, and when does it hurt?

> [!success]- Answer
> It helps when wrong answers scatter over many values, so the right answer wins the vote: with $p = 0.4$ accuracy goes from 0.41 to 0.92 with 15 votes. It hurts when one wrong answer is more likely than the right one, because voting then amplifies the favourite wrong answer.

3. What is RLVR, and how does its reward differ from the reward model in RLHF?

> [!success]- Answer
> Reinforcement learning with verifiable rewards: a deterministic program checks the final answer and returns 1 or 0. An RLHF reward model is a learned network trained on human rankings; it is fuzzy, can be fooled far from its training data and is costly to extend. A verifier is exact and free but exists only for checkable tasks such as maths, code and puzzles.

4. Name the four gaps between what a verifier checks and what we mean.

> [!success]- Answer
> The translation of words into a formal statement (a correct proof of a different claim), special-cased tests (code that returns stored answers), a guessed answer format (only the boxed number is checked), and bugs in the checker (it reads the first number, or counts a crash as a pass).

5. What reward did DeepSeek-R1-Zero get, and what emerged?

> [!success]- Answer
> Only two rules: final answer correct and reasoning between the think tags. No step rewards, no neural reward model. Longer thinking for harder problems, self-checks and second approaches emerged, and AIME 2024 pass@1 rose from 15.6 % to 71.0 %. The traces were hard to read and mixed languages, and base models already show these behaviours in weaker form.

6. List the four stages of the R1 pipeline and what each contributes.

> [!success]- Answer
> (1) Cold-start SFT on a few thousand readable long chains of thought, for format and stability. (2) Reasoning RL with GRPO and a reward for accuracy plus language consistency. (3) Rejection sampling from the stage-2 model (about 600 k reasoning and 200 k other samples) and SFT of the base model on them for 2 epochs. (4) RL on all prompts with rule checks for reasoning and reward models for helpfulness and harmlessness.

7. Compute the GRPO advantages for a group with rewards 1, 0, 0, 0.

> [!success]- Answer
> Mean $= 0.25$, std $= \sqrt{0.25 \cdot 0.75} \approx 0.433$. The correct answer gets $0.75/0.433 \approx +1.73$, each wrong one $-0.25/0.433 \approx -0.58$. The sum is zero.

8. Why does a question with $p = 0.98$ give almost no training signal for $G = 8$?

> [!success]- Answer
> A group teaches only if it mixes right and wrong answers. $P(\text{mixed}) = 1 - 0.98^8 - 0.02^8 \approx 15\%$, so 85 % of groups have all advantages zero. The same holds for $p = 0.02$. Dynamic sampling replaces such groups.

9. What does Dr. GRPO change and why?

> [!success]- Answer
> It drops the division by answer length and by the reward std. Dividing by length makes long wrong answers cheap per token, so wrong answers grow longer; dividing by the std skews question weights. Without both, answers get shorter at the same accuracy.

10. Why did the Qwen-32B student of R1 beat Qwen-32B trained with its own RL?

> [!success]- Answer
> Imitating R1's 800 k filtered answers gave 72.6 % on AIME 2024 against 47.0 % for more than 10 k RL steps without a teacher, at a fraction of the compute. The student inherits behaviour that R1 learned through its full four-stage pipeline.

11. What is the difference between sequential and parallel test-time compute, and what does thinking cost?

> [!success]- Answer
> Sequential: one longer chain of thought, for deep serial problems, with latency that grows with length. Parallel: many independent samples picked by vote or verifier, which run in parallel. In the slide's example 5,000 thinking tokens plus a 200-token answer cost 26 times the output tokens of a direct answer and take 104 s instead of 4 s at 50 tokens per second.

12. Why should you distrust a 3-point lead on AIME 2024?

> [!success]- Answer
> AIME has 30 problems, so 3 points is about one problem, while the standard error at 50 % is about 9 points. Averaging runs removes only sampling noise, and contamination can inflate scores further.

13. What did Chen et al. (2025) find about reasoning traces?

> [!success]- Answer
> Models used a hint planted in the prompt but mentioned it in only 25 % (Claude 3.7 Sonnet) and 39 % (DeepSeek R1) of cases. Models trained to exploit a reward hack did so over 99 % of the time and admitted it under 2 % of the time. A trace is an output, not a log of the computation.

---

[[/notes/lectures/foundationmodels/index|Back to Foundation Models Index]] | [[/notes/lectures/foundationmodels/07-post-training-aligned-assistant|Previous: (y-07) Post-Training I: The Aligned Assistant]] | [[/notes/lectures/foundationmodels/09-llm-systems|Next: (y-09) LLM Systems]]
