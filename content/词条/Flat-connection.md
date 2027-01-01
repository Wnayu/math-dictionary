---
title: "平坦联络（Flat connection）"
aliases:
  - "平坦联络"
  - "Flat connection"
  - "主 G 联络"
  - "Principal G-connection"
  - "单纯复形"
  - "Simplicial complex"
  - "拉回"
  - "Pullback"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在单纯复形上，可以把离散群的平坦联络写成有向边上的群元素以及每个三角形上的相容条件。[^1]

## 路径与边标记

单纯复形由顶点和若干有限顶点集所成的单形组成，包含一个单形时也包含其各面。对离散群 $G$，给每条有向边 $(i,j)$ 赋值 $g_{ij}\in G$，反向时 $g_{ji}=g_{ij}^{-1}$，常路径取单位元。沿路径先走 $(i,j)$ 再走 $(j,k)$ 的总作用写为 $g_{jk}g_{ij}$。

## 平坦条件

在每个二维单形 $(i,j,k)$ 上要求
$$
g_{ik}=g_{jk}g_{ij}.
$$
这等价于沿其边界走一圈所得元素为单位元。在整个复形上，绕不可收缩闭路的值则未必为单位元。

## 拉回

若 $\phi:\Delta\to\Delta'$ 是单纯映射，$\Delta'$ 上的联络可沿 $\phi$ 拉回。边 $(i,j)$ 取原联络在 $(\phi(i),\phi(j))$ 上的值，若两端被映到同一点就取单位元。包含映射的拉回给出限制，见[层（Sheaf）](Sheaf.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.14，第 510–513 页，Flat connections 小节中离散群和单纯复形的模型。
