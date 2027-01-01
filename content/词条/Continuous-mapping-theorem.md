---
title: "连续映射定理（Continuous mapping theorem）"
aliases: ["连续映射定理", "Continuous mapping theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



连续映射定理（continuous mapping theorem）给出 $X_n\Rightarrow X$ 时推出 $g(X_n)\Rightarrow g(X)$ 的一个充分条件。只需可测函数 $g$ 在 $X$ 的分布下几乎处处连续。[^1]

## 实值随机变量的依分布收敛

设实值随机变量 $X_n\Rightarrow X$，$g:\mathbb R\to\mathbb R$ 为 Borel 可测函数，$D_g$ 为其不连续点集。若 $P(X\in D_g)=0$，则 $g(X_n)\Rightarrow g(X)$；若 $g$ 另有界，则 $\mathbb Eg(X_n)\to\mathbb Eg(X)$。

> [!proof]- 证明
> 由 [Skorohod 表示定理（Skorohod representation theorem）](Skorohod-representation-theorem.md)，可选同分布副本 $Y_n\to Y$ 几乎必然。除去概率零的集合后，$g$ 在 $Y$ 处连续，故 $g(Y_n)\to g(Y)$ 几乎必然。于是对任意有界连续 $h$，控制收敛给出 $\mathbb Eh(g(Y_n))\to\mathbb Eh(g(Y))$，由同分布得到所需弱收敛。若 $g$ 有界，直接对 $g(Y_n)$ 用控制收敛即可。

## 例：取整函数

设 $X_n\Rightarrow X$，$X$ 具有概率密度。函数 $g(x)=\lfloor x\rfloor$ 在所有整数处不连续，但 $P(X\in\mathbb Z)=0$，于是 $\lfloor X_n\rfloor\Rightarrow\lfloor X\rfloor$。这里实际只用到了 $P(X\in\mathbb Z)=0$，不必假设存在密度。

## 几乎必然收敛与依概率收敛

仍设 $g$ 为 Borel 可测函数且 $P(X\in D_g)=0$。若 $X_n\to X$ 几乎必然，则在同时满足 $X_n(\omega)\to X(\omega)$ 和 $X(\omega)\notin D_g$ 的概率为 $1$ 的事件上，$g(X_n(\omega))\to g(X(\omega))$。若 $X_n\xrightarrow{P}X$，任取子列都有进一步几乎必然收敛的子列，对其使用前述结论，再用[子列判据（subsequence criterion）](Subsequence-principle.md)可得 $g(X_n)\xrightarrow{P}g(X)$。

## 例：指示函数

令 $X_n=1/n$、$X=0$，$g(x)=1_{(0,\infty)}(x)$。虽然 $X_n\to0$，但 $g(X_n)=1$、$g(X)=0$，结论失败。此例中 $P(X\in D_g)=1$。这也不能说明该条件是必要的。保持 $g,X$ 不变而令 $X_n=-1/n$，仍有 $P(X\in D_g)=1$，但 $g(X_n)=g(X)=0$ 恒成立。另一方面，若 $X$ 无原子，则对阈值函数 $g(x)=1_{(-\infty,a]}(x)$，条件 $P(X=a)=0$ 成立，因而可传递极限。

## 度量空间上的连续映射定理

若 $X_n,X$ 取值于度量空间 $S$，$X_n\Rightarrow X$，且 $g:S\to T$ 是到另一度量空间的 Borel 可测映射，满足 $P(X\in D_g)=0$，则仍有 $g(X_n)\Rightarrow g(X)$。这里弱收敛使用有界连续测试函数；向量版本取 $S=\mathbb R^d$、$T=\mathbb R^m$。以下由[Portmanteau 定理（Portmanteau theorem）](Portmanteau-theorem.md)给出该推广的证明。[^2]

> [!proof]- 证明
> 对 $T$ 中任一闭集 $C$，令 $A=g^{-1}(C)$。若 $x\in\overline A$ 且 $g$ 在 $x$ 连续，则存在 $x_k\in A$ 趋于 $x$，所以 $g(x)\in C$。故 $\overline A\subseteq A\cup D_g$。记 $\mu_n,\mu$ 为 $X_n,X$ 的分布，闭集版 Portmanteau 定理给出
> $$
> \limsup_nP(g(X_n)\in C)\le\limsup_n\mu_n(\overline A)
> \le\mu(\overline A)\le\mu(A)=P(g(X)\in C).
> $$
> 再用同一定理的逆向即得结论。

加法、乘法和除法的常见应用见[Slutsky 定理（Slutsky theorem）](Slutsky-theorem.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 120 页，Theorem 3.2.10（Continuous mapping theorem），第 196–197 页，Theorem 3.10.1(vi)。子列论证用 Theorem 2.3.2，第 68 页。

[^2]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 54 页，Theorem 3.27（continuous mappings），取 $f_n=f$。
