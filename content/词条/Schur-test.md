---
title: "Schur 判别法（Schur’s test）"
aliases:
  - "Schur 判别法"
  - "Schur’s test"
  - "积分算子"
  - "Integral operator"
  - "弱型 Schur 判别法"
  - "Weak-type Schur’s test"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



分别沿积分核的两个变量估计积分，可以得到算子在 $L^2$ 上的范数上界。[^1]

## 一阶积分界

设 $(X,\mu),(Y,\nu)$ 为 $\sigma$-有限测度空间，$K:X\times Y\to\mathbb C$ 可测，$Tf(y)=\int_X K(x,y)f(x)\,d\mu(x)$。若
$$
\begin{aligned}
\operatorname*{ess\,sup}_{x}\int_Y|K(x,y)|\,d\nu(y)&\le A,\\
\operatorname*{ess\,sup}_{y}\int_X|K(x,y)|\,d\mu(x)&\le B,
\end{aligned}
$$
则 $T:L^2(X)\to L^2(Y)$ 有界，范数至多为 $\sqrt{AB}$。

> [!proof]- 证明
> 对测度 $|K(x,y)|\,d\mu(x)$ 用[Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)，得到
> $$
> |Tf(y)|^2\le B\int_X |K(x,y)||f(x)|^2\,d\mu(x).
> $$
> 对 $y$ 再积分，由非负积分换序得右侧积分至多为 $AB\|f\|_2^2$，同时也说明原积分几乎处处绝对收敛。

## 弱型版本

令 $1<p_1,q_0<\infty$，假定 $\|K(x,\cdot)\|_{q_0,\infty}$ 与 $\|K(\cdot,y)\|_{p_1',\infty}$ 分别在几乎所有 $x$ 与 $y$ 上有统一上界，$p_1'$ 为共轭指数。则对 $0<\theta<1$，
$$
\frac1p=1-\theta+\frac{\theta}{p_1},\qquad
\frac1q=\frac{1-\theta}{q_0}
$$
给出 $T:L^p(X)\to L^q(Y)$ 的有界性。这里用的是[弱 Lp 空间（Weak Lp space）](Weak-Lp.md)的拟范数，应用见[Hardy–Littlewood–Sobolev 分数积分不等式（Hardy–Littlewood–Sobolev fractional integration inequality）](Hardy-Littlewood-Sobolev.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 201–204 页，Lemmas 1.11.14 和 1.11.17。先写出强型的两个一阶积分界，再说明弱型版本。
