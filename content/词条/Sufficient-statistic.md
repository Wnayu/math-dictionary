---
title: "充分统计量（Sufficient statistic）"
aliases: ["充分统计量", "Sufficient statistic", "充分性", "Sufficiency"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若在给定统计量 $T$ 后，样本 $X$ 的条件分布不再依赖于未知总体，就称 $T$ 为充分统计量（sufficient statistic）。这里的充分性（sufficiency）总是相对于给定的分布族而言。[^1]

## 定义

设样本 $X$ 的分布属于[统计模型（Statistical model）](Statistical-model.md) $\mathcal P$，$T=T(X)$ 为[统计量（Statistic）](Statistic.md)。按 Shao 的 Definition 2.4，充分性要求给定 $T$ 后 $X$ 的条件分布对所有 $P\in\mathcal P$ 都能取同一个版本。[^1]

在样本空间和统计量的取值空间都是[标准 Borel 空间（Standard Borel space）](Standard-Borel-space.md)时，可用[正则条件分布（Regular conditional distribution）](Regular-conditional-distribution.md)把这一定义写成积分等式。以 $P_\theta$ 记样本的分布。要求存在同一个[概率核（probability kernel）](Transition-kernel.md) $K$，使对所有 $\theta$、样本空间的可测集 $A$ 和统计量取值空间的可测集 $B$ 都有[^2]
$$
P_\theta(X\in A,T\in B)
=\int_B K(t,A)\,(P_\theta\circ T^{-1})(dt),
$$
这里 $K(t,A)$ 表示给定 $T=t$ 时样本落在 $A$ 中的条件概率。对固定的 $A$，$t\mapsto K(t,A)$ 可测。对固定的 $t$，$A\mapsto K(t,A)$ 是概率测度。共同版本的要求不意味着每个 $\theta$ 下单独任选的版本都逐点相同。

## 例：Bernoulli 样本的成功次数

令 $X_1,\ldots,X_n$ 独立同分布于 Bernoulli 分布，成功概率为 $p\in(0,1)$，记 $K_n=\sum_{i=1}^n X_i$。对含有 $k$ 个 $1$ 的序列 $x$，
$$
P_p(X=x\mid K_n=k)=\frac{p^k(1-p)^{n-k}}{\binom nk p^k(1-p)^{n-k}}=\binom nk^{-1}.
$$
其他序列的条件概率为 $0$。当 $n=4,k=2$ 时，六种排列的条件概率都是 $1/6$。这些条件概率与 $p$ 无关，故 $K_n$ 充分。[^1]

若改为两次独立试验，成功概率分别为未知的 $p_1,p_2\in(0,1)$，则
$$
P_{p_1,p_2}(X_1=1\mid K_2=1)
=\frac{p_1(1-p_2)}{p_1(1-p_2)+(1-p_1)p_2}.
$$
这个量随参数而变，故在此模型下 $K_2$ 不充分。

## 与极小充分性的关系

原样本总是充分，取 $K(x,A)=\mathbf1_A(x)$ 即可。若还要求该统计量是任一充分统计量的可测函数，就得到[极小充分统计量（Minimal sufficient statistic）](Minimal-sufficient-statistic.md)。对实向量样本且有共同 $\sigma$-有限支配测度的模型，也可直接使用[因子分解定理（Factorization theorem）](Factorization-theorem.md)判断。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.2.2，Definition 2.4、Example 2.10，第 103–104 页。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 84–85 页，Theorems 5.3–5.4，给定随机元素的条件分布及其积分表达式。
