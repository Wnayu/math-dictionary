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



一枚未知正面概率的硬币掷四次。若已知出现两次正面，哪两个位置为正面还有六种可能，但这六种排列的相对概率已与硬币的参数无关。

## 定义

在[统计模型（Statistical model）](Statistical-model.md) $\{P_\theta\}$ 中，设样本和[统计量（Statistic）](Statistic.md)的取值空间均为[标准 Borel 空间（Standard Borel spaces）](Standard-Borel-space.md)。若存在同一个[概率核（Probability kernel）](Transition-kernel.md) $K$，使得对每个 $\theta$、可测集 $A$ 和 $B$，
$$
P_\theta(X\in A,T\in B)
=\int_B K(t,A)\,(P_\theta\circ T^{-1})(dt),
$$
就称 $T=T(X)$ 充分。这里 $P_\theta$ 是样本分布，$K(t,\cdot)$ 是给定 $T=t$ 后样本的条件分布；关键是同一个核对整个模型适用。[^1]

## 给定成功总数

令 $X_i$ 独立服从参数为 $0<p<1$ 的伯努利分布，$K_n=\sum_i X_i$。对含有 $k$ 个 $1$ 的序列 $x$，
$$
P_p(X=x\mid K_n=k)=\frac{p^k(1-p)^{n-k}}{\binom nk p^k(1-p)^{n-k}}=\binom nk^{-1}.
$$
其他序列的条件概率为 $0$。所以 $K_n$ 充分。若各次成功概率不同，给定总数后各个排列一般就不再等可能。

## 充分性与压缩

原样本总是充分。能否继续压缩而不失去充分性，见[极小充分统计量（Minimal sufficient statistic）](Minimal-sufficient-statistic.md)。对有共同支配测度的模型，也可直接使用[因子分解定理（Factorization theorem）](Factorization-theorem.md)判断。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 2.4，Example 2.10。
