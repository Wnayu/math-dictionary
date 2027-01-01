---
title: "开映射定理（Open mapping theorem）"
aliases:
  - "开映射定理"
  - "Open mapping theorem"
  - "开映射"
  - "Open map"
  - "逆映射定理（有界线性算子）"
  - "Bounded inverse theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若线性方程 $Lu=f$ 对每个右端都可解，何时能找到大小受 $\|f\|$ 控制的解？在 Banach 空间之间，连续线性满射具有这种性质。[^1]

## 定理

设 $X,Y$ 是[Banach 空间（Banach spaces）](Normed-space.md)，$L:X\to Y$ 连续线性。称 $L$ 为开映射（open map），若它把每个开集映到 $Y$ 中的开集。下列条件等价。

1. $L$ 为满射。
2. $L$ 为开映射。
3. 存在 $C>0$，对每个 $f\in Y$ 都有 $u\in X$ 使 $Lu=f$ 且 $\|u\|\le C\|f\|$。
4. 同一个常数 $C$ 的上述估计对某个稠密子集中的每个 $f$ 成立。

当 $L$ 为双射时，解唯一，故 $L^{-1}:Y\to X$ 有界。

> [!proof]- 从稠密子集上的估计推出对所有右端的估计
> 设 $r_0=f$。依次从稠密子集取 $g_k$ 满足 $\|r_k-g_k\|\le\|r_k\|/2$，再取 $Lu_k=g_k$，$\|u_k\|\le C\|g_k\|$，令 $r_{k+1}=r_k-g_k$。若余项已为零就停止。
>
> 有 $\|r_k\|\le2^{-k}\|f\|$，故 $\sum_k\|u_k\|\le3C\|f\|$。由 $X$ 完备，$u=\sum_k u_k$ 存在。用 $L$ 的连续性与余项趋零得到 $Lu=f$。这给出第三条，常数可换成 $3C$。

## 例

坐标投影 $L:\mathbb R^2\to\mathbb R$，$L(x,y)=x$ 是开映射。方程 $Lu=f$ 可取解 $(f,0)$，在欧氏范数下可取 $C=1$。满射并不保证解唯一。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 98–102 页，Theorem 1.7.12、Corollary 1.7.14。迭代证明展开了稠密子集上的估计。
