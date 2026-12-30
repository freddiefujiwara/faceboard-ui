import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {validateBoard} from 'board-json';
import {wrapText} from '../../process-flow/scripts/build.mjs';
import {arrowSrc} from '../../process-flow/scripts/arrow.mjs';
import {widthEm} from '../../kpi-panel/scripts/build.mjs';
import {measureText} from '../../numeric-table/scripts/metrics.mjs';

export const palette=Object.freeze({ink:'#123449',muted:'#65798A',detail:'#496477',grid:'#DCE5EB',highlight:'#446C89',bar:'#A4BBCA',card:'#E9EFF4'});
const die=message=>{throw new Error(message)};
const fmt=new Intl.NumberFormat('en-US',{maximumFractionDigits:20,useGrouping:true});
export function numberData(value){
 let numeric,display;
 if(typeof value==='number'){numeric=value;display=fmt.format(value)}
 else if(typeof value==='string'&&/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(value)){
  numeric=Number(value.replaceAll(',',''));display=value;
 }else die('Expected a non-negative number or formatted numeric string');
 if(!Number.isFinite(numeric)||numeric<0||numeric>1e12||(numeric>0&&numeric<1e-12))die('Expected zero or finite value within 1e-12 to 1e12');
 return {numeric,display};
}
export function axisDomain(max){
 if(!Number.isFinite(max)||max<0)die('Invalid maximum');
 if(max===0)return {max:4,step:1,ticks:[0,1,2,3,4]};
 const raw=max/5,power=10**Math.floor(Math.log10(raw));
 if(!Number.isFinite(power)||power===0)die('Unsupported tiny value range');
 const candidates=[];
 for(const count of [4,5])for(const n of [1,2,2.5,5,10,20]){
  const step=n*power,top=step*count;
  if(top>=max&&Number.isFinite(top))candidates.push({step,top,count});
 }
 candidates.sort((a,b)=>a.top-b.top||a.count-b.count);
 const chosen=candidates[0];if(!chosen)die('Could not calculate axis domain');
 return {max:chosen.top,step:chosen.step,ticks:Array.from({length:chosen.count+1},(_,i)=>i*chosen.step)};
}
function string(s,name){
 if(typeof s!=='string'||!s.trim()||/[\r\n\u2028\u2029]/.test(s))die('Invalid '+name);
 return s;
}
function withUnit(display,unit){
 return display+(/^[a-zA-Z]/.test(unit)?' ':'')+unit;
}
function tickLabel(value){
 if(value===0)return '0';
 return value>=1e9||value<1e-4?Number(value.toPrecision(8)).toExponential().replace('e+','e'):fmt.format(Number(value.toPrecision(12)));
}
export function comparisonGeometry(items,unit){
 if(!Array.isArray(items)||items.length<2||items.length>6)die('Expected 2–6 items');
 string(unit,'unit');
 const data=items.map(item=>{
  if(!item||typeof item!=='object'||(item.highlight!==undefined&&typeof item.highlight!=='boolean'))die('Invalid item or highlight');
  string(item.label,'item label');
  const v=numberData(item.value);
  return {...item,...v,labelValue:withUnit(v.display,unit)};
 });
 const domain=axisDomain(Math.max(...data.map(v=>v.numeric)));
 const labelWidth=Math.ceil(Math.max(...data.map(v=>widthEm(v.labelValue)*18)))+8;
 const start=310,end=Math.min(1040,1152-labelWidth-12);
 if(end-start<450)die('Value label too long; shorten the display unit with approval');
 const spacing=Math.min(56,240/items.length),top=165+(240-spacing*items.length)/2;
 const rows=data.map((item,i)=>({...item,y:top+spacing*i+spacing/2,w:(end-start)*item.numeric/domain.max}));
 return {start,end,domain,rows,labelWidth,spacing};
}
// Fit actual font advances; prefer word boundaries for Latin descriptions.
function wrapMeasured(value,w,h,maxLines,id){
 string(value,id);
 const chars=[...value],lines=[];
 while(chars.length){
  let take=0;
  while(take<chars.length&&measureText(chars.slice(0,take+1).join(''),h)<=w-6)take++;
  if(take===0)die('Text too wide: '+id);
  if(take<chars.length){
   const space=chars.slice(0,take).lastIndexOf(' ');
   if(space>take/2)take=space+1;
  }
  lines.push(chars.splice(0,take).join(''));
  if(lines.length>maxLines)die('Text too long for '+id+'; shorten with approval');
 }
 return lines.join('\n');
}
export function buildComparison(input){
 if(!input||typeof input!=='object')die('Invalid input');
 const {title,subtitle,unit,items,insight,action,footer}=input;
 const {start,end,domain,rows,labelWidth,spacing}=comparisonGeometry(items,unit);
 const objects=[];
 const rect=(id,x,y,w,h,color)=>objects.push({id,type:'rect',x,y,w,h,color});
 const simple=(id,x,y,w,value,h,maxLines=1,color=palette.ink)=>objects.push({id,type:'text',x,y,w,h,text:wrapText(string(value,id),w,h,maxLines,id),color});
 const fitted=(id,x,y,w,value,max,min,color)=> {
  string(value,id);const h=Math.min(max,Math.floor((w-8)/widthEm(value)));
  if(h<min)die('Text too long: '+id);
  objects.push({id,type:'text',x,y,w,h,text:value,color});
 };
 simple('title',48,26,1104,title,32);
 if(subtitle!==undefined)simple('subtitle',48,76,1104,subtitle,16,1,palette.muted);
 rect('header-rule',48,110,1104,2,palette.grid);
 fitted('unit',start,129,450,'単位：'+unit,16,14,palette.muted);
 for(const [i,tick] of domain.ticks.entries()){
  const x=start+(end-start)*tick/domain.max;
  rect('grid-'+i,x,162,i===0?2:1,258,palette.grid);
  const s=tickLabel(tick),advance=measureText(s,13);
  objects.push({id:'tick-'+i,type:'text',x:x-advance/2,y:431,w:advance+3,h:13,text:s,color:palette.muted});
 }
 for(const [i,item] of rows.entries()){
  const id='item-'+i;
  let label,fs=18;
  for(;fs>=14;fs--){try{const candidate=wrapText(item.label,start-48-18,fs,2,id);if(fs+(candidate.split('\n').length-1)*fs*1.2<=spacing-2){label=candidate;break}}catch{ /* try smaller font */ }}
  if(label===undefined)die('Item label too long; shorten with approval');
  const lineH=fs+(label.split('\n').length-1)*fs*1.2;
  if(lineH>spacing-2)die('Item label would overlap adjacent row');
  objects.push({id:id+'-label',type:'text',x:48,y:item.y-lineH/2,w:start-48-18,h:fs,text:label,color:palette.ink});
  const barH=26;
  if(item.w>0)rect(id+'-bar',start,item.y-barH/2,item.w,barH,item.highlight?palette.highlight:palette.bar);
  fitted(id+'-value',start+item.w+12,item.y-9,labelWidth,item.labelValue,18,16,item.highlight?palette.ink:palette.detail);
 }
 const notes=[['insight','読み取れること',insight],['action','次のアクション',action]].filter(v=>v[2]!==undefined);
 for(const [i,[id,label,body]] of notes.entries()){
  const x=notes.length===1?48:i===0?48:636,w=notes.length===1?1104:516;
  rect(id+'-card',x,466,w,123,palette.card);
  simple(id+'-heading',x+18,479,w-36,label,21);
  objects.push({id:id+'-body',type:'text',x:x+18,y:519,w:w-36,h:18,text:wrapMeasured(body,w-36,18,3,id),color:palette.detail});
 }
 if(notes.length===2)objects.push({id:'action-arrow',type:'image',x:588,y:517,w:24,h:20,src:arrowSrc});
 if(footer!==undefined)simple('footer',48,625,1104,footer,14,2,palette.muted);
 if(objects.length>50)die('Board object capacity exceeded');
 const board={schema:1,demo:true,orientation:'landscape',objects};
 validateBoard(board);return [board];
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 console.log(JSON.stringify(buildComparison(JSON.parse(readFileSync(0,'utf8')))));
