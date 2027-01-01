---
title: "Borel 可测函数（Borel measurable function）"
aliases:
  - "Borel 可测函数"
  - "Borel measurable function"
  - "Lebesgue 可测函数"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



对欧氏空间上的实值函数，Borel 可测（Borel measurable）和 Lebesgue 可测（Lebesgue measurable）采用同一目标 $\sigma$-代数。两种定义的区别在于定义域配备的 $\sigma$-代数。[^3]

## 定义

[拓扑空间（Topological space）](Topological-space.md)间的映射 $f:X\to Y$ 称为 Borel 可测，如果它是 $(\mathcal B(X),\mathcal B(Y))$-可测的。函数 $f:\mathbb R^n\to\mathbb R$ 称为 Lebesgue 可测，如果它是 $(\mathcal L^n,\mathcal B(\mathbb R))$-可测的。

其中 $\mathcal B(X)$、$\mathcal B(Y)$ 是相应空间的 [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)，$\mathcal L^n$ 是 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)的定义域；$(\mathcal A,\mathcal B)$-可测表示目标可测集的逆像属于 $\mathcal A$，详见[可测函数（Measurable function）](Measurable-function.md)。

**注**：后一个定义的目标仍配备 Borel σ-代数。[^1][^2]

拓扑空间之间的[连续映射（continuous map）](Topological-space.md)是 Borel 可测的，因为开集的逆像是开集。实轴上的实值单调函数也 Borel 可测，因为每个 $\{f>a\}$ 都是半直线、全集或空集。[^1] 由 $\mathcal B(\mathbb R^n)\subseteq\mathcal L^n$ 可知，$\mathbb R^n$ 上 Borel 可测的实值函数都是 Lebesgue 可测的。

## 例：有理数集的指示函数

令 $f=\mathbf1_{\mathbb Q}$。任何开集的原像只能是 $\varnothing,\mathbb Q,\mathbb R\setminus\mathbb Q,\mathbb R$ 之一。这四个集合都是 Borel 集，故 $f$ 是 Borel 可测的。每个开区间却同时包含有理数和无理数，因此找不到一个连续点。

## Lebesgue 可测而非 Borel 可测的函数

在 Cantor 零集中取一个非 Borel 子集 $A$。记 $1_A$ 为 $A$ 的指示函数，$1_A^{-1}(\{1\})$ 为该函数对集合 $\{1\}$ 的原像；两种记号见[可测函数（Measurable function）](Measurable-function.md)。由 Lebesgue 测度的[完备性（completeness）](Complete-measure.md)，$A$ 为 Lebesgue 可测，故 $1_A$ Lebesgue 可测；但 $1_A^{-1}(\{1\})=A$ 不是 Borel 集，故 $1_A$ 不 Borel 可测。[^1]

## 几乎处处相等的 Borel 可测函数

对每个 Lebesgue 可测的实值函数 $f:\mathbb R^n\to\mathbb R$，存在一个 Borel 可测函数 $g$ 与 $f$ [几乎处处相等（equal almost everywhere）](Almost-everywhere.md)。这是 Folland 命题 2.12 在 Lebesgue 测度下的结论。[^3] 这样的 $g$ 称为 $f$ 的 Borel 版本（Borel version）。[^4]

在上面的例子中，零函数是 $\mathbf1_A$ 的一个 Borel 版本，而 $\mathbf1_A$ 本身并非 Borel 可测。

> [!proof]- 证明
> 取实值简单函数列 $s_n\to f$ 逐点成立。每个 $s_n$ 都是有限多个 Lebesgue 可测集的指示函数的线性组合。用与这些集合相差零集的 Borel 集替换它们，得 Borel 简单函数 $t_n$。每个 $\{t_n\ne s_n\}$ 都包含在某个 Borel 零集 $Z_n$ 内。令 $Z=\bigcup_n Z_n$，则 $g=\lim_n t_n\mathbf1_{Z^c}$ 处处存在，在 $Z$ 上为零，在 $Z^c$ 上等于 $f$，且作为 Borel 可测函数列的逐点极限仍 Borel 可测。

## 可测函数的复合

若 $h:\mathbb R\to\mathbb R$ Lebesgue 可测、$u:\mathbb R\to\mathbb R$ Borel 可测，则 $u\circ h$ Lebesgue 可测。若只要求 $u$ Lebesgue 可测，即使 $h$ 连续，上述结论也可能失败。下面的例子由 Folland 习题 9 得到。[^3]

> [!proof]- 反例的构造
> 设 $F$ 为[Cantor 函数（Cantor function）](Cantor-function.md)，$C$ 为[Cantor 集（Cantor set）](Cantor-set.md)。则 $v(x)=x+F(x)$ 是从 $[0,1]$ 到 $[0,2]$ 的连续严格递增双射，逆函数 $h$ 连续。因为 $F$ 在 $[0,1]\setminus C$ 的各个开区间上为常数，$v$ 在每段上只作平移，故 $m(v(C))=2-1=1$。
>
> 在 $v(C)$ 中按有理差的等价类各选一个代表，所得 $A$ 不可测。事实上，若 $A$ 零测，其有理平移的可数并无法覆盖 $v(C)$。若 $A$ 有正测度，用 $[-2,2]$ 中的有理数平移则得到有界区间内无穷多个两两不交的等正测度集合，也不可能。这是[Vitali 集（Vitali set）](Vitali-set.md)的论证。
>
> 令 $B=h(A)\subseteq C$。由完备性，$u=\mathbf1_B$ 是 Lebesgue 可测函数，但 $(u\circ h)^{-1}(\{1\})=A$。将 $h$ 在 $[0,2]$ 两边分别延拓为端点常数，即得实轴上的例子。

## 相关词条

[可测函数（Measurable function）](Measurable-function.md) · [Cantor集（Cantor set）](Cantor-set.md) · [零集（Null set）](Null-set.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 44–47 页，Propositions 5.6、5.10，Example 5.12。

[^2]: 个人笔记，*Notes on Real Analysis*，第 2–3、9–10 页，Exercise 1.6、Remark 1.7、Exercise 1.22。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.1，第 44、48 页，Corollary 2.2、Proposition 2.12、Exercise 9；另见 §1.5，第 39 页，Exercise 29。

[^4]: McGill University，[Math 355 讲义，第 63 页](https://sumsmcgill.ca/wp-content/uploads/2024/09/notes355Drury.pdf#page=63)，Borel version 的用法。
