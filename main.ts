import fs from'fs'
let[i]=fs.readdirSync('/input')
fs.writeFileSync(`/output/${i.slice(0,-2)}out`,fs.readFileSync('/input/'+i).map(c=>c^((c|32)>96&(c|32)<123?32:0)))