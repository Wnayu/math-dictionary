---
title: "特征和（Character sum）"
aliases:
  - "特征和"
  - "Character sum"
  - "Pólya–Vinogradov 不等式"
  - "Pólya–Vinogradov inequality"
  - "Burgess 界"
  - "Burgess bound"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对奇素数 $p$ 和模 $p$ 的 Legendre 符号 $\chi$，把一段连续整数的特征值相加，所得数是这段中非零二次剩余与二次非剩余的个数之差。[^1]

## 定义与尺度

令 $S(a,H)=\sum_{j=1}^H\chi(a+j)$，$H$ 为正整数。显然 $|S(a,H)|\le H$。若能证明 $S(a,H)=o(H)$，则说明正负两类在这一尺度上发生了充分的抵消。参见[二次剩余（Quadratic residue）](Quadratic-residue.md)。

## 固定区间与平均区间

Pólya–Vinogradov 不等式给出 $|S(a,H)|\le C\sqrt p\log p$，其中 $C$ 为绝对常数。在 $H/(\sqrt p\log p)\to\infty$ 时这给出相对误差趋零。原书最后讨论 Burgess 界如何把非平凡估计推进到 $H\ge p^{1/4+\varepsilon}$ 的范围。

若固定长度而平均起点，则
$$
\frac1p\sum_{a=0}^{p-1}S(a,H)=0
$$
因为每个平移都遍历一个完整周期。这个有符号均值为零并不能控制每个区间，也不能代替对绝对值矩的估计。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.5，第 594–600、603–605 页，Character sums、Average-case bounds 和 The Burgess bound 三小节。以下只说明原书比较的区间尺度。
