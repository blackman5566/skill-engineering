// Pre-render our own Markdown. The checked-in pages work offline without Node.
const fs = require("node:fs");
const path = require("node:path");
const {marked} = require("marked");
const {createHash} = require("node:crypto");
const top = path.resolve(__dirname, "..");
const pages = {};
const routes = {"README.md":"zh/home","README.en.md":"en/home"};
const lessons = fs.readdirSync(path.join(top,"lessons")).filter(f=>/^0[0-7]-.+\.md$/.test(f)).sort();
if (lessons.length !== 8) throw Error("Expected an introduction and seven lessons");
for (const lang of ["zh","en"]) {
  const dir = lang==="zh"?"":"en/";
  const ext = lang==="zh"?".md":".en.md";
  for (const name of lessons) routes["lessons/"+dir+name]=lang+"/"+name.slice(0,2);
  for (const name of ["coach","glossary","sources"]) routes["docs/"+dir+name+ ".md"]=lang+"/"+name;
  routes["examples/allen-git-commit-message/README"+ext]=lang+"/redesign";
  routes["evals/receipt/README"+ext]=lang+"/experiment";
  routes["evals/skill-coach/field-notes"+ext]=lang+"/field";
  routes["evals/skill-coach/README"+ext]=lang+"/scripts";
}
for(const [file,route] of Object.entries(routes)) {
  if(route.endsWith("/home")) continue;
  const raw=fs.readFileSync(path.resolve(top,file),"utf8");
  const md=raw.slice(raw.search(/^# /m)).replace(/^# 0\d[　 ·]+/,"# ");
  if (!md.startsWith("# ")) throw Error("Missing title in "+file);
  const html=marked.parse(md,{gfm:true}).replace(/href="([^"]+)"/g, (_,href)=>{
    if(/^https?:\/\//.test(href)) return 'href="'+href+'" target="_blank" rel="noopener noreferrer"';
    const [name,id] = href.split("#");
    const full=path.posix.normalize(path.posix.join(path.posix.dirname(file),name));
    if(!fs.existsSync(path.join(top,full))||full.startsWith("../")) throw Error(file+" bad link "+href);
    const dest = routes[full] ? "#"+routes[full] : full+(id?"#"+id:"");
    return 'href="'+dest+'"';
  }).replace(/<table>/g,'<div class="table" tabindex="0"><table>').replace(/<\/table>/g,"</table></div>");
  pages[route] = {file, hash:createHash("sha256").update(raw).digest("hex"),html};
}
const js="window.coursePages="+JSON.stringify(pages,null,2)+";\n";
const out=path.join(top,"web/pages.js");
if(process.argv.includes("--check")){
  if(fs.readFileSync(out,"utf8")!==js) throw Error("Run node scripts/build-site.cjs");
}else fs.writeFileSync(out,js);
console.log("Verified "+Object.keys(pages).length+" bilingual reading pages.");
