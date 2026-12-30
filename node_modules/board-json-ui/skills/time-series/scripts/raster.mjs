import { deflateSync } from 'node:zlib';

// Write an RGBA PNG with transparent background; draw at 3x logical size.
const crcTable=Uint32Array.from({length:256},(_,n)=>{
 for(let k=0;k<8;k++) n=n&1?0xEDB88320^(n>>>1):n>>>1;
 return n>>>0;
});
function chunk(type,data){
 const out=Buffer.alloc(data.length+12);
 out.writeUInt32BE(data.length,0);out.write(type,4,4,'ascii');
 data.copy(out,8);
 let crc=0xFFFFFFFF;
 for(const b of out.subarray(4,8+data.length))crc=crcTable[(crc^b)&255]^(crc>>>8);
 out.writeUInt32BE((crc^0xFFFFFFFF)>>>0,8+data.length);
 return out;
}
export function chartPng(points,{width=960,height=240,scale=3}={}){
 // Padding is supplied in logical coordinates by the caller, preventing edge clipping.
 const w=width*scale,h=height*scale;
 const alpha=new Uint8Array(w*h);
 function paint(x1,y1,x2,y2,r){
  const minX=Math.max(0,Math.floor((Math.min(x1,x2)-r)*scale-1));
  const maxX=Math.min(w-1,Math.ceil((Math.max(x1,x2)+r)*scale+1));
  const minY=Math.max(0,Math.floor((Math.min(y1,y2)-r)*scale-1));
  const maxY=Math.min(h-1,Math.ceil((Math.max(y1,y2)+r)*scale+1));
  const dx=x2-x1,dy=y2-y1,len=dx*dx+dy*dy;
  for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
   const px=(x+.5)/scale,py=(y+.5)/scale;
   const t=len?Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/len)):0;
   const dist=Math.hypot(px-x1-dx*t,py-y1-dy*t);
   // Fractional edge coverage for smooth anti-aliased strokes and circular dots.
   const opacity=Math.round(255*Math.max(0,Math.min(1,(r-dist)*scale+.5)));
   const i=y*w+x;
   alpha[i]=Math.max(alpha[i],opacity);
  }
 }
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i];paint(a.x,a.y,b.x,b.y,1.8);
 }
 for(const [i,p] of points.entries())paint(p.x,p.y,p.x,p.y,i===points.length-1?6:3.6);
 const stride=w*4+1,raw=Buffer.alloc(stride*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const a=alpha[y*w+x],i=y*stride+1+x*4;
  if(a){raw[i]=0x44;raw[i+1]=0x6C;raw[i+2]=0x89;raw[i+3]=a;}
 }
 const header=Buffer.alloc(13);header.writeUInt32BE(w,0);header.writeUInt32BE(h,4);header[8]=8;header[9]=6;
 const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
 return 'data:image/png;base64,'+png.toString('base64');
}
