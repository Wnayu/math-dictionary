---
title: "图的对应原理（Graph correspondence principle）"
aliases:
  - "图的对应原理"
  - "Graph correspondence principle"
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



将有限确定图变成可数顶点上的随机图，再取有限边模式分布的极限，可以把有限图中的问题转到[可交换随机图（Exchangeable random graph）](Exchangeable-graph.md)上。[^1]

## 抽样构造

设 $G_n=(V_n,E_n)$ 为有限非空顶点集上的图。从 $V_n$ 中独立均匀地有放回抽样，得 $(v_i)_{i\in\mathbb Z}$。定义 $X_{ij}^{(n)}=\mathbf1_{E_n}(v_i,v_j)$。若两个标签抽到同一顶点，则它们之间没有边。抽样序列可交换，所以得到的随机图也可交换。

## 对应原理

存在子列，使每个有限边模式的概率都收敛到某个可交换无限随机图上相应模式的概率。

> [!proof]- 证明思路
> 有限边模式至多可数，逐个选取收敛子列再取对角子列。有限维分布的相容性和置换不变性都是有限个概率的等式，取极限后仍成立。用[Kolmogorov 扩张定理（Kolmogorov extension theorem）](Kolmogorov-extension-theorem.md)构造具有这些分布的无限随机图。

## 由无限回到有限

若某个有限图结论失败，先选反例列并取上面的子列。在极限图中得到的近似若只涉及固定有限个顶点的模式概率，就可传回充分靠后的有限图。这是原书从无限正则性返回[随机邻域划分（Partition by random neighbourhoods）](Random-neighbourhoods.md)的紧性论证所用的步骤。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.3，第 576–580、583–585 页，Lemma 4.3.3 和 Proof of finitary regularity lemma 小节。
