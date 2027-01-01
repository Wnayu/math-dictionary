---
title: "平稳过程（Stationary process）"
aliases: ["平稳过程", "Stationary process", "严格平稳", "Strict stationarity", "弱平稳", "Weak stationarity", "遍历性", "Ergodicity", "保测变换", "Measure-preserving transformation", "不变σ代数"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



严格平稳性（strict stationarity）要求所有有限维分布在时间平移下保持不变。弱平稳性（weak stationarity）只涉及均值和协方差。Durrett 第 6 章的 stationary sequence 指严格平稳序列，Cryer 与 Chan 在 §2.3 中单用 stationary 时指弱平稳。[^1][^2]

## 严格平稳与弱平稳

实值[随机过程（Stochastic process）](Stochastic-process.md) $(X_t)$ 严格平稳（strictly stationary），指对任意有限时刻 $t_1,\ldots,t_n$ 及允许的平移 $h$，
$$
\mathcal L(X_{t_1+h},\ldots,X_{t_n+h})
=\mathcal L(X_{t_1},\ldots,X_{t_n}).
$$
若对每个 $t$ 有 $\mathbb E|X_t|^2<\infty$，且存在常数 $\mu$ 与函数 $\gamma$ 使 $\mathbb EX_t=\mu$、$\operatorname{Cov}(X_s,X_t)=\gamma(t-s)$，则称弱平稳或二阶平稳（weakly stationary 或 second-order stationary）。[^2] 严格平稳过程有有限二阶矩时必弱平稳。对[高斯过程（Gaussian process）](Gaussian-process.md)，有限维分布由均值向量和协方差矩阵唯一确定，故弱平稳也推出严格平稳。

## 反例：弱平稳而非严格平稳的序列

设各 $X_n$ 相互独立，偶数项服从标准正态分布，奇数项以相同概率取 $-1,1$。则 $\mathbb E X_n=0$ 且 $\operatorname{Cov}(X_i,X_j)=\mathbf1_{\{i=j\}}$，故弱平稳。然而 $P(X_0=1)=0$、$P(X_1=1)=1/2$，故不严格平稳。反过来，独立同分布的标准 Cauchy 序列严格平稳，但二阶矩无穷，不满足弱平稳的矩条件。

## 保测变换、不变事件与遍历性

在配备乘积 $\sigma$-代数 $\mathcal F$ 的单边序列空间上定义移位 $\theta(x_0,x_1,\ldots)=(x_1,x_2,\ldots)$。严格平稳的路径分布 $P$ 满足 $P\circ\theta^{-1}=P$，称 $\theta$ 为保测变换（measure-preserving transformation）。不变 $\sigma$-代数为
$$
\mathcal I=\{A\in\mathcal F:P(A\triangle\theta^{-1}A)=0\},
$$
其中 $A\triangle B=(A\setminus B)\cup(B\setminus A)$。属于 $\mathcal I$ 的事件称为不变事件（invariant event）。若 $\mathcal I$ 中各事件的概率均为 $0$ 或 $1$，称移位是遍历的（ergodic），也称该平稳序列遍历。[^1]

## 例：平稳而不遍历的序列

令 $Z$ 为非退化 Bernoulli 变量，$X_n=Z$ 对所有 $n$。整个序列平移不变，因而严格平稳；但事件 $\{Z=1\}$ 不变且概率严格介于 $0$ 与 $1$，所以不遍历。时间平均恒等于 $Z$，不会趋于常数 $\mathbb EZ$。

独立同分布序列是遍历的。对可积平稳序列，[遍历定理（Ergodic theorem）](Ergodic-theorem.md)给出 $n^{-1}\sum_{j=0}^{n-1}X_j\to\mathbb E[X_0\mid\mathcal I]$ 几乎必然且在 $L^1$ 中成立。若该序列遍历，则右侧等于 $\mathbb E X_0$。[^1]

> [!proof]- 独立同分布情形的遍历性
> 对任意 $A\in\mathcal I$，保测性使每个 $\theta^{-n}A$ 都与 $A$ 只差一个零集。令 $B=\limsup_n\theta^{-n}A$，则 $P(A\triangle B)=0$，而 $B\in\bigcap_{m\ge0}\sigma(X_m,X_{m+1},\ldots)$。对这个尾事件应用 Kolmogorov [零一律（Zero-one laws）](Zero-one-laws.md) 即得 $P(A)=P(B)\in\{0,1\}$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§6.1，第 331–333 页，Examples 6.1.4–6.1.5，以及 §6.2，第 335 页，Theorem 6.2.1。

[^2]: Jonathan D. Cryer、Kung-Sik Chan，*Time Series Analysis: With Applications in R*，第 2 版，Springer Texts in Statistics，Springer，2008，§2.3，第 16–17 页（严格平稳和二阶平稳）。
