---
title: "Lp 范数的对数凸性（Log-convexity of Lp norms）"
aliases:
  - "Lp 范数的对数凸性"
  - "Log-convexity of Lp norms"
  - "Lp 插值不等式"
  - "Interpolation of Lp norms"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



插值两个积分指数时，对数凸性所用的自变量是 $1/p$。例如 $1/2$ 是 $1$ 与 $0$ 的中点，对应 $L^2$ 介于 $L^1$ 与 $L^\infty$ 之间。[^1]

## 不等式

设 $0<p_0<p_1\le\infty$，$f\in L^{p_0}\cap L^{p_1}$。取 $0<\theta<1$，约定 $1/\infty=0$，令
$$
\frac1p=\frac{1-\theta}{p_0}+\frac{\theta}{p_1}.
$$
则 $f\in L^p$ 且 $\|f\|_p\le\|f\|_{p_0}^{1-\theta}\|f\|_{p_1}^\theta$。指数小于 $1$ 时，相应的量按[Lebesgue 空间（Lp space）](Lp-space.md)中的积分公式理解为拟范数。

> [!proof]- 证明
> 若 $p_1<\infty$，对 $|f|^{p(1-\theta)}$ 和 $|f|^{p\theta}$ 用[Hölder 不等式（Hölder inequality）](Holder-inequality.md)，取共轭指数 $p_0/(p(1-\theta))$ 和 $p_1/(p\theta)$。对结果取 $p$ 次方根即可。
>
> 若 $p_1=\infty$，则 $p(1-\theta)=p_0$。用 $\|f\|_\infty^{p-p_0}$ 控制剩余的幂。

## 例

取 $p_0=1,p_1=\infty,\theta=1/2$，得到 $\|f\|_2^2\le\|f\|_1\|f\|_\infty$。若 $|f|=c\mathbf1_E$ 且 $0<\mu(E)<\infty$，则两边同为 $c^2\mu(E)$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 181–183 页，Lemma 1.11.5。自变量是指数的倒数。
