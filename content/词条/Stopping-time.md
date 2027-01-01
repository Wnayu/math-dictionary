---
title: "停时（Stopping time）"
aliases: ["停时", "Stopping time", "停止过程", "Stopped process", "停时σ代数", "Stopping-time sigma-algebra"]
type: concept
tags: [probability, stochastic-processes]
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



给定滤过 $(\mathcal F_t)$，一个随机时间 $T$ 是否为停时（stopping time）取决于各事件 $\{T\le t\}$ 的可测性。连续时间中，下文采用 Le Gall 的约定。[^2]

## 定义

相对于[滤过（Filtration）](Filtration.md)，映射 $T:\Omega\to[0,\infty]$ 是停时，如果
$$
\{T\le t\}\in\mathcal F_t\qquad(t\ge0).
$$
离散时间中，$T$ 取值于 $\mathbb N_0\cup\{\infty\}$，条件为对每个整数 $n\ge0$ 有 $\{T\le n\}\in\mathcal F_n$，等价于 $\{T=n\}\in\mathcal F_n$。[^1]

Durrett 在连续时间中用 $\{T<t\}\in\mathcal F_t$。上面的定义蕴含这一条件，因为 $\{T<t\}=\bigcup_{q\in\mathbb Q,\,0\le q<t}\{T\le q\}$。反向推论在滤过右连续时成立，此时 $\{T\le t\}=\bigcap_{m\ge1}\{T<t+1/m\}\in\mathcal F_{t+}=\mathcal F_t$。[^1][^2]

反例　设 $0<P(A)<1$，$t\le1$ 时 $\mathcal F_t$ 为平凡 $\sigma$-代数，$t>1$ 时 $\mathcal F_t=\sigma(A)$。令 $T=1$ 于 $A$ 上，$T=2$ 于 $A^c$ 上。此时对所有 $t$ 都有 $\{T<t\}\in\mathcal F_t$，但 $\{T\le1\}=A\notin\mathcal F_1$。

令 $\mathcal F=\sigma(\bigcup_{t\ge0}\mathcal F_t)$。停时 $T$ 处的 $\sigma$-代数（$\sigma$-field associated with $T$）定义为[^2]
$$
\mathcal F_T=\{A\in\mathcal F:A\cap\{T\le t\}\in\mathcal F_t\text{ 对所有 }t\ge0\}.
$$
若 $S\le T$ 为停时，则 $\mathcal F_S\subseteq\mathcal F_T$。对[渐进可测（progressively measurable）](Predictable-process.md)的实值过程 $X$，在 $\{T<\infty\}$ 上取 $X_T$，在 $\{T=\infty\}$ 上取 $0$，所得随机变量关于 $\mathcal F_T$ 可测。右连续的适应过程满足此条件。[^2]

## 反例：最后一次出现正面的时刻

独立投掷公平硬币五次，令 $L$ 为最后一次正面的序号，无正面时取零。对自然滤过，前三次结果不能决定 $\{L\le3\}$，因为这要求第四、五次都为反面。该事件与前三次生成的 $\sigma$-代数独立且概率为 $1/4$，故不属于该 $\sigma$-代数，$L$ 不是停时。

## 停止过程与停时的上、下确界

停止过程（stopped process）记为 $X^T_t=X_{t\wedge T}$，其中 $t\wedge T=\min(t,T)$。$S\wedge T$、$S\vee T$ 是停时。由 $\{\sup_n T_n\le t\}=\bigcap_n\{T_n\le t\}$ 知可数个停时的上确界仍为停时。若滤过右连续，下确界也是停时。事实上，
$$
\{\inf_nT_n<t\}=\bigcup_n\{T_n<t\},\qquad
\{\inf_nT_n\le t\}=\bigcap_{m\ge1}\{\inf_nT_n<t+1/m\}.
$$
右侧第二个交集对每个 $k$ 都可以只取 $m\ge k$，故属于每个 $\mathcal F_{t+1/k}$。[^2]

## 首次进入时间

约定 $\inf\varnothing=\infty$。离散时间适应过程首次进入可测集 $A$ 的时间 $T_A=\inf\{n\ge0:X_n\in A\}$ 是停时，因为 $\{T_A\le n\}=\bigcup_{k=0}^n\{X_k\in A\}$。

设 $X$ 为实值适应过程，$T_A=\inf\{s\ge0:X_s\in A\}$。若路径右连续、$A$ 为开集，则 $\{T_A<t\}=\bigcup_{q\in\mathbb Q,\,0\le q<t}\{X_q\in A\}$。滤过右连续时，$T_A$ 是停时。[^2]

若路径连续且 $A$ 为非空闭集，则 $\{T_A\le t\}=\{\inf_{s\in D_t}d(X_s,A)=0\}$，其中 $D_t=([0,t]\cap\mathbb Q)\cup\{t\}$，$d(x,A)=\inf_{a\in A}|x-a|$。这是因为连续函数 $s\mapsto d(X_s,A)$ 在 $[0,t]$ 上达到最小值。右侧事件属于 $\mathcal F_t$，此处无须滤过右连续。

**注**：固定期限前“最后一次到达”的时刻一般不是停时，因为判断某次到达是否最后一次需要未来信息。停时并不意味着有界或有有限期望；这些是[可选停止定理（Optional stopping theorem）](Optional-stopping-theorem.md)中的额外条件。

[概率论](../概率论导航.md)

## 参考文献

[^1]: Rick Durrett，*Probability: Theory and Examples*，Version 5，2019 年 1 月 11 日，§4.2，第 220 页和 §7.3，第 366–367 页。两处分别讨论离散时间与连续时间的 stopping time。

[^2]: Jean-François Le Gall，*Brownian Motion, Martingales, and Stochastic Calculus*，Graduate Texts in Mathematics 274，Springer，2016，§3.2，第 44–48 页，Definition 3.5、Proposition 3.6、Theorem 3.7、Proposition 3.9。
