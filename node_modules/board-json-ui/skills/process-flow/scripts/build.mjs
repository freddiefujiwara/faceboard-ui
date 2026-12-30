import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { validateBoard } from 'board-json';
import { arrowSrc } from './arrow.mjs';

export const palette = Object.freeze({
  pale:'#E9EFF4', heading:'#123449', detail:'#496477',
  highlight:'#283F55', white:'#FFFFFF', arrow:'#587E9E',
});
const segmenter = new Intl.Segmenter('ja',{granularity:'grapheme'});
const closing = /^[、。，．！？!?,.)）］】」』]/u;
const fail = message => { throw new Error(message); };
function textValue(s, name) {
  if (typeof s !== 'string' || !s.trim() || /[\r\n\u2028\u2029]/.test(s))
    fail('Invalid '+name+' (expected non-empty single-line text)');
  return s;
}
// Reserve extra space above and below glyphs. Full-em estimate includes CJK;
// measured rendering is left to the host; wrapping never removes input text.
export function wrapText(s, width, font, maxLines, name='text') {
  textValue(s,name);
  const clusters=[...segmenter.segment(s)].map(v=>v.segment);
  const max=Math.floor((width-8)/font);
  if(max<2) fail('Text area too narrow: '+name);
  const lines=[];
  while(clusters.length) {
    let take=Math.min(max,clusters.length);
    // Keep closing punctuation with the preceding character.
    if(take<clusters.length && closing.test(clusters[take])) take--;
    lines.push(clusters.splice(0,take).join(''));
    if(lines.length>maxLines) fail('Text too long for '+name+'; shorten with approval');
  }
  return lines.join('\n');
}
function addText(objects,id,x,y,w,value,h,maxLines,color) {
  const text=wrapText(value,w,h,maxLines,id);
  objects.push({id,type:'text',x,y,w,h,text,color});
}
export function buildProcessRow(steps,{prefix='step',x=48,y=224,w=1104,h=240}={}) {
  if(!Array.isArray(steps)||steps.length<2||steps.length>5) fail('Expected 2–5 steps');
  if(![x,y,w,h].every(Number.isFinite)||x<0||y<0||w<700||h<240||x+w>1200||y+h>675)
    fail('Invalid process row bounds');
  const gap=32, cardW=(w-gap*(steps.length-1))/steps.length;
  const objects=[];
  for(const [i,step] of steps.entries()) {
    if(!step || typeof step!=='object' || typeof step.highlight!=='boolean') fail('Invalid step '+(i+1));
    const id=prefix+'-'+(i+1), left=x+i*(cardW+gap), inner=cardW-32;
    const heading=step.highlight?palette.white:palette.heading;
    const detail=step.highlight?palette.white:palette.detail;
    objects.push({id:id+'-card',type:'rect',x:left,y,w:cardW,h,color:step.highlight?palette.highlight:palette.pale});
    addText(objects,id+'-number',left+16,y+18,inner,String(i+1).padStart(2,'0'),14,1,detail);
    addText(objects,id+'-title',left+16,y+46,inner,step.title,21,2,heading);
    addText(objects,id+'-detail',left+16,y+112,inner,step.detail,14,Math.floor((h-130)/17),detail);
    if(i<steps.length-1) objects.push({
      id:id+'-arrow',type:'image',x:left+cardW+(gap-24)/2,y:y+(h-16)/2,w:24,h:16,src:arrowSrc
    });
  }
  return objects;
}
export function buildProcess(input) {
  if(!input||typeof input!=='object') fail('Invalid input');
  const objects=[];
  addText(objects,'title',48,32,1104,input.title,34,2,palette.heading);
  if(input.subtitle!==undefined) addText(objects,'subtitle',48,128,1104,input.subtitle,18,2,palette.detail);
  objects.push({id:'header-rule',type:'rect',x:48,y:190,w:1104,h:2,color:palette.pale});
  objects.push(...buildProcessRow(input.steps));
  if(input.note!==undefined) addText(objects,'note',48,518,1104,input.note,14,4,palette.detail);
  const board={schema:1,demo:true,orientation:'landscape',objects};
  validateBoard(board);
  return [board];
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(buildProcess(JSON.parse(readFileSync(0,'utf8')))));
