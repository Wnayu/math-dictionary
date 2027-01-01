---
title: "随机邻域划分（Partition by random neighbourhoods）"
aliases:
  - "随机邻域划分"
  - "Partition by random neighbourhoods"
  - "弱正则性引理"
  - "Weak regularity lemma"
  - "随机邻域"
  - "Random neighbourhoods"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



从图中抽取少量顶点，按其余顶点与这些样本点的邻接情况分类，可以构造[Szemerédi 正则性引理（Szemerédi’s regularity lemma）](Szemeredi-regularity.md)中的一类划分。[^1]

## 划分方法

从顶点集 $V$ 独立均匀抽取 $v_1,\ldots,v_t$。对顶点 $u$ 记录
$$
(\mathbf1_E(u,v_1),\ldots,\mathbf1_E(u,v_t))\in\{0,1\}^t .
$$
向量相同的顶点归为一类，得到至多 $2^t$ 个非空类。增加一个样本点只会细分原划分。

## 以类间密度逼近

把邻接函数 $f=\mathbf1_E$ 看成 $V^2$ 上的对称函数，取均匀概率测度。在每个类对矩形上取平均得到阶梯函数 $f_t$，这就是相对于乘积划分的[条件期望（Conditional expectation）](Conditional-expectation.md)。弱正则性要求对任意 $A,B\subseteq V$，
$$
\left|\sum_{u\in A,v\in B}(f(u,v)-f_t(u,v))\right|\le\varepsilon|V|^2 .
$$
这是对任意矩形给出整体误差界，并不逐个保证每个类对正则。

## 如何选择步数

原书的弱版本在一个有界整数区间中随机选择步数 $t$，强版本从预先选定的一列尺度中抽取一个。能量 $\|f_t\|_2^2$ 单调不减且至多为 $1$，故不能在每个尺度上显著上升。参见[增量论证（Increment arguments）](Increment-arguments.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.2，第 566–574 页，Lemmas 4.2.3–4.2.9 的划分方法、弱正则性和能量估计。
