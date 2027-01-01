---
title: "Ornstein–Uhlenbeck 过程（Ornstein–Uhlenbeck process）"
aliases:
  - "Ornstein–Uhlenbeck 过程"
  - "Ornstein–Uhlenbeck process"
  - "OU process"
  - "OU 过程"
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



以下取一维 Ornstein–Uhlenbeck 过程（Ornstein–Uhlenbeck process，OU 过程）的 Brownian 运动驱动情形。Applebaum 的式 (4.9) 还允许更一般的 Lévy 驱动过程。[^2]

## 定义

设 $\theta>0$、$\mu\in\mathbb R$、$\sigma>0$，$B$ 为标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)。方程
$$
dX_t=\theta(\mu-X_t)dt+\sigma dB_t,\qquad X_0=x,
$$
的唯一强解称为 Ornstein–Uhlenbeck 过程，显式为
$$
X_t=\mu+(x-\mu)e^{-\theta t}+\sigma\int_0^t e^{-\theta(t-s)}dB_s.
$$
Le Gall 使用 $\mu=0,\sigma=1$ 的归一化；事实上 $(X_t-\mu)/\sigma$ 满足 $dY_t=-\theta Y_t\,dt+dB_t$。[^1]

> [!proof]- 证明
> 对 $Y_t=X_t-\mu$ 乘确定性积分因子 $e^{\theta t}$。[随机分部积分（Stochastic integration by parts）](Stochastic-integration-by-parts.md)没有协变差修正，因为积分因子为有限变差函数。于是 $d(e^{\theta t}Y_t)=\sigma e^{\theta t}dB_t$。积分后除以 $e^{\theta t}$ 即得公式。系数全局 Lipschitz，故 [SDE 存在唯一性（Existence and uniqueness of SDEs）](Existence-and-uniqueness-of-SDEs.md)保证该解唯一。

## 不同初值下解的差

由同一个 $B$ 驱动，从 $x,y$ 出发的两个解满足 $X^x_t-X^y_t=(x-y)e^{-\theta t}$。当 $x\ne y$ 时，两解的距离在 $t=(\log 2)/\theta$ 时等于初始距离的一半。

## 均值、协方差与平稳分布

初值确定时，随机积分的被积函数是确定性函数，任意有限个时刻的积分的线性组合仍是正态变量，故 $X$ 为[高斯过程（Gaussian process）](Gaussian-process.md)。由显式解得
$$
EX_t=\mu+(x-\mu)e^{-\theta t},\quad
\operatorname{Var}(X_t)=\frac{\sigma^2}{2\theta}(1-e^{-2\theta t}).
$$
对 $s\le t$，$\operatorname{Cov}(X_s,X_t)=\frac{\sigma^2}{2\theta}(e^{-\theta(t-s)}-e^{-\theta(t+s)})$，由 [Itô 等距（Itô isometry）](Ito-isometry.md)的交叉形式计算。

若初值独立于未来 Brownian 增量且服从 $N(\mu,\sigma^2/(2\theta))$，则 $X$ 为均值恒为 $\mu$ 的高斯过程，且是[平稳过程（Stationary process）](Stationary-process.md)，协方差为 $\sigma^2e^{-\theta|t-s|}/(2\theta)$。这是因为初值在协方差中增加的项恰为 $\sigma^2 e^{-\theta(t+s)}/(2\theta)$，它与确定初值时含有 $t+s$ 的一项抵消。高斯过程的有限维分布由均值和协方差确定。[^1] 初值固定为均值 $\mu$ 时，均值虽恒定，方差仍随时间变化，所以并不平稳。

其[生成元（infinitesimal generator）](Infinitesimal-generator.md)在函数 $f\in C_c^2(\mathbb R)$上为 $Lf(x)=\theta(\mu-x)f'(x)+\sigma^2f''(x)/2$。[^1]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§8.4.1，第 225–226 页，The Ornstein–Uhlenbeck Process。生成元用第 222 页 Theorem 8.7。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.3，第 242 页，式 (4.9)。§6.3，第 379–380 页，Langevin 方程及 Ornstein–Uhlenbeck process。
