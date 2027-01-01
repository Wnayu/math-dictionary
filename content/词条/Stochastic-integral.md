---
title: "随机积分（Stochastic integral）"
aliases:
  - "随机积分"
  - "Stochastic integral"
  - "Itô integral"
  - "Itô 积分"
  - "随机积分器"
  - "Stochastic integrator"
type: concept
tags:
  - probability
  - stochastic-calculus
draft: false
publish: true
status: needs-review
primaryReference: 2
verified: false
---



随机积分（stochastic integral）$\int H\,dM$ 的构造从阶梯过程开始。每一项的系数在相应区间左端可测，并乘以该区间上的鞅增量。对 Brownian 运动，路径的总变差几乎必然无穷，不能直接把路径看成有限符号测度的分布函数。[^2][^1]

## 定义

设 $M$ 是从零出发的连续平方可积[鞅（martingale）](Martingale.md)，固定 $T>0$ 和分割 $0=t_0<\cdots<t_n=T$，先取初等过程（elementary process）
$$
H_s=\sum_{i=0}^{n-1}H_i\mathbf1_{(t_i,t_{i+1}]}(s),\qquad H_i\in L^\infty(\mathcal F_{t_i}).
$$
定义 $(H\cdot M)_t:=\sum_i H_i(M_{t\wedge t_{i+1}}-M_{t\wedge t_i})$。利用 [Itô 等距（Itô isometry）](Ito-isometry.md)，将此映射唯一连续延拓到满足下式的可预测过程 $H$（按下述等价关系认同）
$$
E\int_0^T H_s^2\,d[M]_s<\infty
$$
在上述条件下，记 $(H\cdot M)_t=\int_0^t H_s\,dM_s$，称为 $H$ 对 $M$ 的 Itô 积分（Itô integral）。这里 $[M]$ 是[二次变差（Quadratic variation）](Quadratic-variation.md)，若 $E\int_0^T|H_s-K_s|^2\,d[M]_s=0$，则 $H,K$ 给出不可区分的积分过程。[^1]

若 $M$ 只是从零出发的连续[局部鞅（Local martingale）](Local-martingale.md)，令 $H$ 可预测且对每个 $T<\infty$ 有 $\int_0^T H_s^2\,d[M]_s<\infty$ 几乎必然，记为 $H\in L^2_{\mathrm{loc}}(M)$。令 $\tau_n=n\wedge\inf\{t:[M]_t+\int_0^t H_s^2\,d[M]_s\ge n\}$。对停止后的过程作上述构造，所得积分在重叠的时间区间上一致，因而确定一个从零出发的连续局部鞅。

Le Gall 允许 $H$ 渐进可测。由该书 Proposition 5.3，初等过程在相应的 $L^2$ 空间中稠密，因而极限可取可预测代表元。这里的等价是关于 $E\int\cdot\,d[M]$ 而言，两种可测性的定义见[可预测过程（Predictable process）](Predictable-process.md)。[^1]

## 例：随机的阶梯系数

令 $B$ 为一维标准 [Brownian 运动（Brownian motion）](Brownian-motion.md)。取 $0<t_1<T$ 且 $H_s=B_{t_1}\mathbf1_{(t_1,T]}(s)$。系数 $B_{t_1}$ 虽然无界，但对截断系数 $(-n)\vee(B_{t_1}\wedge n)$ 的积分应用 Itô 等距并令 $n\to\infty$，得 $\int_0^T H_s\,dB_s=B_{t_1}(B_T-B_{t_1})$。由独立增量，积分均值为零，二阶矩为 $t_1(T-t_1)$。

## 连续半鞅积分

若 $X=X_0+M+A$ 为连续[半鞅（semimartingale）](Semimartingale.md)，且 $H\in L^2_{\mathrm{loc}}(M)$、每个 $T$ 上 $\int_0^T|H_s|\,d\operatorname{Var}(A)_s<\infty$ 几乎必然，定义
$$
\int_0^tH_s\,dX_s=\int_0^tH_s\,dM_s+\int_0^tH_s\,dA_s.
$$
第二项是逐路径的 Lebesgue–Stieltjes 积分。$\operatorname{Var}(A)_t$ 为路径在 $[0,t]$ 上的总变差。

## 左端点和与右端点和

若 $X$ 为连续半鞅，$H$ 连续且适应，则对固定 $t$，当 $[0,t]$ 上确定性分割的网格宽度趋于零时，$\sum_i H_{t_i}(X_{t_{i+1}}-X_{t_i})$ 依概率收敛于 $\int_0^tH_s\,dX_s$。[^1]右端点求和可能改变结果，例如
$$
\int_0^t B_s\,dB_s=\tfrac12(B_t^2-t),
$$
而右端点和趋于 $\tfrac12(B_t^2+t)$，因为两种和的差是增量平方和。这也引出 [Stratonovich 积分（Stratonovich integral）](Stratonovich-integral.md)。

## 停止与随机积分的结合律

取停时 $\tau$，连续局部鞅 $M$，$H\in L^2_{\mathrm{loc}}(M)$ 及 $K\in L^2_{\mathrm{loc}}(H\cdot M)$，则
$$
(H\cdot M)^\tau=(\mathbf1_{[0,\tau]}H)\cdot M=H\cdot M^\tau,
\qquad K\cdot(H\cdot M)=(KH)\cdot M.
$$
等式先对阶梯被积过程直接验证，再由等距延拓及局部化得到。结合律仍须检查 $K\in L^2_{\mathrm{loc}}(H\cdot M)$，等价于 $KH\in L^2_{\mathrm{loc}}(M)$。[^1]

积分过程（integrator）有跳跃时，左极限与跳后值可能不同。对 Poisson 随机测度的例子，见[补偿 Poisson 积分（Compensated Poisson integral）](Compensated-Poisson-integral.md)。

随机积分的平方估计可扩展到更一般的极大矩比较，见 [Burkholder–Davis–Gundy 不等式（Burkholder–Davis–Gundy inequalities）](Burkholder-Davis-Gundy-inequalities.md)。至于哪些鞅可反过来表示为 Brownian 积分，见[鞅表示定理（Martingale representation theorem）](Martingale-representation-theorem.md)，其中滤过条件不可省略。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，第 99–101 页，Definition 5.2、Proposition 5.3、Theorem 5.4。第 105–112 页，式 (5.6)–(5.12)、Theorem 5.6、连续半鞅的积分与 Propositions 5.8、5.9。第 113 页，Theorem 5.10。

[^2]: David Applebaum，*Lévy Processes and Stochastic Calculus*，第 2 版，Cambridge Studies in Advanced Mathematics 116，Cambridge University Press，2009，§4.2.1，第 221–224 页，初等过程与等距延拓。§4.3.1，第 229–230 页，Brownian 积分。积分过程的用语见第 137 页，§2.7。
