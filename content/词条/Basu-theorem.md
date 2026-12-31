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



正态样本的均值与样本方差独立。固定方差后，均值包含了位置参数的信息，而中心化后的离差分布与位置无关。Basu 定理把这种分工转化为独立性。

## 定理

若 $V$ 的分布在整个模型上相同，则称它为辅助统计量（ancillary statistic）。若 $T$ 既[有界完备（Boundedly complete）](Complete-statistic.md)又[充分（Sufficient）](Sufficient-statistic.md)，则 $V$ 和 $T$ 在每个参数值下[相互独立（Independent）](Independence.md)。[^1]

> [!proof]- 证明
> 对任一可测集 $B$，记 $c_B=P_\theta(V\in B)$，它与 $\theta$ 无关。由充分性可取同一个函数 $g_B$，使 $g_B(T)=P_\theta(V\in B\mid T)$ 对所有参数均成立。
>
> $g_B(T)-c_B$ 有界且对每个参数均值为零，由有界完备性得 $g_B(T)=c_B$ 几乎必然。故对所有可测集 $A$，
> $$
> P_\theta(T\in A,V\in B)=E_\theta[\mathbf1_{\{T\in A\}}g_B(T)]=P_\theta(T\in A)c_B.
> $$

## 正态样本

令 $X_i$ 独立服从 $N(\mu,\sigma^2)$，$n\ge2$。固定任意 $\sigma>0$，让 $\mu$ 取遍实数。这是自然参数 $\mu/\sigma^2$ 取遍实线的一参数[指数族（Exponential family）](Exponential-family.md)，故 $\bar X$ 完备充分。写 $X_i=\mu+\sigma Z_i$，则 $X_i-\bar X=\sigma(Z_i-\bar Z)$，离差向量对 $\mu$ 是辅助的。于是 $\bar X$ 与离差向量独立，也与 $S^2$ 独立。因固定的 $\sigma$ 任意，这一结论在每个 $(\mu,\sigma^2)$ 下都成立。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。第 112 页，Theorem 2.4，Example 2.18。
