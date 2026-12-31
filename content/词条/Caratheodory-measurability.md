---
title: "Carathéodory 可测性（Carathéodory measurability）"
aliases:
  - "Carathéodory 可测性"
  - "Carathéodory measurability"
  - "Carathéodory定理"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



给定外测度，Carathéodory 可测性（Carathéodory measurability）由一个对所有子集成立的等式定义。[^3] Folland 称满足此式的集合为 $\mu^*$-可测集（$\mu^*$-measurable set）。[^2]

## 定义

设 $\mu^*$ 为 $X$ 上的[外测度（Outer measure）](Outer-measure.md)。称 $A\subseteq X$ 关于 $\mu^*$ 是 Carathéodory 可测的，若对每个 $E\subseteq X$ 都有
$$
\mu^*(E)=\mu^*(E\cap A)+\mu^*(E\setminus A).
$$

**注**：集合 $E$ 不要求预先可测。由[外测度的次可加性（Subadditivity of an outer measure）](Outer-measure.md)，等号中的“$\le$”自动成立，所以实际只需验证“$\ge$”。[^1]

这里 $E\setminus A$ 表示差集，$A^c=X\setminus A$ 表示补集，见[集合代数（Set algebra）](Set-algebra.md)。所有 $\mu^*$-可测集合组成 $\sigma$-代数 $\mathcal M_{\mu^*}$，且将 $\mu^*$ 的定义域限制为 $\mathcal M_{\mu^*}$ 所得的 $\mu^*|_{\mathcal M_{\mu^*}}$ 是[完备测度（complete measure）](Complete-measure.md)。[^2]

> [!proof]- 证明
> 全集 $X$ 满足等式。交换 $A$ 与 $A^c$ 不改变等式，故该类对取补集封闭。设 $A,B$ 均可测，先用 $A$ 分割 $E$，再用 $B$ 分割 $E\setminus A$，得
> $$
> \begin{aligned}
> \mu^*(E)&=\mu^*(E\cap A)+\mu^*((E\setminus A)\cap B)+\mu^*(E\setminus(A\cup B))\\
> &\ge\mu^*(E\cap(A\cup B))+\mu^*(E\setminus(A\cup B)).
> \end{aligned}
> $$
> 最后一步用了次可加性。这说明 $A\cup B$ 可测，因而该类是代数。
> 若 $A_n$ 是不交可测集，记 $A=\bigcup_nA_n$。逐次分割给出
> $$
> \mu^*(E)\ge\sum_{n=1}^N\mu^*(E\cap A_n)+\mu^*(E\setminus A).
> $$
> 令 $N\to\infty$，再用 $\mu^*(E\cap A)\le\sum_n\mu^*(E\cap A_n)$，得到 $A$ 的可测性。任意可数并可先不交化，故此类是 $\sigma$-代数。令 $E=A$，同一估计与次可加性一起给出可数可加性。
> 若 $\mu^*(N)=0$，则对任意 $E$ 有 $\mu^*(E\cap N)=0$，而 $\mu^*(E\setminus N)\le\mu^*(E)$，故 $N$ 可测。$N$ 的每个子集也有外测度零，因此完备性成立。

## 反例：只验证全集不足以推出可测性

在 $\{a,b,c\}$ 上，规定空集的外测度为 $0$，单点和两点集均为 $1$，全集为 $2$，见[外测度（Outer measure）](Outer-measure.md)中的覆盖构造。取 $A=\{a\}$，只检验全集会得到 $2=1+1$。改用 $E=\{a,b\}$，则 $\mu^*(E)=1$，两部分之和为 $2$。这说明定义中的“对每个 $E$”不能省略。

## 从外测度构造测度与延拓前测度

上述定理从任意外测度开始。若外测度由代数上的[前测度（Premeasure）](Premeasure.md)诱导，还需证明原代数中的每个集合都可测，且限制所得的测度在原代数上与前测度相等。见[Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)。Bass 和 Folland 区分这两步，Tao 的 Theorem 1.7.3 则把从外测度构造测度这一步称为 Carathéodory extension theorem。[^1][^2][^3]

## 相关词条

[外测度（Outer measure）](Outer-measure.md) · [完备测度（complete measure）](Complete-measure.md) · [Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§4.1，第 26–28 页，Definition 4.5，式 (4.2)，Theorem 4.6。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.4，第 29–30 页，Theorem 1.11（Carathéodory’s Theorem）。

[^3]: Terence Tao，*An Introduction to Measure Theory*，[§1.7，Definition 1.7.2 和 Theorem 1.7.3](https://www.stat.rice.edu/~dobelman/courses/texts/qualify/Measure.Theory.Tao.pdf#page=197)。
