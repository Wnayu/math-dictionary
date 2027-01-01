---
title: "置信集（Confidence set）"
aliases: ["置信集", "Confidence set", "置信区间", "Confidence interval", "置信水平", "Confidence level", "置信系数", "Confidence coefficient", "覆盖概率", "Coverage probability"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



置信集（confidence set）随样本而变。对固定的总体分布，覆盖概率（coverage probability）是抽样所得的集合包含真实参数的概率。观察到具体样本后，所得集合是否包含该参数已经确定。[^1]

## 定义

设 $\theta(P)\in\Theta\subseteq\mathbb R^k$ 为待估参数，$C(x)$ 为 $\Theta$ 的 Borel 子集，且每个固定 $t\in\Theta$ 的事件 $\{t\in C(X)\}$ 可测。给定 $0<\alpha<1$，若[^1]
$$
\inf_{P\in\mathcal P}P\{\theta(P)\in C(X)\}\ge1-\alpha ,
$$
称 $C(X)$ 为置信水平（confidence level）为 $1-\alpha$ 的置信集。左边的下确界是置信系数（confidence coefficient），它可以严格大于所给的置信水平。例如取 $C(x)=\Theta$，则覆盖概率恒为 $1$。[^1][^2]

实参数的区间型置信集称为置信区间（confidence interval）。例如 $C(X)=[L(X),U(X)]$，其中 $L,U$ 是实值统计量且 $L\le U$。若取 $(-\infty,U(X)]$ 或 $[L(X),\infty)$，则 $U$ 或 $L$ 分别称为置信上限（upper confidence bound）或置信下限（lower confidence bound）。[^1]

## 检验的接受域与置信集

对每个 $t\in\Theta$，设检验 $H_0:\theta(P)=t$ 的非随机化拒绝域为 $R_t$，检验水平为 $\alpha$。令 $A(t)=\mathcal X\setminus R_t$ 为接受域（acceptance region）。若下式定义的集合均为 Borel 集，则水平 $1-\alpha$ 的置信集可取为[^1]
$$
C(x)=\{t:x\in A(t)\}=\{t:x\notin R_t\}.
$$
反过来，给定水平为 $1-\alpha$ 的置信集，对每个 $t$ 在 $t\notin C(x)$ 时拒绝，就得到水平为 $\alpha$ 的[假设检验（Hypothesis test）](Hypothesis-test.md)。[^1]

> [!proof]- 证明
> 固定 $P$，取 $t=\theta(P)$。由于 $\{\theta(P)\notin C(X)\}=\{X\in R_t\}$，有
> $$
> P(\theta(P)\in C(X))=1-P(X\in R_{\theta(P)}).
> $$
> 右侧对每个 $P$ 不小于 $1-\alpha$，恰好等价于对每个 $t$ 和每个满足 $\theta(P)=t$ 的 $P$ 都有 $P(X\in R_t)\le\alpha$。

## 例：已知方差的正态总体均值

设 $X_i$ 独立服从 $N(\mu,\sigma^2)$，$\sigma>0$ 已知。用[枢轴量（Pivotal quantity）](Pivotal-quantity.md) $\sqrt n(\bar X-\mu)/\sigma$，令 $z$ 为标准正态的 $1-\alpha/2$ 分位数，取双侧检验，未拒绝的不等式为 $|\bar X-t|\le z\sigma/\sqrt n$，所以
$$
C(X)=\left[\bar X-\frac{z\sigma}{\sqrt n},\ \bar X+\frac{z\sigma}{\sqrt n}\right].
$$
由于 $\sqrt n(\bar X-\mu)/\sigma\sim N(0,1)$，每个 $\mu$ 下的覆盖概率都恰为 $1-\alpha$。区间长度为 $2z\sigma/\sqrt n$，样本量乘四时长度减半。[^1]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.4.3，式 (2.33) 和 Example 2.31，第 129–130 页。第 471 页 level $1-\alpha$ confidence set。§7.1.2，Theorem 7.2 和 Proposition 7.2，第 477 页，取非随机化检验。

[^2]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，第 19–20 页，正态均值区间及 confidence level 一词。
