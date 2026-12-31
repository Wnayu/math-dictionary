---
title: "鞅中心极限定理（Martingale central limit theorem）"
aliases: ["鞅中心极限定理", "Martingale central limit theorem", "鞅函数型中心极限定理", "Martingale functional central limit theorem", "条件Lindeberg条件"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



鞅差阵列的中心极限定理（martingale central limit theorem）在条件方差和与条件 Lindeberg 条件的假设下给出正态极限。函数型结论还涉及每个时刻以前的条件方差和。[^1][^2]

## 鞅差阵列的中心极限定理

对每个 $n$，设 $\mathcal F_{n,0}\subseteq\cdots\subseteq\mathcal F_{n,n}$ 为[滤过（Filtration）](Filtration.md)，实变量 $X_{n,k}\in L^2$ 对 $\mathcal F_{n,k}$ 可测，且
$$
E[X_{n,k}\mid\mathcal F_{n,k-1}]=0,\qquad 1\le k\le n.
$$
称其为鞅差阵列（martingale difference array）；每一行的部分和是[鞅（Martingale）](Martingale.md)。不同的行之间不要求独立。定义
$$
S_{n,j}=\sum_{k=1}^jX_{n,k},\qquad
V_{n,j}=\sum_{k=1}^jE[X_{n,k}^2\mid\mathcal F_{n,k-1}],\qquad S_{n,0}=V_{n,0}=0.
$$
这里 $V_{n,j}$ 是前 $j$ 项的条件方差之和；条件均值为零使条件二阶矩等于条件方差。

若 $V_{n,n}\xrightarrow P1$，并且对每个 $\varepsilon>0$，条件 Lindeberg 条件（conditional Lindeberg condition）[^2]
$$
L_n(\varepsilon)=\sum_{k=1}^nE[X_{n,k}^2 1_{\{|X_{n,k}|>\varepsilon\}}\mid\mathcal F_{n,k-1}]
\xrightarrow P0
$$
成立，则 $S_{n,n}\Rightarrow N(0,1)$。符号 $\xrightarrow P$、$\Rightarrow$ 分别是[依概率收敛与依分布收敛（Convergence in probability and in distribution）](Convergence-of-random-variables.md)。这是 Slud 的 Theorem 4.1 取 $t=1$ 的情形，其中式 (4.3) 因各项的条件均值为零而自动成立。[^2]

## 例：可预测系数与独立随机符号

令 $\xi_k$ 独立且各以相同概率取值 $\pm1$，$\mathcal F_{n,k}=\sigma(\xi_1,\ldots,\xi_k)$，$\mathcal F_{n,0}$ 为平凡 $\sigma$-代数。设有界的 $a_{n,k}$ 关于 $\mathcal F_{n,k-1}$ 可测，令 $X_{n,k}=a_{n,k}\xi_k$。于是 $V_{n,n}=\sum_{k=1}^n a_{n,k}^2$ 且 $L_n(\varepsilon)=\sum_{k=1}^n a_{n,k}^2\mathbf1_{\{|a_{n,k}|>\varepsilon\}}$。若前者依概率趋于 $1$，且 $\max_k|a_{n,k}|\xrightarrow P0$，则 $P(L_n(\varepsilon)>0)\le P(\max_k |a_{n,k}|>\varepsilon)\to0$，故适用上述定理。

## 鞅的函数型中心极限定理

若加强为对每个 $t\in[0,1]$ 都有
$$
V_{n,\lfloor nt\rfloor}\xrightarrow P t,
$$
并保留上述条件 Lindeberg 条件，则线性插值过程
$$
W_n(t)=S_{n,k}+(nt-k)X_{n,k+1},\quad
k=\lfloor nt\rfloor<n,\qquad W_n(1)=S_{n,n},
$$
满足 $W_n\Rightarrow B$。这里 $\lfloor u\rfloor$ 是不超过 $u$ 的最大整数，$B$ 为标准[Brownian 运动（Brownian motion）](Brownian-motion.md)；收敛发生在 $C([0,1])$ 的 Borel 概率测度上，使用一致距离 $d(f,g)=\sup_{0\le t\le1}|f(t)-g(t)|$。该路径空间是[Polish 空间（Polish space）](Polish-space.md)。这是 Durrett 的 Theorem 8.2.4（Lindeberg–Feller theorem for martingales）。[^1]

**反例**　取 $m=\lfloor n/2\rfloor$，$n\ge2$，在前例中令 $a_{n,k}=m^{-1/2}\mathbf1_{\{k\le m\}}$。此时 $V_{n,n}=1$ 且条件 Lindeberg 条件成立，但 $W_n(1/2)=W_n(1)$，其分布趋于 $N(0,1)$，而 $B_{1/2}$ 的分布为 $N(0,1/2)$。故仅控制终点不够。

若每一行各项独立且取**该行的自然滤过**，则条件方差等于无条件方差，条件 Lindeberg 条件也化为通常的 Lindeberg 条件，参见[Lindeberg–Feller 定理（Lindeberg–Feller theorem）](Lindeberg-Feller-theorem.md)。若只知行内独立，给定更大的滤过后不一定保留这一步。

> [!proof]- Durrett 的截断与嵌入证明思路
> 对 $j\ge1$ 取严格递增的 $N_j$，使 $n\ge N_j$ 时 $P(j^2 L_n(1/j)>1/j)\le 1/j$。在 $N_j\le n<N_{j+1}$ 上取 $a_n=1/j$，得到趋零的确定数 $a_n$，使 $a_n^{-2}L_n(a_n)\to0$ 依概率。把每项截断并重新中心化：
> $$
> \widetilde X_{n,k}=X_{n,k}1_{\{|X_{n,k}|\le a_n\}}
> -E[X_{n,k}1_{\{|X_{n,k}|\le a_n\}}\mid\mathcal F_{n,k-1}].
> $$
> 则 $|\widetilde X_{n,k}|\le2a_n$，其累计条件方差与原来之差被 $2L_n(a_n)$ 控制。对大跳事件 $A_{n,k}=\{|X_{n,k}|>a_n\}$，Durrett 的 Lemma 8.2.7给出，对任意 $\delta>0$，
> $$
> P\Bigl(\bigcup_{k\le n}A_{n,k}\Bigr)
> \le\delta+P\left(\sum_{k\le n}P(A_{n,k}\mid\mathcal F_{n,k-1})>\delta\right).
> $$
> 右侧条件概率和不超过 $a_n^{-2}L_n(a_n)$，先令 $n\to\infty$，再令 $\delta\downarrow0$，得原阵列中出现任一 $|X_{n,k}|>a_n$ 的概率趋零。重新中心化对任一部分和造成的误差至多为 $a_n^{-1}L_n(a_n)$。故整条插值路径之差的一致范数依概率趋零。
>
> 对截断后的有界鞅差，以下仍记作 $X_{n,k}$、$V_{n,k}$。只保留 $V_{n,k-1}\le2$ 时的第 $k$ 项，改变整行的概率趋于零，且新的 $V_{n,n}\le2+4a_n^2$。Durrett 的嵌入论证在扩充的空间上用 Brownian 运动在递增停时 $T_{n,k}$ 处的值表示部分和的联合分布。其时间增量的条件均值对应于条件方差，条件二阶矩由常数乘相应的条件四阶矩控制。由 $|X_{n,k}|^4\le4a_n^2 |X_{n,k}|^2$ 和鞅差正交性，在该构造中得到 $\mathbb E|T_{n,j}-V_{n,j}|^2\le C a_n^2(2+4a_n^2)$。这些条件矩关系用到嵌入的具体构造，仅凭部分和同分布不能推出。
>
> 在函数型假设下，对于每个固定 $t$，$T_{n,\lfloor nt\rfloor}\to t$ 依概率成立。先取有限等距分点，再由单调性在相邻分点间夹逼，得到 $\max_{j\le n}|T_{n,j}-j/n|\to0$ 依概率成立。由 Brownian 路径在紧区间的一致连续性及线性插值，得到路径收敛。若只取终点，则无需此一致估计。
>
> 这里概述了 Durrett 的证明。嵌入和矩估计见 Theorem 8.2.1 后的说明及 Theorem 8.2.3 的证明。对于一般给定滤过的阵列，也可直接应用 Slud 的 Theorem 4.1。该书使用阶梯过程，其与线性插值的一致距离至多为 $\max_k |X_{n,k}|$，由上述并事件估计依概率趋于零。[^1][^2]

## 鞅差序列与平稳遍历情形

设 $(D_k,\mathcal F_k)$ 为平方可积鞅差序列，$M_j=\sum_{k=1}^jD_k$，并令 $M(u)$ 在整数时刻等于 $M_j$、在相邻整数间线性插值。若
$$
\frac1n\sum_{k=1}^nE[D_k^2\mid\mathcal F_{k-1}]\xrightarrow P\sigma^2>0,
\qquad
\frac1n\sum_{k=1}^nE[D_k^2 1_{\{|D_k|>\varepsilon\sqrt n\}}]\to0
\quad(\varepsilon>0),
$$
则 $n^{-1/2}M(n\,\cdot)\Rightarrow\sigma B$ 于 $C([0,1])$。第二条件由 Markov 不等式保证归一化阵列的条件 Lindeberg 和依概率趋零；第一条件在 $\lfloor nt\rfloor$ 使用即可得到时间 $t$ 的方差极限。这是 Durrett 的 Theorem 8.2.8。[^1]

特别地，若 $(D_k)_{k\in\mathbb Z}$ [严格平稳且遍历（Strictly stationary and ergodic）](Stationary-process.md)，$ED_0^2=\sigma^2<\infty$，并对自然过去滤过 $\mathcal F_k=\sigma(D_j:j\le k)$ 满足鞅差条件，则同一函数型结论成立（Durrett Theorem 8.3.1）。

> [!proof]- 证明：平稳遍历推论
> $U_k=E[D_k^2\mid\mathcal F_{k-1}]$ 可以取为同一个过去序列函数的平移，因而也是平稳遍历序列。由[遍历定理（Ergodic theorem）](Ergodic-theorem.md)，$n^{-1}\sum_{k=1}^nU_k\to EU_0=\sigma^2$ 几乎必然。又由同分布及控制收敛，
> $$
> \frac1n\sum_{k=1}^nE[D_k^2 1_{\{|D_k|>\varepsilon\sqrt n\}}]
> =E[D_0^2 1_{\{|D_0|>\varepsilon\sqrt n\}}]\to0.
> $$
> 当 $\sigma^2>0$ 时应用单序列定理。若 $\sigma^2=0$，每个 $D_k=0$ 几乎必然，在可数个时刻取共同满测集后过程恒为零，结论退化为零过程。

## 反例：无条件方差相同而极限分布不同

令 $Z$ 以相同概率取 $1,2$，$(\xi_k)$ 为独立等概率取 $\pm1$ 的变量，并与 $Z$ 独立。取 $X_{n,k}=Z\xi_k/\sqrt n$、$\mathcal F_{n,k}=\sigma(Z,\xi_1,\ldots,\xi_k)$，则这是鞅差阵列，且各项一致有界趋零，但
$$
V_{n,n}=Z^2,\qquad \sum_kEX_{n,k}^2=EZ^2=5/2.
$$
条件于 $Z$ 使用独立中心极限定理，极限分布是 $\tfrac12N(0,1)+\tfrac12N(0,4)$，并非 $N(0,5/2)$。前者的四阶矩为 $3(1+16)/2=51/2$，后者的四阶矩为 $3(5/2)^2=75/4$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§§8.2–8.3，第 396–402 页，Theorems 8.2.1、8.2.3–8.2.4、8.2.8、8.3.1 和 Lemmas 8.2.5–8.2.7。

[^2]: Eric V. Slud，[Martingale Methods in Statistics](https://www.math.umd.edu/~evs/s710/MtgNotes.pdf#page=67)，2003，第 4 章，第 63–64 页，Theorem 4.1 的单时刻结论及 Remark 4.1（conditional Lindeberg condition）。
