---
title: "熵压缩论证（Entropy compression argument）"
aliases:
  - "熵压缩论证"
  - "Entropy compression argument"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



一个随机算法若长时间不停止，且其运行记录能用比随机输入更短的描述无损恢复，就可以用计数说明这种情形只占很小比例。[^1]

## 计数原理

令 $R$ 在长度 $b$ 的二进串中均匀分布。若事件 $E$ 中的每个串都能单射编码为长度至多 $b-a$ 的二进串，则
$$
\mathbb P(E)\le\frac{\sum_{j=0}^{b-a}2^j}{2^b}<2^{1-a}.
$$
这里 $a$ 是 $0$ 与 $b$ 之间的整数。关键是编码可逆，不能仅比较直观的描述长度。

## 重采样为什么能回退

在[Lovász 局部引理（Lovász local lemma）](Lovasz-local-lemma.md)的子句问题中，每次给一个为假的 $k$ 文字子句所涉及的 $k$ 个不同变元重新赋值。若知道重采样后的完整赋值及本次选定的子句，就能读出新随机位，同时恢复旧值，因为使该子句为假的局部赋值只有一种。

## 局部性节约了什么

递归修复过程中，新引起冲突的子句与当前子句共享变元。日志只需在相邻子句中标记下一个子句，并记录递归返回。若每步可选数至多为 $D$，标记通常只需约 $\log_2 D$ 位，另有常数级结构开销。把初态、末态和递归记录的开销一并计入后，长时间运行就会导致上述计数矛盾。这一方法的目标是证明有足够多的输入使算法停止。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.10，第 470–478 页，Moser 的子句重采样论证及其日志编码。
