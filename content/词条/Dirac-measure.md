---
title: "Dirac 测度（Dirac measure）"
aliases:
  - "Dirac 测度"
  - "Dirac measure"
  - "点质量"
  - "Point mass"
  - "Dirac mass"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



给定一点 $a$，Dirac 测度（Dirac measure，亦称 Dirac mass）给每个含 $a$ 的可测集以测度 $1$，给其余可测集以测度 $0$。[^3] Folland 和 Bass 也用点质量（point mass）这一名称。[^4][^1]

## 定义

给定可测空间 $(X,\mathcal A)$ 及 $a\in X$，定义
$$
\delta_a(E)=\mathbf1_E(a)=\begin{cases}1,&a\in E,\\0,&a\notin E,\end{cases}\qquad E\in\mathcal A.
$$

这里 $\mathbf1_E$ 为 $E$ 的[指示函数（Indicator function）](Measurable-function.md)，在 $E$ 上取 $1$、其余处取 $0$。

**注**：即使单点 $\{a\}$ 不可测，这个定义仍成立，因为只在 $E\in\mathcal A$ 上赋值。[^1][^2]

> [!proof]- 测度公理
> 空集不包含 $a$，故 $\delta_a(\varnothing)=0$。若 $E_n$ 两两不交，则 $a$ 至多属于其中一个，因此 $\mathbf1_{\cup_n E_n}(a)=\sum_n\mathbf1_{E_n}(a)$。此外 $\delta_a(X)=1$，所以它是概率测度。

## 积分与离散测度

对非负可测函数或 $\delta_a$-可积函数，
$$
\int_Xf\,d\delta_a=f(a).
$$
> [!proof]- 积分公式的证明
> 取 $f=\mathbf1_E$，等式就是定义。由有限线性组合得非负简单函数的情形，再取非负简单函数列 $s_n\uparrow f$，由[单调收敛定理（Monotone convergence theorem）](Monotone-convergence-theorem.md)及 $s_n(a)\uparrow f(a)$ 得非负可测函数的情形。对可积函数，分别处理实部、虚部的正负部分。[^1]

在实轴上，非负权重的可数个 Dirac 测度之和是离散测度（discrete measure）。[^1][^5] 若权重之和有限，所得测度是有限 Borel 测度，见[离散测度与连续测度（discrete and continuous measures）](Discrete-continuous-decomposition.md)。在任意可测空间上也可作同一构造。给定点列 $(a_n)$ 及 $w_n\ge0$，对非负可测函数 $f$ 有
$$
\mu=\sum_{n\ge1} w_n\delta_{a_n},\qquad \int f\,d\mu=\sum_{n\ge1}w_nf(a_n).
$$
这里 $0\cdot\infty=0$。若 $\sum_nw_n=1$，则 $\mu$ 为概率测度。[^2]

> [!proof]- 证明
> 对两两不交的 $E_j$，交换非负二重级数 $\sum_n\sum_jw_n\delta_{a_n}(E_j)$ 的求和次序，得可数可加性。积分等式对指示函数由定义成立，按上面的简单函数逼近方法即可推广。

## 例：点值与几乎处处相等

在 $[0,1]$ 上，$f=0$ 与 $g=\mathbf1_{\{1/2\}}$ 代表同一个 Lebesgue $L^1$ 元素。对 $\delta_{1/2}$ 积分却分别得到 $0$ 与 $1$。因此点取值不能直接当作 Lebesgue $L^1$ 上定义良好的泛函。

## 单点的可测性与 Dirac 测度

在 $\{a,b,c\}$ 的幂集上，$\delta_a(\{a,c\})=1$、$\delta_a(\{b,c\})=0$。

**注**：$\delta_a=\delta_b$ 当且仅当对每个 $E\in\mathcal A$ 都有 $a\in E\Longleftrightarrow b\in E$。例如 $\mathcal A=\{\varnothing,X\}$ 时，所有点给出的 Dirac 测度相同。

设某个性质的例外集为 $N$。该性质 $\delta_a$-几乎处处成立，当且仅当存在 $E\in\mathcal A$ 使 $N\subseteq E$ 且 $a\notin E$。若 $\{a\}$ 可测，只要性质在 $a$ 处成立，就可取 $E=X\setminus\{a\}$。反之，在平凡 $\sigma$-代数上，若 $X$ 至少有两个点，仅在 $a$ 成立的性质并非 $\delta_a$-几乎处处成立。

在单点可测的空间，正的点质量给出[测度原子（Atom of a measure）](Atoms.md)；一般可测原子未必是单点。

## 相关词条

[概率测度（Probability measure）](Probability-measure.md) · [计数测度（Counting measure）](Counting-measure.md) · [Lebesgue 积分（Lebesgue integral）](Lebesgue-integral.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，第 18、55 页，Examples 3.3–3.4、Exercise 6.4。

[^2]: 个人笔记，*Notes on Real Analysis*，第 7 页，Examples 1.17、1.19（Dirac 测度及有限凸组合）。

[^3]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.1.2，第 6 页，Examples 1.1.13、1.1.15（Dirac measure、Dirac mass，有限线性组合）。

[^4]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§1.3，第 25 页，point mass、Dirac measure。

[^5]: Michigan State University，*Computational Foundations of AI*，[Lecture 17](https://hal.cse.msu.edu/teaching/2023-fall-computational-foundations-of-ai/scribe/lecture_17.pdf#page=3)，实轴上的 discrete measure 与 Dirac measures。
