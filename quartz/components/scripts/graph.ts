// Coordinates are always in mathematical units. Only the viewport changes on resize.
export type Pt = [number, number]
export type Stroke = "a" | "b" | "c" | "ink"
export type Control = [string, number, number, number, number, ((x: number) => string)?]
export type View = { image: string; detail: string; keys: string[] }
export type Plot = { controls: Control[]; draw: (v: number[], width: number) => View }
export const fmt = (x: number, places = 3): string => Number(x.toFixed(places)).toString().replace("-", "−")
export const percent = (x: number, places = 1): string => fmt(x * 100, places) + "%"
export const seq = (n: number, f: (i: number) => number) => Array.from({length: n}, (_, i) => f(i))
export const path = (n: number, f: (i: number) => Pt): Pt[] => Array.from({length: n}, (_, i) => f(i))
export const samples = (a: number, b: number, n: number, f: (x: number) => number) =>
  path(n + 1, (i) => { const x = a + (b - a) * i / n; return [x, f(x)] })
export const even = (a: number, b: number, count = 4) => seq(count + 1, i => a + (b-a)*i/count)
export const color = (c: Stroke) => c === "ink" ? "var(--dict-muted)" : "var(--viz-" + c + ")"
const p = (x: number) => Number(x.toFixed(3))
export class Graph {
  readonly left = 48
  readonly top = 15
  readonly right: number
  readonly bottom: number
  readonly height: number
  private data = ""
  private outside = ""
  private grid = ""
  constructor(readonly w: number, readonly xMin: number, readonly xMax: number,
    readonly yMin: number, readonly yMax: number, height = 250) {
    this.height = height
    this.right = w - 21
    this.bottom = height - 44
  }
  x(t: number) { return p(this.left+(t-this.xMin)/(this.xMax-this.xMin)*(this.right-this.left)) }
  y(t: number) { return p(this.bottom-(t-this.yMin)/(this.yMax-this.yMin)*(this.bottom-this.top)) }
  axes(xt: number[], yt: number[], xlabel: string, xfmt: (x:number)=>string = x=>fmt(x,2), yfmt: (x:number)=>string = y=>fmt(y,2)) {
    for (const y of yt) {
      const v = this.y(y)
      this.grid += '<path class="plot-grid" d="M'+this.left+' '+v+'H'+this.right+'"/>'
      this.outside += this.txt(this.left-9, v+4, yfmt(y), "end")
    }
    for (const x of xt) {
      const u = this.x(x)
      this.grid += '<path class="plot-axis" d="M'+u+' '+this.bottom+'v4"/>'
      this.outside += this.txt(u,this.bottom+19,xfmt(x),"middle")
    }
    this.grid += '<path class="plot-axis" d="M'+this.left+' '+this.top+'V'+this.bottom+'H'+this.right+'"/>'
    if (this.yMin < 0 && this.yMax > 0) this.grid += '<path class="plot-axis" d="M'+this.left+' '+this.y(0)+'H'+this.right+'"/>'
    if (xlabel) this.outside += this.txt((this.right+this.left)/2, this.height-3, xlabel, "middle")
    return this
  }
  txt(x: number, y: number, s: string, anchor: string, c: Stroke = "ink") {
    return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color(c)+'">'+s+'</text>'
  }
  text(x: number, y: number, s: string, anchor = "middle", c: Stroke = "ink") {
    this.outside += this.txt(this.x(x), this.y(y), s, anchor, c)
  }
  points(pts: Pt[]) {return pts.map(([x,y]) => this.x(x)+","+this.y(y)).join(" ")}
  line(pts: Pt[], c: Stroke = "a", weight = 2.35, dash = "") {
    this.data += '<polyline points="'+this.points(pts)+'" stroke="'+color(c)+'" stroke-width="'+weight+'" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="'+(dash||'none')+'" fill="none"/>'
  }
  area(pts: Pt[], c: Stroke = "a", alpha = .12) {
    this.data += '<polygon points="'+this.points(pts)+'" fill="'+color(c)+'" fill-opacity="'+alpha+'"/>'
  }
  box(x1: number,y1: number,x2: number,y2: number,c: Stroke = "a", alpha = .2) {
    this.area([[x1,y1],[x1,y2],[x2,y2],[x2,y1]],c,alpha)
  }
  dot(x: number, y: number, c: Stroke = "a", r = 3.6, hollow = false) {
    this.data += '<circle cx="'+this.x(x)+'" cy="'+this.y(y)+'" r="'+r+'" fill="'+(hollow?"var(--paper)":color(c))+'" stroke="'+color(c)+'" stroke-width="1.5"/>'
  }
  vertical(x: number, y: number, c: Stroke = "b", y0 = 0) {
    this.line([[x,y0],[x,y]],c,1.45,"4 4")
  }
  finish(detail: string, ...keys: string[]): View {
    const viewport = '<svg viewBox="0 0 '+this.w+' '+this.height+'" xmlns="http://www.w3.org/2000/svg" width="100%" role="img" aria-labelledby="plot-heading plot-result">'
    const rect='<defs><clipPath id="plot-area"><rect x="'+(this.left-5)+'" y="'+(this.top-6)+'" width="'+(this.right-this.left+10)+'" height="'+(this.bottom-this.top+12)+'"/></clipPath></defs>'
    return {image:viewport+rect+this.grid+'<g clip-path="url(#plot-area)">'+this.data+'</g>'+this.outside+'</svg>',detail,keys}
  }
}
// One deterministic stream per illustration. It does not use network or browser storage.
export function uniform(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0
    return (s + .5) / 4294967296
  }
}
export function normalDraws(seed: number, n: number): number[] {
  const u = uniform(seed)
  return seq(n, () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2*Math.PI*u()))
}
export function phi(x: number) {return Math.exp(-x*x/2) / Math.sqrt(2*Math.PI)}
export function binomial(n: number, p: number) {
  const pks = [1]
  for (let j=1;j<=n;j++) {
    pks.push(0)
    for(let k=j;k>=0;k--) pks[k] = pks[k]*(1-p) + (k ? pks[k-1]*p : 0)
  }
  return pks
}
