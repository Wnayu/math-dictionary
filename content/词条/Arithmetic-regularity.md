---
title: "非标准算术正则性引理（Non-standard arithmetic regularity lemma）"
aliases:
  - "非标准算术正则性引理"
  - "Non-standard arithmetic regularity lemma"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个有界函数可以分成可由有限特征组合逼近的部分与全部 Fourier 系数都很小的部分。原书用非标准语言处理变化的误差尺度。[^1]

## 分解

设 $G$ 是非标准有限交换群，使用归一化计数测度。对内部函数 $f:G\to{}^\ast[0,1]$，写
$$
f=f_{\rm str}+f_{\rm unif},\qquad 0\le f_{\rm str}\le1.
$$
可以使 $\sup_\chi|\widehat f_{\rm unif}(\chi)|$ 为无穷小，且对每个标准 $\varepsilon>0$，$f_{\rm str}$ 都可由标准有限个群特征的有界线性组合在 $L^1$ 中逼近到 $\varepsilon$ 以内。这里采用的[Fourier 变换（Fourier transform）](Fourier-transform.md)是有限群上的归一化平均。

## 两类逼近的差异

小 Fourier 系数是对所有频率的一致要求。结构部分的近似表达则允许特征及项数依赖精度。这种概周期条件可与[概周期函数（Almost periodic function）](Almost-periodic.md)比较。

## 密度增量的另一种表述

原书另作一个反例推演。若某个固定长度 $k$ 的 Szemerédi 定理失败，则可在某个无限大区间 $[N]$ 上取得内部正密度反例 $A$，使任何长度无限大的子等差数列 $P$ 都满足
$$
\frac{|A\cap P|}{|P|}\le \frac{|A|}N+o(1).
$$
其逻辑用途是选取不能再显著改进的反例，再寻找矛盾。参见[增量论证（Increment arguments）](Increment-arguments.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.10，第 633–635 页，Theorems 4.10.2–4.10.3。后一条是无密度增量反例的条件式结论。
