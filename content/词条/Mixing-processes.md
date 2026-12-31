---
title: "混合过程（Mixing processes）"
aliases: ["混合过程", "Mixing processes", "强混合", "Strong mixing", "α混合", "Alpha mixing", "强混合系数", "Strong mixing coefficient", "m依赖", "m-dependence"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



强混合（strong mixing，亦称 $\alpha$-mixing）对相隔 $n$ 个时刻的过去和未来两个 $\sigma$-代数提出渐近独立的要求。下文以 Bradley 的 $\alpha(n)$ 为强混合系数，并列出它与 Durrett §8.3 中记号的对应关系。[^1][^2]

## 两个 σ-代数的混合系数

在同一[概率空间（Probability space）](Probability-measure.md)上，对两个子 $\sigma$-代数 $\mathcal G,\mathcal H$，定义它们的混合系数（coefficient of dependence）[^1][^2]
$$
\alpha(\mathcal G,\mathcal H)
=\sup_{A\in\mathcal G,\,B\in\mathcal H}
|P(A\cap B)-P(A)P(B)|.
$$
它属于 $[0,1/4]$，且等于零当且仅当这两个 $\sigma$-代数[独立（Independent）](Independence.md)。上界由指标变量的 Cauchy–Schwarz 不等式及 $P(A)(1-P(A))\le1/4$ 得到。

对双边严格[平稳序列（Stationary sequence）](Stationary-process.md) $(X_k)_{k\in\mathbb Z}$，令
$$
\mathcal F_j=\sigma(X_k:k\le j),\qquad
\mathcal G_j=\sigma(X_k:k\ge j).
$$
强混合系数（strong mixing coefficient）定义为[^2]
$$
\alpha(n)=\alpha(\mathcal F_0,\mathcal G_n)
=\alpha(\mathcal F_{-n},\mathcal G_0),\qquad n\ge1.
$$
等号来自严格平稳性。$\alpha(n)$ 随 $n$ 不增；若 $\alpha(n)\to0$，称序列强混合（strongly mixing），也称 $\alpha$-混合（alpha mixing）。对非平稳序列，Bradley 的定义取 $\sup_{j\in\mathbb Z}\alpha(\mathcal F_j,\mathcal G_{j+n})$。[^2]

为对照 Durrett 的 Theorem 8.3.7，另记
$$
\alpha_1(n)=\alpha(\mathcal F_{-n},\sigma(X_0))
=\alpha(\mathcal F_0,\sigma(X_n))\le\alpha(n).
$$
$\alpha_1(n)$ 的第二个 $\sigma$-代数只由 $X_n$ 一个观测生成，而 $\alpha(n)$ 的第二个 $\sigma$-代数由 $X_n,X_{n+1},\ldots$ 共同生成。不等式来自 $\sigma(X_n)\subseteq\mathcal G_n$。

**注**：Durrett 第 408–409 页把本条的 $\alpha_1(n)$ 记作 $\alpha(n)$，把本条的强混合系数记作 $\bar\alpha(n)$。[^1] [平稳序列的中心极限定理（Central limit theorem for stationary sequences）](Stationary-central-limit-theorem.md)按这里的记号区分两者。

## 例：相邻项不独立的 1 依赖序列

令 $\xi_j$ 为相互独立且等概率取 $\pm1$ 的双边序列，$X_k=\xi_k+\xi_{k-1}$。$P(X_0=2,X_1=2)=1/8$，大于两个边缘概率的乘积 $1/16$。但 $X_j$ 在 $j\le0$ 时只用到 $\xi_i$ 的 $i\le0$ 部分，而 $j\ge2$ 时只用到 $i\ge1$ 的部分。因此 $\alpha(1)\ge1/8-1/16=1/16$，而 $\alpha(n)=0$ 对所有 $n\ge2$ 成立。

## 强混合与遍历性

严格平稳且强混合的序列必然[遍历（Ergodic）](Stationary-process.md)，反向不成立。

> [!proof]- 强混合推出遍历性的证明
> 在双边路径空间上写移位 $\theta(x)_k=x_{k+1}$。设事件 $A$ 满足 $P(A\triangle\theta^{-1}A)=0$。给定 $\varepsilon>0$，有限坐标的 $\sigma$-代数递增生成整个路径 $\sigma$-代数，所以可取某个 $m$ 及 $C\in\sigma(X_{-m},\ldots,X_m)$，使 $P(A\triangle C)<\varepsilon$。例如对 $\mathbf1_A$ 关于上述有限坐标取条件期望，由[鞅收敛定理（Martingale convergence theorem）](Martingale-convergence-theorem.md)知该条件期望在 $L^1$ 中趋于 $\mathbf1_A$，取其大于 $1/2$ 的事件即可。
>
> 当 $n>2m$，事件 $C$ 与 $\theta^{-n}C$ 分别使用坐标 $[-m,m]$、$[n-m,n+m]$。平稳性及混合系数给出
> $$
> |P(C\cap\theta^{-n}C)-P(C)^2|\le\alpha(n-2m).
> $$
> 又 $A=\theta^{-n}A$ 模零，而移位保持概率，因此
> $$
> |P(A)-P(A)^2|\le4\varepsilon+\alpha(n-2m).
> $$
> 先令 $n\to\infty$，再令 $\varepsilon\downarrow0$，得 $P(A)\in\{0,1\}$。

反向的例子是随机初始符号的交替序列：令 $U$ 以相同概率取 $-1,1$，$X_k=(-1)^kU$。它的路径分布只包含两条路径，移位互换二者，所以严格平稳且遍历。但是相距任意远的观测仍完全确定同一个初始符号 $U$。两侧 $\sigma$-代数都含 $\{U=1\}$，故 $\alpha(n)=1/4$，并不强混合。

## 混合系数与协方差不等式

设 $U,V$ 为实值随机变量，$U$ 对 $\mathcal G$ 可测，$V$ 对 $\mathcal H$ 可测。若 $p,q\in(1,\infty)$ 且 $1/p+1/q<1$，则
$$
|\operatorname{Cov}(U,V)|
\le8\|U\|_p\|V\|_q
\alpha(\mathcal G,\mathcal H)^{1-1/p-1/q}.
$$
这里 $\|U\|_p=(E|U|^p)^{1/p}$，并假设两项范数有限；[协方差（Covariance）](Covariance.md)为 $E(UV)-EU\,EV$。这是 Durrett Lemma 8.3.6 在本条所需指数范围内的形式。[^1]

> [!proof]- 截断证明
> 记 $a=\alpha(\mathcal G,\mathcal H)$。$a=0$ 时独立性给出结论，以下设 $a>0$。若 $|U|\le u$、$|V|\le v$，将 $U+u,V+v$ 写成指标函数积分，例如 $U+u=\int_{-u}^u\mathbf1_{\{U>s\}}\,ds$，再对协方差使用 Fubini 定理，得到
> $$
> |\operatorname{Cov}(U,V)|\le4uv\,a.
> $$
> 对一般 $U\in L^p$ 和有界 $V$，令 $c=\|U\|_p a^{-1/p}$，分解 $U=U_1+U_2$，其中 $U_1=U\mathbf1_{\{|U|\le c\}}$。有
> $$
> E|U_2|\le c^{1-p}\|U\|_p^p,
> \qquad
> |\operatorname{Cov}(U_2,V)|\le2\|V\|_\infty E|U_2|.
> $$
> 与有界情形合并得
> $$
> |\operatorname{Cov}(U,V)|\le6\|U\|_p\|V\|_\infty a^{1-1/p}.
> $$
> 最后令 $d=\|V\|_q a^{-1/q}$，分解 $V=V_1+V_2$，其中 $V_1=V\mathbf1_{\{|V|\le d\}}$。记共轭指数 $p'=p/(p-1)$；由假设 $q>p'$，
> $$
> \|V_2\|_{p'}
> \le d^{1-q/p'}\|V\|_q^{q/p'}
> =\|V\|_q a^{1/p'-1/q}.
> $$
> 用前一步控制 $\operatorname{Cov}(U,V_1)$，用 Hölder 控制 $\operatorname{Cov}(U,V_2)$，得到
> $$
> |\operatorname{Cov}(U,V)|
> \le6\|U\|_p\|V\|_q a^{1-1/p-1/q}
> +2\|U\|_p\|V\|_q a^{1-1/p-1/q},
> $$
> 即所需不等式。若某个范数为零，直接得到协方差为零，不必进行截断。

## m 依赖序列

固定非负整数 $m$，若对每个整数 $j$，$\sigma(X_k:k\le j)$ 与 $\sigma(X_k:k\ge j+m+1)$ 独立，称序列 $m$-依赖（$m$-dependent）。[^1] 对平稳序列，这等价于 $\alpha(n)=0$ 对所有 $n>m$ 成立，因此它强混合且遍历。

例如，若 $(\xi_k)_{k\in\mathbb Z}$ 独立同分布，$f$ 可测，则 $X_k=f(\xi_k,\ldots,\xi_{k+m})$ 严格平稳且 $m$-依赖。独立同分布序列是 $m=0$ 的情形。有限二阶矩下的相应极限定理见[平稳序列的中心极限定理（Central limit theorem for stationary sequences）](Stationary-central-limit-theorem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 404 页，Example 8.3.3（M-dependent sequences）。第 406–409 页，Lemma 8.3.6、Theorem 8.3.7 及紧随其后的 Remark。

[^2]: Richard C. Bradley，[Basic Properties of Strong Mixing Conditions. A Survey and Some Open Questions](https://arxiv.org/abs/math/0511078)，2005，§§1–2，特别是 §2.1 中的 strongly mixing 和 α-mixing。
