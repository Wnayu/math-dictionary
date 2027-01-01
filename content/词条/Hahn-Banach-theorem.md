---
title: "Hahn–Banach 定理（Hahn–Banach theorem）"
aliases:
  - "Hahn–Banach 定理"
  - "Hahn–Banach theorem"
  - "次线性泛函"
  - "Sublinear functional"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设一个线性泛函只在某个子空间上给定。Hahn–Banach 定理说明，在保持范数的条件下，可以把它延拓到整个赋范空间。[^1]

## 保范延拓

设 $X$ 是实或复[赋范空间（Normed space）](Normed-space.md)，$Y\subseteq X$ 是线性子空间，$\lambda\in Y^*$。则存在 $\widetilde\lambda\in X^*$ 满足
$$
\widetilde\lambda|_Y=\lambda,\qquad
\|\widetilde\lambda\|_{X^*}=\|\lambda\|_{Y^*}.
$$
这里 $X^*$ 表示[对偶空间（Dual space）](Dual-space.md)，$Y$ 无须为闭子空间。

## 次线性泛函的支配

在实向量空间 $X$ 上，若 $\rho:X\to\mathbb R$ 满足 $\rho(tx)=t\rho(x)$（$t\ge0$）以及 $\rho(x+y)\le\rho(x)+\rho(y)$，就称它为次线性泛函（sublinear functional）。若实线性泛函 $\lambda$ 在 $Y$ 上满足 $\lambda\le\rho$，则可延拓为 $X$ 上仍由 $\rho$ 支配的线性泛函。取 $\rho(x)=\|\lambda\|\|x\|$，并分别对 $x,-x$ 用支配条件，得到实空间的保范延拓。

> [!proof]- 实数情形的证明思路
> 固定 $v\notin Y$。在 $Y+\mathbb Rv$ 上写 $\widetilde\lambda(y+tv)=\lambda(y)+ta$。取 $t=1$ 与 $t=-1$，再用正齐次性，可知所需条件正是
> $$
> \sup_{y\in Y}\{\lambda(y)-\rho(y-v)\}
> \le a\le
> \inf_{z\in Y}\{\rho(z+v)-\lambda(z)\}.
> $$
> 由 $\lambda(y+z)\le\rho(y+z)\le\rho(y-v)+\rho(z+v)$ 知区间非空。把所有支配延拓按延拓关系排序，链上的泛函在交叠处相同，故取并得到上界。用[Zorn 引理（Zorn’s lemma）](Zorn-lemma.md)得到极大延拓。若其定义域还小于 $X$，上面的一维延拓便产生矛盾。

## 延拓可以不唯一

在 $\mathbb R^2$ 上取 $\|(x,y)\|=|x|+|y|$。定义在第一坐标轴上的 $\lambda(x,0)=x$ 范数为 $1$。当 $|t|\le1$ 时，$\lambda_t(x,y)=x+ty$ 都是范数为 $1$ 的延拓。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 67–70、73 页，Theorem 1.5.6 和 Exercise 1.5.18。支配形式采用实向量空间。下文补充延拓不唯一的例子。
