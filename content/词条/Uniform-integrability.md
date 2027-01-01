---
title: "一致可积（Uniform integrability）"
aliases:
  - "一致可积"
  - "一致可积性"
  - "Uniform integrability"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



函数族的一致可积性（uniform integrability）在这里按 Durrett 和 Bass 的定义使用。给定任意正数，可以选取同一个 $M$，使每个函数在其绝对值超过 $M$ 的集合上的绝对值积分都小于这个数。[^1][^3]

## 定义

设 $(X,\mathcal A,\mu)$ 是测度空间，$\mathcal F$ 是 $L^1(\mu)$ 中的非空函数族。对 $f\in\mathcal F$ 记 $\|f\|_1=\int_X|f|\,d\mu$，见[Lebesgue 空间（Lp space）](Lp-space.md)。称 $\mathcal F$ 一致可积（uniformly integrable），若
$$
\lim_{M\to\infty}\sup_{f\in\mathcal F}
\int_{\{|f|>M\}}|f|\,d\mu=0.
$$
当 $\mu=P$ 为概率测度时，上式的积分等于 $E(|f|\mathbf1_{\{|f|>M\}})$。以下省略 $d\mu$ 时仍对同一测度积分。

## 一致可积与积分的一致绝对连续性

若 $\mu(X)<\infty$，则上述定义等价于以下两个条件同时成立。[^1]

1. $\mathcal F$ 在 $L^1$ 中有界，即 $\sup_{f\in\mathcal F}\|f\|_1<\infty$。
2. 对任意 $\varepsilon>0$ 存在 $\delta>0$，使得对每个 $E\in\mathcal A$，只要 $\mu(E)<\delta$ 就有 $\sup_{f\in\mathcal F}\int_E |f|\,d\mu<\varepsilon$。

第二个条件称为积分的一致绝对连续性（uniform absolute continuity），这里对非负函数族 $\{|f|:f\in\mathcal F\}$ 使用 Bass 习题 7.21 的表述。[^1]

> [!proof]- 证明
> 对任意 $E$，$\int_E|f|\le M\mu(E)+\int_{\{|f|>M\}}|f|$。取 $M>0$ 使第二项的上确界小于 $\varepsilon/2$，再取 $\delta=\varepsilon/(2M)$，得到条件 2。取 $E=X$ 并利用 $\mu(X)<\infty$ 得条件 1。
>
> 反之，设范数上界为 $C$。有 $\mu\{|f|>M\}\le C/M$，故只须取 $M>C/\delta$ 并在条件 2 中取 $E=\{|f|>M\}$。

Folland 习题 11 把条件 $\left|\int_E f\,d\mu\right|<\varepsilon$ 对全族一致成立称为 uniformly integrable。[^4] 在非负函数情形，这就是条件 2。Tao 习题 1.1.11 和笔记习题 1.33 讨论单个可积函数在小测度集合上的绝对值积分。[^2][^5]

> [!proof]- 为什么 Folland 的写法也适用于一般复值函数
> 给定 $\varepsilon>0$，按 Folland 的条件对 $\varepsilon/8$ 选择 $\delta$。当 $\mu(E)<\delta$ 时，将 $E$ 依 $\operatorname{Re} f$ 的正负分成两部分，分别用积分的实部估计，得 $\int_E|\operatorname{Re} f|<\varepsilon/4$。对虚部同理。于是 $\int_E|f|<\varepsilon/2$ 对全族成立。反向直接由积分三角不等式得到。

**注**：只要求条件 2 未必能推出条件 1。在单点概率空间上，常函数族 $f_n=n$（$n\ge1$） 满足条件 2，因为测度小于 $1$ 的集合只有空集，但 $\|f_n\|_1=n$。

## 例：一致可积但没有共同可积控制函数

在配备 Lebesgue 测度的 $(0,1]$ 上，令 $E_n=(2^{-n},2^{1-n}]$、$f_n=(2^n/n)\mathbf1_{E_n}$，$n\ge1$。给定 $\varepsilon>0$，取正整数 $N$ 使 $1/N<\varepsilon$。对 $n\ge N$，有 $\|f_n\|_1=1/n\le1/N$。取 $M$ 大于前 $N$ 项的最大值，前 $N$ 项的尾积分均为零，故该族一致可积。另一方面，$E_n$ 两两不交，任何满足 $g\ge |f_n|$ 几乎处处且对所有 $n$ 成立的非负函数都满足 $\int g\ge\sum_{n\ge1}1/n=\infty$。

## 可积函数控制与 Lᵖ 有界性

若 $|f|\le g\in L^1$ 对每个 $f\in\mathcal F$ 几乎处处成立，则 $\int_{\{|f|>M\}}|f|\le\int_{\{g>M\}}g\to0$，故该族一致可积。若对某个 $1<p<\infty$ 有 $\sup_{f\in\mathcal F}\int|f|^p<\infty$，则
$$
\int_{\{|f|>M\}}|f|\le M^{1-p}\int|f|^p,
$$
亦得一致可积。[^1][^3]

Durrett 定理 4.6.2 给出更一般的充分条件。设 $\phi:[0,\infty)\to[0,\infty)$ 可测，$\phi(t)/t\to\infty$。若 $\sup_{f\in\mathcal F}\int\phi(|f|)\,d\mu<\infty$，则该族一致可积。原书在概率空间上叙述。[^3]

> [!proof]- 证明
> 当 $M$ 足够大时，令 $c_M=\sup_{t>M} t/\phi(t)$，则 $c_M\to0$。在 $\{|f|>M\}$ 上有 $|f|\le c_M\phi(|f|)$，积分取上确界即得。

另一个例子是 Durrett 定理 4.6.1。若 $Y$ 为概率空间上的可积随机变量，则所有子 $\sigma$-代数 $\mathcal G$ 对应的[条件期望（Conditional expectation）](Conditional-expectation.md) $E(Y\mid\mathcal G)$ 构成一致可积族。[^3]

> [!proof]- 证明
> 设 $Z=E(Y\mid\mathcal G)$，$A=\{|Z|>M\}\in\mathcal G$。由 $|Z|\le E(|Y|\mid\mathcal G)$，有 $P(A)\le E|Y|/M$，且 $\int_A |Z|\,dP\le\int_A |Y|\,dP$。由于 $Y$ 可积，后一个积分随 $P(A)\to0$ 一致趋零，结论得证。

只假定在 $L^1$ 中有界则不够。在 $[0,1]$ 上取 $f_n=n\mathbf1_{(0,1/n)}$，则 $\|f_n\|_1=1$，且每当 $n>M$ 时 $\int_{\{|f_n|>M\}} |f_n|=1$。

## 无穷远处的一致可积性

Tao 在例 1.9.8 及其后讨论无穷远处的一致可积性（uniform integrability at spatial infinity）。[^5] 书中先给出 $\ell^p$ 上的条件。对于 $\mathbb R^d$ 上的 Lebesgue 测度 $m_d$ 和 $\mathcal F\subset L^1(m_d)$，相应的 $p=1$ 条件为
$$
\lim_{R\to\infty}\sup_{f\in\mathcal F}
\int_{\{|x|>R\}}|f(x)|\,dm_d(x)=0.
$$
即对任意 $\varepsilon>0$，可以取同一个半径 $R$，使所有函数在球外的绝对值积分都小于 $\varepsilon$。例如在 $\mathbb R$ 上，$f_n=\mathbf1_{(n,n+1)}$ 对 $M\ge1$ 的尾积分都等于零，但每个固定 $R$ 都有 $\sup_n\int_{\{|x|>R\}} |f_n(x)|\,dx=1$。关于一般测度空间上的相应条件，见[Vitali 收敛定理（Vitali convergence theorem）](Vitali-convergence-theorem.md)。

## 相关词条

[可积函数（Integrable function）](Integrable-function.md) · [控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md) · [Markov不等式（Markov inequality）](Markov-inequality.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§7.5，第 66–67 页，Exercises 7.21、7.24。

[^2]: 个人笔记，*Notes on Real Analysis*，第 17 页，Exercise 1.33。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.6，第 244–245 页，一致可积的定义、Theorems 4.6.1–4.6.2。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.2，第 92 页，Exercise 11。

[^5]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，第 12 页，Exercise 1.1.11 及第 135 页，Example 1.9.8 与其后的讨论。
