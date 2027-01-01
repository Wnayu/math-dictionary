---
title: "复杂性类 P 与 NP（Complexity classes P and NP）"
aliases:
  - "复杂性类 P 与 NP"
  - "Complexity classes P and NP"
  - "多项式时间"
  - "Polynomial time"
  - "确定性多项式时间"
  - "Deterministic polynomial time"
  - "非确定性多项式时间"
  - "Nondeterministic polynomial time"
  - "P versus NP"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



P 和 NP 都是判定问题的复杂性类。输入的长度是计算步数上界中使用的自变量。[^1]

## 定义

将问题表示成有限字母表上的语言 $L$。若某台确定性图灵机能在输入长度的多项式时间内判定 $x\in L$，则 $L\in\mathrm P$。

若存在确定性多项式时间验证器 $V$ 和多项式 $p$ 使
$$
x\in L\quad\Longleftrightarrow\quad
\exists w\ \bigl(|w|\le p(|x|)\ \land\ V(x,w)=1\bigr),
$$
则 $L\in\mathrm{NP}$。这里 $w$ 是肯定答案的一个证书。非确定性图灵机可先猜测 $w$ 再验证。

## 例

布尔公式的可满足性问题属于 $\mathrm{NP}$。给定真值赋值，可以逐项计算公式的真值。公式若不可满足，则没有任何赋值能通过验证。参见[合取范式（Conjunctive normal form）](CNF.md)。

## 包含关系

$\mathrm P\subseteq\mathrm{NP}$，因为验证器可以直接运行判定算法并忽略证书。问 $\mathrm P=\mathrm{NP}$ 是否成立，就是问每个有上述验证过程的问题能否在确定性多项式时间内判定。关于证明方法的限制见[相对化（Relativisation）](Relativisation.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.9，第 460–464 页，P and NP students 小节。用判定问题和证书给出形式化表述。
