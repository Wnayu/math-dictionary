---
title: "完备统计量（Complete statistic）"
aliases: ["完备统计量", "Complete statistic", "完备性", "Completeness", "有界完备性", "Bounded completeness"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



怎样判断两个同样无偏的估计量实际上相等？当两者都是同一完备统计量的函数时，问题归结为它们的差能否在所有参数下都具有零均值。

## 定义

对分布族 $\{P_\theta\}$，若每个使 $g(T)$ 在所有 $P_\theta$ 下可积的可测函数 $g$ 都满足
$$
\bigl(\forall\theta,\ E_\theta g(T)=0\bigr)
\quad\Longrightarrow\quad
\bigl(\forall\theta,\ P_\theta\{g(T)=0\}=1\bigr),
$$
则称[统计量（Statistic）](Statistic.md) $T$ 完备。若只要求该蕴含对有界 $g$ 成立，称为有界完备（boundedly complete）。[^1]

## 二项分布的多项式论证

若 $T\sim\mathrm{Bin}(n,p)$ 且 $p$ 取遍 $(0,1)$，则 $T$ 完备。的确，$E_pg(T)=0$ 除以 $(1-p)^n$ 后变为
$$
\sum_{k=0}^n g(k)\binom nk u^k=0,\qquad u=\frac p{1-p}>0.
$$
一个多项式在整个正半轴为零，故每个系数都为零。

## 充分性不保证完备性

在独立伯努利样本中，若 $n\ge2$，整个样本充分。但 $X_1-X_2$ 的期望恒为零，在 $0<p<1$ 时它以概率 $2p(1-p)>0$ 不为零。压缩到成功总数才得到上面的完备性。完备与充分合用时可由[Lehmann–Scheffé 定理（Lehmann–Scheffé theorem）](Lehmann-Scheffe-theorem.md)得到唯一性。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 2.6，Proposition 2.1。
