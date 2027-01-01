---
title: "Lebesgue 分解的有限类比（A finitary analogue of the Lebesgue decomposition）"
aliases:
  - "Lebesgue 分解的有限类比"
  - "A finitary analogue of the Lebesgue decomposition"
  - "Finitary analogue of the Lebesgue–Radon–Nikodym theorem"
  - "Lebesgue–Radon–Nikodym 定理的有限类比"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



在一个非空有限集上，每个概率测度都关于均匀概率测度绝对连续。Terence Tao 在 §1.2.3 讨论 Lebesgue 分解的有限类比（a finitary analogue of the Lebesgue decomposition），研究一列有限集上的概率测度。关键在于能否对整条子列选取相同的 $\delta$ 和 $N$。[^2]

## 定理

设 $X_n$ 为非空有限集，取幂集为 $\sigma$-代数，$m_n$ 为其上的均匀概率测度，$\mu_n$ 为其上的任意概率测度。记 $|E|$ 为 $E$ 中元素的个数，于是 $m_n(E)=|E|/|X_n|$。可以抽取子列并仍记为 $n$，使每个 $\mu_n$ 有如下三个非负测度之和的表示。[^1][^2]
$$
\mu_n=\mu_{n,\mathrm{ac}}+\mu_{n,\mathrm{sc}}+\mu_{n,\mathrm{pp}},
$$
下标 $\mathrm{ac},\mathrm{sc},\mathrm{pp}$ 的含义由以下三个条件给出。对单个空间上纯点测度和连续测度的定义，见[离散测度与连续测度（discrete and continuous measures）](Discrete-continuous-decomposition.md)。[^2]

1. 一致绝对连续性（uniform absolute continuity）。对每个 $\varepsilon>0$，存在 $\delta>0$，使每个 $n$ 和每个 $E\subseteq X_n$ 都满足 $m_n(E)\le\delta\ \Longrightarrow\ \mu_{n,\mathrm{ac}}(E)\le\varepsilon$。
2. 渐近奇异连续性（asymptotic singular continuity）。存在 $H_n\subseteq X_n$，使 $m_n(H_n)\to0$ 且 $\mu_{n,\mathrm{sc}}(X_n\setminus H_n)=0$，并且 $\sup_{x\in X_n}\mu_{n,\mathrm{sc}}(\{x\})\to0$。
3. 一致纯点性（uniform pure point）。对每个 $\varepsilon>0$，存在正整数 $N$，使对每个 $n$ 都能找到 $E_n\subseteq X_n$，满足 $|E_n|\le N$ 且 $\mu_{n,\mathrm{pp}}(X_n\setminus E_n)\le\varepsilon$。

**注**：每一部分都是总质量不超过 $1$ 的非负测度。分解可以不唯一。例如当所有 $X_n$ 都是同一个单点集时，$\mu_n$ 既可全部放入第一项，也可全部放入第三项。

> [!proof]- 证明
> 沿用笔记定理 1.54 的两次对角线论证。第一步，令[^1]
> $$
> f_n(x)=|X_n|\mu_n(\{x\}),\qquad d\mu_n=f_n\,dm_n,\qquad\int f_n\,dm_n=1.
> $$
> 这里 $f_n$ 是 $\mu_n$ 关于 $m_n$ 的[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)，积分记号见[具有密度的测度（measure with density）](Weighted-measure.md)。对正整数 $k$，令 $\alpha_n(k)=\mu_n(\{f_n\ge k\})\in[0,1]$。依次对 $k=1,2,\ldots$ 抽取嵌套收敛子列，再用[对角线论证（diagonal argument）](Subsequence-principle.md)，可使每个固定 $k$ 都有 $\alpha_n(k)\to c_k$。因为 $\{f_n\ge k\}$ 随 $k$ 增大而缩小，$c_k\downarrow c\in[0,1]$。
>
> 选择严格递增的整数 $N_r$，使 $n\ge N_r$ 时 $|\alpha_n(r)-c_r|<1/r$。对 $N_r\le n<N_{r+1}$ 置 $k_n=r$，在 $n<N_1$ 时置 $k_n=1$。则 $k_n\to\infty$，且对于 $n\ge N_1$，
> $$
> |\alpha_n(k_n)-c|\le1/k_n+|c_{k_n}-c|\longrightarrow0.
> $$
>
> 第二步，取
> $$
> \mu_{n,\mathrm{ac}}=\mu_n|_{\{f_n<k_n\}},\qquad H_n=\{f_n\ge k_n\},\qquad\mu_{n,\mathrm s}=\mu_n|_{H_n},
> $$
> 其中 $\mu_n|_A(E)=\mu_n(E\cap A)$ 是[限制测度（restricted measure）](Restricted-measure.md)。给定 $\varepsilon>0$，先取 $k$ 使 $c_k\le c+\varepsilon/10$。对充分大的 $n$，同时有
> $$
> k_n\ge k,\qquad \alpha_n(k)\le c+\varepsilon/5,\qquad\alpha_n(k_n)\ge c-\varepsilon/5.
> $$
> 由于两个尾集嵌套，
> $$
> \mu_{n,\mathrm{ac}}\{f_n\ge k\}
> =\alpha_n(k)-\alpha_n(k_n)\le2\varepsilon/5.
> $$
> 于是对任意 $E\subseteq X_n$，
> $$
> \begin{aligned}
> \mu_{n,\mathrm{ac}}(E)
> &\le\int_{E\cap\{f_n<k\}}f_n\,dm_n
> +\mu_{n,\mathrm{ac}}\{f_n\ge k\}\\
> &\le k m_n(E)+2\varepsilon/5.
> \end{aligned}
> $$
> 取 $0<\delta<\varepsilon/(5k)$，可对所有充分大的 $n$ 得到所需估计。再将 $\delta$ 缩小到小于其余有限多个 $1/|X_n|$，则对这些指标，$m_n(E)\le\delta$ 蕴含 $E=\varnothing$。这样同一个 $\delta$ 适用于所有 $n$。
>
> 此外，由 $f_n\ge k_n$ 在 $H_n$ 上成立，
> $$
> m_n(H_n)\le\frac1{k_n}\int f_n\,dm_n=\frac1{k_n}\longrightarrow0.
> $$
>
> 第三步，按单点质量再次抽取子列。令 $p_n(x)=\mu_n(\{x\})$、$\beta_n(j)=\mu_n\{p_n\ge1/j\}$。再次应用对角线论证后，可使所有 $\beta_n(j)\to d_j$；此时 $d_j\uparrow d\in[0,1]$。第二次抽取保留第一步已经得到的收敛和统一估计。按第一步相同的分段选择方法取 $j_n\to\infty$，使 $\beta_n(j_n)\to d$。定义
> $$
> \mu_{n,\mathrm{sc}}=\mu_{n,\mathrm s}|_{\{p_n<1/j_n\}},\qquad
> \mu_{n,\mathrm{pp}}=\mu_{n,\mathrm s}|_{\{p_n\ge1/j_n\}}.
> $$
> 三部分相加为 $\mu_n$。$\mu_{n,\mathrm{sc}}$ 集中在 $H_n$ 上，且每个点的质量至多 $1/j_n\to0$，故满足渐近奇异连续性。
>
> 第四步，验证第三个条件。给定 $\varepsilon>0$，取 $j$ 使 $d-d_j<\varepsilon/3$，置 $A_n=\{p_n\ge1/j\}$。由 $\sum_xp_n(x)=1$，有 $|A_n|\le j$。当 $n$ 充分大时，$j_n\ge j$，且
> $$
> \begin{aligned}
> \mu_{n,\mathrm{pp}}(X_n\setminus A_n)
> &\le\mu_n\{1/j_n\le p_n<1/j\}\\
> &=\beta_n(j_n)-\beta_n(j)\\
> &\le|\beta_n(j_n)-d|+(d-d_j)+|d_j-\beta_n(j)|<\varepsilon.
> \end{aligned}
> $$
> 这里第一项和第三项由收敛性各小于 $\varepsilon/3$，第二项由 $j$ 的选取小于 $\varepsilon/3$。对这些指标取 $E_n=A_n$，对有限个早期指标取 $E_n=X_n$，并令 $N$ 为 $j$ 与这些有限基数 $|X_n|$ 的最大值。于是全部指标都满足 $|E_n|\le N$ 及所需质量界。

**注**：原稿第 24 页式 (1.13)–(1.15) 所需的是差 $\alpha_n(k)-\alpha_n(k_n)$ 的上界。因此上面按笔记式 (1.11)–(1.13) 对前者取上界，对后者取下界。极限 $c$ 允许等于 $0$ 或 $1$。[^1][^2]

## 例

取 $X_n=\{1,\ldots,n^2\}$。

- 若 $\mu_n=m_n$，则 $f_n=1$，$c=0$，可全部放入 $\mu_{n,\mathrm{ac}}$。
- 若 $\mu_n$ 为前 $n$ 个点上的均匀分布，则这 $n$ 个点的 $m_n$-测度为 $1/n$，最大单点质量为 $1/n$，可全部放入 $\mu_{n,\mathrm{sc}}$。
- 若 $\mu_n=\delta_1$，则 $f_n(1)=n^2$，故每个固定 $k$ 都有 $\alpha_n(k)\to1$，从而 $c=1$。取 $E_n=\{1\}$ 即可全部放入 $\mu_{n,\mathrm{pp}}$。

**注**：第二个条件是关于一列测度的极限性质。例如上述第二个例子中，对每个固定的 $n$，仍有 $\mu_n\ll m_n$。

## 例：三个分量都非零

仍取 $X_n=\{1,\ldots,n^2\}$，令
$$
\mu_n=\tfrac12 m_n+\frac1{3n}\sum_{j=1}^n\delta_j+\tfrac16\delta_{n^2}.
$$
第一项满足一致绝对连续性，取 $\delta=2\varepsilon$ 即可。第二项集中在前 $n$ 个点上，所占比例为 $1/n$，最大单点质量为 $1/(3n)$，而总质量恒为 $1/3$。第三项只需取 $E_n=\{n^2\}$。

## 抽取子列的必要性

下面的补充例子说明，若要求原序列逐项分解，三个条件未必能同时成立。

将 $1$，$1,2$，$1,2,3$，$\ldots$ 依次连接成一个数列 $(r_n)$。其中 $1\le r_n\le n$，每个正整数都出现无穷次。取 $X_n=\{1,\ldots,2^n\}$，令 $\mu_n$ 是其前 $2^{n-r_n}$ 个点构成的集合 $B_n$ 上的均匀分布。

> [!proof]- 证明
> 假设原序列有满足上述三个条件的分解。取 $\varepsilon=1/4$，由第一、第三个条件得到 $\delta>0$ 和 $N$。取正整数 $r$ 使 $2^{-r}\le\delta$，只考察 $r_n=r$ 的无穷多个指标。
>
> 因三个分量均非负且不超过 $\mu_n$，都集中在 $B_n$ 上。由 $m_n(B_n)=2^{-r}$ 知第一项的总质量至多为 $1/4$。又因 $\mu_n\le 2^r m_n$，第二项的总质量至多为 $2^rm_n(H_n)\to0$。第三项在 $E_n$ 上的质量至多为 $N2^{r-n}$，在补集上至多为 $1/4$。于是沿这列指标有
> $$
> 1=\mu_n(X_n)\le \tfrac12+2^rm_n(H_n)+N2^{r-n},
> $$
> 令 $n\to\infty$ 即得矛盾。

## 习题 1.2.11：一般可测空间

Terence Tao 在习题 1.2.11 中提出一般空间的推广，笔记习题 1.55 将有符号测度的条件写成全变差的估计。下面给出补充解答。[^1][^2]

设 $(X_n,\mathcal A_n)$ 中的单点都可测，$m_n$ 为概率测度，$\mu_n$ 为有限有符号测度，$M=\sup_n|\mu_n|(X_n)<\infty$。抽取子列后，仍可将 $\mu_n$ 写成三个有符号测度之和，使它们的全变差分别满足条件 1、2、3，其中各集合均取可测集。

> [!proof]- 补充证明
> 令 $\lambda_n=|\mu_n|$。由[Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md)，$\lambda_n=f_nm_n+\rho_n$，其中 $f_n\ge0$ 可测且可积，$\rho_n$ 为非负测度，集中在 $m_n$-零集 $Z_n$ 上。令 $f_n$ 在 $Z_n$ 上为零。
>
> 对 $\alpha_n(k)=\int_{\{f_n\ge k\}} f_n\,dm_n\in[0,M]$ 作上面第一步的抽取，得 $k_n\to\infty$ 和 $\alpha_n(k_n)\to c$。置 $H_n=Z_n\cup\{f_n\ge k_n\}$，则 $m_n(H_n)\le M/k_n\to0$。取 $A_n=X_n\setminus H_n$。对充分大的 $n$，第二步的估计给出
> $$
> \lambda_n(E\cap A_n)\le k m_n(E)+\alpha_n(k)-\alpha_n(k_n)
> \le k m_n(E)+2\varepsilon/5.
> $$
> 对有限个其余指标，直接用 $\lambda_n(E\cap A_n)\le k_n m_n(E)$，将 $\delta$ 缩小即可。故 $\lambda_n|_{A_n}$ 满足条件 1。
>
> 令 $p_n(x)=\lambda_n(\{x\})$。每个 $\{p_n\ge1/j\}$ 至多有 $jM$ 个点，因而可测。对 $\beta_n(j)=\lambda_n(\{p_n\ge1/j\})\in[0,M]$ 再作一次对角线论证，得到 $\beta_n(j)\to d_j$、$d_j\uparrow d$ 和 $j_n\to\infty$，使 $\beta_n(j_n)\to d$。令
> $$
> P_n=H_n\cap\{p_n\ge1/j_n\},\qquad C_n=H_n\setminus P_n.
> $$
> 则 $\lambda_n|_{C_n}$ 集中在 $H_n$ 上，单点质量均不超过 $1/j_n$，满足条件 2。选 $j$ 使 $d-d_j<\varepsilon/3$。对充分大的 $n$ 取 $E_n=\{p_n\ge1/j\}$，有
> $$
> \lambda_n(P_n\setminus E_n)\le \beta_n(j_n)-\beta_n(j)<\varepsilon.
> $$
> 对其余有限多个 $n$ 取 $E_n=P_n$，每个 $P_n$ 至多有 $j_nM$ 个点。取共同整数上界即得条件 3。这里无须假定 $X_n$ 有限。
>
> 最后把 $\mu_n$ 分别限制到 $A_n,C_n,P_n$。这三个集合构成可测划分。对任意可测集 $B,E$，全变差的划分公式给出 $|(\mu_n|_B)|(E)=\lambda_n(E\cap B)$。由此得到所需分解。

## 相关词条

[Lebesgue 分解定理（Lebesgue decomposition theorem）](Lebesgue-decomposition-theorem.md) · [一致可积（Uniform integrability）](Uniform-integrability.md) · [离散测度与连续测度（discrete and continuous measures）](Discrete-continuous-decomposition.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: 个人笔记，*Notes on Real Analysis*，第 26–28 页，Theorem 1.54、式 (1.10)–(1.13)、Exercise 1.55。笔记将该推广保留为习题。

[^2]: Terence Tao，*An epsilon of room: pages from year three of a mathematical blog*，合订稿，§1.2.3，第 23–25 页，Theorem 1.2.9（Finitary analogue of the Lebesgue–Radon–Nikodym theorem）、式 (1.12)–(1.15)、Exercise 1.2.11。
