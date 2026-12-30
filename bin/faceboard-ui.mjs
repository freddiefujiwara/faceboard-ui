#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { createFaceboardClient, runTool, tools, makeMuseCommand, makeMuseCommands } from '../src/index.mjs';

async function main() {
  const {values,positionals:[command,...rest]}=parseArgs({
    options:{port:{type:'string',default:'2525'},help:{type:'boolean'},exec:{type:'string'}},allowPositionals:true
  });
  if (rest.length) throw new Error('Unexpected arguments');
  if (!command || values.help) {
    console.log('faceboard-ui tools\nfaceboard-ui show_kpi [--port 2525] < input.json\nfaceboard-ui muse_commands --exec /absolute/path/to/faceboard-ui [--port 2525]\nfaceboard-ui muse_command --exec /absolute/path/to/faceboard-ui [--port 2525]');
    return;
  }
  if (command==='muse_commands') {
    console.log(JSON.stringify(makeMuseCommands({executable:values.exec,port:Number(values.port)}),null,2));
    return;
  }
  if (command==='muse_command') {
    console.log(JSON.stringify(makeMuseCommand({executable:values.exec,port:Number(values.port)}),null,2));
    return;
  }
  if (command==='tools') {
    console.log(JSON.stringify(tools));
    return;
  }
  let size=0;
  const chunks=[];
  for await (const chunk of process.stdin) {
    size+=chunk.length;
    if (size>1_048_576) throw new Error('Input too large');
    chunks.push(chunk);
  }
  const input=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  console.log(JSON.stringify(await runTool(command,input,{client:createFaceboardClient({port:Number(values.port)})})));
}
main().catch(error=>{console.error('faceboard-ui: '+error.message);process.exitCode=1;});
