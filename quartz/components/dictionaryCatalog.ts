import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { slugifyFilePath, type FilePath } from "../util/path"

// The three Obsidian outlines are the single source of subject membership.
// Run at build time only. No published page needs a second request for categories or books.
export const subjects = [
  { name: "概率论", slug: "概率论导航" },
  { name: "分析学", slug: "测度论导航" },
  { name: "统计学", slug: "统计学导航" },
]
type Location = { name: string; slug: string; topic: string; source?: string; ref?: string }
export const catalog = new Map<string, Location>()
const titleForms: [RegExp, string][] = [
  [/^Terence Tao.*epsilon of room/i, "Terence Tao · An epsilon of room"],
  [/^Terence Tao/, "Terence Tao · Probability Theory"],
  [/^Gerald B. Folland/, "Gerald B. Folland · Real Analysis"],
  [/^Rick Durrett/, "Rick Durrett · Probability: Theory and Examples"],
  [/^David Applebaum/, "David Applebaum · Lévy Processes and Stochastic Calculus"],
  [/^Olav Kallenberg/, "Olav Kallenberg · Foundations of Modern Probability"],
  [/^Jun Shao/, "Jun Shao · Mathematical Statistics"],
  [/^Richard F. Bass/, "Richard F. Bass · Real Analysis for Graduate Students"],
  [/^Jean-François Le Gall/, "Jean-François Le Gall · Brownian Motion, Martingales, and Stochastic Calculus"],
  [/^Bing-Yi Jing/, "Bing-Yi Jing · Advanced Probability Theory"],
  [/^Russell Lyons/, "Russell Lyons · Stochastic Calculus"],
]
for (const subject of subjects) {
  const outline = join(process.cwd(), "content", subject.slug + ".md")
  if (!existsSync(outline)) continue
  let topic = ""
  for (const line of readFileSync(outline, "utf8").split(/\r?\n/)) {
    if (line.startsWith("## ")) topic = line.slice(3).trim()
    const relative = line.match(/^- \[.*\]\((词条\/[^/\\]+\.md)\)\s*$/)?.[1]
    if (!relative || !topic) continue
    const slug = slugifyFilePath(relative as FilePath)
    const file = join(process.cwd(), "content", relative)
    if (!existsSync(file)) continue
    const note = readFileSync(file, "utf8")
    const ref = note.match(/^primaryReference:\s*(\d+)\s*$/m)?.[1] ?? "1"
    const citation = note.split(/\r?\n/).find((s) => s.startsWith("[^" + ref + "]: "))?.replace(/^\[\^\d+\]: /, "")
    const source = citation && (titleForms.find(([re]) => re.test(citation))?.[1] ??
      citation.match(/\*([^*]+)\*/)?.[1] ?? citation.split(/[，,。]/)[0])
    catalog.set(slug, { ...subject, topic, source, ref })
  }
}

// A search for a secondary term can open the section in which it is treated.
// Keep the Obsidian alias list authoritative. If a heading or alias changes,
// the build drops its old target and falls back to the article URL.
export const sectionLinks: Record<string, [id: string, title: string, ...aliases: string[]][]> = {
  "词条/law-of-a-random-variable": [
    ["同分布", "同分布", "同分布", "Identically distributed"],
    ["退化分布与对称分布", "退化分布与对称分布", "退化分布", "Degenerate distribution", "对称分布", "Symmetric distribution"],
  ],
  "词条/expectation": [
    ["绝对矩与尾概率", "绝对矩与尾概率", "绝对矩", "Absolute moment", "尾概率", "Tail probability"],
  ],
  "词条/covariance": [
    ["协方差矩阵与相关系数", "协方差矩阵与相关系数", "协方差矩阵", "Covariance matrix", "相关系数", "Correlation coefficient"],
    ["独立与不相关", "独立与不相关", "不相关", "Uncorrelated"],
  ],
  "词条/independence": [
    ["定义", "定义", "相互独立", "两两独立", "Pairwise independence", "独立同分布", "Independent and identically distributed"],
  ],
  "词条/conditional-probability": [
    ["全概率公式与-bayes-公式", "全概率公式与 Bayes 公式", "Bayes公式", "全概率公式", "Law of total probability"],
  ],
  "词条/conditional-expectation-properties": [
    ["塔式性质", "塔式性质", "塔式性质", "Tower property"],
    ["条件-jensen-不等式与收缩性", "条件 Jensen 不等式与收缩性", "条件Jensen不等式", "Conditional Jensen inequality"],
  ],
  "词条/common-probability-distributions": [
    ["离散分布", "离散分布", "Bernoulli分布", "Bernoulli distribution", "Poisson分布", "Poisson distribution", "二项分布", "Binomial distribution", "几何分布", "Geometric distribution"],
    ["具有-lebesgue-密度的分布", "具有 Lebesgue 密度的分布", "均匀分布", "Uniform distribution", "指数分布", "Exponential distribution", "Gamma分布", "Gamma distribution", "Beta分布", "Beta distribution", "正态分布", "Normal distribution", "Cauchy分布", "Cauchy distribution"],
  ],
  "词条/markov-inequality": [
    ["chebyshev-不等式与依测度收敛", "Chebyshev 不等式与依测度收敛", "Chebyshev 不等式"],
  ],
  "词条/zero-one-laws": [
    ["hewittsavage-零一律", "Hewitt–Savage 零一律", "Hewitt–Savage零一律"],
  ],
  "词条/probability-metrics": [
    ["ky-fan-度量", "Ky Fan 度量", "Ky Fan度量", "Ky Fan metric"],
    ["lévy-度量", "Lévy 度量", "Lévy度量", "Lévy metric"],
  ],
  "词条/central-limit-theorem": [
    ["cramérwold-定理", "Cramér–Wold 定理", "Cramér–Wold 定理", "Cramér–Wold device"],
  ],
  "词条/lindeberg-feller-theorem": [
    ["lindeberg-条件与中心极限定理", "Lindeberg 条件与中心极限定理", "Lindeberg条件", "Lindeberg condition"],
    ["lyapunov-条件", "Lyapunov 条件", "Lyapunov条件", "Lyapunov condition"],
  ],
  "词条/edgeworth-expansion": [
    ["累积量与-hermite-多项式", "累积量与 Hermite 多项式", "Hermite多项式", "Hermite polynomials"],
  ],
  "词条/large-deviations": [
    ["大偏差原理与速率函数", "大偏差原理与速率函数", "大偏差原理", "Large deviation principle", "速率函数", "Rate function"],
    ["cramér-定理与样本均值的右尾概率", "Cramér 定理与样本均值的右尾概率", "Cramér定理"],
  ],
  "词条/filtration": [
    ["完备性与右连续性", "完备性与右连续性", "通常条件", "Usual conditions"],
    ["适应过程与可预测过程", "适应过程与可预测过程", "适应过程", "Adapted process"],
  ],
  "词条/predictable-process": [
    ["定义", "定义", "渐进可测过程", "Progressively measurable process", "可选过程", "Optional process"],
  ],
  "词条/stopping-time": [
    ["停止过程与停时的上下确界", "停止过程与停时的上、下确界", "停止过程", "Stopped process"],
  ],
  "词条/local-martingale": [
    ["定义", "定义", "局部化", "Localization"],
    ["连续局部鞅的局部化序列", "连续局部鞅的局部化序列", "连续局部鞅", "Continuous local martingale"],
    ["严格局部鞅", "严格局部鞅", "严格局部鞅", "Strict local martingale"],
  ],
  "词条/doob-maximal-inequality": [
    ["doob-不等式", "Doob 不等式", "Doob不等式"],
    ["lp-最大不等式", "Lp 最大不等式", "Lp最大不等式"],
  ],
  "词条/upcrossing-inequality": [
    ["上穿次数与上穿不等式", "上穿次数与上穿不等式", "上穿次数", "Number of upcrossings"],
  ],
  "词条/reverse-martingale": [
    ["反向鞅收敛定理", "反向鞅收敛定理", "反向鞅收敛定理"],
  ],
  "词条/martingale-central-limit-theorem": [
    ["鞅的函数型中心极限定理", "鞅的函数型中心极限定理", "鞅函数型中心极限定理", "Martingale functional central limit theorem"],
  ],
  "词条/stochastic-process": [
    ["路径的连续性与单侧极限", "路径的连续性与单侧极限", "Càdlàg"],
    ["互为修改与不可区分", "互为修改与不可区分", "随机过程的修改", "不可区分", "Indistinguishable"],
  ],
  "词条/markov-chain": [
    ["沟通类不可约性与周期", "沟通类、不可约性与周期", "不可约链", "Irreducible chain", "沟通类", "Communicating class", "周期", "Period", "非周期", "Aperiodicity"],
  ],
  "词条/chapman-kolmogorov-equations": [
    ["转移半群与-chapmankolmogorov-方程", "转移半群与 Chapman–Kolmogorov 方程", "转移半群", "Transition semigroup"],
  ],
  "词条/random-walk": [
    ["赌徒破产问题", "赌徒破产问题", "赌徒破产", "Gambler’s ruin"],
  ],
  "词条/stationary-distribution": [
    ["细致平衡与可逆性", "细致平衡与可逆性", "细致平衡", "Detailed balance", "可逆Markov链", "Reversible Markov chain"],
  ],
  "词条/infinitesimal-generator": [
    ["无穷小生成元及其定义域", "无穷小生成元及其定义域", "生成元定义域", "Generator domain"],
    ["正最大值原理", "正最大值原理", "正最大值原理", "Positive maximum principle"],
  ],
  "词条/resolvent": [
    ["预解恒等式", "预解恒等式", "预解恒等式", "Resolvent identity"],
  ],
  "词条/renewal-process": [
    ["更新时刻更新计数与更新测度", "更新时刻、更新计数与更新测度", "更新函数", "Renewal function", "更新测度", "Renewal measure"],
    ["年龄剩余寿命与周期长度", "年龄、剩余寿命与周期长度", "年龄", "Age", "剩余寿命", "Residual lifetime"],
  ],
  "词条/renewal-theorem": [
    ["大数律与初等更新定理", "大数律与初等更新定理", "初等更新定理", "Elementary renewal theorem"],
    ["blackwell-更新定理与非算术分布", "Blackwell 更新定理与非算术分布", "Blackwell更新定理"],
    ["关键更新定理与直接-riemann-可积性", "关键更新定理与直接 Riemann 可积性", "关键更新定理", "Key renewal theorem", "直接Riemann可积"],
  ],
  "词条/stationary-process": [
    ["严格平稳与弱平稳", "严格平稳与弱平稳", "严格平稳", "Strict stationarity", "弱平稳", "Weak stationarity"],
    ["保测变换不变事件与遍历性", "保测变换、不变事件与遍历性", "遍历性", "Ergodicity", "保测变换", "Measure-preserving transformation", "不变σ代数"],
  ],
  "词条/mixing-processes": [
    ["两个-σ-代数的混合系数", "两个 σ-代数的混合系数", "强混合", "Strong mixing", "α混合", "Alpha mixing", "强混合系数", "Strong mixing coefficient"],
    ["m-依赖序列", "m 依赖序列", "m依赖", "m-dependence"],
  ],
  "词条/ergodic-theorem": [
    ["最大遍历引理与遍历定理的证明", "最大遍历引理与遍历定理的证明", "最大遍历引理", "Maximal ergodic lemma"],
  ],
  "词条/stationary-central-limit-theorem": [
    ["鞅差与余边界的分解", "鞅差与余边界的分解", "鞅余边界分解", "Martingale-coboundary decomposition"],
  ],
  "词条/gaussian-process": [
    ["高斯向量与高斯过程", "高斯向量与高斯过程", "高斯向量", "Gaussian vector"],
    ["中心高斯空间与高斯白噪声", "中心高斯空间与高斯白噪声", "中心高斯空间", "Gaussian space", "高斯白噪声", "Gaussian white noise"],
  ],
  "词条/cameron-martin-theorem": [
    ["cameronmartin-空间与平移公式", "Cameron–Martin 空间与平移公式", "Cameron–Martin space", "Cameron–Martin 空间"],
  ],
  "词条/poisson-process": [
    ["指数等待时间与到达时刻", "指数等待时间与到达时刻", "到达时间", "Arrival time"],
  ],
  "词条/levy-path-variation": [
    ["跳跃活动", "跳跃活动", "有限活动", "Finite activity", "无限活动", "Infinite activity"],
  ],
  "词条/stochastic-exponential": [
    ["随机对数", "随机对数", "随机对数", "Stochastic logarithm"],
  ],
  "词条/local-time": [
    ["定义", "定义", "Right local time", "右局部时"],
    ["右局部时与对称局部时", "右局部时与对称局部时", "Symmetric local time", "对称局部时"],
  ],
  "词条/stochastic-differential-equation": [
    ["强解弱解与爆炸时刻", "强解、弱解与爆炸时刻", "爆炸时刻", "Explosion time"],
  ],
  "词条/dirichlet-problem": [
    ["正则边界点与外锥条件", "正则边界点与外锥条件", "正则边界点", "Regular boundary point"],
  ],
  "词条/equivalence-relation": [
    ["选择公理", "选择公理", "选择公理", "Axiom of choice"],
  ],
  "词条/topological-space": [
    ["拓扑基与第二可数性", "拓扑基与第二可数性", "拓扑基", "第二可数", "Topological base", "Subbase", "Second countable"],
    ["hausdorff-性紧致性与局部紧致性", "Hausdorff 性、紧致性与局部紧致性", "Hausdorff空间", "紧致", "局部紧致", "Compactness", "Local compactness"],
    ["稠密集完美集与连通性", "稠密集、完美集与连通性", "稠密", "无处稠密", "完美集", "连通", "全不连通", "Dense set", "Nowhere dense", "Perfect set", "Connected", "Totally disconnected"],
  ],
  "词条/metric-space": [
    ["收敛cauchy-序列与完备性", "收敛、Cauchy 序列与完备性", "Cauchy序列", "完备度量空间", "Cauchy sequence", "Complete metric space"],
    ["baire-纲定理", "Baire 纲定理", "Baire 纲定理", "Baire category theorem"],
    ["连续一致连续与-lipschitz-连续", "连续、一致连续与 Lipschitz 连续", "一致连续", "Lipschitz连续", "Uniform continuity", "Lipschitz continuity"],
    ["hölder-连续", "Hölder 连续", "Hölder 连续", "Hölder continuity"],
    ["函数列的逐点收敛与一致收敛", "函数列的逐点收敛与一致收敛", "逐点收敛", "一致收敛", "Pointwise convergence", "Uniform convergence"],
  ],
  "词条/normed-space": [
    ["半范数拟范数与商空间", "半范数、拟范数与商空间", "半范数", "拟范数", "Seminorm", "Quasi-norm"],
    ["完备性与-banach-空间", "完备性与 Banach 空间", "Banach空间", "Banach space"],
    ["等距同构与线性映射", "等距同构与线性映射", "等距同构", "Isometric isomorphism"],
    ["一致有界原理", "一致有界原理", "一致有界原理", "Uniform boundedness principle", "Banach–Steinhaus 定理", "Banach–Steinhaus theorem"],
    ["弱拓扑与弱收敛", "弱拓扑与弱收敛", "向量的弱收敛", "弱拓扑", "Weak topology"],
    ["对偶空间上的弱星拓扑", "对偶空间上的弱星拓扑", "弱星拓扑", "Weak* topology"],
  ],
  "词条/inner-product-space": [
    ["正交与正交投影", "正交与正交投影", "正交", "正交投影", "正交补", "Orthogonality", "Orthogonal projection", "Orthogonal complement"],
  ],
  "词条/convex-function": [
    ["仿射函数与支撑直线", "仿射函数与支撑直线", "仿射函数", "支撑直线", "次梯度", "Affine function", "Supporting line", "Subgradient"],
  ],
  "词条/set-algebra": [
    ["环与半环", "环与半环", "集合环", "半环"],
  ],
  "词条/semifinite-measure": [
    ["测度的半有限部分", "测度的半有限部分", "半有限部分", "Semifinite part"],
  ],
  "词条/almost-everywhere": [
    ["随机过程的修改与不可区分性", "随机过程的修改与不可区分性", "修改", "Modification"],
  ],
  "词条/continuity-of-measures": [
    ["从下连续性continuity-from-below", "从下连续性（Continuity from below）", "从下连续性"],
    ["从上连续性continuity-from-above", "从上连续性（Continuity from above）", "从上连续性"],
  ],
  "词条/atoms": [
    ["定义", "定义", "测度原子", "无原子测度", "Atomless measure"],
  ],
  "词条/lebesgue-stieltjes-measure": [
    ["单点的测度与函数的跳跃", "单点的测度与函数的跳跃", "跳跃量"],
  ],
  "词条/regularity-of-measures": [
    ["局部有限性与-radon-测度", "局部有限性与 Radon 测度", "局部有限测度", "Locally finite measure", "Radon 测度", "Radon measure"],
  ],
  "词条/counting-measure": [
    ["归一化计数测度", "归一化计数测度", "归一化计数测度", "Normalised counting measure", "Uniform probability measure"],
  ],
  "词条/cantor-set": [
    ["正测度的广义-cantor-集", "正测度的广义 Cantor 集", "胖Cantor集", "Fat Cantor set", "广义 Cantor 集", "Generalized Cantor set"],
    ["三进制与四进制-cantor-集的-minkowski-维数", "三进制与四进制 Cantor 集的 Minkowski 维数", "Minkowski 维数", "Minkowski dimension"],
  ],
  "词条/cantor-function": [
    ["cantor-测度与奇异连续性", "Cantor 测度与奇异连续性", "Cantor 测度", "Cantor measure"],
  ],
  "词条/measurable-function": [
    ["指示函数与常值函数", "指示函数与常值函数", "指示函数", "Indicator function"],
    ["连续函数的支集与半连续性", "连续函数的支集与半连续性", "下半连续", "Lower semicontinuity", "上半连续", "Upper semicontinuity", "函数的支集", "Support of a function"],
  ],
  "词条/simple-function": [
    ["简单函数与区间上的阶梯函数", "简单函数与区间上的阶梯函数", "阶梯函数", "Step function"],
  ],
  "词条/lebesgue-integral": [
    ["cauchy-主值", "Cauchy 主值", "Cauchy主值", "Cauchy principal value"],
  ],
  "词条/dominated-convergence-theorem": [
    ["有界收敛定理与级数的逐项积分", "有界收敛定理与级数的逐项积分", "有界收敛定理"],
  ],
  "词条/riemann-lebesgue-comparison": [
    ["分割darboux-和与振幅", "分割、Darboux 和与振幅", "Darboux上下和", "Darboux sums", "点振幅", "Oscillation"],
    ["riemann-可积的-lebesgue-判别准则", "Riemann 可积的 Lebesgue 判别准则", "Lebesgue 判别准则"],
    ["反常积分与绝对可积性", "反常积分与绝对可积性", "反常积分", "Improper integral", "条件收敛", "Conditional convergence"],
  ],
  "词条/layer-cake-formula": [
    ["尾积分公式与非负随机变量的矩", "尾积分公式与非负随机变量的矩", "尾积分公式"],
  ],
  "词条/subsequence-principle": [
    ["对角线论证diagonal-argument", "对角线论证（Diagonal argument）", "对角线论证", "Diagonal argument"],
  ],
  "词条/setwise-convergence": [
    ["nikodym-收敛定理", "Nikodym 收敛定理", "Nikodym 收敛定理", "Nikodym convergence theorem", "一致可数可加性", "Uniform countable additivity"],
  ],
  "词条/section-of-a-set": [
    ["可测集与可测函数的截面", "可测集与可测函数的截面", "截面可测性"],
  ],
  "词条/change-of-variables": [
    ["c-微分同胚下的换元公式", "C¹ 微分同胚下的换元公式", "微分同胚", "Diffeomorphism"],
    ["微分jacobian-矩阵与行列式", "微分、Jacobian 矩阵与行列式", "可微", "Differentiability", "偏导数", "Partial derivative", "行列式", "Determinant", "Jacobian 矩阵", "Jacobian matrix", "Jacobian行列式", "Jacobian determinant"],
  ],
  "词条/polar-coordinates": [
    ["球面上的表面测度", "球面上的表面测度", "表面测度"],
  ],
  "词条/discrete-continuous-decomposition": [
    ["绝对连续部分奇异连续部分与纯点部分", "绝对连续部分、奇异连续部分与纯点部分", "奇异连续测度", "Singular continuous measure"],
  ],
  "词条/complex-measure": [
    ["复数的模与辐角", "复数的模与辐角", "辐角", "Argument"],
  ],
  "词条/hardy-littlewood-maximal-function": [
    ["连续性可测性与次线性", "连续性、可测性与次线性", "次线性", "Sublinearity"],
  ],
  "词条/maximal-inequality": [
    ["定理", "定理", "弱型(1,1)", "Weak type (1,1)"],
    ["弱型与强型", "弱型与强型", "强型(1,1)", "Strong type (1,1)"],
  ],
  "词条/lebesgue-point": [
    ["密度点与-lebesgue-密度定理", "密度点与 Lebesgue 密度定理", "Lebesgue 密度定理", "Lebesgue density theorem", "Density point", "密度点"],
  ],
  "词条/bounded-variation": [
    ["规范化有界变差函数与复测度", "规范化有界变差函数与复测度", "NBV", "规范化有界变差函数"],
  ],
  "词条/absolute-continuity-of-functions": [
    ["局部绝对连续", "局部绝对连续", "局部绝对连续", "Local absolute continuity"],
  ],
  "词条/essential-supremum": [
    ["本质有界函数", "本质有界函数", "本质有界", "essentially bounded", "L∞", "L-infinity"],
  ],
  "词条/statistical-model": [
    ["可识别性", "可识别性", "可识别性", "Identifiability"],
    ["定义", "定义", "样本", "Sample", "总体", "Population"],
  ],
  "词条/statistic": [
    ["样本均值与样本方差", "样本均值与样本方差", "样本均值", "Sample mean", "样本方差", "Sample variance"],
  ],
  "词条/statistical-risk": [
    ["随机化决策规则", "随机化决策规则", "随机化决策规则", "Randomized decision rule"],
    ["风险函数与容许性", "风险函数与容许性", "容许性", "Admissibility"],
  ],
  "词条/mean-squared-error": [
    ["均方相合性", "均方相合性", "均方相合性", "Consistency in mse"],
  ],
  "词条/u-statistic": [
    ["hájek-投影", "Hájek 投影", "Hájek 投影", "Hájek projection"],
  ],
  "词条/bayes-estimator": [
    ["平方误差损失与绝对误差损失", "平方误差损失与绝对误差损失", "后验均值", "Posterior mean", "后验中位数", "Posterior median"],
  ],
  "词条/likelihood-function": [
    ["似然比", "似然比", "似然比", "Likelihood ratio"],
  ],
  "词条/maximum-likelihood-estimator": [
    ["似然方程", "似然方程", "似然方程", "Likelihood equation"],
  ],
  "词条/delta-method": [
    ["二阶-delta-方法", "二阶 Delta 方法", "二阶 Delta 方法", "Second-order delta method"],
  ],
  "词条/hypothesis-test": [
    ["两类错误", "两类错误", "第一类错误", "Type I error", "第二类错误", "Type II error"],
  ],
  "词条/power-function": [
    ["一致最强检验", "一致最强检验", "一致最强检验", "Uniformly most powerful test", "UMP", "一致最大功效检验"],
  ],
  "词条/monotone-likelihood-ratio": [
    ["单侧检验与-karlinrubin-定理", "单侧检验与 Karlin–Rubin 定理", "Karlin–Rubin 定理", "Karlin–Rubin theorem"],
  ],
  "词条/pivotal-quantity": [
    ["枢轴量法", "枢轴量法", "枢轴法", "Pivotal method"],
  ],
  "词条/empirical-distribution": [
    ["glivenkocantelli-定理", "Glivenko–Cantelli 定理", "Glivenko–Cantelli 定理", "Glivenko–Cantelli theorem"],
    ["经验过程与-brownian-桥", "经验过程与 Brownian 桥", "经验过程", "Empirical process"],
    ["kolmogorovsmirnov-统计量", "Kolmogorov–Smirnov 统计量", "Kolmogorov–Smirnov 统计量", "Kolmogorov–Smirnov statistic"],
  ],
  "词条/bootstrap": [
    ["非参数自助法", "非参数自助法", "非参数自助法", "Nonparametric bootstrap"],
  ],
  "词条/empirical-likelihood": [
    ["定义", "定义", "经验似然比", "Empirical likelihood ratio"],
  ],
}
