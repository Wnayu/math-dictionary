---
title: "Sobolev 嵌入定理（Sobolev embedding theorem）"
aliases:
  - "Sobolev 嵌入定理"
  - "Sobolev embedding theorem"
  - "Sobolev 嵌入不等式"
  - "Sobolev embedding inequality"
  - "端点 Sobolev 不等式"
  - "Endpoint Sobolev inequality"
type: theorem
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



控制函数及其一阶弱导数的 $L^p$ 范数，可以提高对函数本身的可积性要求。提升的范围依赖空间维数。[^1]

## 一阶情形

连续嵌入 $W^{1,p}(\mathbb R^d)\hookrightarrow L^q(\mathbb R^d)$ 指存在与 $f$ 无关的常数 $C$ 使得
$$
\|f\|_q\le C\|f\|_{W^{1,p}} .
$$
对 $1\le p<d$，允许 $p\le q\le p^\ast=dp/(d-p)$，其中 $p=1$ 的上端点由单独的引理给出。若 $p=d>1$，允许 $d\le q<\infty$。若 $p>d$，则 $p\le q\le\infty$ 都成立。

在 $d=p=1$ 时，$\|f\|_\infty\le\|f'\|_1$ 先由微积分基本定理对试验函数得到，再由稠密性推广。

## 临界指数从何而来

取非零试验函数 $f$，令 $f_\lambda(x)=f(\lambda x)$，$\lambda>0$。则
$$
\|f_\lambda\|_q=\lambda^{-d/q}\|f\|_q,\qquad
\|\nabla f_\lambda\|_p=\lambda^{1-d/p}\|\nabla f\|_p .
$$
若希望只用梯度控制左端，且常数与 $\lambda$ 无关，两边幂次必须相同。这给出 $1/q=1/p-1/d$。

## 例

$\mathbb R^3$ 上，$W^{1,2}\hookrightarrow L^6$。当 $p=1$ 且 $d>1$ 时，证明 $W^{1,1}\hookrightarrow L^{d/(d-1)}$ 可以使用[Loomis–Whitney 不等式（Loomis–Whitney inequality）](Loomis-Whitney.md)。空间的定义见[Sobolev 空间（Sobolev space）](Sobolev-space.md)。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§1.14，第 279–284 页，Theorem 1.14.7、Lemma 1.14.9 及其端点讨论。
