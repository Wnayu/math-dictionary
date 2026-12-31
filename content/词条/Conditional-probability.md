---
title: "条件概率与 Bayes 公式（Conditional probability and Bayes formula）"
aliases: ["条件概率", "Conditional probability", "Bayes公式", "Bayes formula", "全概率公式", "Law of total probability"]
type: "concept"
tags: ["probability"]
draft: false
publish: true
status: "needs-review"
primaryReference: 1
verified: false
---



给定事件 $B$ 的条件概率（conditional probability）把 $A$ 与 $B$ 同时发生的概率除以 $P(B)$。这个定义要求 $P(B)>0$。若条件由一个子 σ-代数给出，条件概率用指示函数的条件期望定义。[^1]

## 定义

对事件 $A,B\in\mathcal F$ 且 $P(B)>0$，定义 $P(A\mid B)=P(A\cap B)/P(B)$。固定 $B$ 后，映射 $A\mapsto P(A\mid B)$ 是原可测空间上的概率测度，且给 $B$ 概率 $1$。[^1]

更一般地，对子 σ-代数 $\mathcal G$，记 $P(A\mid\mathcal G)=\mathbb E[1_A\mid\mathcal G]$。它是一个 $\mathcal G$-可测随机变量，取值于 $[0,1]$，只在几乎必然意义下确定。其存在性与版本问题见[条件期望（Conditional expectation）](Conditional-expectation.md)。

## 例：交换条件事件

在 $1,\ldots,6$ 中等概率抽一个数。令 $A$ 为偶数，$B$ 为大于 $4$。已知 $B$ 后候选只剩 $5,6$，故 $P(A\mid B)=1/2$。已知 $A$ 后候选为 $2,4,6$，故 $P(B\mid A)=1/3$。分子都是 $P(\{6\})$，分母由已知事件决定。

## 全概率公式与 Bayes 公式

设 $(B_j)_{j\ge1}$ 是 $\Omega$ 的可测划分，$J=\{j:P(B_j)>0\}$。全概率公式（law of total probability）给出[^2]
$$
P(A)=\sum_{j\in J} P(A\mid B_j)P(B_j).
$$
若 $P(A)>0$，则对每个 $i\in J$，由 Bayes 公式（Bayes’ formula）有[^1]
$$
P(B_i\mid A)=\frac{P(A\mid B_i)P(B_i)}{\sum_{j\in J}P(A\mid B_j)P(B_j)}.
$$

> [!proof]- 证明
> $A$ 是各 $A\cap B_j$ 的不交并。对 $j\notin J$ 有 $P(A\cap B_j)=0$。对 $j\in J$ 则有 $P(A\cap B_j)=P(A\mid B_j)P(B_j)$。利用可数可加性求和得第一式。再将 $P(B_i\mid A)=P(A\cap B_i)/P(A)$ 的分子和分母分别代入上式即可。

## 例：给定检测结果的条件概率

以下概率为例题假设。设患病事件为 $D$，$P(D)=0.01$，阳性事件为 $T$。若 $P(T\mid D)=0.99$、$P(T\mid D^c)=0.05$，则
$$
P(D\mid T)=\frac{0.99\times0.01}{0.99\times0.01+0.05\times0.99}=\frac16.
$$
在这个例子中，$P(T\mid D)=0.99$，而 $P(D\mid T)=1/6$。前者以患病为条件，后者以检测阳性为条件。

## 以概率为零的事件为条件

若实随机变量 $Y$ 的分布函数连续，则对每个 $y\in\mathbb R$ 都有 $P(Y=y)=0$。此时 $P(X\in A\mid Y=y)$ 表示所选[正则条件分布（Regular conditional distribution）](Regular-conditional-distribution.md) $K(y,A)$ 的值。对于给定的 $A$，该值只在 $P_Y$-几乎处处意义下唯一。若 $(X,Y)$ 有联合密度，条件密度的商式只在边缘密度 $0<f_Y(y)<\infty$ 时直接适用。[^1]

**注**：独立事件满足 $P(A\mid B)=P(A)$（当 $P(B)>0$）；条件化以后是否仍独立是另一问题，见[条件独立（Conditional independence）](Conditional-independence.md)。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.1，第 205–206 页，Examples 4.1.5–4.1.6，第 208–209 页，§4.1.3，第 214 页，Exercise 4.1.1（Bayes’ formula），第 216 页。

[^2]: [Probability 讲义，§4.2 Bayes’ Rule](https://www.math.bgu.ac.il/~yadina/teaching/probability/prob_notes.pdf#page=27)，第 27 页（law of total probability）。该处假定各项概率均为正，上式略去零概率项。
