---
title: "积分换元公式（Change of variables formula）"
aliases:
  - "积分换元公式"
  - "Change of variables formula"
  - "可微"
  - "Differentiability"
  - "偏导数"
  - "Partial derivative"
  - "微分同胚"
  - "Diffeomorphism"
  - "行列式"
  - "Determinant"
  - "Jacobian 矩阵"
  - "Jacobian matrix"
  - "Jacobian行列式"
  - "Jacobian determinant"
  - "正交变换"
  - "Orthogonal transformation"
type: theorem
tags:
  - measure-theory
draft: false
publish: true
status: needs-review
primaryReference: 1
verified: false
---



积分换元公式（change of variables formula）给出欧氏空间中微分同胚变换前后两个积分的关系。一般测度空间上的换元公式只用到可测映射，见[推前测度（Pushforward measure）](Pushforward-measure.md)。下面采用 Folland 定理 2.47 的假设。[^1]

## C¹ 微分同胚下的换元公式

以下 $m_n$ 是 $n$ 维 [Lebesgue 测度（Lebesgue measure）](Lebesgue-measure.md)，$dx,dy$ 表示对它积分，$L^1$ 表示相应的可积函数空间，见 [Lp 空间（Lp space）](Lp-space.md)。设 $\Omega\subseteq\mathbb R^n$ 开，$G:\Omega\to G(\Omega)$ 为 $C^1$ 微分同胚（$C^1$ diffeomorphism），即 $G(\Omega)$ 也是开集，$G$ 为双射，且 $G,G^{-1}$ 均一阶连续可微。由逆函数定理（inverse function theorem），等价地可在开集 $\Omega$ 上要求 $G$ 单射、连续可微且处处 $\det DG(x)\ne0$。此时 $f$ 在 $G(\Omega)$ 上 Lebesgue 可测便保证 $f\circ G$ 在 $\Omega$ 上 Lebesgue 可测。若再有 $f\ge0$ 或 $f\in L^1(G(\Omega))$，则
$$
\int_{G(\Omega)}f(y)\,dy
=\int_\Omega f(G(x))\,|\det DG(x)|\,dx.
$$
可测集 $E\subseteq\Omega$ 的像也 Lebesgue 可测，且
$$
m_n(G(E))=\int_E|\det DG(x)|\,dx.
$$

> [!proof]- 由线性换元和小立方体估计证明
> 按 Folland 定理 2.44，若 $A$ 为可逆线性变换，则 $m_n(AE)=|\det A|m_n(E)$。以下先处理 Borel 集，记 $J(x)=|\det DG(x)|$。取向量上的最大值范数 $\|x\|_\infty=\max_i|x_i|$ 及相应的算子范数。
>
> 固定 $\varepsilon>0$ 和 $a\in\Omega$，取 $A=DG(a)$。由导数连续及 $J(a)>0$，可取一个含 $a$ 的开立方体 $U\subset\Omega$，使对所有 $x\in U$ 有
> $$
> \|A^{-1}DG(x)\|\le 1+\varepsilon,\qquad
> J(a)\le(1+\varepsilon)J(x).
> $$
> 沿线段积分得到 $H=A^{-1}\circ G$ 在 $U$ 上满足 $\|H(x)-H(z)\|_\infty\le(1+\varepsilon)\|x-z\|_\infty$。若 $E\subset U$ 为 Borel 集，用轴平行立方体可数覆盖 $E$。每个边长为 $s$ 的立方体与 $E$ 的交在 $H$ 下的像，可放入边长 $(1+\varepsilon)s$ 的闭立方体中，因为每一坐标的振幅至多为这个数。对覆盖取下确界即得 $m_n(H(E))\le(1+\varepsilon)^nm_n(E)$。这里用到 Lebesgue 外测度可用立方体覆盖计算，这也可由开集的外正则性和开集分为可数个不交的半开二进制立方体得到。
>
> $G$ 及其逆映射均连续，因而 $G(E)$ 和 $H(E)$ 都是 Borel 集。由线性换元，
> $$
> m_n(G(E))=J(a)m_n(H(E))\le(1+\varepsilon)^{n+1}\int_E J\,dm_n.
> $$
> 由欧氏空间的可数拓扑基，可从这些 $U$ 中取可数覆盖。按首次出现的下标将每个 Borel 集分为不交的可数片，利用 $G$ 的单射性相加，再令 $\varepsilon\downarrow0$，得 $m_n(G(E))\le\int_E J\,dm_n$。
>
> 对 $E=G^{-1}(B)$ 应用上式，先得指示函数的不等式，再由简单函数逼近与单调收敛得到 $\int_{G(\Omega)} f\le\int_\Omega(f\circ G)J$，其中 $f$ 为非负 Borel 函数。对逆映射和非负函数 $(f\circ G)J$ 使用同一不等式，由 $|\det D(G^{-1})(G(x))|J(x)=1$ 得反向不等式。
>
> 上面的集合不等式对 $G$ 和 $G^{-1}$ 都成立，故二者均把 Borel 零集映成零集。由 Lebesgue 测度的完备化，可测集的像、逆像仍可测，等式也保持成立。取可测简单函数并单调逼近即得非负函数情形，最后分解实部与虚部的正负部分，得到绝对可积情形。

## 微分、Jacobian 矩阵与行列式

称 $G$ 在 $x$ 处可微（differentiable），是指存在线性映射 $DG(x):\mathbb R^n\to\mathbb R^n$ 使得[^2]
$$
\lim_{\substack{h\to0\\h\ne0}}
\frac{|G(x+h)-G(x)-DG(x)h|}{|h|}=0.
$$
$|\cdot|$ 是欧氏范数，$h$ 足够小时要求 $x+h\in\Omega$。线性映射的含义见[赋范空间（Normed space）](Normed-space.md)。在标准基下，$DG(x)$ 的矩阵称为 Jacobian 矩阵（Jacobian matrix），记作 $DG(x)=(\partial G_i/\partial x_j)_{i,j=1}^n$。[^3] 第 $j$ 个坐标方向上的偏导数（partial derivative）定义为
$$
\frac{\partial G_i}{\partial x_j}(x)=\lim_{t\to0}\frac{G_i(x+te_j)-G_i(x)}{t},
$$
其中 $e_j$ 是第 $j$ 个坐标为 $1$、其余坐标为 $0$ 的向量。$C^1$ 表示这些一阶偏导存在且连续；在开集上，这保证上面的可微性。$n=1$ 时，此定义退化为通常差商极限给出的导数。

对 $n\times n$ 矩阵 $A=(a_{ij})$，行列式（determinant）为[^4]
$$
\det A=\sum_{\sigma\in S_n}(-1)^{I(\sigma)}
\prod_{i=1}^n a_{i,\sigma(i)}.
$$
其中 $S_n$ 是 $\{1,\ldots,n\}$ 上全体排列的集合，逆序数（number of inversions）$I(\sigma)$ 是满足 $i<j$ 且 $\sigma(i)>\sigma(j)$ 的指标对的个数。$\det DG(x)$ 称为 Jacobian 行列式（Jacobian determinant）。[^3]

由逆函数定理，$D(G^{-1})(G(x))=(DG(x))^{-1}$，故 $|\det D(G^{-1})(G(x))|=1/|\det DG(x)|$。[^1]

## 例：行列式的符号与面积

设 $G(u,v)=(u+v,u-v)$。单位正方形两条邻边的像分别是向量 $(1,1)$ 和 $(1,-1)$，它们正交且长度均为 $\sqrt2$。$\det DG=-2$，面积则为 $|\det DG|=2$。

## 可逆线性变换与平移

若 $G(x)=Ax+b$，其中 $A$ 可逆（存在矩阵 $A^{-1}$ 使 $AA^{-1}=A^{-1}A=I$，$I$ 为单位矩阵），则 $m_n(G(E))=|\det A|m_n(E)$。平移和正交变换（orthogonal transformation）保持 Lebesgue 测度；后者指 $x\mapsto Ax$ 且 $A^{\mathsf T}A=I$，其中 $A^{\mathsf T}$ 为转置矩阵。这样的变换保持欧氏内积，见[内积空间（Inner product space）](Inner-product-space.md)。各方向按 $r\ne0$ 伸缩使体积乘 $|r|^n$。[^1]

## 例：平方映射的单射区间

在 $(0,\infty)$ 上令 $y=x^2$。若 $f$ 非负可测或绝对可积，则
$$
\int_0^\infty f(y)\,dy=\int_0^\infty f(x^2)\,2x\,dx.
$$

在 $(-\infty,0)$ 上也得到相同的积分。因此若 $x$ 取遍实轴，则 $\int_{\mathbb R\setminus\{0\}} f(x^2)\,2|x|\,dx=2\int_0^\infty f(y)\,dy$。每个 $y>0$ 对应两个点。

## 推前测度的密度

在 $\Omega$ 上令 $d\lambda(x)=|\det DG(x)|\,dx$，即取[具有密度的测度（measure with density）](Weighted-measure.md)。换元公式给出 $G_*\lambda=m_n|_{G(\Omega)}$。若改为推前 $m_n|_\Omega$，对 $G^{-1}$ 使用同一公式可得
$$
\frac{d\bigl(G_*(m_n|_\Omega)\bigr)}{d(m_n|_{G(\Omega)})}(y)
=|\det D(G^{-1})(y)|,\qquad m_n\text{-a.e. } y\in G(\Omega).
$$
这里 $m_n|_\Omega$ 是[限制测度（Restricted measure）](Restricted-measure.md)，分式表示[Radon–Nikodym 导数（Radon–Nikodym derivative）](Radon-Nikodym-derivative.md)。事实上，对每个 Lebesgue 可测集 $B\subseteq G(\Omega)$，有
$$
\begin{aligned}
(G_*(m_n|_\Omega))(B)
&=m_n(G^{-1}(B))\\
&=\int_B|\det D(G^{-1})(y)|\,dy.
\end{aligned}
$$

## 相关词条

[推前测度（Pushforward measure）](Pushforward-measure.md) · [Lebesgue测度（Lebesgue measure）](Lebesgue-measure.md) · [极坐标积分（polar integration）](Polar-coordinates.md)

[分析学](../测度论导航.md)

## 参考文献

[^1]: Gerald B. Folland，*Real Analysis: Modern Techniques and Their Applications*，第 2 版，Wiley，1999，§2.6，第 71、73–76 页，Theorems 2.42、2.44、2.47，式 (2.45)、(2.48) 与 Corollary 2.46。上面的证明从线性换元出发，用局部覆盖完成估计。

[^2]: A. W. van der Vaart，*Asymptotic Statistics*，Cambridge Series in Statistical and Probabilistic Mathematics 3，Cambridge University Press，1998，第 3 章，第 25–26 页，total derivative 与 partial derivatives。

[^3]: Texas A&M University，[Lecture Notes for ECON 660 and ECON 460](https://people.tamu.edu/~gtian/Lecture%20Notes%20for%20ECON660%20and%20ECON460-2024-08.pdf#page=130)，§7.7，第 125 页，Note on Jacobian Determinants。

[^4]: [POL502 Lecture Notes: Linear Algebra](https://imai.fas.harvard.edu/teaching/files/matrix.pdf#page=6)，§2，Definitions 8–9，permutation、inversion 与 determinant。
