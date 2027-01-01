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



Neyman–Pearson 引理（Neyman–Pearson lemma）给出两个简单假设之间的最强检验（most powerful test）。这里的最强指在规定的检验水平下，拒绝原假设的概率在指定的备择分布下达到最大。[^1][^3][^4]

## 定理

考虑[简单假设（simple hypothesis）](Hypothesis-test.md) $H_0:P=P_0$ 与 $H_1:P=P_1$。设 $f_0,f_1$ 为相对于同一 $\sigma$-有限测度 $\nu$ 的非负有限密度，记 $E_j$ 为对 $P_j$ 取期望。给定 $0<\alpha<1$，可取 $c\ge0$、$\gamma\in[0,1]$，使
$$
\varphi_*(x)=\mathbf1_{\{f_1(x)>cf_0(x)\}}
+\gamma\mathbf1_{\{f_1(x)=cf_0(x)\}},
\qquad E_0\varphi_*=\alpha.
$$
对任意 $E_0\varphi\le\alpha$ 的检验，都有 $E_1\varphi\le E_1\varphi_*$。若另一检验有相同的大小和功效，则在 $\{f_1\ne cf_0\}$ 上与 $\varphi_*$ 一致，允许相差一个 $\nu$-零测集。直接比较密度也涵盖 $f_0=0$ 的点。[^1][^2]

> [!proof]- 证明
> 仅在构造临界值时对 $f_0>0$ 的部分取 $r=f_1/f_0$，在 $f_0=0$ 处暂令 $r=0$。取 $c=\inf\{t\ge0:P_0(r\le t)\ge1-\alpha\}$，则 $P_0(r>c)\le\alpha\le P_0(r\ge c)$。若 $P_0(r=c)>0$，取 $\gamma=(\alpha-P_0(r>c))/P_0(r=c)$，否则取零。这样 $E_0\varphi_*=\alpha$。
>
> 由逐点符号可知 $(\varphi_*-\varphi)(f_1-cf_0)\ge0$。积分得
> $$
> E_1\varphi_*-E_1\varphi\ge c(E_0\varphi_*-E_0\varphi)\ge0.
> $$
> 若两个检验有相同的大小和功效，则非负函数 $(\varphi_*-\varphi)(f_1-cf_0)$ 的积分为零，故该函数 $\nu$-几乎处处为零。在 $f_1\ne cf_0$ 的点上即可约去第二个因子。

**注**：允许 $c=0$ 很重要。若 $P_0$ 把质量全部放在 $0$，$P_1$ 把质量全部放在 $1$，则 $P_0(f_1>0)=0$。取 $c=0$，在 $1$ 处必拒绝，在 $0$ 处以概率 $\alpha$ 拒绝，检验大小为 $\alpha$，功效为 $1$。这个例子也说明不能一般地假定 $P_0(f_1>0)=1$。

## 例：方差已知的正态分布

检验 $N(0,1)$ 对 $N(a,1)$，$a>0$。密度之比为 $e^{ax-a^2/2}$，严格随 $x$ 增大。故选择 $x>z_{1-\alpha}$ 拒绝，其中 $z_q$ 是标准正态 $q$ 分位数。这个阈值与 $a$ 无关，因而对 $H_0:\mu=0$ 与 $H_1:\mu>0$ 给出同一个一致最强检验。参见[单调似然比（Monotone likelihood ratio）](Monotone-likelihood-ratio.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§6.1.1，Theorem 6.1(i)–(ii)，式 (6.3)–(6.5)，第 394–395 页，Lemma 6.1，第 397 页。这里取 $0<\alpha<1$，用分位数选取临界值，包含 $c=0$ 的情形。

[^2]: 个人笔记，*数理统计补充·假设检验部分*，PDF 第 4–7 页，Neyman–Pearson Lemma 的存在性、最优性和唯一性证明。

[^3]: University of California, Berkeley，STAT 210A，2024 年秋，Hypothesis Testing and the Neyman–Pearson Lemma，§§3.2–3.3，most powerful test 与 uniformly most powerful test。

[^4]: Cheng Mao，[Hypothesis Testing，MATH 6263](https://cmao35.math.gatech.edu/pdf/testing.pdf#page=11)，Georgia Tech，2022，第 11、13 页，most powerful test at significance level 与 uniformly most powerful test。
