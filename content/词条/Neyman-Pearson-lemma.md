---
title: "Neyman–Pearson 引理（Neyman–Pearson lemma）"
aliases: ["Neyman–Pearson 引理", "Neyman–Pearson lemma", "奈曼–皮尔逊引理", "NP 引理", "最强检验", "Most powerful test"]
type: theorem
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



在原假设下每增加一小块拒绝域，都要付出相应的误拒概率。应优先选择在备择下概率相对更大的部分。

## 定理

检验两个简单假设 $H_0:P=P_0$ 与 $H_1:P=P_1$。设 $f_0,f_1$ 为相对于同一 $\sigma$ 有限测度的密度。给定 $0<\alpha<1$，可取 $c\ge0$、$\gamma\in[0,1]$，使
$$
\varphi_*(x)=\mathbf1_{\{f_1(x)>cf_0(x)\}}
+\gamma\mathbf1_{\{f_1(x)=cf_0(x)\}},
\qquad E_0\varphi_*=\alpha.
$$
对任意 $E_0\varphi\le\alpha$ 的检验，都有 $E_1\varphi\le E_1\varphi_*$。直接比较密度避免了 $f_0=0$ 时的除法。[^1][^2]

> [!proof]- 证明
> 在 $\{f_0>0\}$ 上取 $r=f_1/f_0$，用它在 $P_0$ 下的分位点选 $c$，使 $P_0(r>c)\le\alpha\le P_0(r\ge c)$。若 $P_0(r=c)>0$，取 $\gamma=(\alpha-P_0(r>c))/P_0(r=c)$，否则取零。
>
> 由逐点符号可知 $(\varphi_*-\varphi)(f_1-cf_0)\ge0$。积分得
> $$
> E_1\varphi_*-E_1\varphi\ge c(E_0\varphi_*-E_0\varphi)\ge0.
> $$

## 正态平移

检验 $N(0,1)$ 对 $N(a,1)$，$a>0$。密度之比为 $e^{ax-a^2/2}$，严格随 $x$ 增大。故选择 $x>z_{1-\alpha}$ 拒绝，其中 $z_q$ 是标准正态 $q$ 分位数。这个阈值与 $a$ 无关，因而同时适合所有正向平移。参见[单调似然比（Monotone likelihood ratio）](Monotone-likelihood-ratio.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订）。Theorem 6.1，式 (6.3)–(6.4)，第 394–395 页。

[^2]: 个人笔记，*数理统计补充·假设检验部分*。PDF 第 4–5 页，简单假设检验的引理及证明。
