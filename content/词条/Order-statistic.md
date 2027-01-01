---
title: "次序统计量（Order statistic）"
aliases: ["次序统计量", "Order statistic", "顺序统计量", "Order statistics", "样本极值", "Sample extremes", "样本极差", "Sample range"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



判断第 $k$ 小的观测是否不超过 $t$，等价于判断不超过 $t$ 的观测个数是否至少为 $k$。因此独立同分布样本的次序统计量可以用二项分布研究。[^1][^2]

## 定义

实样本 $X_1,\ldots,X_n$ 按非降次序排列成
$$
X_{(1)}\le X_{(2)}\le\cdots\le X_{(n)} .
$$
对 $1\le k\le n$，$X_{(k)}$ 称为第 $k$ 个次序统计量（order statistic）。相同值各占一个位置。例如样本 $1,2,2,4,7$ 的第二和第三个次序统计量都等于 $2$。[^1]

$X_{(1)}$ 和 $X_{(n)}$ 分别是样本最小值和最大值，合称样本极值（sample extremes）。两者的差 $R=X_{(n)}-X_{(1)}$ 称为样本极差（sample range）。[^1][^3]

## 次序统计量的分布

若样本独立同分布，公共分布函数为 $F$，令 $N_t=\sum_i\mathbf1_{\{X_i\le t\}}$。则 $N_t\sim\operatorname{Bin}(n,F(t))$。由于 $\{X_{(k)}\le t\}=\{N_t\ge k\}$，
$$
P(X_{(k)}\le t)=\sum_{j=k}^n\binom nj F(t)^j[1-F(t)]^{n-j}.
$$
此式也适用于有原子的分布。分别取 $k=1,n$ 得到 $P(X_{(1)}>t)=[1-F(t)]^n$ 和 $P(X_{(n)}\le t)=F(t)^n$。[^2]

若 $F$ 绝对连续、密度为 $f$，对上式求导并合并相邻项，得到几乎处处的密度
$$
f_{(k)}(t)=\frac{n!}{(k-1)!(n-k)!}F(t)^{k-1}[1-F(t)]^{n-k}f(t).
$$
> [!proof]- 证明
> 记 $u=F(t)$，把二项尾概率视为关于 $u$ 的多项式。利用 $j\binom nj=n\binom{n-1}{j-1}$ 与 $(n-j)\binom nj=n\binom{n-1}j$，其导数为
> $$
> \begin{aligned}
> &n\sum_{j=k}^n\binom{n-1}{j-1}u^{j-1}(1-u)^{n-j}
> -n\sum_{j=k}^{n-1}\binom{n-1}{j}u^j(1-u)^{n-j-1}\\
> &\qquad=n\binom{n-1}{k-1}u^{k-1}(1-u)^{n-k}.
> \end{aligned}
> $$
> 再乘以 $F'(t)=f(t)$，即得所求密度。[^1][^2]

特别地，均匀样本 $U(0,1)$ 的 $X_{(k)}$ 服从 $\operatorname{Beta}(k,n+1-k)$。在[样本分位数（Sample quantile）](Sample-quantile.md)中，下标 $k=\lceil np\rceil$ 还随样本量变化。

## 两个次序统计量的联合密度

若样本独立同分布，总体有密度 $f$ 和分布函数 $F$，$1\le i<j\le n$，则 $(X_{(i)},X_{(j)})$ 在 $u<v$ 上的联合密度为[^1][^2]
$$
\frac{n!\,f(u)f(v)}{(i-1)!(j-i-1)!(n-j)!}
F(u)^{i-1}[F(v)-F(u)]^{j-i-1}[1-F(v)]^{n-j},
$$
在 $u\ge v$ 上可取零。

> [!proof]- 证明
> 样本几乎必然没有重复值，故在 $x_1<\cdots<x_n$ 上，全体次序统计量的联合密度为 $n!\prod_{r=1}^n f(x_r)$，其中 $n!$ 是样本排列的个数。固定第 $i,j$ 个坐标为 $u,v$，对其余变量分三组积分。每组有 $m$ 个坐标落在同一区间 $I$ 且已排序。由对称性，该组的积分为 $P(X_1\in I)^m/m!$。分别取 $I=(-\infty,u),(u,v),(v,\infty)$，相应的 $m=i-1,j-i-1,n-j$，即得公式。

对 $n\ge2$ 个独立的 $U(0,1)$ 观测，取 $i=1,j=n$，联合密度为 $n(n-1)(v-u)^{n-2}$，$0<u<v<1$。固定 $r=v-u$ 并对 $0<u<1-r$ 积分，得样本极差的密度为 $n(n-1)r^{n-2}(1-r)$，$0<r<1$，即 $R\sim\operatorname{Beta}(n-1,2)$。[^2]

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），Example 2.9（Order statistics），第 102 页，单个、两个及全部次序统计量的密度。sample range 见第 255–256、260 页。式 (5.68)–(5.69)，第 352 页。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 2–3 页第 4 项 (i)–(vi)，计数、均匀样本和极差。联合密度按有序区域积分另证。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，第 313–314 页，Theorem 21.18 及其证明后对 sample extremes 的说明。
