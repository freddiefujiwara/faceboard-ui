import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { validateBoard } from 'board-json';
import { wrapText } from '../../process-flow/scripts/build.mjs';
import { metricIcon } from './icon.mjs';

export const palette=Object.freeze({ink:'#123449',subtitle:'#65798A',detail:'#496477',primary:'#D7E5EE',card:'#E9EFF4',icon:'#587E9E',grid:'#DAE3EB'});
const fail=message=>{throw new Error(message)};
const segmenter=new Intl.Segmenter('ja',{granularity:'grapheme'});
function string(s,name){
 if(typeof s!=='string'||!s.trim()||/[\r\n\u2028\u2029]/.test(s))fail('Invalid '+name+' (expected non-empty single-line text)');
 return s;
}
// Conservative width estimate for glyphs in the default Canvas sans-serif:
// Latin letters and numerals are generally narrower than Japanese graphemes.
// Wide Latin glyphs receive a full em; non-ASCII gets 1.08 em.
export function widthEm(s){
 return [...segmenter.segment(s)].reduce((sum,{segment})=>sum+(/^[MW@%]$/.test(segment)?1.05:/^[ilI1 .,:;'!|°]$/.test(segment)?.50:/^[\x20-\x7e]$/.test(segment)?.80:1.08),0);
}
export function metricValue(metric){
 if(!metric||typeof metric!=='object')fail('Invalid metric');
 let value=metric.value;
 if(typeof value==='number'){if(!Number.isFinite(value))fail('Invalid numeric value');value=String(value);}
 string(value,'metric value');
 if(metric.unit===undefined)return value;
 const unit=string(metric.unit,'unit');
 return value+(/^(%|℃|°C|°F|°)$/.test(unit)?'':' ')+unit;
}
function fittedText(objects,id,x,y,w,value,max,min,color){
 string(value,id);
 const h=Math.min(max,Math.floor((w-8)/widthEm(value)));
 if(h<min)fail('Text too long for '+id+'; shorten with approval');
 objects.push({id,type:'text',x,y,w,h,text:value,color});
}
export function buildKpiPanel(input){
 if(!input||typeof input!=='object')fail('Invalid input');
 const {title,subtitle,primary,secondary,actions=[],actionHeading='ポイント',footer}=input;
 if(!primary||typeof primary!=='object')fail('Primary metric required');
 if(!Array.isArray(secondary)||secondary.length<1||secondary.length>2)fail('Expected 1–2 secondary metrics');
 if(!Array.isArray(actions)||actions.length>2)fail('Expected 0–2 action cards');
 const objects=[];
 const rect=(id,x,y,w,h,color)=>objects.push({id,type:'rect',x,y,w,h,color});
 const text=(id,x,y,w,value,max,min=max,color=palette.ink)=>fittedText(objects,id,x,y,w,value,max,min,color);
 const wrapped=(id,x,y,w,value,h,maxLines,color)=>objects.push({id,type:'text',x,y,w,h,text:wrapText(value,w,h,maxLines,id),color});
 text('title',48,25,1104,title,32,24);
 if(subtitle!==undefined)text('subtitle',48,76,1104,subtitle,17,14,palette.subtitle);
 rect('header-rule',48,108,1104,2,palette.grid);
 rect('primary-card',48,137,525,313,palette.primary);
 text('primary-label',76,161,469,primary.label,24,18);
 const icon=primary.icon!==undefined;
 text('primary-value',76,219,icon?287:469,metricValue(primary),92,24);
 if(icon)objects.push({id:'primary-icon',type:'image',x:371,y:224,w:130,h:130,src:metricIcon(primary.icon)});
 // Icon ends at y354, so keep condition and note within the left column if needed.
 if(primary.condition!==undefined)text('primary-condition',80,336,icon?283:465,primary.condition,37,18);
 if(primary.note!==undefined)text('primary-note',80,397,465,primary.note,18,13,palette.detail);
 for(const [i,metric] of secondary.entries()){
  const y=secondary.length===1?220:137+167*i,id='secondary-'+i;
  rect(id+'-card',597,y,555,146,palette.card);
  text(id+'-label',625,y+23,499,metric.label,22,16);
  text(id+'-value',625,y+65,499,metricValue(metric),46,20);
 }
 if(actions.length){
  text('actions-heading',48,480,1104,actionHeading,21,17);
  for(const [i,action] of actions.entries()){
   if(!action||typeof action!=='object')fail('Invalid action card');
   const x=i===0?48:611,w=actions.length===1?1104:541,id='action-'+i;
   rect(id+'-card',x,519,w,84,palette.card);
   text(id+'-label',x+18,530,w-36,action.label,19,15);
   // Up to two lines, safely below label and above card bottom.
   wrapped(id+'-detail',x+18,559,w-36,action.detail,17,2,palette.detail);
  }
 }
 if(footer!==undefined)text('footer',48,625,1104,footer,14,12,palette.subtitle);
 const board={schema:1,demo:true,orientation:'landscape',objects};
 validateBoard(board);return [board];
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 console.log(JSON.stringify(buildKpiPanel(JSON.parse(readFileSync(0,'utf8')))));
