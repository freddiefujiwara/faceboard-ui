import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {makeMuseCommand,museCommandName,tools} from '../src/index.mjs';

test('Muse schema follows the Linux SDK command file format',()=>{
  assert.equal(museCommandName,'faceboard.show_kpi');
  const command=makeMuseCommand({executable:'/usr/local/bin/faceboard-ui',port:2526});
  assert.deepEqual(command.exec,['/usr/local/bin/faceboard-ui','show_kpi','--port','2526']);
  assert.deepEqual(Object.keys(command.required),['title','primary','secondary']);
  assert.equal(command.required.primary.type,'object');
  assert.equal(command.required.secondary.type,'array');
  for(const parameter of [...Object.values(command.required),...Object.values(command.optional)]) {
    assert.deepEqual(Object.keys(parameter).sort(),['description','type']);
    assert.ok(parameter.description);
  }
  assert.equal(command.timeout_ms,10000);
  assert.throws(()=>makeMuseCommand({executable:'faceboard-ui'}),/absolute/);
  assert.throws(()=>makeMuseCommand({executable:'/usr/local/bin/faceboard-ui',port:0}),/port/);
});
test('CLI prints the exact command JSON for owner installation',()=>{
  const result=spawnSync(process.execPath,['bin/faceboard-ui.mjs','muse_command','--exec','/usr/local/bin/faceboard-ui'],{encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  assert.deepEqual(JSON.parse(result.stdout),makeMuseCommand({executable:'/usr/local/bin/faceboard-ui'}));
});

test('weather questions select the display tool without a screen request',()=>{
  const command=makeMuseCommand({executable:'/usr/local/bin/faceboard-ui'});
  assert.equal(command.description,tools[0].description);
  assert.match(command.description,/asks about current weather or a weather forecast/);
  assert.match(command.description,/even if they do not say show or Faceboard/);
  assert.match(command.description,/Get the actual facts first/);
  assert.match(command.description,/Do not invent values/);
  assert.match(command.description,/audio only/);
});

test('all six deterministic builders are advertised to Muse with simple routing descriptions',async()=>{
  const {makeMuseCommands}=await import('../src/index.mjs');
  const specs=makeMuseCommands({executable:'/usr/local/bin/faceboard-ui'});
  assert.deepEqual(Object.keys(specs),tools.map(t=>'faceboard.'+t.name));
  assert.equal(Object.keys(specs).length,6);
  for(const tool of tools){
    const spec=specs['faceboard.'+tool.name];
    assert.deepEqual(spec.exec,['/usr/local/bin/faceboard-ui',tool.name,'--port','2525']);
    assert.equal(spec.description,tool.description);
    assert.match(spec.description,/actual facts first/i);
    assert.match(spec.description,/audio only/i);
    assert.deepEqual(Object.keys(spec.required),tool.parameters.required);
    for(const parameter of [...Object.values(spec.required),...Object.values(spec.optional)]){
      assert.ok(['string','number','integer','boolean','array','object'].includes(parameter.type));
      assert.ok(parameter.description);
    }
  }
  assert.match(specs['faceboard.show_table'].description,/business hours/);
  assert.match(specs['faceboard.show_table'].description,/instead of drawing plain text/);
  const result=spawnSync(process.execPath,['bin/faceboard-ui.mjs','muse_commands','--exec','/usr/local/bin/faceboard-ui'],{encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  assert.deepEqual(JSON.parse(result.stdout),specs);
});
