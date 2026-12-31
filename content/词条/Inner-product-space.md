---
title: "内积空间（Inner product space）"
aliases:
  - "内积空间"
  - "Inner product space"
  - "内积"
  - "Hilbert空间"
  - "正交"
  - "正交投影"
  - "正交补"
  - "半双线性"
  - "Inner product"
  - "Hilbert space"
  - "Orthogonality"
  - "Orthogonal projection"
  - "Orthogonal complement"
  - "Sesquilinear"
  - "平行四边形恒等式"
  - "Parallelogram law"
type: concept
tags: [measure-theory]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



内积给向量提供长度与正交关系。测度论中最常见的实例是 $L^2(\mu)$ 上的积分配对。[^1] [条件期望（Conditional expectation）](Conditional-expectation.md)在平方可积情形下可解释为正交投影。[^3][^2]

## 定义

令 $\mathbb K=\mathbb R$ 或 $\mathbb C$，$V$ 是 $\mathbb K$ 上的[向量空间（Vector space）](Normed-space.md)。内积（inner product）是函数 $\langle\cdot,\cdot\rangle:V\times V\to\mathbb K$，对任意 $u,v,w\in V$ 和 $a,b\in\mathbb K$ 满足
$$
\langle au+bv,w\rangle=a\langle u,w\rangle+b\langle v,w\rangle,\qquad
\langle u,v\rangle=\overline{\langle v,u\rangle},\qquad
\langle v,v\rangle\ge0,
$$
且 $\langle v,v\rangle=0$ 当且仅当 $v=0$。复共轭 $\overline z$ 将 $z=a+ib$ 变为 $a-ib$；在实数域上它不起作用。上述约定为第一变量线性，第二变量共轭线性：
$$
\langle u,av+bw\rangle=\overline a\langle u,v\rangle+\overline b\langle u,w\rangle.
$$
这种“一变量线性、另一变量共轭线性”的配对称半双线性（sesquilinear）；实数域上则为双线性（bilinear）。单有配对不一定是内积，还须满足上述对称性和正定性。[^3]

内积诱导范数 $\|v\|=\sqrt{\langle v,v\rangle}$。在该范数下完备的内积空间称 Hilbert 空间（Hilbert space）；完备性的含义见[度量空间（Metric space）](Metric-space.md)。[^3]

内积展开直接给出平行四边形恒等式（parallelogram law）
$$
\|u+v\|^2+\|u-v\|^2=2\|u\|^2+2\|v\|^2.
$$
这是 Tao 的 Exercise 1.4.6，式 (1.49)。下文用它证明正交投影的存在。[^3]

## 例：到常数子空间的正交投影

在概率空间的实 $L^2$ 中，常数函数 $1$ 的范数为一，$\langle X,1\rangle=EX$。因此 $X-EX$ 与常数正交。对任意常数 $a$，$\|X-a\|_2^2=\|X-EX\|_2^2+|EX-a|^2$。最小值恰为方差，最佳常数就是均值。

更一般地，若 $\mathcal G\subseteq\mathcal F$ 是子 $\sigma$ 代数且 $X\in L^2(\mathcal F)$，取 $Z=E[X\mid\mathcal G]$。条件 Jensen 不等式给出 $Z\in L^2(\mathcal G)$。对有界的 $\mathcal G$ 可测函数 $Y$，由条件期望定义有 $E[(X-Z)\overline Y]=0$。对任意 $Y\in L^2(\mathcal G)$，先代入 $Y\mathbf1_{\{|Y|\le n\}}$，再由 Cauchy–Schwarz 不等式取极限。因此 $Z$ 是 $X$ 在 $L^2(\mathcal G)$ 上的正交投影。[^2]

## L2 中的内积

在[Lp 空间（Lp space）](Lp-space.md)的 $p=2$ 情形，
$$
\langle f,g\rangle=\int_X f\overline g\,d\mu,\qquad
\|f\|_2=\sqrt{\langle f,f\rangle}.
$$
[Cauchy–Schwarz 不等式（Cauchy–Schwarz inequality）](Cauchy-Schwarz-inequality.md)保证该积分存在；取几乎处处相等的[等价类（Equivalence class）](Equivalence-relation.md)保证正定性。[Lp 完备性（Completeness of Lp）](Lp-completeness.md)进一步说明 $L^2(\mu)$ 为 Hilbert 空间。[^1]

## 正交与正交投影

$u,v$ 正交（orthogonal），记 $u\perp v$，指 $\langle u,v\rangle=0$。子集 $M\subseteq V$ 的正交补（orthogonal complement）为
$$
M^\perp=\{u\in V:\langle u,m\rangle=0\text{ 对每个 }m\in M\}.
$$
若 $H$ 是 Hilbert 空间，$M$ 是闭线性子空间，则每个 $x\in H$ 唯一分解为 $x=p+r$，其中 $p\in M$、$r\in M^\perp$。映射 $P_Mx=p$ 称为到 $M$ 的正交投影（orthogonal projection）。这里“闭”采用范数诱导的拓扑，“线性子空间”见[赋范空间（Normed space）](Normed-space.md)。

这一条件精确表达为
$$
P_Mx\in M,\qquad \langle x-P_Mx,m\rangle=0\quad(m\in M).
$$
它等价于 $P_Mx$ 是使 $\|x-m\|$ 最小的 $m\in M$。对于 $L^2$ 空间，这个距离的平方就是均方误差。[^3]

> [!proof]- 正交投影的存在与唯一性
> 令 $d=\inf_{m\in M}\|x-m\|$，选 $m_n\in M$ 使 $\|x-m_n\|\to d$。内积展开给出平行四边形恒等式，从而
> $$
> \begin{aligned}
> \|m_n-m_k\|^2
> &=2\|x-m_n\|^2+2\|x-m_k\|^2-4\left\|x-\frac{m_n+m_k}{2}\right\|^2\\
> &\le2\|x-m_n\|^2+2\|x-m_k\|^2-4d^2\longrightarrow0.
> \end{aligned}
> $$
> 由完备性和 $M$ 的闭性，$m_n\to p\in M$，且 $\|x-p\|=d$。对 $m\in M$ 与 $t\in\mathbb R$，比较 $\|x-p-tm\|^2\ge\|x-p\|^2$，令 $t$ 从正负两侧趋于零，得到 $\operatorname{Re}\langle x-p,m\rangle=0$；复数情形再对 $im$ 使用同一论证，得到虚部也为零。
> 若另有 $q\in M$ 满足正交条件，则 $p-q\in M\cap M^\perp$，故 $p=q$。反之，正交性给出 $\|x-m\|^2=\|x-p\|^2+\|p-m\|^2$，证明最小化性质。
>
> 对 $x,y\in H$ 和标量 $a,b$，$aP_Mx+bP_My$ 属于 $M$，且与 $ax+by$ 的差属于 $M^\perp$，故由唯一性得 $P_M(ax+by)=aP_Mx+bP_My$。取 $m=0$ 的勾股恒等式给出 $\|P_Mx\|\le\|x\|$，且 $P_M^2=P_M$。

若 $V$ 是任意线性子空间，则 $V^\perp=(\overline V)^\perp$，因为内积连续。将 $x\in (V^\perp)^\perp$ 正交分解到 $\overline V$，其余项既在 $V^\perp$ 中又与 $V^\perp$ 正交，只能为零。于是 $(V^\perp)^\perp=\overline V$。[^3]

[分析学](../测度论导航.md) · [条件期望（Conditional expectation）](Conditional-expectation.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 33、39、42 页，Proposition 2.14 及式 (2.10)。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，附录 A，§A.2，第 190 页，条件期望的正交投影表示。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订草稿，§1.4，第 48–55 页，式 (1.41)，Definition 1.4.1、Lemma 1.4.7、Exercise 1.4.6（Parallelogram law）、Definition 1.4.8、Proposition 1.4.12、Exercises 1.4.12–1.4.13（Orthogonal projections、Orthogonal complement）。
