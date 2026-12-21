import F from"fs"
let[f]=F.readdirSync("/input"),k=r=>r.split("\t")[1].replace(/\d+/g,m=>m.padStart(99,0))
F.writeFileSync("/output/"+f.slice(0,-2)+"out",(F.readFileSync("/input/"+f)+"").split("\n").slice(0,-1).sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join("\n")+"\n")