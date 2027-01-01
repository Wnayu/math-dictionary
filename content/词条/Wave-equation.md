---
title: "波动方程（Wave equation）"
aliases:
  - "波动方程"
  - "Wave equation"
  - "三维波动方程"
  - "Three-dimensional wave equation"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在三维空间中，自由波动方程在时刻 $t>0$、位置 $x$ 的解可由初值在以 $x$ 为心、半径为 $t$ 的球面上的数据表示。[^1]

## 初值问题

考虑 $u_{tt}=\Delta u$，初始位移 $u(0,x)=f(x)$，初始速度 $u_t(0,x)=g(x)$，其中 $f,g$ 均为 Schwartz 函数。令
$$
M_th(x)=\frac1{4\pi}\int_{S^2}h(x+t\omega)\,d\sigma(\omega)
$$
为球面平均，$d\sigma$ 是单位球面面积元。则
$$
u(t,x)=\partial_t(tM_tf(x))+tM_tg(x).
$$

## Fourier 表示

> [!proof]- 推导
> 做空间 Fourier 变换后，每个频率满足 $\widehat u_{tt}+(2\pi|\xi|)^2\widehat u=0$，解为
> $$
> \widehat u(t,\xi)=\cos(2\pi t|\xi|)\widehat f(\xi)
> +\frac{\sin(2\pi t|\xi|)}{2\pi|\xi|}\widehat g(\xi),
> $$
> 其中 $\xi=0$ 时第二个乘子取极限 $t$。以 $\xi$ 的方向为极轴，球面积分化为 $\tfrac12\int_{-1}^1 e^{2\pi it|\xi|s}\,ds$。乘上 $t$ 恰得第二个乘子，对时间求导则得到第一个乘子。

因此初始速度以一个球面上的测度作为卷积核。相比之下，[热核（Heat kernel）](Heat-kernel.md)在每个正时间、每个位置均为正。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 265–266 页，Exercise 1.13.40 的三维情形。
