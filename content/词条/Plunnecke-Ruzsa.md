---
title: "Plünnecke–Ruzsa 不等式（Plünnecke–Ruzsa inequality）"
aliases:
  - "Plünnecke–Ruzsa 不等式"
  - "Plünnecke–Ruzsa inequality"
  - "和集"
  - "Sumset"
  - "熵的 Plünnecke–Ruzsa 不等式"
  - "Entropy Plünnecke–Ruzsa inequality"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若反复相加时每个集合单独造成的增长都有限制，可以控制同时加入这些集合后的增长。熵版本以独立随机变量之和的熵衡量增长。[^1]

## 有限集合形式

设 $A,B_1,\ldots,B_m$ 是交换群中的有限非空集合，$A+B=\{a+b:a\in A,b\in B\}$。若 $|A+B_i|\le K_i|A|$，则存在非空 $A'\subseteq A$，使
$$
|A'+B_1+\cdots+B_m|\le |A'|\prod_{i=1}^m K_i.
$$
非空条件保证这项结论给出真正的大小控制。

## 熵形式

若 $X,Y_1,\ldots,Y_m$ 为该群中相互独立的离散随机变量，熵有限且 $H(X+Y_i)\le H(X)+\log K_i$，则
$$
H(X+Y_1+\cdots+Y_m)\le H(X)+\sum_{i=1}^m\log K_i.
$$

> [!proof]- 证明
> 置 $S_j=X+Y_1+\cdots+Y_j$，$S_0=X$。对 $Y_1+\cdots+Y_{j-1},X,Y_j$ 使用[熵的次模不等式（Submodularity inequality for entropy）](Entropy-submodularity.md)中的独立和不等式，得到
> $$
> H(S_j)-H(S_{j-1})\le H(X+Y_j)-H(X)\le\log K_j.
> $$
> 对 $j$ 求和即得。

均匀变量的和一般不在和集上均匀分布，故两种形式不能简单地互相代入。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.8，第 624–626 页，Theorems 4.8.1–4.8.2 的集合和熵两个版本。
