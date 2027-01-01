---
title: "Lp 完备性（Completeness of Lp）"
aliases: ["Riesz-Fischer theorem", "Riesz–Fischer theorem", "Lp completeness", "Lp 完备性"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



$L^p$ 的完备性（completeness of $L^p$）是指每个 $L^p$ 中的 [Cauchy 列（Cauchy sequence）](Metric-space.md) 都在该空间内收敛。这是函数空间的度量性质，和要求每个零集的任意子集可测的[测度完备性（completeness of a measure）](Complete-measure.md)不同。[^2][^1]

## 定理

任意测度空间上，$1\le p\le\infty$ 时 [Lp 空间（Lp space）](Lp-space.md)是[Banach 空间（Banach space）](Normed-space.md)，即在其范数度量下完备。下文 $\|\cdot\|_p$、$L^p$ 均相对于该空间的测度 $\mu$。

在可测集 $E$ 上讨论 $L^p(E)$ 时，这一完备性结论也称为 Riesz–Fischer 定理（Riesz–Fischer theorem）。[^3]

**注**：底层测度无需 $\sigma$-有限，也无需完备。

> [!proof]- 证明
> 先设 $1\le p<\infty$。从 [Cauchy 列（Cauchy sequence）](Metric-space.md) $(f_n)$ 中递归选出子列，使 $\|f_{n_{k+1}}-f_{n_k}\|_p\le2^{-k}$。取各项的可测代表，记 $u_k=f_{n_{k+1}}-f_{n_k}$、$G_N=\sum_{k=1}^N|u_k|$。由 [Minkowski 不等式（Minkowski inequality）](Minkowski-inequality.md)，
> $$
> \|G_N\|_p\le\sum_{k=1}^N\|u_k\|_p\le\sum_{k=1}^N2^{-k}\le1.
> $$
> $G_N\uparrow G=\sum_k|u_k|$，故 $G_N^p\uparrow G^p$。由[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)，$\int G^p=\lim_N\int G_N^p\le1$，所以 $G\in L^p$ 且 $G<\infty$ 几乎处处。于是差分级数几乎处处绝对收敛，令
> $$
> f=f_{n_1}+\sum_{k=1}^{\infty}u_k
> $$
> 在 $\{G<\infty\}$ 上成立，并在零集 $\{G=\infty\}$ 上令 $f=0$，得到可测函数。由 $|f|\le|f_{n_1}|+G$ 几乎处处，$f\in L^p$。
> 对 $K\ge1$，有 $|f-f_{n_K}|\le H_K:=\sum_{k=K}^{\infty}|u_k|$ 几乎处处。先对 $H_K$ 的有限部分和用 Minkowski，再用单调收敛，得到
> $$
> \|f-f_{n_K}\|_p\le\|H_K\|_p
> \le\sum_{k=K}^{\infty}\|u_k\|_p
> \le\sum_{k=K}^{\infty}2^{-k}\longrightarrow0.
> $$
> 也可由 $H_K^p\to0$ 几乎处处且 $H_K^p\le G^p\in L^1$，直接使用[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)。最后给定 $\varepsilon>0$，先取 $K$ 大使 $\|f-f_{n_K}\|_p<\varepsilon/2$ 且对所有 $m,n\ge n_K$ 都有 $\|f_n-f_m\|_p<\varepsilon/2$，再对足够大的 $n$ 用
> $$
> \|f_n-f\|_p\le\|f_n-f_{n_K}\|_p+\|f_{n_K}-f\|_p<\varepsilon.
> $$
>
> 对 $p=\infty$，同样选取子列。去掉 $\{|f_{n_1}|>\|f_{n_1}\|_\infty\}$ 与所有 $\{|u_k|>2^{-k}\}$ 的并，所去掉的集合是零集。在余下的集合上级数[一致收敛（uniform convergence）](Metric-space.md)，加上 $f_{n_1}$ 得到的极限有界。在去掉的零集上令极限为 $0$，就得到本质有界的可测函数。尾和的上界为 $\sum_{k\ge K}2^{-k}$，故子列在 $L^\infty$ 中收敛，继而全列也收敛。

## 子列的几乎处处收敛

由上面的构造，若 $1\le p<\infty$ 且 $f_n\to f$ 于 $L^p$，则可选子列在几乎处处逐点收敛到 $f$，并使 $\|f-f_{n_K}\|_p\le2^{1-K}$。[^3] 全列未必几乎处处收敛。例如在 $[0,1)$ 上，依次列出每一层二进区间 $[j2^{-k},(j+1)2^{-k})$ 的指示函数，$k=1,2,\ldots$，每层取 $j=0,\ldots,2^k-1$。第 $k$ 层各项的范数都是 $2^{-k/p}$，而每一点上 $0$ 和 $1$ 都出现无穷多次。参见 [子列判据（Subsequence criterion）](Subsequence-principle.md)。

## 简单函数构成的子空间

在 $[0,1]$ 上取[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，令 $s_n(x)=2^{-n}\lfloor 2^n x\rfloor$，则 $|s_n(x)-x|\le2^{-n}$。所以对每个 $1\le p\le\infty$，简单函数列 $(s_n)$ 在 $L^p$ 中收敛到 $x\mapsto x$。该函数与任何只取有限多个值的函数相等的点至多有有限个，故这个极限没有简单函数代表。由此，简单函数构成的子空间虽[稠密（dense）](Lp-density.md)却不完备。此例需要子空间是真子空间，在单点概率空间上简单函数已给出整个 $L^p$。[^2][^1]

## 指数小于一时的完备性

若 $0<p<1$，由 Exercise 1.3.2(i) 的不等式可以推出 $d(f,g)=\int_X|f-g|^p\,d\mu$ 是完备度量。下面给出推导。[^2]

> [!proof]- 证明
> 由 $(a+b)^p\le a^p+b^p$（$a,b\ge0$）可得 $d$ 满足三角不等式。在几乎处处相等的等价类上，$d(f,g)=0$ 意味着 $f=g$。从 $d$ 的 Cauchy 列选取子列使 $d(f_{n_{k+1}},f_{n_k})\le2^{-k}$。仍记 $u_k=f_{n_{k+1}}-f_{n_k}$。由单调收敛，
> $$
> \int\sum_{k\ge1}|u_k|^p\,d\mu\le\sum_{k\ge1}2^{-k}<\infty.
> $$
> 因此 $\sum_k |u_k|^p<\infty$ 几乎处处。在这些点，充分大的 $k$ 都有 $|u_k|\le1$，所以 $|u_k|\le |u_k|^p$，级数绝对收敛。照有限指数时的定义取极限 $f$，则
> $$
> \int|f-f_{n_K}|^p\,d\mu\le\sum_{k\ge K}\int|u_k|^p\,d\mu\le2^{1-K}.
> $$
> 取 $K=1$ 并用 $|f|^p\le|f-f_{n_1}|^p+|f_{n_1}|^p$ 得 $f\in L^p$。再令 $K\to\infty$ 得子列收敛，由 $d$ 的三角不等式得到全列收敛。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Exercise 2.5(i)、Proposition 2.14、第 46 页第 (3) 项，第 37、39、46 页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，Exercise 1.3.2(i)、Exercise 1.3.7、Proposition 1.3.7 和 Remark 1.3.10，第 34、37–39 页。

[^3]: East Tennessee State University，[§7.3，The Riesz–Fischer Theorem](https://faculty.etsu.edu/gardnerr/5210/notes/7-3.pdf#page=4)，第 4 页（定理名称与几乎处处收敛的子列）。
