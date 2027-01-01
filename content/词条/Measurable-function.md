---
title: "可测函数（Measurable function）"
aliases:
  - "可测函数"
  - "Measurable function"
  - "逆像"
  - "Preimage"
  - "纤维"
  - "Fiber"
  - "超水平集"
  - "Super-level set"
  - "截断"
  - "Truncation"
  - "下半连续"
  - "Lower semicontinuity"
  - "上半连续"
  - "Upper semicontinuity"
  - "指示函数"
  - "Indicator function"
  - "函数的支集"
  - "Support of a function"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



可测函数（measurable function）要求目标空间中每个可测集的逆像都在定义域的 $\sigma$-代数内。若已知目标 $\sigma$-代数的一组生成元，只需对生成元检查这一条件。[^3]

## 定义

设 $(X,\mathcal A)$、$(Y,\mathcal B)$ 为[可测空间（Measurable space）](Measurable-space.md)。映射 $f:X\to Y$ 称为 $(\mathcal A,\mathcal B)$-可测的，如果
$$
f^{-1}(B)\in\mathcal A\qquad(B\in\mathcal B).
$$
这里 $f^{-1}(B)=\{x\in X:f(x)\in B\}$ 是集合 $B$ 的逆像（preimage），不要求 $f$ 可逆；$f^{-1}(\mathcal B)=\{f^{-1}(B):B\in\mathcal B\}$ 则是所有这些逆像组成的集合族。对 $S\subseteq X$，$f|_S:S\to Y$ 表示限制函数，仍按 $f|_S(x)=f(x)$ 取值。

单射、满射与双射的集合论定义见[集合代数（Algebra of sets）](Set-algebra.md)。仅在双射时，逆映射 $f^{-1}:Y\to X$ 才由“$f^{-1}(y)$ 是满足 $f(x)=y$ 的唯一 $x$”定义。集合逆像 $f^{-1}(B)$ 始终有意义，不需要这一条件。给定 $y\in Y$，集合 $f^{-1}(\{y\})=\{x:f(x)=y\}$ 称为 $y$ 上的纤维（fiber），允许为空或含多个点。[^4][^7]

目标为 $\mathbb R$、$\overline{\mathbb R}=[-\infty,+\infty]$ 或 $\mathbb C$ 时，未另说明便使用相应的[Borel σ-代数（Borel sigma-algebra）](Borel-sigma-algebra.md)。[^1][^2]

对实值函数，$\{f>a\}$ 是集合 $\{x\in X:f(x)>a\}$ 的简写，称为超水平集（super-level set）。[^6] 其余不等号的集合记号同理。检验可测性时只须验证 $\{f>a\}\in\mathcal A$ 对所有 $a\in\mathbb Q$ 成立；换成 $\{f\ge a\}$、$\{f<a\}$ 或 $\{f\le a\}$ 也可。例如对 $a\in\mathbb R$，$\{f>a\}=\bigcup_{q\in\mathbb Q,\ q>a}\{f>q\}$。[^3]

对复值函数写 $f=u+iv$，其中实值函数 $u=\operatorname{Re}f$、$v=\operatorname{Im}f$（也写 $\Re f$、$\Im f$）分别为实部、虚部，$\overline f=u-iv$ 为复共轭，$|f|=(u^2+v^2)^{1/2}$ 为模。复值函数可测当且仅当实部、虚部都可测。[^3]

## 例：有限划分生成的 σ-代数

取 $X=\{1,2,3,4,5,6\}$，$A=\{1,3,5\}$，$\mathcal A=\{\varnothing,A,A^c,X\}$。则 $f(i)=(-1)^i$ 可测，而 $g(i)=i$ 不可测，因为 $g^{-1}(\{1\})=\{1\}\notin\mathcal A$。

一般地，相对于有限划分生成的 $\sigma$-代数，实值函数可测当且仅当它在每个划分成员上为常数。若同一成员上出现两个不同的值，取介于二者之间的 $a$，则 $\{f>a\}$ 无法写成划分成员的并。反之，若每个成员上函数为常数，则任意集合的逆像都是一些划分成员的并。

## 指示函数与常值函数

集合 $E\subseteq X$ 的指示函数（indicator function）记为 $1_E$ 或 $\mathbf1_E$，定义为
$$
1_E(x)=\begin{cases}1,&x\in E,\\0,&x\notin E.\end{cases}
$$
它可测当且仅当 $E\in\mathcal A$。事件或条件的记号 $1_{\{\text{条件}\}}$ 同样在条件成立时取 $1$，否则取 $0$。常值函数可测；[连续映射（continuous map）](Topological-space.md)在两端的 Borel σ-代数下可测，但可测函数可以处处不连续，例如 $1_{\mathbb Q}$。

## 函数运算与可测性

对实值或扩展实值函数，正部、负部分别为 $f^+=\max(f,0)$、$f^-=\max(-f,0)$，因此 $f=f^+-f^-$、$|f|=f^++f^-$；实数 $a_+$（也写 $a^+$）就是 $\max(a,0)$。这与[有符号测度的正、负变差（positive and negative variations of a signed measure）](Jordan-decomposition-theorem.md)是不同类型的对象。对实值函数还记 $f\wedge g=\min(f,g)$、$f\vee g=\max(f,g)$，按每一点取最小值、最大值；实数上的 $a\wedge b$、$a\vee b$ 同理。

对非负函数，$f\wedge M=\min(f,M)$ 将大于 $M$ 的值改为 $M$。对实值函数，$(-M)\vee(f\wedge M)$ 将值限制在 $[-M,M]$ 内。Durrett 第 2.2.3 节的截断（truncation）则取 $f\mathbf1_{\{|f|\le M\}}$，将绝对值超过 $M$ 的值改为零。这里 $M>0$。[^5] 例如 $f(x)=8$、$M=5$ 时，前一做法在 $x$ 处给出 $5$，后一做法给出 $0$。对可测集 $E$，$f\mathbf1_E$ 在 $E$ 外取零。若 $f$ 可测，这些函数都可测。

复合映射 $g\circ f$ 按 $(g\circ f)(x)=g(f(x))$ 定义；两端可测结构相匹配时，可测映射的复合可测。实值可测函数的和、积、最大值与最小值可测；可数族的上确界、下确界、上极限与下极限是扩展实值可测函数。因此实值或复值可测函数列的逐点极限若处处存在，仍为可测函数。[^1] 对实值或扩展实值函数列，这些极限逐点定义为
$$
(\liminf_n f_n)(x)=\sup_{N\ge1}\inf_{n\ge N}f_n(x),\qquad
(\limsup_n f_n)(x)=\inf_{N\ge1}\sup_{n\ge N}f_n(x).
$$
记 $f_n\uparrow f$ 表示对每个 $x$，$f_n(x)$ 单调不减且趋于 $f(x)$；$f_n\downarrow f$ 类似。若附加“几乎处处”，则只要求这些条件在一个可测零集之外成立。

## 连续函数的支集与半连续性

当 $X$ 为[拓扑空间（topological space）](Topological-space.md)时，$C(X)$ 表示 $X$ 上连续的复值函数全体（讨论实值函数时明确取实值子类）；$C_b(X)=\{f\in C(X):\sup_{x\in X}|f(x)|<\infty\}$ 为有界连续函数类。Folland 记后者为 $BC(X)$。函数的支集（support） $\operatorname{supp}f=\overline{\{x:f(x)\ne0\}}$ 是非零集合的[闭包（closure）](Topological-space.md)；$C_c(X)$ 表示支集为[紧集（compact set）](Topological-space.md)的连续函数。这里闭包上横线表示集合闭包，与函数值的复共轭相区分。[^3]

扩展实值函数 $f:X\to[-\infty,+\infty]$ 称为下半连续（lower semicontinuous），如果对每个 $a\in\mathbb R$，超水平集 $\{f>a\}$ 都是开集；称为上半连续（upper semicontinuous），如果每个 $\{f<a\}$ 都是开集。两种半连续函数都 Borel 可测。这里用开集作定义，因而不要求 $X$ 已给定度量。例如开集的指示函数下半连续，闭集的指示函数上半连续。Bass 习题 9.8 在度量空间上对实值函数采用上述定义。[^1]

> [!proof]- 由生成族检验可测性、可数上确界及复合映射的证明
> 给定 $f$，令 $\mathcal C=\{B\subseteq Y:f^{-1}(B)\in\mathcal A\}$。原像保持补集、可数并，所以 $\mathcal C$ 是 σ-代数；只要它包含 $\mathcal B$ 的一个生成族，就包含整个 $\mathcal B$。另一方面，
> $$
> \{\sup_n f_n>a\}=\bigcup_n\{f_n>a\},
> $$
> 从而可数上确界可测；其余结论由取负号和可数次上、下确界得到。
>
> 若 $f:(X,\mathcal A)\to(Y,\mathcal B)$ 与 $g:(Y,\mathcal B)\to(Z,\mathcal D)$ 都可测，则对任意 $C\in\mathcal D$，先有 $g^{-1}(C)\in\mathcal B$，再有
> $$
> (g\circ f)^{-1}(C)=f^{-1}(g^{-1}(C))\in\mathcal A.
> $$
> 因此复合映射可测；这里必须匹配中间空间的可测结构。

**注**：扩展实值函数相加减时应避免 $\infty-\infty$。不可数族的逐点上确界也可能不可测。例如取不可 Lebesgue 测的 $V\subseteq[0,1]$，则每个 $\mathbf1_{\{x\}}$ 都 Borel 可测，但 $\sup_{x\in V}\mathbf1_{\{x\}}=\mathbf1_V$ 不可测。在零集上任意修改函数仍保持可测性这一结论，对完备测度空间成立。[^3]

## 相关词条

[简单函数（Simple function）](Simple-function.md) · [Borel可测函数（Borel measurable function）](Borel-measurable-function.md) · [Lebesgue积分（Lebesgue integral）](Lebesgue-integral.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 43–46 页，Definition 5.1、Propositions 5.5–5.8、5.10–5.11；第 81 页，Exercise 9.8（lower semicontinuous、upper semicontinuous）。

[^2]: 个人笔记，*Notes on Real Analysis*，第 1–3 页，Definitions 1.1、1.8 及 Exercise 1.6。

[^3]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.1，第 43–47 页，2.1–2.9、Proposition 2.11，indicator function；第 121、132 页，连续函数空间、support。

[^4]: University of Texas at San Antonio，Functions: Forward Image，preimage、fiber over a point。

[^5]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§2.2.3，第 62 页，Truncation；§1.3，第 17 页，Exercise 1.3.5。

[^6]: [Preliminaries in real analysis](https://gomezrj.github.io/src/notes/HarmonicAnalysis.pdf#page=3)，第 3 页，Lemma 1.2（Layer-cake formula）及其前关于 super-level sets 的说明。

[^7]: Brendan Fong 与 David I. Spivak，[Seven Sketches in Compositionality: An Invitation to Applied Category Theory](https://ocw.mit.edu/courses/18-s097-applied-category-theory-january-iap-2019/a4175d61479a35340d6307ae5e48ef5a_18-s097iap19textbook.pdf#page=250)，MIT OpenCourseWare 讲义，PDF 第 250 页，式 (7.37) 下方对 fiber over $y$ 的说明。
