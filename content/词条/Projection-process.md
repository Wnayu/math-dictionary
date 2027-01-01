---
title: "投影行列式点过程（Projection determinantal point process）"
aliases:
  - "投影行列式点过程"
  - "Projection determinantal point process"
  - "投影核"
  - "Projection kernel"
  - "Hodge 对偶"
  - "Hodge duality"
  - "投影过程的单调性"
  - "Monotonicity property of projection processes"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



投影核给出的行列式点过程有固定的点数。若投影的秩为 $n$，恰好抽取 $n$ 个点，概率由投影后的体积决定。[^1]

## 固定点数的分布

设 $V\subseteq\mathbb R^N$ 为 $n$ 维子空间，$Q$ 为列向量构成 $V$ 的标准正交基的 $N\times n$ 矩阵，$P=QQ^{\mathsf T}$。对 $|B|=n$ 的子集 $B$，
$$
\mathbb P(A_V=B)=\det P_B=|\det Q_{B,:}|^2 .
$$
由[Gram 恒等式（Gram identity）](Gram-identity.md)，右端求和为 $1$。任意 $|B|\le n$ 的包含概率为 $\det P_B$，从而这是[行列式点过程（Determinantal point process）](Determinantal-process.md)。

## 补集、单调性和条件化

$S\setminus A_V$ 与 $A_{V^\perp}$ 同分布，因为不取到 $B$ 中任何点的概率为 $\det(I_B-P_B)$。原书称这一关系为 Hodge 对偶。若 $V\subseteq W$，则 $\mathbb P(B\subseteq A_V)\le\mathbb P(B\subseteq A_W)$。

给定 $B\subseteq A_V$，假设此事件概率为正，剩余点集对应子空间 $V\cap\operatorname{span}\{e_i:i\in B\}^{\perp}$ 的投影过程。该子空间维数为 $n-|B|$。

## 随机混合

若一般核 $K$ 有正交归一的特征向量 $u_j$ 和特征值 $\lambda_j\in[0,1]$，独立地以概率 $\lambda_j$ 保留第 $j$ 个向量。在保留向量的张成空间上抽取投影过程，就得到核为 $K$ 的过程。从而总点数与独立 Bernoulli 变量之和同分布。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 607–615 页，Lemmas 4.6.1–4.6.7（单调性见 Lemma 4.6.5）和将投影核随机混合的构造。
