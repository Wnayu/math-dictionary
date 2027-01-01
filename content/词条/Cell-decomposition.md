---
title: "平面胞腔分解（Cell decomposition in the plane）"
aliases:
  - "平面胞腔分解"
  - "Cell decomposition in the plane"
  - "胞腔分解"
  - "Cell decomposition"
  - "概率方法"
  - "Probabilistic method"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



为估计点与直线的关联数，可以把平面分成若干小区域，并控制穿过每个区域的直线条数。[^1]

## 分解的参数

设 $L$ 有 $n$ 条直线，$1\le r\le n$。原书使用的分解要求区域数为 $O(r^2)$，各区域为凸集，每个区域内部至多被 $O(n/r)$ 条给定直线穿过。只知道平均穿过的条数时，不能排除所有待计数的点都集中在少数拥挤区域。

## 内部关联的求和

设第 $i$ 个区域内部有 $m_i$ 个点，穿过它的直线数为 $n_i$。使用[Szemerédi–Trotter 定理（Szemerédi–Trotter theorem）](Szemeredi-Trotter.md)中的初等估计 $I_i\le n_i\sqrt{m_i}+m_i$，得到
$$
\sum_i I_i\le \frac{Cn}{r}\sum_i\sqrt{m_i}+\sum_i m_i
\le C'n\sqrt m+m ,
$$
其中 $m$ 为总点数。若改用另一侧的初等估计，则有
$$
\sum_i I_i\le \sum_i(m_i\sqrt{n_i}+n_i)
\le C''(m\sqrt{n/r}+nr).
$$
在 $1\le(m^2/n)^{1/3}\le n$ 时，令 $r$ 与 $(m^2/n)^{1/3}$ 同阶便能平衡后一式的两项。边界上的关联需要另行计入。

## 随机抽样的作用

以概率 $r/n$ 独立抽取每条直线，所得样本量期望为 $r$，用[Chernoff 界（Chernoff bound）](Chernoff-bound.md)可以控制样本量。样本不碰到一个固定的 $k$ 元直线族的概率至多为 $e^{-rk/n}$。要同时控制所有区域，还需处理区域依赖抽样及过于拥挤的区域。原书先得到带对数因子的估计，再讨论进一步细分。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.6，第 431–437 页，Lemma 3.6.1 及 The probabilistic bound 小节。以下说明局部估计的求和方式。
