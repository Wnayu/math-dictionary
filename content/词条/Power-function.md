---
title: "势函数（Power function）"
aliases: ["势函数", "Power function", "功效函数", "检验功效", "检验水平", "显著性水平", "Level of significance", "Level of a test", "检验大小", "Size of a test", "一致最强检验", "Uniformly most powerful test", "UMP", "一致最大功效检验"]
type: concept
tags: [statistics]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



势函数（power function）给出同一检验在不同分布下拒绝原假设的概率。在原假设下，它是第一类错误概率。在备择假设下，它是检验的功效（power），等于一减去第二类错误概率。[^1][^2]

## 定义

考虑参数为 $\theta\in\Theta$ 的[假设检验（Hypothesis test）](Hypothesis-test.md)，原假设为 $\theta\in\Theta_0$，备择假设为 $\theta\in\Theta_1$。检验函数 $\varphi$ 的势函数及检验大小（size）分别为[^1]
$$
\beta_\varphi(\theta)=E_\theta\varphi(X),\qquad
\operatorname{size}(\varphi)=\sup_{\theta\in\Theta_0}\beta_\varphi(\theta).
$$
给定显著性水平（level of significance）$\alpha\in[0,1]$，若 $\operatorname{size}(\varphi)\le\alpha$，就称 $\varphi$ 是水平为 $\alpha$ 的检验（test of level $\alpha$）。若上确界恰为 $\alpha$，才称检验的大小为 $\alpha$。[^1][^2]

## 一致最强检验

依 Shao 的 Definition 6.1，若 $\operatorname{size}(\varphi_*)=\alpha$，且对任一水平为 $\alpha$ 的检验 $\varphi$ 都有[^1]
$$
\beta_{\varphi_*}(\theta)\ge\beta_\varphi(\theta)
\quad\text{对所有 }\theta\in\Theta_1,
$$
则称 $\varphi_*$ 为大小为 $\alpha$ 的一致最强检验（uniformly most powerful test，UMP 检验），也译作一致最大功效检验。这里必须由同一个 $\varphi_*$ 在所有备择参数处达到最大功效。

**注**：另有教材或讲义定义水平为 $\alpha$ 的 UMP 检验时，只要求 $\operatorname{size}(\varphi_*)\le\alpha$ 并满足同一功效比较式。[^2][^3][^4]

## 例：二项分布的三个检验

令 $K\sim\operatorname{Bin}(5,p)$，检验 $H_0:p\le1/2$ 对 $H_1:p>1/2$。先比较两个非随机化检验。[^2]

- 仅在 $K=5$ 时拒绝，势为 $\beta_1(p)=p^5$。
- 在 $K\ge3$ 时拒绝，势为 $\beta_2(p)=p^5+5p^4(1-p)+10p^3(1-p)^2$。

令 $U_1,\ldots,U_5$ 独立同分布于 $U(0,1)$，取 $K(p)=\sum_{i=1}^5\mathbf1_{\{U_i\le p\}}$。由于 $K(p)$ 随 $p$ 不减，以上两条势函数也随 $p$ 不减。因此检验大小分别为 $\beta_1(1/2)=1/32$ 和 $\beta_2(1/2)=16/32=1/2$。第二个检验在 $1/2<p<1$ 时功效更高，但只有第一个检验满足水平 $0.05$ 的要求。

按 Shao 的 Example 2.30，再构造一个随机化检验。取 $\varphi(5)=1$、$\varphi(4)=\gamma$，其余取零。这条检验函数随 $K$ 不减，故 $\beta_3(p)$ 也随 $p$ 不减。令检验大小等于 $0.05$，得到[^1]
$$
\beta_3(p)=p^5+5\gamma p^4(1-p),\qquad
\frac{1+5\gamma}{32}=0.05.
$$
解得 $\gamma=0.12$。于是第三个检验在 $p=1/2$ 处的第一类错误概率恰好是 $0.05$。该检验的一致最强性见[单调似然比（Monotone likelihood ratio）](Monotone-likelihood-ratio.md)。

[统计学](../统计学导航.md)

## 参考文献

[^1]: Jun Shao，*Mathematical Statistics*，第 2 版，Springer Texts in Statistics，Springer，2003（2007 年第 4 次印刷修订），§2.4.2，式 (2.31)，第 126 页，Example 2.30，第 128 页。§6.1，式 (6.1)–(6.2)、Definition 6.1，第 393–394 页。Example 6.2，式 (6.7)，第 396 页。

[^2]: 个人笔记，*数理统计补充·假设检验部分*，PDF 第 1 页第 2–3 项、第 3–4 页例 2 和第 4 页第 5 项。前两个拒绝域取自例 2，概率按二项分布精确计算。

[^3]: University of California, Berkeley，STAT 210A，2024 年秋，Hypothesis Testing and the Neyman–Pearson Lemma，§3.3，Uniformly most powerful tests。

[^4]: Cheng Mao，[Hypothesis Testing，MATH 6263](https://cmao35.math.gatech.edu/pdf/testing.pdf#page=9)，Georgia Tech，2022，§1.1.4 与 §1.3.1，第 9、13 页，level of significance 与 uniformly most powerful test。
