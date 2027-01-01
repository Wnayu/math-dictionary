---
title: "熵的次模不等式（Submodularity inequality for entropy）"
aliases:
  - "熵的次模不等式"
  - "Submodularity inequality for entropy"
  - "熵的次模性"
  - "Submodularity of entropy"
  - "和集的次模不等式"
  - "Sumset submodularity inequality"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若两个离散随机变量都能确定同一份信息，那么它们分别的熵之和至少要计入这份共同信息及它们联合确定的另一份信息。[^1]

## 不等式

设所有相关[Shannon 熵（Shannon entropy）](Shannon-entropy.md)都有限。若 $X$ 分别是 $Y$ 和 $Z$ 的函数，而 $W$ 是 $(Y,Z)$ 的函数，则
$$
H(W)+H(X)\le H(Y)+H(Z).
$$

> [!proof]- 证明
> $H(W)\le H(Y,Z)$，而
> $$
> H(Y,Z)=H(X)+H(Y,Z\mid X)
> \le H(X)+H(Y\mid X)+H(Z\mid X).
> $$
> 因为 $X$ 分别由 $Y$ 和 $Z$ 确定，最后两项分别为 $H(Y)-H(X)$ 与 $H(Z)-H(X)$。移项即得。

## 独立和的一个应用

对交换群中相互独立的离散变量 $A,B,C$，有
$$
H(A+B+C)+H(B)\le H(A+B)+H(B+C).
$$
取共同信息为 $A+B+C$，两变量取 $(A+B,C)$ 和 $(A,B+C)$。它们联合确定 $(A,B,C)$，因此
$$
H(A,B,C)+H(A+B+C)\le H(A+B,C)+H(A,B+C).
$$
用独立性消去 $H(A),H(C)$ 后即得所求。见[Plünnecke–Ruzsa 不等式（Plünnecke–Ruzsa inequality）](Plunnecke-Ruzsa.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.8，第 625–626 页，式 (4.40) 及其在独立和上的应用。
