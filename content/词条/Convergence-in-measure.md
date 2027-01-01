---
title: "依测度收敛（Convergence in measure）"
aliases:
  - "依测度收敛"
  - "Convergence in measure"
  - "依概率收敛"
type: concept
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



依测度收敛（convergence in measure）指对任意固定的 $\varepsilon>0$，误差大于 $\varepsilon$ 的集合的测度趋于零。[^1][^2] 在概率空间上称为[依概率收敛（convergence in probability）](Convergence-of-random-variables.md)。

## 定义

设 $f_n,f$ 是测度空间 $(X,\mathcal A,\mu)$ 上的实值或复值[可测函数（Measurable function）](Measurable-function.md)。称 $f_n$ 依测度收敛到 $f$，如果对每个 $\varepsilon>0$，
$$
\mu\{x:|f_n(x)-f(x)|>\varepsilon\}\longrightarrow0.
$$

Bass 用 $>\varepsilon$，Folland 用 $\ge\varepsilon$。[^1][^2] 记 $h_n=|f_n-f|$，则
$$
\{h_n>\varepsilon\}\subseteq\{h_n\ge\varepsilon\}
\subseteq\{h_n>\varepsilon/2\},
$$
所以两种定义等价。若对每个 $\varepsilon>0$，当 $m,n\to\infty$ 时 $\mu\{|f_m-f_n|>\varepsilon\}\to0$，则称该列依测度为 Cauchy 列（Cauchy in measure）。Folland 定理 2.30 证明了这样的列依测度收敛于某个可测函数。[^2]

**注**：定义中的测度取在整个 $X$ 上。若只在每个有限测度集上要求上述极限为零，则下面的 $\mathbf1_{(n,n+1)}$ 满足这个要求，却不在全空间上依测度收敛到零。

## 例：依测度收敛而不在 L¹ 中收敛

在 $(0,1)$ 上取 $f_n=n^2\mathbf1_{(0,1/n)}$。给定 $\varepsilon>0$，当 $n^2>\varepsilon$ 时，$\{f_n>\varepsilon\}$ 的 Lebesgue 测度为 $1/n$。所以 $f_n$ 依测度收敛到零，而 $\int_0^1|f_n(x)|\,dx=n$。[^1]

## 基本性质

### 极限唯一性（Uniqueness of the limit）

若 $f_n$ 依测度收敛到 $f$ 和 $g$，则 $f=g$ 几乎处处。[^2]

> [!proof]- 证明
> 对每个 $\varepsilon>0$，
> $$
> \{|f-g|>\varepsilon\}\subseteq
> \{|f-f_n|>\varepsilon/2\}\cup\{|f_n-g|>\varepsilon/2\}.
> $$
> 右侧两集合的测度趋于零，故左侧测度为零。再对阈值 $\varepsilon=1/k$ 取可数并，得到 $\mu\{f\ne g\}=0$。

### 有限测度下的几乎处处收敛（Almost everywhere convergence on a finite measure space）

若 $\mu(X)<\infty$，实值或复值可测函数 $f_n\to f$ 几乎处处，则 $f_n\to f$ 依测度。[^1]

> [!proof]- 证明
> 固定 $\varepsilon>0$，令
> $$
> A_N=\bigcup_{n\ge N}\{|f_n-f|>\varepsilon\}.
> $$
> $A_N$ 随 $N$ 递减，其交集包含在不收敛的例外零集中。因为 $\mu(A_1)\le\mu(X)<\infty$，[从上连续性（continuity from above）](Continuity-of-measures.md)给出 $\mu(A_N)\to0$。又 $\{|f_N-f|>\varepsilon\}\subseteq A_N$，所以得到依测度收敛。

**注**：有限性不能无条件省去。在 $\mathbb R$ 上，以 $m$ 表示 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$1_A$ 表示[指示函数（Indicator function）](Measurable-function.md)。$f_n=1_{(n,n+1)}$ 逐点趋于零，但
$$
m\{|f_n|>1/2\}=1
$$
对每个 $n$ 成立。另一方面，若 $m(A)<\infty$，因各区间两两不交，$\sum_n m(A\cap(n,n+1))\le m(A)$，特别地 $m(A\cap(n,n+1))\to0$。[^1]

### Lᵖ 收敛蕴含依测度收敛

若 $1\le p<\infty$，$f_n\to f$ 于 $L^p(\mu)$，则 $f_n\to f$ 依测度。[^1] 同一估计表明对 $0<p<1$，条件 $\int |f_n-f|^p\,d\mu\to0$ 仍然充分。

> [!proof]- 证明
> 对任意 $\varepsilon>0$，由 $\varepsilon^p\mathbf1_{\{|f_n-f|>\varepsilon\}}\le|f_n-f|^p$，积分即得
> $$
> \mu\{|f_n-f|>\varepsilon\}\le\varepsilon^{-p}\int|f_n-f|^p\,d\mu\longrightarrow0.
> $$

若 $f_n\to f$ 依测度，则存在几乎处处收敛于 $f$ 的子列，见[子列判据（subsequence criterion）](Subsequence-principle.md)。[^1][^2]

## 打字机序列（Typewriter sequence）

在 $[0,1)$ 上配备 Lebesgue 测度。对 $n=1,2,\ldots$，唯一地写成 $n=2^k+j$，其中 $k\ge0$、$0\le j<2^k$ 均为整数。令
$$
I_{k,j}=[j2^{-k},(j+1)2^{-k}),\qquad f_{2^k+j}=\mathbf1_{I_{k,j}}.
$$
这就是打字机序列（typewriter sequence）。[^3][^5] 佛罗里达大学的讲义使用左开右闭区间，这里改用左闭右开区间，并从 $k=0$ 开始列举各层。图中若取 $n=11$，则 $k=3$、$j=3$，函数在 $[3/8,1/2)$ 上取 $1$，在其余各点取 $0$。

当 $n\to\infty$ 时 $k\to\infty$。对 $0<\varepsilon<1$，
$$
m\{f_n>\varepsilon\}=2^{-k},\qquad
\int_0^1 |f_n|^p\,dx=2^{-k}\quad(0<p<\infty).
$$
故 $f_n$ 依测度收敛于零。可是在每一层中，每个点 $x$ 恰好属于其中一个区间。对每个 $x$，$f_n(x)$ 无穷多次取 $1$，也无穷多次取 $0$，因而处处不收敛。

子列 $f_{2^k}=\mathbf1_{[0,2^{-k})}$ 在除 $0$ 外的每一点趋于零。对比整列和这个子列，便可看出子列结论的范围。

## 有限测度空间上依测度收敛的度量

假设 $\mu(X)<\infty$。将几乎处处相等的可测函数视为同一元素。Folland 习题 32 给出度量（metric）[^2]
$$
d(f,g)=\int_X\frac{|f-g|}{1+|f-g|}\,d\mu.
$$
有 $d(f_n,f)\to0$ 当且仅当 $f_n\to f$ 依测度。Tao 习题 1.9.7 从邻域出发讨论同一个问题。[^4]

> [!proof]- 度量及其收敛序列
> 令 $\phi(t)=t/(1+t)$，$t\ge0$。它单调递增，且 $\phi(s+t)\le\phi(s)+\phi(t)$，因为把分子拆开后，两项的分母都可以分别缩小为 $1+s$ 与 $1+t$。积分得到三角不等式。对称性显然，且 $d(f,g)=0$ 当且仅当 $f=g$ 几乎处处。
>
> 对每个 $r>0$，分别在 $|f-g|\le r$ 与 $|f-g|>r$ 上估计，有
> $$
> \frac r{1+r}\mu\{|f-g|>r\}
> \le d(f,g)
> \le r\mu(X)+\mu\{|f-g|>r\}.
> $$
> 下界给出一个方向。若 $f_n\to f$ 依测度，先对上界取关于 $n$ 的上极限，再令 $r\downarrow0$，得另一个方向。

**注**：在上述有限测度假设下，加法与数乘都连续。若 $a_n\to a$，则 $|a_n|\le M$，而
$$
|a_nf_n-af|\le M|f_n-f|+|a_n-a||f|.
$$
第一项依测度趋于零，第二项几乎处处趋于零，因而也依测度趋于零。和的收敛由三角不等式和集合的次可加性得到。这里对 Tao 习题 1.9.7 中拓扑向量空间（topological vector space）的结论加上了有限测度条件。

在带 Lebesgue 测度的 $\mathbb R$ 上，令 $f(x)=x$，$a_n=1/n$。尽管 $a_n\to0$，对每个 $\varepsilon>0$ 都有 $m\{|a_nf|>\varepsilon\}=m\{|x|>n\varepsilon\}=\infty$，故数乘不连续。若 $f$ 是常函数 $1$，则 $a_nf$ 一致趋于零，在任意测度空间也依测度趋于零。

## 相关词条

[几乎处处收敛（Almost everywhere convergence）](Almost-everywhere-convergence.md) · [Markov不等式（Markov inequality）](Markov-inequality.md) · [Lp空间（Lp space）](Lp-space.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，§10.1，第 83–86 页，Definition 10.1、Propositions 10.2、10.5、Examples 10.3、10.6。例 10.7 用圆周上的弧给出另一个反例。

[^2]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.4，第 61–63 页，例 (iv)、Proposition 2.29、Theorem 2.30 以及 Exercise 32。

[^3]: University of Florida，MAA 6616 Course Notes, Fall 2015，第 50 页，Example 12.5（The Typewriter Sequence）。

[^4]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.9，第 132 页，Exercise 1.9.7（Convergence in measure）。其中的集合条件按 $\mu(\{x:|f(x)-g(x)|\ge r\})<\varepsilon$ 读取。

[^5]: Terence Tao，*An Introduction to Measure Theory*，Graduate Studies in Mathematics 126，American Mathematical Society，2011，[§1.5，第 118 页，Example 1.5.5（Typewriter sequence）](https://terrytao.wordpress.com/wp-content/uploads/2012/12/gsm-126-tao5-measure-book.pdf#page=134)。
