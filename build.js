// Gera docs/ (publicado pelo GitHub Pages) e dist/tanques.html (arquivo único). A versão muda sozinha quando o código muda.
const fs=require('fs'),crypto=require('crypto'),dir=__dirname+'/';
const FILES=['index.html','sw.js','peerjs.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
const FACES=[1,2].map(n=>dir+`rosto-${n}.jpg`).filter(f=>fs.existsSync(f));
const VOICES=[1,2,3,4].map(n=>dir+`voz-${n}.mp3`);
const hash=crypto.createHash('sha256');FILES.forEach(f=>hash.update(fs.readFileSync(dir+f)));
[...FACES,...VOICES,dir+'vo.jpg'].forEach(f=>hash.update(fs.readFileSync(f)));
const version=hash.digest('hex').slice(0,7),voice=s=>VOICES.reduce((t,f,i)=>t.replace(`__VOZ${i+1}__`,()=>'data:audio/mpeg;base64,'+fs.readFileSync(f,'base64')),s).replace('__VO__',()=>'data:image/jpeg;base64,'+fs.readFileSync(dir+'vo.jpg','base64')),stamp=s=>FACES.reduce((t,f)=>t.replace(`__ROSTO${f.match(/(\d)\.jpg$/)[1]}__`,'data:image/jpeg;base64,'+fs.readFileSync(f,'base64')),s.replaceAll('__VERSION__',version));
fs.mkdirSync(dir+'docs',{recursive:true});fs.mkdirSync(dir+'dist',{recursive:true});
for(const f of FILES)if(f==='index.html'||f==='sw.js')fs.writeFileSync(dir+'docs/'+f,voice(stamp(fs.readFileSync(dir+f,'utf8'))));else fs.copyFileSync(dir+f,dir+'docs/'+f);
const lib=fs.readFileSync(dir+'peerjs.min.js','utf8').replace(/<\/script/gi,'<\\/script').replace(/\n\/\/# sourceMappingURL=.*$/m,'');
fs.writeFileSync(dir+'dist/tanques.html',voice(stamp(fs.readFileSync(dir+'index.html','utf8'))).replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>\n/g,'').replace('<script src="peerjs.min.js"></script>',()=>'<script>'+lib+'</script>'));
console.log('versão',version);
