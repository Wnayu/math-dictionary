---
title: "复测度的极分解（Polar decomposition of a complex measure）"
aliases:
  - "复测度的极分解"
  - "Polar decomposition of a complex measure"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



复复测度的极分解（polar decomposition of a complex measure）是将[复测度（Complex measure）](Complex-measure.md) $\nu$ 表为关于其全变差的积分，密度几乎处处取值于单位圆。Folland 命题 3.13(b) 给出这个结论，Chalendar 和 Partington 在第 9 页将它称作 polar decomposition。[^1][^2]

## 定理

设 $\nu$ 为 $(X,\mathcal A)$ 上的复测度，$|\nu|$ 为其[全变差测度（Total variation measure）](Total-variation-measure.md)。则存在可测函数 $h:X\to\mathbb C$ 使[^1]
$$
d\nu=h\,d|\nu|,\qquad |h|=1\quad|\nu|\text{-a.e.}
$$
这里 $d\nu=h\,d|\nu|$ 表示对每个 $E\in\mathcal A$ 都有 $\nu(E)=\int_Eh\,d|\nu|$。$h=d\nu/d|\nu|$ 是[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)，在 $|\nu|$-几乎处处意义下唯一。对任意 $g\in L^1(|\nu|)$，有 $\int g\,d\nu=\int gh\,d|\nu|$。[^2]

**注**：可以在 $\{|h|\ne1\}$ 上令 $h=1$，从而选取处处模为 $1$ 的可测代表。若 $\nu=0$，则 $|\nu|=0$，取 $h\equiv1$ 即可。

> [!proof]- 证明
> 因为 $|\nu(E)|\le|\nu|(E)$，所以 $\nu\ll|\nu|$，即 $\nu$ 关于 $|\nu|$ [绝对连续（absolutely continuous）](Absolute-continuity-of-measures.md)。复测度的全变差有限，故可用[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)得到 $d\nu=h\,d|\nu|$。由具有密度的复测度的全变差公式，
> $$
> d|\nu|=|h|\,d|\nu|.
> $$
> 两边相对于 $|\nu|$ 的密度分别为 $1$ 和 $|h|$，由密度唯一性，$|h|=1$ 几乎处处。

## 例：具有密度的复测度

设 $\mu$ 是非负测度，$f\in L^1(\mu;\mathbb C)$，$d\nu=f\,d\mu$。则 $d|\nu|=|f|\,d\mu$。因 $\{f=0\}$ 是 $|\nu|$-零集，可取
$$
h(x)=
\begin{cases}
f(x)/|f(x)|,&f(x)\ne0,\\
1,&f(x)=0.
\end{cases}
$$
这与 Folland 对复值函数使用的 $\operatorname{sgn}f$ 只可能在 $\{f=0\}$ 上不同。对每个可测集 $E$，$\int_E h\,d|\nu|=\int_Eh|f|\,d\mu=\int_E f\,d\mu$。[^1]

例如在 $[0,1]$ 上令 $d\nu=x e^{2\pi i x}\,dx$，则 $d|\nu|=x\,dx$，可取 $h(x)=e^{2\pi i x}$。因 $|\nu|(\{0\})=0$，改变 $h(0)$ 不影响任何可测集上的积分。

## 单位圆上的取值与辐角

选取满足 $|h(x)|=1$ 的代表，可写作 $h(x)=e^{i\theta(x)}$。其中 $\theta(x)$ 为 $h(x)$ 的辐角（argument）。例如 $h=1,-1,i$ 可依次取 $\theta=0,\pi,\pi/2$。取 $-\pi<\theta\le\pi$，可将 $\theta$ 选为可测函数。[^2][^3]

> [!proof]- 可测性的证明
> 写 $h=u+iv$。在 $\{v\ge0\}$ 上取 $\theta=\arccos u$，在 $\{v<0\}$ 上取 $\theta=-\arccos u$。因 $u^2+v^2=1$，有 $\cos\theta=u$、$\sin\theta=v$。两部分的定义域可测，且 $\arccos$ 在 $[-1,1]$ 上连续，故 $\theta$ 可测。

**注**：$h$ 是定义在 $X$ 上的复值函数，$\theta$ 是实值函数。集合 $E$ 上的积分 $\int_E h\,d|\nu|$ 可以因抵消而为零，因而 $\nu(E)$ 未必有辐角。

## 有限有符号测度与两点复测度

对有限有符号测度，设 $(P,N)$ 是[Hahn 分解（Hahn decomposition）](Hahn-decomposition-theorem.md)，则可取 $h=\mathbf1_P-\mathbf1_N$，其中 $\mathbf1_P,\mathbf1_N$ 是[指示函数（indicator functions）](Measurable-function.md)。这是因为 $\int_E h\,d|\nu|=\nu^+(E)-\nu^-(E)=\nu(E)$。[^1]

再看一个取非实值的例子。在含有不同点 $a,b$ 的离散可测空间上，取
$$
\nu=2\delta_a+3i\delta_b\qquad(a\ne b),
$$
其中 $\delta_a,\delta_b$ 是在 $a,b$ 处的[Dirac 测度（Dirac measure）](Dirac-measure.md)。则 $|\nu|=2\delta_a+3\delta_b$，可取 $h(a)=1$、$h(b)=i$。其余点可令 $h=1$。

## 相关词条

[复测度（Complex measure）](Complex-measure.md) · [全变差测度（Total variation measure）](Total-variation-measure.md) · [Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.3，第 93–94 页，Theorem 3.12、Proposition 3.13(a)–(c)，另见 §2.1，第 46 页，复值函数的极分解。

[^2]: Isabelle Chalendar、Jonathan R. Partington，*Modern Approaches to the Invariant-Subspace Problem*，Cambridge University Press，[§1.1，第 9 页](https://assets.cambridge.org/97811070/10512/excerpt/9781107010512_excerpt.pdf#page=9)，Variation of a complex measure and polar decomposition。

[^3]: R. W. Howell、J. H. Mathews，*Complex Analysis*，[§1.4](https://complexanalysis.org/web/sec_geometry-2.html)，Definitions 1.4.4、1.4.6，辐角与主值的约定。
