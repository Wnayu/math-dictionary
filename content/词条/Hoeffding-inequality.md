---
title: "Hoeffding 不等式（Hoeffding inequality）"
aliases: ["Hoeffding 不等式", "Hoeffding inequality"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Hoeffding 不等式（Hoeffding’s inequality）用独立有界随机变量各自取值区间的长度，估计它们的和偏离期望的概率。[^1]

## 定理

设 $X_1,\ldots,X_n$ 是相互独立的实随机变量，$a_j,b_j$ 是实常数，且 $a_j\le X_j\le b_j$ 几乎必然。记 $V=\sum_j(b_j-a_j)^2>0$，则对 $u>0$，
$$
P\left(\sum_j(X_j-\mathbb EX_j)\ge u\right)\le e^{-2u^2/V},
\qquad
P\left(\left|\sum_j(X_j-\mathbb EX_j)\right|\ge u\right)\le2e^{-2u^2/V}.
$$
当 $V=0$ 时，每个变量几乎必然为常数，中心化和恒为零。

> [!proof]- 证明
> 令 $a\le X\le b$ 几乎必然成立，$K(t)=\log\mathbb E e^{t(X-\mathbb EX)}$。对 $t\in\mathbb R$，定义概率测度 $P_t$ 及相应的期望 $\mathbb E_t$，其中
> $$
> \frac{dP_t}{dP}=\frac{e^{tX}}{\mathbb E e^{tX}}.
> $$
> 这与 Jing 所用的共轭分布（conjugate distribution）对应。[^2] 由于 $X$ 有界，可在积分号下求导，得到 $K'(t)=\mathbb E_tX-\mathbb EX$，再求导即得
> $$
> K''(t)=\operatorname{Var}_t(X)\le\mathbb E_t\left(X-\frac{a+b}2\right)^2\le\frac{(b-a)^2}4.
> $$
> 由于 $K(0)=K'(0)=0$，两次积分得到 $K(t)\le t^2(b-a)^2/8$。独立性因而给出 $\mathbb E\exp(t\sum_j(X_j-\mathbb EX_j))\le e^{t^2V/8}$。
>
> 对 $t>0$ 对 $\exp(t\sum_j(X_j-\mathbb EX_j))$ 应用 [Markov 不等式（Markov inequality）](Markov-inequality.md)，得尾概率至多 $\exp(-tu+t^2V/8)$。最小化取 $t=4u/V$，得到 $e^{-2u^2/V}$。再对 $-X_j$ 使用相同结论，取并集得到双侧界。这个推导补出了指数中常数 $2$ 的证明。Terence Tao 在 Proposition 3 中先证明某个绝对常数 $c>0$ 的版本，并指出可取 $c=2$。[^1]

## 取值于单位区间的随机变量

令 $a_j=0$、$b_j=1$。若 $X_j$ 相互独立且几乎必然取值于 $[0,1]$，对每个 $\varepsilon>0$ 令 $u=n\varepsilon$，得到
$$
P\left(\left|n^{-1}\sum_jX_j-n^{-1}\sum_j\mathbb EX_j\right|\ge\varepsilon\right)
\le2e^{-2n\varepsilon^2}.
$$
它给出所有样本量的非渐近界。对无界重尾变量，区间假设不成立，不能直接沿用这个界；指数矩与其他尾部条件见[矩母函数（Moment-generating function）](Moment-generating-function.md)。

对独立随机变量的中心化和，还可以用独立副本估计它的绝对矩，见[对称化（Symmetrization）](Symmetrization.md)。

## 例：Bernoulli 试验的样本量

设相互独立的 Bernoulli 试验具有共同成功率 $p$。希望样本频率与 $p$ 相差至少 $0.05$ 的概率不超过 $0.01$，一个充分条件是 $2\exp(-2n\cdot0.05^2)\le0.01$。解得 $n\ge\lceil200\log200\rceil=1060$。这个样本量对所有 $p\in[0,1]$ 都适用。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Terence Tao，[*275A, Notes 5: Variants of the central limit theorem*](https://terrytao.wordpress.com/2015/11/19/275a-notes-5-variants-of-the-central-limit-theorem/)，2015，Proposition 3，式 (6) 及其后关于 $c=2$ 的说明。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§11.6.2，Definition 11.6.1，第 219 页（conjugate or associated distribution）。
