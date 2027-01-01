---
title: "Burkholder–Davis–Gundy 不等式（Burkholder–Davis–Gundy inequalities）"
aliases:
  - "Burkholder–Davis–Gundy 不等式"
  - "Burkholder–Davis–Gundy inequalities"
  - "BDG inequality"
  - "BDG 不等式"
type: theorem
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Burkholder–Davis–Gundy 不等式（简称 BDG 不等式）比较局部鞅的绝对值上确界与二次变差平方根的同阶矩。以下是连续局部鞅的版本，对每个 $p>0$ 成立。[^1][^2]

## 定理

设 $M$ 是从零出发的实值连续[局部鞅（local martingale）](Local-martingale.md)，$\tau$ 是[停时（Stopping time）](Stopping-time.md)，$p>0$。存在只依赖 $p$ 的常数 $0<c_p\le C_p<\infty$，使
$$
c_pE([M]_\tau^{p/2})\le E\left[\left(\sup_{0\le s\le\tau}|M_s|\right)^p\right]
\le C_pE([M]_\tau^{p/2}).
$$
允许两侧同时为无穷；若 $\tau=\infty$，用单调极限解释。$[M]$ 为[二次变差（quadratic variation）](Quadratic-variation.md)。[^1]

## 例：Brownian 运动的尺度变换

令 $M=B$ 为一维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)，停时为常数 $T>0$。由于 $[B]_T=T$，BDG 给出 $\mathbb E[\sup_{s\le T}|B_s|^p]$ 的上下界均为常数乘 $T^{p/2}$。布朗缩放还给出精确因子 $T^{p/2}\mathbb E[\sup_{s\le1}|B_s|^p]$。

## 二阶情形

$p=2$ 时可以取 $c_2=1,C_2=4$。

> [!proof]- 证明
> 令 $\rho_n=\tau\wedge n\wedge\inf\{t:|M_t|+[M]_t\ge n\}$。由连续性，$M^{\rho_n}$ 和 $[M]^{\rho_n}$ 均有界。由 $E M_{\rho_n}^2=E([M]_{\rho_n})$ 和 [Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)，
> $$
> E([M]_{\rho_n})\le E\sup_{s\le\rho_n}|M_s|^2\le4EM_{\rho_n}^2=4E([M]_{\rho_n}).
> $$
> 令 $n\to\infty$，由于 $\rho_n\uparrow\tau$，两边均可用单调收敛定理。

## 一般正数阶矩

> [!proof]- 由两个尾概率估计证明
> 以下是利用停时和二阶估计的推导。先以 $M^{\rho_n}$ 替代 $M$，记 $T=n$，于是 $X=\sup_{s\le T}|M_s|$ 和 $Y=[M]_T^{1/2}$ 都有界。取 $r>0$、$0<\delta<1$。
>
> 令 $\sigma$ 是 $|M|$ 首次达到 $r$ 的时刻，$\eta$ 是 $[M]_t-[M]_{t\wedge\sigma}$ 首次达到 $\delta^2r^2$ 的时刻。令 $N=M^\eta-M^\sigma$，则 $[N]_T\le\delta^2r^2\mathbf1_{\{X\ge r\}}$。在 $\{X\ge2r,Y<\delta r\}$ 上，$\eta>T$ 且 $\sup_{s\le T}|N_s|\ge r$。由二阶估计，
> $$
> P(X\ge2r)\le P(Y\ge\delta r)+4\delta^2P(X\ge r).
> $$
>
> 反过来，令 $\sigma$ 是 $[M]$ 首次达到 $r^2$ 的时刻，$\eta$ 是 $|M_t-M_{t\wedge\sigma}|$ 首次达到 $2\delta r$ 的时刻。仍令 $N=M^\eta-M^\sigma$，则 $|N_T|\le2\delta r\mathbf1_{\{Y\ge r\}}$。在 $\{Y\ge2r,X<\delta r\}$ 上，$\eta>T$ 且 $[N]_T\ge3r^2$。由 $E([N]_T)=EN_T^2$，
> $$
> P(Y\ge2r)\le P(X\ge\delta r)+\tfrac43\delta^2P(Y\ge r).
> $$
>
> 分别乘以 $pr^{p-1}$ 并在 $(0,\infty)$ 上积分。第一个不等式给出 $(2^{-p}-4\delta^2)EX^p\le\delta^{-p}EY^p$；第二个给出 $(2^{-p}-4\delta^2/3)EY^p\le\delta^{-p}EX^p$。取 $\delta=2^{-p/2-2}$，两个系数均为正。最后令 $n\to\infty$ 并用单调收敛，即得任意 $p>0$ 的双边估计。

## Brownian 随机积分的极大值估计

若 $H$ 可预测且对每个有限 $T$ 有 $\int_0^T|H_u|^2\,du<\infty$ 几乎必然，取 $M=\int H\,dB$。由 $[M]_T=\int_0^T|H_u|^2\,du$，
$$
E\sup_{s\le T}\left|\int_0^sH_u\,dB_u\right|^p
\le C_pE\left(\int_0^T|H_u|^2du\right)^{p/2}.
$$
当 $p=2$ 时，[Itô 等距（Itô isometry）](Ito-isometry.md)给出终点的二阶矩，上式还估计了整个区间上积分绝对值的上确界。这一估计可用于证明[随机微分方程的存在唯一性（Existence and uniqueness of SDEs）](Existence-and-uniqueness-of-SDEs.md)。

Le Gall 的 Theorem 5.16 陈述了全部 $p>0$ 的双边估计，正文证明一般的上界，并指向其他资料中的下界证明。上文另给出两个方向的停时推导。[^1][^2]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 124–126 页，Theorem 5.16（Burkholder–Davis–Gundy inequalities）及其证明。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 279–280 页，Proposition 15.7 与 Lemma 15.8（由非负过程的尾概率比较控制各阶矩）。
