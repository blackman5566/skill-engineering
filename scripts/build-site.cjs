// Pre-render our own Markdown. The checked-in pages work offline without Node.
const fs = require("node:fs");
const path = require("node:path");
const {marked} = require("marked");
const {createHash} = require("node:crypto");
const top = path.resolve(__dirname, "..");
const pages = {};
const routes = {"README.md":"zh/home","README.en.md":"en/home"};
// 00 is the introduction, 01–07 are the core course. The two optional pages
// have their own routes and don't extend the seven-step progress tracker.
const lessons = fs.readdirSync(path.join(top,"lessons")).filter(f=>/^0\d-.+\.md$/.test(f)).sort();
if (lessons.map(file=>file.slice(0,2)).join(",") !== "00,01,02,03,04,05,06,07,08,09") {
  throw Error("Expected one bilingual lesson for each route from 00 through 09");
}
for (const lang of ["zh","en"]) {
  const dir = lang==="zh"?"":"en/";
  const ext = lang==="zh"?".md":".en.md";
  for (const name of lessons) routes["lessons/"+dir+name]=lang+"/"+name.slice(0,2);
  for (const name of ["lightweight","engineering","high-risk","coach","review","glossary","sources"]) routes["docs/"+dir+name+ ".md"]=lang+"/"+name;
  routes["examples/allen-git-commit-message/README"+ext]=lang+"/redesign";
  routes["evals/receipt/README"+ext]=lang+"/experiment";
  routes["evals/skill-coach/field-notes"+ext]=lang+"/field";
  routes["evals/skill-coach/README"+ext]=lang+"/scripts";
}
for(const [file,route] of Object.entries(routes)) {
  if(route.endsWith("/home")) continue;
  const raw=fs.readFileSync(path.resolve(top,file),"utf8");
  const md=raw.slice(raw.search(/^# /m)).replace(/^# (?:0\d|延伸[一二]|Extra [12])[　 ·]+/,"# ");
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
