---
title: "几何 Brownian 运动（Geometric Brownian motion）"
aliases:
  - "几何 Brownian 运动"
  - "Geometric Brownian motion"
  - "GBM"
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



几何 Brownian 运动（geometric Brownian motion）是带漂移的 Brownian 运动取指数再乘以初值得到的过程。以下用 $r$ 表示 Applebaum 式 (5.31) 中的 $\mu$。[^2]

## 定义

给定 $r\in\mathbb R$、$\sigma>0$、$x>0$，令 $B$ 为标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)。方程
$$
dX_t=rX_tdt+\sigma X_tdB_t,\qquad X_0=x,
$$
的解为
$$
X_t=x\exp\!\left(\sigma B_t+(r-\tfrac12\sigma^2)t\right).
$$
因此所有有限时刻都严格为正，$\log(X_t/x)$ 为漂移 $(r-\sigma^2/2)t$ 加 Brownian 噪声。[^1]

> [!proof]- 证明
> 对右端定义的过程应用 [Itô 公式（Itô formula）](Ito-formula.md)：指数的一阶漂移为 $r-\sigma^2/2$，二阶修正补回 $\sigma^2/2$，得到 $dX=rXdt+\sigma XdB$。系数满足全局 Lipschitz 条件，由[随机微分方程的存在唯一性（Existence and uniqueness of SDEs）](Existence-and-uniqueness-of-SDEs.md)即得唯一性。

## 期望与中位数

当 $\sigma>0$ 且 $t>0$ 时，$\log X_t$ 为正态变量，故 $X_t$ 的中位数为 $x e^{(r-\sigma^2/2)t}$，而均值为 $xe^{rt}$。在 $0<r<\sigma^2/2$ 时二者变化方向相反。均值除以中位数等于 $e^{\sigma^2t/2}$。

## 方差与不相交区间上的比值

由正态分布的矩母函数，$E[X_t^p]=x^p\exp\{prt+p(p-1)\sigma^2t/2\}$ 对每个实数 $p$ 成立。取 $p=1,2$ 得
$$
EX_t=xe^{rt},\qquad \operatorname{Var}(X_t)=x^2e^{2rt}(e^{\sigma^2t}-1).
$$
对 $0\le s<t$ 有
$$
\frac{X_t}{X_s}=\exp\!\left(\sigma(B_t-B_s)
+\left(r-\frac{\sigma^2}{2}\right)(t-s)\right).
$$
每个比值只依赖相应区间的 Brownian 增量和区间长度。因此不相交区间上的这些比值相互独立，且每个比值的分布只依赖区间长度。加法增量一般不独立。例如当 $r=0$ 且 $0<s<t$ 时，$E[(X_t-X_s)^2\mid X_s]=X_s^2(e^{\sigma^2(t-s)}-1)$ 随 $X_s$ 改变，而 $X_s-X_0$ 确定 $X_s$。

贴现过程 $e^{-rt}X_t/x=\mathcal E(\sigma B)_t$ 是每个有限时域上的真鞅，见[随机指数（Stochastic exponential）](Stochastic-exponential.md)。若允许退化情形 $\sigma=0$，则 $X_t=xe^{rt}$。若改变初值，$x=0$ 时唯一解恒为零；$x<0$ 时同一公式成立且保持负号，但不再是正值过程。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§8.4.2，第 226 页，Geometric Brownian Motion。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§5.6，第 329 页，式 (5.31)（geometric Brownian motion）。
