---
title: "可交换随机图（Exchangeable random graph）"
aliases:
  - "可交换随机图"
  - "Exchangeable random graph"
  - "随机图的可交换性"
  - "Exchangeability of random graphs"
  - "柱事件"
  - "Cylinder event"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把一张随机图的顶点同时重新编号后，如果所有有限边模式的联合分布都不变，就称这张随机图可交换。[^1]

## 定义

令 $X_{ij}=X_{ji}\in\{0,1\}$ 表示可数顶点集中 $i,j$ 之间是否有边，$X_{ii}=0$。对任意有限支集的顶点置换 $\pi$，要求
$$
(X_{ij})_{i<j}\ \stackrel{\mathrm d}=\ (X_{\pi(i)\pi(j)})_{i<j}.
$$
只指定有限多个边变量取值的事件称为柱事件。这些事件生成图上的 σ-代数。取某些边变量生成的子 σ-代数，就是只保留部分图信息的因子。

## 可交换并不要求边独立

令每个顶点独立地以相同概率取红或蓝，颜色相同的两点连边。重新编号不改变独立颜色的联合分布，故图可交换。任意两条不同的边各自出现的概率都是 $1/2$，同时出现的概率是 $1/4$。但三个顶点间三条边全出现的概率也是 $1/4$，并非 $1/8$。

知道全部颜色后，边变量都是确定的。这个例子解释了[无限图正则性引理（Infinitary regularity lemma）](Infinitary-regularity.md)中为何要引入条件信息。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.3，第 576–582 页，The graph correspondence principle 和 The infinitary regularity lemma 小节。
