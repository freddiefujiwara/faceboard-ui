import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { tools } from '../src/index.mjs';

const bin='bin/faceboard-ui.mjs';
const input={title:'Sample weather',primary:{label:'Temperature',value:18,unit:'℃'},secondary:[{label:'Rain chance',value:10,unit:'%'}]};
const cli=(args,stdin='')=>spawnSync(process.execPath,[bin,...args],{input:stdin,encoding:'utf8'});

test('CLI help, tool list and invalid positionals',()=>{
  for(const args of [[],['show_kpi','--help']]){
    const result=cli(args);
    assert.equal(result.status,0,result.stderr);
    assert.match(result.stdout,/faceboard-ui show_kpi/);
  }
  const list=cli(['tools']);
  assert.equal(list.status,0,list.stderr);
  assert.deepEqual(JSON.parse(list.stdout),tools);
  const invalid=cli(['tools','extra']);
  assert.equal(invalid.status,1);
  assert.match(invalid.stderr,/Unexpected arguments/);
});

test('CLI rejects oversized or invalid input and unknown tools',()=>{
  for(const [args,stdin,error] of [
    [['show_kpi'],' '.repeat(1_048_577),/Input too large/],
    [['show_kpi'],'not JSON',/faceboard-ui:/],
    [['missing'],JSON.stringify(input),/Unknown Faceboard UI tool/],
  ]){
    const result=cli(args,stdin);
    assert.equal(result.status,1,result.stderr);
    assert.match(result.stderr,error);
  }
});

test('CLI submits a real loopback request and reports success',async t=>{
  let received;
  const server=createServer(async(req,res)=>{
    const chunks=[];
    for await(const chunk of req) chunks.push(chunk);
    received={method:req.method,path:req.url,headers:req.headers,body:JSON.parse(Buffer.concat(chunks))};
    res.writeHead(200,{'Content-Type':'application/json'});res.end('{"ok":true}');
  });
  server.listen(0,'127.0.0.1');await once(server,'listening');
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const child=spawn(process.execPath,[bin,'show_kpi','--port',String(server.address().port)],{stdio:['pipe','pipe','pipe']});
  let out='',err='';
  child.stdout.on('data',chunk=>out+=chunk);
  child.stderr.on('data',chunk=>err+=chunk);
  child.stdin.end(JSON.stringify(input));
  const [code]=await once(child,'exit');
  assert.equal(code,0,err);
  assert.deepEqual(JSON.parse(out),{ok:true,tool:'show_kpi'});
  assert.equal(received.method,'POST');
  assert.equal(received.path,'/screen');
  assert.equal(received.headers['x-faceboard'],'1');
  assert.equal(received.body.board.objects.find(o=>o.id==='primary-value').text,'18℃');
});
