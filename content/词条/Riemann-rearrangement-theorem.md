---
title: "Riemann 重排定理（Riemann rearrangement theorem）"
aliases:
  - "Riemann 重排定理"
  - "Riemann rearrangement theorem"
type: theorem
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把互不相交的可测集重新编号不改变它们的并。为什么[有符号测度（Signed measure）](Signed-measure.md)在并集上取有限值时，各项测度组成的级数必须绝对收敛？关键是条件收敛的实数级数可以通过重排改变其和。[^1]

## 定理

设实数级数 $\sum_{n=1}^{\infty}a_n$ 收敛，但 $\sum_{n=1}^{\infty}|a_n|=\infty$。则对每个 $b\in\mathbb R$，存在正整数集上的双射 $\pi$，使
$$
\sum_{n=1}^\infty a_{\pi(n)}=b.
$$

> [!proof]- 证明
> 由原级数收敛而绝对值级数发散，正项之和为 $+\infty$，负项之和为 $-\infty$。分别按原有顺序排列正项和负项。
>
> 从和 $0$ 出发，依次添加正项直到部分和严格大于 $b$，再添加负项直到严格小于 $b$，反复进行。若起点已大于 $b$，直接从负项开始。每轮至多插入一个尚未取过的零项。每一轮都在有限步内结束，两列非零项均被依序用尽。
>
> 每次越过 $b$ 时，偏差不超过最后所加项的绝对值，因 $a_n\to0$ 而趋于零。相邻两次越过之间的部分和单调，故全部部分和趋于 $b$。

## 有符号测度的可数可加性

设 $(E_n)$ 两两不交且 $\nu(\bigcup_n E_n)$ 为有限实数。有符号测度不能同时取正无穷与负无穷，故各 $\nu(E_n)$ 都有限。可数可加性给出
$$
\sum_n\nu(E_{\pi(n)})=\nu\!\left(\bigcup_n E_n\right)
$$
对每个重排均成立。上面的定理排除了条件收敛，因此 $\sum_n|\nu(E_n)|<\infty$。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.2，第 16 页，Definition 1.2.1 的脚注说明绝对收敛的用途。下列实数级数的陈述与证明为本条展开。
