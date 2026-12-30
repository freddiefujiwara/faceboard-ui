import { deflateSync } from 'node:zlib';

export const iconNames=Object.freeze(['sun','trend-up']);
const crc=Uint32Array.from({length:256},(_,n)=>{
 for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0;
});
function chunk(name,data){
 const b=Buffer.alloc(data.length+12);b.writeUInt32BE(data.length,0);b.write(name,4,4,'ascii');data.copy(b,8);
 let c=0xFFFFFFFF;for(const v of b.subarray(4,8+data.length))c=crc[(c^v)&255]^(c>>>8);
 b.writeUInt32BE((c^0xFFFFFFFF)>>>0,8+data.length);return b;
}
function segmentDistance(x,y,x1,y1,x2,y2){
 const dx=x2-x1,dy=y2-y1,t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));
 return Math.hypot(x-x1-t*dx,y-y1-t*dy);
}
export function metricIcon(name){
 if(!iconNames.includes(name))throw new Error('Unknown icon: '+name);
 const scale=3,size=130*scale,stride=size*4+1,raw=Buffer.alloc(stride*size);
 const rays=Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4;return [65+45*Math.cos(a),65+45*Math.sin(a),65+56*Math.cos(a),65+56*Math.sin(a)];
 });
 const trend=[[16,103,49,69],[49,69,71,87],[71,87,109,30],[109,30,80,30],[109,30,109,59]];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const px=(x+.5)/scale,py=(y+.5)/scale;
  const d=name==='sun'?Math.min(Math.abs(Math.hypot(px-65,py-65)-31),...rays.map(s=>segmentDistance(px,py,...s))):Math.min(...trend.map(s=>segmentDistance(px,py,...s)));
  const alpha=Math.round(255*Math.max(0,Math.min(1,(2.6-d)*scale+.5)));
  if(alpha){const i=y*stride+1+x*4;raw[i]=0x58;raw[i+1]=0x7E;raw[i+2]=0x9E;raw[i+3]=alpha;}
 }
 const header=Buffer.alloc(13);header.writeUInt32BE(size,0);header.writeUInt32BE(size,4);header[8]=8;header[9]=6;
 const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',header),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);
 return 'data:image/png;base64,'+png.toString('base64');
}
