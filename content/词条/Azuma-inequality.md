---
title: "Azuma 不等式（Azuma’s inequality）"
aliases:
  - "Azuma 不等式"
  - "Azuma’s inequality"
  - "Azuma–Hoeffding 不等式"
  - "Azuma–Hoeffding inequality"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对鞅的每一步增量给出确定的上下界，可以控制累积偏差。各次增量不必独立。[^1]

## 不等式

设 $(M_k,\mathcal F_k)_{k=0}^n$ 是实值[鞅（Martingale）](Martingale.md)，并有常数 $c_k\ge0$ 使 $|M_k-M_{k-1}|\le c_k$ 几乎处处成立。若 $v=\sum_{k=1}^n c_k^2>0$，则对 $t>0$，
$$
\mathbb P(|M_n-M_0|\ge t)\le2\exp\!\left(-\frac{t^2}{2v}\right).
$$
若 $v=0$，则偏差几乎处处为零。

> [!proof]- 证明
> 记 $D_k=M_k-M_{k-1}$。当 $c_k>0$ 时，在 $[-c_k,c_k]$ 上以割线控制 $e^{\lambda x}$。由 $\mathbb E(D_k\mid\mathcal F_{k-1})=0$，
> $$
> \mathbb E(e^{\lambda D_k}\mid\mathcal F_{k-1})
> \le\cosh(\lambda c_k)\le e^{\lambda^2 c_k^2/2}.
> $$
> $c_k=0$ 时界显然。逐步取条件期望得 $\mathbb E e^{\lambda(M_n-M_0)}\le e^{\lambda^2v/2}$。由[Chernoff 界（Chernoff bound）](Chernoff-bound.md)取 $\lambda=t/v$ 得单侧界，再对 $-M$ 使用同一界。

## 例

对独立等概率的正负号 $\varepsilon_k$，令 $M_k=\sum_{j=1}^k\varepsilon_j$，则可取 $v=n$。要使右端成为小常数，$t$ 可取为 $\sqrt n$ 的适当常数倍。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.5，第 424–425 页，第 424 页节首所比较的不等式。以下为确定性增量界的常用形式。
