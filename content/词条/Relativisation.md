---
title: "相对化（Relativisation）"
aliases:
  - "相对化"
  - "Relativisation"
  - "Relativization"
  - "预言机"
  - "Oracle"
  - "相对化证明"
  - "Relativisable proof"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



让计算模型能够询问某个固定集合的成员关系，然后考察原来的证明在这种扩大的模型中是否仍然有效，这就是本节讨论的相对化。[^1]

## 预言机

固定语言 $A$。带预言机的图灵机可以写出字符串 $y$ 并查询 $y\in A$ 的真假。通常模型把得到回答视作一步，写出查询仍要花费时间。相应的确定性和非确定性多项式时间类记作 $\mathrm P^A$ 和 $\mathrm{NP}^A$。

## 相对化的限制

Baker–Gill–Solovay 结果给出两个预言机 $A,B$，使得
$$
\mathrm P^A=\mathrm{NP}^A,\qquad \mathrm P^B\ne\mathrm{NP}^B .
$$
若一项论证在两类机器都获准使用任意同一预言机时仍能原样推出结论，就称这种论证可以相对化。这两个例子排除了用完全相对化的论证判定[复杂性类 P 与 NP（Complexity classes P and NP）](P-and-NP.md)是否相等。

## 与建议函数的区别

建议函数可按输入长度 $n$ 提供固定的附加串 $a(n)$，同一长度的输入取得同一份建议。预言机则可根据输入和已经收到的答案接受不同的查询。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§3.9，第 460–467 页，关于 Baker–Gill–Solovay 结论的说明及 Oracles 小节。
