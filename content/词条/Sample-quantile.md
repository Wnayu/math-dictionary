---
title: "样本分位数（Sample quantile）"
aliases: ["样本分位数", "Sample quantile", "分位数", "Quantile", "样本中位数", "Sample median", "经验分位数", "Empirical quantile"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



样本分位数（sample quantile）也称经验分位数（empirical quantile）。给定 $0<p<1$，用[经验分布（Empirical distribution）](Empirical-distribution.md)的分布函数代替总体分布函数，再按同一约定求 $p$ 分位数。[^1][^3]

## 分位数的定义

设 $F$ 为实直线上的分布函数。采用 Shao 的约定，总体的 $p$ 分位数（quantile）定义为
$$
q=F^{-1}(p)=\inf\{x:F(x)\ge p\}.
$$
它满足 $F(q-)\le p\le F(q)$。记 $F_n(x)=n^{-1}\sum_{i=1}^n\mathbf1_{\{X_i\le x\}}$。由于 $F_n(x)\ge p$ 当且仅当至少有 $\lceil np\rceil$ 个观测不超过 $x$，用[次序统计量（Order statistic）](Order-statistic.md)表示就有[^1]
$$
\hat q_p=F_n^{-1}(p)=X_{(\lceil np\rceil)} .
$$
例如样本 $1,2,2,4,7$ 的经验分布函数在 $2$ 处从 $1/5$ 跳到 $3/5$，故 $1/5<p\le3/5$ 时 $\hat q_p=2$。

当 $p=1/2$ 时得到样本中位数（sample median）。若 $n=2m$，按上述约定得到 $X_{(m)}$。另一种约定取 $(X_{(m)}+X_{(m+1)})/2$。例如样本 $1,2,4,7$ 在这两种约定下分别给出 $2$ 和 $3$。下文的计数等式采用第一种约定。[^1][^2]

## 样本分位数的强相合性

若样本独立同分布，且每个 $\varepsilon>0$ 都有 $F(q+\varepsilon)>p$，则 $\hat q_p\to q$ 几乎必然成立。[^1]

> [!proof]- 证明
> 由定义，$F(q-\varepsilon)<p$。在 $F_n$ 一致收敛到 $F$ 的满概率事件上，对每个 $\varepsilon>0$，充分大的 $n$ 满足 $F_n(q-\varepsilon)<p<F_n(q+\varepsilon)$。所以 $q-\varepsilon<\hat q_p\le q+\varepsilon$。

例如 $P(X=0)=P(X=1)=1/2$、$p=1/2$ 时，$q=0$，但 $F$ 在 $[0,1)$ 上恒等于 $p$。每个奇数 $n$ 都有 $P(\hat q_p=1)=1/2$，所以结论可能失效。

## 样本分位数的渐近正态性

设样本独立同分布，$F$ 在 $q$ 处可微且 $f(q)=F'(q)>0$。此时 $F(q)=p$，并有[^1]
$$
\sqrt n(\hat q_p-q)\Rightarrow N\!\left(0,\frac{p(1-p)}{f(q)^2}\right).
$$

> [!proof]- 证明
> 固定 $t\in\mathbb R$，记 $p_n=F(q+t/\sqrt n)=p+f(q)t/\sqrt n+o(n^{-1/2})$。由上面的计数等式，
> $$
> P(\sqrt n(\hat q_p-q)\le t)=P\{\operatorname{Bin}(n,p_n)\ge\lceil np\rceil\}.
> $$
> 各行中 $n$ 个独立 Bernoulli 变量减去其均值后绝对值不超过 $1$。总方差 $s_n^2=np_n(1-p_n)\to\infty$，因此对任一 $\varepsilon>0$，充分大的 $n$ 满足 $\varepsilon s_n>1$，故 Lindeberg 条件成立。由[Lindeberg–Feller 定理（Lindeberg–Feller theorem）](Lindeberg-Feller-theorem.md)，
> $$
> \frac{\operatorname{Bin}(n,p_n)-np_n}{s_n}\Rightarrow N(0,1),\qquad
> \frac{\lceil np\rceil-np_n}{s_n}\longrightarrow
> -\frac{tf(q)}{\sqrt{p(1-p)}}.
> $$
> 后一式用到了 $0\le\lceil np\rceil-np<1$。由标准正态分布函数 $\Phi$ 的连续性，所求概率趋于 $\Phi(tf(q)/\sqrt{p(1-p)})$。

固定 $p$ 时，$f(q)$ 越小，渐近方差越大。若 $f(q)=0$，上述公式不再适用。

若偶数样本的中位数取中间两数的平均，仍有相同的正态极限。事实上，$X_{(m)}$ 和 $X_{(m+1)}$ 在上面的计数中只相差一个下标，标准化阈值只相差 $1/s_n\to0$。两者的平均值介于两者之间，故结论由分布函数的夹逼得到。[^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§5.3.1，Sample quantiles，第 351–353 页，式 (5.66)、Theorem 5.9、式 (5.68) 以及 Theorem 5.10(iv)、式 (5.70)。强相合性这里用经验分布函数的一致收敛证明。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 3–4 页第 5 项，样本中位数和计数变量。偶数样本取平均时，补用相邻两个次序统计量夹逼。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，第 21 章 Quantiles and Order Statistics，第 304–305 页，empirical quantile 与次序统计量的关系。
