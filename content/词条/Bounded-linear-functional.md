---
title: "有界线性泛函（Bounded linear functional）"
aliases:
  - "bounded linear functional"
  - "连续线性泛函"
  - "有界线性泛函"
  - "共轭线性"
  - "Conjugate-linear"
  - "连续对偶"
  - "Continuous dual"
tags: [measure-theory]
type: concept
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



在赋范空间上，线性泛函连续当且仅当它有界。因此连续线性泛函（continuous linear functional）与有界线性泛函（bounded linear functional）指同一类映射。[^2][^1]

## 定义

设 $V$ 为实或复[赋范空间（Normed space）](Normed-space.md)，标量域相应记作 $\mathbb K=\mathbb R$ 或 $\mathbb C$，$\|f\|$ 表示所选的 $V$ 上范数。称 $\Lambda:V\to\mathbb K$ 为线性泛函（linear functional），是指它取标量值，且对所有 $f,g\in V$、$a,b\in\mathbb K$ 满足 $\Lambda(af+bg)=a\Lambda(f)+b\Lambda(g)$。称这个线性泛函有界，是指存在 $0\le C<\infty$ 使
$$
|\Lambda(f)|\le C\|f\|\quad(f\in V).
$$
使上式成立的最小常数称为算子范数（operator norm），它等于 $\|\Lambda\|=\sup_{\|f\|\le1}|\Lambda(f)|$。全部有界线性泛函组成的空间记为 $V^*$，称为 $V$ 的连续对偶空间（continuous dual space）。运算按点定义，即 $(a\Lambda+b\Gamma)(f)=a\Lambda(f)+b\Gamma(f)$。

**注**：只需在闭单位球上取上确界。若 $\Lambda(x)\ne0$，则 $|\Lambda(nx)|=n|\Lambda(x)|$，故非零线性泛函在整个向量空间上的值无界。

## 连续性与有界性

对线性泛函 $\Lambda$，以下三个条件等价。[^2]

1. $\Lambda$ 在 $V$ 上连续。
2. $\Lambda$ 在 $0$ 处连续。
3. 存在 $C\ge0$，使得对所有 $x\in V$ 都有 $|\Lambda(x)|\le C\|x\|$。

> [!proof]- 证明
> 第一个条件显然推出第二个。若 $|\Lambda(x)|\le C\|x\|$，则
> $$
> |\Lambda(x)-\Lambda(y)|=|\Lambda(x-y)|\le C\|x-y\|,
> $$
> 故 $\Lambda$ 在每一点连续。
>
> 反过来，只需假设 $\Lambda$ 在 $0$ 连续。存在 $r>0$，使 $\|z\|<r$ 时 $|\Lambda(z)|<1$。对 $x\ne0$，任取 $0<t<r/\|x\|$，由线性性有 $t|\Lambda(x)|<1$；令 $t\uparrow r/\|x\|$ 得
> $$
> |\Lambda(x)|\le r^{-1}\|x\|.
> $$
> $x=0$ 时由 $\Lambda(0)=0$ 也成立，因此 $\Lambda$ 有界。这里先取严格小于 $r/\|x\|$ 的 $t$，再取极限。[^1]

## 例：区间上的平均值

在 $L^2(0,1)$ 中，设 $\Lambda_h(f)=h^{-1}\int_0^h f(x)\,dx$，$0<h\le1$。Cauchy–Schwarz 不等式给出 $\|\Lambda_h\|\le h^{-1/2}$。代入单位向量 $h^{-1/2}\mathbf1_{(0,h)}$ 可知等号成立。所以当 $h\downarrow0$ 时，$\|\Lambda_h\|\to\infty$。

## 积分泛函与点值泛函

在同一测度空间上，取 $1\le p\le\infty$，以 $p'$ 表示其[共轭指数（Conjugate exponent）](Conjugate-exponent.md)。若 $g\in L^{p'}$，由[Hölder 不等式（Hölder inequality）](Holder-inequality.md)，$\Lambda_g(f)=\int f\overline g\,d\mu$ 是 $L^p$ 上的有界线性泛函。这里 $L^p$ 及其范数见 [Lp 空间（Lp space）](Lp-space.md)，$\overline g$ 是逐点复共轭，见[可测函数（Measurable function）](Measurable-function.md)。复数情形关于 $f$ 线性，关于 $g$ 共轭线性（conjugate-linear），即$\Lambda_{ag_1+bg_2}=\overline a\Lambda_{g_1}+\overline b\Lambda_{g_2}$。一般地，复向量空间间的映射 $T$ 共轭线性，是指 $T(au+bv)=\overline aT(u)+\overline bT(v)$ 对所有向量和复标量成立。[^3] 这项约定与 [内积空间（Inner product space）](Inner-product-space.md) 中内积对第一变量线性、对第二变量共轭线性的约定一致。何时能这样表示所有连续线性泛函，见 [Lp 对偶定理（Duality of Lp）](Lp-duality.md)。

**注**：在 $[0,1]$ 上取 Lebesgue 测度。函数 $0$ 和 $\mathbf1_{\{x_0\}}$ 代表同一个 $L^p$ 元素，但在 $x_0$ 的取值不同，所以 $[f]\mapsto f(x_0)$ 没有良好定义。若改在 $C([0,1])$ 上取一致范数 $\|f\|_{\sup}=\sup_{x\in[0,1]}|f(x)|$，则 $|f(x_0)|\le\|f\|_{\sup}$，且常数函数 $1$ 取等号，故点值泛函的范数为 $1$。

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，式 (2.11)、Theorem 2.30、Lemma 2.31，第 42–43 页。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.3.2，式 (1.26) 与 Lemma 1.3.17，第 41–43 页，§1.5.1，operator norm 和 Definition 1.5.1（Dual space），第 63–64 页。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§5.5，第 174 页，Theorem 5.25 前关于 conjugate-linear isometry 的说明。
