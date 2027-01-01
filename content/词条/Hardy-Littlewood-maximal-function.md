---
title: "Hardy–Littlewood 极大函数（Hardy–Littlewood maximal function）"
aliases:
  - "Hardy–Littlewood 极大函数"
  - "Hardy–Littlewood maximal function"
  - "次线性"
  - "Sublinearity"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Hardy–Littlewood 极大函数（Hardy–Littlewood maximal function）在点 $x$ 处的值，是 $|f|$ 在以 $x$ 为中心、半径任意的球上的平均值的上确界。[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md)估计这个上确界超过给定数值的点集的测度。[^1]

## 定义

设 $f\in L^1_{\mathrm{loc}}(\mathbb R^d)$，即 $f$ 可测且在每个有界可测集上绝对可积。局部可积性（local integrability）见[Lebesgue 空间（Lp space）](Lp-space.md)。以 $m$ 表示 $d$ 维[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，以 $B(x,r)$ 表示球心为 $x$、半径为 $r>0$ 的开球。记
$$
A_rf(x)=\frac1{m(B(x,r))}\int_{B(x,r)}f(y)\,dy.
$$
中心 Hardy–Littlewood 极大函数（centered Hardy–Littlewood maximal function）为[^1][^2][^4]
$$
Mf(x)=\sup_{r>0}A_r|f|(x).
$$
Folland 将 $M$ 记为 $H$。$Mf$ 的值可以为 $+\infty$。例如 $f(y)=|y|$ 在 $\mathbb R$ 上局部可积，但 $A_r|f|(0)=r/2$，所以 $Mf(0)=+\infty$。[^1]

## 例：区间指示函数的极大函数

在 $\mathbb R$ 上令 $f=\mathbf1_{[0,1]}$。与 Folland 第 6 章习题 43 中的 $\mathbf1_{(0,1)}$ 相比，它只在两个端点上改变取值，所有区间平均值都相同。直接计算得[^1]
$$
Mf(x)=
\begin{cases}
\dfrac{1}{2(1-x)},&x\le0,\\
1,&0<x<1,\\
\dfrac1{2x},&x\ge1.
\end{cases}
$$

> [!proof]- 计算
> 若 $0<x<1$，取 $0<r<\min(x,1-x)$ 得平均值 $1$，其余平均值都不超过 $1$。若 $x>1$，平均值为
> $$
> A_rf(x)=
> \begin{cases}
> 0,&0<r\le x-1,\\
> (1-x+r)/(2r),&x-1<r<x,\\
> 1/(2r),&r\ge x.
> \end{cases}
> $$
> 中间一段为 $\frac12-\frac{x-1}{2r}$，随 $r$ 增大而增大。最后一段递减，所以最大值为 $1/(2x)$。若 $x=1$，则 $0<r\le1$ 时平均值恒为 $1/2$，更大的半径只会使它减小。由 $Mf(x)=Mf(1-x)$ 得到 $x\le0$ 的情形。

由两侧的积分，对 $1<p<\infty$ 有
$$
\|Mf\|_p^p
=1+2\int_1^\infty (2x)^{-p}\,dx
=1+\frac{2^{1-p}}{p-1}.
$$
因此 $(p-1)\|Mf\|_p\to1$ 当 $p\downarrow1$，而 $\|f\|_p=1$。确实，$(p-1)^{1-1/p}\to1$ 且 $(p-1)+2^{1-p}\to1$。在 $p=1$ 时两边的尾部积分均发散。

## 连续性、可测性与次线性

对 $r>0$，$(x,r)\mapsto A_r|f|(x)$ 联合连续。若 $(x_n,r_n)\to(x,r)$，则球的指示函数在球面 $\partial B(x,r)$ 之外逐点收敛，球面为 Lebesgue 零集。取一个包含这些球的有界球 $B$，被积函数由 $|f|\mathbf1_B$ 控制。由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)及 $m(B(x,r))=r^d m(B(0,1))$ 即得连续性。于是对每个 $\alpha\in\mathbb R$ 有
$$
\{Mf>\alpha\}=\bigcup_{r>0}\{A_r|f|>\alpha\}
$$
是开集，故 $Mf$ 满足[下半连续（lower semicontinuous）](Measurable-function.md)的定义，因而可测。[^1]

$M$ 是次线性算子（sublinear operator）。具体地，对 $c\in\mathbb C$ 和 $f,g\in L^1_{\mathrm{loc}}$ 有[^1][^3]
$$
M(cf)=|c|Mf,\qquad M(f+g)\le Mf+Mg.
$$
取 $0\cdot\infty=0$。第一式由 $|cf|=|c||f|$ 得到。第二式先对每个球使用 $|f+g|\le|f|+|g|$，再取上确界。若 $f=g$ 几乎处处，每个球上的平均值都相等，所以 $Mf=Mg$ 处处成立。

若 $f\in L^\infty$，则 $|f|\le\|f\|_\infty$ 几乎处处，从而 $Mf(x)\le\|f\|_\infty$ 对每个 $x$ 成立。若 $f\in L^1$，则由[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md)得 $Mf<\infty$ 几乎处处。

## 中心极大函数与非中心极大函数

非中心 Hardy–Littlewood 极大函数（uncentered Hardy–Littlewood maximal function）定义为[^1][^2][^4]
$$
M^*f(x)=\sup_{B\ni x}\frac1{m(B)}\int_B|f|\,dm.
$$
上确界取遍所有包含 $x$ 的欧氏开球。由于其中包括以 $x$ 为中心的球，且若 $x\in B(y,r)$ 则 $B(y,r)\subset B(x,2r)$，有
$$
Mf(x)\le M^*f(x)\le2^d Mf(x).
$$
这里右端的因子来自 $m(B(x,2r))/m(B(y,r))=2^d$。

在实轴上再取 $f=\mathbf1_{[0,1]}$。若 $x>1$，则 $M^*f(x)=1/x=2Mf(x)$。事实上，对包含 $x$ 的开区间 $(a,b)$，若 $a\ge1$，平均值为零。若 $a\le0$，平均值至多为 $1/(b-a)\le1/x$。若 $0<a<1$，则 $(1-a)/(b-a)\le (1-a)/(x-a)\le1/x$。取区间 $(0,x+\eta)$ 并令 $\eta\downarrow0$ ，平均值 $1/(x+\eta)$ 趋于 $1/x$。

**注**：这两个函数的定义只要求局部可积。对 $L^1(\mathbb R^d)$ 上的弱型 $(1,1)$ 估计，见[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md)。

## 相关词条

[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md) · [Lebesgue 点（Lebesgue point）](Lebesgue-point.md) · [Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.4，第 95–96、100 页，Lemma 3.16、Theorem 3.17 和 Exercise 23，§6.5，第 202、206、208 页，次线性、Corollary 6.35 和 Exercise 43。

[^2]: Philippe Jaming，*Harmonic Analysis, Operator Theory and Control*，Université de Bordeaux，第 5 章，Definition 5.1，centered 与 uncentered。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.11.3，第 193–194 页，sublinear operators 及非负算子的例子。

[^4]: Feng Liu、Qingying Xue 与 Pu Zhang，[Regularity and continuity of commutators of multilinear maximal operators](https://nyjm.albany.edu/j/2021/27-59v.pdf#page=2)，*New York Journal of Mathematics* 27，2021，第 1525 页。两种极大函数均用开球定义。
