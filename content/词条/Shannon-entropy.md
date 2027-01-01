---
title: "Shannon 熵（Shannon entropy）"
aliases:
  - "Shannon 熵"
  - "Shannon entropy"
  - "条件熵"
  - "Conditional entropy"
  - "互信息"
  - "Mutual information"
  - "联合熵"
  - "Joint entropy"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



离散随机变量的 Shannon 熵是其取值概率的负对数按自身分布取平均。原书用它类比有限集合基数的对数。[^1]

## 定义

设 $X$ 的概率质量函数为 $p(x)$，定义
$$
H(X)=-\sum_x p(x)\log p(x),
$$
其中 $0\log0=0$。若 $X$ 均匀分布于含 $m$ 个元素的集合上，则 $H(X)=\log m$。常量的熵为零。

## 联合熵与条件熵

$H(X,Y)$ 是有序对 $(X,Y)$ 的熵。本条假设相关熵有限。条件熵是给定 $Y=y$ 时的熵按 $y$ 的分布平均，满足
$$
H(X\mid Y)=H(X,Y)-H(Y).
$$
互信息定义为 $I(X;Y)=H(X)+H(Y)-H(X,Y)$，等于 $H(X)-H(X\mid Y)$。互信息非负，等号当且仅当两变量独立。

## 例

若 $X$ 为公平比特，$Y=X$，则 $I(X;Y)=\log2$。若 $Y$ 是独立的公平比特，则 $H(X,Y)=2\log2$ 且 $I(X;Y)=0$。多变量联合熵的一个重要关系见[熵的次模不等式（Submodularity inequality for entropy）](Entropy-submodularity.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.8，第 624–627 页，本节使用的离散熵和互信息。下文统一取自然对数。
