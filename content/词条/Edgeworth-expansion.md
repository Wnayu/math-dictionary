---
title: "Edgeworth 展开（Edgeworth expansion）"
aliases: ["Edgeworth 展开", "Edgeworth expansion", "Hermite多项式", "Hermite polynomials"]
type: theorem
tags: [probability]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



Edgeworth 展开（Edgeworth expansion）用累积量和标准正态密度的导数修正正态近似。下面的一阶展开对分布函数给出关于 $x$ 一致的 $o(n^{-1/2})$ 余项。[^1]

## 分布函数的一阶 Edgeworth 展开

设 $X_1,X_2,\ldots$ 独立同分布，$\mathbb EX_1=0$、$\mathbb EX_1^2=\sigma^2>0$、$\mathbb E|X_1|^3<\infty$，且共同分布为非格点分布（nonlattice distribution），即不存在 $a\in\mathbb R,h>0$ 使 $P(X_1\in a+h\mathbb Z)=1$。记 $\kappa_3=\mathbb EX_1^3$，令 $S_n=\sum_{j=1}^nX_j$，并令 $F_n$ 为 $S_n/(\sigma\sqrt n)$ 的分布函数。则
$$
\sup_{x\in\mathbb R}\left|
F_n(x)-\Phi(x)-\frac{\kappa_3}{6\sigma^3\sqrt n}(1-x^2)\phi(x)
\right|=o(n^{-1/2}),
$$
其中 $\phi(x)=(2\pi)^{-1/2}e^{-x^2/2}$、$\Phi(x)=\int_{-\infty}^x\phi(u)\,du$，$o(n^{-1/2})$ 指该上确界乘 $\sqrt n$ 后趋零。

## 例：指数分布在均值处的一阶修正

令 $Y$ 服从速率为一的指数分布，各 $X_j$ 与 $Y-1$ 同分布。由 $\mathbb EY^k=k!$ 得 $\sigma^2=1$、$\kappa_3=6-6+3-1=2$。在 $x=0$ 处一阶展开给出 $F_n(0)=1/2+\phi(0)/(3\sqrt n)+o(n^{-1/2})$，这里的一阶修正项是正的。

## 累积量与 Hermite 多项式

概率论约定下的 Hermite 多项式（Hermite polynomials）为
$$
H_k(x)=(-1)^ke^{x^2/2}\frac{d^k}{dx^k}e^{-x^2/2}.
$$
例如 $H_2(x)=x^2-1$、$H_3(x)=x^3-3x$。所以一阶分布函数修正项也可写为 $-\kappa_3H_2(x)\phi(x)/(6\sigma^3\sqrt n)$。$\kappa_3$ 是三阶[累积量（Cumulant）](Cumulant.md)，因 $\mathbb EX_1=0$ 而等于三阶原点矩。

> [!proof]- 一阶修正项的推导与一致余项的证明思路
> 记 $\varphi_X(t)=\mathbb E e^{itX_1}$，在原点附近取满足 $\log\varphi_X(0)=0$ 的连续对数。展开得到
> $$
> n\log\varphi_X(t/(\sigma\sqrt n))
> =-t^2/2+\frac{\kappa_3(it)^3}{6\sigma^3\sqrt n}+o(n^{-1/2})
> $$
> （此式对固定 $t$ 成立）。保留一阶项后得到 $e^{-t^2/2}[1+\kappa_3(it)^3/(6\sigma^3\sqrt n)]$；对这个近似式作 Fourier 反演，修正项正比于 $H_3\phi$，而 $\frac d{dx}[-H_2(x)\phi(x)]=H_3(x)\phi(x)$ 给出上述分布函数修正。
>
> 以上只对固定 $t$ 展开，并未假定 $S_n$ 有密度。为得到分布函数的一致余项，Jing 使用 Esseen 平滑引理，对 $\delta\le|t|/(\sigma\sqrt n)\le A$ 用非格点条件给出特征函数模的一致上界 $q<1$。对 $|t|/(\sigma\sqrt n)<\delta$，用有限三阶绝对矩得到的 Taylor 余项估计。具体积分界见 Theorem 11.4.1 的证明，式 (4.13)–(4.15)。[^1]

## 格点分布与高阶展开

对于非退化格点分布，标准化和的分布函数的最大跳跃与 $n^{-1/2}$ 同阶，连续函数的一致逼近误差至少是最大跳跃的一半。因此上面的一阶展开不能原样使用。Jing 的高阶展开（Theorem 11.4.2）另假设存在整数 $r\ge3$ 使 $\mathbb E|X_1|^r<\infty$，且 $\limsup_{|t|\to\infty}|\varphi_X(t)|<1$。这是对特征函数的条件。[^1]

若三阶累积量为零，本版本的一阶修正消失；这并不自动给出 $O(n^{-1})$ 的误差。与仅控制误差大小的 [Berry–Esseen 定理（Berry–Esseen theorem）](Berry-Esseen-theorem.md)相比，上述展开进一步确定了第一个修正项。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Bing-Yi Jing，*Advanced Probability Theory*，2012 年 7 月，§11.4，第 210–213 页，式 (4.11)–(4.15)、Theorem 11.4.1（Edgeworth expansion for i.i.d. r.v.’s）、Theorem 11.4.2。平滑引理见第 192 页 Lemma 10.7.2。
