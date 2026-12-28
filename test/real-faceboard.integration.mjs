import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createServer} from 'node:net';
import {setTimeout as wait} from 'node:timers/promises';
import {runTool,createFaceboardClient} from '../src/index.mjs';

test('real Faceboard 1.0.5 changes from idle to the supplied weather KPI', {timeout:20000}, async()=>{
  assert.ok(process.env.FACEBOARD_BIN, 'Set FACEBOARD_BIN to faceboard/bin/faceboard.js');
  const dir=await mkdtemp(join(tmpdir(),'faceboard-ui-test-'));
  const temporary=createServer();
  await new Promise((resolve,reject)=>temporary.once('error',reject).listen(0,'127.0.0.1',resolve));
  const {port}=temporary.address();
  await new Promise(resolve=>temporary.close(resolve));
  const proc=spawn(process.execPath,[process.env.FACEBOARD_BIN,'serve','--port',String(port),'--state-file',join(dir,'screen.json')],{stdio:'ignore'});
  try {
    const state=async()=>{
      const response=await fetch('http://127.0.0.1:'+port+'/state',{signal:AbortSignal.timeout(1500)});
      if (!response.ok) throw new Error('State HTTP '+response.status);
      const data=await response.json();
      return data.screen??data;
    };
    let before;
    for(let i=0;i<40;i++){
      try {before=await state();break;} catch{if(proc.exitCode!==null)break;await wait(100);}
    }
    assert.equal(before?.layout,'face');
    const client=createFaceboardClient({port});
    await runTool('show_kpi',{title:'Sample weather',primary:{label:'Temperature',value:18,unit:'℃',icon:'sun'},secondary:[{label:'Rain chance',value:10,unit:'%'}]},{client});
    const after=await state();
    assert.equal(after.layout,'content');
    assert.equal(after.board.objects.find(o=>o.id==='primary-value').text,'18℃');
    assert.equal(after.board.objects.find(o=>o.id==='secondary-0-value').text,'10%');
  } finally {
    if(proc.exitCode===null){const exited=new Promise(resolve=>proc.once('exit',resolve));proc.kill();await exited;}
    await rm(dir,{recursive:true,force:true});
  }
});
