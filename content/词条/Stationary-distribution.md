---
title: "平稳分布（Stationary distribution）"
aliases: ["平稳分布", "Stationary distribution", "不变分布", "Invariant distribution", "细致平衡", "Detailed balance", "可逆Markov链", "Reversible Markov chain"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



平稳分布（stationary distribution）是一步转移后保持不变的概率测度。若以该分布为初始分布，则时间齐次的 Markov 链为平稳过程。[^1][^2][^3]

## 定义

对[转移核（Transition kernel）](Transition-kernel.md) $P$，概率测度 $\pi$ 满足 $\pi P=\pi$ 时称平稳分布或不变分布（invariant distribution）。在可数状态空间上即
$$
\pi(y)=\sum_x\pi(x)p(x,y),\qquad \pi(x)\ge0,\quad\sum_x\pi(x)=1.
$$
满足 $\mu P=\mu$ 的非负测度 $\mu$ 称为不变测度（invariant measure），也称平稳测度（stationary measure），允许总质量无穷。连续时间要求 $\pi P_t=\pi$ 对每个 $t\ge0$ 成立。[^3] 若 $X_0\sim\pi$，则齐次 Markov 过程的有限维分布在时间平移下不变，即为[严格平稳过程（Strictly stationary process）](Stationary-process.md)。

## 例：两状态链的平稳分布

若 $P(0,1)=a$、$P(1,0)=b$，其中 $0<a,b\le1$，平稳方程化为 $\pi(0)a=\pi(1)b$。结合总质量为一，得到 $\pi(0)=b/(a+b)$、$\pi(1)=a/(a+b)$。特别地，$a=b=1$ 时平稳分布是 $(1/2,1/2)$，但从 $0$ 出发时各步分布交替变化。

## 由首次返回前的访问次数构造不变测度

设 $a$ 为可数状态空间中一个[常返状态（recurrent state）](Recurrence-and-transience.md)。从 $a$ 出发，令 $T_a^+=\inf\{n\ge1:X_n=a\}$。按 Durrett 的 Theorem 5.5.7，定义[^1]
$$
\mu_a(y)=\mathbb E_a\sum_{n=0}^{T_a^+-1}1_{\{X_n=y\}}.
$$
则 $\mu_a$ 是不变测度，$\mu_a(a)=1$，总质量为 $\mathbb E_aT_a^+$。若该期望有限，可归一化得到平稳分布。[^1]

> [!proof]- 不变性的证明
> 由 $\{n<T_a^+\}\in\mathcal F_n$ 及 Markov 性，
> $$
> \begin{aligned}
> \sum_x\mu_a(x)p(x,y)
> &=\mathbb E_a\sum_{n=0}^{T_a^+-1}p(X_n,y)\\
> &=\mathbb E_a\sum_{n=0}^{T_a^+-1}1_{\{X_{n+1}=y\}}
> =\mathbb E_a\sum_{n=1}^{T_a^+}1_{\{X_n=y\}}.
> \end{aligned}
> $$
> 由于 $X_0=X_{T_a^+}=a$ 几乎必然，最后一行的访问次数与从 $0$ 数到 $T_a^+-1$ 的访问次数逐路径相等。先比较非负和再取期望即可，所有交换都可用 Tonelli 定理。

不可约可数链存在平稳分布当且仅当它正常返。存在时平稳分布唯一，且 $\pi(x)=1/\mathbb E_xT_x^+$。[^1] 个人讲义中的构造从时刻 $1$ 数到首次返回时刻，因而与上述公式一致。[^2]

## 细致平衡与可逆性

若概率向量 $\pi$ 满足细致平衡条件（detailed balance condition）
$$
\pi(x)p(x,y)=\pi(y)p(y,x)\qquad(x,y\in S),
$$
则对 $x$ 求和得到 $\pi P=\pi$。从 $\pi$ 出发的链满足 $(X_0,\ldots,X_n)\overset d=(X_n,\ldots,X_0)$，称为可逆链（reversible chain）。[^1][^2]

> [!proof]- 证明
> 在 $\pi(x_0)\prod_{k=1}^n p(x_{k-1},x_k)$ 中先用 $\pi(x_0)p(x_0,x_1)=\pi(x_1)p(x_1,x_0)$。逐次用同一等式，便得到 $\pi(x_n)\prod_{k=1}^n p(x_k,x_{k-1})$，即倒序路径的概率。反过来，取 $n=1$ 即得细致平衡等式。

**注**：细致平衡是平稳性的充分条件而非必要条件；三状态单向循环具有均匀平稳分布，但若转移方向为 $0\to1\to2\to0$，则 $\pi(0)p(0,1)=1/3$ 而 $\pi(1)p(1,0)=0$。平稳分布与长期极限的关系见[Markov 链的收敛（Convergence of Markov chains）](Markov-chain-convergence.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§5.5，第 299–306 页，式 (5.5.1)、Theorems 5.5.5、5.5.7、5.5.9、5.5.11–5.5.12。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 72–76、79 页，Definitions 3.51、3.54、式 (3.17)、Theorems 3.57、3.60、3.63、3.73。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 125–126 页，Lemma 7.11（stationarity and invariance）及 Proposition 7.13（invariant distributions）。
