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
