---
title: "无穷小生成元（Infinitesimal generator）"
aliases: ["无穷小生成元", "Infinitesimal generator", "生成元定义域", "Generator domain", "正最大值原理", "Positive maximum principle"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



生成元是 Markov 半群在零时刻的强导数；它由算子公式与定义域共同组成，只给微分表达式并不能完全指定生成元。[^3][^1][^2]

## 定义

设 $(P_t)$ 为 $C_0(E)$ 上的[Feller 半群（Feller semigroup）](Feller-semigroup.md)。定义
$$
D(A)=\left\{f\in C_0(E):\lim_{t\downarrow0}\frac{P_tf-f}{t}\text{ 在 }\|\cdot\|_\infty\text{ 下存在}\right\},
\qquad Af=\lim_{t\downarrow0}\frac{P_tf-f}{t}.
$$
这是一种强极限，不是逐点极限。$D(A)$ 中的 $f$ 满足 $P_tf\in D(A)$、$AP_tf=P_tAf$，以及
$$
P_tf-f=\int_0^tP_sAf\,ds.
$$
因为 $t\mapsto P_tf$ 在范数中可微，导数为 $P_tAf$，积分式由 Banach 空间中的微积分得到；可先用一致收敛的差商及 Riemann 和理解。

## 平移半群的导数

对 $P_tf(x)=f(x+t)$，取 $f\in C_c^1(\mathbb R)$。则
$$
\left\|\frac{P_tf-f}{t}-f'\right\|_\infty\le\sup_{0\le u\le t}\|f'(\cdot+u)-f'\|_\infty\to0.
$$
这里用到了 $f'$ 的一致连续性。因此这些函数都在生成元的定义域内，且 $Af=f'$。

## Brownian 生成元及完整定义域

标准 $d$ 维 Brownian 半群在 $C_c^\infty(\mathbb R^d)$ 上有 $Af=\frac12\Delta f$，其中 $C_c^\infty$ 为光滑且紧支集函数，$\Delta f=\sum_{j=1}^d\partial_{jj}f$。完整定义域为
$$
D(A)=\{f\in C_0(\mathbb R^d):\Delta f=g\text{ 在分布意义下，某 }g\in C_0(\mathbb R^d)\},
\qquad Af=g/2.
$$
这里“分布意义”明确指对每个 $\varphi\in C_c^\infty$，$\int f\Delta\varphi\,dx=\int g\varphi\,dx$。它允许 $f$ 没有所有经典二阶偏导数，尤其在高维时不能把定义域直接写成所有二阶光滑且消失的函数。

> [!proof]- Brownian 定义域的证明
> 记热核 $p_t(z)=(2\pi t)^{-d/2}e^{-|z|^2/(2t)}$，则 $P_tf=p_t*f$。先证明必要性。若 $f\in D(A)$，高斯核的对称性及 Fubini 定理给出
> $$
> \int \frac{P_tf-f}{t}\varphi\,dx
> =\int f\frac{P_t\varphi-\varphi}{t}\,dx,
> \qquad \varphi\in C_c^\infty.
> $$
> 对这样的 $\varphi$，由 $\partial_s p_s=\Delta p_s/2$ 以及把空间导数移到 $\varphi$ 上，有
> $$
> P_t\varphi-\varphi=\frac12\int_0^tP_s\Delta\varphi\,ds.
> $$
> 这是 $L^1$ 中的等式：先从 $s=\varepsilon>0$ 积分，再用热核逼近恒等映射令 $\varepsilon\downarrow0$。由于 $\Delta\varphi\in L^1$ 且 $\|P_s\Delta\varphi-\Delta\varphi\|_1\to0$，
> $$
> \left\|\frac{P_t\varphi-\varphi}{t}-\frac12\Delta\varphi\right\|_1
> \le\frac1{2t}\int_0^t\|P_s\Delta\varphi-\Delta\varphi\|_1\,ds\longrightarrow0.
> $$
> 左侧配对中的差商在一致范数下趋于 $Af$，右侧可用 $\|f\|_\infty$ 控制，故 $\int Af\,\varphi=\frac12\int f\Delta\varphi$，即 $\Delta f=2Af$。
>
> 反过来，设 $f,g\in C_0$ 且 $\int f\Delta\varphi=\int g\varphi$ 对所有 $\varphi\in C_c^\infty$ 成立。下面说明为何可以把非紧支集的热核代入这个分布等式。取 $\chi\in C_c^\infty$，使 $0\le\chi\le1$、$\chi=1$ 于单位球内，且支集包含于半径 $2$ 的球，令 $\chi_R(y)=\chi(y/R)$。固定 $t>0,x$，使用测试函数
> $$
> \varphi_R(y)=\chi_R(y)p_t(x-y).
> $$
> 乘积求导给出
> $$
> \Delta\varphi_R
> =\chi_R\Delta p_t(x-\cdot)
> +2\nabla\chi_R\cdot\nabla_y p_t(x-\cdot)
> +p_t(x-\cdot)\Delta\chi_R.
> $$
> 核 $p_t$ 及其一、二阶导数均可积；其导数是多项式乘 Gaussian 函数。又 $\|\nabla\chi_R\|_\infty\le C_\chi/R$、$\|\Delta\chi_R\|_\infty\le C_\chi/R^2$。于是
> $$
> \begin{aligned}
> \|\Delta\varphi_R-\Delta p_t(x-\cdot)\|_1
> &\le\int_{|y|>R}|\Delta p_t(x-y)|\,dy\\
> &\quad+\frac{2C_\chi}{R}\|\nabla p_t\|_1
> +\frac{C_\chi}{R^2}\|p_t\|_1\longrightarrow0.
> \end{aligned}
> $$
> 同时 $\|\varphi_R-p_t(x-\cdot)\|_1\to0$。因 $f,g$ 有界，可以在分布等式中令 $R\to\infty$，得到
> $$
> \int f(y)\Delta p_t(x-y)\,dy=\int g(y)p_t(x-y)\,dy=P_tg(x).
> $$
> 在任何远离 $0$ 的紧时间区间上，热核的时间导数都有共同的可积 Gaussian 界，因此可在卷积中对 $t$ 求导，得到 $\partial_tP_tf=\frac12P_tg$。对 $0<\varepsilon<t$ 积分，再由 $P_\varepsilon f\to f$ 的一致收敛及 $\|P_sg\|_\infty\le\|g\|_\infty$ 令 $\varepsilon\downarrow0$，得
> $$
> P_tf-f=\frac12\int_0^tP_sg\,ds.
> $$
> 最后由 $P_sg\to g$ 的强连续性，
> $$
> \left\|\frac{P_tf-f}{t}-\frac g2\right\|_\infty
> \le\frac1{2t}\int_0^t\|P_sg-g\|_\infty\,ds\longrightarrow0.
> $$
> 因此 $f\in D(A)$ 且 $Af=g/2$。[^1]

## 正最大值原理

若 $f\in D(A)$ 在 $x$ 取得非负全局最大值，则 $P_tf(x)\le f(x)$，从而 $Af(x)\le0$。这个必要条件约束哪些算子能够成为 Markov 生成元；存在性还需要额外条件，不能只据此断言某算子生成半群。

生成元与[预解算子（Resolvent）](Resolvent.md)的逆关系，以及[随机微分方程（Stochastic differential equation）](Stochastic-differential-equation.md)的微分生成元，应分别在相应假设下使用。


生成元与偏微分方程解的概率表示之间的具体联系见[Feynman–Kac 公式（Feynman–Kac formula）](Feynman-Kac-formula.md)；使用该公式仍需核对解的正则性及期望的可积性。

[概率论](../概率论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on GTM 274*，式 (2.1)；Theorem 1.13、Theorem 2.6。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，Definition 6.9、Propositions 6.10、6.11；第161–162页。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009。§3.2，第 154–156 页，强导数与生成元的定义域。
