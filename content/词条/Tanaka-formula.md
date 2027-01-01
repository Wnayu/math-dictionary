---
title: "Tanaka 公式（Tanaka formula）"
aliases:
  - "Tanaka 公式"
  - "Tanaka formula"
type: theorem
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Tanaka 公式（Tanaka’s formula）描述绝对值、正部及负部作用于连续半鞅时的分解。绝对值在零点处不可微，公式中的附加项由局部时给出。[^1][^2]

## 定理

对实值连续[半鞅（semimartingale）](Semimartingale.md) $X$，固定 $a\in\mathbb R$，采用[右局部时（right local time）](Local-time.md) $L_t^a$ 及 $\operatorname{sgn}_{-}(x)=\mathbf1_{\{x>0\}}-\mathbf1_{\{x\le0\}}$，有
$$
|X_t-a|=|X_0-a|+\int_0^t\operatorname{sgn}_{-}(X_s-a)\,dX_s+L_t^a,
$$
$$
(X_t-a)^+=(X_0-a)^++\int_0^t\mathbf1_{\{X_s>a\}}\,dX_s+\tfrac12L_t^a,
$$
$$
(X_t-a)^-=(X_0-a)^--\int_0^t\mathbf1_{\{X_s\le a\}}\,dX_s+\tfrac12L_t^a.
$$
这里 $x^+=\max(x,0)$，$x^-=\max(-x,0)$。[^1]

> [!proof]- 证明
> 对实值凸函数 $f$，取非负光滑函数 $\rho$，支集紧含于 $(0,1)$ 且积分为 $1$。令 $f_n(x)=\int_0^1 f(x-u/n)\rho(u)\,du$，则 $f_n$ 光滑且凸，局部一致收敛到 $f$。由于从左侧取值，$f_n'(x)=\int_0^1 f'_-(x-u/n)\rho(u)\,du\to f'_-(x)$，其中 $f'_-$ 是左导数。各导数在固定紧集上一致有界。
>
> 设 $X=X_0+M+A$。先在 $\mathcal F_0$ 可测事件 $\{|X_0|\le k\}$ 上论证，并停止使 $|X|$、$[M]$ 和 $A$ 的总变差有界。由 [Itô 等距（Itô isometry）](Ito-isometry.md)与有限变差积分的支配收敛，$\int f_n'(X)\,dX\to\int f'_-(X)\,dX$ 依概率。由 [Itô 公式（Itô formula）](Ito-formula.md)，
> $$
> f_n(X_t)-f_n(X_0)-\int_0^t f_n'(X_s)dX_s=\tfrac12\int_0^t f_n''(X_s)d[X]_s
> $$
> 右端为递增过程。左端在每个固定时刻依概率收敛到 $A_t^f=f(X_t)-f(X_0)-\int_0^t f'_-(X_s)\,dX_s$。对任意两个有理时刻，递增不等式传到依概率极限。再取可数交并利用极限过程的连续性，可知 $A^f$ 递增。令 $k\to\infty$ 并解除停止即得所需分解。
> 取 $f(x)=|x-a|$，$f'_-=\operatorname{sgn}_{-}(x-a)$，把递增余项定义为 $L^a$，得到第一式。再用 $x^+=(|x|+x)/2$、$x^-=(|x|-x)/2$，分别相加相减，得到后两式；正负部的导数在 $x=a$ 处分别为 $0,-1$，所以两式中的严格与非严格不等号随之确定。

## Brownian 运动的绝对值

设 $B$ 为一维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，取 $a=0$，则
$$
|B_t|=\int_0^t\operatorname{sgn}_{-}(B_s)\,dB_s+L_t^0(B).
$$
由于 $\operatorname{sgn}_-^2(x)=1$，积分项的二次变差是 $t$，由 [Lévy 的 Brownian 运动刻画（Lévy characterization of Brownian motion）](Levy-characterization.md)可知这个积分过程也是 Brownian 运动。$L^0$ 只在 $B=0$ 时增长。[^2]

若用 $\mathbf1_{\{X_s\ge a\}}$ 代替 $\mathbf1_{\{X_s>a\}}$，积分之差为 $\int_0^t\mathbf1_{\{X_s=a\}}\,dX_s=(L_t^a-L_t^{a-})/2$。这一项对连续局部鞅为零，但对一般连续半鞅可能不为零，见[局部时（Local time）](Local-time.md)中 $X=|B|$ 的例子。

## Brownian 局部时的期望

对从零出发的标准布朗运动，符号过程有界，所以随机积分的期望为零。由 $B_t\sim N(0,t)$ 和绝对值公式，$\mathbb E L_t^0(B)=\mathbb E|B_t|=\sqrt{2t/\pi}$。局部时可以有严格正的均值，同时布朗运动恰好停在零点的时间长度几乎必然为零。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 236–239 页，Propositions 9.1–9.3，式 (9.5)–(9.8)。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.4.7，第 278 页，Proposition 4.4.31 后关于一维标准 Brownian 运动的 Tanaka’s formula 及 Exercise 4.4.32。一般连续半鞅的证明采用 Le Gall 的左导数约定。
