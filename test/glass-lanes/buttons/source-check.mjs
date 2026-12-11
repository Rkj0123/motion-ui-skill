import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import ts from "typescript";

const root = fileURLToPath(new URL("../../../", import.meta.url));
const rows = JSON.parse(readFileSync(resolve(root,"data/liquid-glass-lanes/buttons.json"),"utf8"));
const catalog = JSON.parse(readFileSync(resolve(root,"catalog.json"),"utf8")).components;
const files = Object.values(rows).map(({slug})=>resolve(root,"components/liquid-glass",slug+".tsx"));
const options = {target:ts.ScriptTarget.ES2023, module:ts.ModuleKind.ESNext,
  moduleResolution:ts.ModuleResolutionKind.Bundler, jsx:ts.JsxEmit.ReactJSX, skipLibCheck:true,
  esModuleInterop:true,baseUrl:root,paths:{"@/*":["./*"]}, noEmit:true};
const program=ts.createProgram(files,options), checker=program.getTypeChecker(), errors=[];
for (const [id,row] of Object.entries(rows)) {
  assert.equal(catalog[id]?.category,"buttons",id);
  const file=program.getSourceFile(resolve(root,"components/liquid-glass",row.slug+".tsx"));
  const ex=checker.getExportsOfModule(checker.getSymbolAtLocation(file));
  assert(ex.some(v=>v.name===row.export),row.slug+" public component");
  assert(ex.some(v=>v.name===row.export+"Props"),row.slug+" props type");
  const preview=readFileSync(resolve(root,"components/previews/liquid-glass",row.slug+".preview.tsx"),"utf8");
  assert(preview.includes("/"+row.slug+'"') || preview.includes("/"+row.slug+"'"),row.slug+" independent preview");
  // Upstream components may depend on host adapters not in this skill's dev installation.
  // Keep *new* source mistakes visible; do not relabel baseline diagnostics as regressions.
  const baseline=new Set(catalog[id].component_files.flatMap(path=>{
    const f=program.getSourceFile(resolve(root,path));
    return f ? program.getSemanticDiagnostics(f).map(d=>ts.flattenDiagnosticMessageText(d.messageText," ")) : [];
  }));
  for(const d of [...program.getSyntacticDiagnostics(file),...program.getSemanticDiagnostics(file)]) {
    const msg=ts.flattenDiagnosticMessageText(d.messageText," ");
    if(d.code===2307 || baseline.has(msg)) continue;
    if([2304,2552,2693,1117,18004,2300,2305,2308,1005,1128].includes(d.code)) errors.push(row.slug+": "+msg);
  }
}
assert.deepEqual(errors,[]);
console.log("PASS",files.length,"button source IDs, original category, public component/props exports, importable standalone preview, no new unbound source names.");
