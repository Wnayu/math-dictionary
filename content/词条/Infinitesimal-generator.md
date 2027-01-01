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



无穷小生成元（infinitesimal generator）是由半群在零时刻的右导数定义的线性算子。记为 $A:D(A)\subseteq C_0(E)\to C_0(E)$，其中 $D(A)$ 为生成元的定义域（domain of the generator）。[^3][^1][^2]

## 无穷小生成元及其定义域

设 $E$ 为局部紧 Polish 空间，$(P_t)$ 为 $C_0(E)$ 上的[Feller 半群（Feller semigroup）](Feller-semigroup.md)。定义
$$
D(A)=\left\{f\in C_0(E):\lim_{t\downarrow0}\frac{P_tf-f}{t}\text{ 在 }\|\cdot\|_\infty\text{ 下存在}\right\},
\qquad Af=\lim_{t\downarrow0}\frac{P_tf-f}{t}.
$$
差商须关于上确界范数收敛。仅有逐点极限尚未验证这一定义的要求。对 $f\in D(A)$，有 $P_tf\in D(A)$、$AP_tf=P_tAf$，并且[^2][^3]
$$
P_tf-f=\int_0^tP_sAf\,ds.
$$
> [!proof]- 证明
> 对 $t\ge0$，由半群等式有 $h^{-1}(P_h-I)P_tf=P_t[h^{-1}(P_h-I)f]\to P_tAf$，因为 $P_t$ 为有界线性算子。对 $t>0$，左差商 $h^{-1}(P_tf-P_{t-h}f)=P_{t-h}[h^{-1}(P_h-I)f]$ 也趋于 $P_tAf$，这里用了 $\|P_{t-h}\|\le1$ 以及 $s\mapsto P_sAf$ 的强连续性。故 $t\mapsto P_tf$ 的导数连续，积分即得结论。

## 例：平移半群的生成元

对 $P_tf(x)=f(x+t)$，取 $f\in C_c^1(\mathbb R)$。这里 $C_c^1$ 表示有紧支集的连续可微函数。则
$$
\left\|\frac{P_tf-f}{t}-f'\right\|_\infty\le\sup_{0\le u\le t}\|f'(\cdot+u)-f'\|_\infty\to0.
$$
这里用到了 $f'$ 的一致连续性。因此这些函数都在生成元的定义域内，且 $Af=f'$。

## Brownian 运动的生成元及其定义域

标准 $d$ 维 [Brownian 运动（Brownian motion）](Brownian-motion.md) 的转移半群在 $C_c^\infty(\mathbb R^d)$ 上有 $Af=\frac12\Delta f$，其中 $C_c^\infty$ 为光滑且紧支集函数，$\Delta f=\sum_{j=1}^d\partial_{jj}f$。一般维数的定义域按个人讲义 Theorem 2.6 表述如下。[^1]
$$
D(A)=\{f\in C_0(\mathbb R^d):\Delta f=g\text{ 在分布意义下，某 }g\in C_0(\mathbb R^d)\},
\qquad Af=g/2.
$$
等式 $\Delta f=g$ 在分布意义下成立，指对每个 $\varphi\in C_c^\infty(\mathbb R^d)$，$\int f\Delta\varphi\,dx=\int g\varphi\,dx$。这里的分布是广义函数（distribution）。一维时可等价地写作 $D(A)=\{f\in C^2(\mathbb R):f,f^{\prime\prime}\in C_0(\mathbb R)\}$，见 Le Gall 的一维计算。[^2]

> [!proof]- 多维情形的证明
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

例　当 $d\ge2$ 时，下例说明定义域中的函数未必有全部经典二阶偏导数。取光滑截断函数 $\chi$，在原点附近等于 $1$，支集包含在 $|x|<e^{-1}$ 中。置 $f(0)=0$，在 $0<r=|x|<e^{-1}$ 上令
$$
f(x)=\chi(x)(x_1^2-x_2^2)\log\log(1/r),
$$
在球外置零。

> [!proof]- 验证
> 记 $q(x)=x_1^2-x_2^2$，$h(r)=\log\log(1/r)$。在 $\chi=1$ 且 $r>0$ 处，$\Delta q=0$、$x\cdot\nabla q=2q$，故
> $$
> \Delta f=q(x)\left(h''(r)+\frac{d+3}{r}h'(r)\right)
> =-\frac{q(x)}{r^2}\left(\frac{d+2}{\log(1/r)}+\frac{1}{\log^2(1/r)}\right).
> $$
> 此式在原点连续延拓为零。去掉半径 $\varepsilon$ 的小球后分部积分，因为 $f=O(r^2 h(r))$、$\nabla f=O(rh(r))$，边界项随 $\varepsilon\downarrow0$ 趋于零，因而这个连续延拓也给出了分布意义的 Laplacian。故 $f\in D(A)$。但 $\partial_1 f(0)=0$ 且 $\partial_1 f(te_1)/t=2h(t)-1/\log(1/t)\to\infty$（$t\downarrow0$，$e_1$ 为第一坐标向量），所以 $\partial_{11}f(0)$ 不存在。

## 正最大值原理

正最大值原理（positive maximum principle）指若 $f\in D(A)$ 且 $f(x)=\sup_y f(y)\ge0$，则 $Af(x)\le0$。[^3] 对上述 Feller 半群，$P_tf(x)=\int f(y)P_t(x,dy)\le f(x)$，取生成元的极限即得。要由一个算子构造半群还需核对定义域及值域等条件。

生成元与[预解算子（Resolvent）](Resolvent.md)的逆关系，以及[随机微分方程（Stochastic differential equation）](Stochastic-differential-equation.md)的微分生成元分别见对应词条。

生成元与偏微分方程解的概率表示之间的具体联系见[Feynman–Kac 公式（Feynman–Kac formula）](Feynman-Kac-formula.md)；使用该公式仍需核对解的正则性及期望的可积性。

[概率论](../概率论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on GTM 274*，第 4、9–11 页，Theorem 1.13、式 (2.1)、Theorem 2.6。此处补出了测试函数截断与极限交换的细节。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 159–162 页，Definition 6.9、Propositions 6.10–6.11 及一维 Brownian 运动的例子。

[^3]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 155–157 页，§3.2（infinitesimal generator）、Theorem 3.2.6、式 (3.8)。正最大值原理见 §3.5.1，第 181 页。
