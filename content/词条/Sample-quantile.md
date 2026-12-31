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



将[经验分布（Empirical distribution）](Empirical-distribution.md)的图从下向上读，给定一条水平线，它第一次触到阶梯的位置就是相应分位数。

## 左端点约定

给定 $0<p<1$，取 $F^{-1}(p)=\inf\{x:F(x)\ge p\}$。把总体分布函数 $F$ 换成经验分布函数 $F_n$，就得到
$$
\hat q_p=F_n^{-1}(p)=X_{(\lceil np\rceil)} .
$$
例如，$1,2,2,4,7$ 的经验分布在 $2$ 处从 $1/5$ 跳到 $3/5$，故 $1/5<p\le3/5$ 时 $\hat q_p=2$。当样本量为偶数，$p=1/2$ 给出中间两数中较小的一个。把这两数取平均是另一种约定。[^1]

## 分位点附近的计数

令 $q=F^{-1}(p)$，假设样本独立同分布，$F(q)=p$，且 $F$ 在 $q$ 处可微、$f(q)=F'(q)>0$。则有如下极限。[^1][^2]
$$
\sqrt n(\hat q_p-q)\Rightarrow N\!\left(0,\frac{p(1-p)}{f(q)^2}\right).
$$

> [!proof]- 证明
> 固定 $t\in\mathbb R$，记 $p_n=F(q+t/\sqrt n)=p+f(q)t/\sqrt n+o(n^{-1/2})$。由[次序统计量（Order statistic）](Order-statistic.md)的计数表示，
> $$
> P(\sqrt n(\hat q_p-q)\le t)=P\{\operatorname{Bin}(n,p_n)\ge\lceil np\rceil\}.
> $$
> 由于 $p_n\to p\in(0,1)$，行内独立的 Bernoulli 变量有界而总方差趋于无穷，满足 Lindeberg 条件。二项变量标准化后趋于标准正态，标准化阈值趋于 $-tf(q)/\sqrt{p(1-p)}$，结论随之得到。

若分布在目标处较平，同样大小的纵向误差会对应更大的横向偏移。这解释了为什么渐近方差的分母出现 $f(q)^2$。若 $f(q)=0$，上述论证不能给出该正态极限。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。式 (5.66)，Theorems 5.9–5.10，第 351–354 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 3–4 页，利用计数变量研究样本中位数。
