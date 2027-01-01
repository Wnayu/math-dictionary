---
title: "等价关系（Equivalence relation）"
aliases:
  - "等价关系"
  - "Equivalence relation"
  - "等价类"
  - "代表元"
  - "商集"
  - "商空间"
  - "定义良好"
  - "选择公理"
  - "Equivalence class"
  - "Representative"
  - "Quotient set"
  - "Quotient space"
  - "Well-defined"
  - "Axiom of choice"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



等价关系规定哪些对象应视为同一类。[Lp 空间（Lp space）](Lp-space.md)把几乎处处相等的函数视为同一个元素；[Vitali 集（Vitali set）](Vitali-set.md)则从有理数差关系的每一类选择一个点。这两种用法都需要区分等价类与代表元。[^1][^2]

## 定义

集合 $X$ 上的二元关系（binary relation）是 $X\times X$ 的一个子集 $R$；写 $x\sim y$ 表示 $(x,y)\in R$。若对所有 $x,y,z\in X$ 满足以下三个条件，则称之为等价关系（equivalence relation）。这三个条件是自反性（reflexivity） $x\sim x$；对称性（symmetry） $x\sim y\Rightarrow y\sim x$；传递性（transitivity） $x\sim y,\ y\sim z\Rightarrow x\sim z$。

$x\in X$ 的等价类（equivalence class）是
$$
[x]=\{y\in X:y\sim x\}.
$$
同一等价类中的任意元素称为该类的代表元（representative）；类是一个集合，代表元是该集合的一个成员。全部等价类组成商集（quotient set）$X/{\sim}=\{[x]:x\in X\}$。不同等价类互不相交，它们的并为 $X$，因而构成 $X$ 的[划分（Partition）](Set-algebra.md)。[^1][^3][^4]

## 例：对称差为零测集的等价关系

设 $(X,\mathcal M,\mu)$ 是[有限测度空间（finite measure space）](Finite-measure.md)。在 $\mathcal M$ 上，令 $A\sim B$ 当且仅当 $\mu(A\triangle B)=0$，其中 $A\triangle B=(A\setminus B)\cup(B\setminus A)$。由 $A\triangle C\subseteq(A\triangle B)\cup(B\triangle C)$ 得传递性。该包含关系还表明 $d([A],[B])=\mu(A\triangle B)$ 是商集上的[度量（metric）](Metric-space.md)。事实上若 $A\sim A'$ 且 $B\sim B'$，则[^3]
$$
\begin{aligned}
&|\mu(A\triangle B)-\mu(A'\triangle B')|\\
&\qquad\le\mu(A\triangle A')+\mu(B\triangle B')=0.
\end{aligned}
$$

在 $[0,1]$ 上取 $A=[0,1/2]$ 和 $B=(0,1/2)$，则 $A\triangle B=\{0,1/2\}$。对[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$[A]=[B]$。对[Dirac 测度（Dirac measure）](Dirac-measure.md) $\delta_0$，则 $d([A],[B])=1$。

## 商集上函数的定义

给定函数 $G:X\to Y$，若试图以 $F([x])=G(x)$ 定义商集上的函数 $F:X/{\sim}\to Y$，就必须证明
$$
x\sim y\Longrightarrow G(x)=G(y).
$$
这一条件说明 $F$ 的取值与代表元无关，称 $F$ 的定义是良好的（well-defined）。例如几乎处处相等的可积函数积分相同[^2]，因此积分能作用于 $L^1$ 等价类；固定点的取值通常不能，因为在一个零测单点上修改函数不会改变等价类。具体约定见[几乎处处（Almost everywhere）](Almost-everywhere.md)。

若 $V$ 是[向量空间（Vector space）](Normed-space.md)，$N\subseteq V$ 是线性子空间，令 $u\sim v$ 当且仅当 $u-v\in N$。商集 $V/N$ 的加法与数乘定义为 $[u]+[v]=[u+v]$、$a[v]=[av]$；这些运算定义良好，使它成为商向量空间（quotient vector space），常简称商空间（quotient space）。[^3] 若 $u-u'$ 与 $v-v'$ 都在 $N$ 中，则 $(u+v)-(u'+v')$ 与 $a(v-v')$ 也在 $N$ 中，这就验证了上述运算与代表元无关。

## 选择公理

选择公理（axiom of choice）表明，若 $(A_i)_{i\in I}$ 是一族非空集合，则笛卡儿积 $\prod_{i\in I}A_i$ 非空。写成函数的形式，即存在一个选择函数（choice function）$c:I\to\bigcup_{i\in I}A_i$ 满足对每个 $i$ 有 $c(i)\in A_i$。[^3]

将此公理用于商集中的各个等价类，得到一个集合，它与每一个等价类恰交于一点。商集的定义只用到全部等价类，因而不依赖于这样的选取。[^3]

在 $\mathbb R$ 上定义 $x\sim y$ 当且仅当 $x-y\in\mathbb Q$，这是一个等价关系。对 $[0,1]$ 中的限制关系逐类选取代表元可构造[Vitali 集（Vitali set）](Vitali-set.md)。[^1] Folland 取 $[0,1)$，在该区间内按模 $1$ 的加法平移。[^3]

[分析学](../测度论导航.md) · [Lp 空间（Lp space）](Lp-space.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§1.2，第 4–5 页，equivalence class。第 35–36 页，Theorem 4.16 及其证明。

[^2]: 个人笔记，*Notes on Real Analysis*，§2.1，第 35 页，几乎处处相等的函数的等价类。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§0.1，第 3 页，Equivalence relations。第 6 页，0.4 The Axiom of Choice 及 Corollary 0.5。第 20 页，有理数差的例子。第 27 页，Exercise 12。§5.1，第 153 页，quotient spaces。

[^4]: Miguel A. Lerma，*Notes on Discrete Mathematics*，[§2.3，第 36 页](https://web.cecs.pdx.edu/~antoy/Courses/CS250/open_books/DiscreteMathematics_Lerma.pdf#page=36)，representative、quotient set。
