---
title: "Radon–Nikodym 定理（Radon–Nikodym theorem）"
aliases:
  - "Radon–Nikodym 定理"
  - "Radon–Nikodym theorem"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Radon–Nikodym 定理说明，在 $\sigma$-有限框架中，[绝对连续性（absolute continuity of measures）](Absolute-continuity-of-measures.md)正是测度具有密度的条件。它把集合函数转化为可测函数。[^1]

## 定理

设 $\mu,\nu$ 是同一可测空间 $(X,\mathcal A)$ 上的 $\sigma$-有限非负测度。若 $\nu\ll\mu$（$\nu$ 相对于 $\mu$ [绝对连续（absolutely continuous）](Absolute-continuity-of-measures.md)），则存在非负可测、$\mu$-几乎处处有限的函数 $f$，使
$$
\nu(E)=\int_Ef\,d\mu\qquad(E\in\mathcal A).
$$
任意两个这样的函数 $\mu$-几乎处处相等，其[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)记为 $d\nu/d\mu$。若 $\nu(X)<\infty$，则 $f\in L^1(\mu)$，其中 $L^1$ 及其指定实数、复数值域的写法见 [Lp 空间（Lp space）](Lp-space.md)；仅有 $\sigma$-有限性时不能推出全局可积。[^1][^2]

更一般地，若 $\nu$ 是 $\sigma$-有限有符号测度，则可取实值可测 $f$，其[正、负部分（positive and negative parts）](Measurable-function.md) $f^+,f^-$ 至少一个可积。若 $\nu$ 是有限有符号或复测度，则可取 $f\in L^1(\mu;\mathbb R)$ 或 $L^1(\mu;\mathbb C)$。[^1]

> [!proof]- 证明：密度最大化
> 按个人笔记的密度最大化、剩余测度与有限分块方法证明。[^3]
>
> 第一步：有限非负测度的最大密度。 暂不假定 $\nu\ll\mu$，只设 $\mu(X),\nu(X)<\infty$。令
> $$
> \mathcal H=\{h\ge0\text{ 可测}:\ \int_Eh\,d\mu\le\nu(E)\text{ 对所有 }E\in\mathcal A\},
> \qquad M=\sup_{h\in\mathcal H}\int h\,d\mu.
> $$
> $0\in\mathcal H$ 且 $0\le M\le\nu(X)<\infty$。若 $h,k\in\mathcal H$，将 $E$ 按 $\{h\ge k\}$ 分割可得
> $$
> \int_E\max(h,k)\,d\mu
> =\int_{E\cap\{h\ge k\}}h\,d\mu+\int_{E\cap\{h<k\}}k\,d\mu
> \le\nu(E),
> $$
> 故 $\mathcal H$ 对取最大值封闭。选 $h_n\in\mathcal H$ 使 $\int h_n\,d\mu\to M$，令 $g_n=\max(h_1,\ldots,h_n)\uparrow f$。[单调收敛定理（monotone convergence theorem）](Monotone-convergence-theorem.md)给出 $f\in\mathcal H$ 及 $\int f\,d\mu=M$。因此 $f<\infty$ 几乎处处，可在其无穷值零集上改取 $0$。
>
> 第二步：剩余测度集中在零集上。 记 $f\mu$ 为[密度定义的测度（measure defined by a density）](Weighted-measure.md)，令 $\rho=\nu-f\mu$。两项均有限且 $f\mu\le\nu$，所以 $\rho$ 是有限非负测度。对每个正整数 $j$，给有符号测度 $\rho-\mu/j$ 作 [Hahn 划分（Hahn decomposition）](Hahn-decomposition-theorem.md)，正、负块记作 $P_j,Q_j$。
>
> 对任意 $E$，$\rho(E\cap P_j)\ge\mu(E\cap P_j)/j$，故
> $$
> \int_E(f+j^{-1}1_{P_j})\,d\mu
> \le(f\mu)(E)+\rho(E\cap P_j)\le\nu(E).
> $$
> 若 $\mu(P_j)>0$，这个新密度的总积分严格大于 $M$，矛盾。因此 $\mu(P_j)=0$。令 $P=\bigcup_jP_j$、$Q=X\setminus P$，则 $\mu(P)=0$；又 $Q\subseteq Q_j$，从而
> $$
> 0\le\rho(Q)\le\mu(Q)/j\le\mu(X)/j\longrightarrow0.
> $$
> 故 $\rho\perp\mu$。若现在加上 $\nu\ll\mu$，则 $0\le\rho\le\nu$ 给出 $\rho\ll\mu$，于是 $\rho(P)=\rho(Q)=0$，即 $\nu=f\mu$。注意前半段也给出了有限非负测度的 Lebesgue 分解。
>
> 第三步：$\sigma$-有限分块与唯一性。 选递增可测覆盖 $A_n,B_n$，使 $\mu(A_n),\nu(B_n)<\infty$。令 $C_n=A_n\cap B_n$，并不交化为 $D_1=C_1$、$D_n=C_n\setminus C_{n-1}$。每块上应用有限情形得密度 $f_n$，令 $f=\sum_nf_n1_{D_n}$。由非负积分的可数可加性，对任意可测 $E$，
> $$
> \int_Ef\,d\mu=\sum_n\int_{E\cap D_n}f_n\,d\mu
> =\sum_n\nu(E\cap D_n)=\nu(E).
> $$
> 各块的无穷值零集之并仍是零集，故可取 $f$ 有限的版本。
>
> 若 $g$ 是另一密度，在 $E_{n,k}=D_n\cap\{f\ge g+1/k\}$ 上两个积分均不超过 $\nu(D_n)<\infty$，因此可以相减：
> $$
> 0=\int_{E_{n,k}}(f-g)\,d\mu\ge k^{-1}\mu(E_{n,k}).
> $$
> 对 $n,k$ 取可数并，得 $\mu(f>g)=0$；交换二者得唯一性。
>
> 第四步：有符号与复测度。 对 $\sigma$-有限有符号 $\nu$ 的 [Jordan 部分（Jordan components）](Jordan-decomposition-theorem.md) $\nu^+,\nu^-$ 分别构造非负密度 $f_+,f_-$。它们互相奇异，可把密度分别取在 Hahn 正、负块上，故 $f=f_+-f_-$ 满足 $f^+=f_+$、$f^-=f_-$ 几乎处处，且至少一个积分有限。有限 $\nu$ 时 $\int|f|\,d\mu=|\nu|(X)<\infty$。复测度分别处理实部、虚部；所得两个实值密度均可积，组合即为复值 $L^1$ 密度。唯一性对实虚部或共同有限分块分别使用上一步。

## 为什么密度只在几乎处处意义下唯一

若 $f,g\ge0$ 都给出同一个有限测度的密度，在 $E_k=\{f\ge g+1/k\}$ 上就有 $\mu(E_k)/k\le\int_{E_k}(f-g)\,d\mu=0$。对 $k\ge1$ 取并得 $\mu\{f>g\}=0$，再交换 $f,g$ 即可。

## 绝对连续性与密度表示

在 $[0,1]$ 的 Borel 集上，[Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md) $m$ 对[计数测度（Counting measure）](Counting-measure.md) $\#$ 绝对连续，因为计数测度唯一零集是空集。但不存在 $m=f\#$：每个单点应给出 $f(x)=0$，于是总积分也为零。这里参考测度不 $\sigma$-有限。[^1]

## 密度的可积性

相反，$m$ 相对于自身的密度为 $1$，在 $\mathbb R$ 上它不属于 $L^1(m)$。这解释了为何有限 $\nu$ 版本与 $\sigma$-有限版本的可积性结论必须分开。

## 相关词条

[RN导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md) · [Lebesgue分解（Lebesgue decomposition）](Lebesgue-decomposition-theorem.md) · [Hahn分解（Hahn decomposition）](Hahn-decomposition-theorem.md)

[分析学](../测度论导航.md) · [测度（Measure）](Measure.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，2nd ed.，Wiley，1999，Theorems 3.8、3.12；第3章 Exercise 13(a)。

[^2]: Richard F. Bass，*Real Analysis for Graduate Students*，version 4.3，2022，Theorem 13.4；Exercises 13.1、13.3。

[^3]: 个人笔记，*Notes on Real Analysis*，Theorem 1.46；Exercises 1.37、1.47；Corollary 1.48 及相应证明。
