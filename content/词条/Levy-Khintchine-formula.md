---
title: "Lévy–Khintchine 公式（Lévy–Khintchine formula）"
aliases: ["Lévy–Khintchine公式", "Levy-Khintchine formula", "Lévy三元组", "Lévy triplet", "特征指数", "Characteristic exponent"]
type: "theorem"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



Lévy–Khintchine 公式用一个向量、一个协方差矩阵和一个 Lévy 测度刻画无限可分分布。漂移向量随截断函数而变，下式采用 Applebaum 的开单位球约定。[^1]

## 定理

$\mu$ 是 $\mathbb R^d$ 上[无限可分分布（Infinitely divisible distribution）](Infinitely-divisible-distribution.md)，当且仅当对所有 $u\in\mathbb R^d$ 有
$$
\widehat\mu(u)=e^{\psi(u)},\qquad
\psi(u)=ib^Tu-\frac12u^TAu+\int_{z\ne0}(e^{iu^Tz}-1-iu^Tz1_{\{|z|<1\}})\nu(dz),
$$
其中 $b\in\mathbb R^d$，$A$ 是实对称半正定矩阵，即 $u^TAu\ge0$ 对所有 $u$ 成立，$\nu$ 为[Lévy 测度（Lévy measure）](Levy-measure.md)。固定截断函数 $h_0(z)=z\mathbf1_{\{|z|<1\}}$ 后，Lévy 三元组（Lévy triplet）$(b,A,\nu)$ 唯一。Applebaum 将三项称为 characteristics。[^1][^3][^4]

$\psi$ 称为特征指数（characteristic exponent，Applebaum 亦称 Lévy symbol），即 $\widehat\mu$ 满足 $\psi(0)=0$ 的连续对数。若存在两个这样的函数，两者之差连续，取值于 $2\pi i\mathbb Z$，并在原点为零，因而恒为零。逐点取复对数的主值未必连续。

这里 $\widehat\mu(u)=\int e^{iu^Tx}\,\mu(dx)$。若 $\mu$ 是[Lévy 过程（Lévy process）](Levy-process.md) $L$ 在时刻 $1$ 的分布，则 $Ee^{iu^TL_t}=e^{t\psi(u)}$。若特征函数写成 $e^{-t\Psi(u)}$，则 $\Psi=-\psi$，例如 Kühn 的讲义采用后一符号。[^4]

## 例：固定跳幅的复合 Poisson 过程

设 $X_t=N_t/2$，其中 $N$ 为速率 $\lambda$ 的[Poisson 过程（Poisson process）](Poisson-process.md)。单位时间的特征指数是 $\lambda(e^{iu/2}-1)$。本条截断为 $z\mathbf1_{\{|z|<1\}}$，所以积分项为 $\lambda(e^{iu/2}-1-iu/2)$，必须取 $b=\lambda/2$ 才能还原同一个指数。若取零截断函数，漂移参数则为零。

## 积分的绝对收敛性与定理的证明

小跳处 $|e^{iv}-1-iv|\le v^2/2$，故被积函数由 $|u|^2|z|^2/2$ 控制；大跳处 $|e^{iv}-1|\le2$，而 $\nu(|z|\ge1)<\infty$。因此积分绝对收敛，且 $\psi$ 在零点连续。高斯矩阵可以退化，例如纯 Poisson 过程的 $A=0$，无需正定。

> [!proof]- 充分性的截断证明
> 固定 $0<\varepsilon<1$，令 $\nu_\varepsilon=\nu|_{\{|z|\ge\varepsilon\}}$，$c_\varepsilon=\nu_\varepsilon(\mathbb R^d)<\infty$。若 $c_\varepsilon>0$，取 $N_\varepsilon\sim\operatorname{Poisson}(c_\varepsilon)$，并取与它独立的独立同分布标记 $Z_j^\varepsilon$，其分布为 $\nu_\varepsilon/c_\varepsilon$，令 $J_\varepsilon=\sum_{j=1}^{N_\varepsilon}Z_j^\varepsilon$；若 $c_\varepsilon=0$，令 $J_\varepsilon=0$。再取独立的 $G\sim N(0,A)$，定义
> $$
> X_\varepsilon=b+G+J_\varepsilon-\int_{\varepsilon\le|z|<1}z\nu(dz).
> $$
> 这里补偿积分对每个固定 $\varepsilon$ 都有限，因为
> $$
> \int_{\varepsilon\le|z|<1}|z|\nu(dz)
> \le\varepsilon^{-1}\int_{0<|z|<1}|z|^2\nu(dz)<\infty.
> $$
> 没有对大跳作一阶矩假设，也没有要求这个补偿量在 $\varepsilon\downarrow0$ 时单独收敛。
>
> 由[复合 Poisson 变量的特征函数（Characteristic function of a compound Poisson variable）](Compound-Poisson-process.md)及独立性，$E e^{iu^TX_\varepsilon}=e^{\psi_\varepsilon(u)}$，其中
> $$
> \psi_\varepsilon(u)=ib^Tu-\frac12u^TAu
> +\int_{|z|\ge\varepsilon}(e^{iu^Tz}-1-iu^Tz1_{\{|z|<1\}})\nu(dz).
> $$
> Taylor 积分余项给出 $|e^{iv}-1-iv|\le v^2/2$。因此对固定 $u$，小跳部分由 $|u|^2|z|^2/2$ 支配，大跳部分由 $2$ 支配，二者均对相应的 $\nu$ 可积。支配收敛给出 $\psi_\varepsilon(u)\to\psi(u)$。
>
> 还须核实极限在 $u=0$ 连续：小跳积分的绝对值不超过 $\frac12|u|^2\int_{|z|<1}|z|^2\nu(dz)$，趋于零；大跳积分则由有限测度 $\nu|_{\{|z|\ge1\}}$ 下的支配收敛趋于零。因此 $e^{\psi(0)}=1$ 且 $e^\psi$ 在零点连续，[Lévy 连续性定理（Lévy continuity theorem）](Levy-continuity-theorem.md)保证 $e^\psi$ 为概率特征函数。[^2]
>
> 为直接核实无限可分性，对每个整数 $n\ge1$，以 $(b/n,A/n,\nu/n)$ 重复同一截断构造，便知 $e^{\psi/n}$ 也是概率特征函数。取 $n$ 个相互独立且具有该特征函数的变量，其和的特征函数为 $(e^{\psi/n})^n=e^\psi$，故所得分布无限可分。

> [!proof]- 必要性与唯一性
> 设 $\mu$ 无限可分。由 Kallenberg 的 Theorem 13.12，可取一个 Lévy 过程 $L$ 使 $L_1\sim\mu$。该书在这一步从卷积根构造过程，未预设所要证明的积分表示。[^3] 对 $L$ 作[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)，漂移、高斯部分、大跳之和与补偿后的小跳部分相互独立。前三部分的特征指数分别为 $ib^Tu$、$-u^TAu/2$ 和 $\int_{|z|\ge1}(e^{iu^Tz}-1)\,\nu(dz)$。小跳部分由 $\varepsilon\le |z|<1$ 上的补偿和在 $L^2$ 中取极限，其指数由上面的支配收敛得到。将各部分的特征函数相乘即得所需的特征函数。[^1]
>
> 以下给出用 Fourier 变换唯一性的直接推导。若两个三元组给出同一分布，则由连续对数的唯一性，两者的 $\psi$ 相同。固定 $v\in\mathbb R^d$，作差得
> $$
> 2\psi(u)-\psi(u+v)-\psi(u-v)
> =v^TAv+2\int e^{iu^Tz}(1-\cos(v^Tz))\,\nu(dz).
> $$
> 右边是有限正测度 $(v^TAv)\delta_0+2(1-\cos(v^Tz))\nu(dz)$ 的 Fourier 变换。由有限测度的 Fourier 变换唯一性，这个测度由 $\psi$ 确定。其原点质量给出所有 $v^TAv$，故确定 $A$。在 $1-\cos(v^Tz)>0$ 的集合上除以权函数便确定 $\nu$。让 $v$ 遍历 $\mathbb Q^d$，这些集合可数地覆盖 $\mathbb R^d\setminus\{0\}$，因此 $\nu$ 唯一。最后由线性项得到 $b$ 唯一。

## 截断函数与漂移参数

若用另一有界可测截断 $h(z)$，并在零点邻域等于 $z$，把补偿项写为 $iu^Th(z)$，则相同指数所需的漂移为
$$
b_h=b+\int\bigl(h(z)-z1_{\{|z|<1\}}\bigr)\nu(dz).
$$
差函数远离零点才可能非零且有界，故积分有限。更一般地，只要 $h-h_0$ 对 $\nu$ 绝对可积，比较两个指数里的线性项就得到同一等式。例如 Durrett 的一维版本取 $h(z)=z/(1+z^2)$，此时差在零点附近为 $O(|z|^3)$。[^5] Kallenberg 的式 (7) 则取闭单位球，需把 $\int_{|z|=1}z\,\nu(dz)$ 加到本条的 $b$ 上。[^3]

若 $\int_{|z|\ge1}|z|\nu(dz)<\infty$，则过程均值为 $EL_t=t(b+\int_{|z|\ge1}z\nu(dz))$。这是因为补偿小跳积分与中心高斯部分的均值均为零，大跳是复合 Poisson 过程。没有上述矩条件时，不能由形式求导断言均值存在。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，第 xxix 页（Notation，positive definite 表示二次型非负），§1.2.4，第 29–31 页，Theorem 1.2.14、式 (1.12) 和随后关于截断函数与特征指数的说明。第 127–128 页，式 (2.26)、Corollaries 2.4.20–2.4.21。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，式 (1.9)；Theorem 1.1.19 及其前的截断构造，第 11–13 页。

[^3]: Olav Kallenberg，*Foundations of Modern Probability*，第 1 版，Probability and Its Applications，Springer，1997，第 240 页，Corollary 13.8，式 (7)。第 243–244 页，Theorem 13.12、Lemma 13.13 及证明（从卷积根构造 Lévy 过程）。

[^4]: Franziska Kühn，[Introduction to Lévy-type processes I](https://tu-dresden.de/mn/math/stochastik/das-institut/beschaeftigte/franziska-kuehn/ressourcen/dateien/tud-wro-20.pdf#page=26)，2020，第 26 页，Generator of a Lévy process（Lévy triplet 与相反符号的 characteristic exponent）。

[^5]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，第 195 页，Theorem 3.9.6（一维版本的截断函数）。
