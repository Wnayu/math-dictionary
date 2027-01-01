---
title: "Lebesgue 点（Lebesgue point）"
aliases:
  - "Lebesgue 点"
  - "Lebesgue point"
  - "Lebesgue 密度定理"
  - "Lebesgue density theorem"
  - "Density point"
  - "Lebesgue 集"
  - "Lebesgue set"
  - "密度点"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



考察局部可积函数时，Lebesgue 点（Lebesgue point）的定义要求 $|f(y)-f(x)|$ 在以 $x$ 为中心的球上的平均值趋于零。由[Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)，几乎每一点都有这个性质。[^1][^2]

## 定义

给定 $f\in L^1_{\mathrm{loc}}(\mathbb R^d)$，从其几乎处处相等的函数所成的等价类中取一个有限值可测代表，仍记为 $f$。这里局部可积（locally integrable）指在每个有界可测集上绝对可积。若 $x$ 满足
$$
\lim_{r\downarrow0}\frac1{m(B(x,r))}
\int_{B(x,r)}|f(y)-f(x)|\,dy=0,
$$
则称 $x$ 为 $f$ 的 Lebesgue 点。这里 $m$ 和 $dy$ 表示 $d$ 维[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$B(x,r)$ 是以 $x$ 为中心、半径为 $r$ 的开球。所有 Lebesgue 点组成 $f$ 的 Lebesgue 集（Lebesgue set），记作 $L_f$。[^1][^2]

每个连续点都是 Lebesgue 点，因为球上的这个平均值不超过 $\sup_{y\in B(x,r)}|f(y)-f(x)|$，而连续性保证此上确界在 $r\downarrow0$ 时趋零。[^1]

## 例：符号函数在原点的平均值

设 $f(x)=\operatorname{sgn}x$，即 $f(x)$ 在 $x>0$ 时为 $1$，在 $x<0$ 时为 $-1$，且 $f(0)=0$。在每个对称区间 $(-r,r)$ 上，$f$ 的平均值为零，等于 $f(0)$。但 $|f(y)-f(0)|$ 的平均值恒为一，故原点不是 Lebesgue 点。

## 密度点与 Lebesgue 密度定理

对 Lebesgue 可测集 $E\subseteq\mathbb R^d$，若极限
$$
D_E(x)=\lim_{r\downarrow0}\frac{m(E\cap B(x,r))}{m(B(x,r))}
$$
存在，称之为 $E$ 在 $x$ 的密度（density）。$D_E(x)=1$ 的点称为密度点（density point）。这里可以对任意 $x$ 考察这个极限。[^1][^3]

令 $f=\mathbf1_E$ 为 $E$ 的[指示函数（indicator function）](Measurable-function.md)。如果 $x\in E$，则 $|f(y)-f(x)|=\mathbf1_{E^c}(y)$，所以 $x\in L_f$ 当且仅当
$$
\lim_{r\downarrow0}\frac{m(E\cap B(x,r))}{m(B(x,r))}=1.
$$
若 $x\notin E$，则 $|f(y)-f(x)|=\mathbf1_E(y)$，此时 $x\in L_f$ 当且仅当 $D_E(x)=0$。由 $\mathbf1_E$ 局部可积，$D_E(x)=\mathbf1_E(x)$ 几乎处处成立。这就是 Lebesgue 密度定理（Lebesgue density theorem）。[^1][^3]

Folland 习题 25 先取 Borel 集。若 $E$ 为一般 Lebesgue 可测集，取与之相差零集的 Borel 集 $E_0$。它们在每个球内的测度都相同，且两个指示函数几乎处处相等，故结论仍成立。

**注**：密度点不一定是[内点（interior point）](Topological-space.md)，甚至不一定属于集合。例如 $E=\mathbb R\setminus\mathbb Q$ 在实轴每一点的密度都是 $1$，但内点集为空。[^3] 再如，枚举 $[0,1]$ 内的有理数为 $q_n$，$n\ge1$，从 $[0,1]$ 去掉所有 $(q_n-2^{-n-2},q_n+2^{-n-2})$。所得闭集没有内点，测度至少为 $1-1/2=1/2$，几乎所有属于它的点仍为密度点。

## 例：指定的密度与不存在的密度

以下给出 Folland 习题 25(b) 的两个解答。[^1]

- 给定 $0<a<1$，取平面上以原点为顶点、圆心角为 $2\pi a$ 的扇形区域。它在 $B(0,r)$ 内的面积为 $a\pi r^2$，故在原点处密度为 $a$。
- 在实轴上取 $r_n=2^{-2^n}$，令 $E=\bigcup_{j\ge1}\{x:r_{2j+1}<|x|<r_{2j}\}$。在半径 $r_{2j}$ 上的比例至少为 $1-r_{2j+1}/r_{2j}$，趋于 $1$。在半径 $r_{2j+1}$ 上的比例至多为 $r_{2j+2}/r_{2j+1}$，趋于 $0$。所以 $D_E(0)$ 不存在。

## 零集上的取值与 Lebesgue 点

在一维取 $f=1_{\{0\}}$。它与零函数几乎处处相等，但 $0$ 不是这个代表的 Lebesgue 点，因为平均 $|f(y)-f(0)|$ 等于 $1$；其余点都是 Lebesgue 点。若换成处处为零的代表，所有点都是 Lebesgue 点。

更一般地，若 $f=g$ 几乎处处，且 $f(x)=g(x)$，则定义中的两个被积函数在每个球内几乎处处相等，从而 $x\in L_f$ 当且仅当 $x\in L_g$。故 $L_f$ 与 $L_g$ 的对称差包含于 $\{f\ne g\}$。

## 相关词条

[Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md) · [几乎处处（Almost everywhere）](Almost-everywhere.md) · [测度微分（Differentiation of measures）](Differentiation-of-measures.md) · [Lebesgue 空间（Lp space）](Lp-space.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.4，第 97–98、100 页，式 (3.19) 后关于 Lebesgue set 的定义、Theorems 3.20–3.21、Exercises 24–25，另见第 70 页 Theorem 2.40。

[^2]: Terence Tao，*An Introduction to Measure Theory*，[§1.6，Theorem 1.6.19](https://terrytao.wordpress.com/wp-content/uploads/2012/12/gsm-126-tao5-measure-book.pdf#page=162) 后的 Lebesgue point 定义、Exercise 1.6.14。

[^3]: Charles C. Pugh，*Real Mathematical Analysis*，第 2 版，Springer，第 6 章第 422 页，density point、Theorem 47（Lebesgue Density Theorem）。书中用立方体定义并说明球也可使用，这里用 Folland 的球平均。
