---
title: "随机变量的收敛（Convergence of random variables）"
aliases: ["随机变量的收敛", "Convergence of random variables"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



几乎必然收敛、依概率收敛和 $L^p$ 收敛都涉及 $X_n$ 与 $X$ 在同一概率空间上的取值。依分布收敛只涉及各自的分布。[^1][^2]

## 定义

设 $X_n,X$ 为同一概率空间上的实值随机变量。

| 收敛方式 | 判定条件 |
|---|---|
| 几乎必然收敛（almost sure convergence），$X_n\to X$ a.s. | $P(\lim_nX_n=X)=1$ |
| 依概率收敛（convergence in probability），$X_n\xrightarrow{P}X$ | 对每个 $\varepsilon>0$，$P(\lvert X_n-X\rvert>\varepsilon)\to0$ |
| $L^p$ 收敛（convergence in $L^p$），$0<p<\infty$ | $X_n,X\in L^p$，且 $\mathbb E\lvert X_n-X\rvert^p\to0$ |
| 依分布收敛（convergence in distribution），$X_n\Rightarrow X$ | $P_{X_n}\Rightarrow P_X$，即[概率测度弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md) |

更一般地，只要 $\mathbb E|X_n-X|^p\to0$ 就能推出依概率收敛，无须另设 $X_n,X\in L^p$。对实值随机变量，依分布收敛等价于在 $F_X$ 的每个连续点 $x$ 有 $F_{X_n}(x)\to F_X(x)$。[^1][^2]

## 例：依概率收敛而不几乎必然收敛

设事件 $A_n$ 相互独立且 $P(A_n)=1/n$。令 $X_n=\mathbf1_{A_n}$。对任意 $0<\varepsilon<1$，$P(|X_n|>\varepsilon)=1/n\to0$，故 $X_n$ 依概率趋于零。另一方面，$\sum_nP(A_n)=\infty$，由[Borel–Cantelli 引理（Borel–Cantelli lemma）](Borel-Cantelli-lemma.md)知几乎每条路径都会无穷多次取到 $1$。 这个例子还满足 $\mathbb E|X_n|^p=1/n$（任意 $p>0$），因此即使在每个有限阶的 $L^p$ 中收敛，也不一定几乎必然收敛。

## 蕴含关系

几乎必然收敛推出依概率收敛；$L^p$ 收敛由 Markov 不等式推出依概率收敛；依概率收敛推出依分布收敛。几乎必然收敛与 $L^p$ 收敛一般互不推出。相关积分收敛的条件见[一致可积性（Uniform integrability）](Uniform-integrability.md)与[Vitali 收敛定理（Vitali convergence theorem）](Vitali-convergence-theorem.md)。

> [!proof]- 证明
> 几乎必然收敛时，对固定 $\varepsilon>0$，$1_{\{|X_n-X|>\varepsilon\}}\to0$ 几乎必然，由控制收敛得其期望趋零。$L^p$ 收敛时，$P(|X_n-X|>\varepsilon)\le\varepsilon^{-p}\mathbb E|X_n-X|^p$。依概率到依分布的证明是：任意子列可再取几乎必然收敛子列，对每个有界连续 $f$ 应用控制收敛；子列原则迫使全列 $\mathbb Ef(X_n)\to\mathbb Ef(X)$。

## 逆命题与常数极限

反过来，给 $(0,1)$ 配备均匀概率测度，令 $X_n=n^{1/p}1_{(0,1/n)}$（$p>0$ 固定）。则 $X_n\to0$ 几乎必然成立，但 $\mathbb E|X_n|^p=1$。特别地，当 $p=1$ 时，$X_n=n1_{(0,1/n)}$ 的期望恒为 $1$。

若 $X$ 为关于零对称的非退化随机变量，$X_n=-X$ 与 $X$ 同分布，但存在 $\varepsilon>0$ 使 $P(|X_n-X|>\varepsilon)=P(2|X|>\varepsilon)>0$，所以不依概率趋于 $X$。然而，当依分布极限是常数 $c$ 时，$X_n\Rightarrow c$ 等价于 $X_n\xrightarrow Pc$：用 [Portmanteau 定理（Portmanteau theorem）](Portmanteau-theorem.md)控制闭集 $\{|x-c|\ge\varepsilon\}$ 即得。

依概率收敛与几乎必然收敛子列的等价叙述见[子列判据（subsequence criterion）](Subsequence-principle.md)。

把随机变量送入函数后是否保留收敛，见[连续映射定理（Continuous mapping theorem）](Continuous-mapping-theorem.md)；连续性须针对极限分布说明。度量化这些收敛方式的具体定义见[概率度量（Probability metrics）](Probability-metrics.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，Lemma 2.2.2，第 57 页，§2.3，第 67–68 页，Theorem 2.3.2，§3.2 Weak Convergence，第 116 页。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§6.1 Modes of convergence，第 111 页，Theorems 6.3.1、6.4.1，第 114–115 页。这里区分 $L^p$ 空间中的收敛与仅对差要求的矩条件。
