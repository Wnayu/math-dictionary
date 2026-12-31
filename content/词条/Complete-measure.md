---
title: "完备测度与完备化（Complete measure and completion）"
aliases:
  - "完备测度与完备化"
  - "Complete measure and completion"
  - "测度完备化"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



测度的完备性（completeness）是指每个零测集的所有子集均可测。完备化（completion）把这些子集加入原 $\sigma$-代数，并在扩大的定义域上延拓原测度。[^3]

## 定义

测度空间 $(X,\mathcal A,\mu)$ 完备，是指 $N\in\mathcal A$、$\mu(N)=0$、$S\subseteq N$ 总能推出 $S\in\mathcal A$。由单调性，此时 $\mu(S)=0$。[^1][^2]

**注**：本条的完备性是关于可测零集的性质，与[度量空间的完备性（Completeness of a metric space）](Metric-space.md)——每个 Cauchy 序列都有空间内极限——定义不同。

## 例：三点空间的完备化

取 $X=\{a,b,c\}$，$\mathcal A=\{\varnothing,\{a,b\},\{c\},X\}$，$\mu(\{a,b\})=0$，$\mu(\{c\})=1$。$\{a\}$ 与 $\{b\}$ 原来不可测。完备化加入了这两个子集，并赋予它们测度零。此时 $\overline{\mathcal A}=2^X$，扩张后的测度为 $\delta_c$。

## 完备化的构造与唯一性

每个测度空间有唯一的最小完备扩张。其定义域为
$$
\overline{\mathcal A}=\{E\subseteq X:\exists A,N\in\mathcal A,\ \mu(N)=0,\ E\triangle A\subseteq N\},
$$
这里 $E\triangle A=(E\setminus A)\cup(A\setminus E)$ 是[对称差（Symmetric difference）](Set-algebra.md)。在这个 σ-代数上定义 $\bar\mu(E)=\mu(A)$；横线 $\overline{\mathcal A}$ 和 $\bar\mu$ 表示 σ-代数与测度的完备化，不表示拓扑闭包。原测度在新空间中保持原值。[^1][^3]

> [!proof]- 完备化的构造
> 令 $\mathcal N$ 为原空间中可测零集的所有子集组成的集合族，设
> $$
> \mathcal C=\{A\cup S:A\in\mathcal A,\ S\in\mathcal N\}.
> $$
> 它包含 $\mathcal A\cup\mathcal N$。若 $E=A\cup S$、$S\subseteq Z\in\mathcal A$ 且 $\mu(Z)=0$，则
> $$
> E^c=(A^c\cap Z^c)\cup(A^c\cap Z\cap S^c).
> $$
> 第一项在 $\mathcal A$ 中，第二项包含于旧零集 $Z$，所以 $E^c\in\mathcal C$。若 $E_n=A_n\cup S_n$，其中 $S_n\subseteq Z_n$、$\mu(Z_n)=0$，则
> $$
> \bigcup_nE_n=\Bigl(\bigcup_nA_n\Bigr)\cup\Bigl(\bigcup_nS_n\Bigr),
> \qquad \bigcup_nS_n\subseteq\bigcup_nZ_n,
> $$
> 而 $\bigcup_nZ_n$ 仍是可测零集。因此 $\mathcal C$ 是 σ-代数，且 $\mathcal C=\sigma(\mathcal A\cup\mathcal N)$。
> 若 $E=A\cup S$，则 $E\triangle A\subseteq Z$；反之，若 $E\triangle A\subseteq Z$，则
> $$
> E=(A\setminus Z)\cup(E\cap Z)\in\mathcal C.
> $$
> 所以 $\mathcal C$ 恰为定理中的 $\overline{\mathcal A}$。
>
> 若 $E\triangle A\subseteq N$ 且 $E\triangle B\subseteq M$，则 $A\triangle B\subseteq N\cup M$，从而 $\mu(A)=\mu(B)$，定义与代表元选择无关，亦即[定义良好（Well-defined）](Equivalence-relation.md)。
> 对两两不交的 $E_n$，取 $E_n\triangle A_n\subseteq N_n$ 并令 $N=\bigcup_nN_n$、$B_n=A_n\setminus N$。集合 $B_n$ 两两不交，$\mu(B_n)=\mu(A_n)$，且 $E_n\triangle B_n\subseteq N$。于是
> $$
> \bar\mu\Bigl(\bigcup_nE_n\Bigr)
> =\mu\Bigl(\bigcup_nB_n\Bigr)
> =\sum_n\mu(B_n)=\sum_n\bar\mu(E_n).
> $$
> 同时 $\bar\mu(\varnothing)=0$，故这确实给出测度。
>
> 为证明完备性，先注意原空间中所有零集的子集均已加入。若 $\bar\mu(E)=0$ 且 $E\triangle A\subseteq N$，则 $\mu(A)=0$、$E\subseteq A\cup N$，所以 $E$ 的每个子集也属于 $\overline{\mathcal A}$ 并有零测度。任何完备扩张都必须包含 $\mathcal A\cup\mathcal N$，从而包含 $\overline{\mathcal A}$；对 $E\triangle A\subseteq N$，其值又必须等于 $\mu(A)$。这证明最小性和该最小扩张的唯一性。

## 例：Borel 长度测度与 Dirac 测度

Borel 长度测度的完备化就是[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。[Dirac 测度（Dirac measure）](Dirac-measure.md)在有限[离散可测空间（Discrete measurable space）](Measurable-space.md)上完备；但在 $(\mathbb R,\mathcal B(\mathbb R))$ 上不完备，因为 $\mathbb R\setminus\{a\}$ 是零集，而它有非 Borel 子集。

## 几乎处处相等与可测性

若 $f$ 可测且在某个可测零集 $N$ 之外 $g=f$，对值域中每个可测集 $B$ 有 $g^{-1}(B)\triangle f^{-1}(B)\subseteq N$。由完备化的定义，$g$ 对 $\overline{\mathcal A}$ 可测。特别地，若原测度完备，则 $g$ 对原 $\mathcal A$ 可测。反之，在不完备空间中，取可测零集的不可测子集 $S$，则 $\mathbf1_S$ 与零函数几乎处处相等，但不可测。[^3]

反过来，若实函数 $f$ 对 $\overline{\mathcal A}$ 可测，则存在 $\mathcal A$ 可测的 $g$ 与 $f$ 几乎处处相等。对每个 $q\in\mathbb Q$，取 $A_q\in\mathcal A$ 与 $\{f>q\}$ 只相差一个可测零集 $N_q$ 的子集。令 $N=\bigcup_qN_q$，在 $X\setminus N$ 上置 $g=f$，在 $N$ 上置 $g=0$。因为 $\{g>q\}$ 等于 $A_q\setminus N$ 或 $(A_q\setminus N)\cup N$，故 $g$ 可测。[^3]

## 相关词条

[零集（Null set）](Null-set.md) · [几乎处处（Almost everywhere）](Almost-everywhere.md) · [Borel 测度（Borel measure）](Borel-measure.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 9 页，Exercise 1.22、Remark 1.23。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 19–21 页，complete measure space，Exercise 3.8。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 26–27 页，Theorem 1.9 及其后的 completion 定义。§2.1，第 47–48 页，Propositions 2.11–2.12。
