---
title: "对角论证（Diagonal argument in set theory）"
aliases:
  - "对角论证"
  - "Diagonal argument in set theory"
  - "对角线法"
  - "Diagonalisation"
  - "反证法"
  - "Reductio ad absurdum"
  - "Euclid 定理"
  - "Euclid’s theorem"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



若声称一个列表已经枚举了所有对象，可以尝试构造一个新对象，使它与列表中第 $i$ 个对象在专门给它安排的位置上不同。[^1]

## 函数形式

设 $d:Y\to Y$ 没有不动点，且 $F:X\to Y^X$。令
$$
g(x)=d(F(x)(x)).
$$
则 $g\in Y^X$，但对每个 $a\in X$ 都有 $g(a)\ne F(a)(a)$。故 $F$ 不是满射。取 $Y=\{0,1\}$、$d(y)=1-y$，就得到[Cantor 定理（Cantor’s theorem）](Cantor-theorem.md)。

## 与一般反证法的关系

反证法先假设要否定的陈述，继而导出矛盾。原书还列举了 Euclid 关于素数无穷多的证明。若素数只有 $p_1,\ldots,p_m$，则 $1+\prod_jp_j$ 的任一素因子都不在表中。这个构造同时避开了所有列出的素数，无须将新整数本身断言为素数。

## 适用条件

对角线上取值后，必须证明新对象仍属于待枚举的类。例如对所有可计算函数作这种构造时，如果不能有效地得到对角值，就不能直接断言新函数可计算。见[停机问题（Halting problem）](Halting-problem.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 518–524 页，本节开头和 Propositions 3.15.5、3.15.7–3.15.8。下文以函数枚举说明共同的构造。
