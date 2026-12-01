// Deterministic local masks; originals remain untouched. No generated product pixels.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const sources = [
  {id:'keychain-acrylic',file:'Keychain Acrylic.jpeg',dark:205,chroma:28,openAbove:490,metalDark:246},
  {id:'keychain-rubber',file:'keychain rubber.jpeg',dark:100,chroma:34,openAbove:460},
  {id:'keychain-enamel',file:'Keychain Enamel.jpeg',dark:190,chroma:32,openAbove:310,protect:{left:38,top:390,width:197,height:330},crop:{left:730,top:215,width:350,height:805}},
  {id:'patch',file:'Patch tatami.jpeg',dark:105,chroma:34},
  {id:'patch-velcro',file:'rubber UV patch velcro.jpeg',dark:110,chroma:34},
  {id:'label-rubber',file:'Label Rubber.jpeg',dark:130,chroma:35},
  {id:'coaster',file:'WhatsApp Image 2026-11-18 at 01.52.47.jpeg',dark:90,chroma:38},
];
await mkdir('public/products/cutouts',{recursive:true});
for(const source of sources){
  let pipeline=sharp(`public/products/${source.file}`).rotate();
  if(source.crop)pipeline=pipeline.extract(source.crop);
  const {data,info:{width:w,height:h,channels:c}}=await pipeline.removeAlpha().raw().toBuffer({resolveWithObject:true});
  const foreground=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++){const rgb=[data[i*c],data[i*c+1],data[i*c+2]];const lo=Math.min(...rgb),hi=Math.max(...rgb);foreground[i]=+(hi-lo>source.chroma||lo<(source.metalDark && Math.floor(i/w)<source.openAbove ? source.metalDark : source.dark));}
  if(source.protect){const r=source.protect;for(let y=r.top;y<r.top+r.height;y++)for(let x=r.left;x<r.left+r.width;x++)foreground[y*w+x]=1;}
  // Keep connected product components, discarding isolated cloth/compression noise.
  const seen=new Uint8Array(w*h), retained=new Uint8Array(w*h),queue=new Int32Array(w*h);
  for(let start=0;start<w*h;start++){
    if(!foreground[start]||seen[start])continue;
    let head=0,tail=1;queue[0]=start;seen[start]=1;
    while(head<tail){const i=queue[head++],x=i%w,y=Math.floor(i/w);for(const n of [x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1])if(n>=0&&foreground[n]&&!seen[n]){seen[n]=1;queue[tail++]=n;}}
    if(tail>=25)for(let j=0;j<tail;j++)retained[queue[j]]=1;
  }
  // Close one-pixel breaks in the silhouette before tracing the exterior.
  const closed=new Uint8Array(w*h);
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(retained[i]){closed[i]=1;continue;}if((retained[i-1]&&retained[i+1])||(retained[i-w]&&retained[i+w]))closed[i]=1;}
  const exterior=new Uint8Array(w*h);let head=0,tail=0;
  const seed=i=>{if(!closed[i]&&!exterior[i]){exterior[i]=1;queue[tail++]=i;}};
  for(let x=0;x<w;x++){seed(x);seed((h-1)*w+x);}for(let y=0;y<h;y++){seed(y*w);seed(y*w+w-1);}
  // Open metal ring/clasp holes to transparency; printed white face details stay intact.
  if(source.openAbove)for(let y=0;y<source.openAbove;y++)for(let x=0;x<w;x++)seed(y*w+x);
  while(head<tail){const i=queue[head++],x=i%w,y=Math.floor(i/w);for(const n of [x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1])if(n>=0)seed(n);}
  const alpha=Buffer.alloc(w*h);let left=w,top=h,right=0,bottom=0;
  for(let i=0;i<w*h;i++)if(!exterior[i]){alpha[i]=255;const x=i%w,y=Math.floor(i/w);left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
  const soft=await sharp(alpha,{raw:{width:w,height:h,channels:1}}).blur(.4).toColourspace('b-w').raw().toBuffer();
  const rgba=Buffer.alloc(w*h*4);for(let i=0;i<w*h;i++){rgba[i*4]=data[i*c];rgba[i*4+1]=data[i*c+1];rgba[i*4+2]=data[i*c+2];rgba[i*4+3]=soft[i];}
  left=Math.max(0,left-4);top=Math.max(0,top-4);right=Math.min(w-1,right+4);bottom=Math.min(h-1,bottom+4);
  await sharp(rgba,{raw:{width:w,height:h,channels:4}}).extract({left,top,width:right-left+1,height:bottom-top+1}).png().toFile(`public/products/cutouts/${source.id}.png`);
  console.log(source.id,`${right-left+1}x${bottom-top+1}`);
}
