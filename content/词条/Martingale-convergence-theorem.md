---
title: "鞅收敛定理（Martingale convergence theorem）"
aliases: ["鞅收敛定理", "Martingale convergence theorem"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



鞅收敛包含几乎必然收敛、$L^1$ 收敛和 $L^p$ 收敛等不同结论；它们需要的条件不能混同。[^1][^2]

## 几乎必然收敛

若离散[下鞅（Submartingale）](Martingale.md) $X_n$ 满足 $\sup_n\mathbb EX_n^+<\infty$，则存在可积有限随机变量 $X_\infty$，使 $X_n\to X_\infty$ 几乎必然。特别地，非负上鞅几乎必然收敛，且 $\mathbb EX_\infty\le\mathbb EX_0$。

> [!proof]- 证明
> 由[上穿不等式（Upcrossing inequality）](Upcrossing-inequality.md)，对任意有理数 $a<b$，
> $$
> \sup_n\mathbb EU_n[a,b]\le\frac{\sup_n\mathbb EX_n^++|a|}{b-a}<\infty.
> $$
> 单调收敛给出 $U_\infty[a,b]<\infty$ 几乎必然。若上下极限不同，可在两者之间插入有理数 $a<b$，从而有无穷多次上穿，矛盾。因此扩充实数极限存在。
>
> 又因 $\mathbb EX_n\ge\mathbb EX_0$，
> $$
> \mathbb EX_n^- =\mathbb EX_n^+-\mathbb EX_n
> \le\sup_m\mathbb EX_m^+-\mathbb EX_0.
> $$
> 分别对正负部用 Fatou 引理，得极限两部分均可积，故极限有限。对非负上鞅应用此结论于 $-X$，再用 Fatou 引理得到期望不等式。

## 逐位观察均匀变量

取 $U\sim U[0,1)$，$\mathcal F_n$ 只记录 $U$ 落在哪个长度为 $2^{-n}$ 的二进制区间。条件均值 $M_n$ 等于该区间中点。塔式性质给出鞅性，而 $|M_n-U|\le2^{-n-1}$ 同时给出逐点收敛和 $L^1$ 收敛。

## 一致可积与终端表示

对离散可积鞅 $M_n$，下列条件等价：$\{M_n\}$ [一致可积（Uniform integrability）](Uniform-integrability.md)；$M_n$ 在 $L^1$ 中收敛；存在 $Z\in L^1$ 使 $M_n=\mathbb E[Z\mid\mathcal F_n]$。此时也几乎必然收敛，且
$$
M_n=\mathbb E[M_\infty\mid\mathcal F_n],\qquad
\mathbb EM_\infty=\mathbb EM_0.
$$

> [!proof]- 证明
> 一致可积给出 $L^1$ 有界，先由前一结论得几乎必然极限，再由[Vitali 收敛定理（Vitali convergence theorem）](Vitali-convergence-theorem.md)得 $L^1$ 收敛。反之，$L^1$ 收敛族一致可积。若 $M_m\to M_\infty$ 于 $L^1$，固定 $n$ 和 $A\in\mathcal F_n$。对 $m\ge n$，鞅性质给出 $E[M_m1_A]=E[M_n1_A]$，而
> $$|E[(M_m-M_\infty)1_A]|\le E|M_m-M_\infty|\to0.$$
> 因而 $E[M_\infty1_A]=E[M_n1_A]$；结合 $M_n$ 的可积性及 $\mathcal F_n$-可测性，条件期望的定义给出终端表示。
>
> 最后核对该表示确实推出一致可积。记 $Y=E[Z\mid\mathcal G]$，$A_K=\{|Y|>K\}\in\mathcal G$。条件 Jensen 与截断给出
> $$E[|Y|1_{A_K}]\le E[|Z|1_{A_K}]\le\tfrac K2P(A_K)+E[|Z|1_{\{|Z|>K/2\}}].$$
> 由 $KP(A_K)\le E[|Y|1_{A_K}]$ 得
> $$E[|Y|1_{\{|Y|>K\}}]\le2E[|Z|1_{\{|Z|>K/2\}}]\to0,$$
> 右侧不依赖子 $\sigma$-代数 $\mathcal G$，所以全部条件期望组成一致可积族。

## Lp 有界与反例

若 $p>1$ 且 $\sup_n\mathbb E|M_n|^p<\infty$，则 $M_n\to M_\infty$ 几乎必然且在 $L^p$ 中收敛。其证明如下。

> [!proof]- Lp 收敛的证明
> 由 Hölder，$\sup_nE|M_n|\le(\sup_nE|M_n|^p)^{1/p}<\infty$，所以先有几乎必然极限 $M_\infty$。[Doob 最大不等式（Doob maximal inequality）](Doob-maximal-inequality.md)给出
> $$E\max_{k\le n}|M_k|^p\le\left(\frac p{p-1}\right)^p\sup_mE|M_m|^p.$$
> 令 $n\to\infty$ 并用单调收敛，得 $E\sup_k|M_k|^p<\infty$。在共同满测集上 $|M_\infty|\le\sup_k|M_k|$，因此
> $$|M_n-M_\infty|^p\le2^p\sup_k|M_k|^p.$$
> 右侧可积，控制收敛给出 $E|M_n-M_\infty|^p\to0$。

$L^1$ 有界本身不足以推出 $L^1$ 收敛。例如连续抛公平硬币，令 $M_n=2^n1_{\{前n次均为正面\}}$。这是非负鞅，$\mathbb EM_n=1$，但 $M_n\to0$ 几乎必然，所以不能在 $L^1$ 中收敛到该极限。

对于递增 $\mathcal F_n$，取 $M_n=\mathbb E[Z\mid\mathcal F_n]$，其极限为 $\mathbb E[Z\mid\sigma(\bigcup_n\mathcal F_n)]$；递减信息的对应结论见[反向鞅（Reverse martingale）](Reverse-martingale.md)。

> [!proof]- 递增信息下极限的识别
> 记 $\mathcal F_\infty=\sigma(\bigcup_n\mathcal F_n)$。$M_n=E[Z\mid\mathcal F_n]$ 是一致可积鞅，故几乎必然且在 $L^1$ 中收敛于某个 $Y$；以 $\limsup M_n$ 在非有限处置零，可选 $\mathcal F_\infty$-可测版本。
>
> 若 $A\in\mathcal F_k$，对 $n\ge k$ 有 $E[M_n1_A]=E[Z1_A]$。利用 $L^1$ 收敛得到 $E[Y1_A]=E[Z1_A]$，所以此等式对 $A\in\bigcup_k\mathcal F_k$ 均成立。递增 $\sigma$-代数的并是代数；而使该积分等式成立的集合构成 $\lambda$-系：全空间成立，补集由总积分相等得到，可数不交并由可积性得到。因此由 [π–λ 定理（Pi–lambda theorem）](Pi-lambda-theorem.md)，等式推广到全部 $\mathcal F_\infty$。这识别出 $Y=E[Z\mid\mathcal F_\infty]$。[^2]

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett, *Probability: Theory and Examples*, Version 5, January 11, 2019，Theorems 4.2.11–4.2.12、4.4.6、4.6.1、4.6.7–4.6.8。

[^2]: 个人笔记，*Lecture Notes on Stochastic Processes*，Theorems 2.27、2.30、2.49、2.56、2.63–2.64；Remark 2.31。
