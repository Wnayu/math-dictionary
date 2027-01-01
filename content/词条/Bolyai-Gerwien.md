---
title: "Bolyai–Gerwien 定理（Bolyai–Gerwien theorem）"
aliases:
  - "Bolyai–Gerwien 定理"
  - "Bolyai–Gerwien theorem"
  - "Wallace–Bolyai–Gerwien 定理"
  - "Wallace–Bolyai–Gerwien theorem"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



平面上两个简单多边形能否通过有限次多边形分割和刚体移动互相拼成，由面积决定。[^1]

## 定理

两个平面简单多边形的面积相等，当且仅当它们都可分成有限个多边形，使两边的各片一一对应且对应片全等。这里的分割要求各片的内部互不相交，可以共用边界。

## 一个剪拼例子

把底为 $b$、高为 $h$ 的矩形水平剪成两条高为 $h/2$ 的矩形，再将它们的长边方向首尾相接，得到底为 $2b$、高为 $h/2$ 的矩形。两个矩形周长可以不同，面积相等。

## 面积与分割条件

必要性可由有限可加性和刚体移动保面积得到，因为多边形边界是零测集。若像一般的[等分解（Equidecomposability）](Equidecomposability.md)那样不要求每片可测，就不能直接对各片的 Lebesgue 测度求和。原书在这一点上另行讨论平面等分解的面积障碍。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 328 页，Remark 2.2.20。采用多边形剪拼的通常边界约定。
