---
title: "Young 卷积不等式（Young’s convolution inequality）"
aliases:
  - "Young 卷积不等式"
  - "Young’s convolution inequality"
  - "函数的卷积"
  - "Convolution of functions"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



卷积把一个函数沿平移后的另一个函数作加权平均。两个因子的可积指数一起决定输出的可积指数。[^1]

## 不等式

设 $1\le p,q,r\le\infty$ 且 $1/p+1/q=1+1/r$。若 $f\in L^p(\mathbb R^n)$、$g\in L^q(\mathbb R^n)$，则
$$
(f\ast g)(x)=\int_{\mathbb R^n} f(y)g(x-y)\,dy
$$
几乎处处绝对收敛，且 $\|f\ast g\|_r\le\|f\|_p\|g\|_q$。

> [!proof]- 证明
> 当 $1<q<\infty$，固定 $g$，考虑 $Tf=f\ast g$。由积分形式的[Minkowski 不等式（Minkowski inequality）](Minkowski-inequality.md)，$\|Tf\|_q\le\|f\|_1\|g\|_q$。由[Hölder 不等式（Hölder inequality）](Holder-inequality.md)，$\|Tf\|_\infty\le\|f\|_{q'}\|g\|_q$。
>
> 对这两个端点使用[Riesz–Thorin 插值定理（Riesz–Thorin interpolation theorem）](Riesz-Thorin-theorem.md)，得到所需的全部指数。先把估计用于 $|f|,|g|$ 就得到绝对收敛。$q=1$ 时交换因子后用积分不等式，$q=\infty$ 时只有 $p=1,r=\infty$，直接估计即可。

## 例

在实线上取 $f=g=\mathbf1_{[0,1]}$，则 $(f\ast g)(x)$ 是 $[0,1]$ 与 $[x-1,x]$ 交集的长度，即 $\max(1-|x-1|,0)$。作为概率密度，这是两个独立均匀随机变量之和的密度，参见[测度的卷积（Convolution of measures）](Convolution-of-measures.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.11，第 203–204 页，第 203 页关于欧氏空间卷积的定义和习题。
