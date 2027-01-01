// Anchors point to ordinary Obsidian headings. The notes are readable without JavaScript.
export const illustrations: Record<string, { heading: string; title: string }> = {
  "conditional-expectation": {
    "heading": "可数分割下的条件期望",
    "title": "划分的加细与条件期望"
  },
  "independence": {
    "heading": "两两独立与相互独立",
    "title": "两两独立与相互独立"
  },
  "characteristic-function": {
    "heading": "定义",
    "title": "Bernoulli 分布的特征函数及其模"
  },
  "central-limit-theorem": {
    "heading": "独立同分布情形的中心极限定理",
    "title": "标准化二项分布与标准正态密度"
  },
  "random-walk": {
    "heading": "赌徒破产问题",
    "title": "赌徒破产问题的退出概率"
  },
  "markov-chain-convergence": {
    "heading": "周期性与时间平均",
    "title": "两状态 Markov 链的转移概率与时间平均"
  },
  "poisson-process": {
    "heading": "指数等待时间与到达时刻",
    "title": "Poisson 过程的速率与到达时刻"
  },
  "levy-ito-decomposition": {
    "heading": "补偿小跳积分的收敛性",
    "title": "补偿小跳积分的截断误差"
  },
  "brownian-motion": {
    "heading": "定义",
    "title": "不同时间网格上的 Brownian 运动"
  },
  "quadratic-variation": {
    "heading": "Brownian 运动的二次变差",
    "title": "Brownian 运动的平方增量和"
  },
  "stochastic-integral": {
    "heading": "左端点和与右端点和",
    "title": "Brownian 运动的左端点和与右端点和"
  },
  "ito-formula": {
    "heading": "Brownian 运动的平方与指数鞅",
    "title": "Itô 公式中的二次变差项"
  },
  "cantor-set": {
    "heading": "构造",
    "title": "Cantor 集构造中的区间个数与总长"
  },
  "cantor-function": {
    "heading": "构造",
    "title": "Cantor 函数的分段线性逼近"
  },
  "simple-function-approximation": {
    "heading": "定理",
    "title": "平方函数的简单函数逼近"
  },
  "layer-cake-formula": {
    "heading": "例：幂函数的超水平集",
    "title": "幂函数的超水平集与积分"
  },
  "fubini-theorem": {
    "heading": "例：三角形区域上的累次积分",
    "title": "三角形的水平截面、竖直截面与面积"
  },
  "dominated-convergence-theorem": {
    "heading": "例：幂函数与归一化后的幂函数",
    "title": "幂函数的积分与控制收敛"
  },
  "convergence-in-measure": {
    "heading": "打字机序列（Typewriter sequence）",
    "title": "打字机序列与依测度收敛"
  },
  "lp-space": {
    "heading": "定义",
    "title": "指示函数倍数的 Lᵖ 范数与拟范数"
  },
  "jensen-inequality": {
    "heading": "定理",
    "title": "Jensen 不等式与两点分布的方差"
  },
  "maximum-likelihood-estimator": {
    "heading": "最大值与上确界",
    "title": "五次 Bernoulli 试验的似然函数"
  },
  "mean-squared-error": {
    "heading": "例：样本均值的常数倍",
    "title": "样本均值乘以常数后的均方误差"
  },
  "power-function": {
    "heading": "例：二项分布的三个检验",
    "title": "二项分布的势函数与检验大小"
  },
  "confidence-set": {
    "heading": "例：已知方差的正态总体均值",
    "title": "正态均值置信区间的覆盖概率"
  },
  "empirical-distribution": {
    "heading": "例：重复观测与样本分位数",
    "title": "经验分布函数在重复观测值处的跳跃"
  },
  "sample-quantile": {
    "heading": "分位数的定义",
    "title": "经验分布函数与样本分位数"
  },
  "kernel-density-estimator": {
    "heading": "例：高斯核与带宽",
    "title": "高斯核密度估计与带宽"
  },
  "bootstrap": {
    "heading": "反例：均匀分布的样本最大值",
    "title": "样本最大值的自助分布在零点的概率质量"
  },
  "equicontinuity": {
    "heading": "例",
    "title": "靠近 1 的两个点与固定的函数值差"
  },
  "helly-selection": {
    "heading": "原题中一致收敛的反例",
    "title": "跳点的位置与一致距离"
  },
  "compact-convergence": {
    "heading": "例",
    "title": "向右平移的三角形函数"
  },
  "gram-matrix": {
    "heading": "正定性与线性无关",
    "title": "向量夹角、面积与 Gram 行列式"
  },
  "young-convolution": {
    "heading": "例",
    "title": "两个区间相交的长度就是卷积值"
  },
  "gaussian-wave-packet": {
    "heading": "单位范数的波包",
    "title": "同一高斯波包在空间与频率上的宽度"
  },
  "heat-kernel": {
    "heading": "公式",
    "title": "一维热核的扩散与质量守恒"
  },
  "fourier-series": {
    "heading": "Cesàro 平均",
    "title": "方波的 Fourier 部分和及其 Cesàro 平均"
  },
  "holder-space": {
    "heading": "指数不能任意提高",
    "title": "原点处的 Hölder 差商"
  },
  "self-similar-set": {
    "heading": "例",
    "title": "两个相似副本与维数"
  },
  "spectral-radius": {
    "heading": "正规元与反例",
    "title": "幂零矩阵的算子范数与谱半径"
  },
  "determinantal-process": {
    "heading": "两个点的相关性",
    "title": "固定边缘概率时两个点的联合分布"
  },
  "benford-law": {
    "heading": "离散与连续形式",
    "title": "首位数字占据的对数区间"
  },
  "shannon-entropy": {
    "heading": "例",
    "title": "独立翻转一个公平比特"
  },
  "khintchine-inequality": {
    "heading": "一阶矩估计",
    "title": "独立随机符号和的精确分布"
  },
  "pareto-distribution": {
    "heading": "尺度与条件分布",
    "title": "超过阈值后的 Pareto 尾概率"
  },
  "zipf-law": {
    "heading": "定义",
    "title": "排名和频率的幂律"
  }
}
