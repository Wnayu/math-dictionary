---
title: "Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）"
aliases:
  - "Lebesgue–Stieltjes 测度"
  - "Lebesgue–Stieltjes measure"
  - "分布函数"
  - "Stieltjes measure"
  - "单调不减"
  - "Nondecreasing"
  - "右连续"
  - "Right-continuous"
  - "左极限"
  - "Left limit"
  - "跳跃量"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lebesgue–Stieltjes 测度（Lebesgue–Stieltjes measure）由单调不减的右连续函数在半开区间上的增量确定。这里先讨论实轴上的 Borel 测度，再说明其完备化。[^1]

## 构造

设 $F:\mathbb R\to\mathbb R$ 单调不减（nondecreasing），即 $x\le y\Rightarrow F(x)\le F(y)$，且右连续（right-continuous），即每个 $x$ 都满足 $\lim_{h\downarrow0}F(x+h)=F(x)$。存在唯一的 Borel 测度 $\mu_F$，使任意有限 $a<b$ 都满足
$$
\mu_F((a,b])=F(b)-F(a).
$$
在积分中常把 $d\mu_F(x)$ 记为 $dF(x)$，或把整个测度 $\mu_F$ 简记为 $dF$；它由上式的区间增量确定，不能在未证明绝对连续时直接替换成 $F'(x)\,dx$。有符号、复数情形的对应约定见[有界变差函数（Functions of bounded variation）](Bounded-variation.md)。测度 $\mu_F$ 在[紧集（compact set）](Topological-space.md)上有限，因此 $\sigma$-有限。两个这样的函数生成相同测度，当且仅当它们相差一个常数。[^1]

**注**：本文用 $\mu_F$ 首先表示 Borel 版本，讨论所有外测度可测集时明确称为其完备化。Folland 在构造后通常也用同一记号表示完备版本；Bass 亦通过外测度构造较大的完备定义域。[^1][^2]

> [!proof]- 存在性与唯一性
> 用区间增量在有限个半开区间的不交并上定义[前测度（Premeasure）](Premeasure.md)，无界端点按极限解释。每个 $(-n,n]$ 的测度为 $F(n)-F(-n)<\infty$，且这些区间覆盖实轴。由[Carathéodory 扩张定理（Carathéodory extension theorem）](Caratheodory-extension-theorem.md)，所得 Borel 测度存在且唯一。两个函数生成同一测度恰好要求它们在每个 $(a,b]$ 上的增量相同，等价于两者之差为常数。

## 单点的测度与函数的跳跃

记 $F(a-)=\lim_{x\uparrow a}F(x)$ 为左极限（left limit），$F(a+)=\lim_{x\downarrow a}F(x)$ 为右极限（right limit）；单调性保证二者存在且有限。[^2] 若 $F(a+)\ne F(a-)$，称 $a$ 为跳跃点（jump discontinuity），跳跃量是 $F(a+)-F(a-)$。本条 $F$ 右连续，故该量等于 $F(a)-F(a-)$。当 $a<b$ 时，由[测度连续性（Continuity of measures）](Continuity-of-measures.md)，
$$
\mu_F(\{a\})=F(a)-F(a-),\qquad
\mu_F([a,b])=F(b)-F(a-),\qquad
\mu_F((a,b))=F(b-)-F(a).
$$
跳跃量等于单点的测度。因此 $F$ 连续当且仅当 $\mu_F$ 在每个单点上的取值为零。连续性本身不能推出 $\mu_F$ 对 Lebesgue 测度绝对连续。[^2]

> [!proof]- 端点公式
> 取 $a_n\uparrow a$ 且 $a_n<a$。由于 $(a_n,a]\downarrow\{a\}$ 且 $\mu_F((a_1,a])<\infty$，由测度从上连续性得 $\mu_F(\{a\})=\lim_n[F(a)-F(a_n)]$。在 $(a,b]$ 上加上 $\{a\}$ 或去掉 $\{b\}$ 即得另两式。

## 例：Lebesgue 测度与点质量之和

令 $F(t)=t+2\mathbf1_{\{t\ge0\}}$。则 $\mu_F((-1,0])=3$、$\mu_F((0,1])=1$。两区间等长，测度之差恰为 $\mu_F(\{0\})=2$。在每个半开区间上核对增量得 $dF=dt+2\delta_0$，而 $F^\prime=1$ 几乎处处成立。

## 例：连续函数和阶梯函数生成的测度

以下 $m$、$dt$ 指[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$\mathbf1_E$ 为[指示函数（indicator function）](Measurable-function.md)，$\delta_a$ 为[Dirac 测度（Dirac measure）](Dirac-measure.md)。$F(x)=x$ 在 Borel 集上给出 Lebesgue 测度；$F(x)=\mathbf1_{[a,\infty)}(x)$ 给出 $\delta_a$；若 $F(x)=\int_0^x f(t)\,dt$、$f\ge0$ [局部可积（locally integrable）](Lp-space.md)，则 $d\mu_F=f\,dm$，即 $\mu_F=fm$，按[具有密度的测度（measure with density）](Weighted-measure.md)解释。把[Cantor 函数（Cantor function）](Cantor-function.md)在负半轴延拓为 $0$，在 $(1,\infty)$ 上延拓为 $1$，则得到没有正质量单点、集中在零测 Cantor 集上的奇异概率测度。

## 由测度确定分布函数

若 $\mu$ 是实直线上在紧集上有限的 Borel 测度，令
$$
F(x)=\begin{cases}\mu((0,x]),&x>0,\\0,&x=0,\\-\mu((x,0]),&x<0,\end{cases}
$$
则 $F$ 单调不减且右连续，并且 $\mu=\mu_F$。对于概率测度，更常用 $F(x)=\mu(( -\infty,x])$，其两端极限为 $0$ 和 $1$，即[累积分布函数（cumulative distribution function）](Law-of-a-random-variable.md)。[^1]

> [!proof]- 逆向表示
> 直接按 $a<b\le0$、$a\le0<b$ 和 $0<a<b$ 三种情形相减，均得 $F(b)-F(a)=\mu((a,b])\ge0$。当 $h\downarrow0$ 时，有限测度的区间 $(x,x+h]$ 递减到空集，故 $F(x+h)-F(x)\to0$。再由唯一性得 $\mu=\mu_F$。

## 相关词条

[Borel 测度（Borel measure）](Borel-measure.md) · [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) · [Cantor 函数（Cantor function）](Cantor-function.md) · [绝对连续测度（absolutely continuous measure）](Absolute-continuity-of-measures.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.5，第 33–35 页，Proposition 1.15、Theorem 1.16 及其后关于分布函数和完备化的说明；§3.5，第 107 页，Lebesgue–Stieltjes integrals。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 2、5、8 页，单侧极限与 Proposition 1.6；第 25、29–31、33、39 页，Example 4.4、Propositions 4.8–4.9、jump discontinuities、Exercises 4.1 与 4.4。
