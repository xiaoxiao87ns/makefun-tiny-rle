fs=require('fs'),d='/input/',n=fs.readdirSync(d)[0],t=fs.readFileSync(d+n)+''
fs.writeFileSync('/output/'+n.slice(0,-2)+'out',t.replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
