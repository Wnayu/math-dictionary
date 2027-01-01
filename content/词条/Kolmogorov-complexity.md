---
title: "Kolmogorov 复杂度（Kolmogorov complexity）"
aliases:
  - "Kolmogorov 复杂度"
  - "Kolmogorov complexity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



某个字符串能否被较短的程序准确描述，取决于它的具体内容。Kolmogorov 复杂度通过最短描述长度把这一问题定量化。[^1]

## 定义

固定一台通用描述机 $U$，令
$$
C_U(x)=\min\{|p|:U(p)\text{ 停机且输出 }x\}.
$$
这里采用普通二进程序长度。若将描述机换成另一台具有常数长度模拟开销的通用机，复杂度相差一个与 $x$ 无关的有界量。

## 计数例子

长度严格小于 $n-k$ 的二进程序至多 $2^{n-k}-1$ 个。每个停机程序只有一个输出，所以在长度 $n$ 的字符串中，复杂度小于 $n-k$ 的比例小于 $2^{-k}$，其中 $0\le k\le n$。

[熵压缩论证（Entropy compression argument）](Entropy-compression.md)也利用可逆编码和计数，但其中只要明确给出一种编码即可。Kolmogorov 复杂度则对一切程序的长度取最小值，不限制运行时间。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.9，第 465–466 页，原书对高复杂度字符串的说明。下文固定描述语言并用简单计数解释。§3.10，第 477–478 页，熵压缩论证结尾关于最短描述的讨论。
