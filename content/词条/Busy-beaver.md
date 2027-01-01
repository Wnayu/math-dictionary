---
title: "忙海狸函数（Busy Beaver function）"
aliases:
  - "忙海狸函数"
  - "Busy Beaver function"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



固定一种有限字母表上的通用程序语言。在长度至多 $n$、无输入且会停机的程序中，最大的自然数输出定义了忙海狸函数的一种版本。[^1]

## 定义

记
$$
BB(n)=\max\bigl(\{P():|P|\le n,\ P\text{ 停机且输出自然数}\}\cup\{0\}\bigr).
$$
有限长度的程序只有有限多个，所以这个最大值存在。补入 $0$ 是为处理尚无合格程序的长度。

## 不存在可计算的逐点上界

> [!proof]- 证明
> 假设总可计算函数 $f$ 满足 $BB(n)\le f(n)$ 对所有 $n$ 成立。对每个 $n$，写一个程序，将 $n$ 的二进展开作为常量写进计算 $f(n)+1$ 的固定代码中。按通常可有效写入整数常量的编码，其长度为 $O(\log(n+2))$。
>
> 充分大时该程序长度至多为 $n$，又一定停机并输出 $f(n)+1$，违反 $BB(n)$ 的定义。

## 与停机问题的关系

若[停机问题（Halting problem）](Halting-problem.md)有通用判定算法，就可先筛出所有规定长度内的停机程序，再执行它们并取最大值，从而算出 $BB(n)$。这里以输出大小定义它，另一些机器模型以运行步数定义相近的函数。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.15，第 529–530 页，Proposition 3.15.27。采用原书按程序长度与最大输出定义的版本。
