---
title: "几乎处处收敛（Almost everywhere convergence）"
aliases:
  - "几乎处处收敛"
  - "Almost everywhere convergence"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



若在某个[零集（Null set）](Null-set.md)之外，函数列 $f_n$ 在每一点都收敛于 $f$，就称 $f_n$ 几乎处处收敛（almost everywhere convergence）于 $f$。概率论中称之为[几乎必然收敛（almost sure convergence）](Convergence-of-random-variables.md)。[^1][^2]

## 定义

在测度空间 $(X,\mathcal A,\mu)$ 上，实值或复值可测函数列 $f_n$ 几乎处处收敛于可测函数 $f$，是指存在可测零集 $N$，使得
$$
\lim_{n\to\infty}f_n(x)=f(x)\qquad(x\notin N).
$$
常记为 $f_n\to f$ a.e.。在概率空间上写作 $f_n\to f$ a.s.。这里的零集对整列函数固定。由[集合列的上极限（limit superior）](Set-limits.md)的定义，
$$
\{x:f_n(x)\not\to f(x)\}
=\bigcup_{k=1}^\infty\limsup_{n\to\infty}\{x:|f_n(x)-f(x)|>1/k\}.
$$
事实上，收敛失败当且仅当存在一个 $k$，使得 $|f_n(x)-f(x)|>1/k$ 对无穷多个 $n$ 成立。右端可测，故只须检验该集合的测度是否为零。

## 例：可数个零集的并

在配备 Lebesgue 测度的 $[0,1]$ 上把有理点排成 $q_1,q_2,\ldots$，设 $f_n=\mathbf1_{\{q_1,\ldots,q_n\}}$。每个 $f_n$ 都几乎处处等于零。将各项的例外集取并仍是零集，于是在其补集上整列恒为零。逐点极限则是 $\mathbf1_{\mathbb Q\cap[0,1]}$。这里可数性至关重要，所有单点集的不可数并可以是整个区间。

## 依测度收敛、几乎一致收敛与 L¹ 收敛

设 $f_n\to f$ 几乎处处。若 $\mu(X)<\infty$，则 $f_n\to f$ [依测度（in measure）](Convergence-in-measure.md)，并由[Egorov 定理（Egorov’s theorem）](Egorov-theorem.md)得到[几乎一致收敛（Almost uniform convergence）](Almost-uniform-convergence.md)。[^1][^2]

无论 $\mu(X)$ 是否有限，若存在 $g\in L^1(\mu)$ 使得对所有 $n$ 有 $|f_n|\le g$ 几乎处处，则 $|f|\le g$ 几乎处处。对 $|f_n-f|\le 2g$ 应用[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)，得到 $\int |f_n-f|\,d\mu\to 0$，即 [L¹ 收敛（convergence in L¹）](Convergence-in-L1.md)。

在配备 Lebesgue 测度的 $\mathbb R$ 上，$\mathbf1_{(n,n+1)}$ 逐点趋于零，但不依测度趋于零。在 $(0,1)$ 上，$n^2\mathbf1_{(0,1/n)}$ 逐点趋于零，积分却为 $n$。这两个反例分别见 Bass 例 10.3 与例 10.6。[^1]

**注**：关于可数个例外集与不可数个例外集的区别，见[几乎处处（Almost everywhere）](Almost-everywhere.md)。

## 相关词条

[几乎处处（Almost everywhere）](Almost-everywhere.md) · [控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md) · [L1收敛（Convergence in L1）](Convergence-in-L1.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§10.1，第 83–85 页，Definition 10.1、Proposition 10.2(1)、Examples 10.3、10.6。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.3，第 54 页 Theorem 2.24，§2.4，第 60–62 页，尤其是 Theorem 2.33。
