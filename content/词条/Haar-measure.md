---
title: "Haar 测度（Haar measure）"
aliases:
  - "Haar 测度"
  - "Haar measure"
  - "平移不变测度"
  - "Translation-invariant measure"
  - "Haar 积分"
  - "Haar integral"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



要让函数平移前后的积分保持不变，需要测度本身也对平移不变。[^1]

## 定义与唯一性

在[局部紧交换群（Locally compact abelian group）](LCA-group.md) $G$ 上，非零 Haar 测度是一个非零的 Radon 测度 $\mu$，对每个 Borel 集 $E$ 和 $a\in G$ 都满足
$$
\mu(E+a)=\mu(E),\qquad E+a=\{x+a:x\in E\}.
$$
这里 Radon 测度指在紧集上有限、对 Borel 集外正则且对开集内正则的 Borel 测度。对 $\sigma$-紧的情形参见[测度的正则性（Regularity of measures）](Regularity-of-measures.md)。Haar 测度存在，且相差一个正的常数因子。若 $G$ 紧，可唯一归一化为 $\mu(G)=1$。

## 积分形式

先检验示性函数，再作简单函数逼近，就得到对每个 $f\in L^1(G,\mu)$，
$$
\int_G f(x+a)\,d\mu(x)=\int_G f(x)\,d\mu(x).
$$
在有限群上，归一化 Haar 积分就是 $|G|^{-1}\sum_{x\in G} f(x)$。在 $\mathbb Z$ 上，给每点质量 $1$ 得到[计数测度（Counting measure）](Counting-measure.md)，总质量无穷。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.12，第 209–213 页，§1.12.1。原书把非零性单独写作 non-trivial，这里明确要求非零。
