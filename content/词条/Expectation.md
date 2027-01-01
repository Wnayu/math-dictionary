---
title: "期望与矩（Expectation and moments）"
aliases: ["期望", "Expectation", "均值", "Mean", "矩", "Moment", "绝对矩", "Absolute moment", "尾概率", "Tail probability"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



实随机变量的期望（expectation）是它关于概率测度的积分。若 $X$ 和 $Y$ 同分布，则它们的期望同时存在或同时不存在，存在时相等。[^1]

## 定义

在[概率空间（Probability space）](Probability-measure.md)上，对非负[随机变量（Random variable）](Random-variable.md)，定义 $\mathbb EX=\int_\Omega X\,dP\in[0,\infty]$。实值 $X$ 的正部与负部分别为 $X^+=\max(X,0)$、$X^-=\max(-X,0)$，从而 $X=X^+-X^-$；当 $\mathbb EX^+$ 与 $\mathbb EX^-$ 不同时为无穷时，定义 $\mathbb EX=\mathbb EX^+-\mathbb EX^-$。如果 $\mathbb E|X|<\infty$，称 $X$ 可积，此时期望是有限实数，也称均值（mean）。复值变量的期望在 $\mathbb E|X|<\infty$ 时按实部与虚部分别积分。[^1]

若 $X$ 可积且 $A$ 为事件，记 $\mathbb E[X;A]=\mathbb E[X\mathbf1_A]=\int_A X\,dP$。当 $P(A)>0$ 时，给定事件 $A$ 的[条件期望（conditional expectation）](Conditional-expectation.md)为 $\mathbb E[X\mid A]=\mathbb E[X;A]/P(A)$。

## 例：期望不存在的对称分布

设 $P(X=k)=P(X=-k)=1/[2k(k+1)]$，其中 $k=1,2,\ldots$。由望远镜求和可知总概率为一。对称截断后的期望恒为零，但正部和负部的期望都等于 $\sum_{k\ge1}1/[2(k+1)]=\infty$，所以通常意义下的期望不存在。

## 期望的换元公式

记 $P_X$ 为 $X$ 的[分布（Law of a random variable）](Law-of-a-random-variable.md)。对非负可测 $g$，或 $g(X)$ 可积时，
$$
\mathbb E[g(X)]=\int g(x)\,P_X(dx).
$$
这是[推前测度的积分公式（integration against a pushforward measure）](Pushforward-measure.md)。若 $P_X=\sum_jp_j\delta_{x_j}$，则右端为 $\sum_jp_j g(x_j)$。若 $P_X$ 有 Lebesgue 密度 $f_X$，则右端为 $\int g(x)f_X(x)\,dx$。[^1]

## 绝对矩与尾概率

对 $p>0$，$p$ 阶绝对矩（$p$th absolute moment）为 $\mathbb E|X|^p$，可取 $+\infty$。对正整数 $k$，若 $\mathbb E|X|^k<\infty$，定义 $k$ 阶矩（$k$th moment）为 $\mathbb EX^k$；中心矩（central moment）则以 $X-\mathbb EX$ 代替 $X$，要求均值及相应的绝对矩有限。[^2]

尾概率（tail probability）指 $P(X>t)$ 或 $P(|X|>t)$，下式用后者。若 $F_X(t)=P(X\le t)$ 是分布函数，则 $P(X>t)=1-F_X(t)$。将 Durrett 的 Lemma 2.2.13 应用于 $|X|$，或由[层蛋糕公式（Layer-cake formula）](Layer-cake-formula.md)，
$$
\mathbb E|X|^p=p\int_0^\infty t^{p-1}P(|X|>t)\,dt.
$$
令 $p=1$，对 $X^+$ 与 $X^-$ 分别使用上述公式。若 $X$ 可积，得到
$$
\mathbb EX=\int_0^\infty P(X>t)\,dt-\int_0^\infty P(X<-t)\,dt.
$$
把 $>$ 换成 $\ge$，对尾概率的积分不变。这是因为 $P(X=t)>0$ 的点至多可数，对 $dt$ 而言构成零测集。单个 $t$ 处两种概率可以不同。[^1]

## 期望的性质与收敛

可积随机变量可使用线性运算，且 $|\mathbb EX|\le\mathbb E|X|$。[Jensen 不等式（Jensen inequality）](Jensen-inequality.md)、[Hölder 不等式（Hölder inequality）](Holder-inequality.md)给出矩的控制。若 $0<p<q$ 且 $\mathbb E|X|^q<\infty$，则 $(\mathbb E|X|^p)^{1/p}\le(\mathbb E|X|^q)^{1/q}$；对 $|X|^p$ 与常数 $1$ 使用指数 $q/p$ 和 $q/(q-p)$ 的 Hölder 不等式即可。

仅有几乎必然或依概率收敛不能交换极限与期望。取 $U$ 在 $(0,1)$ 均匀分布，$X_n=n1_{\{U<1/n\}}$，则 $X_n\to0$ 几乎必然，却有 $\mathbb EX_n=1$。若另有 $|X_n|\le Y$ 几乎必然且 $\mathbb EY<\infty$，则几乎必然收敛可由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)推出期望收敛。若 $X_n\to X$ 依概率成立且 $(X_n)$ [一致可积（uniformly integrable）](Uniform-integrability.md)，则 $X_n\to X$ 在 $L^1$ 中成立。

**注**：对称分布并不保证均值为零。标准 Cauchy 分布的正负部期望都无穷，故其期望未定义；对称截断积分为零不能替代 Lebesgue 期望。密度及计算见[常用概率分布（Common probability distributions）](Common-probability-distributions.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§1.6 Expected Value，第 28–32 页，Theorems 1.6.1–1.6.3、1.6.9；Lemma 2.2.13，第 63 页。

[^2]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），第 28–29 页，moment、absolute moment 与 central moment。
