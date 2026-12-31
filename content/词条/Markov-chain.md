---
title: "Markov 链（Markov chain）"
aliases: ["Markov 链", "Markov chain", "不可约链", "Irreducible chain", "沟通类", "Communicating class", "周期", "Period", "非周期", "Aperiodicity"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



离散时间 Markov 链（Markov chain）的转移规律由当前状态与时刻决定。Durrett 在 §5.1 先讨论可数状态空间，§5.2 给出一般可测空间的定义。此处取可数状态空间并配备幂集 $\sigma$-代数。[^1][^2]

## 离散时间的 Markov 性

设 $S$ 非空可数，$X_n$ 适应于[滤过（Filtration）](Filtration.md) $(\mathcal F_n)$。若存在[转移核（Transition kernel）](Transition-kernel.md) $p$，记 $p(x,y)=p(x,\{y\})$，使几乎必然有
$$
P(X_{n+1}=y\mid\mathcal F_n)=p(X_n,y)
\qquad(n\ge0,\ y\in S),
$$
则称 $X$ 为时间齐次 Markov 链（temporally homogeneous Markov chain）。默认滤过为 $\mathcal F_n=\sigma(X_0,\ldots,X_n)$。若改用可随 $n$ 改变的 $p_n(X_n,y)$，则为时间非齐次的表述（temporally inhomogeneous）。[^1]

给定初始分布 $\mu$，路径概率为
$$
P(X_0=x_0,\ldots,X_n=x_n)
=\mu(x_0)\prod_{k=1}^np(x_{k-1},x_k).
$$
用条件期望的塔性质逐次消去最后一个指标函数即得该式。$n$ 步转移为矩阵幂 $p^n$，见[Chapman–Kolmogorov 方程（Chapman–Kolmogorov equations）](Chapman-Kolmogorov-equations.md)。

## 例：两步转移概率与首次返回概率

取转移矩阵 $P=\left(\begin{smallmatrix}3/4&1/4\\1/2&1/2\end{smallmatrix}\right)$，按 $0,1$ 的顺序排列状态，从状态 $0$ 出发。两步后回到 $0$ 的概率为 $(3/4)^2+(1/4)(1/2)=11/16$，其中第一项对应两步都留在 $0$，第二项对应先去 $1$ 再返回。若问首次回返恰在第二步，只有第二项符合，故 $P_0(T_0=2)=1/8$，其中 $T_0=\inf\{n\ge1:X_n=0\}$。

## 沟通类、不可约性与周期

约定 $p^0(x,y)=\mathbf1_{\{x=y\}}$。若存在 $n\ge0$ 使 $p^n(x,y)>0$，称从 $x$ 可达 $y$，记 $x\to y$。称 $x$ 与 $y$ 沟通（communicate），记为 $x\leftrightarrow y$，若 $x\to y$ 且 $y\to x$。由转移矩阵的乘法公式可知这是等价关系，其等价类称为沟通类（communicating class）。全体状态属于同一沟通类的链称为不可约链（irreducible chain）。集合 $C$ 为闭集（closed set），指对每个 $x\in C$ 有 $p(x,C)=1$。[^1][^2]

记 $I_x=\{n\ge1:p^n(x,x)>0\}$。当 $I_x\ne\varnothing$ 时，定义周期（period）$d(x)=\gcd I_x$。若 $d(x)=1$，称 $x$ 非周期（aperiodic）。Durrett 第 312 页先对常返状态定义周期。上述写法也适用于有正概率返回的暂留状态。[^1][^2]

> [!proof]- 同一沟通类中各状态的周期相同
> 若 $x\ne y$ 且 $x\leftrightarrow y$，取 $r,s\ge1$ 使 $p^r(x,y)p^s(y,x)>0$。则 $r+s\in I_x$，对所有 $n\in I_y$ 还有 $r+n+s\in I_x$，故 $d(x)$ 整除 $n$。于是 $d(x)$ 整除 $d(y)$，交换 $x,y$ 即得相等。周期由可能的返回时刻的最大公约数定义，平均返回时间则为返回时间的期望。

## 例：周期为 2 的不可约链

状态 $\{0,1\}$ 上 $p(0,1)=p(1,0)=1$ 的链不可约、周期为 $2$。它有[平稳分布（Stationary distribution）](Stationary-distribution.md) $(1/2,1/2)$，但从确定状态出发的分布交替变化，所以平稳分布存在不能保证 $p^n(x,\cdot)$ 收敛。[^1]

常返分类、平稳性和收敛的详细结论分别见[常返与暂留（Recurrence and transience）](Recurrence-and-transience.md)、[平稳分布（Stationary distribution）](Stationary-distribution.md)、[Markov 链的收敛（Convergence of Markov chains）](Markov-chain-convergence.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 269、273、282、311–313 页，§5.1、Exercise 5.1.6、式 (5.2.1)、Theorem 5.3.3 前的定义、Example 5.6.2 及 Lemma 5.6.4。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 53、63、67、81、83–84 页，式 (3.1)、Definitions 3.25、3.40–3.41、3.83、Remark 3.86 与 Theorem 3.87。
