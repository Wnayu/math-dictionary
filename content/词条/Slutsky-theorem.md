---
title: "Slutsky 定理（Slutsky theorem）"
aliases: ["Slutsky 定理", "Slutsky theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Slutsky 定理（Slutsky’s theorem）说明，若 $X_n$ 依分布收敛，$Y_n$ 依概率收敛到常数，则这两个变量组成的向量也依分布收敛。加法、乘法及分母极限非零时的除法结论由连续映射定理推出。[^1][^2][^3][^4]

## 定理

设同一概率空间上的实值变量满足 $X_n\Rightarrow X$、$Y_n\xrightarrow Pc$，其中 $c$ 为常数。则
$$
(X_n,Y_n)\Rightarrow(X,c),\qquad X_n+Y_n\Rightarrow X+c,
\qquad X_nY_n\Rightarrow cX.
$$
若 $c\ne0$，且 $Y_n=0$ 时对比值作任意可测定义，则 $X_n/Y_n\Rightarrow X/c$。不要求 $X_n,Y_n$ 独立。

> [!proof]- 证明
> 由于 $X_n\Rightarrow X$，$X_n$ 的分布族紧。固定有界连续函数 $f:\mathbb R^2\to\mathbb R$ 和 $\varepsilon>0$。选取 $M$ 使 $\sup_n P(|X_n|>M)<\varepsilon$。由 $f$ 在 $[-M,M]\times[c-1,c+1]$ 上一致连续，存在 $\delta\in(0,1)$，使 $|x|\le M$ 且 $|y-c|\le\delta$ 时 $|f(x,y)-f(x,c)|<\varepsilon$。将期望按这两个条件是否同时满足分开，有
> $$
> |\mathbb Ef(X_n,Y_n)-\mathbb Ef(X_n,c)|
> \le\varepsilon+2\|f\|_\infty\{P(|X_n|>M)+P(|Y_n-c|>\delta)\}
> .
> $$
> 由 $Y_n\xrightarrow{P}c$，左端的上极限不超过 $(1+2\|f\|_\infty)\varepsilon$。再令 $\varepsilon\downarrow0$，该差的绝对值便趋于零。而 $x\mapsto f(x,c)$ 有界连续，故 $\mathbb Ef(X_n,c)\to\mathbb Ef(X,c)$，得联合弱收敛。加法、乘法连续，除法在 $y\ne0$ 连续，应用 [连续映射定理（Continuous mapping theorem）](Continuous-mapping-theorem.md) 即可。

## 例：以样本标准差代替总体标准差

以 $S_n$ 表示样本标准差。若 $\sqrt n(\bar X_n-\mu)\Rightarrow N(0,\sigma^2)$ 且 $S_n\xrightarrow{P}\sigma>0$，则 $\sqrt n(\bar X_n-\mu)/S_n\Rightarrow N(0,1)$。即使 $S_n$ 由同一批样本得到也成立。当 $S_n=0$ 时可任意定义这个比值，因为该事件的概率趋于零。

## 反例：仅有边缘分布收敛

若仅有 $X_n\Rightarrow X$、$Y_n\Rightarrow Y$ 而 $Y$ 非常数，边缘分布不足以决定联合极限。取标准正态 $Z$，令 $X_n=Z$、$Y_n=(-1)^nZ$；两列边缘分布都不变，但 $X_n+Y_n$ 在 $2Z$ 与 $0$ 间交替，没有统一的分布极限。

## 依概率收敛到零的余项

若 $a_n>0$、$R_n/a_n\xrightarrow P0$，则记 $R_n=o_P(a_n)$。[^3]若 $Z_n/a_n\Rightarrow Z$，本定理给出 $(Z_n+R_n)/a_n\Rightarrow Z$；这里必须比较同一个归一化 $a_n$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 125 页，Exercises 3.2.13–3.2.14（和与积），第 196 页，Theorem 3.10.1(vi)。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，第 127 页，Theorem 6.6.4（Slutsky’s Theorem）。

[^3]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，§2.1，Theorem 2.7(v)、Lemma 2.8，第 10–11 页。$o_P$ 记号见 §2.2，第 12 页。

[^4]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），第 60 页，Theorem 1.11（Slutsky’s theorem）。
