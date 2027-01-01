---
title: "Lipschitz 延拓（Lipschitz extension）"
aliases:
  - "Lipschitz 延拓"
  - "Lipschitz extension"
  - "保 Lipschitz 常数的延拓"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



实值 Lipschitz 函数可以从任意非空子集延拓到整个度量空间，同时保留原来的 Lipschitz 常数。[^1]

## 定理与公式

设 $(X,d)$ 是[度量空间（Metric space）](Metric-space.md)，$\varnothing\ne K\subseteq X$，$f:K\to\mathbb R$ 满足 $|f(x)-f(y)|\le A d(x,y)$，$A\ge0$。令
$$
F(x)=\inf_{y\in K}\{f(y)+A d(x,y)\}.
$$
则 $F|_K=f$，且 $F$ 在 $X$ 上仍具有 Lipschitz 常数 $A$。

> [!proof]- 证明
> 固定 $z\in K$。由三角不等式，所有候选值都至少为 $f(z)-A d(x,z)$，而取 $y=z$ 给出有限上界。若 $x\in K$，所有候选值至少为 $f(x)$，且 $y=x$ 取等。最后 $d(x,y)\le d(x',y)+d(x,x')$，取下确界得 $F(x)\le F(x')+A d(x,x')$，交换 $x,x'$ 即得结论。

## 最大与最小延拓

任意这样的延拓 $G$ 都满足 $G(x)\le f(y)+A d(x,y)$，故 $F$ 逐点最大。将 $f$ 换为 $-f$ 再取负，得到逐点最小的延拓。取 $K=\{0\}\subset\mathbb R$，$f(0)=0$，$A=1$ 时，两个极端分别为 $|x|$ 和 $-|x|$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.10，第 154 页，Exercise 1.10.8。仅讨论实值函数。
