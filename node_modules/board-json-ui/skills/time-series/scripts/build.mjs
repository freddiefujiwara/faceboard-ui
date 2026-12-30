import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { validateBoard } from 'board-json';
import { chartPng } from './raster.mjs';
import { arrowSrc } from '../../process-flow/scripts/arrow.mjs';
import { wrapText } from '../../process-flow/scripts/build.mjs';

export const layout=Object.freeze({x:109,y:170,w:960,h:240,pad:8});
export const palette=Object.freeze({heading:'#123449',subtitle:'#65798A',detail:'#496477',card:'#E9EFF4',grid:'#DAE3EB',line:'#446C89'});
const fail=message=>{throw new Error(message)};
const DAY=86400000;
export function dateAsDays(s){
 if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))fail('Expected an ISO date YYYY-MM-DD');
 const time=Date.parse(s+'T00:00:00Z');
 if(!Number.isFinite(time)||new Date(time).toISOString().slice(0,10)!==s)fail('Invalid date: '+s);
 return time/DAY;
}
function numberValue(n){if(typeof n!=='number'||!Number.isFinite(n)||Math.abs(n)>1e12)fail('Expected a finite value within ±1e12');return n}
function tickText(n){const a=Math.abs(n);return a&&(a>=1e5||a<.001)?n.toExponential(2).replace(/\.0+(?=e)/,'').replace(/e\+/,'e'):String(Number(n.toPrecision(4)))}
export function tickDomain(values){
 let lo=Math.min(...values),hi=Math.max(...values);
 if(lo===hi){const pad=Math.max(Math.abs(lo)*.05,1);lo-=pad;hi+=pad}
 const range=hi-lo;
 if(!Number.isFinite(range)||range<=0)fail('Unsupported numeric range');
 const power=Math.pow(10,Math.floor(Math.log10(range/4)));
 if(power===0||!Number.isFinite(power))fail('Unsupported tiny numeric range');
 const candidates=[1,2,2.5,5,10,20,25,50].map(k=>k*power);
 for(const step of candidates){
  const min=Math.floor(lo/step)*step,max=min+4*step;
  if(min<=lo&&max>=hi&&max>min)return {min,max,ticks:Array.from({length:5},(_,i)=>min+i*step)};
 }
 fail('Could not create tick domain');
}
export function chartGeometry(points){
 if(!Array.isArray(points)||points.length<2||points.length>100)fail('Expected 2–100 points');
 const days=points.map(p=>dateAsDays(p?.date));
 for(let i=1;i<days.length;i++)if(days[i]<=days[i-1])fail('Dates must be strictly increasing, without duplicates');
 const values=points.map(p=>numberValue(p.value));
 const domain=tickDomain(values);
 const {w,h,pad}=layout;
 const plot=points.map((p,i)=>({...p,x:pad+(days[i]-days[0])/(days.at(-1)-days[0])*(w-2*pad),y:pad+(domain.max-p.value)/(domain.max-domain.min)*(h-2*pad)}));
 return {plot,domain};
}
function dateLabels(plot){
 // Always label the real endpoints. Greedily pick actual sample dates that
 // fit between labels; never invent a date or change point spacing.
 const labels=[plot[0]];
 for(const p of plot.slice(1,-1))if(p.x-labels.at(-1).x>=130&&plot.at(-1).x-p.x>=130&&labels.length<5)labels.push(p);
 labels.push(plot.at(-1));return labels;
}
export function buildTimeSeries(input){
 if(!input||typeof input!=='object')fail('Invalid input');
 const {title,subtitle,heading,unit,points,insights,actions,note}=input;
 if(typeof heading!=='string'||!heading.trim()||typeof unit!=='string'||!unit.trim())fail('Missing heading or unit');
 const {plot,domain}=chartGeometry(points);
 const objects=[];
 const text=(id,x,y,w,value,h,maxLines=1,color=palette.heading)=>objects.push({id,type:'text',x,y,w,h,text:wrapText(value,w,h,maxLines,id),color});
 const rect=(id,x,y,w,h,color)=>objects.push({id,type:'rect',x,y,w,h,color});
 const {x,y,w,h,pad}=layout;
 text('title',48,32,1104,title,32);
 if(subtitle!==undefined)text('subtitle',48,80,1104,subtitle,16,1,palette.subtitle);
 rect('header-rule',48,112,1104,2,palette.grid);
 text('chart-heading',48,133,575,heading+' ('+unit+')',19);
 const first=plot[0],last=plot.at(-1);
 const summary=String(first.value)+' → '+String(last.value)+' '+unit;
 const summaryFont=Math.min(16,Math.max(10,Math.floor(494/[...summary].length)));
 const summaryW=[...summary].length*summaryFont+8;
 text('start-end-summary',1152-summaryW,133,summaryW,summary,summaryFont,1,palette.detail);
 for(const [i,tick] of domain.ticks.entries()){
  const gy=y+pad+(domain.max-tick)/(domain.max-domain.min)*(h-2*pad);
  rect('grid-'+i,x+pad,gy,w-2*pad,1,palette.grid);
  const label=tickText(tick);
  text('y-tick-'+i,x-17-[...label].length*6,gy-7,91,label,10,1,palette.subtitle);
 }
 const src=chartPng(plot,{width:w,height:h});
 if(src.length>120000)fail('Chart exceeds legacy image capacity; reduce points with approval');
 objects.push({id:'line-chart',type:'image',x,y,w,h,src});
 for(const [i,p] of dateLabels(plot).entries())text('x-tick-'+i,x+p.x-34,429,128,p.date,12,1,palette.subtitle);
 // Value labels are next to the endpoints and within the plot margin; if
 // a label is near the top, put it beneath the corresponding point.
 for(const [id,p,isLast] of [['start-value',first,false],['end-value',last,true]]){
  const s=String(p.value),width=Math.max(64,[...s].length*16+8);
  const px=x+p.x+(isLast?-width-9:9);
  const neighbor=isLast?plot.at(-2):plot[1];
  const above=p.y>=28&&(neighbor.y>=p.y||p.y>h-36);
  const py=y+p.y+(above?-24:10);
  text(id,px,py,width,s,16,1,palette.line);
 }
 function card(id,left,cardTitle,bullets){
  if(!Array.isArray(bullets)||bullets.length<1||bullets.length>2)fail('Provide one or two '+id+' bullets');
  rect(id+'-card',left,466,516,123,palette.card);
  text(id+'-title',left+18,478,480,cardTitle,19);
  for(const [i,bullet] of bullets.entries()){
   if(typeof bullet!=='string'||!bullet.trim())fail('Invalid '+id+' bullet');
   text(id+'-bullet-'+i,left+22,511+i*34,472,'• '+bullet,14,2,palette.detail);
  }
 }
 card('insights',48,'示唆',insights);
 card('actions',636,'次のアクション',actions);
 objects.push({id:'next-arrow',type:'image',x:588,y:517,w:24,h:20,src:arrowSrc});
 if(note!==undefined)text('note',48,625,1104,note,14,2,palette.subtitle);
 const board={schema:1,demo:true,orientation:'landscape',objects};
 validateBoard(board);return [board];
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 console.log(JSON.stringify(buildTimeSeries(JSON.parse(readFileSync(0,'utf8')))));
