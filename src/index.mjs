import { buildKpiPanel } from 'board-json-ui';

const string = { type: 'string', minLength: 1 };
const value = { anyOf: [{type:'number'}, string] };
const metric = { type:'object', additionalProperties:false, required:['label','value'], properties:{label:string,value,unit:string} };
const primary = { ...metric, properties:{...metric.properties,condition:string,note:string,icon:{enum:['sun','trend-up']}} };

export const tools = Object.freeze([{
  name:'show_kpi',
  description:'Show a KPI card on Faceboard. When the user asks about current weather or a weather forecast, use this tool even if they do not say show or Faceboard. Get the actual facts first. Use one main value and one or two supporting values. Do not invent values. Show the card and explain the same facts aloud. Do not show a card if the user asks for audio only.',
  parameters:{
    type:'object',additionalProperties:false,required:['title','primary','secondary'],
    properties:{
      title:string,subtitle:string,primary,
      secondary:{type:'array',minItems:1,maxItems:2,items:metric},
      actions:{type:'array',maxItems:2,items:{type:'object',additionalProperties:false,required:['label','detail'],properties:{label:string,detail:string}}},
      actionHeading:string,footer:string
    }
  }
}]);

export function makeKpiScreen(input) {
  const [board] = buildKpiPanel(input);
  return {faceboard:1,layout:'content',face:{state:'idle'},board};
}

export function createFaceboardClient({port=2525,fetchImpl=fetch}={}) {
  if (!Number.isInteger(port) || port<1 || port>65535) throw new Error('Invalid Faceboard port');
  if (typeof fetchImpl!=='function') throw new Error('Invalid fetch implementation');
  return Object.freeze({
    async show(screen) {
      const response=await fetchImpl('http://127.0.0.1:'+port+'/screen',{
        method:'POST',headers:{'Content-Type':'application/json','X-Faceboard':'1'},
        body:JSON.stringify(screen),signal:AbortSignal.timeout(5000)
      });
      if (!response.ok) throw new Error('Faceboard HTTP '+response.status);
      return response.json();
    }
  });
}

export async function runTool(name,input,{client=createFaceboardClient()}={}) {
  if (name!=='show_kpi') throw new Error('Unknown Faceboard UI tool: '+name);
  const screen=makeKpiScreen(input);
  await client.show(screen);
  return {ok:true,tool:name};
}

export {idleBoard,speakingBoard,speakingAvatarBoard,disconnectedBoard,initialBoardForState} from './initial-boards.mjs';

export {museCommandName,makeMuseCommand} from './muse.mjs';
