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



完备性（completeness）保证一个测度空间中，零测集的每个子集都可测。它让“在可忽略集合上修改函数”成为安全的操作。[^3]

## 定义

测度空间 $(X,\mathcal A,\mu)$ 完备，是指 $N\in\mathcal A$、$\mu(N)=0$、$S\subseteq N$ 总能推出 $S\in\mathcal A$。由单调性，此时 $\mu(S)=0$。[^1][^2]

**注**：本条的完备性是关于可测零集的性质，与[度量空间的完备性（Completeness of a metric space）](Metric-space.md)——每个 Cauchy 序列都有空间内极限——定义不同。

## 三个点上的完备化

令 $X=\{a,b,c\}$，只把 $\{a,b\}$ 和 $\{c\}$ 作为划分的两块，分别赋予质量 $0$ 和 $1$。原来无法区分 $a,b$。完备化把 $\{a\}$ 和 $\{b\}$ 都加入，并且由单调性它们的测度只能为零。此时整个幂集都变得可测。

## 完备化定理

每个测度空间有唯一的最小完备扩张。其定义域为
$$
\overline{\mathcal A}=\{E\subseteq X:\exists A,N\in\mathcal A,\ \mu(N)=0,\ E\triangle A\subseteq N\},
$$
这里 $E\triangle A=(E\setminus A)\cup(A\setminus E)$ 是[对称差（Symmetric difference）](Set-algebra.md)。在这个 σ-代数上定义 $\bar\mu(E)=\mu(A)$；横线 $\overline{\mathcal A}$ 和 $\bar\mu$ 表示 σ-代数与测度的完备化，不表示拓扑闭包。原测度在新空间中保持原值。[^1]

> [!proof]- 完备化的构造
> 第一步：确定新 σ-代数。 令 $\mathcal N$ 为旧可测零集的所有子集组成的集合族，设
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
> 第二步：定义扩张测度。 若 $E\triangle A\subseteq N$ 且 $E\triangle B\subseteq M$，则 $A\triangle B\subseteq N\cup M$，从而 $\mu(A)=\mu(B)$，定义与代表元选择无关，亦即[定义良好（Well-defined）](Equivalence-relation.md)。
> 对两两不交的 $E_n$，取 $E_n\triangle A_n\subseteq N_n$ 并令 $N=\bigcup_nN_n$、$B_n=A_n\setminus N$。集合 $B_n$ 两两不交，$\mu(B_n)=\mu(A_n)$，且 $E_n\triangle B_n\subseteq N$。于是
> $$
> \bar\mu\Bigl(\bigcup_nE_n\Bigr)
> =\mu\Bigl(\bigcup_nB_n\Bigr)
> =\sum_n\mu(B_n)=\sum_n\bar\mu(E_n).
> $$
> 同时 $\bar\mu(\varnothing)=0$，故这确实给出测度。
>
> 第三步：完备性与最小性。 所有旧零集的子集均已加入。若 $\bar\mu(E)=0$ 且 $E\triangle A\subseteq N$，则 $\mu(A)=0$、$E\subseteq A\cup N$，所以 $E$ 的每个子集也属于 $\overline{\mathcal A}$ 并有零测度。任何完备扩张都必须包含 $\mathcal A\cup\mathcal N$，从而包含 $\overline{\mathcal A}$；对 $E\triangle A\subseteq N$，其值又必须等于 $\mu(A)$。这证明最小性和该最小扩张的唯一性。

## 例

Borel 长度测度的完备化就是[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。[Dirac 测度（Dirac measure）](Dirac-measure.md)在有限[离散可测空间（Discrete measurable space）](Measurable-space.md)上完备；但在 $(\mathbb R,\mathcal B(\mathbb R))$ 上通常不完备，因为 $\mathbb R\setminus\{a\}$ 是零集，而它有非 Borel 子集。

## 零集上的函数修改

若 $f$ 可测、$g=f$ 在一个可测零集外成立，则在完备空间中 $g$ 仍可测。在不完备空间中可能失败：取零集的不可测子集 $S$，以 $\mathbf1_S$ 表示其[指示函数（Indicator function）](Measurable-function.md)，则 $\mathbf1_S$ 与可测零函数几乎处处相同，却不在原空间可测。

## 相关词条

[零集（Null set）](Null-set.md) · [几乎处处（Almost everywhere）](Almost-everywhere.md) · [Borel 测度（Borel measure）](Borel-measure.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Exercise 1.22；Remark 1.23。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，Exercise 3.8；第19页。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Pure and Applied Mathematics，Wiley，1999。Theorem 1.9，第 26–27 页。
