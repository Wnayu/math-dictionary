---
title: "随机向量（Random vector）"
aliases: ["随机向量", "Random vector", "联合分布", "Joint distribution", "边缘分布", "Marginal distribution"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



随机向量（random vector）的联合分布给出各坐标同时落在指定集合中的概率。单独知道每个坐标的分布，一般不能确定联合分布。

## 定义

设 $(\Omega,\mathcal F,P)$ 为[概率空间（probability space）](Probability-measure.md)，$d\ge1$。若映射 $X=(X_1,\ldots,X_d):\Omega\to\mathbb R^d$ 关于 $\mathcal F$ 与 $\mathcal B(\mathbb R^d)$ 可测，则称 $X$ 为随机向量。等价地，各 $X_j$ 都是实值[随机变量（Random variable）](Random-variable.md)。联合分布（joint distribution）为 $P_X(B)=P(X\in B)$，$B\in\mathcal B(\mathbb R^d)$，联合分布函数（joint distribution function）为[^1]
$$
F_X(x_1,\ldots,x_d)=P(X_1\le x_1,\ldots,X_d\le x_d).
$$
第 $j$ 个边缘分布（marginal distribution）是 $P_{X_j}$，即把 $P_X$ 沿坐标投影推前所得的测度。[^1]

> [!proof]- 证明：随机向量的可测性与各坐标的可测性等价
> 若 $X$ 可测，则坐标投影 $\pi_j$ 连续，故 $X_j=\pi_j\circ X$ 可测。反之，若各坐标可测，任意 Borel 矩形 $\prod_{j=1}^d B_j$ 的逆像 $\bigcap_{j=1}^d\{X_j\in B_j\}$ 都属于 $\mathcal F$。这些矩形生成 $\mathcal B(\mathbb R^d)$，由[可测函数（Measurable function）](Measurable-function.md)关于生成族的结论即得 $X$ 可测。

设随机向量 $X,Y$ 分别取值于 $\mathbb R^d,\mathbb R^k$，则对 Borel 集 $A\subseteq\mathbb R^d$、$B\subseteq\mathbb R^k$，$P_{(X,Y)}(A\times B)=P(X\in A,Y\in B)$，边缘满足 $P_X(A)=P_{(X,Y)}(A\times\mathbb R^k)$、$P_Y(B)=P_{(X,Y)}(\mathbb R^d\times B)$。这是从联合分布沿坐标投影得到推前测度的具体公式。

## 线性组合的方差

若 $X,Y$ 是平方可积的实随机变量，展开 $\mathbb E[(X-\mathbb EX+Y-\mathbb EY)^2]$ 得
$$
2\operatorname{Cov}(X,Y)=\operatorname{Var}(X+Y)-\operatorname{Var}(X)-\operatorname{Var}(Y)
$$
因此，$X$、$Y$ 与 $X+Y$ 的分布就足以确定[协方差（covariance）](Covariance.md)。

## 联合密度与边缘密度

设 $d\ge2$。若联合分布有 Lebesgue 密度 $f\ge0$，且 $\int f=1$，则第一个边缘密度为
$$
f_1(x_1)=\int_{\mathbb R^{d-1}}f(x_1,x_2,\ldots,x_d)\,dx_2\cdots dx_d
$$
（可在 Lebesgue 零测集上重新定义）。这是[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)的直接应用。联合分布有密度能推出边缘分布有密度，逆向不成立。

## 例：边缘分布相同的两个随机向量

设 $U$ 在 $[0,1]$ 均匀分布。向量 $(U,U)$ 的两个边缘都均匀，但联合分布集中在对角线 $\{(u,u):0\le u\le1\}$；这条线二维 Lebesgue 测度为零，故联合分布没有二维密度。若 $V$ 也在 $[0,1]$ 上均匀分布且与 $U$ 独立，则 $(U,V)$在单位正方形上有密度 $1$。同样的边缘可对应不同的联合分布。

各坐标[相互独立（Mutual independence）](Independence.md)当且仅当联合分布是边缘分布的乘积；有密度时等价于 $f(x)=\prod_j f_j(x_j)$ 几乎处处。[^1] 对联合高斯向量，[协方差矩阵（covariance matrix）](Covariance.md)为对角矩阵当且仅当各分量相互独立。[^2]

## 一维投影与联合分布

两个 $\mathbb R^d$ 值随机向量 $X,Y$ 同分布，当且仅当对每个 $u\in\mathbb R^d$，$u^\top X$ 与 $u^\top Y$ 同分布，其中 $u^\top x=\sum_{j=1}^d u_j x_j$。必要性由可测映射的复合得到。反之，取每个投影的[特征函数（Characteristic function）](Characteristic-function.md)在 $1$ 处的值，即得 $\mathbb E e^{iu^\top X}=\mathbb E e^{iu^\top Y}$。多维特征函数的唯一性给出 $P_X=P_Y$。[^1]

若讨论依分布收敛，相应结论称为 Cramér–Wold 定理（Cramér–Wold device），见[中心极限定理（Central limit theorem）](Central-limit-theorem.md)。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.3 第 15–16 页（random vector），Theorems 1.3.1、1.3.5。§2.1.2 第 48 页，Theorems 2.1.11–2.1.12。§3.10 第 199–202 页（marginal distributions），Theorems 3.10.4、3.10.6 及 Exercise 3.10.1。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§1.2 Gaussian Vectors，Proposition 1.2，第 4 页。
