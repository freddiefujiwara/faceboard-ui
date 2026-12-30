import { buildKpiPanel,buildNumericTable,buildComparison,buildTimeSeries,buildProcess,buildGantt } from 'board-json-ui';

export {tools} from './tools.mjs';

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
  const builders={show_kpi:buildKpiPanel,show_table:buildNumericTable,show_comparison:buildComparison,show_time_series:buildTimeSeries,show_process:buildProcess,show_gantt:buildGantt};
  if(!Object.hasOwn(builders,name))throw new Error('Unknown Faceboard UI tool: '+name);
  const boards=builders[name](input);
  const page=name==='show_gantt'?(input.page??1):1;
  if(!Number.isInteger(page)||page<1||page>boards.length)throw new Error('Page out of range');
  const screen={faceboard:1,layout:'content',face:{state:'idle'},board:boards[page-1]};
  await client.show(screen);
  return boards.length>1?{ok:true,tool:name,page,pages:boards.length}:{ok:true,tool:name};
}

export {idleBoard,speakingBoard,speakingAvatarBoard,disconnectedBoard,initialBoardForState} from './initial-boards.mjs';

export {museCommandName,makeMuseCommand,makeMuseCommands} from './muse.mjs';
