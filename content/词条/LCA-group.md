---
title: "局部紧交换群（Locally compact abelian group）"
aliases:
  - "局部紧交换群"
  - "Locally compact abelian group"
  - "LCA 群"
  - "LCA group"
  - "交换拓扑群"
  - "Abelian topological group"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在欧氏空间、圆周和整数上都能做 Fourier 分析。这些空间共有的结构是加法、与加法相容的拓扑和适合积分的平移不变测度。[^1]

## 定义

交换拓扑群是带有拓扑的交换群 $(G,+)$，使 $(x,y)\mapsto x+y$ 和 $x\mapsto-x$ 连续。如果 $G$ 还是局部紧 Hausdorff 空间，就称为局部紧交换群，简称 LCA 群。

这里局部紧指每一点有紧邻域。由于平移是[同胚（Homeomorphism）](Homeomorphism.md)，只需在单位元 $0$ 检查这个条件。

## 例

- $\mathbb R^d$ 取通常加法和欧氏拓扑，闭球给出紧邻域。
- $\mathbb T=\mathbb R/\mathbb Z$ 取模一加法和商拓扑，是紧群。
- 任意离散交换群都局部紧，每个单点集就是紧邻域。无限离散群本身不紧。

与这些例子相应的积分分别用 Lebesgue 测度、圆周上的归一化长度和计数测度。参见[Haar 测度（Haar measure）](Haar-measure.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 208–209 页，§1.12.1 开头的定义和例子，原书把 Hausdorff 性包含在假设中。
