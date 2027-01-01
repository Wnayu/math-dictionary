---
title: "Dirichlet 问题（Dirichlet problem）"
aliases:
  - "Dirichlet 问题"
  - "Dirichlet problem"
  - "调和函数"
  - "Harmonic function"
  - "调和测度"
  - "Harmonic measure"
  - "正则边界点"
  - "Regular boundary point"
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



Dirichlet 问题（Dirichlet problem）要求调和函数在边界取给定的值。对有界区域，[Brownian 运动（Brownian motion）](Brownian-motion.md)的退出分布给出解的积分表示。[^1][^2]

## 经典 Dirichlet 问题

设 $D\subset\mathbb R^d$ 为有界区域，即开且连通，$g\in C(\partial D)$。经典 Dirichlet 问题是寻找
$$
u\in C^2(D)\cap C(\overline D),\qquad \Delta u=0\text{ 于 }D,\qquad u|_{\partial D}=g.
$$
$\Delta u=\sum_i\partial_{ii}u$；满足 $\Delta u=0$ 的 $C^2$ 函数称为调和函数（harmonic function）。[^1]

令 $\tau_D=\inf\{t>0:B_t\notin D\}$。从 $x\in D$ 出发，$\tau_D<\infty$ 几乎必然，因为第一坐标几乎必然离开任一有界区间。若经典解存在，必有
$$
u(x)=E_x[g(B_{\tau_D})].
$$
因此经典解至多有一个。对 $A\in\mathcal B(\partial D)$，定义 $\omega_D^x(A)=P_x(B_{\tau_D}\in A)$。这是 $D$ 相对于 $x$ 的调和测度（harmonic measure）。于是 $u(x)=\int_{\partial D}g(y)\,\omega_D^x(dy)$。[^1]

> [!proof]- 证明：表示与唯一性
> 令 $D_n=\{y\in D:\operatorname{dist}(y,D^c)>1/n\}$，从 $x\in D_n$ 起，停在 $\tau_{D_n}$。连续路径在每个 $[0,s]$（$s<\tau_D$）上的像是 $D$ 内的紧集，故 $\tau_{D_n}\uparrow \tau_D$。由 [Itô 公式（Itô formula）](Ito-formula.md)，$\Delta u=0$ 使 $u(B)$ 的漂移消失，得到局部鞅。$u$ 在紧闭包 $\overline D$ 上有界，所以停止过程是真鞅。令子区域递增到 $D$、再令时间趋于无穷，路径连续性及[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)给出 $u(x)=E_xu(B_{\tau_D})=E_xg(B_{\tau_D})$。

## 例：区间的调和测度

在 $D=(0,L)$ 上取 $g(0)=0$、$g(L)=1$。方程 $u''=0$ 给出 $u(x)=x/L$。另一方面，若布朗运动从 $x$ 出发，退出位置只能为 $0$ 或 $L$，停止过程有界。由 $\mathbb E_x B_{\tau_D}=x$ 得 $P_x(B_{\tau_D}=L)=x/L$，与解析解相同。

## 正则边界点与外锥条件

若 $P_z(\tau_D=0)=1$，则边界点 $z$ 称为正则点（regular point）。此处取下确界时必须要求 $t>0$。退出期望在 $D$ 内调和，在每个正则边界点 $z$ 都有 $\lim_{D\ni x\to z}E_x[g(B_{\tau_D})]=g(z)$。故所有边界点都正则时，期望给出经典解。[^1][^2]

外锥条件（exterior cone condition）是正则性的充分条件。若存在以 $z$ 为顶点、开角为正的开锥 $V$ 和 $r>0$，使 $V\cap B(z,r)\subset D^c$，则 $z$ 为正则点。[^1][^2]

## 例：穿孔圆盘

在二维穿孔圆盘 $D=\{0<|x|<1\}$ 上，令外圆边界值为 $0$、孤立边界点 $0$ 的值为 $1$。这个 $g$ 在 $\partial D$ 上连续，但平面 Brownian 运动从非零点出发不击中原点，所以退出期望在 $D$ 内恒为零，不能连续取到原点处的值 $1$。故经典解不存在。[^1] 相关击中性质见 [Brownian 运动的常返与暂留（Brownian recurrence and transience）](Brownian-recurrence.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§7.2，第 187–193 页，Definitions 7.2、7.6、Proposition 7.7、Theorem 7.8，及第 193 页的 harmonic measure。第 205 页，Exercise 7.24。

[^2]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§9.5，第 432–435 页，Dirichlet problem，Theorems 9.5.2–9.5.4、9.5.7、9.5.10（Cone Condition）。regular point 的定义在第 434 页。
