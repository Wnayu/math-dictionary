---
title: "Fourier–Stieltjes 变换（Fourier–Stieltjes transform）"
aliases:
  - "Fourier–Stieltjes 变换"
  - "Fourier–Stieltjes transform"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把 Fourier 积分中的函数密度换成有限测度，就可以对离散分布和奇异分布使用同一变换。[^1]

## 定义

设 $\nu$ 是局部紧交换群 $G$ 上总变差有限的复 Radon 测度。其 Fourier–Stieltjes 变换定义为
$$
\widehat\nu(\xi)=\int_G e^{-2\pi i\,\xi\cdot x}\,d\nu(x).
$$
它是对偶群上的有界连续函数，$|\widehat\nu(\xi)|\le|\nu|(G)$。若 $d\nu=f\,d\mu$，其中 $\mu$ 为 Haar 测度，$f\in L^1(G,\mu)$，这个定义就还原为[Fourier 变换（Fourier transform）](Fourier-transform.md)。

## 与特征函数的换算

若 $\nu$ 为 $\mathbb R^d$ 上的概率测度，取概率论中常用的[特征函数（Characteristic function）](Characteristic-function.md) $\varphi_\nu(t)=\int e^{it\cdot x}\,d\nu(x)$，则
$$
\widehat\nu(\xi)=\varphi_\nu(-2\pi\xi).
$$
例如 $\nu=(\delta_{-1}+\delta_1)/2$ 时，$\widehat\nu(\xi)=\cos(2\pi\xi)$。它有界、连续，却不随 $|\xi|\to\infty$ 而趋于零。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 216–217、236 页，Exercise 1.12.15 和 §1.12.5。注意 Fourier 变换与概率论特征函数的符号和尺度。
