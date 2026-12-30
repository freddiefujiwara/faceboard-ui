const string = { type: 'string', minLength: 1 };
const number={type:'number'};
const integer={type:'integer'};
const boolean={type:'boolean'};
const value = { anyOf: [{type:'number'}, string] };
const metric = { type:'object', additionalProperties:false, required:['label','value'], properties:{label:string,value,unit:string} };
const primary = { ...metric, properties:{...metric.properties,condition:string,note:string,icon:{enum:['sun','trend-up']}} };

const object=(required,properties)=>({type:'object',additionalProperties:false,required,properties});
const array=(items,minItems,maxItems)=>({type:'array',items,minItems,maxItems});
const use=' Get the actual facts first. Show the screen using this tool and speak a short answer with the same facts. Do not invent data. Do not send only a text reply to Muse.ai during a Faceboard call. If the user asks for audio only, do not show a screen.';
const tool=(name,description,required,properties)=>({name,description:description+use,parameters:object(required,properties)});
export const tools = Object.freeze([{
  name:'show_kpi',
  description:'Show a KPI card on Faceboard. When the user asks about current weather or a weather forecast, use this tool even if they do not say show or Faceboard. Get the actual facts first. Use one main value and one or two supporting values. Do not invent values. Show the card and explain the same facts aloud. Do not show a card if the user asks for audio only. Do not send only a text reply to Muse.ai during a Faceboard call.',
  parameters:{
    type:'object',additionalProperties:false,required:['title','primary','secondary'],
    properties:{
      title:string,subtitle:string,primary,
      secondary:{type:'array',minItems:1,maxItems:2,items:metric},
      actions:{type:'array',maxItems:2,items:{type:'object',additionalProperties:false,required:['label','detail'],properties:{label:string,detail:string}}},
      actionHeading:string,footer:string
    }
  }
},
tool('show_table','Use this for schedules, business hours, dates, appointment lists, or tables with several rows, even if the user does not say show or Faceboard. Use this instead of drawing plain text or a raw Board JSON list.',['title','columns','rows'],{title:string,subtitle:string,columns:array(object(['label','type'],{label:string,type:{enum:['text','number']}}),2,5),rows:array(array(value,2,5),1,6),highlights:array(object(['row','column'],{row:integer,column:integer}),0,30),insight:string,action:string,footer:string}),
tool('show_comparison','Use this for a comparison of 2–6 categories with nonnegative measured numbers. Prefer this chart to raw text when the user asks which is bigger or how items compare.',['title','unit','items'],{title:string,subtitle:string,unit:string,items:array(object(['label','value'],{label:string,value,highlight:boolean}),2,6),insight:string,action:string,footer:string}),
tool('show_time_series','Use this for measured trends over dates. Dates must increase; keep exact values.',['title','heading','unit','points','insights','actions'],{title:string,subtitle:string,heading:string,unit:string,points:array(object(['date','value'],{date:{type:'string',pattern:'^\\d{4}-\\d{2}-\\d{2}$'},value:number}),2,100),insights:array(string,1,2),actions:array(string,1,2),note:string}),
tool('show_process','Use this for 2–5 ordered procedure, workflow, or migration steps.',['title','steps'],{title:string,subtitle:string,steps:array(object(['title','detail','highlight'],{title:string,detail:string,highlight:boolean}),2,5),note:string}),
tool('show_gantt','Use this for a real project timeline or work progress: hours, owners, start/end, and actual status. If there are several pages, use the returned page count to show the next page when requested.',['title','hours','now','tasks'],{title:string,hours:number,now:number,tasks:array(object(['label','owner','start','end','status','count'],{label:string,owner:string,start:number,end:number,status:{enum:['done','active','pending']},count:integer}),1,100),page:{type:'integer',minimum:1}})
]);

