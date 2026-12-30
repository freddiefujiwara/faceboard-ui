import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createServer} from 'node:net';
import {setTimeout as wait} from 'node:timers/promises';
import {runTool,createFaceboardClient} from '../src/index.mjs';

test('real Faceboard changes from idle to structured boards, including business hours', {timeout:20000}, async()=>{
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
    const cases=[
      ['show_table',{title:'年末年始 営業時間（サンプル）',columns:[{label:'日付',type:'text'},{label:'店舗',type:'text'},{label:'時間',type:'text'}],rows:[['12/31','専門店','10:00〜19:00'],['1/1','食品','9:00〜21:00']]},'10:00〜19:00'],
      ['show_comparison',{title:'比較',unit:'円',items:[{label:'A',value:100},{label:'B',value:200}]},'A'],
      ['show_time_series',{title:'推移',heading:'数値',unit:'kg',points:[{date:'2026-12-01',value:85},{date:'2026-12-02',value:84}],insights:['変化を確認'],actions:['追加測定']},'推移'],
      ['show_process',{title:'手順',steps:[{title:'確認',detail:'事実を読む',highlight:false},{title:'表示',detail:'表を作る',highlight:false}]},'表示'],
      ['show_gantt',{title:'進捗',hours:12,now:1,tasks:[{label:'実装',owner:'QA',start:0,end:2,status:'active',count:1}]},'進捗']
    ];
    for(const [name,input,value] of cases){
      const child=spawn(process.execPath,['bin/faceboard-ui.mjs',name,'--port',String(port)],{stdio:['pipe','pipe','pipe']});
      let stdout='',stderr='';
      child.stdout.on('data',chunk=>stdout+=chunk);child.stderr.on('data',chunk=>stderr+=chunk);
      const done=new Promise(resolve=>child.once('exit',resolve));
      child.stdin.end(JSON.stringify(input));
      assert.equal(await done,0,stderr);assert.equal(JSON.parse(stdout).ok,true);
      const screen=await state();
      assert.equal(screen.layout,'content');
      assert.ok(screen.board.objects.some(o=>o.text===value),name+' rendered expected text');
      assert.ok(screen.board.objects.some(o=>o.type==='rect'),name+' structured board');
    }
  } finally {
    if(proc.exitCode===null){const exited=new Promise(resolve=>proc.once('exit',resolve));proc.kill();await exited;}
    await rm(dir,{recursive:true,force:true});
  }
});
