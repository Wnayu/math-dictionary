---
title: "Cantor 函数（Cantor function）"
aliases:
  - "Cantor 函数"
  - "Cantor function"
  - "Cantor-Lebesgue function"
  - "Cantor 测度"
  - "Cantor measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Cantor 函数（Cantor function，亦称 Cantor–Lebesgue function）是 $[0,1]$ 上连续、单调不减的函数。其端点值为 $0$ 和 $1$，导数却几乎处处为零。[^2]

## 构造

记标准 [Cantor 集（Cantor set）](Cantor-set.md)为 $C$。在 $C$ 上，将只含 $0,2$ 的三进制展开
$$
x=\sum_{k\ge1}\frac{2\varepsilon_k}{3^k}
$$
（每个 $\varepsilon_k\in\{0,1\}$）映为二进制数 $F(x)=\sum_{k\ge1}\varepsilon_k2^{-k}$。再在每个删去的开区间上作常数延拓。两个端点给出同一函数值，例如 $F(1/3)=F(2/3)=1/2$，所以延拓相容。[^1]

所得 $F:[0,1]\to[0,1]$ 连续、单调不减，且 $F(0)=0,F(1)=1$。在 Cantor 集的补集上，$F$ 在每点附近恒定；因为 Cantor 集零测，所以 $F'=0$ 几乎处处。

> [!proof]- 单调性和连续性
> 比较两个三进制展开首次不同的位数，知对应的二进制数保持原来的大小顺序，允许相等。每个删去的开区间的左端点在这一位取 $0$、以后全为 $2$，右端点在这一位取 $2$、以后全为 $0$。映射后的二进制展开恰好相等，故在空隙中取常数后仍单调不减。
>
> 每个 $y\in[0,1]$ 都有二进制展开 $y=\sum_{k\ge1}\varepsilon_k2^{-k}$。将二进制数字 $1$ 换成三进制数字 $2$，得到 $C$ 中的一个原像，故值域为 $[0,1]$。若单调函数有跳跃，其值域就会遗漏一段开区间，端点的单侧不连续也如此。故 $F$ 连续。

## 例：三分之一与三分之二处的函数值

由 $1/3=0.0222\ldots_3$ 和 $2/3=0.2000\ldots_3$，得到 $F(1/3)=0.0111\ldots_2$ 和 $F(2/3)=0.1000\ldots_2$。两种二进制展开都表示 $1/2$。因此对 $1/3\le x\le 2/3$ 都有 $F(x)=1/2$。

## Cantor 测度与奇异连续性

把 $F$ 在 $(-\infty,0)$ 延拓为 $0$，在 $(1,\infty)$ 延拓为 $1$。相应的[Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md) $\mu_F$ 是概率测度，满足
$$
\mu_F(C)=1,\qquad m(C)=0,\qquad \mu_F(\{x\})=0\quad(x\in\mathbb R).
$$
其中 $m$ 是实轴上的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$dx,dt$ 表示对它积分。第一式成立是因为删去的开区间可数且各有测度零。第三式由 $F$ 的连续性和单点测度公式得到。这个概率测度称为 Cantor 测度（Cantor measure），其分布函数就是 $F$。[^1][^3][^4] 它与 $m$ [相互奇异（mutually singular）](Mutually-singular-measures.md)，且每个单点的测度为零，因而是[奇异连续测度（singular continuous measure）](Discrete-continuous-decomposition.md)。

## 导数积分与函数增量

$F(1)-F(0)=1$，而 $\int_0^1 F'(x)\,dx=0$。所以即使函数连续且单调不减，也未必有 $F(x)-F(0)=\int_0^xF'(t)\,dt$。对[绝对连续函数（absolutely continuous function）](Absolute-continuity-of-functions.md)，这个等式对每个 $x\in[0,1]$ 成立。在[Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md)中，$\mu_F$ 关于 $m$ 的绝对连续部分为零。

Cantor 测度的[支撑（support）](Support-of-a-measure.md)恰好是 $C$。事实上，$C$ 是全测度闭集。每个第 $n$ 步保留的闭区间的端点函数值相差 $2^{-n}$，所含两端点的测度均为零，故区间测度为 $2^{-n}$。对每个 $x\in C$，它的每个开邻域都包含某个这样的区间，故 $x\in\operatorname{supp}\mu_F$。

## 相关词条

[Cantor 集（Cantor set）](Cantor-set.md) · [Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）](Lebesgue-Stieltjes-measure.md) · [Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 32–33、107 页，Examples 4.11、12.7。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.5，第 38–39 页，Proposition 1.22 后的构造（Cantor function、Cantor–Lebesgue function）。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.2，第 13–14 页，Example 1.2.7、Figure 1.5。

[^4]: Princeton University，*Measure Theory*，[MAT425 Lecture Notes，Example 5.47](https://web.math.princeton.edu/~js129/PDFs/teaching/MAT425_spring_2025/MAT425_Lecture_Notes.pdf#page=73) 及其前的 singular continuous part。
