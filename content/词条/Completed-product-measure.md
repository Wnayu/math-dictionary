---
title: "乘积测度的完备化（Completion of the product measure）"
aliases:
  - "乘积测度的完备化"
  - "Completion of the product measure"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



即使两个因子测度都是完备的，其乘积也可能不完备。乘积测度的完备化（completion of the product measure）使乘积可测零集的每个子集都成为可测集。[^2][^3]

## 定义

设 $(X,\mathcal A,\mu)$、$(Y,\mathcal B,\nu)$ 为 σ-有限测度空间，在[乘积 σ-代数（Product sigma-algebra）](Product-sigma-algebra.md) $\mathcal A\otimes\mathcal B$ 上构造[乘积测度（Product measure）](Product-measure.md) $\mu\otimes\nu$ 后，取其[完备化（completion）](Complete-measure.md)，记为
$$
(X\times Y,\overline{\mathcal A\otimes\mathcal B},\overline{\mu\otimes\nu}).
$$
令 $\lambda=\mu\otimes\nu$。集合 $E$ 属于 $\overline{\mathcal A\otimes\mathcal B}$，当且仅当存在 $B,N\in\mathcal A\otimes\mathcal B$，使得
$$
E\triangle B\subseteq N,\qquad \lambda(N)=0.
$$
此时 $\overline\lambda(E)=\lambda(B)$。其中 $E\triangle B=(E\setminus B)\cup(B\setminus E)$ 是对称差（symmetric difference）。

## 例：二维 Lebesgue 可测集与一维截面

在 $[0,1]$ 上取完备的 Lebesgue 测度 $m$，设 $V\subseteq[0,1]$ 为非 Lebesgue 可测集。$E=\{0\}\times V$ 包含于乘积可测零集 $\{0\}\times[0,1]$，故在完备化中可测且测度为零。[^3]

记 $\mathcal L=\mathcal L^1$、$\mathcal L^2$ 分别为一维、二维 [Lebesgue 可测集的 σ-代数（Lebesgue sigma-algebra）](Lebesgue-measure.md)；此处的上标 $2$ 表示维数。上述集合不属于 $\mathcal L\otimes\mathcal L$：若属于，则所有截面都一维 Lebesgue 可测，而它在 $x=0$ 的[截面（section）](Section-of-a-set.md)恰为 $V$，矛盾。因此
$$
\mathcal L\otimes\mathcal L\subsetneq\mathcal L^2.
$$
在 $\mathbb R^n$ 上，$n$ 维 Lebesgue 测度是 $n$ 个一维 Lebesgue 测度的乘积的完备化。当 $n\ge2$，同样考虑 $\{0\}^{n-1}\times V$，得 $\mathcal L^{\otimes n}\subsetneq\mathcal L^n$。[^1][^2][^4]

## 完备化中的可测集及其截面

设第二个因子 $(Y,\mathcal B,\nu)$ 完备。若 $E$ 对 $\overline\lambda$ 可测，则对 $\mu$-几乎每个 $x$，截面 $E_x$ 都属于 $\mathcal B$。

> [!proof]- 证明
> 如定义中取 $B,N$。由乘积测度的截面积分公式，
> $$
> 0=\lambda(N)=\int_X\nu(N_x)\,d\mu(x).
> $$
> 故 $\nu(N_x)=0$ 对 $\mu$-几乎每个 $x$ 成立。由 $E_x\triangle B_x\subseteq N_x$ 及 $\nu$ 的完备性，在这些 $x$ 处有 $E_x\in\mathcal B$ 且 $\nu(E_x)=\nu(B_x)$。

第二个因子的完备性不能直接省略。设 $X=\{a\}$，$\mu(\{a\})=1$，而 $\nu$ 不完备。取 $\nu$-可测零集 $N$ 和不可测子集 $V\subset N$。则 $\{a\}\times V$ 属于乘积的完备化，但在唯一的点 $a$ 处截面为 $V$，不可测。

## 完备测度空间上的 Fubini–Tonelli 定理

现在设两个因子测度都完备且 $\sigma$-有限。若 $f$ 对完备化可测且非负，或 $f\in L^1(\overline\lambda)$，则 $f_x$ 对 $\mu$-几乎所有 $x$ 都是 $\mathcal B$-可测的，$f^y$ 对 $\nu$-几乎所有 $y$ 都是 $\mathcal A$-可测的。若 $f\in L^1(\overline\lambda)$，相应的截面还几乎处处可积。将内积分在例外零集上取零，有[^1][^2][^4]
$$
\begin{aligned}
\int f\,d\overline\lambda
&=\int_X\left(\int_Y f(x,y)\,d\nu(y)\right)d\mu(x)\\
&=\int_Y\left(\int_X f(x,y)\,d\mu(x)\right)d\nu(y).
\end{aligned}
$$
在非负情形两边允许为 $+\infty$。

> [!proof]- 取对原乘积 σ-代数可测的函数
> Folland 命题 2.12 保证存在一个 $\mathcal A\otimes\mathcal B$-可测函数 $g$，使 $f=g$ 在某个原乘积可测零集 $N$ 之外成立。若 $f\ge0$，可令 $g$ 在 $N$ 上也取零，保证 $g\ge0$。[^2]
>
> 如上，$\nu(N_x)=0$ 对几乎所有 $x$ 成立，故由 $\nu$ 的完备性，$f_x$ 可测且与 $g_x$ 几乎处处相等。同理，$f^y$ 与 $g^y$ 对几乎所有 $y$ 也有这一性质。应用原乘积空间上的[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)或[Fubini 定理（Fubini theorem）](Fubini-theorem.md)于 $g$，再用 $\int g\,d\lambda=\int f\,d\overline\lambda$，即可得到等式。

**注**：上面的竖线例子说明，不能把结论中的“几乎所有截面”改成“每个截面”。

## 相关词条

[完备测度（complete measure）](Complete-measure.md) · [乘积σ-代数（Product sigma-algebra）](Product-sigma-algebra.md) · [Fubini定理（Fubini theorem）](Fubini-theorem.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 3 页，Exercise 1.11 及第 17 页，Theorem 1.34(3)。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，第 48 页，Proposition 2.12，第 68–69 页，Theorem 2.39（The Fubini–Tonelli Theorem for Complete Measures）、Exercise 49 及 §2.6 第 70 页的定义。

[^3]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§11.2，第 95 页，乘积测度不完备的例子。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1，第 5 页，Exercises 1.1.4–1.1.5，及第 12–13 页，Theorem 1.1.23。
