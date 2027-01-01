---
title: "Minkowski 不等式（Minkowski inequality）"
aliases: ["Minkowski inequality", "闵可夫斯基不等式"]
tags: [measure-theory]
type: theorem
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



Minkowski 不等式（Minkowski's inequality）是 [Lebesgue 空间（Lp space）](Lp-space.md) 中 $1\le p\le\infty$ 时的三角不等式。[^2][^1]

## 定理

对任意测度空间 $(X,\mathcal A,\mu)$、$1\le p\le\infty$ 和 $f,g\in L^p(\mu)$，所有范数均相对于 $\mu$，有
$$
\|f+g\|_p\le\|f\|_p+\|g\|_p.
$$

> [!proof]- 证明
> $p=1$ 由逐点三角不等式积分得到，$p=\infty$ 由本质上界得到。若 $1<p<\infty$，记 $a=\|f\|_p,b=\|g\|_p$；零范数情况直接处理。令 $F=f/a,G=g/b$，$\theta=b/(a+b)$。由 $z\mapsto|z|^p$ 的[凸性（convexity）](Convex-function.md)（把 $\mathbb C$ 看作实向量空间），
> $$
> \left|\frac{f+g}{a+b}\right|^p
> \le(1-\theta)|F|^p+\theta|G|^p.
> $$
> 对两边积分，右端为 $(1-\theta)+\theta=1$，再取 $p$ 次方根即得结论。由于 $z\mapsto |z|^p$ 在 $1<p<\infty$ 时严格凸，两函数非零时，等号等价于 $F=G$ 几乎处处，即其中一个是另一个的正常数倍。
>
> 另一证明见 Remark 1.3.13。[^2] 当 $1<p<\infty$ 时，由 $|f+g|^p\le 2^{p-1}(|f|^p+|g|^p)$ 先知 $f+g\in L^p$。对非负函数有 $|f+g|^p=f|f+g|^{p-1}+g|f+g|^{p-1}$。一般情形取 $|f|,|g|$ 作上界，再用 [Hölder 不等式（Hölder inequality）](Holder-inequality.md)，得
> $$
> \begin{aligned}
> \|f+g\|_p^p
> &\le\int (|f|+|g|)|f+g|^{p-1}\,d\mu\\
> &\le(\|f\|_p+\|g\|_p)\|f+g\|_p^{p-1}.
> \end{aligned}
> $$
> 第二步用到 $(p-1)p'=p$。若 $\|f+g\|_p>0$，两边同除以 $\|f+g\|_p^{p-1}$。否则结论显然。

## 例：欧氏范数

在 $\mathbb R^2$ 中用欧氏范数，取 $f=(3,0)$。令 $g=(4,0)$ 时 $\|f+g\|_2=7$。改用 $g=(0,4)$ 时两个向量的长度都没变，和的长度则变成 $5$。第二次计算中三角不等式严格成立。

## 拟三角不等式

对 $0<p<1$，$\|\cdot\|_p$ 一般是[拟范数（quasi-norm）](Normed-space.md)，且满足下列不等式，第二个称为拟三角不等式（quasi-triangle inequality）。[^2]
$$
\|f+g\|_p^p\le\|f\|_p^p+\|g\|_p^p,
\qquad
\|f+g\|_p\le2^{1/p-1}(\|f\|_p+\|g\|_p).
$$

第一个不等式由 $(a+b)^p\le a^p+b^p$（$a,b\ge0$）积分得到。第二个再用凹性给出的 $a^p+b^p\le 2^{1-p}(a+b)^p$，其中 $a=\|f\|_p$，$b=\|g\|_p$。

在两点计数测度空间取 $f=(1,0)$、$g=(0,1)$，则 $\|f+g\|_p=2^{1/p}>2$，且上述第二式取等号。

**注**：$2^{1/p-1}$ 是在所有测度空间上都适用的最小常数。在一个点的概率空间上 $\|f\|_p=|f(x)|$，常数 $1$ 就够了。[^1]

## 非负函数的反三角不等式

若 $0<p<1$ 且 $f,g\in L^p$ 几乎处处非负，则
$$
\|f+g\|_p\ge\|f\|_p+\|g\|_p.
$$
若两函数都非零，等号成立当且仅当其中一个是另一个的正常数倍。[^2]

> [!proof]- 证明
> 若其中一个为零，则等号成立。否则仍取 $a,b,F,G,\theta$ 如上。由 $t\mapsto t^p$ 在 $[0,\infty)$ 上的严格凹性，
> $$
> \left((1-\theta)F+\theta G\right)^p\ge (1-\theta)F^p+\theta G^p.
> $$
> 积分后右侧为 $1$，左侧为 $\|f+g\|_p^p/(a+b)^p$。等号要求 $F=G$ 几乎处处。

**注**：Exercise 1.3.2(iv) 在 $0<p<1$ 时要保留第 (ii) 问的非负性假设才能这样刻画等号。取两点计数测度、$p=1/2$、$f=(5,0)$、$g=(-1,1)$，则 $\|f\|_{1/2}=5$、$\|g\|_{1/2}=4$、$\|f+g\|_{1/2}=(\sqrt4+\sqrt1)^2=9$，而 $f,g$ 并不成比例。[^1]

$1\le p<\infty$ 时，Minkowski 不等式用于证明 [Lp 完备性（Completeness of Lp）](Lp-completeness.md)。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，Lemma 2.4(iii)、Exercise 2.5，第 36–37 页，反例见第 45 页第 (1) 项。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.1，Lemma 1.3.3(iii)、式 (1.19)–(1.20)、Exercise 1.3.2 和 Remark 1.3.13，第 33–35、40 页。
