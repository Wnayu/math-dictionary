---
title: "预解算子（Resolvent）"
aliases: ["预解算子", "Resolvent", "预解恒等式", "Resolvent identity", "λ预解算子"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 4
verified: false
---



预解算子（resolvent）是转移半群关于时间参数的 Laplace 变换。对 Feller 半群，当参数 $\lambda>0$ 时，预解算子在 $C_0(E)$ 上是 $\lambda I-A$ 的逆，其中 $A$ 为无穷小生成元。[^4][^1][^2][^3]

## 转移半群的预解算子

给定[转移半群（Transition semigroup）](Chapman-Kolmogorov-equations.md) $(P_t)$，对 $\lambda>0$ 与有界可测 $f$ 定义
$$
R_\lambda f(x)=\int_0^\infty e^{-\lambda t}P_tf(x)\,dt.
$$
由 $\|P_tf\|_\infty\le\|f\|_\infty$ 有 $\|R_\lambda f\|_\infty\le\|f\|_\infty/\lambda$。若为[Feller 半群（Feller semigroup）](Feller-semigroup.md)，则 $R_\lambda$ 把 $C_0(E)$ 映入自身。对以 $x$ 为起点、具有该转移半群的联合可测 [Markov 过程（Markov process）](Markov-process.md) $X$，由 Fubini 定理有 $R_\lambda f(x)=\mathbb E_x\int_0^\infty e^{-\lambda t}f(X_t)\,dt$。

## 例：独立指数随机时间处的分布

取 $\lambda>0$，令 $T$ 为与过程独立的速率 $\lambda$ 的指数分布随机变量（即 $P(T>t)=e^{-\lambda t}$，$t\ge0$）。对有界可测函数 $f$，只需对 $T$ 条件化，就得 $\mathbb E_x f(X_T)=\int_0^\infty \lambda e^{-\lambda t}P_tf(x)\,dt=\lambda R_\lambda f(x)$。因此 $\lambda R_\lambda$ 对应一个概率核，$R_\lambda\mathbf1=1/\lambda$。

## 预解恒等式

对 $\lambda,\mu>0$、$\lambda\ne\mu$ 和 $t\ge0$，有如下预解恒等式（resolvent equation）及交换关系。[^1][^3]
$$
R_\lambda-R_\mu=(\mu-\lambda)R_\lambda R_\mu,
\qquad R_\lambda P_t=P_tR_\lambda.
$$

> [!proof]- 证明
> Fubini 定理、半群关系及变量 $u=s+t$ 给出
> $$
> \begin{aligned}
> R_\lambda R_\mu f
> &=\int_0^\infty\int_0^\infty e^{-\lambda s-\mu t}P_{s+t}f\,dt\,ds\\
> &=\int_0^\infty P_uf\left(\int_0^u e^{-\lambda s-\mu(u-s)}ds\right)du\\
> &=\frac{R_\lambda f-R_\mu f}{\mu-\lambda}.
> \end{aligned}
> $$
> 所有交换均由 $\|f\|_\infty e^{-\lambda s-\mu t}$ 可积控制。交换 $R_\lambda$ 与 $P_t$ 由同样的 Fubini 及 $P_sP_t=P_tP_s$ 得到。

## 预解算子与生成元

设 $A:D(A)\subseteq C_0(E)\to C_0(E)$ 为 Feller 半群的[无穷小生成元（Infinitesimal generator）](Infinitesimal-generator.md)。对每个 $\lambda>0$ 和 $f\in C_0(E)$，[^1][^4]
$$
R_\lambda(C_0(E))=D(A),\qquad
(\lambda I-A)R_\lambda f=f,\quad
R_\lambda(\lambda I-A)g=g\quad(g\in D(A)).
$$

> [!proof]- 证明
> 由
> $$
> P_hR_\lambda f=e^{\lambda h}\left(R_\lambda f-\int_0^h e^{-\lambda t}P_tf\,dt\right)
> $$
> 及强连续性，差商在一致范数下趋于 $\lambda R_\lambda f-f$，所以 $R_\lambda f\in D(A)$。对 $g\in D(A)$，$\frac d{dt}(e^{-\lambda t}P_tg)=e^{-\lambda t}P_t(A-\lambda I)g$；积分到无穷，边界项为 $-g$，得到另一恒等式及值域结论。

## 一维 Brownian 运动的预解核

在 $\mathbb R$ 上，令 $P_t$ 为标准 Brownian 运动的转移半群。对有界 Borel 函数 $f$，其预解算子为[^1]
$$
R_\lambda f(x)=\int_{\mathbb R}\frac{e^{-\sqrt{2\lambda}|y-x|}}{\sqrt{2\lambda}}f(y)\,dy.
$$
这是 $(\lambda I-\tfrac12\,d^2/dx^2)^{-1}$ 在 $C_0(\mathbb R)$ 上的积分表示。积分变量 $y$ 遍及整个实轴，定义预解算子时的时间变量 $t$ 则取非负实数。

> [!proof]- 预解核的计算
> 置 $r_\lambda(z)=\int_0^\infty e^{-\lambda t}(2\pi t)^{-1/2}e^{-z^2/(2t)}\,dt$。被积函数对 $z$ 为偶函数，并受 $e^{-\lambda t}(2\pi t)^{-1/2}$ 控制，所以 $r_\lambda$ 连续、偶且在无穷远处趋于零。对 $z\ne0$，在不含零的紧区间上可以在积分号内对 $z$ 求两次导数，因为 $t\downarrow0$ 时有 $e^{-c/t}$ 因子，$t\to\infty$ 时有 $e^{-\lambda t}$ 因子。由热方程和关于 $t$ 的分部积分得 $r_\lambda''=2\lambda r_\lambda$。
>
> 因而 $r_\lambda(z)=C e^{-\sqrt{2\lambda}|z|}$。由 Tonelli 定理，$\int_{\mathbb R}r_\lambda(z)\,dz=\int_0^\infty e^{-\lambda t}\,dt=1/\lambda$，得 $C=1/\sqrt{2\lambda}$。最后对一般有界 $f$ 使用 Fubini 定理即可。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 156–157 页，Definition 6.5、resolvent equation 及一维 Brownian 运动的例子。与生成元的逆关系见第 160 页 Proposition 6.12。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025 年 8 月 10 日，第 86–87 页，Definition 6.5 和其后的预解算子性质。

[^3]: 个人笔记，*Notes on GTM 274*，第 2–3、9 页，式 (1.5)–(1.6)、(2.2)–(2.3) 及 Example 2.5。

[^4]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§3.2，第 158–159 页，Theorem 3.2.9 和前面的预解算子定义。
