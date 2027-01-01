---
title: "幂零群（Nilpotent group）"
aliases:
  - "幂零群"
  - "Nilpotent group"
  - "群交换子"
  - "Group commutator"
  - "幂零类"
  - "Nilpotency class"
  - "Hall–Witt 恒等式"
  - "Hall–Witt identity"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



两个群元素的交换子度量它们不能交换的程度。若足够长的迭代交换子都等于单位元，就得到幂零群。[^1]

## 定义

取 $[g,h]=g^{-1}h^{-1}gh$，记 $\gamma_1(G)=G$，$\gamma_{j+1}(G)=[\gamma_j(G),G]$ 为由相应交换子生成的子群。若 $\gamma_{s+1}(G)=\{e\}$，则称 $G$ 的幂零类至多为 $s$。一步情形为交换群，二步情形要求每个交换子都在中心。

## 例

将三阶上单位三角整数矩阵以上三角的 $(1,2),(2,3),(1,3)$ 三个元素记作 $(a,b,c)$。乘法为
$$
(a,b,c)(a',b',c')=(a+a',b+b',c+c'+ab').
$$
两元素的交换子为 $(0,0,ab'-a'b)$。它总在中心，且可以不为单位元，因此该群恰为二步幂零群。

## 三重交换子的关系

若 $u^v=v^{-1}uv$，Hall–Witt 恒等式写作
$$
\bigl[\,[g,h^{-1}],k\bigr]^h
\bigl[\,[h,k^{-1}],g\bigr]^k
\bigl[\,[k,g^{-1}],h\bigr]^g=e .
$$
这说明枚举高阶交换子时需要处理它们之间的关系。参见[自由幂零群（Free nilpotent group）](Free-nilpotent-group.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.13，第 660–663 页，本节开头的交换子约定和二步情形。
