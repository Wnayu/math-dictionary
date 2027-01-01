---
title: "对称化（Symmetrization）"
aliases: ["对称化", "Symmetrization"]
type: concept
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



对称化（symmetrization）的一种方法是用 $X-X'$ 代替 $X$，其中 $X'$ 与 $X$ 独立同分布。差的分布关于零对称，即 $X-X'$ 与 $X'-X$ 同分布。这一结论不要求分布有密度。[^2]

## 定义

若 $X'$ 是 $X$ 的独立同分布副本，则 $X-X'$ 与 $-(X-X')$ 同分布，称为一种对称化。由独立性，其特征函数为
$$
\varphi_{X-X'}(t)=\varphi_X(t)\varphi_X(-t)=|\varphi_X(t)|^2.
$$
事实上，$(X,X')$ 和 $(X',X)$ 同分布。特征函数的等式则来自独立性和 $\varphi_X(-t)=\overline{\varphi_X(t)}$。[^1]

## 例：两个独立 Bernoulli 变量之差

取 $X,X'$ 独立同分布，均以概率 $p$ 取 $1$，否则取 $0$。则 $X-X'$ 取 $1$ 和 $-1$ 的概率同为 $p(1-p)$，其余质量都在零点。即便 $p$ 很小，差分仍关于零对称。独立性还给出 $\operatorname{Var}(X-X')=2\operatorname{Var}(X)$。

## 由 Jensen 不等式得到的矩估计

以下不等式是条件 Jensen 不等式的推论。设 $X_1,\ldots,X_n$ 是相互独立的可积实随机变量，$(X'_1,\ldots,X'_n)$ 与原向量独立同分布。对 $1\le p<\infty$，
$$
\mathbb E\left|\sum_j(X_j-\mathbb EX_j)\right|^p
\le\mathbb E\left|\sum_j(X_j-X'_j)\right|^p,
$$
右侧可以为无穷。

> [!proof]- 证明
> 以 $\mathbb E^\prime$ 表示固定 $X_1,\ldots,X_n$ 后对副本积分。由独立性有
> $$
> \sum_j(X_j-\mathbb EX_j)=\mathbb E'\sum_j(X_j-X'_j).
> $$
> 函数 $x\mapsto|x|^p$ 在 $p\ge1$ 时凸，由[条件 Jensen 不等式（conditional Jensen inequality）](Conditional-expectation-properties.md)先对副本积分，再对原变量积分即得结论。若右侧无穷，不等式仍成立。

令 $\varepsilon_j$ 为相互独立的 Rademacher 随机变量（Rademacher random variables），即各以概率 $1/2$ 取值 $1,-1$，并令整个符号序列与两组变量独立。[^3][^4] 各差 $X_j-X_j'$ 相互独立且分布关于零对称，所以 $(X_j-X'_j)_{j=1}^n$ 与 $(\varepsilon_j(X_j-X'_j))_{j=1}^n$ 同分布。

例　若放弃副本的独立性并取 $X'=X$，则右端为零。取 $n=1$ 且 $X$ 为参数 $1/2$ 的 Bernoulli 变量时，左端等于 $2^{-p}>0$，故上述不等式会失败。Terence Tao 在练习 40(iii) 中用独立副本把有限方差的问题化为对称分布的情形。[^2]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§10.2，第 177 页，特征函数的第 8 条性质。

[^2]: Terence Tao，[*275A, Notes 4: The central limit theorem*](https://terrytao.wordpress.com/2015/11/02/275a-notes-4-the-central-limit-theorem/)，2015，Exercise 40(iii) 的提示（symmetrisation trick、independent copy）。

[^3]: UC Berkeley，*Statistics 210B*，Spring 2018，§5.1，第 24 页（Rademacher random variable）。

[^4]: Cornell University，[Mathematical Foundations of ML，Lecture 3](https://www.cs.cornell.edu/courses/cs4783/2022sp/lec03.pdf#page=12)，PDF 第 12 页，Symmetrization and Rademacher Complexity，Rademacher random variables 的定义。
