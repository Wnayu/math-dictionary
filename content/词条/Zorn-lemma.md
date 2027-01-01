---
title: "Zorn 引理（Zorn’s lemma）"
aliases:
  - "Zorn 引理"
  - "Zorn’s lemma"
  - "偏序集"
  - "Partially ordered set"
  - "链"
  - "Chain"
  - "极大元"
  - "Maximal element"
  - "上界"
  - "Upper bound"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在构造线性泛函的延拓时，常需先找到一个不能再扩大的延拓。Zorn 引理给出了极大元的存在条件。[^1]

## 定理

偏序集（partially ordered set）$(P,\le)$ 的次序满足自反性、反对称性和传递性。链（chain）是任意两个元素都可比较的子集 $C\subseteq P$。若 $u\in P$ 且对每个 $x\in C$ 有 $x\le u$，称 $u$ 是 $C$ 的上界（upper bound），允许 $u\notin C$。

若 $P$ 非空且每条链都有上界，则 $P$ 含有极大元（maximal element）$m$，即对每个 $y\in P$，$m\le y$ 都推出 $y=m$。

## 极大元与最大元

取 $P=\{\varnothing,\{1\},\{2\}\}$，按包含排序。每条链有上界，两个单点集都是极大元。不存在一个包含所有成员的最大元（greatest element）。在[Hahn–Banach 定理（Hahn–Banach theorem）](Hahn-Banach-theorem.md)中，得到极大延拓后，还要证明它的定义域已是整个空间。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.4，第 340–341、349–351 页，Lemma 2.4.1 及由该引理导出选择公理的论证。末段的有限集合族是本条反例。
