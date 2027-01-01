---
title: "概率论（Probability theory）"
aliases: ["概率论", "Probability", "Probability theory"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



概率论以概率空间为基本对象。给定一个事件，概率给出它发生的可能性。给定一个随机变量，可以进一步研究它的分布、期望及其与其他随机变量的关系。[^1]

## 概率空间与随机变量

[概率空间（probability space）](Probability-measure.md) $(\Omega,\mathcal F,P)$ 由样本空间、事件构成的 $\sigma$-代数和概率测度组成。实值[随机变量（Random variable）](Random-variable.md) $X$ 是从 $(\Omega,\mathcal F)$ 到 $(\mathbb R,\mathcal B(\mathbb R))$ 的可测映射。其[分布（distribution）](Law-of-a-random-variable.md)给出 $P(X\in B)$，其中 $B$ 为 Borel 集。对 $X$ 的可测函数积分可得到[期望与矩（Expectation and moments）](Expectation.md)。[^1]

## 例：伯努利试验

设 $X_1,X_2,\ldots$ 为相互[独立（independent）](Independence.md)的随机变量，且 $P(X_k=1)=P(X_k=0)=1/2$。它们可以表示独立重复抛掷公平硬币时正面出现的指示函数。令 $S_n=\sum_{k=1}^n X_k$。由四个等可能的结果得
$$
P(S_2=0)=P(S_2=2)=\tfrac14,\qquad P(S_2=1)=\tfrac12.
$$
由独立性，$\operatorname{Var}(S_n/n)=1/(4n)$。由[弱大数定律（Weak law of large numbers）](Weak-law-of-large-numbers.md)和[中心极限定理（Central limit theorem）](Central-limit-theorem.md)分别得到[^1]
$$
\frac{S_n}{n}\xrightarrow{P}\frac12,\qquad
\frac{S_n-n/2}{\sqrt n/2}\xrightarrow{d}N(0,1).
$$
第一式说，对任意 $\varepsilon>0$，$P(|S_n/n-1/2|>\varepsilon)\to0$。第二式给出标准化后的极限分布。

## 随机变量的收敛

常用的[随机变量的收敛（Convergence of random variables）](Convergence-of-random-variables.md)有几乎必然收敛、依概率收敛、$L^p$ 收敛和依分布收敛。例如上例还可由[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)得到 $S_n/n\to1/2$ 几乎必然成立。依分布收敛可以用[特征函数（Characteristic function）](Characteristic-function.md)研究。[紧性（Tightness）](Tightness.md)给出抽取弱收敛子列的条件，[一致可积（Uniform integrability）](Uniform-integrability.md)则可用于从依概率收敛推出 $L^1$ 收敛。[^1]

## 随机过程

随机过程是以时间等参数为指标的一族随机变量。[滤过（Filtration）](Filtration.md)是随时间递增的一族 $\sigma$-代数 $(\mathcal F_t)$。适应于该滤过的可积过程 $M$ 是[鞅（Martingale）](Martingale.md)，如果对每个 $s\le t$，$\mathbb E[M_t\mid\mathcal F_s]=M_s$ 几乎必然成立。对[Markov 过程（Markov process）](Markov-process.md)，给定过去时未来状态的条件分布只依赖于当前状态和有关时刻。[Brownian 运动（Brownian motion）](Brownian-motion.md)是具有连续轨道的[Lévy 过程（Lévy process）](Levy-process.md)的例子。[^1][^3]

## 随机积分与随机微分方程

若 $X$ 是连续半鞅，$f\in C^2(\mathbb R)$，则[Itô 公式（Itô formula）](Ito-formula.md)给出[^2]
$$
f(X_t)-f(X_0)
=\int_0^t f'(X_s)\,dX_s+\frac12\int_0^t f''(X_s)\,d[X]_s.
$$
其中第一项是[随机积分（Stochastic integral）](Stochastic-integral.md)，$[X]$ 是 $X$ 的[二次变差（Quadratic variation）](Quadratic-variation.md)。过程有跳时见[带跳 Itô 公式（Itô formula with jumps）](Jump-Ito-formula.md)。[随机微分方程（Stochastic differential equation）](Stochastic-differential-equation.md)可用积分等式定义，含跳的例子见[Lévy 噪声驱动的随机微分方程（Lévy-driven stochastic differential equation）](Levy-driven-SDE.md)。[^3]

## 相关词条

多个随机变量的联合分布见[随机向量（Random vector）](Random-vector.md)。已知一个正概率事件时，见[条件概率与 Bayes 公式（Conditional probability and Bayes formula）](Conditional-probability.md)。给定子 $\sigma$-代数时，见[条件期望（Conditional expectation）](Conditional-expectation.md)及[正则条件分布（Regular conditional distribution）](Regular-conditional-distribution.md)。

[分析学](../测度论导航.md) · [概率论范围与来源](../概率论范围与来源.md)

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§§1.1–1.3（probability spaces, distributions, random variables），§1.6，第 57 页 Theorem 2.2.3、第 144 页 Theorem 3.4.1 及第 4–5 章。伯努利试验中的计算是这两条定理的特例。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 101 页 Theorem 5.4 及第 113 页 Theorem 5.10。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.3 第 43 页（Lévy processes）。§6.2 第 364 页式 (6.12)、(6.14)，第 367 页 Theorem 6.2.3 及第 374 页 Theorem 6.2.9。
