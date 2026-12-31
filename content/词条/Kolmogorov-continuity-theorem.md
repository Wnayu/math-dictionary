---
title: "Kolmogorov 连续性定理（Kolmogorov continuity theorem）"
aliases: ["Kolmogorov 连续性定理", "Kolmogorov continuity theorem", "Kolmogorov–Chentsov定理", "Kolmogorov-Chentsov theorem", "Hölder连续修改"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Kolmogorov 连续性定理把增量的高阶矩估计转化为连续修改与 Hölder 正则性；它的结论是存在一个修改，而非原先任意选定的过程都具有连续路径。[^1][^2]

## 定义

设 $X=(X_t)_{t\in[0,1]}$ 取值于完备度量空间 $(E,d)$。若存在 $p>0$、$\varepsilon>0$、$C<\infty$，使
$$
\mathbb E[d(X_s,X_t)^p]\le C|t-s|^{1+\varepsilon}
\qquad(s,t\in[0,1]),
$$
则存在[修改（Modification）](Stochastic-process.md) $\widetilde X$，其路径对每个 $0<\alpha<\varepsilon/p$ 都 Hölder 连续。所谓 Hölder 连续是存在有限随机常数 $K_\alpha$，使 $d(\widetilde X_s,\widetilde X_t)\le K_\alpha|t-s|^\alpha$ 对所有 $s,t$ 成立。

参数在 $\mathbb R^k$ 的有界矩形中时，矩估计中的幂次应改为 $k+\varepsilon$，而 Hölder 阶数仍为任意 $\alpha<\varepsilon/p$。无界区间得到局部结论。

> [!proof]- 一维参数的证明
> 固定 $0<\alpha<\varepsilon/p$。令 $D_n=\{j2^{-n}:0\le j\le2^n\}$，$D=\bigcup_nD_n$，并记
> $$
> \Delta_n=\max_{0\le j<2^n}d(X_{(j+1)2^{-n}},X_{j2^{-n}}).
> $$
> 由 Markov 不等式及并集界，
> $$
> P(\Delta_n>2^{-n\alpha})
> \le\sum_{j=0}^{2^n-1}2^{np\alpha}E[d(X_{(j+1)2^{-n}},X_{j2^{-n}})^p]
> \le C2^{-n(\varepsilon-p\alpha)}.
> $$
> 右侧可求和。由 Borel–Cantelli，在概率为 $1$ 的可测事件 $\Omega_\alpha$ 上，充分大的 $n$ 满足 $\Delta_n\le2^{-n\alpha}$，因而
> $$
> K(\omega):=\sup_{n\ge0}2^{n\alpha}\Delta_n(\omega)<\infty.
> $$
> 有限个粗网格的增量也被该随机常数吸收。
>
> 现在逐项写出二进链的估计。对 $s<t$ 且 $s,t\in D$，选 $m\ge0$ 使 $2^{-m-1}<t-s\le2^{-m}$，令
> $$
> s_j=2^{-j}\lfloor2^js\rfloor,\qquad
> t_j=2^{-j}\lfloor2^jt\rfloor\quad(j\ge m).
> $$
> $s_m,t_m$ 相同或相邻；$s_{j+1},s_j$ 以及 $t_{j+1},t_j$ 在第 $j+1$ 层也相同或相邻。二进点的这些链最终到达自身，故三角不等式给出
> $$
> \begin{aligned}
> d(X_s,X_t)
> &\le\Delta_m+2\sum_{j=m+1}^\infty\Delta_j\\
> &\le K2^{-m\alpha}\left(1+2\sum_{r=1}^\infty2^{-r\alpha}\right)\\
> &\le 2^\alpha\left(1+\frac{2}{2^\alpha-1}\right)K|t-s|^\alpha.
> \end{aligned}
> $$
> 这说明 $t\mapsto X_t(\omega)$ 在稠密集 $D$ 上一致 Hölder 连续。状态空间完备，因此它唯一延拓为 $[0,1]$ 上的连续函数，记为 $\widetilde X(\omega)$；在 $\Omega_\alpha^c$ 上令它恒等于某个固定 $e_*\in E$。
>
> 对每个固定 $t$，取确定的二进点 $t_n\to t$。把 $X_{t_n}$ 在 $\Omega_\alpha^c$ 上也改为 $e_*$，便得到一列处处收敛到 $\widetilde X_t$ 的可测随机变量，因此 $\widetilde X_t$ 可测。另一方面，对任意 $\eta>0$，
> $$
> P(d(X_{t_n},X_t)>\eta)
> \le\eta^{-p}C|t_n-t|^{1+\varepsilon}\longrightarrow0.
> $$
> 延拓构造给出 $X_{t_n}\to\widetilde X_t$ 几乎必然，概率极限的唯一性于是给出 $P(\widetilde X_t=X_t)=1$，证明它确为修改。
>
> 最后取可数个 $\alpha_j\uparrow\varepsilon/p$，对每个阶数重复上述构造。所得连续修改互相不可区分，可在共同概率为 $1$ 的事件上使用同一个修改。对任意 $0<\alpha<\varepsilon/p$，选 $\alpha_j>\alpha$，再用 $|t-s|^{\alpha_j}\le|t-s|^\alpha$，便得到所有严格较小阶数的正则性。[^3]

## 四阶矩能给出多少正则性

标准布朗运动满足 $\mathbb E|B_t-B_s|^4=3|t-s|^2$，所以可取 $p=4$、$\varepsilon=1$，得到任意小于 $1/4$ 的正 Hölder 指数。只用二阶矩时右侧幂次恰为一，达不到该判据的要求。提高矩阶可继续改进这个界。

## Brownian 阶数

Brownian 增量满足 $p$ 阶矩为 $c_p|t-s|^{p/2}$，所以 $\varepsilon=p/2-1$，可得任意 $\alpha<1/2-1/p$。让 $p$ 取任意大的整数，得到所有 $\alpha<1/2$；不能把严格不等式端点自动补成 $1/2$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，Theorem 2.9、Corollary 2.11。

[^2]: Russell Lyons，*Stochastic Calculus: Lecture notes based on the book by J.-F. Le Gall*，课程讲义，2025年8月10日，Theorem 2.9。

[^3]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，Theorem A.2.20。
