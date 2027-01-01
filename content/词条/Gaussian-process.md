---
title: "高斯过程（Gaussian process）"
aliases: ["高斯过程", "Gaussian process", "高斯向量", "Gaussian vector", "中心高斯空间", "Gaussian space", "高斯白噪声", "Gaussian white noise"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



高斯过程（Gaussian process）的每个有限维分布都是多元正态分布，允许退化。均值函数和协方差函数共同决定这些分布。[^3][^1][^2]

## 高斯向量与高斯过程

实向量 $X=(X_1,\ldots,X_d)$ 为高斯向量（Gaussian vector），指每个实线性组合 $\sum_{j=1}^d a_jX_j$ 都服从一维正态分布，允许方差为零的退化情形。它的[特征函数（Characteristic function）](Characteristic-function.md)为
$$
\mathbb E e^{i\langle u,X\rangle}
=\exp\left(i\langle u,m\rangle-\tfrac12u^T\Sigma u\right),
$$
其中 $u\in\mathbb R^d$，$m=\mathbb EX$，$\Sigma_{jk}=\operatorname{Cov}(X_j,X_k)$。协方差与正态分布参数见[协方差（Covariance）](Covariance.md)和[常见概率分布（Common probability distributions）](Common-probability-distributions.md)。$\Sigma$ 只要求半正定，不必可逆；奇异时不能使用非退化多元正态密度。

实值[随机过程（Stochastic process）](Stochastic-process.md) $X=(X_t)_{t\in T}$ 为高斯过程，如果每个有限向量 $(X_{t_1},\ldots,X_{t_n})$ 都高斯。[^1] 记 $m(t)=\mathbb EX_t$、$K(s,t)=\operatorname{Cov}(X_s,X_t)$；$K$ 对称且正半定，即对任意有限组 $t_1,\ldots,t_n$ 与实数 $a_1,\ldots,a_n$，$\sum_{j,k}a_ja_kK(t_j,t_k)\ge0$。反之，任意这样的 $m,K$ 决定一个高斯过程的有限维分布，并可由[Kolmogorov 扩张定理（Kolmogorov extension theorem）](Kolmogorov-extension-theorem.md)实现。

## 反例：边缘正态而非联合正态

取标准正态 $Z$ 与独立于它且各以概率 $1/2$ 取值 $\pm1$ 的 $\varepsilon$，令 $X_0=Z$、$X_1=\varepsilon Z$。两个边缘都是标准正态。线性组合 $X_0+X_1$ 却以概率 $1/2$ 为零且不恒为零，故不是高斯变量。这个两时刻过程不满足高斯过程的定义。

## 联合高斯向量的独立性

若 $(X,Y)$ 是联合高斯向量，则 $X$ 与 $Y$ 独立当且仅当对每对坐标 $i,j$ 都有 $\operatorname{Cov}(X_i,Y_j)=0$。[^1]

> [!proof]- 证明
> 独立推出协方差为零。反过来，交叉协方差为零使协方差矩阵分块对角，因此联合特征函数分解为两个分块特征函数的乘积。由特征函数唯一性，联合分布等于乘积分布，即独立。

上例有 $\mathbb E[X_0 X_1]=\mathbb E\varepsilon\,\mathbb E Z^2=0$，但 $|X_0|=|X_1|$。取 $A=\{|Z|\le1\}$，则 $0<P(A)<1$ 且 $P(|X_0|\le1,|X_1|\le1)=P(A)\ne P(A)^2$。可见边缘正态及零协方差不足以推出独立。

## 中心高斯空间与高斯白噪声

中心高斯空间（centered Gaussian space）是 $L^2(P)$ 的闭线性子空间，其中每个元素都是均值零的高斯变量。本文依 Le Gall 的 Definition 1.12，给定[σ-有限（σ-finite）](Sigma-finite-measure.md)测度空间 $(E,\mathcal E,\mu)$，强度为 $\mu$ 的高斯白噪声（Gaussian white noise）是从实 $L^2(\mu)$ 到某中心高斯空间的线性等距映射 $W$。[^1][^2] 因而
$$
\mathbb E[W(f)W(g)]=\int_Efg\,d\mu.
$$
当 $\mu(A)<\infty$ 时记 $W(A)=W(\mathbf1_A)$。对有限测度集 $A,B$，$\operatorname{Cov}(W(A),W(B))=\mu(A\cap B)$，故有限族两两不交的有限测度集对应相互独立的高斯变量。若 $A_j$ 两两不交，$A=\bigcup_{j\ge1}A_j$ 且 $\mu(A)<\infty$，则
$$
\mathbb E\left|W(A)-\sum_{j=1}^nW(A_j)\right|^2
=\mu\left(A\setminus\bigcup_{j=1}^n A_j\right)\to0.
$$
这个 $L^2$ 等式并不保证在同一个满测集上，$A\mapsto W(A)$ 对所有可测集都给出符号测度。

例如 $E=[0,\infty)$、$\mu$ 为 Lebesgue 测度时，$B_t=W(1_{[0,t]})$ 的协方差为 $\min(s,t)$，连续修改就是[Brownian 运动（Brownian motion）](Brownian-motion.md)。若白噪声在 $[0,1]$ 上逐路径给出有限符号测度，则累积函数在该区间上有界变差。它在所有有理时刻与连续修改几乎必然同时一致，这同 Brownian 路径的总变差几乎必然无穷矛盾。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 4–5、7–8、11–12 页，式 (1.1)、Proposition 1.2、Definitions 1.4、1.6、1.12、Theorems 1.9、1.11。另见第 32 页 Corollary 2.17。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 2–5 页，式 (1.1)、Proposition 1.2、Definitions 1.4、1.6、1.12。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§7.1，第 355 页，用 Gaussian process 的有限维分布定义刻画 Brownian 运动。
