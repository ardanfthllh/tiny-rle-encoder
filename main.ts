import f from"fs"
let i=f.readdirSync("/input")[0],s=f.readFileSync("/input/"+i)+""
s=s.slice(s.indexOf("\n")+1).replace(/(.)\1*/g,x=>x.length+x[0])
f.mkdirSync("/output",{recursive:1})
f.writeFileSync("/output/"+i.slice(0,-2)+"out",s)
