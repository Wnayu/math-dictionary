---
title: "向量族的向日葵引理（Sunflower lemma for vector families）"
aliases:
  - "向量族的向日葵引理"
  - "Sunflower lemma for vector families"
  - "向日葵引理"
  - "Sunflower lemma"
  - "花心"
  - "Core vectors"
  - "花瓣"
  - "Petal vectors"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



原书研究一族由有限多个向量生成的空间。目标是选出正比例的指标，将共同的方向与随指标变化、通常互相独立的方向分开。[^1]

## 线性结构

设每个 $h\in H$ 给出 $n$ 个有理向量 $v_{1,h},\ldots,v_{n,h}$。在选出的指标集 $H'$ 上，用一个固定空间 $W$ 表示花心，用 $k$ 个向量 $v'_{1,h},\ldots,v'_{k,h}$ 表示第 $h$ 个花瓣。要求
$$
v_{j,h}\in W+\operatorname{span}_{\mathbb Q}(v'_{1,h},\ldots,v'_{k,h}),
\qquad \dim W+k\le n.
$$
非标准版本中，对几乎所有指标对 $(h,h')$，两组花瓣向量在商空间 $V/W$ 中合起来线性无关。

## 有限版本的量词

在有理向量空间的特例中，给定正整数值增长函数 $F$，可取 $M\le C(F,n)$ 和 $|H'|\ge c(F,n)|H|$，$c(F,n)>0$。用 $\dim W$ 个花心向量与各自花瓣表示原向量，系数高度至多为 $M$。花心没有高度至多 $F(M)$ 的非平凡关系。除比例至多为 $1/F(M)$ 的有序对外，将两组花瓣与花心合并也没有这样的低高度关系。高度定义见[近似基（Approximate basis）](Approximate-basis.md)。

## 例

取标准基向量 $e_0,e_1,\ldots,e_N$，第 $h$ 组为 $e_0+e_h,e_h$。可取 $W=\mathbb Qe_0$，花瓣为 $e_h$。不同指标的两个花瓣模 $W$ 线性无关。相同指标对的比例为 $1/N$，说明为什么“几乎所有”与“所有”有区别。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.11，第 645–652 页，Theorems 4.11.6–4.11.7。以下说明原书针对向量族的版本。
