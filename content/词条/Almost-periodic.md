---
title: "概周期函数（Almost periodic function）"
aliases:
  - "概周期函数"
  - "Almost periodic function"
  - "殆周期函数"
  - "概周期性"
  - "Almost periodicity"
  - "弱混合函数"
  - "Weakly mixing function"
  - "二次特征函数"
  - "Quadratic eigenfunction"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在一个固定范数下，若函数的所有平移形成相对紧集，就能用有限多个函数一致逼近这族平移。这个性质称为相应范数下的概周期性。[^1]

## Hilbert 空间表述

设 $U$ 为复 Hilbert 空间上的酉算子。若 $\{U^nf:n\in\mathbb Z\}$ 的闭包紧，称 $f$ 为概周期向量。在这里等价地，可以对任意 $\varepsilon>0$ 用有限个半径为 $\varepsilon$ 的球覆盖整条轨道，见[全有界性（Total boundedness）](Totally-bounded.md)。

若 $Uf=\lambda f$ 且 $|\lambda|=1$，轨道位于圆周 $\{zf:|z|=1\}$ 上，故 $f$ 概周期。有限个这样的向量之和也概周期。

## 相关与弱混合

一种精确的弱混合向量条件是
$$
\lim_{N\to\infty}\frac1N\sum_{r=1}^N|\langle U^rf,f\rangle|^2=0.
$$
非零特征向量不满足它，因为每一项都是 $\|f\|^4$。原书在有限组合问题中讨论相应的近似条件。

## 二次相位的例子

令 $f(a)=e^{2\pi i\theta a^2}$，则
$$
f(a+r)=e^{2\pi i\theta(2ar+r^2)}f(a).
$$
对于每个固定的 $r$，前面的乘子作为 $a$ 的函数是一个平移特征函数。它展示了原书所说的二次特征函数结构。密度问题的背景见[密度 Hales–Jewett 定理（Density Hales–Jewett theorem）](Density-Hales-Jewett.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.1，第 560–564 页，The finitary Furstenberg–Katznelson argument 中的平移、相关和特征函数。下文选定 Hilbert 空间范数给出精确定义。
