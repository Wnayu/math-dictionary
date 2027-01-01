---
title: "高斯波包（Gaussian wave packet）"
aliases:
  - "高斯波包"
  - "Gaussian wave packet"
  - "高斯函数的 Fourier 变换"
  - "Fourier transform of Gaussians"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



高斯波包带有位置、频率和宽度三个参数。改变宽度时，空间和频率方向的集中程度会反向变化。[^1]

## 高斯函数的变换

若 $R>0$，置 $g_R(x)=R^{-d}\exp(-\pi |x|^2/R^2)$，则
$$
\widehat{g_R}(\xi)=\exp(-\pi R^2|\xi|^2).
$$

> [!proof]- 证明
> 先取 $d=1,R=1$，记 $g(x)=e^{-\pi x^2}$。由 $g'=-2\pi xg$ 和[Schwartz 空间（Schwartz space）](Schwartz-space.md)中的微分公式，$\widehat g'=-2\pi \xi\widehat g$。又 $\widehat g(0)=\int_{\mathbb R}e^{-\pi x^2}\,dx=1$，解此微分方程即得 $\widehat g(\xi)=e^{-\pi\xi^2}$。再取坐标乘积并作变量代换得到一般情形。

## 单位范数的波包

固定 $x_0,\xi_0\in\mathbb R^d$。令
$$
\psi(x)=2^{d/4}R^{-d/2}
 e^{2\pi i\,\xi_0\cdot x}e^{-\pi |x-x_0|^2/R^2}.
$$
则 $\|\psi\|_2=1$，$\psi$ 在空间中以 $x_0$ 为中心，$\widehat\psi$ 的模为
$$
|\widehat\psi(\xi)|=2^{d/4}R^{d/2}e^{-\pi R^2|\xi-\xi_0|^2}.
$$
参见[Heisenberg 不确定性原理（Heisenberg uncertainty principle）](Heisenberg-uncertainty.md)。

**注**：合订稿第 228 页在振幅中写作 $2^{d/2}$。由于 $\int e^{-2\pi |x|^2/R^2}dx=R^d2^{-d/2}$，单位 $L^2$ 范数所需的振幅因子为 $2^{d/4}$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 226、228 页，Exercise 1.12.32 和 Remark 1.12.12。下文重新计算了单位范数所需的系数。
