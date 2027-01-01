---
title: "行列式点过程（Determinantal point process）"
aliases:
  - "行列式点过程"
  - "Determinantal point process"
  - "行列式过程"
  - "Determinantal process"
  - "DPP"
  - "行列式核"
  - "Determinantal kernel"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在有限集合上，行列式点过程用一个矩阵的各阶主子式给出若干指定点同时出现的概率。[^1]

## 定义

设 $S=\{1,\ldots,N\}$，$A\subseteq S$ 为随机子集，$K$ 是 $N\times N$ 实对称矩阵。若对每个 $B\subseteq S$ 都有
$$
\mathbb P(B\subseteq A)=\det K_B,\qquad
K_B=(K(i,j))_{i,j\in B},
$$
则称 $A$ 为核 $K$ 的行列式点过程。空主子式取 $1$。这是包含概率，通常不同于恰好取到 $B$ 的概率。

## 两个点的相关性

取 $I_i=\mathbf1_{\{i\in A\}}$，则 $\mathbb EI_i=K(i,i)$。若 $i\ne j$，
$$
\mathbb P(i,j\in A)=K(i,i)K(j,j)-K(i,j)^2,\qquad
\operatorname{Cov}(I_i,I_j)=-K(i,j)^2.
$$
因此同样的单点概率下，非零的交叉项降低两点同时出现的概率。参见[方差与协方差（Variance and covariance）](Covariance.md)。

## 什么矩阵可以作核

实对称情形下充要条件为 $0\le K\le I$。主子式非负给出 $K\ge0$。由容斥公式 $\mathbb P(A\cap B=\varnothing)=\det(I_B-K_B)$，同理得 $I-K\ge0$。反向构造可用[投影行列式点过程（Projection determinantal point process）](Projection-process.md)的随机混合。连续版本见[点过程的相关函数（Correlation functions of a point process）](Point-correlation.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 607–616 页，式 (4.29)–(4.31) 和离散构造。全集有 N 个点时核为 N 阶，取 k 个点对应 k 阶主子矩阵。
