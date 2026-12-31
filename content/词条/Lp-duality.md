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



Lp 对偶定理将抽象的[连续线性泛函（continuous linear functional）](Bounded-linear-functional.md)表示为对某个函数的积分配对，是 [Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)在函数空间中的对应形式。[^2][^1]

## 定理

设 $(X,\mathcal A,\mu)$ 为 $\sigma$-有限测度空间，$1\le p<\infty$，$p'$ 为[共轭指数（Conjugate exponent）](Conjugate-exponent.md)，所有 $L^p$ 均指 [Lp 空间（Lp space）](Lp-space.md) $L^p(\mu;\mathbb C)$。每个连续线性泛函 $\Lambda:L^p\to\mathbb C$ 唯一地表示为
$$
\Lambda(f)=\int f\overline g\,d\mu,\qquad g\in L^{p'},
\quad\|\Lambda\|=\|g\|_{p'}.
$$
这里 $\overline g$ 是 $g$ 的[复共轭（complex conjugate）](Measurable-function.md)，$\|\Lambda\|$ 是[连续线性泛函（Continuous linear functional）](Bounded-linear-functional.md)的算子范数，$\|g\|_{p'}$ 是 $L^{p'}(\mu)$ 范数。唯一性在几乎处处意义下理解。

**注**：这个复数约定下 $g\mapsto\Lambda_g$ 是[共轭线性（conjugate-linear）](Bounded-linear-functional.md)的；若希望表示映射线性，可改用 $\int fh$，令 $h=\overline g$。

> [!proof]- 有限测度上的密度构造与 σ-有限拼接
> 记 $C=\|\Lambda\|$。先假设 $\mu(X)<\infty$；若 $\mu(X)=0$，所有 $L^p$ 等价类均为零，结论直接成立。
>
> 第一步：从泛函构造复测度。 对 $E\in\mathcal A$ 定义 $\nu(E)=\Lambda(1_E)$。由线性性，$\nu$ 有限可加。若 $E_j$ 两两不交、$E=\bigsqcup_jE_j$，则
> $$
> \left\|1_E-\sum_{j=1}^N1_{E_j}\right\|_p^p
> =\mu\Bigl(\bigcup_{j>N}E_j\Bigr)\longrightarrow0.
> $$
> 这里用到了 $p<\infty$、$\mu(E)<\infty$ 及测度连续性。由 $\Lambda$ 连续，$\nu(E)=\sum_j\nu(E_j)$。
> 对 $X$ 的任意有限可测分割 $\{E_j\}$，选择复数 $c_j$，使 $|c_j|=1$ 且 $c_j\nu(E_j)=|\nu(E_j)|$：若 $\nu(E_j)=r_je^{i\theta_j}\ne0$，取 $c_j=e^{-i\theta_j}$，零值处取 $1$。这里的[辐角（argument）](Complex-measure.md)只用于抵消每个复数的方向。于是
> $$
> \sum_j|\nu(E_j)|
> =\Lambda\Bigl(\sum_jc_j1_{E_j}\Bigr)
> \le C\left\|\sum_jc_j1_{E_j}\right\|_p
> =C\mu(X)^{1/p}.
> $$
> 所以 $\nu$ 有有限总变差。此外，$\mu(E)=0$ 时 $1_E=0$ 于 $L^p$，故 $\nu(E)=0$，即 $\nu\ll\mu$。
>
> 第二步：取得密度，并先在有界函数上识别泛函。 由 [Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)，存在 $h\in L^1(\mu)$，使 $\nu(E)=\int_Eh\,d\mu$。令 $g=\overline h$，则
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
> 第三步：用截断测试函数证明 $g\in L^{p'}$。 若 $1<p<\infty$，令 $g_N=\min(|g|,N)$，并定义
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
> 该有限积分若为零，无须除法；否则除以其 $1/p$ 次幂，得到 $\|g_N\|_{p'}\le C$。令 $N\uparrow\infty$，单调收敛给出 $\|g\|_{p'}\le C$。截断使测试函数合法，避免先假设待证的 $L^{p'}$ 可积性。
> 若 $p=1$，对 $a>C$ 令 $E_a=\{|g|>a\}$，取 $f=(g/|g|)1_{E_a}$，零值处按零定义。若 $\mu(E_a)>0$，则
> $$
> a\mu(E_a)\le\int_{E_a}|g|\,d\mu
> =\Lambda(f)\le C\|f\|_1=C\mu(E_a),
> $$
> 矛盾。故每个 $a>C$ 的超水平集零测，得到 $\|g\|_\infty\le C$。
>
> 第四步：推广表示并证明唯一性。 由 Hölder 不等式，$f\mapsto\int f\overline g\,d\mu$ 在 $L^p$ 上连续。利用 [Lp 中简单函数的稠密性（density of simple functions in Lp）](Lp-density.md)，表示从简单函数推广到全部 $L^p$。Hölder 还给出 $C=\|\Lambda\|\le\|g\|_{p'}$，结合上一步得到范数等式。
> 若 $g_1,g_2$ 都表示 $\Lambda$，记 $u=g_1-g_2$，在有限测度空间上 $u\in L^1$。取有界函数 $f=u/|u|$（$u=0$ 处取零），得到 $\int|u|\,d\mu=0$，故 $g_1=g_2$ 几乎处处。
>
> 第五步：处理 σ-有限空间。 取 $E_n\uparrow X$ 且 $\mu(E_n)<\infty$。把 $L^p(E_n)$ 中的函数在 $E_n^c$ 上延为零，得到范数不超过 $C$ 的限制泛函。有限测度结论给出 $g_n\in L^{p'}(E_n)$，且 $\|g_n\|_{L^{p'}(E_n)}\le C$。若 $n<m$，两密度在 $E_n$ 上表示同一泛函，故由唯一性在 $E_n$ 上几乎处处相等。去掉这些两两比较的可数个零集后，它们可拼成可测函数 $g$。
> 对 $p'<\infty$，单调收敛给出 $\int|g|^{p'}=\lim_n\int_{E_n}|g_n|^{p'}\le C^{p'}$；对 $p'=\infty$，可数并零集后有 $|g|\le C$ 几乎处处。任意 $f\in L^p$ 满足 $f1_{E_n}\to f$ 于 $L^p$，因此
> $$
> \Lambda(f)=\lim_n\Lambda(f1_{E_n})
> =\lim_n\int_{E_n}f\overline g\,d\mu
> =\int f\overline g\,d\mu.
> $$
> 最后一个极限由 Hölder 控制 $f-f1_{E_n}$ 得到。范数等式和唯一性同样由各有限测度块及上述估计推出。

记 $V^*$ 为赋范空间 $V$ 的连续对偶空间，见[连续线性泛函（Continuous linear functional）](Bounded-linear-functional.md)；下面的空间等式按上述[等距表示（isometric representation）](Normed-space.md)理解，即对应映射保持范数且一一对应；在这里带复共轭的约定下，该对应是共轭线性的。

**注**：这里包括 $(L^1)^*=L^\infty$，不包括 $(L^\infty)^*=L^1$。后者在一般无限维空间会失败。$1<p<\infty$ 时还能放宽 $\sigma$-有限条件；本卡采用个人笔记中统一的 $\sigma$-有限版本。

## 从泛函找回密度

在有限测度空间上，先把泛函限制到指示函数，令 $\nu(E)=\Lambda(\mathbf1_E)$。若 $E_k$ 两两不交，则有限并的指示函数在 $L^p$ 中趋于并集的指示函数，因为尾并的测度趋于零。由连续性得 $\nu$ 可数可加。又因 $\mu(E)=0$ 蕴含 $\mathbf1_E=0$ 于 $L^p$，故 $\nu\ll\mu$。在本条的配对约定下，$d\nu/d\mu=\overline g$。

## 例

例如在 $[0,1]$ 的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $dx$ 下，$\Lambda(f)=\int_0^1xf(x)\,dx$ 在 $L^2$ 上有范数 $1/\sqrt3$。表示函数 $g=x$，范数由 [Cauchy–Schwarz（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)及取 $f=x$ 达到。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，式 (2.11)–(2.13)；Theorem 2.30；Remark 2.32；第46页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿。§1.3.2，式 (1.26) 与 Theorem 1.3.16，第 41–44 页，正文采用带共轭的配对。
