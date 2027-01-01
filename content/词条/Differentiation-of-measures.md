---
title: "测度微分（Differentiation of measures）"
aliases:
  - "测度微分"
  - "Differentiation of measures"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



测度微分（differentiation of measures）研究测度在收缩的邻域上的比值。对欧氏空间中的正则 Borel 测度，以 Lebesgue 测度为分母，这个比值几乎处处收敛到绝对连续部分的[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)。[^1][^2][^3]

## 关于 Lebesgue 测度的逐点导数

设 $m$ 为 $\mathbb R^d$ 上的[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$B(x,r)$ 为半径 $r>0$ 的开球。设 $\nu$ 是非负、有符号或复 Borel 测度，且按 Folland §3.4 的约定是正则的（regular），即其[全变差测度（Total variation measure）](Total-variation-measure.md)在每个紧集上有限，且对每个 Borel 集 $E$ 有[^1]
$$
|\nu|(E)=\inf\{|\nu|(U):U\text{ 开},\ E\subseteq U\}.
$$
这第二个条件称为[外正则性（outer regularity）](Regularity-of-measures.md)。当极限存在时，将
$$
D\nu(x):=\lim_{r\downarrow0}\frac{\nu(B(x,r))}{m(B(x,r))}
$$
称为 $\nu$ 关于 $m$ 的逐点导数（pointwise derivative）。Folland 在第 95 页把这个极限记作 $F(x)$。[^1]

## 定理

由于 $|\nu|$ 在每个紧集上有限，它是 $\sigma$-有限的。写出 $\nu$ 关于 $m$ 的[Lebesgue 分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md)
$$
d\nu=f\,dm+d\nu_s,\qquad\nu_s\perp m.
$$
这里 $\nu_s\perp m$ 表示[互相奇异（mutually singular）](Mutually-singular-measures.md)，而 $\nu_{\mathrm{ac}}(E)=\int_E f\,dm$ 是绝对连续部分。则 $f\in L^1_{\mathrm{loc}}(m)$，即 $f$ 在每个紧集上绝对可积。对 $m$-几乎每个 $x$，[^1]
$$
\lim_{r\downarrow0}\frac{\nu(B(x,r))}{m(B(x,r))}=f(x).
$$
而且对上述每个 $x$ 和每一族规则收缩到 $x$ 的 Borel 集 $E_r$，也有 $\nu(E_r)/m(E_r)\to f(x)$。这里规则收缩（shrink nicely）指 $E_r\subseteq B(x,r)$ 且 $m(E_r)\ge c\,m(B(x,r))$，其中 $c>0$ 与 $r$ 无关。见[Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)。[^1]

## 例：Lebesgue 测度与 Dirac 测度之和

在实轴上取 $\nu=2m+3\delta_0$，其中 $\delta_0$ 为原点的[Dirac 测度（Dirac measure）](Dirac-measure.md)。对 $x\ne0$，当 $r<|x|$ 时，$\nu(B(x,r))/m(B(x,r))=2$。在 $x=0$ 处这个比值为 $2+3/(2r)$，趋于 $+\infty$。所以 $D\nu(x)=2$ 对 $m$-几乎每个 $x$ 成立，但 $\nu$ 仍在零点有质量 $3$。

## 逐点导数与 Radon–Nikodym 导数

在上述条件下，
$$
D\nu=\frac{d\nu_{\mathrm{ac}}}{dm}\quad m\text{-a.e.}
$$
特别地，若 $\nu=\delta_0$，则每个 $x\ne0$ 在充分小的开球上都有 $\nu(B(x,r))=0$，所以 $D\nu=0$ 在 $m$-几乎处处成立。此时 $\nu\ne0$，且因 $\nu(\{0\})=1$、$m(\{0\})=0$，不存在整个 $\nu$ 关于 $m$ 的 Radon–Nikodym 导数。

若另有 $\nu\ll m$（[绝对连续（absolute continuity）](Absolute-continuity-of-measures.md)），则 $\nu_s=0$，此时 $D\nu=d\nu/dm$ 在 $m$-几乎处处成立，从而 $D\nu=0$ 几乎处处才足以推出 $\nu=0$。

> [!proof]- 定理的证明
> 取满足 $m(S)=0$ 的 Borel 集 $S$，使 $\nu_s$ 集中在 $S$ 上。由于 $\nu_s=\nu|_S$、$\nu_{\mathrm{ac}}=\nu|_{S^c}$，有
> $$
> |\nu|=|\nu_s|+|\nu_{\mathrm{ac}}|=|\nu_s|+|f|m.
> $$
> 因此 $f$ 在紧集上可积。[Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md)已给出绝对连续部分关于所有这些 $E_r$ 的结论。令 $\lambda=|\nu_s|$。只需证明对 $m$-几乎每个 $x$，$\lambda(B(x,r))/m(B(x,r))\to0$，因为
> $$
> \frac{|\nu_s(E_r)|}{m(E_r)}
> \le \frac{1}{c}\frac{\lambda(B(x,r))}{m(B(x,r))}.
> $$
>
> 令 $A=S^c$，则 $m(A^c)=0$ 且 $\lambda(A)=0$。给定 $\varepsilon>0$，可取开集 $U\supseteq A$ 使 $\lambda(U)<\varepsilon$。为看清这一步，将 $A$ 写成有界 Borel 集 $A_j$ 的可数并。因 $|\nu|(A_j)<\infty$，由外正则性取开集 $U_j\supseteq A_j$，使 $|\nu|(U_j\setminus A_j)<2^{-j}\varepsilon$，$j\ge1$。利用 $\lambda(A_j)=0$ 和 $\lambda\le|\nu|$，取 $U=\bigcup_jU_j$ 即可。[^1]
>
> 对正整数 $k$ 令
> $$
> F_k=\left\{x\in A:\limsup_{r\downarrow0}
> \frac{\lambda(B(x,r))}{m(B(x,r))}>1/k\right\}.
> $$
> 对每个 $x\in F_k$ 选开球 $B_x\subset U$，以 $x$ 为中心，且 $m(B_x)<k\lambda(B_x)$。记 $V=\bigcup_{x\in F_k}B_x$。若 $V$ 非空，对任意 $0<b<m(V)$，由[Vitali 型覆盖引理（Vitali-type covering lemma）](Vitali-covering-lemma.md)中的测度估计选出有限个不交球 $B_i$，使
> $$
> b<3^d\sum_i m(B_i)
> \le3^d k\sum_i\lambda(B_i)
> \le3^d k\lambda(U)<3^d k\varepsilon.
> $$
> 故 $F_k$ 可被测度不超过 $3^d k\varepsilon$ 的开集覆盖。令 $\varepsilon\downarrow0$ 可知 $F_k$ 的 Lebesgue 外测度为零。去掉 $S\cup\bigcup_{k\ge1}F_k$ 后，球上比值的上极限为零，非负性给出极限也为零。再与绝对连续部分的结论合并即可。

**注**：[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)本身给出积分表示。这里求逐点极限还用到了欧氏球的覆盖引理和测度的正则性。

## 相关词条

[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md) · [Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md) · [Lebesgue 微分定理（Lebesgue differentiation theorem）](Lebesgue-differentiation-theorem.md) · [测度的正则性（Regularity of measures）](Regularity-of-measures.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.4，第 95 页，pointwise derivative，第 98–100 页，Theorems 3.21–3.22、regular 的定义及 Exercise 26。

[^2]: David Pollard，*Besicovitch’s Covering Theorem and Differentiation*，§5，Differentiation of measures，第 9–12 页。该讲义也考察一般参考测度的闭球比值。本文的开球版本与正则性约定采用 Folland。

[^3]: Lenya Ryzhik，[Lecture notes for Math 205A](https://math.stanford.edu/~ryzhik/STANFORD/STANF205-11/notes-205-11.pdf#page=47)，Stanford University，2011，§6.3，第 47–49 页，Definition 6.15 与 Theorem 6.20。前者用闭球的比值定义上下密度，后者假设分子对应的测度绝对连续。
