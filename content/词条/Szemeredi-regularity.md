---
title: "Szemerédi 正则性引理（Szemerédi’s regularity lemma）"
aliases:
  - "Szemerédi 正则性引理"
  - "Szemerédi’s regularity lemma"
  - "正则对"
  - "Regular pair"
  - "均衡划分"
  - "Equitable partition"
  - "图的边密度"
  - "Edge density"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



大图的顶点可以划分为有界多类，使绝大多数类对之间的大子集所见边密度都接近整个类对的边密度。[^1]

## 正则对

在有限简单无向图 $G=(V,E)$ 中，对不交非空顶点集 $A,B$，记 $d(A,B)=e(A,B)/(|A||B|)$，其中 $e(A,B)$ 计连接两集的边数。

若对任意 $A'\subseteq A$、$B'\subseteq B$ 满足 $|A'|\ge\varepsilon|A|$、$|B'|\ge\varepsilon|B|$，都有
$$
|d(A',B')-d(A,B)|\le\varepsilon,
$$
则称 $(A,B)$ 为 $\varepsilon$ 正则对。

## 引理

给定 $0<\varepsilon<1$ 和正整数 $k_0$，存在 $K=K(\varepsilon,k_0)$，使每个足够大的图都有划分 $V=V_1\sqcup\cdots\sqcup V_k$，满足 $k_0\le k\le K$，任意两类大小相差至多 $1$，且至多 $\varepsilon k^2$ 个 $i<j$ 的类对不正则。

加权版本放宽类大小相近的要求，改为控制所有不正则类对的 $|V_i||V_j|$ 之和。参见[随机邻域划分（Partition by random neighbourhoods）](Random-neighbourhoods.md)。

## 非正则的例子

把 $A,B$ 各等分为两半，只连接编号相同的两半，且各自完全连接。整体密度为 $1/2$，第一半之间密度为 $1$。所以对每个 $0<\varepsilon<1/2$ 该对都不正则。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.2，第 565–567 页，Lemmas 4.2.1–4.2.2。标准版对足够大的图陈述。
