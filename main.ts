import f from"fs"
let i=f.readdirSync("/input")[0]
f.mkdirSync("/output",{recursive:true})
f.writeFileSync("/output/"+i.slice(0,-2)+"out",(f.readFileSync("/input/"+i)+"").replace(/.*\n/,"").replace(/(.)\1*/g,x=>x.length+x[0]))
