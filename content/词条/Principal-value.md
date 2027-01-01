---
title: "柯西主值（Cauchy principal value）"
aliases:
  - "柯西主值"
  - "Cauchy principal value"
  - "主值"
  - "Principal value"
  - "主值分布"
  - "Cauchy主值"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



函数 $1/x$ 在原点附近不可积。对称地删去原点两侧的小区间后再取极限，可以定义一个[分布（Distribution in analysis）](Distribution-analysis.md)。[^1]

## 定义

在实线上，对 $\varphi\in C_c^\infty(\mathbb R)$ 置
$$
\left\langle\varphi,\operatorname{p.v.}\frac1x\right\rangle
=\lim_{\varepsilon\downarrow0}\int_{|x|>\varepsilon}\frac{\varphi(x)}x\,dx
=\int_0^\infty\frac{\varphi(x)-\varphi(-x)}x\,dx .
$$
若支集包含于 $[-R,R]$，右端绝对值至多是 $2R\|\varphi'\|_\infty$。这既说明极限存在，也给出分布的连续性估计。

## 对称性为何重要

若 $\varphi$ 在 $[-1,1]$ 上等于 $1$，将负半轴截到 $-a\varepsilon$，正半轴从 $b\varepsilon$ 开始，$a,b>0$，则这一段比对称截断多出 $\log(a/b)$。

## 与导数的关系

$\log|x|$ 局部可积，且
$$
D\log|x|=\operatorname{p.v.}\frac1x.
$$
> [!proof]- 证明
> 对 $-\int_{|x|>\varepsilon}\log|x|\,\varphi'(x)\,dx$ 分部积分。除截断的主值积分外，边界项为 $\log\varepsilon\,(\varphi(\varepsilon)-\varphi(-\varepsilon))$，其绝对值至多为 $2\varepsilon|\log\varepsilon|\|\varphi'\|_\infty$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.13，第 247、253–254 页，Exercise 1.13.12 和分布导数的例子。
