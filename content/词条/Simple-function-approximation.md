---
title: "简单函数逼近（Approximation by simple functions）"
aliases:
  - "简单函数逼近"
  - "Approximation by simple functions"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



用简单函数逼近（approximation by simple functions）时，可以要求非负函数的逼近列单调递增。在函数有界的每个子集上，还能要求同一列函数一致收敛。[^3][^4]

## 定理

设 $(X,\mathcal A)$ 是可测空间，$f:X\to[0,\infty]$ 可测。存在非负[简单函数（Simple function）](Simple-function.md)列 $(s_n)$，使
$$
0\le s_n\uparrow f
$$
逐点成立，即对每个 $x\in X$ 有 $s_n(x)\le s_{n+1}(x)$ 且 $s_n(x)\to f(x)$。对每个非空 $E\subseteq X$，若 $\sup_E f<\infty$，则 $\sup_{x\in E}|s_n(x)-f(x)|\to0$。[^3]

> [!proof]- Bass 命题 5.14 的构造
> 对 $n\ge1$，令[^1]
> $$
> s_n=\sum_{k=0}^{n2^n-1}\frac{k}{2^n}
> 1_{\{k2^{-n}\le f<(k+1)2^{-n}\}}
> +n1_{\{f\ge n\}}.
> $$
> 这里 $\mathbf1_E$ 表示指示函数。等价地，$s_n=2^{-n}\lfloor2^n(f\wedge n)\rfloor$，其中 $\lfloor t\rfloor$ 是不超过 $t$ 的最大整数。由于各层可测且取值有限，$s_n$ 是非负简单函数。对每个 $x$，$s_n(x)$ 既是 $2^{-n-1}$ 的整数倍，又不超过 $f(x)\wedge(n+1)$，故 $s_n(x)\le s_{n+1}(x)$。
>
> 在 $f(x)<n$ 时，$0\le f(x)-s_n(x)<2^{-n}$。在 $f(x)=\infty$ 时，$s_n(x)=n\to\infty$。对 $f$ 有界的集合 $E$，取 $n>\sup_E f$ 即得一致误差界。

Folland 定理 2.10(b) 还给出复值形式。若 $f:X\to\mathbb C$ 可测，存在复值简单函数 $t_n$，使 $|t_n|\uparrow |f|$ 且 $t_n\to f$ 逐点成立，在 $f$ 有界的每个子集上一致收敛。[^3]

> [!proof]- 复值情形
> 记 $f=u+iv$。对 $u^+,u^-,v^+,v^-$ 分别采用上面的构造，得到 $a_n,b_n,c_n,d_n$。取 $t_n=(a_n-b_n)+i(c_n-d_n)$。由于正、负部在每点至少有一个为零，$|a_n-b_n|=a_n+b_n\uparrow|u|$。同理 $|c_n-d_n|\uparrow|v|$，故 $|t_n|\uparrow|f|$。逐点收敛与在函数有界的子集上的一致误差估计由四个实值逼近得到。

## 例：无界函数的截断与取整

对 $f(x)=1/x$，$0<x\le1$，仅向下取整到 $2^{-n}$ 的倍数仍有无限多个取值。Folland 定理 2.10(a) 的证明将上面的 $n$ 换作截断水平 $2^n$，再取整，得到 $u_n=2^{-n}\lfloor2^n(f\wedge2^n)\rfloor$。每一步只有有限级，在任意 $[\delta,1]$ 上最终误差小于 $2^{-n}$，但在整个区间上误差仍无界。 在图中的例子 $f(x)=x^2$、$0\le x\le1$ 上，取整得到 $2^{-n}\lfloor 2^n x^2\rfloor$。令 $m=2^n$，则在 $[\sqrt{k/m},\sqrt{(k+1)/m})$ 上的常数值为 $k/m$，其中 $0\le k<m$。

## 可积简单函数在 L¹ 中的稠密性

使用 [Lp 空间（Lp space）](Lp-space.md)的记号，$L^1(\mu)$ 为可积函数按几乎处处相等形成的[等价类（Equivalence classes）](Equivalence-relation.md)，$\|u\|_1=\int|u|\,d\mu$。如果 $f\in L^1(\mu)$，可以找到可积简单函数 $s_n$ 满足
$$
\|s_n-f\|_1\longrightarrow0.
$$
这是[Lp 中的稠密逼近（Density in Lp）](Lp-density.md)在 $p=1$ 时的结论。[^2] 取上面构造的 $t_n$，则 $|t_n|\le|f|$，故每个 $t_n$ 可积。又 $|t_n-f|\le2|f|$ 且左端逐点趋于零，由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)得 $\|t_n-f\|_1\to0$。

在 $[0,1]$ 上取 $f(x)=x$，用 $2^{-n}\lfloor2^nx\rfloor$ 逼近，一致误差不超过 $2^{-n}$，$L^1$ 误差也不超过 $2^{-n}$。对 $f(x)=1/x$、$0<x\le1$，上述简单函数仍逐点逼近 $f$，但 $f$ 对一维 Lebesgue 测度不可积，故不能有 $L^1(0,1)$ 收敛。

## 相关词条

[简单函数（Simple function）](Simple-function.md) · [Lebesgue积分（Lebesgue integral）](Lebesgue-integral.md) · [L1收敛（Convergence in L1）](Convergence-in-L1.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 47–48 页，Proposition 5.14，截断水平为 $n$。

[^2]: 个人笔记，*Notes on Real Analysis*，第 16 页，Theorem 1.30(7)。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.1，第 47 页，Theorem 2.10(a)–(b)、Figure 2.1，截断水平为 $2^n$。

[^4]: Brown University，[Real Analysis，§5.1](https://www.dam.brown.edu/people/huiwang/classes/Am264/Archive/real_analysis.pdf#page=14)，Approximation by simple functions。
