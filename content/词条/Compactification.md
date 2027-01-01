---
title: "紧化（Compactification）"
aliases:
  - "紧化"
  - "Compactification"
  - "一点紧化"
  - "One-point compactification"
  - "球极投影"
  - "Stereographic projection"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



紧化是将空间嵌入一个紧空间中，使原空间的像稠密。原书主要讨论局部紧 Hausdorff 空间。[^1]

## 定义与比较

若 $\iota:X\to K$ 为到[紧空间到 Hausdorff 空间的连续双射（Continuous bijection from a compact space to a Hausdorff space）](Compact-Hausdorff.md)空间的拓扑嵌入，且 $\iota(X)$ 开且稠密，则称 $(K,\iota)$ 为局部紧 Hausdorff 空间 $X$ 的紧化。

若有连续映射 $\pi:K_1\to K_2$ 满足 $\pi\circ\iota_1=\iota_2$，则称 $K_1$ 的紧化比 $K_2$ 细。该映射由稠密性唯一确定，且其像为包含稠密子集的紧集，所以满射。

## 一点紧化

对非紧的 $X$，加入一点 $\infty$，保留原开集，并取 $X$ 中紧集的补集连同 $\infty$ 为该点的邻域基。所得空间是紧的，因为开覆盖中覆盖 $\infty$ 的一个开集已覆盖某个紧集以外的全部点。局部紧性使新点和原有各点可以分离。

## 实直线

两端分别添加 $-\infty,+\infty$ 得到闭区间型紧化。把两个端点识别为一点就得到一点紧化，后者同胚于圆周。在球极投影下，
$$
x\longmapsto\left(\frac{2x}{1+x^2},\frac{x^2-1}{1+x^2}\right)
$$
当 $x\to\pm\infty$ 时都趋于 $(0,1)$。最细的紧化见[Stone–Čech 紧化（Stone–Čech compactification）](Stone-Cech.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.5，第 352–353 页，Definition 2.5.1、Example 2.5.2 和 Exercise 2.5.1。比较映射的方向按实直线例子及后文的一点紧化取定。
