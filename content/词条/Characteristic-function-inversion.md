---
title: "特征函数反演（Characteristic function inversion）"
aliases: ["特征函数反演", "Characteristic function inversion"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



反演公式说明[特征函数（Characteristic function）](Characteristic-function.md)包含全部分布信息，也说明何时可以由它恢复概率密度。[^1]

## 区间反演公式

设 $\mu$ 为实轴上的概率测度，$\varphi(t)=\int e^{itx}\mu(dx)$。对任意有限实数 $a<b$，
$$
\lim_{T\to\infty}\frac1{2\pi}\int_{-T}^{T}
\frac{e^{-ita}-e^{-itb}}{it}\varphi(t)\,dt
=\mu((a,b))+\frac{\mu\{a\}+\mu\{b\}}2.
$$
$t=0$ 处的商以连续延拓 $b-a$ 解释。端点原子的半权重不能省略；仅当两个端点均无原子时，右侧等于 $\mu((a,b))$。

> [!proof]- 证明
> 记截断积分为 $I_T$。先用
> $$
> \frac{e^{-ita}-e^{-itb}}{it}=\int_a^be^{-ity}\,dy
> $$
> 消去 $t=0$ 处的表面奇点。对固定 $T>0$，三重积分的绝对值积分为 $2T(b-a)\mu(\mathbb R)<\infty$，因此可以使用 [Fubini 定理（Fubini theorem）](Fubini-theorem.md)：[^2]
> $$
> \begin{aligned}
> I_T&=\frac1{2\pi}\int_{\mathbb R}\int_a^b\int_{-T}^T e^{it(x-y)}\,dt\,dy\,\mu(dx)\\
> &=\frac1\pi\int_{\mathbb R}\int_a^b\frac{\sin(T(x-y))}{x-y}\,dy\,\mu(dx)\\
> &=\frac1\pi\int_{\mathbb R}\int_{T(x-b)}^{T(x-a)}\frac{\sin v}{v}\,dv\,\mu(dx).
> \end{aligned}
> $$
> 中间的商在 $x=y$ 处取连续延拓值 $T$。令 $S(r)=\int_0^r\sin v/v\,dv$，并令
> $$
> K_T(x)=\frac{S(T(x-a))-S(T(x-b))}{\pi}.
> $$
> Dirichlet 积分 $\int_0^\infty\sin v/v\,dv=\pi/2$ 给出 $S(r)\to\pm\pi/2$ 当 $r\to\pm\infty$，而 $S(0)=0$。因此 $K_T(x)$ 在 $a<x<b$ 时趋于 $1$，在 $x=a$ 或 $b$ 时趋于 $1/2$，在区间外趋于 $0$。
>
> $S$ 连续且在正负无穷处有有限极限，所以 $M=\sup_r|S(r)|<\infty$。由 $|K_T(x)|\le2M/\pi$ 及 $\mu(\mathbb R)<\infty$，控制收敛给出
> $$
> I_T\longrightarrow\mu((a,b))+\tfrac12\mu\{a\}+\tfrac12\mu\{b\}.
> $$
> 这里以傅里叶分析中的 Dirichlet 积分恒等式为前提。

## 原子落在区间端点时

取 $\mu=\delta_0$，则 $\varphi(t)\equiv1$。在区间 $(-1,1)$ 上反演得到 $1$，在 $(0,1)$ 上得到 $1/2$，在 $(1,2)$ 上得到 $0$。中间的 $1/2$ 是端点约定的结果，开区间 $(0,1)$ 本身的质量仍为零。

## 可积特征函数与密度

若 $\int_{\mathbb R}|\varphi(t)|\,dt<\infty$，则 $\mu$ 具有有界连续的 Lebesgue 密度
$$
f(x)=\frac1{2\pi}\int_{\mathbb R}e^{-itx}\varphi(t)\,dt.
$$
该积分绝对收敛；连续性由[控制收敛定理（Dominated convergence theorem）](Dominated-convergence-theorem.md)得到。区间反演及 Fubini 先给出 $\mu((a,b))+[\mu\{a\}+\mu\{b\}]/2=\int_a^bf(x)\,dx$。取 $a=x-\varepsilon$、$b=x+\varepsilon$ 并令 $\varepsilon\downarrow0$，右侧绝对值不超过 $2\varepsilon\|f\|_\infty$，故 $\mu\{x\}=0$。于是所有端点原子消失，得到 $\mu((a,b))=\int_a^bf(x)\,dx$；这也推出 $f\ge0$ 以及 $\int f=1$。区间反演还说明两个概率测度具有相同特征函数时完全相同。[^2]

> [!proof]- 特征函数唯一确定分布
> 设 $\mu,\nu$ 的特征函数相同。对每个正整数 $k$，概率测度至多有 $k$ 个质量至少 $1/k$ 的点，故各自的原子集至多可数。因此
> $$D=\{x:\mu\{x\}=\nu\{x\}=0\}$$
> 是稠密集。若 $a,b\in D$ 且 $a<b$，反演公式给出 $\mu((a,b))=\nu((a,b))$。
>
> 固定 $b\in D$，取 $a_m\in D$ 且 $a_m\downarrow-\infty$。由从下连续性，$\mu(( -\infty,b))=\nu(( -\infty,b))$；两测度在 $b$ 均无原子，故半闭半直线的质量也相等。对任意 $x\in\mathbb R$，再取 $b_m\in D$ 且 $b_m\downarrow x$，从上连续性给出 $\mu(( -\infty,x])=\nu(( -\infty,x])$。这些半直线生成 Borel $\sigma$-代数，由[测度唯一性（Uniqueness of measures）](Uniqueness-of-measures.md)得 $\mu=\nu$。

**注**：有密度不保证特征函数绝对可积。例如 $[0,1]$ 均匀分布的特征函数 $(e^{it}-1)/(it)$ 的绝对值不可积。上面的绝对可积条件是方便的充分条件。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett, *Probability: Theory and Examples*, Version 5, January 11, 2019，Theorems 3.3.11、3.3.14。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，式 (A.2.2)；Theorem A.2.11。
