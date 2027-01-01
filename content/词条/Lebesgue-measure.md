---
title: "Lebesgue 测度（Lebesgue measure）"
aliases:
  - "Lebesgue 测度"
  - "Lebesgue measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



实轴上的 Lebesgue 测度（Lebesgue measure）是满足 $m_B((a,b])=b-a$ 的 Borel 测度 $m_B$ 的完备化。[^3] 它用于定义关于长度的[Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md)。

## 一维构造

对任意 $E\subseteq\mathbb R$，定义外测度
$$
m^*(E)=\inf\left\{\sum_{j=1}^{\infty}(b_j-a_j):E\subseteq\bigcup_j(a_j,b_j],\ a_j<b_j\right\}.
$$
满足[Carathéodory 可测性（Carathéodory measurability）](Caratheodory-measurability.md)条件的集合构成 Lebesgue $\sigma$-代数 $\mathcal L$；$m=m^*|_{\mathcal L}$ 是 Lebesgue 测度；这里 $m^*|_{\mathcal L}$ 表示把外测度的定义域限制为 $\mathcal L$。它满足 $m((a,b])=b-a$，并且完备。[^1] 从这个构造得到的 $\mathcal L$ 正是 $\mathcal B(\mathbb R)$ 关于 $m_B$ 的完备化。[^3]

## 欧氏空间上的 Lebesgue 测度

在 $\mathbb R^n$ 中，用半开矩形 $\prod_{k=1}^n(a_k,b_k]$ 覆盖，并以 $\prod_k(b_k-a_k)$ 作为体积，可同样定义 $m_n$。它也等于一维 Lebesgue 测度乘积的完备化。记 $\mathcal L^n$ 为 $\mathbb R^n$ 上全部 Lebesgue 可测集组成的 $\sigma$-代数；这里上标表示空间维数，不表示直接取 $n$ 次乘积 $\sigma$-代数。[^3]

维数写成 $d$ 时记测度为 $m_d$；维数由上下文确定时常简写为 $m$。积分中的 $dx$、$dy$ 分别表示关于相应变量的 Lebesgue 测度积分，例如 $\int_E f(x)\,dx=\int_E f\,dm_d$；写“相对于 $dx$”时，也把 $dx$ 用作该测度的简记。记号 $f(x)\,dx$ 所表示的测度见[具有密度的测度（measure with density）](Weighted-measure.md)。

在 $\mathbb R^d$ 中，$|x|=(\sum_{j=1}^d x_j^2)^{1/2}$ 表示[欧氏范数（Euclidean norm）](Normed-space.md)，$B(x,r)=\{y\in\mathbb R^d:|y-x|<r\}$ 表示以 $x$ 为中心、半径 $r>0$ 的开球。

**注**：当 $n\ge2$ 时，一维 Lebesgue $\sigma$-代数的 $n$ 重乘积严格小于 $\mathcal L^n$。[^2][^3]

> [!proof]- 证明
> 取不可 Lebesgue 测的 $V\subseteq[0,1]$，如[Vitali 集（Vitali set）](Vitali-set.md)。集合 $V\times\{0\}^{n-1}$ 包含在零测的线段 $[0,1]\times\{0\}^{n-1}$ 中，故属于 $\mathcal L^n$。若它属于乘积 $\sigma$-代数，则把后 $n-1$ 个坐标固定为零得到的[集合与函数的截面（Sections of sets and functions）](Section-of-a-set.md) $V$ 必在 $\mathcal L$ 中，矛盾。参见[乘积测度的完备化（completion of the product measure）](Completed-product-measure.md)。

## 平移不变性与伸缩公式

设 $E\in\mathcal L^n$，$a\in\mathbb R^n$，$c\in\mathbb R$。令 $E+a=\{x+a:x\in E\}$、$cE=\{cx:x\in E\}$。这两个集合也都 Lebesgue 可测，且[^3]
$$
m_n(E+a)=m_n(E),\qquad m_n(cE)=|c|^n m_n(E)\quad(c\ne0).
$$
第二式可在可逆线性变换公式 $m_n(TE)=|\det T|m_n(E)$ 中取 $T=cI_n$ 得到。若 $c=0$，像集为空集或单点集，测度为零。单点集可用任意小体积的矩形覆盖，因此其测度为零，进而每个可数集都是零集。

## 例：仿射变换下的长度

若 $E=[0,1]\cup[2,3]$，则 $m(E)=2$。变换 $x\mapsto 5-3x$ 把它送到 $[-4,-1]\cup[2,5]$，总长度变为 $6$。符号决定方向，伸缩倍数的绝对值决定长度的变化，平移量不改变长度。

## 测度、基数与拓扑性质

零测不等于可数。[Cantor 集（Cantor set）](Cantor-set.md)不可数，却满足 $m(C)=0$。反过来，有闭的、无内点的集合具有正测度，例如[胖 Cantor 集（fat Cantor set）](Cantor-set.md)。集合是否[稠密（dense）](Topological-space.md)也不决定测度：$\mathbb Q$ 稠密而测度为零；这里的闭集、内点同样采用[拓扑空间（topological space）](Topological-space.md)中的定义。

## 与 Borel 测度的关系

$\mathcal B(\mathbb R^n)$ 是[Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)，$m_B=m|_{\mathcal B(\mathbb R^n)}$ 是长度或体积的 Borel 版本；$m$ 是它的完备化。等价地，$E\in\mathcal L^n$ 当且仅当存在 Borel 集 $B$ 及 Borel 零集 $Z$，使 $E\triangle B\subseteq Z$。这里 $\triangle$ 表示[集合的对称差（symmetric difference of sets）](Set-algebra.md)。因此每个 Lebesgue 可测集都与某个 Borel 集仅相差零集。[^2]

**注**：[选择公理（Axiom of choice）](Equivalence-relation.md)允许构造[Vitali 集（Vitali set）](Vitali-set.md)，说明并非实线的所有子集都可 Lebesgue 测量。外测度 $m^*$ 虽对所有子集有定义，却只保证可数次可加性，不能把它直接当成幂集 $2^{\mathbb R}$（所有实数子集组成的集合，见[集合代数（Algebra of sets）](Set-algebra.md)）上的测度。

**注**：若 $F(x)=x$，Folland 第 35 页的 Lebesgue–Stieltjes 测度取其完备版本时，就是实轴上的 Lebesgue 测度。[^3]

## 相关词条

[Borel 测度（Borel measure）](Borel-measure.md) · [外测度（Outer measure）](Outer-measure.md) · [完备测度（complete measure）](Complete-measure.md) · [测度的正则性（Regularity of measures）](Regularity-of-measures.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 24–28 页，式 (4.1)、Example 4.3、Theorem 4.6；第 30–36 页，Examples 4.10–4.13 与 Theorem 4.16；第 39 页，Exercise 4.5。

[^2]: 个人笔记，*Notes on Real Analysis*，第 9–10、13、17 页，Exercise 1.22、Theorems 1.27 和 1.34(3)，分别涉及完备化、乘积测度和完备乘积上的积分。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.5，第 35–39 页，Theorems 1.16、1.19、1.21 及 Proposition 1.22；§2.6，第 70–73 页，乘积的完备化和 Theorems 2.40、2.42、2.44。
