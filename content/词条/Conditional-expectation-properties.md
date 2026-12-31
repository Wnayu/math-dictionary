---
title: "条件期望的性质（Properties of conditional expectation）"
aliases: ["条件期望的性质", "Properties of conditional expectation", "塔式性质", "Tower property", "条件Jensen不等式", "Conditional Jensen inequality"]
type: "theorem"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



设 $(\Omega,\mathcal F,P)$ 是概率空间，$\mathcal G$ 是 $\mathcal F$ 的子 σ-代数。以下各式中的[条件期望（Conditional expectation）](Conditional-expectation.md)均按几乎必然意义理解，涉及大小比较时随机变量取实值。[^1][^2]

## 线性、单调性与可测因子

设 $X,Y$ 可积，$\mathcal G\subseteq\mathcal F$。则对常数 $a,b$，$E[aX+bY\mid\mathcal G]=aE[X\mid\mathcal G]+bE[Y\mid\mathcal G]$；若 $X\le Y$ 几乎必然，则 $E[X\mid\mathcal G]\le E[Y\mid\mathcal G]$。若 $Z$ 为 $\mathcal G$-可测且有界，则
$$
E[ZX\mid\mathcal G]=Z E[X\mid\mathcal G].
$$
若 $Z$ 是有限的 $\mathcal G$-可测随机变量，$X$ 和 $ZX$ 均可积，上式仍成立，且右侧可积。Durrett 的 Theorem 4.1.14 还假设 $Z$ 可积。下面的截断论证说明此处可以省去这一条件。[^1][^2]

> [!proof]- 证明
> 第一步：线性。 记 $U=E[X\mid\mathcal G]$、$V=E[Y\mid\mathcal G]$。$aU+bV$ 可积且 $\mathcal G$-可测；对每个 $G\in\mathcal G$，
> $$\int_G(aU+bV)\,dP=a\int_GX\,dP+b\int_GY\,dP=\int_G(aX+bY)\,dP.$$
> 条件期望的唯一性给出线性。
>
> 第二步：单调性。 设 $W=Y-X\ge0$，$H=E[W\mid\mathcal G]$。若 $P(H<0)>0$，则某个 $G_m=\{H\le-1/m\}\in\mathcal G$ 有正概率，但
> $$0\le\int_{G_m}W\,dP=\int_{G_m}H\,dP\le-P(G_m)/m<0,$$
> 矛盾。因此 $H\ge0$；结合线性即得结论。
>
> 第三步：可测因子的乘积公式。 若 $Z=1_A$、$A\in\mathcal G$，对 $G\in\mathcal G$ 有
> $$\int_G1_AU\,dP=\int_{G\cap A}U\,dP=\int_{G\cap A}X\,dP=\int_G1_AX\,dP.$$
> 再由线性处理简单函数。对有界 $Z$，取一致有界的简单函数 $Z_m\to Z$；$Z_mX$、$Z_mU$ 分别由常数倍的 $|X|,|U|$ 控制，可在积分恒等式中取极限。
>
> 对一般 $Z$，先对非负变量 $|X|$ 和有界因子 $|Z|\wedge m$ 使用已证结论，再用下文的条件期望单调收敛定理得到
> $$E[|ZX|\mid\mathcal G]=|Z|E[|X|\mid\mathcal G].$$
> 右侧期望为 $E|ZX|<\infty$，且 $|ZU|\le |Z|E[|X|\mid\mathcal G]$，所以 $ZU$ 可积。最后对 $Z_m=Z1_{\{|Z|\le m\}}$ 使用有界版本：$Z_mX\to ZX$ 及 $Z_mU\to ZU$ 均在 $L^1$ 中成立，故对每个 $G\in\mathcal G$ 的积分恒等式可取极限，得到所需条件期望。

## 塔式性质

塔式性质（tower property）要求这里的两个子 σ-代数按包含关系排列。若 $\mathcal H\subseteq\mathcal G$，则[^3]
$$
E[E[X\mid\mathcal G]\mid\mathcal H]=E[X\mid\mathcal H],\qquad
E[E[X\mid\mathcal H]\mid\mathcal G]=E[X\mid\mathcal H].
$$

> [!proof]- 证明
> 令 $U=E[X\mid\mathcal G]$、$V=E[U\mid\mathcal H]$。$V$ 可积且 $\mathcal H$-可测；对 $H\in\mathcal H\subseteq\mathcal G$，
> $$\int_HV\,dP=\int_HU\,dP=\int_HX\,dP,$$
> 故唯一性给出 $V=E[X\mid\mathcal H]$。第二式因为 $E[X\mid\mathcal H]$ 已是 $\mathcal G$-可测。若两个 σ-代数不包含，不能无条件交换两次条件化的顺序。

## 例：两个子 σ-代数互不包含的情形

令 $X,Y$ 为两次独立抛掷公平硬币的正面指示变量，$\mathcal G=\sigma(X)$，$\mathcal H=\sigma(Y)$。则 $E[E[X\mid\mathcal G]\mid\mathcal H]=1/2$，而 $E[X\mid\mathcal G]=X$。若交换两次取条件期望的次序，结果仍是 $1/2$。这个例子说明不能随意省去外层的条件期望。

下面给出两种次序产生不同结果的例子。设 $\Omega=\{1,2,3\}$，各点等可能，$X=1_{\{1\}}$，$\mathcal G=\sigma(\{1\})$，$\mathcal H=\sigma(\{3\})$。将随机变量按三点的顺序写成向量。由 $E[X\mid\mathcal G]=X$ 和 $E[X\mid\mathcal H]=(1/2,1/2,0)$ 得
$$
\begin{aligned}
E[E[X\mid\mathcal G]\mid\mathcal H]&=(1/2,1/2,0),\\
E[E[X\mid\mathcal H]\mid\mathcal G]&=(1/2,1/4,1/4).
\end{aligned}
$$

## 条件 Jensen 不等式与收缩性

若 $\varphi:\mathbb R\to\mathbb R$ 是有限凸函数，$X,\varphi(X)$ 可积，则 $\varphi(E[X\mid\mathcal G])\le E[\varphi(X)\mid\mathcal G]$。因此对 $1\le p\le\infty$，$X\in L^p$ 时 $\|E[X\mid\mathcal G]\|_p\le\|X\|_p$。

> [!proof]- 条件 Jensen 的支撑直线证明
> 有限凸函数可写成可数条仿射下支撑函数的上确界 $\varphi(x)=\sup_n(a_nx+b_n)$，例如在稠密可数点上选支撑斜率。因为 $\varphi(X)\ge a_nX+b_n$，单调性和线性给 $E[\varphi(X)\mid\mathcal G]\ge a_nE[X\mid\mathcal G]+b_n$。对可数个 $n$ 取共同满测集后再取上确界。$p<\infty$ 取 $\varphi(x)=|x|^p$ 并取期望；$p=\infty$ 由 $-|X|\le X\le|X|$ 及本质上界直接得到。复值情形先使用 $|E[X\mid\mathcal G]|\le E[|X|\mid\mathcal G]$，再应用实非负函数的结论。

## 条件期望的单调收敛与控制收敛

若 $0\le X_n\uparrow X$ 时，$E[X_n\mid\mathcal G]\uparrow E[X\mid\mathcal G]$，允许 $+\infty$；这是通过对每个 $G\in\mathcal G$ 用单调收敛验证积分恒等式。若 $X_n\to X$ 几乎必然且 $|X_n|\le Y$、$EY<\infty$，则 $E[X_n\mid\mathcal G]\to E[X\mid\mathcal G]$ 几乎必然成立，且在 $L^1$ 中也成立。

> [!proof]- 条件控制收敛
> $Z_n=\sup_{k\ge n}|X_k-X|$ 递减到零且 $Z_n\le2Y$。将上面的单调收敛结论用于 $2Y-Z_n$ 得 $E[Z_n\mid\mathcal G]\downarrow0$。又 $|E[X_n-X\mid\mathcal G]|\le E[Z_n\mid\mathcal G]$，得几乎必然收敛；$L^1$ 收敛由收缩性及普通控制收敛得到。

## 正交投影

若 $X\in L^2$，令 $Y=E[X\mid\mathcal G]$。对每个 $Z\in L^2(\mathcal G)$，$E[(X-Y)\overline Z]=0$；有界 $Z$ 时可将可测因子 $\overline Z$ 提到条件期望之外，一般 $Z$ 用 $L^2$ 截断逼近。因此对任何 $Z\in L^2(\mathcal G)$，
$$
E|X-Z|^2=E|X-Y|^2+E|Y-Z|^2.
$$
这给出均方意义下的最佳预测及其唯一性，参见[内积空间（Inner product space）](Inner-product-space.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.1.2，Theorems 4.1.9–4.1.15，第 210–213 页（conditional Jensen’s inequality、收缩性、迭代条件期望、乘积公式及均方逼近）。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，§1.2，式 (1.9)–(1.11)、(1.15)、(1.19)、(1.24)–(1.25)、(1.27) 及 Theorem 1.16，第 16–19 页。

[^3]: Perla Sousi 讲授，Leonard Tomczak 记录，[*Advanced Probability*](https://math.berkeley.edu/~ltomczak/notes/Mich2022/AdvProb_Notes.pdf#page=6)，Cambridge Part III，Michaelmas 2022，Proposition 1.7（Tower property）。
