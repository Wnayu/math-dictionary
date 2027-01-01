---
title: "可选停止定理（Optional stopping theorem）"
aliases: ["可选停止定理", "Optional stopping theorem", "可选抽样定理", "Optional sampling theorem"]
type: theorem
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



可选停止定理（optional stopping theorem）也称可选抽样定理（optional sampling theorem）。下文先给出有界停时的条件期望等式，再给出无界停时的几组充分条件。[^1][^2][^4]

## 有界停时的可选停止定理

设 $M_n$ 是可积[鞅（Martingale）](Martingale.md)，$S\le T\le N$ 是[停时（Stopping time）](Stopping-time.md)，$N$ 为确定整数，则
$$
\mathbb E[M_T\mid\mathcal F_S]=M_S.
$$
对下鞅将等号改为 $\ge$，对上鞅改为 $\le$。[^3] 对连续时间的右连续鞅及有界停时，这一等式见 Le Gall 的 Corollary 3.23。[^2]

> [!proof]- 离散时间的证明
> 首先，$M_S,M_T$ 可积，因为 $S,T\le N$ 且 $E\sum_{k=0}^N|M_k|<\infty$。逐路径展开停止前后之差，得到
> $$
> M_T-M_S=\sum_{k=1}^N1_{\{S<k\le T\}}(M_k-M_{k-1}).
> $$
> 任取 $A\in\mathcal F_S$。由于
> $$
> A\cap\{S<k\le T\}
> =\bigl(A\cap\{S\le k-1\}\bigr)\cap\{T>k-1\}\in\mathcal F_{k-1},
> $$
> 条件期望给出
> $$
> E[1_A1_{\{S<k\le T\}}(M_k-M_{k-1})]
> =E\!\left[1_A1_{\{S<k\le T\}}E[M_k-M_{k-1}\mid\mathcal F_{k-1}]\right]=0.
> $$
> 有限求和后即得 $E[1_A M_T]=E[1_A M_S]$。又 $M_S$ 为 $\mathcal F_S$-可测，因此这是所求条件期望等式。下鞅与上鞅的情形在每个增量的条件期望处分别使用 $\ge0$ 与 $\le0$。
>
> 也可以按停时的取值分层，把结论直接归结到确定终值 $M_N$。任取停时 $U\le N$ 和 $A\in\mathcal F_U$，因为 $A\cap\{U=k\}\in\mathcal F_k$，
> $$
> \begin{aligned}
> E[1_A M_U]
> &=\sum_{k=0}^N E[1_{A\cap\{U=k\}}M_k]\\
> &=\sum_{k=0}^N E[1_{A\cap\{U=k\}}E(M_N\mid\mathcal F_k)]\\
> &=\sum_{k=0}^N E[1_{A\cap\{U=k\}}M_N]
> =E[1_A M_N].
> \end{aligned}
> $$
> 于是 $M_U=E[M_N\mid\mathcal F_U]$。分别取 $U=T,S$，再用 $\mathcal F_S\subseteq\mathcal F_T$ 及塔式性质，便有
> $$
> E[M_T\mid\mathcal F_S]
> =E[E(M_N\mid\mathcal F_T)\mid\mathcal F_S]
> =E[M_N\mid\mathcal F_S]=M_S.
> $$
> 以上两种推导均得到有界停时的可选抽样公式。

## 无界停时的充分条件

若 $T<\infty$ 几乎必然，且停止族 $(M_{n\wedge T})_{n\ge0}$ [一致可积（Uniform integrability）](Uniform-integrability.md)，则
$$
\mathbb E M_T=\mathbb E M_0.
$$
若离散时间鞅 $(M_n)$ 本身一致可积，则对任意 $S\le T\le\infty$ 有 $\mathbb E[M_T\mid\mathcal F_S]=M_S$，其中 $M_\infty$ 为 $L^1$ 极限。连续时间右连续一致可积鞅的相应结论见 Le Gall 的 Theorem 3.22。[^2] 另有一组保证离散时间停止族一致可积的充分条件[^1][^3]
$$
\mathbb ET<\infty,\qquad
\mathbb E[|M_{n+1}-M_n|\mid\mathcal F_n]\le C
$$
对所有 $n$ 成立，$C$ 为确定有限常数。

> [!proof]- 无界停时的极限步骤
> 先设 $T<\infty$ 几乎必然。有界停止给出 $EM_{n\wedge T}=EM_0$；逐路径有 $M_{n\wedge T}\to M_T$。若停止族一致可积，则由一致可积与几乎必然收敛推出 $L^1$ 收敛，故 $EM_T=EM_0$。
>
> 现在详细核实正文的$\mathbb E T<\infty$ 且条件绝对一阶矩有界的情形。令
> $$
> Z=|M_0|+\sum_{k=0}^\infty1_{\{T>k\}}|M_{k+1}-M_k|.
> $$
> 对所有 $n$，三角不等式给出 $|M_{n\wedge T}|\le Z$。由 Tonelli 定理及 $\{T>k\}\in\mathcal F_k$，
> $$
> \begin{aligned}
> EZ
> &=E|M_0|+\sum_{k=0}^\infty E\!\left[1_{\{T>k\}}E(|M_{k+1}-M_k|\mid\mathcal F_k)\right]\\
> &\le E|M_0|+C\sum_{k=0}^\infty P(T>k)
> =E|M_0|+CET<\infty.
> \end{aligned}
> $$
> 所以停止族有共同可积控制，特别地一致可积，前一步适用。[^3]
>
> 最后说明整个鞅一致可积时的条件版本，包括无限停时。由[鞅收敛定理（Martingale convergence theorem）](Martingale-convergence-theorem.md)，$M_n\to M_\infty$ 在 $L^1$ 中且几乎必然，并且 $M_n=E[M_\infty\mid\mathcal F_n]$。对任意停时 $U$，在 $\{U=\infty\}$ 上约定 $M_U=M_\infty$。Fatou 引理和有界停止给出
> $$
> E|M_U|\le\liminf_n E|M_{U\wedge n}|
> \le\sup_n E|M_n|<\infty.
> $$
> 任取 $A\in\mathcal F_U$，有 $A\cap\{U=k\}\in\mathcal F_k$，故
> $$
> E[1_{A\cap\{U=k\}}M_\infty]
> =E[1_{A\cap\{U=k\}}M_k].
> $$
> 对 $k\ge0$ 求和，并在 $\{U=\infty\}$ 上使用 $M_U=M_\infty$，得到 $E[M_\infty\mid\mathcal F_U]=M_U$；求和由 $M_U,M_\infty$ 的可积性保证。于是当 $S\le T\le\infty$ 时，$\mathcal F_S\subseteq\mathcal F_T$，塔式性质给出
> $$
> E[M_T\mid\mathcal F_S]
> =E[E[M_\infty\mid\mathcal F_T]\mid\mathcal F_S]
> =E[M_\infty\mid\mathcal F_S]=M_S.
> $$

## 例：简单对称随机游动的退出分布

从 $0$ 出发作简单对称随机游动，令 $T$ 为首次到达 $-2$ 或 $3$ 的时刻。若在 $5k$ 步时尚在区间内，再连续五次向右必已到达边界。因此 $P(T>5k)\le(1-2^{-5})^k$，故 $T<\infty$ 几乎必然。$S_{T\wedge n}$ 有界，所以 $\mathbb E S_T=0$。记 $p=P(S_T=3)$，由 $3p-2(1-p)=0$ 得 $p=2/5$。

## 反例：几乎必然有限的停时

令 $S_n$ 为从 $0$ 出发的一维简单对称[随机游动（Random walk）](Random-walk.md)，$T=\inf\{n:S_n=1\}$。由一维简单对称随机游动的[常返性（recurrence）](Recurrence-and-transience.md)，$T<\infty$ 几乎必然；但 $S_T=1$、$S_0=0$，所以期望不相等。停止族不一致可积，且增量的绝对值为 $1$，故由上面的充分条件反推 $\mathbb ET=\infty$。[^1]

**注**：对离散时间非负上鞅，取 $M_\infty=\lim_n M_n$（几乎必然存在），由 Fatou 引理可得任意停时 $T$ 满足 $\mathbb E M_T\le\mathbb EM_0$，但一般不能把不等号改为等号。随机积分中的[局部鞅（Local martingale）](Local-martingale.md)还需要先局部化，不能直接套用可积鞅版本。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 222、235、255–256 页，Example 4.2.13、Theorem 4.4.1、Theorems 4.8.1、4.8.3–4.8.5。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§3.4，第 59–61 页，Theorem 3.22、Corollary 3.23（optional stopping）。

[^3]: 个人笔记，*Lecture Notes on Stochastic Processes*，第 43、47–49 页，Lemma 2.62、Theorems 2.63、2.73、2.76、2.79、Remark 2.77。

[^4]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 104 页，Theorem 6.12（optional sampling, Doob）。
