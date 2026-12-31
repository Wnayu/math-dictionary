---
title: "测度的连续性（Continuity of measures）"
aliases:
  - "测度的连续性"
  - "Continuity of measures"
  - "从下连续性"
  - "从上连续性"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



当可测集列递增或递减时，测度的极限可由并集或交集的测度给出。Folland 分别称为从下连续性（continuity from below）和从上连续性（continuity from above）。递减情形需要额外的有限性假设。[^3]

以下设 $(X,\mathcal X,\mu)$ 为测度空间，所有集合均属于 $\mathcal X$。递增至并集、递减至交集分别简写为 $E_n\uparrow E$、$E_n\downarrow E$，见[集合极限（Limits of sets）](Set-limits.md)；证明中的 $\sqcup,\bigsqcup$ 表示两两不交的并，$\setminus$ 表示差集，见[集合代数（Set algebra）](Set-algebra.md)。

## 从下连续性（Continuity from below）

若 $E_1\subseteq E_2\subseteq\cdots$，记 $E=\bigcup_{n\ge1}E_n$，则
$$
\mu(E)=\lim_{n\to\infty}\mu(E_n).
$$
这里不需要有限性假设，等式两侧允许为 $+\infty$。[^1][^2][^3]

> [!proof]- 证明
> 由于序列递增，$E_1,E_2\setminus E_1,E_3\setminus E_2,\ldots$ 两两不交，而且它们的并等于 $\bigcup_nE_n$。由可数可加性，
> $$
> \begin{aligned}
> \mu\!\left(\bigcup_{n=1}^{\infty}E_n\right)
> &=\mu\!\left(E_1\sqcup(E_2\setminus E_1)
>   \sqcup(E_3\setminus E_2)\sqcup\cdots\right)\\
> &=\mu(E_1)+\mu(E_2\setminus E_1)
>   +\mu(E_3\setminus E_2)+\cdots\\
> &=\lim_{N\to\infty}\left(
>   \mu(E_1)+\sum_{n=2}^{N}\mu(E_n\setminus E_{n-1})
>   \right)\\
> &=\lim_{N\to\infty}\mu(E_N).
> \end{aligned}
> $$
> 最后一步使用 $E_N=E_1\sqcup\bigsqcup_{n=2}^{N}(E_n\setminus E_{n-1})$。所有等式均允许取值 $+\infty$。

## 应用：分布函数的右连续性与跳跃

设 $\mu$ 为实直线上的 Borel 概率测度，令 $F(t)=\mu((-\infty,t])$。若 $t_n\downarrow t$，则 $(-\infty,t_n]\downarrow(-\infty,t]$，由从上连续性，$F(t_n)\to F(t)$。若 $s_n<t$ 且 $s_n\uparrow t$，则 $(-\infty,s_n]\uparrow(-\infty,t)$，由从下连续性，$F(t-)=\mu((-\infty,t))$。故 $F$ 右连续，且 $F(t)-F(t-)=\mu(\{t\})$。[^3]

## 从上连续性（Continuity from above）

若 $E_1\supseteq E_2\supseteq\cdots$，记 $E=\bigcap_{n\ge1}E_n$，且存在 $n_0$ 使 $\mu(E_{n_0})<\infty$，则
$$
\mu(E)=\lim_{n\to\infty}\mu(E_n).
$$
Folland 在 Theorem 1.8(d) 假设 $\mu(E_1)<\infty$。上述版本只需某一项有限。[^3][^1][^2]

> [!proof]- 证明
> 若有限项为第 $n_0$ 项，先丢弃前面有限项并重新编号，故可设 $\mu(E_1)<\infty$。
>
> 令 $F_n=E_1\setminus E_n$，则 $F_1\subseteq F_2\subseteq\cdots$，并且
> $$
> \bigcup_{n=1}^{\infty}F_n
> =E_1\setminus\bigcap_{n=1}^{\infty}E_n.
> $$
> 因为 $\mu(E_1)<\infty$ 且 $E_n\subseteq E_1$，由[有限可加性（Finite additivity）](Measure.md)可得
> $$
> \mu(F_n)=\mu(E_1)-\mu(E_n).
> $$
> 对递增序列 $(F_n)$ 使用从下连续性，得到
> $$
> \begin{aligned}
> \mu\!\left(\bigcap_{n=1}^{\infty}E_n\right)
> &=\mu(E_1)-\mu\!\left(\bigcup_{n=1}^{\infty}F_n\right)\\
> &=\mu(E_1)-\lim_{n\to\infty}\mu(F_n)\\
> &=\lim_{n\to\infty}\bigl(\mu(E_1)-\mu(F_n)\bigr)\\
> &=\lim_{n\to\infty}\mu(E_n).
> \end{aligned}
> $$
> 这里所有被相减的测度都有限，因此没有出现 $\infty-\infty$。

**注**：有限性保证 $\mu(E_1)-\mu(E_1\setminus E_n)$ 为有限量之差。若 $n_0>1$，从第 $n_0$ 项开始应用同一证明即可。

这并不意味着每个满足等式的递减序列都必须有有限测度项。例如，恒定序列 $E_n=\mathbb N$ 在计数测度下两端都等于 $+\infty$。有限性是上述一般定理的充分条件（sufficient condition）；下面的反例说明，若完全不作有限性假设，仅有递减性并不足够。[^1][^2]

取 $(X,\mathcal X,\mu)=(\mathbb N,2^{\mathbb N},\#)$，其中 $2^{\mathbb N}$ 是[幂集（Power set）](Set-algebra.md)，$\#$ 是[计数测度（Counting measure）](Counting-measure.md)。令
$$
E_n=\{n,n+1,n+2,\ldots\}.
$$
则 $E_1\supseteq E_2\supseteq\cdots$，每个 $\mu(E_n)=+\infty$，而
$$
\bigcap_{n=1}^{\infty}E_n=\varnothing.
$$
因此
$$
\mu\!\left(\bigcap_{n=1}^{\infty}E_n\right)
=0\neq+\infty=\lim_{n\to\infty}\mu(E_n).
$$
这个例子表明，递减性本身不足以保证从上连续性。[^1][^2]

## 与可数可加性的关系

设 $\mu$ 是 $\sigma$-代数上的非负有限可加集合函数，$\mu(\varnothing)=0$。则 $\mu$ 可数可加当且仅当它从下连续。若 $\mu(X)<\infty$，这还等价于 $E_n\downarrow\varnothing$ 时 $\mu(E_n)\to0$。[^1][^3]

> [!proof]- 由连续性推出可数可加性
> 对两两不交的 $(A_j)$，记 $A=\bigcup_{j\ge1}A_j$ 和 $S_n=\bigcup_{j=1}^nA_j$。有限可加性给出 $\mu(S_n)=\sum_{j=1}^n\mu(A_j)$。若从下连续，因 $S_n\uparrow A$，直接取极限即可。若只假设对递减至空集的序列连续，则 $A\setminus S_n\downarrow\varnothing$，故由 $\mu(A)=\mu(S_n)+\mu(A\setminus S_n)$ 仍得结论。这个方向无需 $\mu(X)<\infty$。总测度有限用于从可数可加性反推对每个递减至空集的序列连续。

## 相关词条

[测度（Measure）](Measure.md) · [有限测度（Finite measure）](Finite-measure.md) · [单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 18–20 页，Proposition 3.5(3)–(4)、Example 3.6 及 Exercises 3.1–3.2。

[^2]: 个人笔记，*Notes on Real Analysis*，第 7–9 页，Exercise 1.21(3)–(4)。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 26–27 页，Theorem 1.8(c)–(d)、Exercise 11。§1.5，第 35、39 页，Theorem 1.16 与 Exercise 28（分布函数与单点质量）。
