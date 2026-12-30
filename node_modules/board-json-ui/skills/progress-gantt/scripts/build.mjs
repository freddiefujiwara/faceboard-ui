import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { validateBoard } from 'board-json';

const color = { done: '#D9DEE3', active: '#587E9E', pending: '#283F55' };
const ink = '#123449', grid = '#E2E8ED', nowColor = '#2F6488';
const left = 336, right = 1152, top = 172, bottom = 566, rowHeight = 48;
const size = 8;
const fail = msg => { throw new Error(msg); };
function checkText(s, name) {
  if (typeof s !== 'string' || !s.trim() || s.length > 200 || /[\r\n\u2028\u2029]/.test(s)) fail('Invalid ' + name);
  return s;
}
function font(s, width, max, min) {
  // Full-em conservative width for all code points, including Japanese.
  const h = Math.min(max, Math.floor((width - 8) / [...s].length));
  if (h < min) fail('Text is too long for one line: ' + s);
  return h;
}
export function buildGantt(input) {
  const {title, hours, now, tasks} = input;
  checkText(title, 'title');
  if (!Number.isFinite(hours) || hours <= 0 || !Number.isFinite(now) || now < 0 || now > hours) fail('Invalid time range');
  if (!Array.isArray(tasks)) fail('Invalid tasks');
  for (const t of tasks) {
    checkText(t.label, 'label'); checkText(t.owner, 'owner');
    if (!Object.hasOwn(color,t.status) || !Number.isSafeInteger(t.count) || t.count < 1 ||
      !Number.isFinite(t.start) || !Number.isFinite(t.end) || t.start < 0 || t.start >= t.end || t.end > hours)
      fail('Invalid task: ' + t.label);
  }
  const total = tasks.reduce((n,t)=>n+t.count,0);
  if (!Number.isSafeInteger(total)) fail('Invalid total count');
  const sum = s => tasks.filter(t=>t.status===s).reduce((n,t)=>n+t.count,0);
  const complete = sum('done'), active = sum('active'), pending = sum('pending');
  const percent = total ? Math.round(100*complete/total) : 0;
  const pages = Math.max(1, Math.ceil(tasks.length/size));
  const x = t => left + (right-left)*t/hours;
  return Array.from({length:pages}, (_,p)=>{
    const objects=[];
    const rect=(id,x,y,w,h,color)=>objects.push({id,type:'rect',x,y,w,h,color});
    const text=(id,x,y,w,s,max=19,min=13,c=ink)=>objects.push({id,type:'text',x,y,w,h:font(s,w,max,min),text:s,color:c});
    text('title',48,28,1104,title,34,20);
    text('progress',48,77,440,total ? complete+'/'+total+' completed  |  '+percent+'%' : 'No tasks',26,18);
    text('counts',512,84,640,active+' in progress  |  '+pending+' not started',20,14);
    rect('header-rule',48,125,1104,2,grid);
    text('task-heading',48,142,275,'Task / Owner',18,14);
    for(let i=0;i<=7;i++){
      const at=hours*i/7, px=x(at);
      rect('grid-'+i,Math.min(px,right-1),top,1,bottom-top,grid);
      const label=Number(at.toFixed(2))+'h';
      text('tick-'+i,Math.min(Math.max(px-24,left-20),right-88),142,88,label,15,10);
    }
    tasks.slice(p*size,p*size+size).forEach((t,i)=>{
      const y=top+10+i*rowHeight, label=t.label+'  /  '+t.owner+(t.count>1?' ('+t.count+')':'');
      text('task-'+i,48,y+6,272,label,19,13);
      rect('bar-'+i,x(t.start),y+2,x(t.end)-x(t.start),26,color[t.status]);
    });
    if (!tasks.length) text('empty',48,210,270,'No tasks to show',20,14);
    rect('now',Math.min(x(now),right-2),top,2,bottom-top,nowColor);
    const nowLabel='NOW '+Number(now.toFixed(2))+'h';
    text('now-label',Math.min(Math.max(x(now)-35,left),right-112),bottom+7,112,nowLabel,17,12,nowColor);
    ['done','active','pending'].forEach((status,i)=>{
      const px=48+i*255;
      rect('legend-chip-'+i,px,615,18,18,color[status]);
      text('legend-'+i,px+27,615,220,['Completed','In progress','Not started'][i],17,13);
    });
    text('page',945,615,207,'Page '+(p+1)+' / '+pages,17,13);
    const board={schema:1,demo:true,orientation:'landscape',objects};
    validateBoard(board);
    return board;
  });
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(buildGantt(JSON.parse(readFileSync(0,'utf8')))));
}
