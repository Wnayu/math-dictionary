---
title: "σ-代数（Sigma-algebra）"
aliases:
  - "σ-代数"
  - "Sigma-algebra"
  - "sigma-field"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



给定集合 $X$，指定一个 $\sigma$-代数（$\sigma$-algebra），就指定了 $X$ 上哪些集合可测。若 $X$ 是概率空间的样本空间，其中的可测集称为事件。[^2][^3]

## 定义

集合 $X$ 上的 $\sigma$-代数是集合族 $\mathcal A\subseteq 2^X$，满足 $X\in\mathcal A$，$A\in\mathcal A\Rightarrow X\setminus A\in\mathcal A$，以及
$$
A_n\in\mathcal A\ (n\ge1)\quad\Longrightarrow\quad\bigcup_{n=1}^{\infty}A_n\in\mathcal A.
$$
这里 $2^X$ 是所有子集组成的幂集，$X\setminus A$ 是 $A$ 在 $X$ 中的补集；集合运算记号见[集合代数（Algebra of sets）](Set-algebra.md)。由[De Morgan 公式（De Morgan's laws）](Set-algebra.md)，它也包含空集，并对可数交、有限并、有限交和差集封闭。$\sigma$-域（sigma-field）是同义词。[^1][^3][^4]

## 有限集合上的 σ-代数与划分

设 $X$ 有限，令 $x\sim y$ 表示对每个 $A\in\mathcal A$ 都有 $\mathbf1_A(x)=\mathbf1_A(y)$。这是一个[等价关系（Equivalence relation）](Equivalence-relation.md)。每个等价类都是可测的，因为
$$
[x]=\bigcap_{\substack{A\in\mathcal A\\x\in A}} A
$$
是有限交。若某集合包含 $y$ 而不包含 $x$，它的补集便包含 $x$ 而不包含 $y$，这说明上式恰好排除了所有与 $x$ 不等价的点。每个可测集都是若干等价类的并，反之亦然。由此得到的划分由 $\mathcal A$ 唯一确定。若有 $m$ 个等价类，便有 $2^m$ 个可测集。[^2]

例如在 $X=\{H,T\}^2$ 上只记录正面总数。划分为 $\{HH\},\{HT,TH\},\{TT\}$，它们的所有并给出八个事件。

## 例

$\{\varnothing,X\}$ 是平凡 $\sigma$-代数，$2^X$ 是离散 $\sigma$-代数。若 $X=\{1,2,3\}$，则 $\{\varnothing,\{1\},\{2,3\},X\}$ 也是 $\sigma$-代数；它能区分点 $1$ 与其余两点，却不能分别辨认 $2$ 和 $3$。[^1][^2]

不可数集合 $X$ 上的可数—余可数 $\sigma$-代数为（[余可数（cocountable）](Set-algebra.md)指补集至多可数）
$$
\{A\subseteq X:A\text{ 可数或 }X\setminus A\text{ 可数}\}.
$$
若一列集合中有一项余可数，则其并余可数；若所有项都可数，则其并可数。这验证了可数并封闭性。[^1]

## σ-代数的交与并

任意非空族同一集合上的 $\sigma$-代数的交仍是 $\sigma$-代数；其并一般不是。例取 $X=\{1,2,3\}$ 上分别由 $\{1\}$ 和 $\{2\}$ 生成的两个 $\sigma$-代数，它们的并包含 $\{1\},\{2\}$，却不包含 $\{1,2\}$。由集合族构造最小 $\sigma$-代数，应使用[生成的 σ-代数（Generated sigma-algebra）](Generated-sigma-algebra.md)。

**注**：实直线上的每个单点集都是 Borel 集。若 Borel 集对任意并封闭，任意子集 $A=\bigcup_{x\in A}\{x\}$ 都是 Borel 集，这与[Vitali 集（Vitali set）](Vitali-set.md)不可测矛盾。

## 相关词条

[集合代数（Algebra of sets）](Set-algebra.md) · [可测空间（Measurable space）](Measurable-space.md) · [Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§2.1，第 11–12 页，Definition 2.1、Examples 2.2–2.6 与 Lemma 2.7。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1，第 2–5 页，Definition 1.1.1、Examples 1.1.4、1.1.5、1.1.10 及 Exercise 1.1.3。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.1，第 1 页，σ-field 与 σ-algebra。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.2，第 21 页，σ-algebra 的定义及可数集与余可数集的例子。
