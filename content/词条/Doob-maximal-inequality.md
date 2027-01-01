---
title: "Doob 最大不等式（Doob maximal inequality）"
aliases: ["Doob 最大不等式", "Doob maximal inequality", "Doob不等式", "Lp最大不等式"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Durrett 分别给出 Doob 不等式（Doob’s inequality）和 $L^p$ 最大不等式（$L^p$ maximum inequality）。前者估计最大值超过给定水平的概率，后者在 $1<p<\infty$ 时估计最大值的 $L^p$ 范数。[^1][^2]

## Doob 不等式

设 $(X_k)_{k=0}^n$ 是非负[下鞅（Submartingale）](Martingale.md)，$X_n^*=\max_{0\le k\le n}X_k$。对 $\lambda>0$，
$$
\lambda P(X_n^*\ge\lambda)
\le \mathbb E[X_n1_{\{X_n^*\ge\lambda\}}]
\le\mathbb EX_n.
$$
对一般下鞅，置 $X_n^*=\max_{0\le k\le n}X_k^+$，其中 $x^+=\max(x,0)$。此时令 $A=\{X_n^*\ge\lambda\}$，有 $\lambda P(A)\le \mathbb E[X_n\mathbf1_A]\le\mathbb E X_n^+$。第二个上界须取正部。[^1]

> [!proof]- 证明
> 令 $A_0=\{X_0\ge\lambda\}$，$k\ge1$ 时令 $A_k=\{X_0<\lambda,\ldots,X_{k-1}<\lambda,X_k\ge\lambda\}$。这些事件两两不交，$A_k\in\mathcal F_k$，其并为 $A=\{X_n^*\ge\lambda\}$。下鞅性质给出
> $$
> \lambda P(A_k)\le\mathbb E[X_k1_{A_k}]
> \le\mathbb E[X_n1_{A_k}].
> $$
> 对 $k$ 求和即得第一个不等式。第二个不等式用 $X_n\mathbf1_A\le X_n^+$，非负情形中 $X_n^+=X_n$。

## Lp 最大不等式

继续假设 $X$ 为非负下鞅。若 $1<p<\infty$ 且 $\mathbb EX_n^p<\infty$，则
$$
\|X_n^*\|_p\le\frac p{p-1}\|X_n\|_p.
$$
对一般下鞅，可将上述不等式用于下鞅 $X_k^+$。特别地，对 $L^p$ [鞅（Martingale）](Martingale.md) $M$，将 $X_k=|M_k|$ 代入可得
$$
\mathbb E\max_{k\le n}|M_k|^p
\le\left(\frac p{p-1}\right)^p\mathbb E|M_n|^p.
$$

> [!proof]- 证明
> 先将最大值截断在 $R$。以 $p\lambda^{p-2}$ 乘最大概率估计并在 $(0,R)$ 积分，用[层蛋糕公式（Layer-cake formula）](Layer-cake-formula.md)$\mathbb E Z^p=\int_0^\infty p\lambda^{p-1}P(Z\ge\lambda)\,d\lambda$（$Z\ge0$）及 Tonelli 定理得到
> $$
> \mathbb E(X_n^*\wedge R)^p
> \le\frac p{p-1}\mathbb E\bigl[X_n(X_n^*\wedge R)^{p-1}\bigr].
> $$
> [Hölder 不等式（Hölder inequality）](Holder-inequality.md)给出右侧不超过 $\frac p{p-1}\|X_n\|_p\|X_n^*\wedge R\|_p^{p-1}$。除去非零范数，再令 $R\uparrow\infty$ 即得结论。

对路径右连续的鞅，在 $\{kT/2^m:0\le k\le2^m\}$ 上应用估计，令 $m\to\infty$ 并用单调收敛，可把最大值换为 $\sup_{0\le t\le T}|M_t|$。每个网格都包含右端点 $T$。[^3]

当 $p=1$ 时，一般不存在与 $n$ 无关的常数 $C$ 使 $\mathbb E X_n^*\le C\mathbb E X_n$ 对所有非负鞅成立。[^1] 若加上对数矩条件，则可由第一个不等式导出下列估计
$$
\mathbb E X_n^*\le 1+2\mathbb E[X_n\log^+(2X_n)]
$$
（$u>0$ 时 $\log^+u=\max(\log u,0)$，取 $\log^+0=0$）。

> [!proof]- 上式的推导
> 在 $A=\{X_n^*\ge\lambda\}$ 上按 $X_n$ 是否小于 $\lambda/2$ 分开估计，得 $\lambda P(A)\le (\lambda/2)P(A)+\mathbb E[X_n\mathbf1_{\{2X_n\ge\lambda\}}]$。移项后除以 $\lambda/2$ 并对 $\lambda\in[1,\infty)$ 积分，再用 Tonelli 定理。在 $[0,1]$ 上则直接用 $P(A)\le1$。

## 例：Brownian 运动的最大值

设 $B$ 为标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)。先在 $[0,T]$ 的二进制网格上应用 $p=2$ 的不等式，得到网格最大绝对值的二阶矩至多为 $4\mathbb E B_T^2=4T$。再用路径连续性与单调收敛，就有 $\mathbb E[\sup_{0\le s\le T}|B_s|^2]\le4T$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.4，第 235–236 页，Theorems 4.4.2、4.4.4 及 Example 4.4.5。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 37–38 页，式 (2.23)、(2.26)。

[^3]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 53–54 页，Proposition 3.15(ii)（Doob’s inequality in Lp）。
