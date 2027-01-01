---
title: "积分号下求导（Differentiation under the integral sign）"
aliases:
  - "积分号下求导"
  - "Differentiation under the integral sign"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



积分号下求导（differentiation under the integral sign）是将含参数积分的导数写成偏导数的积分。以下是 Folland 定理 2.27(b) 的局部形式。[^1] 术语也见 Terence Tao 习题 1.12.23 的提示。[^2]

## 定理

在测度空间 $(X,\mathcal A,\mu)$ 上，设 $I\subseteq\mathbb R$ 是开区间，$f:X\times I\to\mathbb R$。假设对每个 $t\in I$，$f(\cdot,t)$ 可测且可积；对几乎所有 $x$，$t\mapsto f(x,t)$ 在 $I$ 上可微。若对每个紧区间 $J\subset I$ 存在 $g_J\in L^1(\mu)$ 及可测零集 $N_J$，使对每个 $x\notin N_J$ 和所有 $t\in J$ 都有
$$
|\partial_t f(x,t)|\le g_J(x)\qquad(t\in J),
$$
这里 $\partial_t f$ 表示仅对参数 $t$ 求[偏导数（Partial derivative）](Change-of-variables.md)，即极限 $\lim_{h\to0}[f(x,t+h)-f(x,t)]/h$，$f(\cdot,t)$ 表示固定 $t$ 后作为 $x$ 的函数；$L^1(\mu)$ 为 [Lp 空间（Lp space）](Lp-space.md)中的可积函数空间。在这些假设下，$F(t)=\int_Xf(x,t)d\mu(x)$ 可微，且
$$
F'(t)=\int_X\partial_t f(x,t)\,d\mu(x).
$$
原定理在有界闭区间上陈述，假定偏导数存在且估计处处成立。这里在各紧区间上使用该结论，并允许删去与区间内的参数无关的零集。复值函数可分别处理实部和虚部。[^1]

> [!proof]- 用控制收敛定理证明
> 固定 $t_0\in I$，取内部含 $t_0$ 的紧区间 $J\subset I$。在 $N_J$ 与不满足可微性假设的例外零集之外，固定 $x$，对任意 $t\in J\setminus\{t_0\}$ 应用中值定理，存在介于 $t,t_0$ 之间的 $\xi$，使 $f(x,t)-f(x,t_0)=(t-t_0)\partial_t f(x,\xi)$。于是
> $$
> \left|\frac{f(x,t)-f(x,t_0)}{t-t_0}\right|\le g_J(x).
> $$
> 取任意 $t_k\in J\setminus\{t_0\}$ 使 $t_k\to t_0$。差商关于 $x$ 可测，在共同例外集之外逐点趋于 $\partial_t f(x,t_0)$。将差商在该零集上改为零，即得到一个处处有极限的可测函数列，极限给出偏导数的可测版本。由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)，差商的积分趋于偏导数的积分。由于对任意这样的序列都成立，结论得证。

## 反例：每个参数处的偏导数可积仍不充分

在 $0<x<1$、$-1<t<1$ 上，先取 $f(x,t)=\operatorname{sgn}(t)\mathbf1_{\{x<|t|\}}$，其中 $\operatorname{sgn}(0)=0$。对每个固定的 $x>0$，函数在 $t=0$ 附近恒为零，但 $F(t)=\int_0^1 f(x,t)\,dx=t$。零点处的差商为 $|t|^{-1}\mathbf1_{\{x<|t|\}}$，它逐点趋于零，积分却恒为 $1$。这个例子在 $t=\pm x$ 处还不连续。

可以让被积函数对所有参数都连续可微。令
$$
\phi(u)=
\begin{cases}
30u^2(1-u)^2,&0<u<1,\\
0,&\text{其他情形},
\end{cases}
\qquad
f(x,t)=
\begin{cases}
\operatorname{sgn}(t)\phi(x/|t|),&t\ne0,\\
0,&t=0.
\end{cases}
$$
则对每个 $t$ 都有 $\partial_t f(\cdot,t)\in L^1(0,1)$，但 $F^\prime(0)=1$，而 $\int_0^1\partial_t f(x,0)\,dx=0$。

> [!proof]- 验证
> $\phi$ 在两端的函数值与一阶导数均为零，故 $\phi\in C^1(\mathbb R)$，且 $\int_0^1\phi(u)\,du=30(1/3-1/2+1/5)=1$。对每个固定的 $x>0$，当 $|t|<x$ 时 $f(x,t)=0$，故 $\partial_t f(x,0)=0$。当 $t\ne0$ 时，偏导数为 $-x|t|^{-2}\phi^\prime(x/|t|)$，其绝对值积分为 $\int_0^1u|\phi^\prime(u)|\,du<\infty$。
>
> 另一方面，令 $u=x/|t|$，得 $F(t)=t\int_0^1\phi(u)\,du=t$。因而不存在对 $0$ 的某个邻域内所有 $t$ 同时成立的可积控制函数，否则上面的定理将给出 $F^\prime(0)=0$。

## 含参数积分的连续性

在各个 $f(\cdot,t)$ 可测的假设下，如果 $f(x,t)\to f(x,t_0)$ 几乎处处，且 $t_0$ 附近有 $|f(x,t)|\le g(x)\in L^1$，则 $F(t)\to F(t_0)$。连续性控制的是函数，求导控制的是导数或差商，二者条件不同。[^1]

## 例：指数函数的积分与 Fourier 变换

以下 $dx$ 表示对实直线 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)积分。$F(t)=\int_0^\infty e^{-tx}dx$，$t>0$。固定 $t_0>0$，在 $[t_0/2,3t_0/2]$ 上，导数绝对值被 $xe^{-t_0x/2}$ 控制，该函数可积。因此 $F'(t)=-\int_0^\infty xe^{-tx}dx=-t^{-2}$。

Tao 习题 1.12.23 考虑 Fourier 变换（Fourier transform）。设 $u,x_j u\in L^1(\mathbb R^d)$，$1\le j\le d$。采用书中式 (1.105) 的规范化，[^2]
$$
\widehat u(\xi)=\int_{\mathbb R^d}u(x)e^{-2\pi i\xi\cdot x}\,dx,
\qquad
\frac{\partial}{\partial\xi_j}\widehat u(\xi)=-2\pi i\,\widehat{x_j u}(\xi).
$$
这里 $\xi\cdot x=\sum_{k=1}^d\xi_kx_k$。固定其余坐标，把 $\xi_j$ 看成实参数，偏导数的绝对值为 $2\pi|x_j u(x)|$，它可积且与 $\xi$ 无关。由求导公式得到等式，再用控制收敛定理得该偏导数连续。

## 相关词条

[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md) · [可积函数（Integrable function）](Integrable-function.md) · [Lebesgue积分（Lebesgue integral）](Lebesgue-integral.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.3，第 56 页，Theorem 2.27(a)–(b) 及其后的局部化说明。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.12.3，第 222–223 页，式 (1.105)、Exercise 1.12.23（Decay transforms to regularity）。
