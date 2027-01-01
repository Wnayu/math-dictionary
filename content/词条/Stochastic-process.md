---
title: "随机过程（Stochastic process）"
aliases: ["随机过程", "Stochastic process", "样本路径", "Sample path", "有限维分布", "Finite-dimensional distribution", "随机过程的修改", "不可区分", "Indistinguishable", "Càdlàg"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



随机过程（stochastic process）是定义在同一概率空间上、由给定指标集标记的一族随机变量。Applebaum 先讨论非负实数指标的过程，Le Gall 的定义允许任意指标集。[^3][^1][^2]

## 定义

给定[概率空间（Probability space）](Probability-measure.md)、参数集 $T$ 与可测空间 $(E,\mathcal E)$，随机过程是同一概率空间上的 $E$ 值[随机变量（Random variable）](Random-variable.md)族 $X=(X_t)_{t\in T}$。固定 $\omega$ 得到函数 $t\mapsto X_t(\omega)$，称为样本路径（sample path）。任意有限参数组对应的联合分布 $\mathcal L(X_{t_1},\ldots,X_{t_n})$ 称有限维分布（finite-dimensional distribution）。[^1][^3]

若 $T=[0,\infty)$ 且 $(t,\omega)\mapsto X_t(\omega)$ 关于 $\mathcal B([0,\infty))\otimes\mathcal F$ 和 $\mathcal E$ 可测，则称为可测过程（measurable process）。[^1] 这是时间与样本点的联合可测性。逐时可测不足以推出它，例如取非 Borel 集 $A\subset[0,\infty)$，令 $X_t(\omega)=\mathbf1_A(t)$。每个 $X_t$ 都是常量，若联合可测，固定 $\omega$ 后的截面也应当 Borel 可测，矛盾。适应性还要指定[滤过（Filtration）](Filtration.md)。

## 例：一维边缘分布相同而二维分布不同

令 $U,V_0,V_1,\ldots$ 为相互独立且等概率取 $0,1$ 的随机变量。过程 $X_n=U$ 与 $Y_n=V_n$ 在每个时刻都有相同的边缘分布。比较相邻两个时刻就能区分它们，$P(X_0=X_1)=1$，而 $P(Y_0=Y_1)=1/2$。

## 路径的连续性与单侧极限

设 $E$ 为度量空间，$T=[0,\infty)$。路径连续指 $t\mapsto X_t(\omega)$ 连续。右连续且在每个 $t>0$ 有取值于 $E$ 的左极限 $X_{t-}$ 的路径称为 càdlàg 路径。左连续且在每个 $t\ge0$ 都有右极限的路径称为 càglàd 路径。[^1][^3] 在有限区间 $[0,b]$ 上只要求区间内部可取的单侧极限，$C([0,b],E)$、$D([0,b],E)$ 分别表示连续与 càdlàg 路径空间。讨论其上的分布时还需指定 $\sigma$-代数。

## 互为修改与不可区分

以下假定 $E$ 的对角集 $\{(x,x):x\in E\}$ 属于 $\mathcal E\otimes\mathcal E$，例如 $E$ 为可分度量空间且 $\mathcal E$ 为其 Borel $\sigma$-代数。对同一概率空间上的 $X,Y$ 互为修改（modification），指对每个固定 $t$，$P(X_t=Y_t)=1$；不可区分（indistinguishable）指存在同一个可测零集 $N$，使每个 $\omega\notin N$、每个 $t$ 都有 $X_t(\omega)=Y_t(\omega)$。单个随机变量的版本见[几乎处处（Almost everywhere）](Almost-everywhere.md)。

例如令 $U$ 在 $[0,1]$ 上均匀分布，$X_t=0$、$Y_t=1_{\{U=t\}}$。每个固定 $t$ 都有 $X_t=Y_t$ 几乎必然，但每条 $Y$ 路径都在 $U$ 处取值 $1$，因此不满足不可区分性。它们甚至具有相同的所有有限维分布。

若 $E$ 是可分度量空间，两个互为修改的过程在同一概率为一的可测集合上路径右连续，且指标集为 $[0,\infty)$，则两者不可区分。[^1]

> [!proof]- 证明
> 对所有非负有理数 $q$ 的等式 $X_q=Y_q$ 取可数交，再与假设中使两过程路径右连续的满测集取交，仍得概率 $1$ 的事件。在该事件上，任取 $t$，选有理数 $q_n\downarrow t$，由右连续性得 $X_t=\lim_nX_{q_n}=\lim_nY_{q_n}=Y_t$。

**注**：有限维分布相同只比较分布，互为修改还要求在同一概率空间上逐时几乎必然相等。这两种说法不能互换。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 7、23、42、54 页，Definitions 1.5、2.6–2.8、3.2 及 càdlàg 的定义。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 3、9、22 页，Definitions 1.5、2.6–2.8、3.2。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§1.1.7，第 19–20 页（stochastic processes），§1.4.2，第 67 页（modification），§2.9，第 139 页（càdlàg 与 càglàd）。
