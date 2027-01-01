---
title: "覆盖数（Covering number）"
aliases:
  - "覆盖数"
  - "Covering number"
  - "外覆盖数"
  - "External covering number"
  - "内覆盖数"
  - "Internal covering number"
  - "填充数"
  - "Packing number"
  - "度量熵"
  - "Metric entropy"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在给定分辨率下，覆盖数衡量需要多少个小球才能覆盖一个集合。[全有界性（Total boundedness）](Totally-bounded.md)要求对每个正半径都能取有限覆盖。[^1]

## 四种计数

设 $E\subset\mathbb R^n$ 有界，$\delta>0$。用半径为 $\delta$ 的开球覆盖 $E$，允许球心任取时，所需球数的最小值记作 $N_{\delta}^{\rm ext}(E)$。要求球心属于 $E$ 时，记作 $N_{\delta}^{\rm int}(E)$。

记 $M_\delta(E)$ 为 $E$ 中两两距离至少为 $\delta$ 的点集的最大基数。原书在此处将这一数本身称为 $\delta$ 度量熵。球心在 $E$ 中、半径为 $\delta$、两两不交的开球最多有 $M_{2\delta}(E)$ 个，这就是填充数。

## 比较

$$
M_{2\delta}(E)\le N_\delta^{\rm ext}(E)
\le N_\delta^{\rm int}(E)\le M_\delta(E).
$$
> [!proof]- 证明
> 一个开球不能包含距离至少为 $2\delta$ 的两个点，故左端成立。中间的不等式来自球心的限制。取达到 $M_\delta$ 的点集，若以它为中心的开球未覆盖 $E$，还可加入一个到原有点距离都至少为 $\delta$ 的点，矛盾。

尺度相差固定倍数不影响[Minkowski 维数（Minkowski dimension）](Minkowski-dimension.md)，因而这几种计数给出相同的上下维数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.15，第 295–297 页，关于给定尺度下四种计数的定义和 Exercises 1.15.4–1.15.8。
