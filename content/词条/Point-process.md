---
title: "点过程（Point process）"
aliases:
  - "点过程"
  - "Point process"
  - "简单点过程"
  - "Simple point process"
  - "局部有限点过程"
  - "Locally finite point process"
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



点过程描述随机出现的一组点。为了同时记录位置、个数及重数，常将它写成一个随机计数测度。[^1]

## 定义

设 $S$ 为局部紧 Polish 空间，带 Borel σ-代数。局部有限点过程是随机测度 $\Xi$，其实现几乎必然是局部有限的[计数测度（Counting measure）](Counting-measure.md)，可写为
$$
\Xi=\sum_j\delta_{X_j}.
$$
这里的随机性要求每个 Borel 集 $B$ 对应的计数 $\Xi(B)$ 可测。每个紧集中的点数有限。若几乎必然每个点的重数都不超过 $1$，称为简单点过程，此时也可用随机子集记述。

## 两个例子

在有限集合 $S$ 中均匀抽取一个点，得到恰有一个点的简单点过程。例如该点一旦落入 $B$，就不可能再落入和 $B$ 不交的 $C$。因此不交集合上的计数一般不独立。

[Poisson 随机测度（Poisson random measure）](Poisson-random-measure.md)在不交集合上的计数相互独立。若其强度测度无原子且局部有限，则相应点过程是简单的。另一类依赖结构由[行列式点过程（Determinantal point process）](Determinantal-process.md)给出。

## 平均点数

$\nu(B)=\mathbb E\Xi(B)$ 是强度测度。在实线上若它有密度 $\rho_1$，则 $\mathbb E\Xi(B)=\int_B\rho_1(x)\,dx$。更高阶的联合计数见[点过程的相关函数（Correlation functions of a point process）](Point-correlation.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿。§4.6，第 605–607、615–616 页，开头关于简单与非简单点过程的说明和连续情形的定义。
