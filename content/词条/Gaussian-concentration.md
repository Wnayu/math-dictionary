---
title: "高斯集中不等式（Gaussian concentration inequality）"
aliases:
  - "高斯集中不等式"
  - "Gaussian concentration inequality"
  - "高斯集中"
  - "Gaussian concentration"
  - "Maurey–Pisier 旋转方法"
  - "Maurey–Pisier argument"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



设 $X\sim N(0,I_n)$，$f:\mathbb R^n\to\mathbb R$ 为 $L$-Lipschitz 函数。$f(X)$ 偏离其均值的概率可以用与维数无关的高斯型尾界控制。[^1]

## 函数形式

对 $L>0,t>0$，有
$$
\mathbb P(|f(X)-\mathbb Ef(X)|\ge t)
\le 2\exp\left(-\frac{2t^2}{\pi^2L^2}\right).
$$
这里给出的常数来自旋转法，不主张最优。

> [!proof]- 证明
> 先设 $f$ 光滑，取独立同分布的 $Y$。令 $Z_\theta=Y\cos\theta+X\sin\theta$，则 $Z_\theta$ 和 $\dot Z_\theta$ 是独立的标准高斯向量。由条件 Jensen 不等式和微积分基本定理，
> $$
> \mathbb E e^{\lambda(f(X)-\mathbb Ef(X))}
> \le\mathbb E e^{\lambda(f(X)-f(Y))}
> \le\frac2\pi\int_0^{\pi/2}\mathbb E e^{(\pi\lambda/2)\nabla f(Z_\theta)\cdot\dot Z_\theta}\,d\theta .
> $$
> 给定 $Z_\theta$，内积为方差不超过 $L^2$ 的中心高斯量，因此右侧至多为 $\exp(\pi^2\lambda^2 L^2/8)$。用指数型 Markov 不等式并优化 $\lambda$，对 $f$ 和 $-f$ 各用一次。一般 Lipschitz 函数可以光滑卷积逼近，Lipschitz 常数不增且一致收敛。

## 集合形式

对非空可测集 $A$ 取 $f(x)=\operatorname{dist}(x,A)$。由 $f$ 的单侧估计可得
$$
\mathbb P(X\in A)\mathbb P(f(X)>t)\le e^{-ct^2}
$$
其中 $c>0$ 为绝对常数。事实上若 $\mathbb Ef\ge t/2$，控制第一个概率，否则控制第二个。这一版本不要求集合为凸，参见[Talagrand 集中不等式（Talagrand’s concentration inequality）](Talagrand-concentration.md)。

## 双侧估计的系数

原书的双侧公式省掉了前置系数。旋转论证分别控制两侧，相加时保留 $2$ 即给出上面可直接使用的估计。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.5，第 428–430 页，Propositions 3.5.6–3.5.7。双侧尾界保留前置系数，下面沿原书的旋转论证计算一个可用常数。
