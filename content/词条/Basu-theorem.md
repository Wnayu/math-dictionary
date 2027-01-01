---
title: "Basu 定理（Basu's theorem）"
aliases: ["Basu 定理", "Basu's theorem", "辅助统计量", "Ancillary statistic"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Basu 定理（Basu’s theorem）说明，在同一个统计模型下，有界完备的充分统计量与每个辅助统计量相互独立。正态样本的样本均值与样本方差的独立性是它的一个应用。[^1]

## 定理

给定[统计模型（Statistical model）](Statistical-model.md) $\mathcal P$，设 $T,V$ 为同一样本的两个[统计量（Statistic）](Statistic.md)。若 $V$ 的分布对所有 $P\in\mathcal P$ 相同，就称 $V$ 是辅助统计量（ancillary statistic）。若只知道 $\mathbb E_P V$ 存在且不依赖于 $P$，则称 $V$ 一阶辅助（first-order ancillary）。[^1]

若 $V$ 是辅助统计量，且 $T$ 既[有界完备（boundedly complete）](Complete-statistic.md)又[充分（sufficient）](Sufficient-statistic.md)，则 $V$ 和 $T$ 在每个 $P\in\mathcal P$ 下[相互独立（independent）](Independence.md)。[^1]

> [!proof]- 证明
> 用 $P_\theta$ 表示族中的成员。对任一可测集 $B$，记 $c_B=P_\theta(V\in B)$，它与 $\theta$ 无关。由充分性可取同一个取值于 $[0,1]$ 的可测函数 $g_B$，使 $g_B(T)=P_\theta(V\in B\mid T)$ 对所有参数均成立。
>
> $g_B(T)-c_B$ 有界且对每个参数均值为零，由有界完备性得 $g_B(T)=c_B$ 几乎必然。故对所有可测集 $A$，
> $$
> P_\theta(T\in A,V\in B)=E_\theta[\mathbf1_{\{T\in A\}}g_B(T)]=P_\theta(T\in A)c_B.
> $$

## 正态样本

令 $X_1,\ldots,X_n$ 独立同分布于 $N(\mu,\sigma^2)$，$n\ge2$。先固定任意 $\sigma>0$，令 $\mu$ 取遍实数。这时联合密度中含 $\mu$ 的因子为
$$
\exp\left\{\frac{\mu}{\sigma^2}\sum_{i=1}^n X_i-\frac{n\mu^2}{2\sigma^2}\right\}.
$$
自然参数 $\mu/\sigma^2$ 取遍实线，故由满秩[指数族（Exponential family）](Exponential-family.md)的结论，$\sum_i X_i$ 完备且充分，与它一一对应的[样本均值（sample mean）](Statistic.md) $\bar X$ 也完备且充分。

写 $X_i=\mu+\sigma Z_i$，其中 $Z_1,\ldots,Z_n$ 独立同分布于 $N(0,1)$，则
$$
(X_i-\bar X)_{i=1}^n=\sigma(Z_i-\bar Z)_{i=1}^n.
$$
右端的分布不依赖 $\mu$。因此离差向量在固定 $\sigma$ 的模型下是辅助统计量。Basu 定理给出 $\bar X$ 与这个向量独立，从而也与它的函数[样本方差（sample variance）](Statistic.md) $S^2$ 独立。[^1]

**注**：固定的 $\sigma>0$ 是任意的，所以独立性对每个 $(\mu,\sigma^2)$ 都成立。若直接把两个参数都当作未知参数，$S^2$ 的期望为 $\sigma^2$，会随参数改变，此时不能把 $S^2$ 当作该二参数模型的辅助统计量。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.2.3，第 109 页（ancillary 和 first-order ancillary）、第 110 页 Proposition 2.1、第 112 页 Theorem 2.4（Basu’s theorem）与 Example 2.18。
