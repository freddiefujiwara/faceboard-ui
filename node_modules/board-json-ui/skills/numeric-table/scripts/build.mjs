import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { validateBoard } from 'board-json';
import { wrapText } from '../../process-flow/scripts/build.mjs';
import { arrowSrc } from '../../process-flow/scripts/arrow.mjs';
import { measureText } from './metrics.mjs';

export const palette=Object.freeze({ink:'#123449',muted:'#65798A',detail:'#496477',header:'#D7E5EE',card:'#E9EFF4',grid:'#DCE5EB'});
const die=message=>{throw new Error(message)};
const colWidths={2:[552,552],3:[480,312,312],4:[392,240,230,242],5:[320,196,196,196,196]};
function asText(value,name){
 if(typeof value==='number'){if(!Number.isFinite(value))die('Invalid number: '+name);value=String(value)}
 if(typeof value!=='string'||!value.trim()||value!==value.trim()||/[\r\n\u2028\u2029]/.test(value))die('Invalid single-line value: '+name);
 return value;
}
export function columnGeometry(columns){
 if(!Array.isArray(columns)||columns.length<2||columns.length>5)die('Expected 2–5 columns');
 let x=48;
 return columns.map((col,i)=>{
  if(!col||!['text','number'].includes(col.type))die('Invalid column type');
  asText(col.label,'column label');
  const w=colWidths[columns.length][i],left=x,right=x+w;
  x=right;
  return {left,right,w,anchor:col.type==='number'?right-(i===columns.length-1?32:40):left+16};
 });
}
function fit(value,maxWidth,maxFont,minFont,measure){
 let h=maxFont;while(h>=minFont&&measure(value,h)>maxWidth-3)h--;
 if(h<minFont)die('Text too long; shorten with approval: '+value);
 return h;
}
export function buildNumericTable(input,{measure=measureText}={}){
 if(!input||typeof input!=='object')die('Invalid input');
 const {title,subtitle,columns,rows,highlights=[],insight,action,footer}=input;
 const geometry=columnGeometry(columns);
 if(!Array.isArray(rows)||rows.length<1||rows.length>6||rows.some(row=>!Array.isArray(row)||row.length!==columns.length))die('Expected 1–6 rows with one value per column');
 if(!Array.isArray(highlights))die('Invalid highlights');
 const marked=new Set();
 for(const h of highlights){
  if(!h||!Number.isInteger(h.row)||!Number.isInteger(h.column)||h.row<0||h.row>=rows.length||h.column<0||h.column>=columns.length||columns[h.column].type!=='number')die('Highlight must point to an existing numeric cell');
  const key=h.row+':'+h.column;if(marked.has(key))die('Duplicate highlight');marked.add(key);
 }
 const objects=[];
 const rect=(id,x,y,w,h,color)=>objects.push({id,type:'rect',x,y,w,h,color});
 const simple=(id,x,y,w,value,h,maxLines=1,color=palette.ink)=>objects.push({id,type:'text',x,y,w,h,text:wrapText(asText(value,id),w,h,maxLines,id),color});
 const cell=(id,colIndex,y,content,maxFont,minFont,color)=>{
  const s=asText(content,id),g=geometry[colIndex],numeric=columns[colIndex].type==='number';
  const width=numeric?g.anchor-g.left-16:g.right-g.anchor-16;
  const h=fit(s,width,maxFont,minFont,measure),advance=measure(s,h);
  if(!Number.isFinite(advance)||advance<=0)die('Invalid font measurement');
  // Native editable text; the glyph advance ends at the common column anchor.
  // Three pixels of extra text-box width prevent host rounding from wrapping.
  const x=numeric?g.anchor-advance:g.anchor;
  objects.push({id,type:'text',x,y,w:Math.min(g.right-x-6,advance+3),h,text:s,color});
 };
 simple('title',48,26,1104,title,32);
 if(subtitle!==undefined)simple('subtitle',48,76,1104,subtitle,16,1,palette.muted);
 rect('header-rule',48,110,1104,2,palette.grid);
 rect('header-bg',48,132,1104,42,palette.header);
 for(let c=0;c<columns.length;c++)cell('head-'+c,c,144,columns[c].label,20,15,palette.ink);
 for(const [r,row] of rows.entries()){
  const y=174+46*r;
  for(const [c,value] of row.entries()){
   const color=columns[c].type==='number'&&!marked.has(r+':'+c)?palette.muted:palette.ink;
   cell('row-'+r+'-col-'+c,c,y+13,value,20,15,color);
  }
  rect('row-line-'+r,48,y+45,1104,1,palette.grid);
 }
 for(let c=1;c<columns.length;c++)rect('column-line-'+c,geometry[c].left,132,1,42+46*rows.length,palette.grid);
 // The lower cards are optional; keep their positions fixed when both exist.
 const notes=[['insight','読み取れること',insight],['action','次のアクション',action]].filter(v=>v[2]!==undefined);
 for(const [i,[id,label,body]] of notes.entries()){
  const x=notes.length===1?48:i===0?48:636,w=notes.length===1?1104:516;
  rect(id+'-card',x,466,w,123,palette.card);
  simple(id+'-heading',x+18,479,w-36,label,21);
  simple(id+'-body',x+18,519,w-36,body,18,3,palette.detail);
 }
 if(notes.length===2)objects.push({id:'action-arrow',type:'image',x:588,y:517,w:24,h:20,src:arrowSrc});
 if(footer!==undefined)simple('footer',48,625,1104,footer,14,2,palette.muted);
 if(objects.length>50)die('Board supports 50 objects; use fewer rows or columns, or split the table with approval');
 const board={schema:1,demo:true,orientation:'landscape',objects};
 validateBoard(board);return [board];
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
 console.log(JSON.stringify(buildNumericTable(JSON.parse(readFileSync(0,'utf8')))));
