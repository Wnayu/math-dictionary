---
title: "测度的弱收敛（Weak convergence of measures）"
aliases: ["weak convergence of measures", "依分布收敛", "弱收敛"]
tags: [measure-theory, probability]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



概率测度的弱收敛（weak convergence）是指对每个有界连续实函数，其关于这些测度的积分收敛到关于极限测度的积分。弱收敛与随机变量依分布收敛的定义相对应。[^1][^3]

## 定义

对 $\mathbb R^d$ 上的 Borel 概率测度，记 $\mu_n\Rightarrow\mu$，若
$$
\int f\,d\mu_n\longrightarrow\int f\,d\mu\qquad(f\in C_b(\mathbb R^d)).
$$
这里 $C_b(\mathbb R^d)$ 表示有界连续函数空间，见[可测函数（Measurable function）](Measurable-function.md)中的函数空间记号。随机变量 $X_n$ 依分布收敛于 $X$，指 $P_{X_n}\Rightarrow P_X$，其中 $P_X$ 是 $X$ 的[分布（Law of a random variable）](Law-of-a-random-variable.md)，$P_X(B)=P(X\in B)$；这些随机变量不必定义在同一个概率空间。对有限正 Borel 测度也可采用同一定义，此时测试 $f=1$ 可知总质量收敛。

## 例：有限均匀分布的弱极限

让 $\mu_n$ 在 $1/n,2/n,\ldots,1$ 这 $n$ 个点上各放质量 $1/n$。对任一连续函数 $f:[0,1]\to\mathbb R$，$\int f\,d\mu_n=n^{-1}\sum_{k=1}^n f(k/n)$ 是 Riemann 和，极限为 $\int_0^1 f(x)\,dx$。而每个 $\mu_n$ 都给有理点集质量一，极限测度却给它质量零。

## 与逐集收敛的关系

对 [Dirac 测度（Dirac measure）](Dirac-measure.md)，$\delta_{1/n}\Rightarrow\delta_0$，因为 $f(1/n)\to f(0)$。但 $\delta_{1/n}(\{0\})=0$，而 $\delta_0(\{0\})=1$，所以弱收敛不推出对每个 Borel 集 $A$ 都有 $\mu_n(A)\to\mu(A)$ 的[逐集收敛（Setwise convergence）](Setwise-convergence.md)。

## 与依概率收敛的关系

若同一概率空间上 $X_n\to X$ [依概率（in probability）](Convergence-in-measure.md)，则依分布收敛。可用子列原则：任取子列，再抽出几乎必然收敛子列；对每个有界连续 $f$ 应用控制收敛，迫使全列的期望收敛。反向不成立：一个[关于零对称且非退化的随机变量（symmetric and nondegenerate random variable）](Random-variable.md) $X$ 与 $-X$ 同分布，但常值序列 $X_n=-X$ 不依概率收敛到 $X$。

## 分布函数在连续点处的收敛

令 $F_n(x)=\mu_n((-\infty,x])$，$F(x)=\mu((-\infty,x])$。在实直线上，$\mu_n\Rightarrow\mu$ 等价于在 $F$ 的每个连续点 $x$ 都有 $F_n(x)\to F(x)$。[^3] 关于开集、闭集和满足 $\mu(\partial A)=0$ 的 Borel 集 $A$ 的等价叙述，见 [Portmanteau 定理（Portmanteau theorem）](Portmanteau-theorem.md)。紧区间上有限测度的相应结论见 Bass 的 Exercise 7.29。[^2]

**注**：[赋范空间中的弱收敛（weak convergence in a normed space）](Normed-space.md)是指对每个连续线性泛函 $\ell$ 都有 $\ell(x_n)\to\ell(x)$。这是讨论 [Lebesgue 空间（Lp space）](Lp-space.md) 中向量的弱收敛时使用的定义。

## 度量空间上的概率分布

在度量空间 $S$ 上，用所有有界连续实函数 $f:S\to\mathbb R$ 的集合 $C_b(S)$ 定义 Borel 概率测度的弱收敛。[^3] 例如，在取一致距离的 $C([0,1])$ 上，所有有限维分布都收敛还不足以推出弱收敛。[^4]

取确定性连续函数 $x_n(t)=(1-n|t-1/n|)_+$，其中 $u_+=\max(u,0)$。对每个固定 $t$ 都有 $x_n(t)\to0$，但 $\|x_n\|_\infty=1$。有界连续泛函 $H(x)=\min(1,\|x\|_\infty)$ 满足 $H(x_n)=1$，$H(0)=0$，所以 $\delta_{x_n}$ 不弱收敛到零函数处的点质量。

实值随机变量的其他收敛方式见[随机变量的收敛（Convergence of random variables）](Convergence-of-random-variables.md)。由 [Prohorov 定理（Prohorov theorem）](Prohorov-theorem.md)，实直线上具有[紧性（Tightness）](Tightness.md)的概率测度列有弱收敛子列。[Lévy 连续性定理（Lévy continuity theorem）](Levy-continuity-theorem.md) 则给出弱收敛与特征函数逐点收敛的关系。

若 $S$ 为 [Polish 空间（Polish space）](Polish-space.md)，弱收敛与紧性的关系见 Kallenberg 的 Theorem 14.3。[^4]

[概率论](../概率论导航.md) · [分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，§A.2.7，第 193 页，§A.3.4，第 207 页（Weak convergence of probability measures）。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 68 页，Exercise 7.29，假设有限测度的总质量收敛。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.2，第 116、119–120 页，Theorems 3.2.9–3.2.11，Theorems 3.10.1–3.10.2，第 196–198 页。

[^4]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 39 页（weak convergence），Theorems 14.3、14.5，第 257、259 页。连续函数序列是对有限维分布不足这一点的直接反例。
