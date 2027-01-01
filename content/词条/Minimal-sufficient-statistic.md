---
title: "极小充分统计量（Minimal sufficient statistic）"
aliases: ["极小充分统计量", "Minimal sufficient statistic", "极小充分性", "Minimal sufficiency"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个极小充分统计量（minimal sufficient statistic）既充分，又可以从同一模型下的每个充分统计量恢复。极小性是对指定的分布族而言的。[^1]

## 定义

若 $T$ 是[充分统计量（Sufficient statistic）](Sufficient-statistic.md)，且对任意其他充分统计量 $S$ 都存在一个不依赖参数的可测函数 $a$，使 $T=a(S)$ 对每个参数值几乎必然成立，则称 $T$ 极小充分。若 $S$ 也极小充分，则相反方向也成立，二者几乎必然可相互确定。[^1]

## 例：均匀分布的未知上端点

设 $X_1,\dots,X_n$ 独立同分布于 $U(0,\theta)$，已知 $\theta>1$。令 $M=\max_{1\le i\le n} X_i$。这时 $T=\max(1,M)$ 极小充分，而 $M$ 充分但不极小充分。[^2] 若观测 $x$ 的所有坐标为正，则记 $M=M(x)$、$T=T(x)$，有
$$
L_x(\theta)=\theta^{-n}\mathbf1_{\{\theta>M\}}
=\theta^{-n}\mathbf1_{\{\theta>T\}},\qquad \theta>1 .
$$
若 $M$ 从 $0.3$ 变为 $0.9$，使似然为正的参数集合都是 $(1,\infty)$。若它从 $1.2$ 变为 $1.8$，则区间 $(1.2,1.8]$ 内的端点被排除。这正是[似然函数（Likelihood function）](Likelihood-function.md)所区分的信息。[^2]

> [!proof]- 证明
> [因子分解定理（Factorization theorem）](Factorization-theorem.md)给出 $M$ 与 $T$ 都充分。对任意实向量值充分统计量 $S$，写 $f_q(x)=h(x)g_q(S(x))$，先只取有理数 $q>1$。去掉一个共同的 Lebesgue 零集后，这些等式同时成立。在正坐标区域，总能选到 $q>M$ 使 $f_q(x)>0$，故 $h(x)>0$。于是
> $$
> T(x)=\inf\{q\in\mathbb Q:q>1,\ g_q(S(x))>0\}.
> $$
> 右端是 $S$ 的可测函数，且在每个参数下都几乎必然有限。这里空集的下确界取 $+\infty$，最后把无穷值改成 $1$。这就证明了 $T$ 极小充分。
>
> 另一方面，固定 $\theta>1$，事件 $\{T=1\}=\{M\le1\}$ 的概率是 $\theta^{-n}>0$。对于 $0<t<1$，
> $$
> P_\theta(M\le t\mid T=1)=\frac{(t/\theta)^n}{(1/\theta)^n}=t^n.
> $$
> 因此在这个事件上 $M$ 不可能几乎必然等于某个常数。若 $M=a(T)$ 几乎必然成立，则在这个事件上它只能等于 $a(1)$，矛盾。故 $M$ 不极小充分。

若允许所有 $\theta>0$，将上面第一步的有理数改为 $q>0$，就得到 $M$ 本身极小充分。证明中使用密度为正的范围，避开了两个密度同时为零时没有定义的比值。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.2.2，Definition 2.5 和 Theorem 2.3，第 107–108 页，另见第 111 页 Example 2.16。

[^2]: 个人笔记，*数理统计补充·参数估计部分*，PDF 第 8–9 页，例 1。这里另用有理端点和条件分布证明两个极小性结论。
