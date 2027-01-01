---
title: "Marcinkiewicz 插值定理（Marcinkiewicz interpolation theorem）"
aliases:
  - "Marcinkiewicz 插值定理"
  - "Marcinkiewicz interpolation theorem"
  - "实插值法"
  - "Real interpolation method"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对次线性算子，两端的弱型估计可以给出中间的强型估计。关键在于对不同的函数值大小分别使用两个端点。[^1]

## 定理

设 $T$ 是次线性算子，在有限测度支集的简单函数上同时具有[弱型（Weak type）](Strong-weak-type.md) $(p_0,q_0)$、$(p_1,q_1)$。若 $0<p_j\le q_j\le\infty$ 且 $q_0\ne q_1$，则对 $0<\theta<1$，$T$ 具强 $(p_\theta,q_\theta)$ 型，其中
$$
\frac1{p_\theta}=\frac{1-\theta}{p_0}+\frac{\theta}{p_1},\qquad
\frac1{q_\theta}=\frac{1-\theta}{q_0}+\frac{\theta}{q_1}.
$$
结论首先指简单函数上的估计。

> [!proof]- 弱 (1,1) 型与强无穷型的情形
> 设 $\nu\{Tf\ge t\}\le A\|f\|_1/t$ 且 $\|Tf\|_\infty\le B\|f\|_\infty$，其中 $B>0$。对每个 $t>0$，置 $g=f\mathbf1_{\{|f|>t/(2B)\}}$。由 $T(f-g)\le t/2$ 几乎处处成立，得
> $$
> \nu\{Tf\ge t\}\le\frac{2A}{t}\int_{\{|f|>t/(2B)\}}|f|\,d\mu.
> $$
> 对 $1<p<\infty$，乘以 $pt^{p-1}$ 再从零积到无穷。用[Tonelli 定理（Tonelli theorem）](Tonelli-theorem.md)交换非负积分，内层为 $\int_0^{2B|f|}t^{p-2}\,dt$，于是
> $$
> \|Tf\|_p^p\le\frac{2Ap(2B)^{p-1}}{p-1}\|f\|_p^p.
> $$

## 与复插值比较

[Riesz–Thorin 插值定理（Riesz–Thorin interpolation theorem）](Riesz-Thorin-theorem.md)要求线性和端点强型估计，给出范数常数的几何平均。这里允许次线性和端点弱型估计，中间常数还会依赖指数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 193–198 页，Theorem 1.11.10。证明选取弱 (1,1) 型和强无穷型两个端点。
