---
title: "次可加遍历定理（Subadditive ergodic theorem）"
aliases: ["次可加遍历定理", "Subadditive ergodic theorem", "Kingman次可加遍历定理", "Kingman subadditive ergodic theorem"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



以下是 Durrett 所述的 Liggett 版本的次可加遍历定理（subadditive ergodic theorem）。Kingman 的原版本要求对所有 $\ell<m<n$ 有 $X_{\ell,n}\le X_{\ell,m}+X_{m,n}$，并假定整个双指标族的分布在平移下不变。此处采用的假设见 Durrett 第 343 页及定理后的 Remark。[^1]

## Liggett 形式的次可加遍历定理

设 $X_{m,n}$ 是以非负整数 $0\le m<n$ 为指标的实随机变量，满足下列条件。[^1]

1. $X_{0,n}\le X_{0,m}+X_{m,n}$ 对 $0<m<n$ 几乎必然成立；
2. 对每个 $k\ge1$，序列 $(X_{nk,(n+1)k})_{n\ge1}$ 严格平稳；
3. 随机序列 $(X_{m,m+k})_{k\ge1}$ 的联合分布不依赖 $m$；
4. $\mathbb EX_{0,1}^+<\infty$，且存在 $c> -\infty$ 使 $\mathbb EX_{0,n}\ge cn$ 对所有 $n$ 成立。

则存在可积 $X_\infty$，使
$$
\frac{X_{0,n}}n\longrightarrow X_\infty
\quad\text{几乎必然且在 }L^1\text{ 中},
\qquad
\mathbb EX_\infty=\inf_{n\ge1}\frac{\mathbb EX_{0,n}}n.
$$
若第 2 项中每一个固定 $k$ 的序列都遍历，极限为上述确定常数。平稳与遍历的定义见[平稳过程（Stationary process）](Stationary-process.md)。

## 例：独立随机矩阵乘积的范数

设 $A_j$ 是同阶独立同分布的可逆随机矩阵，$X_{m,n}=\log\|A_n\cdots A_{m+1}\|$，其中 $\|\cdot\|$ 是算子范数。由 $\|BC\|\le\|B\|\|C\|$ 得条件 1。对每个固定 $k$，第 2 项中的序列是独立同分布的，故平稳且遍历。第 3 项由 $A_j$ 的独立同分布性成立。

令 $\log^+x=\max(\log x,0)$（$x>0$）。若 $\log^+\|A_1\|$ 与 $\log^+\|A_1^{-1}\|$ 可积，由 $\|B\|\ge1/\|B^{-1}\|$ 得
$$
-\sum_{j=1}^n\log^+\|A_j^{-1}\|
\le X_{0,n}\le\sum_{j=1}^n\log^+\|A_j\|.
$$
故条件 4 成立，$n^{-1}\log\|A_n\cdots A_1\|$ 收敛到确定的有限常数。

## 次可加遍历定理的证明

> [!proof]- 证明
> **期望的极限。** 置 $X_{m,m}=0$。由第 1、3 项，$X_{0,n}^+\le\sum_{j=0}^{n-1}X_{j,j+1}^+$ 可积，第 4 项保证负部也可积。记 $a_n=\mathbb EX_{0,n}$，则 $a_{m+n}\le a_m+a_n$。写 $n=qk+r$，$0\le r<k$，有 $a_n\le qa_k+a_r$，故 $\limsup_n a_n/n\le a_k/k$。因此 $a_n/n\to\gamma=\inf_{k\ge1} a_k/k$，且 $\gamma$ 有限。
>
> **上极限。** 固定 $k$，有
> $$
> X_{0,n}\le X_{0,k}+\sum_{j=1}^{q-1}X_{jk,(j+1)k}+X_{qk,n}.
> $$
> 对每个 $r<k$ 及 $\varepsilon>0$，由同分布及可积性，$\sum_{q\ge1}P(|X_{qk,qk+r}|>\varepsilon q)=\sum_{q\ge1}P(|X_{0,r}|>\varepsilon q)<\infty$。故由 Borel–Cantelli 引理，余项除以 $n$ 后几乎必然趋零。由[遍历定理（Ergodic theorem）](Ergodic-theorem.md)，中间各项的平均趋于某个可积变量 $B_k$，$\mathbb E B_k=a_k$。从而 $H=\limsup_n X_{0,n}/n\le B_k/k$，$\mathbb E H\le\gamma$，且 $H^+$ 可积。若第 2 项中的序列皆遍历，则 $B_k=a_k$ 几乎必然，故 $H\le\gamma$。
>
> **下极限。** 记 $L_m=\liminf_{n\to\infty}X_{m,m+n}/n$，$L=L_0$。由第 1 项 $L\le L_m$，由第 3 项二者同分布，故几乎必然对一切 $m$ 有 $L=L_m$。固定 $\varepsilon>0$、$b>0$，令 $Z=\varepsilon+\max(L,-b)$，$Y_{m,n}=X_{m,n}-(n-m)Z$。因 $L^+\le H^+$，$Z$ 可积。对每个 $m$，$Z$ 可以用 $L_m$ 表示，故 $(Y_{m,m+j})_{j\ge1}$ 的分布也与 $m$ 无关。同时 $\liminf_{j\to\infty}Y_{m,m+j}/j\le-\varepsilon$，所以
> $$
> T_m=\inf\{j\ge1:Y_{m,m+j}\le0\}<\infty\quad\text{几乎必然}.
> $$
> 取固定整数 $K$ 足够大，使 $\mathbb E[Y_{0,1}^+\mathbf1_{\{T_0>K\}}]\le\varepsilon$。从 $0$ 起，若当前在 $m$，当 $T_m\le K$ 时前进 $T_m$ 步，否则前进 $1$ 步。若再前进将超过 $n$，把不足 $K$ 步的末段按单步分开。依次对从 $0$ 开始的区间使用第 1 项，则对 $n\ge K$，
> $$
> Y_{0,n}\le\sum_{m=0}^{n-1}Y_{m,m+1}^+\mathbf1_{\{T_m>K\}}
> +\sum_{m=n-K}^{n-1}Y_{m,m+1}^+.
> $$
> 这一步只用逐路径不等式。首项和的期望至多 $n\varepsilon$，末项和的期望至多 $K\mathbb E Y_{0,1}^+$。除以 $n$ 并取极限，得 $\gamma\le 2\varepsilon+\mathbb E[\max(L,-b)]$。令 $\varepsilon\downarrow0$、$b\uparrow\infty$，由负部的单调收敛知 $\mathbb E L\ge\gamma$。结合 $L\le H$ 和 $\mathbb E H\le\gamma$，得到 $L=H=X_\infty$ 几乎必然，极限可积且期望为 $\gamma$。遍历情形再用 $H\le\gamma$ 即得 $X_\infty=\gamma$。
>
> **$L^1$ 收敛。** 也可直接用一致可积性完成最后一步。记 $U_n=X_{0,n}/n$、$V_j=X_{j,j+1}^+$。由 $U_n^+\le n^{-1}\sum_{j=0}^{n-1}V_j$ 和凸性，
> $$
> \sup_n\mathbb E(U_n^+-b)^+\le \mathbb E(V_0-b)^+\to0.
> $$
> 因而正部一致可积，$U_n^+\to X_\infty^+$ 于 $L^1$。又 $\mathbb E U_n\to\mathbb E X_\infty$，所以 $\mathbb E U_n^-\to\mathbb E X_\infty^-$。利用 $\min(U_n^-,X_\infty^-)\to X_\infty^-$ 及支配收敛，得 $\mathbb E|U_n^--X_\infty^-|\to0$。两部分相加即得。

## 例：随机游动访问过的不同点数

设 $(\xi_j)_{j\ge1}$ 严格平稳，$S_n=\sum_{j=1}^n\xi_j$，$X_{m,n}=|\{S_{m+1},\ldots,S_n\}|$，其中竖线表示不同点的个数。将各点同时减去 $S_m$ 不改变点数，故 $X_{m,m+k}$ 只依赖 $\xi_{m+1},\ldots,\xi_{m+k}$，满足第 2、3 项。两段访问点集合的并给出次可加性，且 $0\le X_{m,n}\le n-m$，故 $X_{0,n}/n$ 有几乎必然及 $L^1$ 极限。这是 Durrett 的 Example 6.4.3。[^1]

**注**　上界 $0\le X_{0,n}\le n$ 本身无法保证极限存在。例如确定数列 $n\mathbf1_{\{n\text{ 为奇数}\}}$ 除以 $n$ 后在 $0,1$ 之间交替。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§6.4，第 343–347 页，Theorem 6.4.1、紧随其后的 Remark、Example 6.4.3，以及证明中的式 (6.4.3)–(6.4.5)。上面最后一步改用正部的一致可积性。
