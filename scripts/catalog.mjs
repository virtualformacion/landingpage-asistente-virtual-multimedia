import {readdir,writeFile,stat} from 'node:fs/promises';
const groups={designs:'disenos',basico:'videos/basico',pro:'videos/pro',ultra:'videos/ultra'};const catalog=[];
for(const [group,dir] of Object.entries(groups)){for(const entry of await readdir('multimedia/'+dir,{withFileTypes:true})){if(!entry.isFile()||!(group==='designs'?/\.(png|jpe?g|webp|gif|avif)$/i:/\.(mp4|webm)$/i).test(entry.name))continue;const path='multimedia/'+dir+'/'+entry.name;if((await stat(path)).size>25*1024*1024)throw Error('Archivo supera 25 MiB: '+path);catalog.push({group,url:'/multimedia/'+dir+'/'+encodeURIComponent(entry.name)})}}
await writeFile('multimedia/catalog.json',JSON.stringify(catalog));console.log('Catálogo:',catalog.length,'archivos');
