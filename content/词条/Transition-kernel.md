---
title: "转移核（Transition kernel）"
aliases: ["转移核", "Transition kernel", "概率核", "Probability kernel", "次概率核", "Subprobability kernel"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 3
verified: false
---



Durrett 称 Markov 链的一步转移规律为转移概率（transition probability），Le Gall 在同一可测空间上称为转移核（transition kernel）。若出发与到达的空间允许不同，则用概率核（probability kernel）来表述。[^3][^1][^2][^4]

## 定义

从 $(E,\mathcal E)$ 到 $(F,\mathcal H)$ 的概率核是映射 $K:E\times\mathcal H\to[0,1]$，满足以下两个条件。[^4]

1. 对固定的 $x\in E$，$A\mapsto K(x,A)$ 是 $(F,\mathcal H)$ 上的[概率测度（Probability measure）](Probability-measure.md)。
2. 对固定的 $A\in\mathcal H$，$x\mapsto K(x,A)$ 是 $\mathcal E$-可测函数。

若把第一条中的概率测度改成总质量至多为 $1$ 的非负测度，就得到次概率核（subprobability kernel）。[^5] 例如可在 $F$ 外加入一点 $\partial$，将 $1-K(x,F)$ 指定为到达 $\partial$ 的概率，得到扩充空间上的概率核。

记号 $K(x,dy)$ 表示对固定 $x$ 以测度 $K(x,\cdot)$ 关于 $y$ 积分。对有界可测函数 $f:F\to\mathbb R$ 和 $E$ 上的概率测度 $\mu$，定义
$$
Kf(x)=\int_Ff(y)K(x,dy),\qquad
(\mu K)(A)=\int_EK(x,A)\mu(dx).
$$
由第二条，$Kf$ 对指标函数和非负简单函数可测。再用单调收敛定理并分解正负部，得 $Kf:E\to\mathbb R$ 可测，且 $\sup_{x\in E}|Kf(x)|\le\sup_{y\in F}|f(y)|$。[^1][^2] 同样由单调收敛定理可知 $\mu K$ 可列可加，且 $(\mu K)(F)=1$。

## 例：正态转移核

取 $E=F=\mathbb R$，均配备 Borel $\sigma$-代数。固定 $a\in\mathbb R$，设下一步为 $Y=ax+Z$，其中 $Z$ 服从标准正态分布。转移核为 $K(x,A)=\int\mathbf1_A(ax+z)\varphi(z)\,dz$，$\varphi$ 为标准正态密度。固定 $x$ 得到 $N(ax,1)$，固定 Borel 集 $A$，参数积分的可测性给出 $x\mapsto K(x,A)$ 可测。

## 核的复合

若 $K$ 是从 $E$ 到 $F$ 的概率核，$L$ 是从 $F$ 到 $G$ 的概率核，则
$$
(KL)(x,A)=\int_F L(y,A)K(x,dy)
$$
也是概率核，并有 $(KL)f=K(Lf)$。这里先按照 $K$ 从 $x$ 到 $y$，再按照 $L$ 转移；即使在同一空间上也不一定交换。例如确定性转移 $x\mapsto x+1$ 与 $x\mapsto 2x$ 的两种复合分别得到 $2x+2$ 和 $2x+1$。

> [!proof]- 证明
> 对固定 $A$，$L(\cdot,A)$ 可测，所以积分对 $x$ 可测。对两两不交的 $A_n$，由非负单调收敛将可数和移出积分，得到可列可加性；总质量为 $1$。算子等式先对指标函数成立，再通过积分逼近推广。

## 随机矩阵、确定性转移与密度

有限或可数集合配备幂集 $\sigma$-代数时，转移核可由随机矩阵 $p(x,y)=K(x,\{y\})$ 表示，$p(x,y)\ge0$ 且 $\sum_y p(x,y)=1$。可测映射 $T:E\to E$ 给出 $K(x,A)=\mathbf1_A(Tx)$。若 $\nu$ 是 $F$ 上的 $\sigma$-有限测度，$k\ge0$ 联合可测且对每个 $x$ 有 $\int_F k(x,y)\,\nu(dy)=1$，则 $K(x,A)=\int_A k(x,y)\,\nu(dy)$ 是相对于 $\nu$ 具有密度 $k$ 的概率核。[^5]

[正则条件分布（Regular conditional distribution）](Regular-conditional-distribution.md)给出概率核的另一用途；[Chapman–Kolmogorov 方程（Chapman–Kolmogorov equations）](Chapman-Kolmogorov-equations.md)则描述转移核随时间的复合。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§6.1，第 151–152 页，Markovian transition kernel 及 Definition 6.1。

[^2]: 个人笔记，*Notes on GTM 274*，第 1 页，Definition 1.1 与 Remark 1.2。

[^3]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§5.2，第 273 页，transition probability 和式 (5.2.1)。

[^4]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 19 页，Lemmas 1.37–1.38（probability kernels）。

[^5]: Marcin Szymczak，*Programming Language Semantics as a Foundation for Bayesian Inference*，University of Edinburgh，博士论文，2018，§3.2.4（Subprobability and Probability Kernels）。
