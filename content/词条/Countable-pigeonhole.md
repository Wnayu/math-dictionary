---
title: "可数鸽巢原理（Countable pigeonhole principle）"
aliases:
  - "可数鸽巢原理"
  - "Countable pigeonhole principle"
  - "内部集合"
  - "Internal set"
  - "溢出原理"
  - "Overspill principle"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在非标准有限集合上，密度为无穷小的内部子集的可数并可能是外部集合。原书的可数鸽巢原理说明，仍能用一个密度为无穷小的内部集合覆盖这个并。[^1]

## 内部集合与密度

在[超积（Ultraproduct）](Ultraproduct.md)模型中，设 $H=[H_j]$ 来自有限非空集合 $H_j$。若 $E=[E_j]$，其中 $E_j\subseteq H_j$，则称 $E$ 为内部子集。若 $|E|/|H|$ 是无穷小，称 $E$ 稀疏。若该比值有正的标准下界，则称其有正密度。

## 引理

对标准自然数编号的内部集合 $E_1,E_2,\ldots\subseteq H$，或者有某个 $E_i$ 具正密度，或者存在稀疏内部集合 $B$，使 $\bigcup_{i\ge1}E_i\subseteq B$。

> [!proof]- 证明
> 若每个 $E_i$ 都稀疏，则任意标准有限个的并也稀疏。对内部候选集 $B$ 提出可数个要求，即 $E_i\subseteq B$ 对每个标准 $i$ 成立，且 $|B|/|H|<1/m$ 对每个标准正整数 $m$ 成立。
>
> 任意有限多个要求都可由相应 $E_i$ 的有限并满足。在包含内部子集这一类对象的可数饱和模型中，用[可数饱和性（Countable saturation）](Countable-saturation.md)即可同时满足全部条件。

## 与溢出原理的关系

溢出原理的一个形式是，若内部自然数集合包含每个标准自然数，则它也包含某个无限大超自然数。上面的证明直接同时施加可数多个包含关系和密度条件。原书用这一引理处理[向量族的向日葵引理（Sunflower lemma for vector families）](Vector-sunflower.md)中以标准系数列出的可数多种关系。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.11，第 649–654 页，Lemma 4.11.8、证明后的讨论及 Summary 小节。
