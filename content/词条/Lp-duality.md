---
title: "Lp 对偶定理（Duality of Lp）"
aliases: ["Lp duality", "Lp 对偶", "Dual of Lp"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



$L^p$ 的对偶定理（Dual of $L^p$）给出[连续线性泛函（continuous linear functional）](Bounded-linear-functional.md)的积分表示。以下采用 Terence Tao 式 (1.26) 的约定，对被积函数中的第二个因子取复共轭。[^2][^1]

## 定理

设 $(X,\mathcal A,\mu)$ 为[σ-有限测度空间（σ-finite measure space）](Sigma-finite-measure.md)，$1\le p<\infty$，$p'$ 为[共轭指数（Conjugate exponent）](Conjugate-exponent.md)，所有 $L^p$ 均指 [Lp 空间（Lp space）](Lp-space.md) $L^p(\mu;\mathbb C)$。每个连续线性泛函 $\Lambda:L^p\to\mathbb C$ 唯一地表示为
$$
\Lambda(f)=\int f\overline g\,d\mu,\qquad g\in L^{p'},
\quad\|\Lambda\|=\|g\|_{p'}.
$$
这里 $\overline g$ 是 $g$ 的[复共轭（complex conjugate）](Measurable-function.md)，$\|\Lambda\|$ 是[连续线性泛函（Continuous linear functional）](Bounded-linear-functional.md)的算子范数，$\|g\|_{p'}$ 是 $L^{p'}(\mu)$ 范数。唯一性在几乎处处意义下理解。[^3]

**注**：这个复数约定下 $g\mapsto\Lambda_g$ 是[共轭线性（conjugate-linear）](Bounded-linear-functional.md)的；若希望表示映射线性，可改用 $\int fh$，令 $h=\overline g$。

> [!proof]- 证明
> 记 $C=\|\Lambda\|$。先假设 $\mu(X)<\infty$；若 $\mu(X)=0$，所有 $L^p$ 等价类均为零，结论直接成立。
>
> 先证明 $\nu$ 是[复测度（Complex measure）](Complex-measure.md)。对 $E\in\mathcal A$ 定义 $\nu(E)=\Lambda(1_E)$。由线性性，$\nu$ 有限可加。若 $E_j$ 两两不交、$E=\bigsqcup_jE_j$，则
> $$
> \left\|1_E-\sum_{j=1}^N1_{E_j}\right\|_p^p
> =\mu\Bigl(\bigcup_{j>N}E_j\Bigr)\longrightarrow0.
> $$
> 这里用到了 $p<\infty$、$\mu(E)<\infty$ 及测度连续性。由 $\Lambda$ 连续，$\nu(E)=\sum_j\nu(E_j)$。
>
> 对 $X$ 的任意有限可测分割 $\{E_j\}$，选择复数 $c_j$，使 $|c_j|=1$ 且 $c_j\nu(E_j)=|\nu(E_j)|$：若 $\nu(E_j)=r_je^{i\theta_j}\ne0$，取 $c_j=e^{-i\theta_j}$，零值处取 $1$。于是
> $$
> \sum_j|\nu(E_j)|
> =\Lambda\Bigl(\sum_jc_j1_{E_j}\Bigr)
> \le C\left\|\sum_jc_j1_{E_j}\right\|_p
> =C\mu(X)^{1/p}.
> $$
> 所以 $\nu$ 的[全变差（total variation）](Total-variation-measure.md)有限。此外，$\mu(E)=0$ 时 $1_E=0$ 于 $L^p$，故 $\nu(E)=0$，即 $\nu\ll\mu$。
>
>
> 对 $\nu$ 的实部和虚部分别应用 [Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)，存在 $h\in L^1(\mu)$，使 $\nu(E)=\int_Eh\,d\mu$。令 $g=\overline h$，则
> $$
> \Lambda(1_E)=\int1_E\overline g\,d\mu.
> $$
> 线性性将此等式推广到简单函数。若 $f$ 有界可测，取逐点一致逼近它的简单函数 $s_m$。由于 $\mu(X)<\infty$，
> $$
> \|s_m-f\|_p\le\mu(X)^{1/p}\sup_X|s_m-f|\longrightarrow0,
> \qquad
> \left|\int(s_m-f)\overline g\,d\mu\right|
> \le\sup_X|s_m-f|\int|g|\,d\mu\longrightarrow0.
> $$
> 因此表示对全部有界可测函数成立。这一步尚未假设 $g\in L^{p'}$。
>
>
> 下面用有界可测函数证明 $g\in L^{p'}$。若 $1<p<\infty$，令 $g_N=\min(|g|,N)$，并定义
> $$
> f_N(x)=\begin{cases}\dfrac{g(x)}{|g(x)|}g_N(x)^{p'-1},&g(x)\ne0,\\0,&g(x)=0.\end{cases}
> $$
> 它有界，因而属于 $L^p$。由 $(p'-1)p=p'$ 及 $|g|\ge g_N$，
> $$
> \int g_N^{p'}\,d\mu
> \le\int g_N^{p'-1}|g|\,d\mu
> =\Lambda(f_N)
> \le C\|f_N\|_p
> =C\left(\int g_N^{p'}\,d\mu\right)^{1/p}.
> $$
> 该有限积分若为零，无须除法；否则除以其 $1/p$ 次幂，得到 $\|g_N\|_{p'}\le C$。令 $N\uparrow\infty$，单调收敛给出 $\|g\|_{p'}\le C$。这里用截断，是为了在尚未证明 $g\in L^{p'}$ 时就能保证 $f_N\in L^p$。
>
> 若 $p=1$，对 $a>C$ 令 $E_a=\{|g|>a\}$，取 $f=(g/|g|)1_{E_a}$，零值处按零定义。若 $\mu(E_a)>0$，则
> $$
> a\mu(E_a)\le\int_{E_a}|g|\,d\mu
> =\Lambda(f)\le C\|f\|_1=C\mu(E_a),
> $$
> 矛盾。故每个 $a>C$ 都满足 $\mu(E_a)=0$。令 $a=C+1/n$ 并取零集的可数并，得到 $\|g\|_\infty\le C$。
>
>
> 现在由 [Hölder 不等式（Hölder inequality）](Holder-inequality.md)，$f\mapsto\int f\overline g\,d\mu$ 在 $L^p$ 上连续。利用 [Lp 中简单函数的稠密性（density of simple functions in Lp）](Lp-density.md)，表示从简单函数推广到全部 $L^p$。Hölder 还给出 $C=\|\Lambda\|\le\|g\|_{p'}$，结合上一步得到范数等式。
>
> 若 $g_1,g_2$ 都表示 $\Lambda$，记 $u=g_1-g_2$，在有限测度空间上 $u\in L^1$。取有界函数 $f=u/|u|$（$u=0$ 处取零），得到 $\int|u|\,d\mu=0$，故 $g_1=g_2$ 几乎处处。
>
>
> 最后设 $\mu$ 为 $\sigma$-有限测度。取 $E_n\uparrow X$ 且 $\mu(E_n)<\infty$。把 $L^p(E_n)$ 中的函数在 $E_n^c$ 上延为零，得到范数不超过 $C$ 的限制泛函。有限测度结论给出 $g_n\in L^{p'}(E_n)$，且 $\|g_n\|_{L^{p'}(E_n)}\le C$。若 $n<m$，两密度在 $E_n$ 上表示同一泛函，故由唯一性在 $E_n$ 上几乎处处相等。去掉这些两两比较的可数个零集后，它们可拼成可测函数 $g$。
>
> 对 $p'<\infty$，单调收敛给出 $\int|g|^{p'}=\lim_n\int_{E_n}|g_n|^{p'}\le C^{p'}$；对 $p'=\infty$，去掉可数个零集的并后有 $|g|\le C$ 几乎处处。任意 $f\in L^p$ 满足 $f1_{E_n}\to f$ 于 $L^p$，因此
> $$
> \Lambda(f)=\lim_n\Lambda(f1_{E_n})
> =\lim_n\int_{E_n}f\overline g\,d\mu
> =\int f\overline g\,d\mu.
> $$
> 最后一个极限由 Hölder 控制 $f-f1_{E_n}$ 得到。范数等式和唯一性同样由各有限测度块及上述估计推出。

记 $V^*$ 为赋范空间 $V$ 的连续对偶空间。在上述条件下，用 $h=\overline g$ 得到从 $L^{p'}$ 到 $(L^p)^*$ 的线性等距同构（isometric isomorphism）$h\mapsto(f\mapsto\int fh\,d\mu)$。[^3]

**注**：$1<p<\infty$ 时，Folland 的 Theorem 6.15 不要求 $\sigma$-有限性。$p=1$ 时，上述 $\sigma$-有限条件是充分条件，对任意测度则可能失去唯一性。例如单点空间的非空集测度为无穷时 $L^1=\{0\}$，而 $L^\infty$ 包含不同的常数函数，它们都表示 $L^1$ 上的零泛函。[^3]

## Radon–Nikodym 导数

在有限测度空间上，先把泛函限制到指示函数，令 $\nu(E)=\Lambda(\mathbf1_E)$。若 $E_k$ 两两不交，则有限并的指示函数在 $L^p$ 中趋于并集的指示函数，因为尾并的测度趋于零。由连续性得 $\nu$ 可数可加。又因 $\mu(E)=0$ 蕴含 $\mathbf1_E=0$ 于 $L^p$，故 $\nu\ll\mu$。按上述共轭约定，得到[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)的表达式 $d\nu/d\mu=\overline g$。

## 例：平方可积函数上的积分泛函

在 $[0,1]$ 上取[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)。若 $\Lambda(f)=\int_0^1xf(x)\,dx$，则 $g(x)=x$，由 [Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md) 有 $|\Lambda(f)|\le\|f\|_2/\sqrt3$。取 $f(x)=\sqrt3\,x$，其范数为 $1$ 且 $\Lambda(f)=1/\sqrt3$，故 $\|\Lambda\|=1/\sqrt3$。

## 无穷指数的反例

取 $\mathbb N$ 上的计数测度，则 $L^\infty=\ell^\infty$、$L^1=\ell^1$。存在 $\ell^\infty$ 上的有界线性泛函，不能写成与 $\ell^1$ 序列的积分。[^4]

> [!proof]- 证明
> 在收敛序列组成的子空间 $c\subset\ell^\infty$ 上，极限泛函 $x\mapsto\lim_n x_n$ 的范数为 $1$。由 Hahn–Banach 定理（Hahn–Banach theorem），它可以保持范数延拓为整个 $\ell^\infty$ 上的线性泛函 $\Lambda$。若 $\Lambda(x)=\sum_n x_n\overline{g_n}$，其中 $g\in\ell^1$，则令 $x=e_k$（仅第 $k$ 项为 $1$，其余为 $0$）得 $\overline{g_k}=\Lambda(e_k)=0$。这对每个 $k$ 成立，因而 $\Lambda$ 必为零。但它对常数序列 $1$ 的值是 $1$，矛盾。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 42–44 页，式 (2.11)–(2.13)、Theorem 2.30、Remark 2.32 及第 46 页第 (3)、(6) 项。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，§1.3.2，式 (1.26)–(1.28)、Theorem 1.3.16 与 Remark 1.3.18，第 41–44 页。用 (1.26) 的记号时，(1.27) 中测度的密度为 $\overline g$。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§6.2，Theorem 6.15 及端点的讨论，第 190–191 页。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，§1.5，Theorem 1.5.6，第 67 页及第 71 页关于极限泛函延拓的讨论。
