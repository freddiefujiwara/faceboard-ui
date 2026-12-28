import { isAbsolute } from 'node:path';

// Linux Muse Gadget SDK registers a flat required/optional parameter map.
// Nested object fields are described in text and checked by the KPI builder.
export const museCommandName = 'faceboard.show_kpi';

export function makeMuseCommand({executable,port=2525}={}) {
  if (typeof executable!=='string'||!isAbsolute(executable)||executable.includes('\0')) throw new Error('Muse command executable must be an absolute path');
  if (!Number.isInteger(port)||port<1||port>65535) throw new Error('Invalid Faceboard port');
  return {
    description:'Show a KPI card on Faceboard, such as today’s weather. Get the actual facts first. Use one main value and one or two supporting values. Do not invent values. Explain the same facts aloud after showing the card.',
    exec:[executable,'show_kpi','--port',String(port)],
    required:{
      title:{type:'string',description:'Short conclusion or title, in the user’s language.'},
      primary:{type:'object',description:'Main metric: label and value (number or string), optional unit, condition, note, icon (sun or trend-up).'},
      secondary:{type:'array',description:'One or two metrics, each with label and value (number or string), optional unit.'}
    },
    optional:{
      subtitle:{type:'string',description:'Short location, date, or context.'},
      actions:{type:'array',description:'Up to two supplied tips, each with label and detail.'},
      actionHeading:{type:'string',description:'Title of the tips section.'},
      footer:{type:'string',description:'Optional source or time of the data.'}
    },
    timeout_ms:10000
  };
}
