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



Lévy–Khintchine 公式用漂移、高斯协方差和跳跃强度刻画无限可分分布。漂移参数依赖截断约定，所以三元组必须与所用公式一起给出。

## 命题

$\mu$ 是 $\mathbb R^d$ 上[无限可分分布（Infinitely divisible distribution）](Infinitely-divisible-distribution.md)，当且仅当
$$
\widehat\mu(u)=e^{\psi(u)},\qquad
\psi(u)=ib^Tu-\frac12u^TAu+\int_{z\ne0}(e^{iu^Tz}-1-iu^Tz1_{\{|z|<1\}})\nu(dz),
$$
其中 $b\in\mathbb R^d$，$A$ 是实对称半正定矩阵，$\nu$ 为[Lévy 测度（Lévy measure）](Levy-measure.md)。固定这个截断约定后三元组 $(b,A,\nu)$ 唯一。$\psi$ 称特征指数，使用连续且 $\psi(0)=0$ 的对数，不是逐点取复对数主值。[^1]

本条采用 $\widehat\mu(u)=\int e^{iu^Tx}\mu(dx)$，故 Lévy 过程的特征函数为 $e^{t\psi(u)}$；有些文献改写为 $e^{-t\Psi(u)}$，此时 $\Psi=-\psi$。

## 同一个跳幅对应的漂移

设 $X_t=N_t/2$，其中 $N$ 为速率 $\lambda$ 的泊松过程。单位时间的特征指数是 $\lambda(e^{iu/2}-1)$。本条截断为 $z\mathbf1_{\{|z|<1\}}$，所以积分项为 $\lambda(e^{iu/2}-1-iu/2)$，必须取 $b=\lambda/2$ 才能还原同一个指数。若不截断，漂移参数则为零。

## 公式为何收敛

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
>
> 必要性由 Lévy 过程实现及[Lévy–Itô 分解（Lévy–Itô decomposition）](Levy-Ito-decomposition.md)得到；三元组唯一性的完整论证见所引来源，本证明块只证明充分性。

## 截断改变与漂移

若用另一有界可测截断 $h(z)$，并在零点邻域等于 $z$，把补偿项写为 $iu^Th(z)$，则相同指数所需的漂移为
$$
b_h=b+\int\bigl(h(z)-z1_{\{|z|<1\}}\bigr)\nu(dz).
$$
差函数远离零点才可能非零且有界，故积分有限。这个等式通过比较两种指数直接得到；漂移数值的差异不意味着过程不同。

若 $\int_{|z|\ge1}|z|\nu(dz)<\infty$，则过程均值为 $EL_t=t(b+\int_{|z|\ge1}z\nu(dz))$。没有这个矩条件时不能对特征函数在零点形式求导来宣称均值存在。

[概率论](../概率论导航.md)

## 参考文献

[^1]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第2版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，式 (1.12)、(2.26)；Theorem 1.2.14、Corollaries 2.4.20、2.4.21。

[^2]: 个人笔记，*Notes on Lévy Processes and Stochastic Calculus*，式 (1.9)；Theorem 1.1.19 及其前的截断构造，第11–13页。
