---
title: "乒乓引理（Ping-pong lemma）"
aliases:
  - "乒乓引理"
  - "Ping-pong lemma"
  - "半群乒乓引理"
  - "Semigroup ping-pong lemma"
  - "自由半群"
  - "Free semigroup"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要验证两个群元素生成自由半群，可以考察它们怎样把某个集合映入两个彼此分离的部分。[^1]

## 半群形式

设群 $G$ 作用于 $X$，$g,h\in G$。若存在非空集合 $A$ 使
$$
gA\subseteq A,\qquad hA\subseteq A,\qquad gA\cap hA=\varnothing ,
$$
则由 $g,h$ 写成的不同正字表示不同的群元素。这里正字只许使用 $g,h$，不使用逆元。

> [!proof]- 证明
> 设两个字表示同一元素，消去相同的左端字母。若两个剩余字的首字母不同，它们将 $A$ 送到不交的非空集合中，矛盾。若只有一个字为空，另一个字把 $A$ 送入 $gA$ 或 $hA$，二者都严格小于 $A$，也不可能是恒等作用。

## 例

在实线上取可逆仿射变换 $g(x)=x/3$、$h(x)=(x+2)/3$ 及 $A=[0,1]$。两像为 $[0,1/3]$ 与 $[2/3,1]$，所以生成自由半群。允许逆元时不能直接照用同一判别。这个区别也出现在[超可和性（Supramenability）](Supramenability.md)中。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§2.2，第 325–326 页，Lemma 2.2.15 的半群形式。
