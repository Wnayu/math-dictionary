---
title: "条件独立（Conditional independence）"
aliases: ["条件独立", "Conditional independence"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 2
verified: false
---



两个事件在给定一个 $\sigma$-代数后是否独立，可以用它们的[条件概率（conditional probabilities）](Conditional-probability.md)来表述。[^2]

## 定义

设 $\mathcal A,\mathcal B,\mathcal G$ 为[概率空间（probability space）](Probability-measure.md) $(\Omega,\mathcal F,P)$ 上的子 $\sigma$-代数。称 $\mathcal A$ 与 $\mathcal B$ 在给定 $\mathcal G$ 下条件独立（conditionally independent given $\mathcal G$），若对任意 $A\in\mathcal A$ 和 $B\in\mathcal B$ 都有
$$
P(A\cap B\mid\mathcal G)=P(A\mid\mathcal G)\,P(B\mid\mathcal G)
\quad\text{a.s.}
$$
这里 $P(A\mid\mathcal G)=\mathbb E[\mathbf1_A\mid\mathcal G]$，$\mathbf1_A$ 是 $A$ 的指示函数，$\text{a.s.}$ 表示几乎必然。每对固定的 $A,B$ 分别满足等式即可。随机变量 $X,Y$ 在给定 $\mathcal G$ 下条件独立，指 $\sigma(X),\sigma(Y)$ 满足上式。给定随机变量 $Z$ 时，取 $\mathcal G=\sigma(Z)$。[^2]

## 条件期望

由定义可以推出下列等价表述。对所有有界的 $\mathcal A$-可测实随机变量 $U$ 和有界的 $\mathcal B$-可测实随机变量 $V$，其[条件期望（conditional expectations）](Conditional-expectation.md)满足
$$
\mathbb E[UV\mid\mathcal G]=
\mathbb E[U\mid\mathcal G]\,\mathbb E[V\mid\mathcal G]\quad\text{a.s.}
$$

> [!proof]- 证明
> 取 $U=\mathbf1_A,V=\mathbf1_B$ 即得到定义中的等式。反过来，若定义中的等式成立，先固定 $U=\mathbf1_A$。由线性性，等式对所有 $\mathcal B$-可测[简单函数（simple functions）](Simple-function.md) $V$ 成立。以一致有界的简单函数序列 $V_m$ 逐点逼近有界 $\mathcal B$-可测函数 $V$。令 $D_m=\sup_{k\ge m}|V_k-V|$。由于 $D_m\downarrow0$ 且 $D_1$ 有界，由 Durrett 的 Theorem 4.1.9 及其后的注，$\mathbb E[D_m\mid\mathcal G]\downarrow0$ 几乎必然成立。对 $V_m-V$ 和 $\mathbf1_A(V_m-V)$，其条件期望的绝对值均不超过 $\mathbb E[D_m\mid\mathcal G]$，因而两边可同时取极限。固定所得的 $V$，再对 $U$ 作同样的逼近，此时乘积误差多一个上界因子 $\sup_{\omega\in\Omega}|V(\omega)|$。[^1]

## 例

1. 设 $\Theta$ 等概率取 $1/4$ 和 $3/4$。给定 $\Theta=\theta$，令 $X,Y$ 独立且均服从参数为 $\theta$ 的 [Bernoulli 分布（Bernoulli distribution）](Common-probability-distributions.md)。于是 $P(X=Y=1)=\mathbb E[\Theta^2]=5/16$，而 $P(X=1)P(Y=1)=1/4$。给定 $\Theta$ 的条件独立性不蕴含[独立性（independence）](Independence.md)。
2. 设 $X,Y$ 独立，各以概率 $1/2$ 取 $0,1$，令 $Z=(X+Y)\bmod2$。当 $Z=0$ 时，$(X,Y)$ 等概率取 $(0,0)$ 和 $(1,1)$。因此 $P(X=0,Y=0\mid Z=0)=1/2$，而两个相应条件概率之积为 $1/4$。独立性也不蕴含给定任意 $Z$ 后的条件独立性。
3. 令 $X=Y=Z$，其中 $P(Z=1)=p$，$P(Z=0)=1-p$，$0<p<1$。给定 $\sigma(Z)$，定义中三个条件概率分别等于 $\mathbf1_{A\cap B}$、$\mathbf1_A$、$\mathbf1_B$，故 $X,Y$ 条件独立。另一方面 $P(X=Y=1)=p\ne p^2$。[^2]

## Markov 性

设 $(X_n)_{n\ge0}$ 为具有初始分布 $\mu$ 的 [Markov 链（Markov chain）](Markov-chain.md)，$P_\mu$ 为相应的概率测度。由 [Markov 性（Markov property）](Markov-process.md)，若 $A\in\sigma(X_0,\ldots,X_n)$ 且 $B\in\sigma(X_n,X_{n+1},\ldots)$，则
$$
P_\mu(A\cap B\mid X_n)=P_\mu(A\mid X_n)P_\mu(B\mid X_n)\quad\text{a.s.}
$$
这正是给定现在时过去与未来条件独立的含义。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日。第 210–212 页，Theorem 4.1.9 及其后的注、Theorems 4.1.13–4.1.14。第 279 页，Exercise 5.2.1。
[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 86–87 页，“conditional independence” 的定义与 Proposition 5.6。
