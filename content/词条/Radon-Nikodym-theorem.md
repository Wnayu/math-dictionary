---
title: "Radon–Nikodym 定理（Radon–Nikodym theorem）"
aliases:
  - "Radon–Nikodym 定理"
  - "Radon–Nikodym theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对同一可测空间上的两个 $\sigma$-有限非负测度，Radon–Nikodym 定理（Radon–Nikodym theorem）给出[测度的绝对连续性（Absolute continuity of measures）](Absolute-continuity-of-measures.md)与密度表示的等价性。[^1]

## 定理

设 $\mu,\nu$ 是同一可测空间 $(X,\mathcal A)$ 上的 $\sigma$-有限非负测度。若 $\nu\ll\mu$（$\nu$ 相对于 $\mu$ [绝对连续（absolutely continuous）](Absolute-continuity-of-measures.md)），则存在非负可测、$\mu$-几乎处处有限的函数 $f$，使
$$
\nu(E)=\int_Ef\,d\mu\qquad(E\in\mathcal A).
$$
这样的函数在 $\mu$-几乎处处意义下唯一，称为[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)，记作 $d\nu/d\mu$。反过来，具有以上表示的测度 $\nu$ 必满足 $\nu\ll\mu$。若 $\nu(X)<\infty$，则 $f\in L^1(\mu)$。关于 $L^1$ 的定义见[Lebesgue 空间（Lp space）](Lp-space.md)。[^1][^2]

仍设 $\mu$ 是 $\sigma$-有限非负测度，$\nu\ll\mu$。若 $\nu$ 是 $\sigma$-有限有符号测度，则可取实值可测函数 $f$，其[正部和负部（positive and negative parts）](Measurable-function.md) $f^+,f^-$ 至少一个可积。若 $\nu$ 是有限有符号测度或复测度，则相应地有 $f\in L^1(\mu;\mathbb R)$ 或 $f\in L^1(\mu;\mathbb C)$。各情形均有几乎处处唯一性。[^1][^3]

> [!proof]- 证明
> 采用 Folland 定理 3.8 和笔记定理 1.46 的构造，先在两个有限非负测度的情形证明，再推广到 $\sigma$-有限情形。[^1][^3]
>
> 第一步，暂不假设 $\nu\ll\mu$，设 $\mu,\nu$ 都是有限非负测度。令
> $$
> \begin{aligned}\mathcal H&=\{h\ge0\text{ 可测}:\ \int_Eh\,d\mu\le\nu(E)\ \text{对每个 } E\in\mathcal A\},\\
> M&=\sup_{h\in\mathcal H}\int h\,d\mu.\end{aligned}
> $$
> $0\in\mathcal H$ 且 $0\le M\le\nu(X)<\infty$。若 $h,k\in\mathcal H$，将 $E$ 按 $\{h\ge k\}$ 分割可得
> $$
> \int_E\max(h,k)\,d\mu
> =\int_{E\cap\{h\ge k\}}h\,d\mu+\int_{E\cap\{h<k\}}k\,d\mu
> \le\nu(E),
> $$
> 故 $\mathcal H$ 对取最大值封闭。选 $h_n\in\mathcal H$ 使 $\int h_n\,d\mu\to M$，令 $g_n=\max(h_1,\ldots,h_n)\uparrow f$。[单调收敛定理（monotone convergence theorem）](Monotone-convergence-theorem.md)给出 $f\in\mathcal H$ 及 $\int f\,d\mu=M$。因此 $f<\infty$ 几乎处处，可在其无穷值零集上改取 $0$。
>
> 第二步，记 $f\mu$ 为[具有密度 $f$ 的测度（measure with density $f$）](Weighted-measure.md)，令 $\rho=\nu-f\mu$。两项均有限且 $f\mu\le\nu$，所以 $\rho$ 是有限非负测度。对每个正整数 $j$，将[Hahn 分解定理（Hahn decomposition theorem）](Hahn-decomposition-theorem.md)用于 $\rho-\mu/j$，以 $P_j,Q_j$ 分别表示所得正集和负集。
>
> 对任意 $E$，$\rho(E\cap P_j)\ge\mu(E\cap P_j)/j$，故
> $$
> \int_E(f+j^{-1}\mathbf1_{P_j})\,d\mu
> \le(f\mu)(E)+\rho(E\cap P_j)\le\nu(E).
> $$
> 若 $\mu(P_j)>0$，这个新密度的总积分严格大于 $M$，矛盾。因此 $\mu(P_j)=0$。令 $P=\bigcup_jP_j$、$Q=X\setminus P$，则 $\mu(P)=0$；又 $Q\subseteq Q_j$，从而
> $$
> 0\le\rho(Q)\le\mu(Q)/j\le\mu(X)/j\longrightarrow0.
> $$
> 由此 $\rho\perp\mu$。这已证明有限非负测度的[Lebesgue 分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md)。若再有 $\nu\ll\mu$，则 $0\le\rho\le\nu$ 给出 $\rho\ll\mu$，于是 $\rho(P)=\rho(Q)=0$，即 $\nu=f\mu$。
>
> 第三步，设 $\mu,\nu$ 均为 $\sigma$-有限非负测度且 $\nu\ll\mu$。取递增的可测集列 $A_n\uparrow X$、$B_n\uparrow X$，使 $\mu(A_n),\nu(B_n)<\infty$。令 $C_n=A_n\cap B_n$，$C_0=\varnothing$，$D_n=C_n\setminus C_{n-1}$。于是 $X=\bigsqcup_nD_n$，且 $\mu(D_n),\nu(D_n)$ 均有限。在各 $D_n$ 上应用有限情形得到密度 $f_n$，在 $D_n^c$ 上令 $f_n=0$，并置 $f=\sum_n f_n$。对每个可测集 $E$，
> $$
> \int_Ef\,d\mu=\sum_n\int_{E\cap D_n}f_n\,d\mu
> =\sum_n\nu(E\cap D_n)=\nu(E).
> $$
> 每个 $f_n$ 都可取为有限值，故 $f$ 可取为有限值。
>
> 若 $g$ 是另一密度，因 $\int_{D_n}g\,d\mu=\nu(D_n)<\infty$，在可测零集上重新取值后也可令 $g$ 处处有限。对 $E_{n,k}=D_n\cap\{f\ge g+1/k\}$，$f,g$ 的积分都不超过 $\nu(D_n)$，因而
> $$
> 0=\int_{E_{n,k}}(f-g)\,d\mu\ge k^{-1}\mu(E_{n,k}).
> $$
> 对 $n,k$ 取可数并，得 $\mu(f>g)=0$；交换二者得唯一性。
>
> 第四步，设 $\nu$ 是 $\sigma$-有限有符号测度。由 $\nu\ll\mu$ 得 $|\nu|\ll\mu$，故[Jordan 分解（Jordan decomposition）](Jordan-decomposition-theorem.md)中的 $\nu^+,\nu^-$ 都关于 $\mu$ 绝对连续。分别取密度 $f_+,f_-$，并在 Hahn 分解 $X=P\sqcup N$ 的 $N$ 上令 $f_+=0$，在 $P$ 上令 $f_-=0$。这不改变积分，因为 $\nu^+(N)=\nu^-(P)=0$。于是 $f=f_+-f_-$ 满足 $f^\pm=f_\pm$，且
> $$
> \int f^+\,d\mu=\nu^+(X),\qquad \int f^-\,d\mu=\nu^-(X).
> $$
> 至少一个积分有限，所以 $\int_E f\,d\mu$ 对每个 $E$ 都有定义。若 $\nu$ 有限，更有 $\int|f|\,d\mu=|\nu|(X)<\infty$。在 $|\nu|$ 有限的各个 $D_n$ 上，任一表示同一有符号测度的实值密度都可积。对两个密度之差使用第三步的比较，得到唯一性。
>
> 对复测度 $\nu$，分别处理实部和虚部。所得两个实值密度均可积，组合得到复值 $L^1$ 密度。若两个复值密度都满足积分等式，则由实部与虚部各自的唯一性即得结论。

## 密度的几乎处处唯一性

若 $f,g$ 都是同一有限非负测度关于 $\mu$ 的密度，先在 $\{f=\infty\}\cup\{g=\infty\}$ 这个 $\mu$-零集上将二者改为零。在 $E_k=\{f\ge g+1/k\}$ 上有
$$
\mu(E_k)/k\le\int_{E_k}(f-g)\,d\mu=0.
$$
对 $k\ge1$ 取并得 $\mu(\{f>g\})=0$，再交换 $f,g$ 即可。在任意可测零集上改变密度的取值，只要仍为可测函数，所有积分均不变。

## 反例：非 σ-有限的计数测度

在 $[0,1]$ 的 Borel 集上，[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$ 关于[计数测度（Counting measure）](Counting-measure.md) $\#$ 绝对连续，因为计数测度唯一的零集是空集。若存在密度 $f$，则对每个 $x$ 都有 $f(x)=\int_{\{x\}}f\,d\#=m(\{x\})=0$，这将推出 $m([0,1])=0$。计数测度在此处不满足 $\sigma$-有限性，因为测度有限的集合只能含有限个点。[^1]

## 密度的可积性

对上述非负或有符号测度，$\int_E |f|\,d\mu=|\nu|(E)$，所以 $f$ 在 $|\nu|$ 有限的每个可测集上可积。取实轴上的 Lebesgue 测度 $m$，则 $dm/dm=1$，而 $\int_{\mathbb R}1\,dm=\infty$。因此 $\sigma$-有限性不能保证 $f\in L^1(\mu)$。[^1][^3]

**注**：Terence Tao 合订稿的 Theorem 1.2.4 和 Corollary 1.2.5 在 $\sigma$-有限的假设下写了 $f\in L^1$。[^4] 在本条 $\nu\ll\mu$ 的情形，把 $E=X$ 代入上式可得
$$
f\in L^1(\mu)\quad\Longleftrightarrow\quad |\nu|(X)<\infty.
$$
若 $\nu$ 是非负测度，右边就是 $\nu(X)<\infty$。在一般的 Lebesgue 分解中，所需条件是绝对连续部分的全变差有限。

## 相关词条

[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md) · [Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md) · [Hahn 分解定理（Hahn decomposition theorem）](Hahn-decomposition-theorem.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.2，第 90–92 页，Theorem 3.8 和其后关于 Radon–Nikodym theorem 的说明、Exercise 13(a)，§3.3，第 93 页，Theorem 3.12。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§13.2，第 113–115 页，Theorem 13.4（目标测度有限），第 116 页，Exercises 13.1、13.3。

[^3]: 个人笔记，*Notes on Real Analysis*，§1.4，第 18、23–25 页，Exercise 1.37、Theorem 1.46、Exercise 1.47、Corollary 1.48。这里采用笔记中区分有限与 σ-有限情形的修订陈述。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2，第 20–21 页，Theorem 1.2.4、Corollary 1.2.5。全空间可积性的限制及反例见本条“密度的可积性”。
