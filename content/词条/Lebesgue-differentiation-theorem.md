---
title: "Lebesgue 微分定理（Lebesgue differentiation theorem）"
aliases:
  - "Lebesgue 微分定理"
  - "Lebesgue differentiation theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Lebesgue 微分定理（Lebesgue differentiation theorem）说明，局部可积函数在几乎每一点的函数值都可以由邻近的积分平均值恢复。Folland 先处理球上的平均，再讨论更一般的集合族。[^1][^2]

## 球上的平均值

设 $f\in L^1_{\mathrm{loc}}(\mathbb R^d)$（[局部可积（locally integrable）](Lp-space.md)），选定一个取有限值的可测代表。则对几乎每个 $x$ 有
$$
\lim_{r\downarrow0}\frac1{m(B(x,r))}
\int_{B(x,r)}|f(y)-f(x)|\,dy=0.
$$
这里 $m$ 和 $dy$ 表示 $d$ 维[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$B(x,r)$ 是以 $x$ 为中心、半径为 $r$ 的开球。这个极限条件正是[Lebesgue 点（Lebesgue point）](Lebesgue-point.md)的定义。记 $A_rf(x)$ 为球上的平均值，$M$ 为[Hardy–Littlewood 极大函数（Hardy–Littlewood maximal function）](Hardy-Littlewood-maximal-function.md)对应的算子。由
$$
|A_rf(x)-f(x)|\le\frac{1}{m(B(x,r))}\int_{B(x,r)}|f(y)-f(x)|\,dy
$$
可知 $A_rf(x)\to f(x)$ 几乎处处。反向的逐点推论不成立，例子见 Lebesgue 点词条。[^1]

## 例：跳跃点处的对称平均与单侧平均

在实线上取 $f=\mathbf1_{[0,\infty)}$。若 $x\ne0$，则 $f$ 在所有足够小的中心区间上恒定。在零点，$f(0)=1$，对称区间上的平均值为 $1/2$，左侧区间上的平均值为零，右侧区间上的平均值为一。因此原点是例外点。

## 规则收缩到一点的集合族

采用 Folland 的说法，Borel 集族 $(E_r)_{r>0}$ 规则收缩到 $x$（shrink nicely to $x$），是指存在与 $r$ 无关的常数 $c>0$，使对一切 $r>0$ 都有[^1]
$$
E_r\subseteq B(x,r),\qquad m(E_r)>c\,m(B(x,r)).
$$
把第二个不等号改为 $\ge$ 可得到等价的定义，因为可以将常数换为 $c/2$。对每个 Lebesgue 点 $x$ 及每一族这样的 $E_r$，当 $r\downarrow0$ 时都有
$$
\frac1{m(E_r)}\int_{E_r}|f(y)-f(x)|\,dy\longrightarrow0,
\qquad
\frac1{m(E_r)}\int_{E_r}f(y)\,dy\longrightarrow f(x).
$$

**注**：$E_r$ 无须包含 $x$。若 $U\subseteq B(0,1)$ 是正测度的 Borel 集，取 $E_r=x+rU$，则 $m(E_r)/m(B(x,r))=m(U)/m(B(0,1))>0$。例如在一维可取 $E_r=(x,x+r)$ 或 $E_r=(x-r,x)$。[^1][^2]

> [!proof]- 证明
> 第一步，证明 $A_rf(x)\to f(x)$ 几乎处处。对每个正整数 $N$，当 $|x|<N$ 且 $r<1$ 时，$f$ 和 $f\mathbf1_{B(0,N+1)}$ 的平均相同。后者在全空间可积。因此先证 $f\in L^1$，再对 $N$ 取可数并即可。[^1]
>
> 取连续可积函数 $g$，其 $L^1$ 逼近误差可以任意小，见 Folland 定理 2.41 和[连续函数的稠密性（density of continuous functions）](Lp-density.md)。由连续性，$A_rg(x)\to g(x)$ 对每个 $x$ 成立。于是
> $$
> \limsup_{r\downarrow0}|A_rf-f|
> \leq M(f-g)+|f-g|.
> $$
> 对 $a>0$，记 $F_a=\{x:\limsup_{r\downarrow0}|A_rf(x)-f(x)|>a\}$。$r\mapsto A_rf(x)$ 在 $r>0$ 时连续，因此上极限可限制到有理半径，$F_a$ 可测。由[Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md)及[Markov 不等式（Markov inequality）](Markov-inequality.md)，
> $$
> \begin{aligned}
> m(F_a)
> &\le m\{M(f-g)>a/2\}+m\{|f-g|>a/2\}\\
> &\le\frac{2(C_d+1)}a\|f-g\|_1.
> \end{aligned}
> $$
> 使 $\|f-g\|_1\to0$，得 $m(F_a)=0$。取 $a=1/k$，对正整数 $k$ 取并得第一步。
>
> 第二步，取可数[稠密集（dense set）](Topological-space.md) $D=\mathbb Q+i\mathbb Q\subset\mathbb C$。对每个 $q\in D$，$|f-q|$ 局部可积。在第一步给出的可数个例外零集的并之外，$A_r(|f-q|)(x)\to |f(x)-q|$ 对所有 $q\in D$ 同时成立。对这样的 $x$，
> $$
> \limsup_{r\downarrow0} A_r(|f-f(x)|)(x)
> \le |f(x)-q|+|q-f(x)|=2|f(x)-q|.
> $$
> 令 $q$ 在 $D$ 中趋于 $f(x)$，得所求绝对值平均趋于零。
>
> 第三步，对每个 Lebesgue 点 $x$，由定义中的两个条件直接得到
> $$
> \frac1{m(E_r)}\int_{E_r}|f(y)-f(x)|\,dy
> \le\frac1{c\,m(B(x,r))}\int_{B(x,r)}|f(y)-f(x)|\,dy\to0.
> $$
> 再由积分三角不等式，$f$ 在 $E_r$ 上的平均值也趋于 $f(x)$。第三步对每个符合条件的集合族都成立，所以可以对所有这些集合族取同一个例外集，即 Lebesgue 集的补集。

## 反例：相对测度趋于零

下面的例子说明，仅有 $E_r\subseteq B(x,r)$ 不能保证在每个 Lebesgue 点都得到同一结论。令
$$
I_n=(2^{-n},2^{-n}+4^{-n}),\qquad
f=\mathbf1_{\bigcup_{n=1}^\infty I_n}.
$$
在 $x=0$ 处，$f(0)=0$。取最小正整数 $N$ 使 $2^{-N}<r$，则
$$
\int_{-r}^r |f(y)-f(0)|\,dy\le\sum_{n=N}^\infty4^{-n}
=\tfrac43\,4^{-N}\le\tfrac43 r^2.
$$
故 $0$ 是 Lebesgue 点。对 $0<r\le1$ 令 $E_r=(r/2,r/2+r^2/4)$，对 $r>1$ 令 $E_r=(0,r)$。则 $E_r\subset(-r,r)$，但 $m(E_r)/(2r)=r/8\to0$。在 $r=2^{1-n}$ 时 $E_r=I_n$，其上的平均值为 $1$，所以平均值不趋于 $f(0)$。

## 密度定理与不定积分

取 $f=\mathbf1_E$ 为 Lebesgue 可测集 $E$ 的[指示函数（indicator function）](Measurable-function.md)，得到[Lebesgue 密度定理（Lebesgue density theorem）](Lebesgue-point.md)。在一维，对 $F(x)=\int_a^x f(t)\,dt$，当 $h>0$ 时，差商 $[F(x+h)-F(x)]/h$ 等于在 $(x,x+h)$ 上的平均值，$h<0$ 时则等于在 $(x+h,x)$ 上的平均值。因此在每个 Lebesgue 点都有 $F'(x)=f(x)$。这给出[Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）](Fundamental-theorem-of-Lebesgue-calculus.md)中关于不定积分求导的结论。

## 相关词条

[Lebesgue 点（Lebesgue point）](Lebesgue-point.md) · [Hardy–Littlewood 极大不等式（Hardy–Littlewood maximal inequality）](Maximal-inequality.md) · [Lebesgue 积分的微积分基本定理（Fundamental theorem of calculus for Lebesgue integrals）](Fundamental-theorem-of-Lebesgue-calculus.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§3.4，第 96–98 页，Lemma 3.16、Theorems 3.17、3.18、3.20、3.21 及 shrink nicely 的定义。连续函数逼近用 §2.6，第 70–71 页，Theorem 2.41。

[^2]: Terence Tao，*An Introduction to Measure Theory*，[§1.6，Theorem 1.6.19、Exercises 1.6.14–1.6.15](https://terrytao.wordpress.com/wp-content/uploads/2012/12/gsm-126-tao5-measure-book.pdf#page=162)。
