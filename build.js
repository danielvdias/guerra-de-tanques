// Gera docs/ (publicado pelo GitHub Pages) e dist/tanques.html (arquivo único). A versão muda sozinha quando o código muda.
const fs=require('fs'),crypto=require('crypto'),dir=__dirname+'/';
const FILES=['index.html','sw.js','peerjs.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
const FACES=[1,2].map(n=>dir+`rosto-${n}.jpg`).filter(f=>fs.existsSync(f));
const hash=crypto.createHash('sha256');FILES.forEach(f=>hash.update(fs.readFileSync(dir+f)));
FACES.forEach(f=>hash.update(fs.readFileSync(f)));
const version=hash.digest('hex').slice(0,7),stamp=s=>FACES.reduce((t,f)=>t.replace(`__ROSTO${f.match(/(\d)\.jpg$/)[1]}__`,'data:image/jpeg;base64,'+fs.readFileSync(f,'base64')),s.replaceAll('__VERSION__',version));
fs.mkdirSync(dir+'docs',{recursive:true});fs.mkdirSync(dir+'dist',{recursive:true});
for(const f of FILES)if(f==='index.html'||f==='sw.js')fs.writeFileSync(dir+'docs/'+f,stamp(fs.readFileSync(dir+f,'utf8')));else fs.copyFileSync(dir+f,dir+'docs/'+f);
const lib=fs.readFileSync(dir+'peerjs.min.js','utf8').replace(/<\/script/gi,'<\\/script').replace(/\n\/\/# sourceMappingURL=.*$/m,'');
fs.writeFileSync(dir+'dist/tanques.html',stamp(fs.readFileSync(dir+'index.html','utf8')).replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>\n/g,'').replace('<script src="peerjs.min.js"></script>',()=>'<script>'+lib+'</script>'));
console.log('versão',version);
