---
title: "分次序列的移位（Shift of a graded sequence）"
aliases:
  - "分次序列的移位"
  - "Shift of a graded sequence"
  - "分次序列"
  - "Graded sequence"
  - "形式交换子的次数"
  - "Degree of a formal commutator"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



为给[自由幂零群（Free nilpotent group）](Free-nilpotent-group.md)中的元素指定有序坐标，可以给各个生成元赋予正整数次数，再按次数上界逐次添加必要的交换子。[^1]

## 次数与移位

分次序列是带正整数次数的有限有序生成元列。规定 $\deg[g,h]=\deg g+\deg h$。固定截断次数 $s$，移去列首 $a$，保留其余元素的原顺序，再在末尾按 $(b,m)$ 的字典序附加
$$
[b,ma]=[\cdots[\,[b,a],a],\ldots,a],\qquad
\deg b+m\deg a\le s,\quad m\ge1,
$$
其中 $b$ 遍历移去 $a$ 后保留的原有元素。这里 $ma$ 表示与 $a$ 反复作交换子 $m$ 次。

## 例

原序列为 $a,b$，均为一次，取 $s=2$。第一次移位得到 $b,[b,a]$，再移去 $b$ 时不能再附加三次交换子。依次记录被移出的元素，得到 $a,b,[b,a]$。

## 补全与唯一表示

依次移位直到序列为空，将被移出的元素按次序列出得到补全序列 $(g_\alpha)_{\alpha\in\overline A}$。在相应的分次自由幂零群里，每个元素唯一表示成 $\prod_{\alpha\in\overline A}g_\alpha^{n_\alpha}$，各 $n_\alpha$ 为整数。乘积须保持补全序列规定的次序。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.13，第 663–667 页，Definition 4.13.1、Lemma 4.13.3 和 Corollary 4.13.4。以下初始生成元的次数均不超过上界。
