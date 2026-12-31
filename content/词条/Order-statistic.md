---
title: "次序统计量（Order statistic）"
aliases: ["次序统计量", "Order statistic", "顺序统计量", "Order statistics", "样本极值", "Sample extremes"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要知道第 $k$ 小的观测是否落在 $t$ 的左边，只需数一数有多少个观测不超过 $t$。这一步把排序问题化成了计数问题。

## 定义

实样本 $X_1,\ldots,X_n$ 按非降次序排列成
$$
X_{(1)}\le X_{(2)}\le\cdots\le X_{(n)} .
$$
称 $X_{(k)}$ 为第 $k$ 个次序统计量。相同值各占一个位置。例如样本 $1,2,2,4,7$ 的第二和第三个次序统计量都等于 $2$。[^1]

## 从计数推出分布

若样本独立同分布，公共分布函数为 $F$，令 $N_t=\sum_i\mathbf1_{\{X_i\le t\}}$。由于事件 $\{X_{(k)}\le t\}=\{N_t\ge k\}$，
$$
P(X_{(k)}\le t)=\sum_{j=k}^n\binom nj F(t)^j[1-F(t)]^{n-j}.
$$
此式也适用于有原子的分布。取首尾两项得到 $P(X_{(1)}>t)=[1-F(t)]^n$ 和 $P(X_{(n)}\le t)=F(t)^n$。[^2]

若 $F$ 绝对连续、密度为 $f$，对上式求导并合并相邻项，得到几乎处处的密度
$$
f_{(k)}(t)=\frac{n!}{(k-1)!(n-k)!}F(t)^{k-1}[1-F(t)]^{n-k}f(t).
$$
特别地，均匀样本 $U(0,1)$ 的 $X_{(k)}$ 服从 $\operatorname{Beta}(k,n+1-k)$。[样本分位数（Sample quantile）](Sample-quantile.md)则让下标随样本量一起变化。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Example 2.9，第 102–103 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*。PDF 第 2–3 页，次序统计量的分布。
