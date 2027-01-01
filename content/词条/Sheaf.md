---
title: "层（Sheaf）"
aliases:
  - "层"
  - "Sheaf"
  - "预层"
  - "Presheaf"
  - "Pre-sheaf"
  - "限制映射"
  - "Restriction map"
  - "粘合公理"
  - "Gluing axiom"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



局部数据若在交叠部分一致，能否确定唯一的整体数据，是层的粘合公理所回答的问题。[^1]

## 预层

对空间 $X$ 的每个开集 $U$ 给出集合 $\mathcal F(U)$，对 $V\subseteq U$ 给出限制映射 $\rho^U_V:\mathcal F(U)\to\mathcal F(V)$。要求 $\rho^U_U$ 为恒等，且 $W\subseteq V\subseteq U$ 时
$$
\rho^V_W\circ\rho^U_V=\rho^U_W.
$$
这些数据构成集合值预层。

## 粘合

若 $U=\bigcup_iU_i$，且 $s_i\in\mathcal F(U_i)$ 在每个 $U_i\cap U_j$ 上的限制相同，则存在唯一的 $s\in\mathcal F(U)$ 限制到各 $U_i$ 后给出 $s_i$。对一切开覆盖都满足此条件的预层称为层。例如实值连续函数给出层，因为连续性可以局部检验。

## 单纯复形上的用法

原书用子复形的覆盖和单纯映射的拉回表述对应条件，并对所讨论的联络系统另要求单点上只有一个元素。这个单点条件用于[Grothendieck 的群定义（Grothendieck’s definition of a group）](Grothendieck-group-definition.md)的群结构重建，一般集合值层的定义没有这个额外要求。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.14，第 512–515 页，本节单纯复形上的限制与粘合公理。另列原书的单点条件。
