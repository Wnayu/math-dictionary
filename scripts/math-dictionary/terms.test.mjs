import assert from "node:assert/strict"
import { test } from "node:test"
import { build } from "esbuild"
import { fileURLToPath } from "node:url"
import { readFile, readdir } from "node:fs/promises"
import { parse } from "yaml"

const src = fileURLToPath(new URL("../../quartz/components/scripts/termRank.ts", import.meta.url))
const code = await build({ entryPoints:[src],platform:"node",write:false,format:"esm",bundle:true })
const { prepare, rank, fold, sectionFor } = await import("data:text/javascript;base64,"+Buffer.from(code.outputFiles[0].contents).toString("base64"))
const directory = new URL("../../content/词条/",import.meta.url)
const terms = []
for (const file of await readdir(directory)){
  if(!file.endsWith(".md")) continue
  const md = await readFile(new URL(file,directory),"utf8")
  const {title,aliases=[]}=parse(md.split(/^---\s*$/m)[1])
  terms.push({slug:file.slice(0,-3).toLowerCase(),title,aliases,topic:"",subject:""})
}
const data=prepare(terms)
test("Bilingual titles outrank prefix and body matches",()=>{
  assert.ok(data.length>0)
  for(const entry of data){
    for(const name of entry.names){
      assert.ok(name)
      const result=rank(data,name)[0]
      assert.ok(result?.names.includes(name),entry.slug+" / "+name)
    }
  }
})
test("Obsidian synonyms are included in term lookup",()=>{
  for(const entry of data)for(const alias of entry.aliases) {
    const q=fold(alias)
    if(!q)continue
    const result=rank(data,alias)
    assert.ok(result[0]?.forms.includes(q),entry.slug+" / "+alias)
  }
})
test("Accents, punctuation, aliases and single characters",()=>{
  const checks=[["条件期望","conditional-expectation"],["martingale","martingale"],["鞅","martingale"],
    ["Ito formula","ito-formula"],["Itô lemma","ito-formula"],["伊藤公式","ito-formula"],
    ["bootstrap","bootstrap"],["L^p","lp-space"],["Cramér-Rao inequality","cramer-rao-inequality"]]
  for(const [query,slug] of checks)assert.equal(rank(data,query)[0]?.slug,slug,query)
  assert.equal(rank(data,"    ").length,0)
  assert.equal(rank(data,"/nonexistent-expression-qxyz/").length,0)
})
test("Body matches can supplement, never outrank, an exact title",()=>{
  const body=new Map([["bootstrap",fold("Martingale rarelyseenword")]])
  assert.equal(rank(data,"martingale",body)[0].slug,"martingale")
  assert.equal(rank(data,"rarelyseenword",body)[0].slug,"bootstrap")
})

test("Only full aliases with an existing section override the article URL",()=>{
  const [term]=prepare([{
    title:"度量空间（Metric space）", slug:"词条/metric-space", subject:"分析学", topic:"集合与空间",
    aliases:["Baire 纲定理","Baire category theorem","Hölder 连续"],
    sections:[{id:"baire-纲定理",title:"Baire 纲定理",aliases:["Baire 纲定理","Baire category theorem","obsolete","Metric space"]}]
  }])
  for (const q of ["Baire 纲定理","BAIRE category theorem"])
    assert.equal(sectionFor(term,q)?.id,"baire-纲定理")
  for (const q of ["Baire","Metric space","度量空间","Hölder 连续","obsolete",""])
    assert.equal(sectionFor(term,q),undefined)
})
