---
title: "子列判据（Subsequence criterion）"
aliases:
  - "子列判据"
  - "Subsequence criterion"
  - "对角线论证"
  - "Diagonal argument"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Kallenberg 引理 3.2 把下面这个等价关系称为子列判据（subsequence criterion）。随机变量序列依概率收敛于 $X$，当且仅当它的每一个子列都有一个进一步的子列几乎必然收敛于 $X$。[^3] 这个判据也适用于有限测度空间上的[依测度收敛（Convergence in measure）](Convergence-in-measure.md)。

## 依测度收敛列的几乎处处收敛子列

设 $f_n,f$ 为测度空间 $(X,\mathcal A,\mu)$ 上的实值或复值可测函数。若 $f_n\to f$ 依测度，则存在严格递增的正整数列 $n_1<n_2<\cdots$，使 $f_{n_k}\to f$ [几乎处处（almost everywhere）](Almost-everywhere-convergence.md)。这里不需要假定测度有限或 $\sigma$-有限。[^1][^2]

> [!proof]- 证明
> 令 $n_0=0$。由依测度收敛，可依次选择 $n_k>n_{k-1}$，使
> $$
> \mu(A_k)<2^{-k},\qquad A_k=\{|f_{n_k}-f|>1/k\}.
> $$
> 对 $A=\bigcap_m\bigcup_{k\ge m}A_k=\limsup_kA_k$，即集合列的[上极限（limit superior of sets）](Set-limits.md)，有
> $$
> \mu(A)\le\sum_{k\ge m}2^{-k}\longrightarrow0.
> $$
> 若 $x\notin A$，则 $x$ 最终不属于任何 $A_k$，从而 $|f_{n_k}(x)-f(x)|\le1/k$ 最终成立。

## 例：几何级数估计

若已知对每个 $\varepsilon>0$ 有 $\mu\{|f_n-f|>\varepsilon\}\le 1/(n\varepsilon)$，取 $n_k=4^k$、$\varepsilon_k=2^{-k}$。则 $\mu\{|f_{n_k}-f|>\varepsilon_k\}\le2^{-k}$。对 $k\ge m$ 的这些集合取并，测度至多为 $2^{1-m}$。因此在一个零集之外，$|f_{4^k}-f|\le2^{-k}$ 对所有充分大的 $k$ 成立。

## 有限测度空间上的子列判据

设 $\mu(X)<\infty$。则 $f_n\to f$ 依测度，当且仅当对每个子列 $(f_{n_k})$，都存在进一步的子列 $(f_{n_{k_j}})$ 几乎处处趋于 $f$。若 $0<\mu(X)<\infty$，取 $P=\mu/\mu(X)$ 即得到 Kallenberg 引理 3.2 的概率空间形式。[^3] 若 $\mu(X)=0$，两个条件都自动成立。

> [!proof]- 证明
> 若整列依测度收敛，则每个子列都依测度收敛。对任一子列应用第一节的结论即可。
> 若不依测度收敛，则存在 $\varepsilon,\delta>0$ 和子列，使每项满足 $\mu\{|f_{n_k}-f|>\varepsilon\}\ge\delta$。其几乎处处趋于 $f$ 的子子列在有限测度空间上必依测度收敛，与此下界矛盾。

**注**：有限性只用于逆向蕴含。实轴上 $\mathbf1_{(n,n+1)}$ 的每个子列都逐点趋于零，但这些区间的 Lebesgue 测度均为 $1$。[^1] 反过来，即使在概率空间上，仅要求存在一个几乎处处收敛的子列也不充分。例如常函数列 $0,1,0,1,\ldots$ 有恒等于零的子列，但整列不依测度趋于零。

## 对角线论证（Diagonal argument）

对角线论证（diagonal argument）可以从逐次选出的子列中再选一个子列，使可数多个收敛条件同时成立。Durrett 在 Helly 选择定理的证明中对有理点使用此法。[^4] 设有嵌套的无限下标集
$$
I_1\supseteq I_2\supseteq\cdots,
$$
并且沿 $I_j$ 的子列满足第 $j$ 个收敛条件。递归选 $n_k\in I_k$ 且 $n_k>n_{k-1}$。对每个固定的 $j$，当 $k\ge j$ 时有 $n_k\in I_j$，故沿 $(n_k)$ 第 $j$ 个收敛条件仍成立。这只能保证每个固定 $j$ 的收敛。若取 $a_{n,j}=\mathbf1_{\{n\le j\}}$，则对每个固定的 $j$ 有 $a_{n,j}\to0$，而 $\sup_j a_{n,j}=1$。

例如，设 $X_j\uparrow X$、$\mu(X_j)<\infty$，且 $f_n$ 在每个 $X_j$ 上都依测度收敛于 $f$。先选取在 $X_1$ 上几乎处处收敛的子列，再从中选取在 $X_2$ 上几乎处处收敛的子列，如此继续。上面的对角子列在每个 $X_j$ 上都几乎处处收敛于 $f$。各例外零集的可数并仍是零集，故这一子列在整个空间上几乎处处收敛于 $f$。

## 相关词条

[依测度收敛（Convergence in measure）](Convergence-in-measure.md) · [几乎处处收敛（Almost everywhere convergence）](Almost-everywhere-convergence.md) · [L1收敛（Convergence in L1）](Convergence-in-L1.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§10.1，第 83–84 页，Proposition 10.2 与 Example 10.3。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.4，第 61–62 页，Theorem 2.30 与 Corollary 2.32。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 40 页，Lemma 3.2（subsequence criterion）。原引理允许取值于一般度量空间的随机元。

[^4]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.2，第 121 页，Theorem 3.2.12 的证明（diagonal argument）。
