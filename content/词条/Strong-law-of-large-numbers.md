---
title: "强大数定律（Strong law of large numbers）"
aliases: ["强大数定律", "Strong law of large numbers"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



强大数定律（strong law of large numbers）说明，在独立同分布且绝对可积的条件下，样本平均几乎必然收敛到共同的期望。[^1]

## 独立同分布的可积随机变量

若 $X_n$ 独立同分布，$\mathbb E|X_1|<\infty$，则
$$
\frac{X_1+\cdots+X_n}{n}\longrightarrow\mathbb EX_1\quad\text{几乎必然}.
$$
即 $P\{\omega:\lim_{n\to\infty}n^{-1}\sum_{k=1}^nX_k(\omega)=\mathbb EX_1\}=1$。以下证明使用独立随机级数与 [Kronecker 引理（Kronecker lemma）](Kronecker-lemma.md)。

> [!proof]- 证明
> 令 $Y_k=X_k1_{\{|X_k|\le k\}}$。由尾积分公式，
> $$
> \sum_{k\ge1}P(X_k\ne Y_k)=\sum_{k\ge1}P(|X_1|>k)\le\mathbb E|X_1|<\infty.
> $$
> [Borel–Cantelli 引理（Borel–Cantelli lemma）](Borel-Cantelli-lemma.md)说明几乎必然只有有限项发生截断，故两组部分和之差除以 $n$ 趋零。
>
> 再证明方差可求和。非负项交换求和后，
> $$
> \sum_{k\ge1}\frac{\operatorname{Var}(Y_k)}{k^2}
> \le\mathbb E\!\left[X_1^2\sum_{k\ge\max(1,\lceil|X_1|\rceil)}k^{-2}\right]
> \le C\mathbb E|X_1|<\infty.
> $$
> 最后的不等式在 $|X_1|\le1$ 时用 $X_1^2\le|X_1|$，在 $|X_1|>1$ 时用 $\sum_{k\ge m}k^{-2}\le2/m$，两种情形均可取 $C=2$。
>
> 由独立性和方差级数收敛，应用 Durrett 的 Theorem 2.5.6（见 [Kolmogorov 极大不等式（Kolmogorov maximal inequality）](Kolmogorov-maximal-inequality.md) 的推论），得到 $\sum_k(Y_k-\mathbb EY_k)/k$ 几乎必然收敛。于是 Kronecker 引理给出
> $$
> \frac1n\sum_{k\le n}(Y_k-\mathbb EY_k)\to0\quad\text{几乎必然}.
> $$
> 由同分布性，$\mathbb EY_k=\mathbb E[X_1 1_{\{|X_1|\le k\}}]$，故控制收敛给出 $\mathbb EY_k\to\mathbb EX_1$，其 Cesàro 平均亦趋于同一极限；加回有限次截断误差即得结论。

## 例：相对频率的几乎必然收敛

对独立同分布的 $X_i$ 和固定的 Borel 集 $A$，令 $Y_i=\mathbf1_{\{X_i\in A\}}$。由于 $Y_i$ 总是可积，落在 $A$ 中的相对频率 $n^{-1}\sum_{i=1}^nY_i$几乎必然趋于 $P(X_1\in A)$。即使 $X_i$ 本身没有有限均值，这个频率结论仍然成立。

## Etemadi 的强大数定律

Etemadi 的版本把“相互独立”放宽为“两两独立”，仍要求同分布与绝对可积。上面使用独立级数的证明不能直接用于这个更弱的假设。Durrett Theorem 2.4.1 的证明改用非负变量、子列 $n_m=\lfloor\alpha^m\rfloor$（$\alpha>1$）上的方差估计和单调性，再取 $\alpha\downarrow1$。[^1]

## 可积性的必要性

对独立同分布序列，记 $S_n=\sum_{k=1}^nX_k$。若 $\mathbb E|X_1|=\infty$，则 $\sum_nP(|X_n|>n)=\infty$，由[Borel–Cantelli 引理（Borel–Cantelli lemma）](Borel-Cantelli-lemma.md)的独立版本，$|X_n|>n$ 无限多次发生。但若 $S_n/n$ 收敛到有限值，就有
$$
X_n/n=S_n/n-\frac{n-1}{n}\,S_{n-1}/(n-1)\to0,
$$
产生矛盾。因此此时 $S_n/n$ 几乎必然不可能收敛到有限值。若正部期望无穷、负部期望有限，则 $S_n/n\to+\infty$ 几乎必然成立。对每个正整数 $M$，可对 $X_k\wedge M$ 应用可积情形的结论，得到 $\liminf_n S_n/n\ge\mathbb E(X_1\wedge M)$。对可数个 $M$ 取交并令 $M\to\infty$ 即得。

大数定律不单独给出中心化和的精确波动尺度。独立同分布、零均值且有限正方差情形的几乎必然上下极限见[重对数律（Law of the iterated logarithm）](Law-of-the-iterated-logarithm.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，Theorem 2.3.8，第 70 页，Theorems 2.4.1（Etemadi 的证明）、2.4.5，第 76–78 页，Theorems 2.5.6、2.5.9–2.5.10，第 84–87 页。
