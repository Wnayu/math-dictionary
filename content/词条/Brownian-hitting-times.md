---
title: "Brownian 首达时刻（Brownian hitting times）"
aliases: ["Brownian 首达时刻", "Brownian hitting times", "Brownian首达时间", "Brownian首次通过时间", "First-passage time"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



从 $0$ 出发的一维标准[Brownian 运动（Brownian motion）](Brownian-motion.md) $B$ 首次达到水平 $a$ 的时刻（hitting time，亦称 first passage time）是 $T_a=\inf\{t\ge0:B_t=a\}$，约定 $\inf\varnothing=\infty$。对 $a>0$，路径连续性还给出 $T_a=\inf\{t\ge0:B_t\ge a\}$。[^2][^4]

## 首达时刻的分布

设 $a>0$。由[反射原理（Reflection principle）](Reflection-principle.md)，对 $t>0$ 有
$$
P(T_a\le t)=2\bigl(1-\Phi(a/\sqrt t)\bigr),\qquad t>0.
$$
其中 $\Phi$ 是[标准正态分布（Standard normal distribution）](Common-probability-distributions.md)的分布函数。当 $t\to\infty$ 时右侧趋于 $1$，所以 $T_a<\infty$ 几乎必然。对 $t$ 求导，得到 $t>0$ 时的密度[^1]
$$
f_{T_a}(t)=\frac{a}{\sqrt{2\pi}t^{3/2}}\exp\left(-\frac{a^2}{2t}\right).
$$
等价地，$T_a$ 与 $a^2/Z^2$ 同分布，其中 $Z\sim N(0,1)$，因为 $P(a^2/Z^2\le t)=P(|Z|\ge a/\sqrt t)$。[^1]

## 中位数与期望

令分布函数等于 $1/2$，得到中位数 $a^2/[\Phi^{-1}(3/4)]^2$。另一方面，$\Phi'(0)=1/\sqrt{2\pi}$，从而
$$
P(T_a>t)=2\Phi(a/\sqrt t)-1\sim a\sqrt{2/\pi}\,t^{-1/2}\qquad(t\to\infty).
$$
由 $\mathbb ET_a=\int_0^\infty P(T_a>t)\,dt$ 得 $\mathbb ET_a=\infty$。

## Laplace 变换

对 $\lambda\ge0$，
$$
\mathbb E e^{-\lambda T_a}=e^{-a\sqrt{2\lambda}}.
$$

> [!proof]- 证明
> 当 $\lambda>0$，取 $\theta=\sqrt{2\lambda}>0$。由 独立正态增量的矩母函数，$M_t=\exp(\theta B_t-\theta^2t/2)$ 是从 $1$ 出发的鞅。先只在有界停时 $t\wedge T_a$ 使用[可选停止定理（Optional stopping theorem）](Optional-stopping-theorem.md)，得到
> $$
> \mathbb E M_{t\wedge T_a}=1.
> $$
> 在 $T_a$ 以前 $B_s<a$，在 $T_a$ 处由连续性有 $B_{T_a}=a$，所以对所有 $t$，
> $$
> 0\le M_{t\wedge T_a}
> =\exp\!\left(\theta B_{t\wedge T_a}-\frac{\theta^2}{2}(t\wedge T_a)\right)
> \le e^{\theta a}.
> $$
> 前面的首达分布已给出 $T_a<\infty$ 几乎必然，因此 $M_{t\wedge T_a}\to e^{\theta a-\theta^2T_a/2}$ 几乎必然。上述确定常数提供可积控制，由支配收敛，
> $$
> 1=e^{\theta a}\mathbb E e^{-\theta^2T_a/2},\qquad
> \mathbb E e^{-\lambda T_a}=e^{-\theta a}=e^{-a\sqrt{2\lambda}}.
> $$
> $\lambda=0$ 时，$T_a$ 的几乎必然有限性直接给出两边均为 $1$。[^3]

## 有限区间的首次退出时刻

以下 $a<b$ 为任意有限实数。设 $P_x$ 表示从 $x\in(a,b)$ 出发的 Brownian 运动的概率律，$\tau=\inf\{t\ge0:B_t\notin(a,b)\}$。则[^2]
$$
P_x(B_\tau=b)=\frac{x-a}{b-a},\qquad
\mathbb E_x\tau=(x-a)(b-x).
$$

> [!proof]- 证明
> 记 $K=\max\{|a|,|b|\}$。由路径连续性，$|B_{t\wedge\tau}|\le K$。先对二次鞅 $B_t^2-t$ 在有界停时 $t\wedge\tau$ 使用停止定理：
> $$
> \mathbb E_x(t\wedge\tau)
> =\mathbb E_x B_{t\wedge\tau}^{2}-x^2\le K^2-x^2.
> $$
> 令 $t\uparrow\infty$，单调收敛给出 $\mathbb E_x\tau\le K^2-x^2<\infty$，从而 $\tau<\infty$ 几乎必然。
>
> 连续性给出 $B_\tau\in\{a,b\}$。线性鞅的有界停止等式为 $\mathbb E_x B_{t\wedge\tau}=x$；用界 $K$ 作支配收敛，得到 $\mathbb E_x B_\tau=x$。设 $p=P_x(B_\tau=b)$，则
> $$
> x=a(1-p)+bp,\qquad p=\frac{x-a}{b-a}.
> $$
> 最后，在二次鞅的等式中，对平方项用界 $K^2$ 作支配收敛，对时间项用单调收敛，得到
> $$
> \begin{aligned}
> \mathbb E_x\tau
> &=\mathbb E_x B_\tau^2-x^2
> =a^2\frac{b-x}{b-a}+b^2\frac{x-a}{b-a}-x^2\\
> &=x(a+b)-ab-x^2=(x-a)(b-x).
> \end{aligned}
> $$
> 平移过程 $B-x$ 也可把一般初值归约为从 $0$ 出发的同一计算。[^3]

对单边首达时刻 $T_a$，$B_{t\wedge T_a}$ 只有上界 $a$。如果这些随机变量一致可积，就会有 $0=\lim_{t\to\infty}E B_{t\wedge T_a}=E B_{T_a}=a$，与 $a>0$ 矛盾。有限区间退出时则有双边界。若要描述达到该水平以后的增量，可用[强 Markov 性（Strong Markov property）](Strong-Markov-property.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 35–37 页，Theorem 2.21、Corollary 2.22。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§7.4，第 372–373 页，式 (7.4.1)、(7.4.3)–(7.4.4)。§7.5，第 376–377 页，Theorems 7.5.3、7.5.5（书中的期望公式取 $x=0$，上文作了平移）。

[^3]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 124–125 页，Example 5.42 及其后的指数鞅计算。

[^4]: University of Chicago，STAT 253/317，[Lecture 22, Hitting Times (First Passage Times)](https://www.stat.uchicago.edu/~yibi/teaching/stat317/2021/Lectures/Lecture22.pdf#page=12)，第 12 页（术语）。
