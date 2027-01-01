---
title: "Banach–Mazur 嵌入定理（Banach–Mazur embedding theorem）"
aliases:
  - "Banach–Mazur 嵌入定理"
  - "Banach–Mazur embedding theorem"
  - "Banach–Mazur 定理"
  - "Banach–Mazur theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



每个可分实赋范空间都可线性等距地嵌入 $C([0,1],\mathbb R)$。若原空间完备，则其像为闭子空间。[^1]

## 一般赋范空间的表示

任意赋范空间 $X$ 都可线性等距地嵌入某个有界完备度量空间 $Y$ 上的有界连续函数空间 $BC(Y)$，其范数为一致范数。这个结论不要求可分性。

> [!proof]- 一般表示的证明
> 取 $Y$ 为[对偶空间（Dual space）](Dual-space.md) $X^*$ 的闭单位球，赋予范数距离。由 $X^*$ 完备，$Y$ 完备且直径至多为 $2$。定义 $(Jx)(\ell)=\ell(x)$。则 $J$ 线性，且
> $$
> |(Jx)(\ell)-(Jx)(m)|\le\|\ell-m\|\,\|x\|.
> $$
> 因此 $Jx$ 连续，且 $\|Jx\|_\infty\le\|x\|$。对非零 $x$，在 $\operatorname{span}\{x\}$ 上令 $\ell(tx)=t\|x\|$，由[Hahn–Banach 定理（Hahn–Banach theorem）](Hahn-Banach-theorem.md)保范延拓，得到反向不等式。

## 可分情形的区别

一般表示中的 $Y$ 随 $X$ 而变。Banach–Mazur 定理对所有可分实赋范空间使用同一个区间 $[0,1]$。仅由上述构造还不能推出这个更强的结论。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.5，第 71–72 页，Corollary 1.5.11 和 Remark 1.5.12。下方证明一般赋范空间的表示。
