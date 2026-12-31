---
title: "单调类定理（Monotone class theorem）"
aliases:
  - "单调类定理"
  - "Monotone class theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



关于集合的单调类定理（monotone class theorem）说明，包含某个代数的单调类也包含这个代数生成的 $\sigma$-代数。Folland 将它称为 The Monotone Class Lemma。[^1][^2]

## 定义

设 $2^X$ 为 $X$ 的幂集。若集合族 $\mathcal M\subseteq 2^X$ 对递增并和递减交封闭，则称它为单调类（monotone class）。也就是说，当每个 $A_n\in\mathcal M$ 且 $A_n\uparrow A$ 或 $A_n\downarrow A$ 时，总有 $A\in\mathcal M$。集合列极限的记号见[集合列的上下极限（Limits of sets）](Set-limits.md)。

设 $\mathcal A_0$ 是[集合代数（Algebra of sets）](Set-algebra.md)。包含 $\mathcal A_0$ 的最小单调类 $\mathcal M(\mathcal A_0)$ 满足
$$
\mathcal M(\mathcal A_0)=\sigma(\mathcal A_0).
$$
这里 $\sigma(\mathcal A_0)$ 是由 $\mathcal A_0$ [生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。因此，一个单调类只要包含 $\mathcal A_0$，就包含 $\sigma(\mathcal A_0)$。[^1]

> [!proof]- 证明
> 写 $\mathcal M=\mathcal M(\mathcal A_0)$。它是所有包含 $\mathcal A_0$ 的单调类的交。$\sigma(\mathcal A_0)$ 本身是单调类，所以 $\mathcal M\subseteq\sigma(\mathcal A_0)$。
> 集合族 $\{A\in\mathcal M:A^c\in\mathcal M\}$ 是包含 $\mathcal A_0$ 的单调类，故等于 $\mathcal M$。
> 固定 $B\in\mathcal A_0$，$\{A\in\mathcal M:A\cap B\in\mathcal M\}$ 也是包含 $\mathcal A_0$ 的单调类。因此任意 $A\in\mathcal M$ 都能与 $\mathcal A_0$ 的成员相交而仍留在 $\mathcal M$。再固定 $A\in\mathcal M$，对另一变量重复论证，得到 $\mathcal M$ 对两项交封闭。
> 补集与有限交给出有限并；对 $\bigcup_{j\le n}A_j$ 取递增极限，得到可数并封闭性。故 $\mathcal M$ 是包含 $\mathcal A_0$ 的 $\sigma$-代数，反向包含关系成立。

## 应用：有限测度的唯一性

设 $\mu,\nu$ 为 $(X,\mathcal A)$ 上的两个[有限测度（Finite measure）](Finite-measure.md)，令 $\mathcal D=\{E\in\mathcal A:\mu(E)=\nu(E)\}$。由[测度的连续性（Continuity of measures）](Continuity-of-measures.md)，$\mathcal D$ 对递增并封闭，也对递减交封闭，后者用到了有限性。若 $\mu,\nu$ 在生成 $\mathcal A$ 的代数 $\mathcal A_0$ 上相等，单调类定理给出 $\mathcal D=\mathcal A$。

## 单调类与 σ-代数的关系

若生成族是任意集合族，上述等式可能不成立。单调类本身也不必是 $\sigma$-代数。例如 $X=\{1,2\}$ 上 $\{\varnothing,\{1\},X\}$ 对单调序列极限封闭，却不含 $\{1\}$ 的补集。它是自身生成的最小单调类，生成的 $\sigma$-代数却是 $2^X$。对于只对交封闭的生成族，通常改用[π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md)。

## 相关词条

[集合代数（Algebra of sets）](Set-algebra.md) · [生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md) · [π–λ 定理（Pi-lambda theorem）](Pi-lambda-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§2.2，第 14 页，The monotone class theorem，Definition 2.9、Theorem 2.10。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.5，第 65–66 页，2.35 The Monotone Class Lemma。
