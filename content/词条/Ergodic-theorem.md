---
title: "遍历定理（Ergodic theorem）"
aliases: ["遍历定理", "Ergodic theorem", "Birkhoff遍历定理", "Birkhoff ergodic theorem", "最大遍历引理", "Maximal ergodic lemma"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Birkhoff 遍历定理（Birkhoff’s ergodic theorem）给出可积函数沿保测变换迭代的算术平均的极限。极限为给定不变 $\sigma$-代数的条件期望。[^1]

## Birkhoff 遍历定理

设 $\theta$ 是概率空间 $(\Omega,\mathcal F,P)$ 上的[保测变换（Measure-preserving transformation）](Stationary-process.md)，$f\in L^1(P)$，$\mathcal I$ 为其不变 $\sigma$-代数，即 $\mathcal I=\{A\in\mathcal F:P(A\triangle\theta^{-1}A)=0\}$。则
$$
A_nf=\frac1n\sum_{k=0}^{n-1}f\circ\theta^k
\longrightarrow \mathbb E[f\mid\mathcal I]
\quad\text{几乎必然且在 }L^1\text{ 中}.
$$
若系统遍历，右侧等于常数 $\mathbb Ef$。无需假定独立，也不要求 $\theta$ 可逆。

## 例：交换两个点的保测变换

在两点空间 $\{0,1\}$ 上取均匀概率，令 $\theta$ 交换两点。只有空集与全集不变，所以 $\theta$ 遍历。对 $f(x)=x$，从任一点出发，观察序列逐项交替，前 $n$ 项的平均却都趋于 $1/2=\int f\,dP$。这说明遍历性允许周期行为。

## 最大遍历引理与遍历定理的证明
对实值 $g\in L^1(P)$，令 $S_k(g)=\sum_{j=0}^{k-1}g\circ\theta^j$，$M_n=\max(0,S_1(g),\ldots,S_n(g))$。最大遍历引理（maximal ergodic lemma）断言
$$
\int_{\{M_n>0\}}g\,dP\ge0.
$$
这一有限和不等式不需要遍历性。[^1]

> [!proof]- 最大遍历引理及 Birkhoff 遍历定理的证明
> 记 $S_k=S_k(g)$、$E_n=\{M_n>0\}$。对 $1\le k\le n$，$g+M_n\circ\theta\ge S_k$。故在 $E_n$ 上 $g+M_n\circ\theta\ge M_n$。在补集上 $M_n=0$、$M_n\circ\theta\ge0$。由保测性，
> $$
> \int_{E_n}g\,dP\ge\int_{E_n}(M_n-M_n\circ\theta)\,dP
> \ge\int(M_n-M_n\circ\theta)\,dP=0.
> $$
>
> 记 $h=\mathbb E[f\mid\mathcal I]$，则 $h\circ\theta=h$ 几乎必然，只须证明 $\mathbb E[f\mid\mathcal I]=0$ 时 $A_nf\to0$。由 $f\in L^1$，$\sum_nP(|f\circ\theta^n|>\varepsilon n)<\infty$；Borel–Cantelli 给出 $f\circ\theta^n/n\to0$。由 $A_nf\circ\theta-A_nf=(f\circ\theta^n-f)/n$，可知 $\limsup A_nf$ 在模零意义下不变。
>
> 固定 $\varepsilon>0$，令 $D=\{\limsup A_nf>\varepsilon\}\in\mathcal I$，$g=(f-\varepsilon)1_D$。上面的 $E_n$ 对此 $g$ 递增，且 $\bigcup_nE_n=D$ 模零成立。事实上，在一个共同满测集上对每个 $k\ge0$ 有 $\mathbf1_D\circ\theta^k=\mathbf1_D$。于是在 $D$ 内某个 $S_k(g)=k(A_k f-\varepsilon)$ 为正，在 $D$ 外所有部分和都为零。由控制收敛及最大遍历引理，
> $$
> 0\le\int_Dg\,dP=\int_Df\,dP-\varepsilon P(D)
> =-\varepsilon P(D).
> $$
> 所以 $P(D)=0$。令 $\varepsilon\downarrow0$ 得 $\limsup A_nf\le0$；对 $-f$ 使用同样论证，得到几乎必然收敛。
>
> 为证 $L^1$ 收敛，令 $f_K=f\mathbf1_{\{|f|\le K\}}$。有界情形由控制收敛已成立，而保测性与条件期望压缩性给出
> $$
> \|A_n(f-f_K)\|_1+\|\mathbb E[f-f_K\mid\mathcal I]\|_1
> \le2\|f-f_K\|_1.
> $$
> 先令 $n\to\infty$，再令 $K\to\infty$，即得结论。

## 集合的访问频率

取 $f=1_A$，时间平均就是路径落在 $A$ 中的比例。遍历时它趋于 $P(A)$；一般情况下则趋于 $\mathbb E[1_A\mid\mathcal I]$，可能随样本路径改变。平稳但不遍历的常值随机序列见[平稳过程（Stationary process）](Stationary-process.md)。

对满足次可加关系的双指标随机变量族，参见[次可加遍历定理（Subadditive ergodic theorem）](Subadditive-ergodic-theorem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§§6.1–6.2，第 332、335–337 页，Theorem 6.2.1、Lemma 6.2.2（maximal ergodic lemma）。
