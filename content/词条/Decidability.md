---
title: "可判定性（Decidability）"
aliases:
  - "可判定性"
  - "Decidability"
  - "可判定集"
  - "Decidable set"
  - "递归集"
  - "Recursive set"
  - "半可判定集"
  - "Semi-decidable set"
  - "递归可枚举集"
  - "Recursively enumerable set"
  - "Post 定理"
  - "Post’s theorem"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



如果一个程序只能在答案为肯定时保证终止，它给出的信息与总能终止的判定程序不同。[^1]

## 定义

设 $A\subseteq\mathbb N$。若存在算法，对每个输入 $n$ 都在有限步内停机并正确回答 $n\in A$ 与否，则称 $A$ 可判定，亦称递归集。若只要求存在一个程序恰好在 $n\in A$ 时停机，则称 $A$ 半可判定，亦称递归可枚举集。

## 判定与半判定

集合 $A$ 可判定，当且仅当 $A$ 与 $\mathbb N\setminus A$ 都半可判定。

> [!proof]- 证明
> 有判定程序时，在否定答案出现后改为永远运行，即得到 $A$ 的半判定程序，交换答案可得补集的程序。反之，交替让两个半判定程序各运行一步。对每个输入，恰有一个程序会停机，由先停机的程序确定答案。

## 例

将程序及其输入编码成自然数。会停机的程序与输入对构成半可判定集，因为只需模拟原来的运行。由[停机问题（Halting problem）](Halting-problem.md)，这个集合不可判定，因此它的补集也不可能半可判定。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 529 页，Remark 3.15.25。只使用判定性与双向半判定的等价。
