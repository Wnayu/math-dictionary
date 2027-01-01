---
title: "Skorohod 表示定理（Skorohod representation theorem）"
aliases: ["Skorohod 表示定理", "Skorohod representation theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Skorohod 表示定理（Skorokhod’s representation theorem）说明，若一列实随机变量依分布收敛，可在同一概率空间上选择分别与它们同分布的随机变量，使所选序列几乎必然收敛。原序列的联合分布不一定保留。[^1][^2]

## 实直线上的表示定理

若实值随机变量 $X_n\Rightarrow X$，则在概率空间 $((0,1),\mathcal B((0,1)),du)$ 上存在 $Y_n,Y$，使
$$
Y_n\stackrel d=X_n,\qquad Y\stackrel d=X,\qquad Y_n\to Y\quad\text{几乎必然}.
$$
$\stackrel d=$ 表示[同分布（Equality in distribution）](Law-of-a-random-variable.md)。 这里 $du$ 为 $(0,1)$ 上的 Lebesgue 概率测度。

> [!proof]- 证明
> 令 $F_n,F$ 为分布函数，取广义逆 $Q_n(u)=\inf\{x:F_n(x)\ge u\}$、$Q(u)=\inf\{x:F(x)\ge u\}$，$0<u<1$。由 $F_n$ 的单调性与右连续性，$Q_n(u)\le x$ 等价于 $u\le F_n(x)$。故 $Q_n(U)$ 具有所需分布，其中 $U(u)=u$。
>
> 在单调函数 $Q$ 的任意连续点 $u$，给定 $\varepsilon>0$，可在 $Q(u)-\varepsilon$ 与 $Q(u)$ 之间选取 $F$ 的连续点 $a$ 满足 $F(a)<u$，并在 $Q(u)$ 与 $Q(u)+\varepsilon$ 之间选取连续点 $b$ 满足 $F(b)>u$；后一选择若不可能，就意味着 $Q$ 在 $u$ 右侧有跳跃。由 $F_n(a)\to F(a)$、$F_n(b)\to F(b)$，充分大时 $a<Q_n(u)\le b$，故 $Q_n(u)\to Q(u)$。单调函数只有至多可数个不连续点，因此该收敛对 Lebesgue 几乎每个 $u$ 成立。

## 例：Bernoulli 分布的共同实现

若 $p_n\to p$ 且都在 $[0,1]$，取同一个 $U\sim U(0,1)$，令 $Y_n=\mathbf1_{\{U\le p_n\}}$、$Y=\mathbf1_{\{U\le p\}}$。除了零概率事件 $\{U=p\}$，所有充分大的 $n$ 都使两个指示变量相等。这个构造对每个 $n$ 都有 $P(Y_n=1)=p_n$，并且 $Y_n\to Y$ 几乎必然。

## 边缘分布与联合分布

即使原来的 $X_n$ 相互独立，构造的 $Y_n=Q_n(U)$ 一般也不独立。因而不能凭这个定理推断原样本序列几乎必然收敛，也不能据此推出原序列的联合分布。例如，若 $X_n$ 相互独立且均服从参数为 $1/2$ 的 Bernoulli 分布，由 [Borel–Cantelli 引理（Borel–Cantelli lemma）](Borel-Cantelli-lemma.md) 可知原序列几乎必然无穷多次取 $0$ 和 $1$。上例中取 $p_n=p=1/2$ 则 $Y_n=Y$ 恒成立。

## 可分度量空间上的表示定理

若 $X_n,X$ 取值于同一可分度量空间，$X_n\Rightarrow X$，也存在某个概率空间及上述同分布的 $Y_n,Y$，使 $Y_n\to Y$ 几乎必然成立。Kallenberg 的 Theorem 3.30 将其称为耦合（coupling）。[^3]

## 与 Brownian 运动停时表示的区别

若 $\mathbb EX=0$ 且 $\mathbb E X^2<\infty$，Durrett 的 Theorem 8.1.1 给出 [Brownian 运动（Brownian motion）](Brownian-motion.md) 的一个停时 $T$，使 $B_T\stackrel d=X$ 且 $\mathbb ET=\mathbb E X^2$。该书也称此结论为 Skorokhod’s representation theorem，用它证明 [Donsker 定理（Donsker theorem）](Donsker-theorem.md)。这里的对象是单个分布在停时的实现。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 118–119 页，Theorem 3.2.8。Brownian 运动的停时表示见 §8.1，第 389 页，Theorem 8.1.1。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，第 164 页，Theorem 9.2.2（Skorokhod’s representation theorem）。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 56 页，Theorem 3.30（coupling, Skorohod, Dudley）。
