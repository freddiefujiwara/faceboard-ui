import { isAbsolute } from 'node:path';
import {tools} from './tools.mjs';

// Linux Muse Gadget SDK uses a required/optional parameter map.
// Keep the original KPI command name and format for existing installations.
export const museCommandName = 'faceboard.show_kpi';
const details={
  show_kpi:{title:'Short conclusion or title in the user’s language.',primary:'Metric object: label and value (number or string), optional unit, condition, note, icon (sun or trend-up).',secondary:'One or two metric objects: label, value, optional unit.',subtitle:'Location, date, or context.',actions:'Up to two supplied tips: label and detail.',actionHeading:'Tips section title.',footer:'Source or time.'},
  show_table:{title:'Short title.',columns:'2–5 column objects with label and type (text or number). Use text for dates and hours.',rows:'1–6 rows, each an array of exact strings or numbers, one value per column. For business hours use date, shop and hours.',highlights:'Optional explicit numeric cell positions: zero-based row and column.',subtitle:'Context.',insight:'Supplied interpretation.',action:'Supplied action.',footer:'Source or note.'},
  show_comparison:{title:'Conclusion.',unit:'Measurement unit.',items:'2–6 ordered objects with label, nonnegative value, optional highlight (only if explicitly requested).',subtitle:'Context.',insight:'Supplied interpretation.',action:'Supplied next action.',footer:'Note.'},
  show_time_series:{title:'Conclusion.',heading:'Series name.',unit:'Measurement unit.',points:'2–100 objects: strictly increasing date (YYYY-MM-DD) and value (number).',insights:'One or two supplied insight sentences.',actions:'One or two supplied action sentences.',subtitle:'Context.',note:'Source or note.'},
  show_process:{title:'Overall title.',steps:'2–5 ordered objects: title, detail and highlight (false unless explicitly requested).',subtitle:'Context.',note:'Supplied note.'},
  show_gantt:{title:'Project name.',hours:'Total hours.',now:'Current hour.',tasks:'Ordered objects: label, owner, start, end, status (done/active/pending), count (integer). Never invent a time or status.',page:'Page number starting at 1. Supply this when the user needs a later page.'},
};
export function makeMuseCommands({executable,port=2525}={}) {
  if (typeof executable!=='string'||!isAbsolute(executable)||executable.includes('\0')) throw new Error('Muse command executable must be an absolute path');
  if (!Number.isInteger(port)||port<1||port>65535) throw new Error('Invalid Faceboard port');
  return Object.fromEntries(tools.map(tool=>{
    const required={},optional={};
    for(const [key,schema] of Object.entries(tool.parameters.properties)){
      const group=tool.parameters.required.includes(key)?required:optional;
      group[key]={type:schema.type,description:details[tool.name][key]};
    }
    return ['faceboard.'+tool.name,{description:tool.description,exec:[executable,tool.name,'--port',String(port)],required,optional,timeout_ms:10000}];
  }));
}
export function makeMuseCommand(options){return makeMuseCommands(options)[museCommandName];}
