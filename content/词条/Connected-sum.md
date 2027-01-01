---
title: "连通和（Connected sum）"
aliases:
  - "连通和"
  - "Connected sum"
  - "奇异球面"
  - "Exotic sphere"
  - "非标准光滑球面"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给两个同维流形各挖去一个小开球，再沿留下的边界球面粘合，得到两个流形的连通和。[^1]

## 定义

设 $M,N$ 为连通、紧致、无边界的定向拓扑 $d$ 维流形。在两个坐标邻域中各选一个标准闭球，删去其内部，将两个边界球面按同胚粘合。记所得流形为 $M\mathbin{\#}N$。若边界均用各自剩余流形的诱导定向，则以反转边界定向的方式粘合，使原来两侧的定向延拓到整体。

## 例

球面去掉一个标准开球后余下闭球，因此 $M\mathbin{\#}S^d\cong M$。两个定向闭曲面的连通和把亏格相加，例如两个二维环面的连通和是亏格 $2$ 的曲面。

## 所在的类别

与标准球面同胚却不与其微分同胚的光滑流形称为奇异球面。以下用[Mazur 技巧（Mazur’s swindle）](Mazur-swindle.md)得到的球面不可约性是同胚意义下的结论，不能将其中每个同胚都自动换成微分同胚。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.13，第 505–507 页，本节开头的定义及光滑与拓扑类别的区别。
