---
title: "奇异值分解（Singular value decomposition）"
aliases:
  - "奇异值分解"
  - "Singular value decomposition"
  - "奇异值"
  - "Singular value"
  - "SVD"
type: concept
tags: [analysis]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



矩形矩阵可以通过分别改变定义域和值域的标准正交基，化为非负的矩形对角矩阵。[^1]

## 定义

对 $Z:\mathbb C^n\to\mathbb C^m$，奇异值分解是
$$
Z=U\Sigma V^\ast,
$$
其中 $U,V$ 分别是 $m$ 阶和 $n$ 阶酉矩阵，$\Sigma$ 是 $m\times n$ 矩阵，除第 $(j,j)$ 项 $\sigma_j\ge0$ 外其余元素全为零。可约定 $\sigma_1\ge\cdots\ge\sigma_{\min(m,n)}$。实矩阵可取实正交矩阵。

> [!proof]- 存在性
> 对非负 Hermitian 矩阵 $Z^\ast Z$ 取标准正交特征基 $(v_j)$。若特征值 $\sigma_j^2>0$，令 $u_j=Zv_j/\sigma_j$，由内积计算知这些向量标准正交。若特征值为零则 $Zv_j=0$。把已有的 $u_j$ 扩充为值域空间的标准正交基，就得到分解。

## 在投影点过程中的应用

$ZZ^\ast$ 与 $Z^\ast Z$ 的非零特征值连同重数相同，因而
$$
\det(I_m-ZZ^\ast)=\det(I_n-Z^\ast Z)
=\prod_{j=1}^{\min(m,n)}(1-\sigma_j^2).
$$
额外的零特征值在行列式里只贡献因子 $1$。这正是[投影行列式点过程（Projection determinantal point process）](Projection-process.md)取补集时比较两个不同阶数主子式所需的等式。

[分析学](../测度论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 610–611 页，Lemma 4.6.6 的证明。下列行列式恒等式是该处的线性代数步骤。
