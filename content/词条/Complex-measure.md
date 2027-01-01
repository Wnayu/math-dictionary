---
title: "复测度（Complex measure）"
aliases:
  - "复测度"
  - "Complex measure"
  - "相位"
  - "Phase"
  - "辐角"
  - "Argument"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



复测度（complex measure）是取值于 $\mathbb C$ 的可数可加集合函数。按 Folland 的约定，它不取无穷值。每个复测度的全变差都是有限测度。[^1]

## 复数的模与辐角

对非零复数 $z=|z|e^{i\theta}$，$|z|$ 称为模（modulus），$\theta$ 是一个辐角（argument，亦称相位 phase）。所有可能的辐角为 $\theta+2k\pi$，$k\in\mathbb Z$。单位复数 $e^{i\theta}=z/|z|$ 唯一确定。零没有确定的辐角。[^2][^3]

下文使用 Folland 对复数符号函数的约定[^1]
$$
\operatorname{sgn}z=
\begin{cases}
z/|z|,&z\ne0,\\
0,&z=0.
\end{cases}
$$
于是 $z=(\operatorname{sgn}z)|z|$ 对每个复数成立。

## 定义

在可测空间 $(X,\mathcal A)$ 上，复测度是映射 $\nu:\mathcal A\to\mathbb C$，满足 $\nu(\varnothing)=0$，并且对任意两两不交的可测集列 $(E_j)_{j\ge1}$ 有
$$
\nu\left(\bigcup_jE_j\right)=\sum_j\nu(E_j),
$$
其中右端级数绝对收敛（absolutely convergent），即 $\sum_j|\nu(E_j)|<\infty$。逐集取实部和虚部，令 $\nu_r(E)=\operatorname{Re}(\nu(E))$、$\nu_i(E)=\operatorname{Im}(\nu(E))$，则 $\nu_r,\nu_i$ 都是有限[有符号测度（Signed measure）](Signed-measure.md)，且 $\nu=\nu_r+i\nu_i$。反过来，任意两个有限有符号测度都可这样组成一个复测度。[^1]

**注**：非负测度只有在总质量有限时才是复测度；实数轴上的整个 Lebesgue 测度不属于这一类。

## 例：两个点上的复测度

在 $X=\{a,b\}$ 上取幂集为 $\sigma$-代数，$a\ne b$，令 $\nu=\delta_a+i\delta_b$。于是 $\nu(X)=1+i$，$|\nu(X)|=\sqrt2$，而 $|\nu|(X)=|\nu(\{a\})|+|\nu(\{b\})|=2$。对任意 $g:X\to\mathbb C$，有 $\int g\,d\nu=g(a)+ig(b)$，所以 $|\int g\,d\nu|\le |g(a)|+|g(b)|$。

## 由密度构造复测度

设 $\mu$ 是非负测度，$f\in L^1(\mu;\mathbb C)$，这里 $L^1$ 表示复值可积函数空间，见[Lebesgue 空间（Lp space）](Lp-space.md)。则 $\nu(E)=\int_E f\,d\mu$ 定义了复测度，写作 $d\nu=f\,d\mu$。其[全变差测度（Total variation measure）](Total-variation-measure.md)满足[^1]
$$
|\nu|(E)=\int_E|f|\,d\mu.
$$
例如以 $[0,2\pi]$ 上的 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)为 $\mu$，取 $f(x)=e^{ix}$，则 $\nu([0,2\pi])=0$，而 $|\nu|([0,2\pi])=2\pi$。

> [!proof]- 全变差有限
> 令 $\lambda=|\nu_r|+|\nu_i|$。实部与虚部均为有限有符号测度，所以 $\lambda(X)<\infty$。对每个可测集 $E$，
> $$
> |\nu(E)|\le|\nu_r(E)|+|\nu_i(E)|\le\lambda(E).
> $$
> 由全变差的极小性，$|\nu|\le\lambda$。又因 $\nu\ll\lambda$，[Radon–Nikodym 定理（Radon–Nikodym theorem）](Radon-Nikodym-theorem.md)给出某个 $f\in L^1(\lambda;\mathbb C)$ 使 $d\nu=f\,d\lambda$。因此每个复测度都可以由这样的密度构造。

## 积分与全变差

按 Folland 的定义，$L^1(\nu)=L^1(\nu_r)\cap L^1(\nu_i)$。这个空间等于 $L^1(|\nu|)$。对其中的函数 $g$ 定义如下积分，并有相应不等式。[^1]
$$
\int g\,d\nu=\int g\,d\nu_r+i\int g\,d\nu_i,
\qquad
\left|\int g\,d\nu\right|\leq\int|g|\,d|\nu|.
$$
> [!proof]- 证明
> 由 $|\nu_r(E)|,|\nu_i(E)|\le|\nu(E)|\le|\nu|(E)$ 和全变差的极小性，有 $|\nu_r|,|\nu_i|\le|\nu|$。反向有 $|\nu|\le|\nu_r|+|\nu_i|$。这就给出两个可积函数空间的等式。
>
> 取上面的表示 $d\nu=f\,d\lambda$。对指示函数直接有 $\int g\,d\nu=\int gf\,d\lambda$，再由线性和简单函数逼近推广到 $g\in L^1(|\nu|)$。于是
> $$
> \left|\int g\,d\nu\right|\le\int |g||f|\,d\lambda=\int |g|\,d|\nu|.
> $$
> 这个估计也表明对简单函数定义积分后取 $L^1(|\nu|)$ 极限会得到相同的积分。

## Radon–Nikodym 导数与极分解

若 $\mu$ 是 $\sigma$-有限非负测度，且 $\nu\ll\mu$（[绝对连续（absolute continuity）](Absolute-continuity-of-measures.md)），则存在 $f\in L^1(\mu;\mathbb C)$ 使 $d\nu=f\,d\mu$。去掉绝对连续假设，仍有关于 $\mu$ 的[Lebesgue 分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md)。特别地，取 $\mu=|\nu|$，总有 $\nu\ll|\nu|$，于是[^1]
$$
d\nu=h\,d|\nu|,\qquad |h|=1\quad |\nu|\text{-a.e.}
$$
其中 $h=d\nu/d|\nu|$ 是[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)，满足 $\nu(E)=\int_E h\,d|\nu|$。它在 $|\nu|$-[几乎处处（almost everywhere）](Almost-everywhere.md)取值于单位圆。写成 $h=e^{i\theta}$ 时，$\theta$ 是取实数值的辐角，$h$ 是取复数值的密度。具体构造和例子见[复测度的极分解（polar decomposition of a complex measure）](Polar-decomposition-of-measures.md)。

## 相关词条

[有符号测度（Signed measure）](Signed-measure.md) · [全变差测度（Total variation measure）](Total-variation-measure.md) · [复测度的极分解（polar decomposition of a complex measure）](Polar-decomposition-of-measures.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.3，第 93–94 页，complex measure 的定义、Theorem 3.12、Proposition 3.13、Exercise 18，另见 §2.1，第 46 页，复值函数的极分解与 sgn。

[^2]: NIST，*Digital Library of Mathematical Functions*，[§1.9(i)，式 (1.9.3)–(1.9.7)](https://dlmf.nist.gov/1.9#i)，modulus and phase。

[^3]: R. W. Howell、J. H. Mathews，*Complex Analysis*，[§1.4](https://complexanalysis.org/web/sec_geometry-2.html)，式 (1.4.1)、Definitions 1.4.2、1.4.4 和 1.4.6。
