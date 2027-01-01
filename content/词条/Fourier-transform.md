---
title: "Fourier 变换（Fourier transform）"
aliases:
  - "Fourier 变换"
  - "Fourier transform"
  - "Fourier 系数"
  - "Fourier coefficient"
  - "频率空间"
  - "Frequency space"
  - "物理空间"
  - "Physical space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Fourier 变换把函数与各个特征标的共轭相乘后积分，得到按频率编号的系数。[^1]

## 定义

设 $G$ 为局部紧交换群，$\mu$ 为非零[Haar 测度（Haar measure）](Haar-measure.md)。对 $f\in L^1(G,\mu)$，定义 $\widehat f:\widehat G\to\mathbb C$ 为
$$
\widehat f(\xi)=\int_G f(x)e^{-2\pi i\,\xi\cdot x}\,d\mu(x).
$$
这里 $\widehat G$ 是[Pontryagin 对偶群（Pontryagin dual）](Pontryagin-dual.md)。在 $\mathbb R^d$ 上，采用通常的内积及 Lebesgue 测度。特征标的模为 $1$，所以 $\|\widehat f\|_\infty\le\|f\|_1$。

## 平移与卷积

令 $\tau_a f(x)=f(x-a)$。直接换元得到
$$
\widehat{\tau_a f}(\xi)=e^{-2\pi i\,\xi\cdot a}\widehat f(\xi).
$$
若 $f,g\in L^1(\mathbb R^d)$，则 $\widehat{f\ast g}=\widehat f\,\widehat g$。其中卷积的定义见[Young 卷积不等式（Young’s convolution inequality）](Young-convolution.md)。由 Fubini 定理把二重积分换序，再令 $u=x-y$ 即可证明这个等式。

## 例

在 $\mathbb R$ 上取 $f=\mathbf1_{[-1/2,1/2]}$。直接积分得
$$
\widehat f(\xi)=
\begin{cases}
\sin(\pi\xi)/(\pi\xi),&\xi\ne0,\\
1,&\xi=0.
\end{cases}
$$
原函数的积分为 $1$，这正是零频率处的值。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 205–208、213、215–217、222–223 页，§§1.12.1、1.12.3，采用指数中含负号及因子 2π 的约定。
