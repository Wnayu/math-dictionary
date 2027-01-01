---
title: "大偏差（Large deviations）"
aliases: ["大偏差", "Large deviations", "大偏差原理", "Large deviation principle", "速率函数", "Rate function", "Cramér定理"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



大偏差（large deviations）研究概率在对数尺度上的渐近行为。例如，当阈值 $a$ 严格大于共同的期望时，样本均值超过 $a$ 的概率在适当条件下按指数速率趋于零。[^1]

## 大偏差原理与速率函数

设 $Z_n$ 为取值于拓扑空间 $S$ 的 Borel 可测随机元素，$a_n\to\infty$ 为正数列。若下半连续函数 $I:S\to[0,\infty]$ 满足：对任意开集 $G$ 和闭集 $F$，
$$
\liminf_n\frac1{a_n}\log P(Z_n\in G)\ge-\inf_{x\in G}I(x),
\qquad
\limsup_n\frac1{a_n}\log P(Z_n\in F)\le-\inf_{x\in F}I(x),
$$
则称 $Z_n$ 以速度 $a_n$、速率函数（rate function）$I$ 满足大偏差原理（large deviation principle）。约定 $\log0=-\infty$、$\inf\varnothing=\infty$。若 $\{x:I(x)\le c\}$ 对每个有限 $c$ 都紧，称 $I$ 为好速率函数（good rate function）。这里的下半连续性指每个集合 $\{x:I(x)\le c\}$ 均为闭集。[^3][^4]

## Cramér 定理与样本均值的右尾概率

设 $X_k$ 独立同分布，且不存在常数 $c$ 使 $P(X_1=c)=1$（即非退化）。记 $S_n=\sum_{k=1}^nX_k$，并假设 $M(t)=\mathbb Ee^{tX_1}<\infty$ 对所有 $t\in\mathbb R$ 成立。记 $K(t)=\log M(t)$、$\mu=\mathbb EX_1$，
$$
I(x)=\sup_{t\in\mathbb R}\{tx-K(t)\}.
$$
对 $\mu<a<\operatorname{ess\,sup}X_1$，有
$$
\lim_{n\to\infty}\frac1n\log P\left(\frac1n\sum_{k\le n}X_k\ge a\right)=-I(a).
$$
这里 $\operatorname{ess\,sup}X_1=\inf\{b:P(X_1\le b)=1\}$，允许取 $+\infty$。以上假设足以保证下面的最优化问题存在有限的解。Durrett 的 Theorem 2.7.7 允许矩母函数只在较小的区间内有限，并假定存在内点 $t_a$ 使 $K^\prime(t_a)=a$。[^1][^2]

> [!proof]- 证明
> 对 $t>0$，将 [Markov 不等式（Markov inequality）](Markov-inequality.md) 用于 $e^{tS_n}$，得到 $P(S_n\ge na)\le\exp\{-n(ta-K(t))\}$。设 $P$ 为 $X_1$ 的分布，令 $Q_t(dx)=e^{tx-K(t)}P(dx)$。由于各阶指数矩有限，可在积分号下求导，得到 $K^\prime(t)=\mathbb E_{Q_t}X$ 及 $K^{\prime\prime}(t)=\operatorname{Var}_{Q_t}(X)>0$，其中 $X(x)=x$。严格不等号来自分布非退化。
>
> 设 $a<c<\operatorname{ess\,sup}X_1$。对 $t>0$，$K(t)\ge tc+\log P(X\ge c)$。凸性给出 $K^\prime(t)\ge K(t)/t$，故充分大的 $t$ 满足 $K^\prime(t)>a$。又 $K^\prime(0)=\mu<a$，所以存在唯一的 $t_a>0$ 使 $K^\prime(t_a)=a$。于是 $I(a)=at_a-K(t_a)$，得到上界。
>
> 对任意 $a<b<\operatorname{ess\,sup}X_1$，同理可取 $t_b>0$ 使 $K^\prime(t_b)=b$。在 $Q_{t_b}^{\otimes n}$ 下各坐标独立同分布且均值为 $b$。若 $0<\varepsilon<b-a$，利用密度比 $dP^{\otimes n}/dQ_{t_b}^{\otimes n}=\exp(-t_b S_n+nK(t_b))$ 得到
> $$
> \begin{aligned}
> P(S_n/n\ge a)
> &\ge P(|S_n/n-b|<\varepsilon)\\
> &\ge e^{-n[t_b(b+\varepsilon)-K(t_b)]}
> Q_{t_b}^{\otimes n}(|S_n/n-b|<\varepsilon).
> \end{aligned}
> $$
> [弱大数定律（Weak law of large numbers）](Weak-law-of-large-numbers.md)使最后的概率趋于 $1$。先取对数、除以 $n$，令 $n\to\infty$ 取下极限，再令 $\varepsilon\downarrow0$、$b\downarrow a$，利用 $t_b\to t_a$ 得所需下界。

## Bernoulli 分布的速率函数

若 $X_k\sim\operatorname{Bernoulli}(p)$、$0<p<1$，则对 $0<x<1$，由 $K(t)=\log(1-p+pe^t)$ 解得 $K^\prime(t)=x$ 的解 $t=\log[x(1-p)/(p(1-x))]$，代入即得
$$
I(x)=x\log\frac xp+(1-x)\log\frac{1-x}{1-p}.
$$
函数 $I$ 在 $x=p$ 取最小值零。当 $p<x<1$ 时，$-n^{-1}\log P(S_n/n\ge x)\to I(x)$。任意有限 $n$ 下，[Hoeffding 不等式（Hoeffding inequality）](Hoeffding-inequality.md) 还给出 $P(S_n/n\ge x)\le \exp[-2n(x-p)^2]$。

## 例：Bernoulli 试验全部成功

对成功率 $0<p<1$ 的独立Bernoulli试验，$\bar X_n=1$ 意味着连续 $n$ 次全部成功，概率为 $p^n$。因此 $-n^{-1}\log P(\bar X_n=1)=\log(1/p)$。这与Bernoulli速率函数在端点 $1$ 的连续延拓完全一致。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.7，第 105–108 页，式 (2.7.2) 与 Theorem 2.7.7（指数上界和单侧极限）。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§11.6，第 219–220 页，Definition 11.6.1（conjugate distribution）、Theorem 11.6.1（均值为零时的严格右尾）。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，§14.4，第 208–209 页（large deviation principle、rate function、good rate function）。书中使用速度 $n$，这里对 Borel 可测随机元素写出一般速度。

[^4]: Thomas Leblé、Sylvia Serfaty，[*Large Deviation Principle for Empirical Fields of Log and Riesz Gases*](https://math.nyu.edu/~serfaty/LdPFevrier-ams.pdf#page=6)，第 6 页（speed、good rate function，度量空间表述）。
