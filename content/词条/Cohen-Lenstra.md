---
title: "Cohen–Lenstra 分布（Cohen–Lenstra distribution）"
aliases:
  - "Cohen–Lenstra 分布"
  - "Cohen–Lenstra distribution"
  - "有限交换 p 群"
  - "Finite abelian p-group"
  - "自同构群"
  - "Automorphism group"
  - "余核"
  - "Cokernel"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



固定素数 $p$。在有限交换 $p$ 群的同构类上，Cohen–Lenstra 分布给每个同构类赋予与其自同构群阶数成反比的概率。[^1]

## 概率质量

有限交换 $p$ 群可分解为有限多个循环群 $\mathbb Z/p^{a_i}\mathbb Z$ 的直积，平凡群对应空积。记 $\operatorname{Aut}(G)$ 为从 $G$ 到自身的群同构组成的群。定义
$$
c_p=\prod_{j=1}^\infty(1-p^{-j}),\qquad
\mathbb P(\mathcal G\simeq G)=\frac{c_p}{|\operatorname{Aut}(G)|}.
$$
对所有同构类求和时只取每类一个代表。归一化恒等式为 $\sum_{[G]}1/|\operatorname{Aut}(G)|=1/c_p$。

## 两个概率

平凡群的自同构只有一个，所以概率为 $c_p$。阶为 $p$ 的循环群的生成元可送往任意非零元，因此共有 $p-1$ 个自同构，概率为 $c_p/(p-1)$。例如 $p=2$ 时这两类概率相同。

## 随机余核

对交换群同态 $T:A\to B$，余核是商群 $B/T(A)$。原书从有限交换 $p$ 群上的随机同态研究余核分布。证明各同构类的概率极限之和为 $1$ 时还要控制群阶过大的尾概率。仅由逐项极限和[Fatou 引理（Fatou’s lemma）](Fatou-lemma.md)只能得总质量至多为 $1$。这里需要的尾概率条件见[紧性（Tightness）](Tightness.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.7，第 619–624 页，式 (4.34)–(4.37) 和有限交换 p 群的论证。
