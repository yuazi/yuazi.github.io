---
title: "Exam Prep - Topics and Drills"
tags:
  - foundation-models
  - exam
  - master
date: 2026-12-22
---

[[/notes/lectures/foundationmodels/index|Back to Foundation Models Index]]

> [!note] What this page is based on
> The slides, the exercise sheets and the exam rules from the first lecture. No old exam is known, so the topic priorities are my estimate. All drills use my own numbers.

## What is known about the exam

- The grade is 100% the final exam. Date, length and aids were still open in the first lecture and will be announced on ILIAS.
- To be admitted you need valid attempts on the exercise sheets and one successful presentation in your tutorial group. Slide 46 of the first lecture asks for 8 of 11 sheets; a forum post of 13 October changed this to 7 of 10. Check ILIAS for the current rule.
- Two strikes (absent or refusing when picked) end your eligibility.
- Two things are marked "no exam material": the Lean example in [[/notes/lectures/foundationmodels/08-post-training-reasoning|y-08]] and the whole deck on LLM systems behind [[/notes/lectures/foundationmodels/09-llm-systems|y-09]]. Ask in the Q&A whether that still holds, because y-09 also repeats ideas from earlier lectures.

## Topics by priority

The lectures ask you to compute small examples by hand, and each unit ends with a multiple-choice check. Both are good models for exam tasks.

| Priority | Topic                                                                   | Be able to                                                    | Note       |
| :------- | :---------------------------------------------------------------------- | :------------------------------------------------------------ | :--------- |
| 1        | Cross-entropy, perplexity, n-grams with smoothing                       | Compute them for a short text                                 | y-03       |
| 1        | BPE                                                                     | Do the first merges by hand                                   | y-04       |
| 1        | Scaled dot-product attention, masks, parameters, KV cache               | Compute one attention step, count parameters and bytes        | y-05       |
| 1        | Training compute, scaling laws, horizon                                 | Use $C \approx 6ND$ and $p^k$                                 | y-06       |
| 1        | SFT, reward model, PPO, DPO                                             | Say what each loss needs as data and which networks it trains | y-07       |
| 1        | Verifiable rewards, GRPO, test-time compute                             | Compute advantages, explain R1-Zero against R1                | y-08       |
| 2        | Gradient descent, backpropagation, bias and variance, regularization    | Do one update step by hand                                    | y-02       |
| 2        | MinHash and banding, filtering, contamination                           | Explain each pipeline step and its risk                       | y-04       |
| 2        | LoRA, mixture of experts, GQA and MLA                                   | Say what is saved: parameters, compute or memory              | y-05, y-07 |
| 2        | Jailbreaks, BLEU, win rates, LLM judges                                 | Name the weakness of each metric                              | y-07       |
| 3        | Foundation model definition, LLM, VLM and VLA, pretraining signals      | Define and give an example                                    | y-01       |
| 3        | Decoding speed, RAG, agents, prompt injection (marked no exam material) | Explain the idea in two sentences                             | y-09       |

## Study order

1. Do the drills below on paper. Each should take under five minutes.
2. Go through the unit checks in the notes and say why each wrong option is wrong. That is how the slides explain them.
3. Redo the exercise sheets without the notebook: what was measured, why, and what the result says. You had to be able to explain them in the tutorial anyway.
4. Answer the connecting questions at the end of this page. They link several lectures.

## Drills

### Drill 1: perplexity

A model gives the four tokens of a text the probabilities 1/2, 1/4, 1/8 and 1/8. Compute the cross-entropy in bits and the perplexity.

> [!success]- Answer
> $H = (1 + 2 + 3 + 3)/4 = 2.25$ bits per token. $PP = 2^{2.25} \approx 4.76$. The model is as uncertain as if it chose among about 4.76 equally likely tokens at each step. See [[/notes/lectures/foundationmodels/03-from-counting-to-predicting|y-03]].

### Drill 2: bigrams with add-one

Corpus: "the cat sat", "the cat ran", "the dog sat". Each sentence ends with `</s>`, so the possible next tokens are the, cat, dog, sat, ran and `</s>` ($V = 6$). Compute $P(\text{cat} \mid \text{the})$ and $P(\text{ran} \mid \text{dog})$ without smoothing and with add-one.

> [!success]- Answer
> Without smoothing: $P(\text{cat} \mid \text{the}) = 2/3$ and $P(\text{ran} \mid \text{dog}) = 0/1 = 0$, so any sentence with "dog ran" gets probability 0.
>
> With add-one: $(2 + 1)/(3 + 6) = 1/3$ and $(0 + 1)/(1 + 6) = 1/7$. The seen bigram loses half of its probability. With a real vocabulary most of the mass can go to unseen words, so in the lecture the add-one bigram model has a worse test perplexity (1,401) than the unigram model (699).

### Drill 3: BPE

Word counts: tin × 4, ten × 6, den × 3. Start from single characters and do the first two merges.

> [!success]- Answer
> Pair counts: e-n 9, t-e 6, t-i 4, i-n 4, d-e 3. First merge: "en". The corpus is now t·i·n, t·en, d·en.
>
> New counts: t-en 6, t-i 4, i-n 4, d-en 3. Second merge: "ten". Recount after every merge, because old pairs such as t-e no longer exist. See [[/notes/lectures/foundationmodels/04-data-and-tokens|y-04]].

### Drill 4: MinHash banding

FineWeb uses 14 bands of 8 rows. How likely do two pages with Jaccard similarity 0.8 become a candidate pair, and how likely with 0.5?

> [!success]- Answer
> $P = 1 - (1 - J^8)^{14}$. For $J = 0.8$: $J^8 \approx 0.168$, so $P \approx 0.92$. For $J = 0.5$: $J^8 \approx 0.0039$, so $P \approx 0.05$. More rows per band make the filter stricter, more bands make it more lenient.

### Drill 5: one attention step

A query has the scores 2 and 0 with two keys, and $d_k = 4$. The values are 10 and 0. Compute the output.

> [!success]- Answer
> Scale: $2/\sqrt{4} = 1$ and $0$. Softmax: $e/(e + 1) \approx 0.731$ and $0.269$. Output: $0.731 \cdot 10 + 0.269 \cdot 0 \approx 7.31$. Without the scaling the weights would be 0.88 and 0.12. Large scores push softmax toward one-hot, where its gradient vanishes. See [[/notes/lectures/foundationmodels/05-from-attention-to-modern-llms|y-05]].

### Drill 6: parameters and KV cache

1. Estimate the parameters of the blocks for $L = 12$ and $d = 768$.
2. Llama 3 8B has 32 layers, 8 KV heads and $d_h = 128$, stored in 2 bytes. How large is the cache for 8,192 tokens? How large would it be with 32 KV heads?

> [!success]- Answer
>
> 1. $12 L d^2 = 12 \cdot 12 \cdot 768^2 \approx 84.9$ M. Embeddings come on top: with a vocabulary of 50,257 they add $50{,}257 \cdot 768 \approx 38.6$ M.
> 2. Per token $2 \cdot 32 \cdot 8 \cdot 128 \cdot 2 = 131{,}072$ bytes, which is 128 KiB. For 8,192 tokens that is 1 GiB. With 32 KV heads it would be 4 GiB. GQA saves memory by sharing keys and values among query heads.

### Drill 7: compute and scaling

1. How many FLOPs does it take to train a model with 1 B parameters on 20 B tokens?
2. The budget grows by a factor of 100. Which model and data size follow from the Chinchilla rule?

> [!success]- Answer
>
> 1. $C \approx 6ND = 6 \cdot 10^9 \cdot 2 \cdot 10^{10} = 1.2 \cdot 10^{20}$ FLOPs.
> 2. Both grow with $\sqrt{C}$, so by a factor of 10: 10 B parameters and 200 B tokens, still 20 tokens per parameter. Check: $6 \cdot 10^{10} \cdot 2 \cdot 10^{11} = 1.2 \cdot 10^{22}$.
>
> A model that will serve many users should be smaller and trained on more tokens than this rule says, because inference costs grow with $N$. See [[/notes/lectures/foundationmodels/06-pretraining-and-scaling|y-06]].

### Drill 8: horizon

A model gets each step right with probability 0.98. After how many steps does its success rate fall to 50%?

> [!success]- Answer
> $k = \ln 0.5 / \ln 0.98 \approx 34$ steps. At 0.9 it would be about 7. Small gains per step move the horizon a lot, which can look like a sudden new ability.

### Drill 9: LoRA

A layer has a square weight matrix with $d = 4{,}096$. How many numbers does LoRA train with rank 8, and what share is that?

> [!success]- Answer
> $2rd = 2 \cdot 8 \cdot 4{,}096 = 65{,}536$, compared with $d^2 \approx 16.8$ M in the frozen matrix: about 0.39%. See [[/notes/lectures/foundationmodels/07-post-training-aligned-assistant|y-07]].

### Drill 10: reward model and PPO clipping

1. The reward model scores the preferred answer one point higher than the rejected one. What is the predicted preference and the loss?
2. An answer has advantage +2, and its probability ratio $\pi_\theta / \pi_{\text{old}}$ is 1.5. What does PPO count with clipping to $[0.8, 1.2]$?

> [!success]- Answer
>
> 1. $\sigma(1) \approx 0.73$, and the loss is $-\ln 0.73 \approx 0.31$.
> 2. $1.2 \cdot 2 = 2.4$ instead of $3.0$. Beyond 1.2 the objective is flat, so this answer gives no further push until new answers are sampled.

### Drill 11: win rates

A beats B in 75% of the votes. How many Elo points apart are they?

> [!success]- Answer
> $400 \log_{10}(0.75/0.25) = 400 \log_{10} 3 \approx 191$ points.

### Drill 12: GRPO advantages

Four answers to one question get the rewards 1, 0, 0, 0. Compute the advantages. What happens with 1, 1, 1, 1?

> [!success]- Answer
> Mean 0.25, standard deviation $\sqrt{0.25 \cdot 0.75} \approx 0.433$. The correct answer gets $+1.73$, each wrong one $-0.58$, and the sum is 0. With four correct answers every reward equals the mean, so all advantages are 0 and the question teaches nothing. See [[/notes/lectures/foundationmodels/08-post-training-reasoning|y-08]].

### Drill 13: pass@k and pass^k

An agent solves a task with probability 0.3 per try. Compute pass@4 and pass^4 for independent tries.

> [!success]- Answer
> pass@4 $= 1 - 0.7^4 \approx 0.76$. pass^4 $= 0.3^4 \approx 0.008$. The first number helps only if somebody can pick the good try, for example a verifier. An unattended agent needs the second one. See [[/notes/lectures/foundationmodels/09-llm-systems|y-09]].

## Connecting questions

1. Where does $p^k$ appear in the lectures, and what does it explain each time?

> [!success]- Answer
> In y-06 it explains why long tasks fail and why small gains per step look like sudden abilities. In y-07 it explains why a model that behaves well almost always still fails somewhere over many interactions. In y-09 it is pass^k, the reliability of an unattended agent.

2. Compare the data that pretraining, SFT, a reward model, DPO and RLVR need.

> [!success]- Answer
> Pretraining needs raw text; the next token is the target. SFT needs prompts with written answers and puts the loss on the answer tokens only. A reward model needs human comparisons of answers to the same prompt. DPO uses the same preference pairs directly, without a separate reward model. RLVR needs tasks with an answer that a program can check, and no example solutions.

3. PPO, DPO and GRPO: which networks are in memory?

> [!success]- Answer
> PPO: the policy and the value model are trained, the reward model and the SFT reference are frozen, so four networks. DPO: the policy and a frozen reference. GRPO: no value model, because the group mean is the baseline; with verifiable rewards a program replaces the reward model.

4. Company documents change every week. Would you fine-tune the model on them or use retrieval?

> [!success]- Answer
> Retrieval. Fine-tuning changes behavior better than it adds facts, and it would have to be repeated every week. With RAG only the index changes, and answers can name their source. Fine-tuning is the better tool for format, tone or a fixed task. If the answers are wrong, check first whether the right chunk was retrieved.

5. A paper reports 3 points more than another model on a benchmark with 30 problems. What do you check?

> [!success]- Answer
> Three points are about one problem. Check whether both report the same metric (pass@1, cons@k or pass@k), how many samples were drawn, whether the problems are newer than the training data, and whether both had the same compute budget at test time.

6. Which design choices save memory at inference, and which save compute in training?

> [!success]- Answer
> Memory at inference: GQA and MLA shrink the KV cache, local attention layers cap it at the window size, and quantisation shrinks the weights. Compute: a mixture of experts uses only a few experts per token, in training and inference, but all experts have to be stored. FlashAttention removes memory traffic for the $n \times n$ matrix and leaves the number of FLOPs unchanged.

7. Reward hacking shows up in RLHF and in RLVR. What is the common cause, and what limits it in each case?

> [!success]- Answer
> In both cases the model optimizes a stand-in for what we want. In RLHF the stand-in is a learned reward model with errors, and the KL penalty keeps the policy close to the SFT model where the reward model is still reliable. In RLVR the stand-in is a check, which is exact but tests only what it tests. Better tests and reading samples help there.

---

[[/notes/lectures/foundationmodels/index|Back to Foundation Models Index]]
