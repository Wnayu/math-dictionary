---
title: "指数族（Exponential family）"
aliases: ["指数族", "Exponential family", "自然参数", "Natural parameter", "对数配分函数", "Log-partition function"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把一族密度取对数，有时可以将样本对参数的全部影响压缩到几个和式里。伯努利样本中出现的是成功总数，正态样本中出现的是观测值之和与平方和。

## 定义

相对于同一个 $\sigma$ 有限测度 $\nu$，若密度可写为
$$
f_\theta(x)=h(x)\exp\{\eta(\theta)^{\mathsf T} T(x)-A(\eta(\theta))\},
\qquad A(u)=\log\int h(x)e^{u^{\mathsf T} T(x)}\,d\nu(x),
$$
其中 $h\ge0$、$T$ 与参数无关，$\eta(\theta)$ 属于使积分有限且严格为正的集合，就得到一个指数族。$\eta$ 称为自然参数（natural parameter），$A$ 称为对数配分函数（log-partition function）。零密度区域由 $h$ 决定。[^1][^2]

## 伯努利模型

当 $x\in\{0,1\}$ 且 $0<p<1$ 时，
$$
p^x(1-p)^{1-x}=\exp\{x\eta-\log(1+e^\eta)\},
\qquad \eta=\log\frac p{1-p}.
$$
独立抽取 $n$ 次后，指数成为 $\eta\sum_i x_i-nA(\eta)$。由[因子分解定理（Factorization theorem）](Factorization-theorem.md)，总数 $\sum_i X_i$ 已经充分。这里 $A'(\eta)=p$，$A''(\eta)=p(1-p)$，恰为单次观测的均值和方差。

## 充分性与完备性

在上述表示中，若自然参数的取值集合含 $\mathbb R^k$ 中的非空开集，$k$ 为 $T$ 的维数，则 $T$ 还具有[完备性（Completeness）](Complete-statistic.md)。原参数空间开并不能代替这个条件。例如把二元正态自然参数限制在一条曲线上时，曲线在二维空间可以没有内点。[^1]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 2.2，式 (2.4)–(2.6)，Proposition 2.1。

[^2]: 个人笔记，*An Excursion through Maximum Likelihood Estimation*，2025 年 3 月。第 25–27 页，Definition 2.1.1 与对数配分函数。
