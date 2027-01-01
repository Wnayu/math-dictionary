---
title: "具有密度的测度（Measure with density）"
aliases: ["Measure with density", "具有密度的测度", "关于给定测度的密度"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



若对每个可测集 $E$ 都有 $\nu(E)=\int_Ew\,d\mu$，其中 $w$ 为非负可测函数，则称 $\nu$ 关于 $\mu$ 具有密度 $w$（measure with density $w$ with respect to $\mu$）。[^4] Terence Tao 将这样得到的测度写成 $m_f$，记为 $dm_f=f\,dm$。原稿式 (1.5) 右端印作 $d\mu$，按前文固定的 $m$ 和式 (1.6)，此处写成 $m_f(E)=\int_E f\,dm$。[^3]

## 定义

设 $(X,\mathcal A,\mu)$ 为测度空间，$w:X\to[0,\infty]$ 可测。以 $w$ 为密度的测度记作 $w\mu$，即
$$
(w\mu)(E):=\int_Ew\,d\mu,\qquad E\in\mathcal A.
$$
记 $\nu=w\mu$，上述等式也写成 $d\nu=w\,d\mu$。若把密度记为 $f$，则 $(f\mu)(E)=\int_Ef\,d\mu$。个人笔记中的 $m_f$ 表示同一构造。[^2]

对任意非负可测函数 $g$，有[^3]
$$
\int g\,d\nu=\int gw\,d\mu.
$$
对实值或复值可测函数 $g$，若 $\int |g|w\,d\mu<\infty$，同一公式成立。非负积分中采用 $0\cdot\infty=0$。Bass 习题 7.27 在密度可积的情形下给出这一结论。[^1]

> [!proof]- 证明
> 按个人笔记 Exercise 1.36 的顺序，先检查集合函数，再推广积分公式。[^2] 记 $\nu=w\mu$，$1_E$ 为[指示函数（indicator function）](Measurable-function.md)。显然 $\nu(\varnothing)=0$。若 $E_n$ 两两不交，则
> $$
> w1_{\cup_nE_n}=\lim_{N\to\infty}w\sum_{n=1}^N1_{E_n},
> \qquad
> \nu\!\left(\bigcup_nE_n\right)
> =\lim_{N\to\infty}\sum_{n=1}^N\int_{E_n}w\,d\mu
> =\sum_n\nu(E_n),
> $$
> 其中使用非负积分的有限可加性及[单调收敛定理（monotone convergence theorem）](Monotone-convergence-theorem.md)，包括 $w$ 可能为无穷的情况。
>
> 对 $g=1_E$，这个等式就是 $\nu$ 的定义；对非负[简单函数（simple function）](Simple-function.md) $s=\sum_{j=1}^ka_j1_{A_j}$，线性性给出
> $$
> \int s\,d\nu=\sum_{j=1}^ka_j\nu(A_j)
> =\sum_{j=1}^ka_j\int_{A_j}w\,d\mu=\int sw\,d\mu.
> $$
> 给定非负可测 $g$，取非负简单函数 $s_n\uparrow g$。按 $0\cdot\infty=0$ 的约定，仍有 $s_nw\uparrow gw$；对两种测度分别应用单调收敛，得到 $\int g\,d\nu=\int gw\,d\mu$。
>
> 将此公式用于 $|g|$，可得 $\int|g|\,d\nu=\int|g|w\,d\mu$。此值有限时，对实值 $g$ 分解正负部，对复值 $g$ 再处理实虚部，便得到相应公式；每一次相减的两项积分均有限。

**注**：记号 $f\mu$ 也用于有符号或复值权函数，但须先保证积分有定义。实值 $f$ 的[正部与负部（positive and negative parts）](Measurable-function.md)为 $f^+=\max(f,0)$、$f^-=\max(-f,0)$；若 $\int f^+\,d\mu$ 与 $\int f^-\,d\mu$ 至少一个有限，则
$$
(f\mu)(E)=\int_Ef^+\,d\mu-\int_Ef^-\,d\mu
$$
定义[有符号测度（Signed measure）](Signed-measure.md)。若 $f$ 为复值，要求 $\int|f|\,d\mu<\infty$，即 $f\in L^1(\mu)$，这时 $f\mu$ 是有限[复测度（Complex measure）](Complex-measure.md)。这里的可积性与 $L^1$ 记号见[可积函数（Integrable function）](Integrable-function.md)及[Lebesgue 空间（Lp space）](Lp-space.md)。两种延伸都不能把未定义的 $\infty-\infty$ 当作测度值。[^5]

## 两测度有相同零集的条件

由定义可知 $\mu(E)=0$ 蕴含 $\nu(E)=0$。反向蕴含对所有 $E$ 都成立，当且仅当 $w>0$ 在 $\mu$-几乎处处成立。

> [!proof]- 证明
> 若两者零集相同，取 $E=\{w=0\}$ 即知 $\mu(E)=0$。反之，若 $\nu(E)=0$，则每个 $n\ge1$ 都满足 $\mu(E\cap\{w\ge1/n\})\le n\nu(E)=0$。取可数并并加上 $E\cap\{w=0\}$，就得 $\mu(E)=0$。

例如在 $[-1,1]$ 上取 $d\nu=x^2\,dx$。虽然密度在原点为零，但单点是 Lebesgue 零集，故 $\nu$ 与 Lebesgue 测度有相同的零集。若改为 $\mathbf1_{\{x>0\}}$，则 $[-1,0]$ 是 $\nu$ 的零集，Lebesgue 测度却是 $1$。

## 有限性与绝对连续性

对于上面非负密度的构造，恒有 $\nu\ll\mu$；符号 $\ll$ 表示[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)。若 $w\in L^1(\mu)$，则 $\nu$ 有限；若 $\mu$ 为 $\sigma$-有限且 $w<\infty$ 几乎处处，则 $\nu$ 为 $\sigma$-有限。具体地，取 $X=\bigcup_k E_k$，其中 $\mu(E_k)<\infty$。由于 $\nu(E_k\cap\{w\le n\})\le n\mu(E_k)$，这些交集连同 $\nu$-零集 $\{w=\infty\}$ 构成所需的覆盖。

例如 $w(x)=2x\mathbf1_{[0,1]}(x)$ 对 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)产生概率测度。反过来哪些测度具有密度，由 [Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)回答。另见[绝对连续测度（absolutely continuous measure）](Absolute-continuity-of-measures.md)与[随机变量的分布（Law of a random variable）](Law-of-a-random-variable.md)。

## 密度的几乎处处唯一性

设 $\mu$ 是 $\sigma$-有限测度，$f,g$ 是非负可测函数，允许取 $+\infty$。则 $f\mu=g\mu$ 当且仅当 $f=g$ 在 $\mu$-几乎处处成立。这是 Tao 习题 1.2.2。[^3]

> [!proof]- 证明
> 几乎处处相等时，各可测集上的积分相等。反过来，设 $f\mu=g\mu$。取 $\mu(E_k)<\infty$ 的可数覆盖。若 $\mu(\{f<g\})>0$，由有理数的稠密性及可数性，可取有理数 $0<a<b$ 和某个 $k$，使 $A=E_k\cap\{f\le a\}\cap\{g\ge b\}$ 满足 $0<\mu(A)<\infty$。于是
> $$
> \int_A f\,d\mu\le a\mu(A)<b\mu(A)\le\int_Ag\,d\mu,
> $$
> 这与假设矛盾。交换 $f,g$ 即得结论。

若 $\mu$ 在单点空间上赋全集以无穷大测度，则 $1\mu=2\mu$，而常函数 $1$ 与 $2$ 处处不同。可见不能无条件去掉上述有限性假设。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 67 页，Exercise 7.27（非负可积的密度）。

[^2]: 个人笔记，*Notes on Real Analysis*，第 18 页，式 (1.3)–(1.4)、Exercise 1.36。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2，第 14 页，式 (1.5)–(1.6)、Exercises 1.2.1–1.2.2。

[^4]: Universität Münster，*Theory of Measure and Integration*，[§12，式 (12.2)、Definition 12.1](https://www.uni-muenster.de/Stochastik/loewe/measure.pdf#page=70)，measure with density。

[^5]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.1，第 85–86 页，signed measures；§3.3，第 93–94 页，complex measures。
