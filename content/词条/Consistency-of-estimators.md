---
title: "估计量的相合性（Consistency of estimators）"
aliases: ["估计量的相合性", "Consistency of estimators", "相合性", "一致性", "Consistency", "强相合性", "Strong consistency", "弱相合性", "Weak consistency", "依概率有界", "Bounded in probability", "相合估计量", "Consistent estimator"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



无偏性考察固定样本量下估计量的期望。相合性（consistency）考察一列估计量在样本量增大时是否收敛到待估参数。这两种性质互不蕴含。[^1]

## 定义

设 $T_n$ 是基于前 $n$ 个观测的[点估计量（Point estimator）](Point-estimator.md)，待估参数为 $\theta(P)\in\mathbb R^d$。若对模型中的每个分布 $P$ 和每个 $\varepsilon>0$ 有[^1]
$$
P(\|T_n-\theta(P)\|>\varepsilon)\longrightarrow0 ,
$$
就称 $T_n$ 是 $\theta(P)$ 的相合估计量（consistent estimator），也称它具有弱相合性（weak consistency）。这正是[依概率收敛（convergence in probability）](Convergence-of-random-variables.md)。这里逐个固定 $P$ 取极限，对 $P$ 取上确界后再令 $n\to\infty$ 是更强的要求。

Shao 还给出下列三种相合性，均对模型中的每个 $P$ 要求相应条件成立。[^1]

- $a_n$ 相合（$a_n$-consistent）。给定正数列 $a_n\to\infty$，要求 $a_n(T_n-\theta(P))=O_P(1)$。
- 强相合（strongly consistent）。在同一概率空间上，$T_n\to\theta(P)$ 几乎必然成立。
- $L^r$ 相合（$L^r$-consistent）。对于给定的 $r>0$，有 $E_P\|T_n-\theta(P)\|^r\to0$。取 $r=2$ 时称为均方相合（consistency in mean squared error），见[均方误差（Mean squared error）](Mean-squared-error.md)。

这里 $Z_n=O_P(1)$ 称为依概率有界（bounded in probability），即对任意 $\delta>0$，存在有限的 $M>0$ 使 $\sup_n P(\|Z_n\|\ge M)<\delta$。特别地，当 $a_n\varepsilon\ge M$ 时，
$$
P(\|T_n-\theta(P)\|>\varepsilon)
\le P(a_n\|T_n-\theta(P)\|\ge M)<\delta.
$$
所以 $a_n$ 相合蕴含弱相合。强相合与 $L^r$ 相合也分别蕴含弱相合，后者可由 Markov 不等式直接得到。

## 例：有偏而相合的估计量

设 $X_1,X_2,\ldots$ 独立同分布于 $U(0,\theta)$，$\theta>0$。[次序统计量（Order statistic）](Order-statistic.md)中的最大值 $M_n=\max_{1\le i\le n}X_i$ 以概率一不超过 $\theta$。这是 Shao 的 Example 2.34 取均匀分布的情形。[^1] 对 $0<\varepsilon<\theta$，
$$
P_\theta(\theta-M_n>\varepsilon)=(1-\varepsilon/\theta)^n.
$$
因此 $M_n$ 依概率收敛到 $\theta$。又因 $M_n$ 单调不减且几乎必然有界，故几乎必然有极限。由依概率极限的唯一性，该极限几乎必然等于 $\theta$，从而 $M_n$ 强相合。另一方面，
$$
E_\theta M_n=\int_0^\theta[1-(x/\theta)^n]\,dx
=\frac{n\theta}{n+1},
$$
所以每个有限的 $n$ 都有偏。

## 例：无偏而不相合的估计量

若 $X_i$ 独立服从 $N(\mu,1)$，取 $T_n=X_1$。它始终无偏，但 $P_\mu(|T_n-\mu|>1)$ 是一个固定正数。改取 $\bar X_n$，由[强大数定律（Strong law of large numbers）](Strong-law-of-large-numbers.md)就得到强相合性。 又因 $\operatorname{Var}_\mu(\bar X_n)=1/n$，样本均值也均方相合。[^1]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.5.1，第 132–134 页，Definition 2.10(i)–(iv)、Examples 2.33–2.34。$O_P(1)$ 的定义见第 55 页 Definition 1.9(iii) 及其后的说明。
