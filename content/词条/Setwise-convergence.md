---
title: "测度的逐集收敛（Setwise convergence）"
aliases: ["setwise convergence", "逐集收敛"]
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



测度的逐集收敛（setwise convergence）要求对每个固定的可测集 $A$，实数列 $\mu_n(A)$ 都收敛到 $\mu(A)$。下面以有限正测度为例。术语见 Feinberg、Kasyanov 和 Liang 的定义 2.2。[^3]

## 定义与有界可测函数的积分

设 $\mu_n,\mu$ 为同一个[可测空间（Measurable space）](Measurable-space.md) $(X,\mathcal A)$ 上的有限正测度。若对每个 $A\in\mathcal A$ 都有 $\mu_n(A)\to\mu(A)$，则称 $\mu_n$ 逐集收敛于 $\mu$。这等价于对每个有界可测函数 $f:X\to\mathbb R$ 都有[^1][^3]
$$
\int f\,d\mu_n\to\int f\,d\mu
$$
复值函数可分别对实部与虚部使用同一结论。Bass 习题 7.26 考虑 $\mu_n(X)=1$ 的情形。[^1]

> [!proof]- 证明
> 若上述积分对每个有界可测 $f$ 都收敛，取 $f=\mathbf1_A$ 即得逐集收敛。
>
> 反之，若有逐集收敛，则对[简单函数（Simple function）](Simple-function.md)可由有限次线性运算得到积分收敛。令 $C=\sup_n\mu_n(X)+\mu(X)$。取 $A=X$ 得 $\mu_n(X)\to\mu(X)$，故 $C<\infty$。对任意 $\varepsilon>0$，由[简单函数逼近（approximation by simple functions）](Simple-function-approximation.md)可取简单函数 $s$ 使 $\sup_{x\in X}|f(x)-s(x)|\le\varepsilon$。于是
> $$
> \left|\int f\,d\mu_n-\int f\,d\mu\right|
> \le C\varepsilon+\left|\int s\,d\mu_n-\int s\,d\mu\right|.
> $$
> 先令 $n\to\infty$，再令 $\varepsilon\downarrow0$。概率测度情形 $C=2$。

若 $\mu_n$ 逐集收敛于 $\mu$，对非负可测函数 $f$，仍有[^1]
$$
\int f\,d\mu\le\liminf_{n\to\infty}\int f\,d\mu_n.
$$

> [!proof]- 证明
> 对 $M>0$ 取 $f\wedge M=\min(f,M)$，则 $\int(f\wedge M)\,d\mu=\lim_n\int(f\wedge M)\,d\mu_n\le\liminf_n\int f\,d\mu_n$。令 $M\uparrow\infty$，对左端应用[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)。

## 反例：无界可测函数的积分

在实轴上记 $\delta_x$ 为 $x$ 处的[Dirac 测度（Dirac measure）](Dirac-measure.md)。取 $\mu_n=(1-1/n)\delta_0+n^{-1}\delta_n$。对任一 Borel 集 $A$，有 $|\mu_n(A)-\delta_0(A)|\le1/n$。然而对 $f(x)=|x|$，每个 $\int f\,d\mu_n$ 都等于 $1$，而 $\int f\,d\delta_0=0$。

## 全变差收敛、逐集收敛与弱收敛

对 $\mathbb R^d$ 上的 Borel 概率测度有[^2][^3]
$$
\sup_A|\mu_n(A)-\mu(A)|\to0
\quad\Longrightarrow\quad
\mu_n\ \text{逐集收敛于}\ \mu
\quad\Longrightarrow\quad
\mu_n\Rightarrow\mu.
$$
第一个条件为全变差收敛（convergence in total variation）。这里 $A$ 遍历所有 Borel 集。最后一个条件为[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)，只需检验所有有界连续函数的积分。

弱收敛未必推出逐集收敛。由 $f(1/n)\to f(0)$ 对所有有界连续函数成立，知 $\delta_{1/n}\Rightarrow\delta_0$。取 $A=\{0\}$，则 $\delta_{1/n}(A)=0$，$\delta_0(A)=1$。[Portmanteau 定理（Portmanteau theorem）](Portmanteau-theorem.md)保证 $\mu(\partial A)=0$ 时有 $\mu_n(A)\to\mu(A)$，这里 $\partial A=\{0\}$ 不满足这个条件。

逐集收敛也未必推出全变差收敛。在 $[0,1]$ 上取 Lebesgue 测度 $m$，令
$$
r_n(x)=(-1)^{\lfloor 2^n x\rfloor},\qquad
\mu_n(A)=\int_A(1+r_n)\,dm,\quad n\ge1.
$$
则 $\mu_n$ 逐集收敛于 $m$，但取 $A_n=\{r_n=1\}$ 就有 $\mu_n(A_n)-m(A_n)=1/2$。

> [!proof]- 验证
> 每个 $r_n$ 在等长的 $2^n$ 个区间上交替取 $1$ 与 $-1$，故 $\int r_n\,dm=0$ 且 $\int |r_n|^2\,dm=1$。当 $k<n$ 时，在 $r_k$ 为常数的每个二进制区间中，$r_n$ 的积分均为零，因此 $\int r_kr_n\,dm=0$。
>
> 固定可测集 $A$，令 $a_n=\int_A r_n\,dm$。直接展开平方，得
> $$
> 0\le\int\left(\mathbf1_A-\sum_{n=1}^N a_n r_n\right)^2dm
> =m(A)-\sum_{n=1}^N a_n^2.
> $$
> 故 $a_n\to0$，即 $\mu_n(A)-m(A)\to0$。集合 $A_n$ 随 $n$ 改变，因此前述等式与逐集收敛相容。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§7.5，第 67 页，Exercise 7.26(1)–(2)。这里将概率测度的证明写成有限正测度的形式。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，§A.2.7，第 193–194 页，概率测度弱收敛的定义。

[^3]: E. A. Feinberg、P. O. Kasyanov、Y. Liang，[Fatou’s Lemma in Its Classical Form and Lebesgue’s Convergence Theorems for Varying Measures with Applications to Markov Decision Processes](https://www.ams.sunysb.edu/~feinberg/public/FKL22020.pdf#page=3)，*Theory of Probability and Its Applications* 65(2)，2020，第 272 页，Definitions 2.2–2.3、Remark 2.2。文中全变差以绝对值不超过 1 的函数取上确界，对概率测度是这里事件上确界的两倍。
