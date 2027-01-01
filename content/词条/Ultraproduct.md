---
title: "超积（Ultraproduct）"
aliases:
  - "超积"
  - "Ultraproduct"
  - "超幂"
  - "Ultrapower"
  - "超极限"
  - "Ultralimit"
  - "转移原理"
  - "Transfer principle"
  - "Łoś 定理"
  - "Łoś’s theorem"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



把一列结构中的元素组成序列，并把在一个超滤子意义下几乎处处相同的序列识别起来，就得到超积。[^1]

## 定义

固定自然数上的非主[超滤子（Ultrafilter）](Ultrafilter.md) $\mathcal U$，令 $M_j$ 为同一一阶语言的非空结构。定义
$$
(x_j)\sim(y_j)\quad\Longleftrightarrow\quad
\{j:x_j=y_j\}\in\mathcal U .
$$
商集 $\prod_jM_j/{\sim}$ 上的函数逐坐标作用，关系由满足该关系的下标集属于 $\mathcal U$ 来确定。记等价类为 $[x_j]_{\mathcal U}$，也称该序列在此构造中的超极限。若 $M_j=M$ 恒定，则称所得结构为 $M$ 的超幂。

## Łoś 定理

对一阶公式 $\varphi$ 和参数组 $a=[a_j]_{\mathcal U}$，
$$
\prod_{\mathcal U}M_j\models\varphi(a)
\quad\Longleftrightarrow\quad
\{j:M_j\models\varphi(a_j)\}\in\mathcal U .
$$
这里要求公式固定。不能把对标准自然数的外部量化随意当作结构内部的一阶公式。

## 例

在自然数的超幂中，$N=[j]_{\mathcal U}$ 大于每个标准整数 $m$，因为 $\{j:j>m\}$ 余有限。这样的 $N$ 是无限大超自然数。这个例子和[可数饱和性（Countable saturation）](Countable-saturation.md)中同时实现一列条件有关。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.11，第 639–642 页，§4.11.1 中由反例序列构造超积的步骤。§4.10，第 631–632 页，非标准模型中的公式与参数。
