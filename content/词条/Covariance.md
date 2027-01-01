---
title: "方差与协方差（Variance and covariance）"
aliases: ["方差", "Variance", "协方差", "Covariance", "协方差矩阵", "Covariance matrix", "相关系数", "Correlation coefficient", "不相关", "Uncorrelated"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



对平方可积的实随机变量，方差（variance）是它与均值之差的平方的期望。协方差（covariance）是两个变量分别减去各自均值后所得乘积的期望。[^1]

## 定义

实随机变量 $X$ 可积时，定义 $\operatorname{Var}(X)=\mathbb E[(X-\mathbb EX)^2]\in[0,\infty]$。若 $X,Y\in L^2(P)$，定义
$$
\operatorname{Cov}(X,Y)=\mathbb E[(X-\mathbb EX)(Y-\mathbb EY)].
$$
此时协方差有限，且 $\operatorname{Cov}(X,Y)=\mathbb E[XY]-\mathbb EX\mathbb EY$，$\operatorname{Var}(X)=\mathbb EX^2-(\mathbb EX)^2$。这些等式由[期望（expectation）](Expectation.md)的线性性得到。乘积可积由 $L^2$ 中的 Cauchy–Schwarz 不等式保证。[^1]

对 $X,Y\in L^2(P;\mathbb C)$，本文约定 $\operatorname{Cov}(X,Y)=\mathbb E[(X-\mathbb EX)\overline{(Y-\mathbb EY)}]$，因此 $\operatorname{Var}(X)=\mathbb E|X-\mathbb EX|^2$；共轭位置与[内积（Inner product）](Inner-product-space.md)第一变量线性约定相容。

## 例：不放回抽样

袋中有两个红球和一个蓝球。依次不放回抽两次，以 $X,Y$ 为抽到红球的指示变量。两次的边缘概率都为 $2/3$，同时抽红的概率为 $(2/3)(1/2)=1/3$。所以 $\operatorname{Cov}(X,Y)=1/3-4/9=-1/9$。

## 协方差矩阵与相关系数

若实随机向量 $X\in\mathbb R^d$ 各分量平方可积，$m=\mathbb EX$，协方差矩阵（covariance matrix）为 $\Sigma=\mathbb E[(X-m)(X-m)^T]$。它对称且半正定，即 $a^T\Sigma a\ge0$ 对所有 $a\in\mathbb R^d$ 成立，因为该量等于 $\operatorname{Var}(a^TX)$。[^2]

当两方差均严格正且有限时，相关系数（correlation coefficient）为
$$
\rho(X,Y)=\frac{\operatorname{Cov}(X,Y)}
{\sqrt{\operatorname{Var}(X)}\sqrt{\operatorname{Var}(Y)}}.
$$
它满足 $|\rho|\le1$。由[Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)知，等号当且仅当两个中心化变量在 $L^2$ 中线性相关。[^2]

## 独立与不相关

对平方可积的实随机变量 $X,Y$，若 $\operatorname{Cov}(X,Y)=0$，则称二者不相关（uncorrelated）。独立蕴含不相关。[^1]

反例　设 $X$ 在 $[-1,1]$ 上均匀分布，$Y=X^2$。由 $\mathbb EX=\mathbb EX^3=0$ 得 $\operatorname{Cov}(X,Y)=0$。然而 $\{Y\le1/4\}=\{|X|\le1/2\}$ 的概率为 $1/2$，它与自身不独立，故 $X,Y$ 不独立。

若 $(X,Y)$ 是联合高斯向量，则不相关与独立等价。更一般的情形见[高斯过程（Gaussian process）](Gaussian-process.md)。[^3]

## 条件方差与全方差公式

对 $X\in L^2(P)$ 和子 $\sigma$-代数 $\mathcal G$，定义条件方差（conditional variance）为 $\operatorname{Var}(X\mid\mathcal G)=\mathbb E[(X-\mathbb E[X\mid\mathcal G])^2\mid\mathcal G]$。全方差公式为[^1]
$$
\operatorname{Var}(X)=\mathbb E\operatorname{Var}(X\mid\mathcal G)+\operatorname{Var}(\mathbb E[X\mid\mathcal G]).
$$

> [!proof]- 证明
> 令 $Y=\mathbb E[X\mid\mathcal G]$。分解 $X-\mathbb EX=(X-Y)+(Y-\mathbb EX)$。交叉项为零，因为 $\mathbb E[(X-Y)(Y-\mathbb EX)]=0$，这是[条件期望的正交投影性质（Orthogonal projection property of conditional expectation）](Conditional-expectation.md)。展开平方并取期望即得结论。

对实随机变量 $X_1,\ldots,X_n\in L^2(P)$，展开平方可得
$$
\operatorname{Var}\Bigl(\sum_{j=1}^nX_j\Bigr)
=\sum_{j=1}^n\operatorname{Var}(X_j)+2\sum_{i<j}\operatorname{Cov}(X_i,X_j).
$$
方差可加当且仅当协方差之和为零。两两不相关是充分条件。若 $X_1=X_2=Z$、$X_3=-Z/2$ 且 $\operatorname{Var}(Z)=1$，三个协方差分别为 $1,-1/2,-1/2$，其和为零，三个协方差却都不为零。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.1.2，Example 2.1.14；§2.2，第 56 页，Theorem 2.2.1；Exercise 4.1.7，第 216 页，条件方差分解。

[^2]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），第 28–29 页，covariance matrix 与 correlation coefficient。

[^3]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§1.2 Gaussian Vectors，Proposition 1.2，第 4 页。
