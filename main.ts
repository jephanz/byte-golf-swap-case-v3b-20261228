import fs from'fs'
const[i]=fs.readdirSync('/input')
fs.writeFileSync(`/output/${i.slice(0,-2)}out`,fs.readFileSync('/input/'+i).map(c=>c^32*((c|32)-97>>>0<26)))