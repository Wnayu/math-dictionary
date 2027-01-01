---
title: "Lindeberg–Feller 定理（Lindeberg–Feller theorem）"
aliases: ["Lindeberg–Feller 定理", "Lindeberg–Feller theorem", "Lindeberg条件", "Lindeberg condition", "Lyapunov条件", "Lyapunov condition"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



对每一行内部相互独立的三角阵列，Lindeberg 条件（Lindeberg condition）要求在任意固定正阈值以外，各标准化项的二阶矩之和趋于零。由此可推出标准化行和依分布收敛到标准正态分布。[^1][^3]

## Lindeberg 条件与中心极限定理

对每个 $n$，设 $X_{n1},\ldots,X_{nk_n}$ 相互独立、均值为零、方差有限，$s_n^2=\sum_{j\le k_n}\mathbb EX_{nj}^2>0$。假设满足以下 Lindeberg 条件，即对每个 $\varepsilon>0$ 都有
$$
L_n(\varepsilon)=\frac1{s_n^2}\sum_{j\le k_n}\mathbb E[X_{nj}^2 1_{\{|X_{nj}|>\varepsilon s_n\}}]\to0,
$$
则 $s_n^{-1}\sum_jX_{nj}\Rightarrow N(0,1)$。不同行之间不要求独立。

> [!proof]- 证明：特征函数
> 写 $Y_{nj}=X_{nj}/s_n$，总方差为 $1$。因 $\mathbb EY_{nj}^2\le\varepsilon^2+L_n(\varepsilon)$，有
> $$
> \limsup_{n\to\infty}\max_j\mathbb EY_{nj}^2\le\varepsilon^2.
> $$
> 令 $\varepsilon\downarrow0$，即得最大单项方差趋零。对固定 $t$，用 $e^{iu}=1+iu-u^2/2+r(u)$，其中 $|r(u)|\le C|u|^2\min(|u|,1)$。按 $|Y_{nj}|\le\varepsilon$ 与补集分开，得到
> $$
> \sum_j|\mathbb Er(tY_{nj})|\le C_t\varepsilon+C_tL_n(\varepsilon).
> $$
> 先令 $n\to\infty$，再令 $\varepsilon\downarrow0$，可知左侧趋零。于是 $\sum_j(\varphi_{Y_{nj}}(t)-1)\to-t^2/2$，并且 $\max_j|\varphi_{Y_{nj}}(t)-1|\to0$。由 $|e^{iu}-1-iu|\le u^2/2$，这些差的绝对值之和有界，故其平方和趋零。使用零附近的 $\log(1+z)=z+O(|z|^2)$，独立性给出
> $$
> \sum_{j=1}^{k_n}\log\varphi_{Y_{nj}}(t)\to-t^2/2.
> $$
> 这里对每个因子取 $1$ 附近满足 $\log1=0$ 的对数。对和取指数得到 $\prod_j\varphi_{Y_{nj}}(t)\to e^{-t^2/2}$。由行内独立性，该乘积为行和的特征函数，再用 [Lévy 连续性定理（Lévy continuity theorem）](Levy-continuity-theorem.md)。

> [!proof]- 截断与逐项正态替换的证明
> 这一证明根据个人练习笔记的截断与替换方法整理。[^2] 令 $U_{nj}=X_{nj}/s_n$，则 $\sum_jEU_{nj}^2=1$。固定 $a>0$，定义
> $$
> m_{nj}=E[U_{nj}1_{\{|U_{nj}|\le a\}}],\quad
> A_{nj}=U_{nj}1_{\{|U_{nj}|\le a\}}-m_{nj},\quad R_{nj}=U_{nj}-A_{nj}.
> $$
> 第一步：控制截断误差及总方差。 由 $EU_{nj}=0$，
> $$m_{nj}=-E[U_{nj}1_{\{|U_{nj}|>a\}}],\qquad \sum_jm_{nj}^2\le L_n(a).$$
> 每行的 $R_{nj}$ 独立且中心化，故
> $$
> E\left|\sum_jR_{nj}\right|\le\left(\sum_j\operatorname{Var}(R_{nj})\right)^{1/2}\le L_n(a)^{1/2}\longrightarrow0.
> $$
> 记 $v_n=\sum_jEA_{nj}^2$。直接计算得到
> $$v_n=1-L_n(a)-\sum_jm_{nj}^2\longrightarrow1.$$
>
> 第二步：逐项替换。 在与独立正态变量所在空间的乘积概率空间上，取相互独立且与原阵列独立的 $G_{nj}\sim N(0,EA_{nj}^2)$。固定光滑紧支撑实函数 $f$：这里光滑（smooth）指任意阶导数均存在且连续，紧支撑（compact support）指某个有界闭区间外函数恒为零；因而本证明所用的前三阶导数均有界。对每个 $j$ 令
> $$Z_{nj}=\sum_{i<j}A_{ni}+\sum_{i>j}G_{ni}.$$
> 它同时独立于 $A_{nj}$ 和 $G_{nj}$。Taylor 公式写为
> $$f(z+h)=f(z)+f'(z)h+\tfrac12f''(z)h^2+r(z,h),\qquad |r(z,h)|\le\tfrac16\|f^{(3)}\|_\infty|h|^3.$$
> 因两项均值为零、方差相同，前面三项在取期望后相消，所以
> $$
> |Ef(Z_{nj}+A_{nj})-Ef(Z_{nj}+G_{nj})|
> \le\tfrac16\|f^{(3)}\|_\infty(E|A_{nj}|^3+E|G_{nj}|^3).
> $$
> 这里直接估计余项的绝对值；Taylor 中间点依赖增量，不能把其导数与增量的乘积期望拆开。
>
> 由 $|x-y|^3\le4(|x|^3+|y|^3)$ 及 Jensen 不等式，
> $$E|A_{nj}|^3\le8E[|U_{nj}|^3 1_{\{|U_{nj}|\le a\}}]\le8aEU_{nj}^2.$$
> 若 $c_3=E|N(0,1)|^3$，则
> $$E|G_{nj}|^3=c_3(EA_{nj}^2)^{3/2}\le c_3E|A_{nj}|^3.$$
> 对逐项替换的差作伸缩求和，得到
> $$\left|Ef\left(\sum_jA_{nj}\right)-Ef\left(\sum_jG_{nj}\right)\right|\le C_f a,$$
> 其中 $C_f$ 只依赖 $\|f^{(3)}\|_\infty$，与 $n,a$ 无关。
>
> 第三步：恢复原变量并取极限。 $\sum_jG_{nj}$ 的分布是 $N(0,v_n)$。因 $v_n\to1$，可用同一个标准正态变量 $G$ 表示为 $\sqrt{v_n}G$，由有界控制收敛得到 $Ef(\sum_jG_{nj})\to Ef(G)$。又 $f$ 的导数有界，第一步给出
> $$\left|Ef\left(\sum_jU_{nj}\right)-Ef\left(\sum_jA_{nj}\right)\right|\le\|f'\|_\infty L_n(a)^{1/2}.$$
> 因此先令 $n\to\infty$，再令 $a\downarrow0$，可知 $Ef(\sum_jU_{nj})\to Ef(G)$。
>
> 最后，$E(\sum_jU_{nj})^2=1$。给定有界连续函数 $h$，取连续函数 $\chi$ 满足 $0\le\chi\le1$，在 $[-M,M]$ 上取值 $1$，在 $[-M-1,M+1]$ 外取值 $0$。则行和与标准正态变量下用 $h\chi$ 代替 $h$ 的期望误差均不超过 $\|h\|_\infty/M^2$。紧支撑连续函数 $h\chi$ 可在全轴上一致逼近为光滑紧支撑函数，例如将其与支撑在零点附近的光滑概率密度卷积。先让一致逼近误差趋零，再令 $M\to\infty$，得到对 $h$ 的积分收敛。

## 例：方差相同的两个三角阵列

令 $\varepsilon_k$ 相互独立且均以概率 $1/2$ 取 $1$ 和 $-1$。第 $n$ 行若取 $n$ 个 $\varepsilon_k/\sqrt n$，每项的绝对值最终都小于任意固定正阈值。若只取第一项 $\varepsilon_1$，其余为零，总方差仍为一，但对 $0<\delta<1$，超出 $\delta$ 的二阶矩之和恒为一。后一阵列的行和始终为两点分布。

## Lyapunov 条件

若存在 $\delta>0$，使
$$
s_n^{-2-\delta}\sum_j\mathbb E|X_{nj}|^{2+\delta}\to0,
$$
则 $L_n(\varepsilon)\le\varepsilon^{-\delta}s_n^{-2-\delta}\sum_j\mathbb E|X_{nj}|^{2+\delta}\to0$。这是较强但常便于验证的 Lyapunov 条件（Lyapunov condition）。[^3]

## 逆向结论

在上述中心化及总方差归一化的条件下，若还要求
$$
\max_{1\le j\le k_n}\frac{\mathbb E X_{nj}^2}{s_n^2}\to0,
$$
则标准化行和依分布趋于 $N(0,1)$ 也推出 Lindeberg 条件。[^3] 单独的正态极限不够。若每行第一项服从 $N(0,1)$，其余项恒为零，则行和为标准正态变量，但 $L_n(\varepsilon)=\mathbb E[Z^2 1_{\{|Z|>\varepsilon\}}]>0$ 与 $n$ 无关，其中 $Z\sim N(0,1)$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 148–149 页，Theorem 3.4.10（The Lindeberg-Feller theorem），第 152 页，Exercise 3.4.12（Lyapunov’s theorem）。Durrett 用每行 $n$ 项的记号，这里允许每行有 $k_n$ 项。

[^2]: 个人练习笔记，*Exercises in Tao’s Notes on Probability Theory*，Problem 73（Lindeberg central limit theorem）及解答，第 111–117 页。

[^3]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，第 200–202 页，Theorems 11.1.2–11.1.3（Lindeberg-Feller CLT、Lyapunov CLT），式 (1.5)。原书用 $\ge$ 定义阈值事件，与这里对每个 $\varepsilon>0$ 使用 $>$ 等价。
