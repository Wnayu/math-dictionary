---
title: "Radon 变换（Radon transform）"
aliases:
  - "Radon 变换"
  - "Radon transform"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把函数沿一族平行超平面积分，可以从一个多元函数得到一个关于超平面位置的一元函数。[^1]

## 定义

设 $f\in\mathcal S(\mathbb R^d)$，$\omega$ 是单位向量，$t\in\mathbb R$。定义
$$
Rf(\omega,t)=\int_{\omega^\perp}f(t\omega+y)\,dy,
$$
其中 $dy$ 是垂直于 $\omega$ 的子空间上的 $(d-1)$ 维 Lebesgue 测度。

## 与 Fourier 变换的关系

固定 $\omega$，只对 $t$ 做一维[Fourier 变换（Fourier transform）](Fourier-transform.md)，则
$$
\int_{\mathbb R}Rf(\omega,t)e^{-2\pi i rt}\,dt=\widehat f(r\omega).
$$
事实上，正交分解 $x=t\omega+y$ 给出 $dx=dt\,dy$ 和 $\omega\cdot x=t$。对左端用[Fubini 定理（Fubini theorem）](Fubini-theorem.md)即得等式。

## 例

取 $f(x)=e^{-\pi |x|^2}$。因 $|t\omega+y|^2=t^2+|y|^2$，积分分解为 $e^{-\pi t^2}\int_{\omega^\perp} e^{-\pi |y|^2}dy=e^{-\pi t^2}$，与方向 $\omega$ 无关。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 235 页，§1.12.5，沿超平面积分及其一维 Fourier 变换。
