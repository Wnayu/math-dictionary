---
title: "Stone–Čech 紧化（Stone–Čech compactification）"
aliases:
  - "Stone–Čech 紧化"
  - "Stone–Čech compactification"
  - "Stone-Cech compactification"
  - "Tychonoff 空间"
  - "Tychonoff space"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对于局部紧 Hausdorff 空间 $X$，Stone–Čech 紧化 $\beta X$ 是可以连续映到其他所有[紧化（Compactification）](Compactification.md)且在 $X$ 上保持恒等的紧化。[^1]

## 延拓性质

若 $Y$ 是紧 Hausdorff 空间，则每个连续映射 $f:X\to Y$ 都有唯一连续延拓 $\overline f:\beta X\to Y$。这一性质把 $\beta X$ 确定到保持 $X$ 不动的同胚。

例如 $x\mapsto\sin x$ 不能连续延拓到实直线的一点紧化，因为在无穷远处没有极限。将值域取为 $[-1,1]$ 后，它一定能延拓到 $\beta\mathbb R$。

## 离散空间

若 $X$ 离散，则 $\beta X$ 可以实现为幂集布尔代数的[Stone 空间（Stone space）](Stone-space.md)。其点是 $X$ 上的[超滤子（Ultrafilter）](Ultrafilter.md)，$x$ 对应所有含 $x$ 的集合组成的主超滤子。若 $A\subseteq X$，则所有含 $A$ 的超滤子构成一个闭开集。

## 更一般的定义域

Tychonoff 空间是可用连续实函数分开闭集及其外一点的 Hausdorff 空间，即能让函数在该点取 $0$、在该闭集上取 $1$。上述延拓性质在此类空间中也适用，此时只要求嵌入的像稠密，未必是开集。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.5，第 353–356 页，Definition 2.5.3 及其后的延拓性质和离散空间构造。
