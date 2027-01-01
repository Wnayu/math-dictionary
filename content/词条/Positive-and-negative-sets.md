---
title: "正集与负集（Positive and negative sets）"
aliases:
  - "正集与负集"
  - "Positive and negative sets"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



给定[有符号测度（Signed measure）](Signed-measure.md) $\nu$，判断一个可测集是不是正集（positive set）或负集（negative set），要考察它的所有可测子集的 $\nu$ 值。[^1][^2]

## 定义

设 $E\in\mathcal A$，$\nu$ 是 $(X,\mathcal A)$ 上的有符号测度。

- 若每个可测 $A\subseteq E$ 都满足 $\nu(A)\ge0$，称 $E$ 为正集。
- 若每个可测 $A\subseteq E$ 都满足 $\nu(A)\le0$，称 $E$ 为负集。
- 若每个可测 $A\subseteq E$ 都满足 $\nu(A)=0$，称 $E$ 为 $\nu$-零集（null set for $\nu$）。

**注**：正集允许某些子集甚至整个集合的测度值为零。Tao 在定理 1.2.2 的证明中把正集和负集分别称为 totally positive 和 totally negative 的集合。[^4]

$E$ 既是正集又是负集，当且仅当它是 $\nu$-零集，也当且仅当[全变差测度（Total variation measure）](Total-variation-measure.md)满足 $|\nu|(E)=0$。[^1][^2]

> [!proof]- 证明
> 第一个等价由定义得出。若每个可测 $A\subseteq E$ 都满足 $\nu(A)=0$，则对 $E$ 的每个有限可测划分 $\{E_j\}$ 有 $\sum_j|\nu(E_j)|=0$，取上确界得到 $|\nu|(E)=0$。反向由 $|\nu(A)|\le|\nu|(A)\le|\nu|(E)$ 可得。

## 例：测度值为正的集合未必是正集

在带幂集的两点空间 $\{a,b\}$ 上令 $\nu=2\delta_a-\delta_b$，其中 $a\ne b$。虽然 $\nu(\{a,b\})=1$，但 $\nu(\{b\})=-1$，故 $\{a,b\}$ 不是正集。一般地，正集 $P$ 的定义等价于[限制测度（restricted measure）](Restricted-measure.md) $A\mapsto\nu(A\cap P)$ 非负。

## 以函数为密度的有符号测度

设 $\nu(A)=\int_A f\,d\mu$，其中 $\mu$ 是非负测度，$f$ 是扩展实值可测函数且 $\int f^+\,d\mu$、$\int f^-\,d\mu$ 至少有一个有限。则 $E$ 为正集、负集或 $\nu$-零集，分别等价于 $f\ge0$、$f\le0$ 或 $f=0$ 在 $E$ 上 $\mu$-几乎处处成立。[^2]

> [!proof]- 证明
> 若 $f\ge0$ 在 $E$ 上几乎处处成立，则每个可测 $A\subseteq E$ 都有 $\int_A f\,d\mu\ge0$。反之，若 $\mu(E\cap\{f<0\})>0$，则某个 $k\ge1$ 使 $A=E\cap\{f\le-1/k\}$ 的 $\mu$ 测度为正。因此 $\nu(A)\le-\mu(A)/k<0$，与正集的定义矛盾。对 $-f$ 应用同一论证即得负集的结论，二者合并即得零集的结论。

## 零集与测度值为零的集合

在两点离散空间上令 $\nu=\delta_a-\delta_b$，其中 $a\ne b$。则 $\nu(\{a,b\})=0$，而 $\nu(\{a\})=1$。因此 $\{a,b\}$ 不是 $\nu$-零集。[^4]

## 可测子集与可数并

正集的可测子集仍是正集，可数个正集的并仍是正集。负集和 $\nu$-零集有相同的封闭性质。[^2][^3]

> [!proof]- 证明
> 第一条由定义立即得到。下面把可数并写成不交并。
>
> 设 $P_n$ 都为正集。令 $Q_1=P_1$，$Q_n=P_n\setminus\bigcup_{j<n}P_j$，则 $Q_n$ 两两不交且 $Q_n\subseteq P_n$。任取可测 $A\subseteq\bigcup_nP_n$，有
> $$
> \nu(A)=\sum_{n=1}^{\infty}\nu(A\cap Q_n)\geq0.
> $$
> 每一项均非负，故并集为正集。负集的结论对 $-\nu$ 应用同一论证。

[Hahn 分解定理（Hahn decomposition theorem）](Hahn-decomposition-theorem.md)进一步说明，整个空间总能分为一个正集和一个负集。

## 相关词条

[Hahn分解（Hahn decomposition）](Hahn-decomposition-theorem.md) · [Jordan分解（Jordan decomposition）](Jordan-decomposition-theorem.md) · [全变差测度（Total variation measure）](Total-variation-measure.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 104 页，Definition 12.2 与 Example 12.3，第 108 页，Exercise 12.1。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.1，第 86 页，positive、negative、null sets 及 Lemma 3.2，第 88 页，Exercises 2、6。

[^3]: 个人笔记，*Notes on Real Analysis*，§1.4，第 20 页，Theorem 1.41 的证明。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，第 17–18 页，Theorem 1.2.2 的证明及 Remark 1.2.3。
