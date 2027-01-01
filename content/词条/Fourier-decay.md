---
title: "Fourier 变换中的衰减与正则性（Decay and regularity under the Fourier transform）"
aliases:
  - "Fourier 变换中的衰减与正则性"
  - "Decay and regularity under the Fourier transform"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



乘以一个坐标与在对偶变量上求导互相对应。先检查可积性或导数条件，才能直接对积分求导或作分部积分。[^1]

## 衰减给出正则性

取[Fourier 变换（Fourier transform）](Fourier-transform.md)的核 $e^{-2\pi ix\cdot\xi}$。若 $f,x_j f\in L^1(\mathbb R^d)$，则 $\widehat f$ 对 $\xi_j$ 有连续偏导数，且
$$
\partial_{\xi_j}\widehat f=-2\pi i\,\widehat{x_j f}.
$$

> [!proof]- 证明
> 由 $|e^{it}-1|\le|t|$，沿第 $j$ 个坐标所取差商的被积函数模不超过 $2\pi |x_j f(x)|$。由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)可把极限移入积分。所得 Fourier 变换连续。

## 正则性给出衰减

若 $f$ 及其第 $j$ 个[弱导数（Weak derivative）](Distributional-derivative.md)均属于 $L^1$，则
$$
\widehat{\partial_j f}(\xi)=2\pi i\xi_j\widehat f(\xi).
$$
对光滑紧支集函数直接分部积分。一般情形可先用光滑截断，再卷积光滑近似恒等核，在函数与该偏导数的 $L^1$ 范数中同时逼近。由[Riemann–Lebesgue 引理（Riemann–Lebesgue lemma）](Riemann-Lebesgue-lemma.md)，当 $|\xi|\to\infty$ 时 $\xi_j\widehat f(\xi)\to0$。单独控制一个偏导数，并不给出垂直于该坐标轴方向的同阶衰减。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 222–223 页，Exercises 1.12.23–1.12.24。第二个公式用弱导数表述。
