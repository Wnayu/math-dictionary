---
title: "Berry–Esseen 定理（Berry–Esseen theorem）"
aliases: ["Berry–Esseen 定理", "Berry–Esseen theorem"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Berry–Esseen 定理（Berry–Esseen theorem）给出标准化部分和的分布函数与标准正态分布函数之差的上界。该界对所有实数 $x$ 同时成立。[^1][^2]

## 定理

设 $X_1,X_2,\ldots$ 独立同分布，$\mathbb EX_1=\mu$，$0<\sigma^2=\operatorname{Var}(X_1)<\infty$，$\rho=\mathbb E|X_1-\mu|^3<\infty$。令
$$
F_n(x)=P\left(\frac{\sum_{k=1}^nX_k-n\mu}{\sigma\sqrt n}\le x\right),
\qquad \Phi(x)=\int_{-\infty}^x\frac{e^{-u^2/2}}{\sqrt{2\pi}}\,du.
$$
存在与分布及 $n$ 无关的常数 $C$，使
$$
\sup_{x\in\mathbb R}|F_n(x)-\Phi(x)|\le\frac{C\rho}{\sigma^3\sqrt n}.
$$
将 Durrett 的 Theorem 3.4.17 应用于 $X_k-\mu$ 即得 $C=3$ 的上界。[^1]

> [!proof]- 由特征函数估计和平滑引理推出误差的阶
> 记 $\beta=\rho/\sigma^3\ge1$，$\varphi$ 为 $(X_1-\mu)/\sigma$ 的特征函数，$\psi_n(t)=\varphi(t/\sqrt n)^n$。三阶 Taylor 余项给出 $|\varphi(u)-1+u^2/2|\le\beta|u|^3/6$。取 $T=\sqrt n/(36\beta)$，应用 Jing 的 Corollary 11.2.2(2) 得[^2]
> $$
> |\psi_n(t)-e^{-t^2/2}|\le16\beta |t|^3e^{-t^2/3}/\sqrt n,\qquad |t|\le T.
> $$
> Esseen 平滑引理（Esseen’s smoothing lemma）用于 $F_n$ 和 $\Phi$ 时，两分布均值为零，$\|\Phi^\prime\|_\infty=1/\sqrt{2\pi}$。故
> $$
> \begin{aligned}
> \sup_x |F_n(x)-\Phi(x)|
> &\le\frac1\pi\int_{-T}^T\left|\frac{\psi_n(t)-e^{-t^2/2}}{t}\right|dt
> +\frac{24}{\pi T\sqrt{2\pi}}\\
> &\le \frac{\beta}{\sqrt n}
> \left(\frac{16}{\pi}\int_{\mathbb R}t^2e^{-t^2/3}\,dt+
> \frac{864}{\pi\sqrt{2\pi}}\right).
> \end{aligned}
> $$
> 这证明了 $\beta/\sqrt n$ 阶的估计。正文所用的数值常数 $3$ 来自 Durrett 书中的证明。

## 例：Bernoulli 分布的三阶绝对中心矩

令 $B$ 服从成功率 $0<p<1$ 的Bernoulli 分布。它的三阶绝对中心矩为 $p(1-p)[p^2+(1-p)^2]$，除以标准差的三次方得到 $[p^2+(1-p)^2]/\sqrt{p(1-p)}$。当 $p=1/2$ 时该因子为 $1$。当 $p\downarrow0$ 时它与 $p^{-1/2}$ 等价。

## 三阶矩条件与误差的阶

[中心极限定理（Central limit theorem）](Central-limit-theorem.md)的独立同分布版本只要求方差有限且标准化时方差为正；该一致误差界增加了三阶绝对矩条件。即使三阶绝对矩无穷，中心极限定理仍可能成立，但不能套用这个界。

取独立同分布的 $X_k$，各以概率 $1/2$ 取 $\pm1$。当 $n=2m$ 时，$F_n$ 在 $0$ 处的跳跃为 $4^{-m}\binom{2m}{m}\sim1/\sqrt{\pi m}$，参见[局部极限定理（Local limit theorem）](Local-limit-theorem.md)。因 $\Phi$ 在零点连续，$F_n(0)$ 与 $F_n(0-)$ 至少有一个与 $\Phi(0)$ 相差不小于跳跃的一半。因此对一般独立同分布序列，这个误差的阶无法改成 $o(n^{-1/2})$。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§3.4，Theorem 3.4.17，第 157 页（Berry-Esseen，数值常数 $3$）。

[^2]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，Lemma 10.7.2（Esseen’s Smoothing Lemma），第 192–193 页，Corollary 11.2.2(2)，第 206 页，Corollary 11.2.4，第 207 页。
