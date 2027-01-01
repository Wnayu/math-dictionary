---
title: "随机微分方程（Stochastic differential equation）"
aliases:
  - "随机微分方程"
  - "Stochastic differential equation"
  - "SDE"
  - "Itô diffusion"
  - "扩散系数"
  - "Diffusion coefficient"
  - "漂移系数"
  - "Drift coefficient"
  - "爆炸时刻"
  - "Explosion time"
type: concept
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



以下讨论由 [Brownian 运动（Brownian motion）](Brownian-motion.md)驱动的随机微分方程（stochastic differential equation，SDE）。微分式 $dX_t=b(t,X_t)\,dt+\sigma(t,X_t)\,dB_t$ 表示下列积分等式。[^1][^2]

## 定义

设 $b:[0,\infty)\times\mathbb R^d\to\mathbb R^d$、$\sigma:[0,\infty)\times\mathbb R^d\to\mathbb R^{d\times m}$ 为局部有界的 Borel 函数。Itô 型 SDE 的一个解由带完备滤过的概率空间、相对于该滤过的 $m$ 维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md) $B$，以及连续适应的 $\mathbb R^d$ 值过程 $X$ 组成，使对每个 $T<\infty$，
$$
\int_0^T|b(s,X_s)|ds+\int_0^T\|\sigma(s,X_s)\|_{\mathrm{HS}}^2ds<\infty\quad\text{几乎必然},
$$
并且几乎必然对所有 $t$，
$$
X_t=X_0+\int_0^t b(s,X_s)ds+\int_0^t\sigma(s,X_s)dB_s.
$$
这里 $\|\sigma\|_{\mathrm{HS}}^2=\sum_{i,j}\sigma_{ij}^2$，第 $i$ 个随机积分分量为 $\sum_j\int\sigma_{ij}\,dB^j$。在 Le Gall 的定义中，连续路径在紧时间区间上有界，系数局部有界，故上述可积性自动成立。Kallenberg 的表述允许更一般的系数，对解直接要求相应的可积性。[^1][^3]

## 例：常系数方程的条件均值与条件方差

对一维常系数模型 $X_t=x+bt+\sigma B_t$，条件于 $\mathcal F_t$ 后，未来长度为 $h$ 的增量均值为 $bh$、方差为 $\sigma^2h$。因此除以 $h$ 后恰好得到 $b$ 与 $\sigma^2$。条件标准差为 $|\sigma|\sqrt h$，故这两个条件矩不能确定 $\sigma$ 的符号。

## 漂移、扩散与生成元

依 Applebaum 式 (6.30) 前后的约定，称 $b$ 为漂移系数（drift coefficient），称 $a=\sigma\sigma^{\mathsf T}$ 为扩散系数（diffusion coefficient）。$\sigma$ 是乘在 $dB$ 前的矩阵。时间齐次且满足书中 Lipschitz 条件时，相应的解称为 Itô 扩散（Itô diffusion）。[^2] 由随机积分的[二次协变差（Quadratic covariation）](Quadratic-covariation.md)公式，
$$
[X^i,X^j]_t=\int_0^t a_{ij}(s,X_s)ds.
$$
对 $f\in C^2(\mathbb R^d)$，由 [Itô 公式（Itô formula）](Ito-formula.md)，$f(X_t)-f(X_0)-\int_0^t L_sf(X_s)\,ds$ 是[局部鞅（Local martingale）](Local-martingale.md)，其中
$$
L_tf(x)=\sum_i b_i(t,x)\partial_i f(x)+\frac12\sum_{i,j}a_{ij}(t,x)\partial_{ij}f(x).
$$
若 $b,\sigma$ 与时间无关且全局 Lipschitz，解的转移半群是 Feller 半群。其无穷小生成元的定义域包含 $C_c^2(\mathbb R^d)$，在该子空间上的作用由上式给出。这个结论并未刻画生成元的整个定义域。[^1]

## 强解、弱解与爆炸时刻

[强解与弱解（Strong and weak solutions）](Strong-and-weak-solutions.md)的定义规定了概率空间、驱动过程与解的滤过之间的关系。Lipschitz 条件下的强解存在与路径唯一性见[随机微分方程的存在唯一性（Existence and uniqueness of SDEs）](Existence-and-uniqueness-of-SDEs.md)。

若只在爆炸时刻（explosion time） $\zeta$ 之前定义解，则用 $\tau_n=\inf\{t:|X_t|\ge n\}$ 等退出时刻逐步构造，$\zeta=\lim_n\tau_n$；全局解要求 $\zeta=\infty$ 几乎必然。局部 Lipschitz 本身不保证这一点。[^2][^3]

## 相关方程

两类线性方程的解分别见[几何 Brownian 运动（Geometric Brownian motion）](Geometric-Brownian-motion.md)、[Ornstein–Uhlenbeck 过程（Ornstein–Uhlenbeck process）](Ornstein-Uhlenbeck-process.md)。带跳跃驱动的版本见 [Lévy 驱动的随机微分方程（Lévy-driven SDE）](Levy-driven-SDE.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§8.1，第 210–211 页，Definitions 8.1–8.2。§8.3，第 220–224 页，Theorem 8.7 及其后的说明。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§6.2，第 363–365、375–376 页，式 (6.12)–(6.14)、explosion time。§6.3，第 380–381 页，式 (6.30) 及 Theorem 6.3.1（drift coefficient、diffusion coefficient、Itô diffusion）。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 18 章，第 335–337、340 页，式 (1)–(4)、(13) 和 Proposition 18.6。
