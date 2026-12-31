---
title: "估计量的相合性（Consistency of estimators）"
aliases: ["估计量的相合性", "Consistency of estimators", "相合性", "一致性", "Consistency", "强相合性", "Strong consistency", "相合估计量", "Consistent estimator"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



无偏性考察固定样本量下估计量的期望。相合性考察样本量增大时，估计落在真值附近的概率是否趋于一。

## 定义

设 $T_n$ 为基于前 $n$ 个观测的[点估计量（Point estimator）](Point-estimator.md)。对每个模型中的分布 $P$ 及每个 $\varepsilon>0$，若
$$
P(\|T_n-\theta(P)\|>\varepsilon)\longrightarrow0 ,
$$
称 $T_n$ 相合。若在同一概率空间上对每个 $P$ 有 $T_n\to\theta(P)$ 几乎必然，称为强相合。给定 $a_n\to\infty$，若 $a_n(T_n-\theta(P))=O_P(1)$，称为 $a_n$ 相合。这里各极限逐个固定 $P$，对 $P$ 取上确界是更强的要求。[^1]

## 有偏但相合

独立均匀样本 $X_i\sim U(0,\theta)$ 的最大值 $M_n$ 以概率一不超过 $\theta$。对 $0<\varepsilon<\theta$，
$$
P_\theta(\theta-M_n>\varepsilon)=(1-\varepsilon/\theta)^n.
$$
所以 $M_n$ 相合。又因 $M_n$ 单调递增，有界极限只能是 $\theta$，于是也强相合。另一方面，积分给出 $E_\theta M_n=n\theta/(n+1)$，每个有限的 $n$ 都有偏。

## 无偏但不相合

若 $X_i$ 独立服从 $N(\mu,1)$，取 $T_n=X_1$。它始终无偏，但 $P_\mu(|T_n-\mu|>1)$ 是一个固定正数。改取 $\bar X_n$，由[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)就得到强相合性。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Definition 2.10，第 132–133 页。
