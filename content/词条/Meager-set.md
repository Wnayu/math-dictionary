---
title: "第一纲集（Meager set）"
aliases:
  - "第一纲集"
  - "Meager set"
  - "第一纲"
  - "First category"
  - "第二纲集"
  - "Second category"
  - "剩余集"
  - "Residual set"
  - "Co-meager set"
  - "几乎开集"
  - "Almost open set"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个集合可以很稠密，却能写成可数多个无处稠密集合的并。纲的概念衡量的是后一种性质。[^1]

## 定义

在[拓扑空间（Topological space）](Topological-space.md)中，集合 $A$ 的闭包内部为空时称 $A$ 无处稠密。第一纲集（meager set 或 set of the first category）是可数多个无处稠密集的并。非第一纲集称为第二纲集（set of the second category）。

若 $X\setminus A$ 是第一纲集，称 $A$ 为剩余集（residual 或 co-meager set）。若存在开集 $U$ 使对称差 $A\triangle U$ 为第一纲集，称 $A$ 为几乎开集（almost open set）。

## 第二纲与剩余集

在非空完备度量空间中，由[Baire 纲定理（Baire category theorem）](Metric-space.md#Baire%20纲定理)，第一纲集的内部为空。因此有非空内部的集合是第二纲集，剩余集则必稠密。

**注**：合订稿第 94 页表格下方把“有非空内部”推到“剩余集”。例如在 $\mathbb R$ 中，$(0,1)$ 的内部非空，其补集却包含开区间 $(2,3)$，不可能是第一纲集。因此这里能推出的是第二纲。

## 例

$\mathbb Q$ 是可数个无处稠密的单点集的并，故在 $\mathbb R$ 中既稠密又是第一纲集。无理数集是剩余集，却不含任何非空开区间。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.7，第 92–95 页，Theorem 1.7.3 及表格前后的定义。开区间的反例用于核对第 94 页的推论。
