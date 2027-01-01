---
title: "赋范空间（Normed space）"
aliases:
  - "一致有界原理"
  - "Uniform boundedness principle"
  - "Banach–Steinhaus 定理"
  - "Banach–Steinhaus theorem"
  - "赋范空间"
  - "Normed space"
  - "向量空间"
  - "线性子空间"
  - "范数"
  - "半范数"
  - "拟范数"
  - "Banach空间"
  - "等距同构"
  - "范数收敛"
  - "向量的弱收敛"
  - "弱拓扑"
  - "Weak topology"
  - "弱星拓扑"
  - "Weak* topology"
  - "Vector space"
  - "Norm"
  - "Seminorm"
  - "Quasi-norm"
  - "Banach space"
  - "Isometric isomorphism"
  - "收缩算子"
  - "Contraction operator"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



赋范空间（normed space）的范数给出向量之间的距离。以[Lebesgue 空间（Lp space）](Lp-space.md)为例，先将几乎处处相等的函数视为同一元素，才能由 $\|f\|_p=0$ 推出 $f=0$。当 $0<p<1$ 时，即使取了等价类，通常的 $L^p$ 表达式仍可能不满足三角不等式。[^3][^1]

## 定义

令 $\mathbb K=\mathbb R$ 或 $\mathbb C$。向量空间（vector space）是配有加法和数乘的集合 $V$：加法交换、结合，存在零元和加法逆元；对 $u,v\in V$、$a,b\in\mathbb K$ 有
$$
a(u+v)=au+av,\qquad (a+b)v=av+bv,\qquad a(bv)=(ab)v,\qquad1v=v.
$$
数 $a\in\mathbb K$ 称为标量（scalar）。有限和 $\sum_{j=1}^m a_jv_j$ 称为线性组合（linear combination）。包含零元且对加法和数乘封闭的子集称线性子空间（linear subspace）。[^4]

范数（norm）是函数 $\|\cdot\|:V\to[0,\infty)$，满足
$$
\|v\|=0\iff v=0,\qquad \|av\|=|a|\|v\|,\qquad
\|u+v\|\le\|u\|+\|v\|.
$$
$(V,\|\cdot\|)$ 称为赋范空间（normed space）。范数诱导[度量（Metric）](Metric-space.md) $d(u,v)=\|u-v\|$。[^2]

## 例：半范数的零空间与商空间

在 $\mathbb R^2$ 上取半范数 $p(x,y)=|x-y|$。由 $p(x,y)=0$ 得到直线 $N=\{(t,t):t\in\mathbb R\}$。令相差 $N$ 中向量的两点等价，映射 $[(x,y)]\mapsto x-y$ 就把商空间等距地映到 $\mathbb R$。对函数按几乎处处相等取商时，用的是同一原理。

## 半范数、拟范数与商空间

半范数（seminorm）满足范数的齐次性与三角不等式，但允许非零 $v$ 的值为 $0$。例如定义在实际函数上的 $p(f)=\int|f|\,d\mu$（限于可积函数）可能对非零函数取零，因为函数可仅在零测集上非零。

若 $p$ 是半范数，令 $N=\{v:p(v)=0\}$。在[商空间（Quotient space）](Equivalence-relation.md) $V/N$ 上，约定 $u\sim v$ 当且仅当 $u-v\in N$，则 $\|[v]\|=p(v)$ 是定义良好的范数。这里“定义良好”表示换用同一等价类的任意代表元，数值不变。 这由 $|p(u)-p(v)|\le p(u-v)$ 得到，且 $p(v)=0$ 正好等价于 $[v]=[0]$。[^3][^4]

拟范数（quasi-norm）仍要求正定性和绝对齐次性，但将三角不等式改为下列要求。存在固定有限常数 $C\ge1$，对所有 $u,v$ 有
$$
q(u+v)\le C\bigl(q(u)+q(v)\bigr).
$$
当 $0<p<1$ 时，$\|f\|_p=(\int|f|^p\,d\mu)^{1/p}$ 是拟范数；它一般不是范数，且 $\|f-g\|_p$ 一般不是度量。[Lp 空间（Lp space）](Lp-space.md)中使用的度量是 $\|f-g\|_p^p$。这是因为 $|a+b|^p\le |a|^p+|b|^p$。例如在两点集合的计数测度下，$(1,0)$ 和 $(0,1)$ 的拟范数均为 $1$，其和的拟范数为 $2^{1/p}>2$。[^3][^1]

## 完备性与 Banach 空间

范数收敛（norm convergence）$v_n\to v$ 指 $\|v_n-v\|\to0$。范数 Cauchy 序列满足：对每个 $\varepsilon>0$，存在 $N$，使所有 $m,n\ge N$ 都有 $\|v_m-v_n\|<\varepsilon$。

Banach 空间（Banach space）是诱导度量完备的赋范空间，即每个这样的 Cauchy 序列都在空间中有范数极限。$1\le p\le\infty$ 时 $L^p(\mu)$ 为 Banach 空间，证明见[Lp 完备性（Completeness of Lp）](Lp-completeness.md)。空间的可分性指它含有可数稠密子集，定义见[度量空间（Metric space）](Metric-space.md)，在本专题中的判定见[Lp 稠密性（Density in Lp）](Lp-density.md)。

## 等距同构与线性映射

映射 $T:V\to W$ 线性（linear），指 $T(au+bv)=aT(u)+bT(v)$。若它还双射，则称线性同构（linear isomorphism）。等距映射（isometry）指保持距离的映射；对线性映射，等价于 $\|Tv\|_W=\|v\|_V$。满射线性等距映射称为等距同构（isometric isomorphism）；它保持线性运算与范数。[^4]

线性映射 $T:V\to W$ 称为有界线性映射（bounded linear map），若存在常数 $0\le C<\infty$ 使每个 $v\in V$ 都满足 $\|Tv\|_W\le C\|v\|_V$，其算子范数为 $\|T\|=\sup_{\|v\|_V\le1}\|Tv\|_W$。当 $W=\mathbb K$ 时称[有界线性泛函（Bounded linear functional）](Bounded-linear-functional.md)，其连续性与有界性的等价关系见该词条。[^4][^1]

对有界线性算子 $T$，收缩算子（contraction）按 $\|T\|\le1$ 理解，即 $\|Tv\|_W\le\|v\|_V$。例如[正交投影（orthogonal projection）](Inner-product-space.md)满足这个不等式。若另要求 $\|Tu-Tv\|\le c\|u-v\|$ 对某个 $0\le c<1$ 及所有 $u,v$ 成立，则排除了非零子空间上的恒等映射。[^3][^5]

## 一致有界原理

设 $V$ 是 Banach 空间，$W$ 是同一标量域上的赋范空间，$(T_\alpha)_{\alpha\in A}$ 是从 $V$ 到 $W$ 的一族有界线性映射，$A\ne\varnothing$。一致有界原理（uniform boundedness principle，又称 Banach–Steinhaus theorem）断言以下两条等价。[^3]

1. 逐点有界（pointwise boundedness）指对每个 $v\in V$ 都有 $\sup_{\alpha\in A}\|T_\alpha v\|_W<\infty$。
2. 一致有界（uniform boundedness）指 $\sup_{\alpha\in A}\|T_\alpha\|<\infty$，即存在同一个常数 $C<\infty$ 使 $\|T_\alpha v\|_W\le C\|v\|_V$ 对所有 $v$ 和 $\alpha$ 成立。

> [!proof]- 证明
> 第二条直接推出第一条。设第一条成立。对正整数 $m$，令
> $$
> E_m=\bigcap_{\alpha\in A}\{v\in V:\|T_\alpha v\|_W\le m\}.
> $$
> 各 $T_\alpha$ 连续，故 $E_m$ 闭。由逐点有界，$\bigcup_m E_m=V$。由于 $V$ 完备，[Baire 纲定理（Baire category theorem）](Metric-space.md#Baire%20纲定理)保证某个 $E_m$ 包含开球 $B(v_0,r)$，其中 $r>0$。
>
> 若 $\|v\|_V\le1$，则 $v_0$ 和 $v_0+(r/2)v$ 都在该球内。由线性，
> $$
> \frac r2\|T_\alpha v\|_W
> \le \|T_\alpha(v_0+(r/2)v)\|_W+\|T_\alpha v_0\|_W
> \le 2m.
> $$
> 于是 $\|T_\alpha\|\le4m/r$ 对所有 $\alpha$ 成立。证明中只用到定义域的完备性。

**注**：取所有只有有限个非零项的实数列构成的空间 $V$，赋予范数 $\|v\|_\infty=\sup_j|v_j|$。数列 $(1,1/2,1/3,\ldots)$ 的各个有限截断在 $V$ 中构成 Cauchy 序列，但其逐坐标极限不属于 $V$，故 $V$ 不完备。令 $T_n v=n v_n$。对每个固定的 $v$，$T_n v$ 最终为零。另一方面，$\|T_n\|=n$，因为第 $n$ 项为 $1$ 而其余项为零的向量使上界取到等号。

## 弱拓扑与弱收敛

由 $V$ 的全部[有界线性泛函（Bounded linear functional）](Bounded-linear-functional.md)组成的空间称为 $V$ 的对偶空间（dual space），记为 $V^*$。$v_n$ 弱收敛（weak convergence）于 $v$，记 $v_n\rightharpoonup v$，指
$$
\ell(v_n)\longrightarrow\ell(v)\qquad\text{对每个 }\ell\in V^*.
$$
弱拓扑（weak topology）是使所有 $\ell\in V^*$ 连续的最弱拓扑。它在 $v$ 处的邻域基为
$$
\{w\in V:|\ell_j(w-v)|<\varepsilon\ (1\le j\le m)\},
\quad m\ge1,\quad \ell_1,\ldots,\ell_m\in V^*,\quad\varepsilon>0.
$$
范数收敛推出弱收敛，因为 $|\ell(v_n-v)|\le\|\ell\|\|v_n-v\|$。这里的测试函数是 $V$ 上的所有连续线性泛函。[测度的弱收敛（Weak convergence of measures）](Weak-convergence-of-measures.md)使用的测试函数则是底空间上的有界连续函数。[^3][^4]

## 对偶空间上的弱星拓扑

在 $V^*$ 上，弱星拓扑（weak* topology）是使每个取值映射 $\ell\mapsto\ell(v)$（$v\in V$）连续的最弱拓扑。因此[^3][^4]
$$
\ell_n\xrightarrow{w^*}\ell\quad\Longleftrightarrow\quad
\ell_n(v)\to\ell(v)\quad(v\in V).
$$
在 $V^*$ 上谈弱收敛时，则要对每个 $\Phi\in V^{**}=(V^*)^*$ 检验 $\Phi(\ell_n)\to\Phi(\ell)$。每个取值映射都是这样的 $\Phi$，因为 $|\ell(v)|\le\|\ell\|\|v\|$。故弱收敛推出弱星收敛。

[分析学](../测度论导航.md) · [内积空间（Inner product space）](Inner-product-space.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 36–39、43 页，Lemma 2.4、Exercises 2.5 与 2.10、Proposition 2.14、Lemma 2.31。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§1.2，第 4 页，normed linear space。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3，第 33–38 页，Lemma 1.3.3 及随后的范数、拟范数与半范数讨论。第 54–55 页，Exercise 1.4.12 及其后关于正交投影的说明。§1.9.3，第 136 页，The weak and weak* topologies。§1.7，第 95 页，Theorem 1.7.5（Uniform boundedness principle）。有限非零项数列的反例为本条补充。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§5.1，第 151–154 页（normed vector spaces、seminorm、bounded linear map、isometry）。第 168–169 页（weak topology、weak* topology）。

[^5]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 144 页，Theorem 3.1.2(5) 中 contraction 的用法。
