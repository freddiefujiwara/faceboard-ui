import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeKpiScreen,createFaceboardClient,runTool,tools} from '../src/index.mjs';

const input={title:'今日の天気（サンプル）',primary:{label:'現在の気温',value:18,unit:'℃',icon:'sun'},secondary:[{label:'降水確率',value:10,unit:'%'}]};
test('registered tool uses supplied KPI values',()=>{
  assert.equal(tools[0].name,'show_kpi');
  assert.deepEqual(tools[0].parameters.required,['title','primary','secondary']);
  const screen=makeKpiScreen(input);
  assert.equal(screen.faceboard,1);
  assert.equal(screen.layout,'content');
  assert.equal(screen.board.objects.find(x=>x.id==='primary-value').text,'18℃');
  assert.equal(screen.board.objects.find(x=>x.id==='secondary-0-value').text,'10%');
  assert.ok(screen.board.objects.find(x=>x.id==='primary-icon').src.startsWith('data:image/png;'));
});
test('client sends only to the loopback screen endpoint and does not force',async()=>{
  let called=false;
  const client=createFaceboardClient({port:2526,fetchImpl:async(url,options)=>{
    called=true;
    assert.equal(url,'http://127.0.0.1:2526/screen');
    assert.equal(options.method,'POST');
    assert.equal(options.headers['X-Faceboard'],'1');
    assert.equal(JSON.parse(options.body).board.schema,1);
    return {ok:true,json:async()=>({ok:true})};
  }});
  assert.deepEqual(await runTool('show_kpi',input,{client}),{ok:true,tool:'show_kpi'});
  assert.ok(called);
});
test('rejects missing data or unknown tools without changing screen',async()=>{
  const client={show:()=>assert.fail('Must not change screen')};
  await assert.rejects(runTool('missing',input,{client}),/Unknown/);
  await assert.rejects(runTool('show_kpi',{title:'Weather'},{client}),/Primary/);
});
test('does not hide HTTP conflict or failure',async()=>{
  const client=createFaceboardClient({fetchImpl:async()=>({ok:false,status:409})});
  await assert.rejects(runTool('show_kpi',input,{client}),/409/);
  for (const port of [0,-1,65536,'2525',NaN]) assert.throws(()=>createFaceboardClient({port}),/port/);
});

test('approved initial and speaking boards retain schema 2 animations', async()=>{
  const {idleBoard,speakingBoard,initialBoardForState}=await import('../src/index.mjs');
  assert.equal(idleBoard.schema,2);
  assert.equal(speakingBoard.schema,2);
  assert.equal(idleBoard.objects.length,16);
  assert.equal(idleBoard.objects.find(o=>o.id==='left-eye').animation.iterations,'infinite');
  assert.equal(initialBoardForState('speaking'),speakingBoard);
  assert.equal(initialBoardForState('idle'),idleBoard);
});

test('default client sends a valid card to the default loopback port',async t=>{
  const mock=t.mock.method(globalThis,'fetch',async(url,options)=>{
    assert.equal(url,'http://127.0.0.1:2525/screen');
    assert.equal(JSON.parse(options.body).board.schema,1);
    return {ok:true,json:async()=>({ok:true})};
  });
  assert.deepEqual(await runTool('show_kpi',input),{ok:true,tool:'show_kpi'});
  assert.equal(mock.mock.callCount(),1);
  assert.throws(()=>createFaceboardClient({fetchImpl:null}),/fetch implementation/);
});

test('public browser export is the same standalone board module',async()=>{
  const publicBoards=await import('faceboard-ui/initial-boards');
  const root=await import('faceboard-ui');
  for(const key of ['idleBoard','speakingBoard','speakingAvatarBoard','initialBoardForState']) assert.equal(publicBoards[key],root[key]);
});

test('speaking avatar uses the approved face, not a second design',async()=>{
  const {speakingAvatarBoard,speakingBoard}=await import('faceboard-ui/initial-boards');
  assert.equal(speakingAvatarBoard.schema,2);
  assert.equal(speakingAvatarBoard.demo,true);
  assert.equal(speakingAvatarBoard.orientation,'landscape');
  assert.deepEqual(speakingAvatarBoard.objects.map(o=>o.id),['halo','shadow','face','left-eye','right-eye','left-cheek','right-cheek','mouth']);
  for(const object of speakingAvatarBoard.objects){
    const source=speakingBoard.objects.find(o=>o.id===object.id);
    assert.equal(object.color,source.color);
    assert.deepEqual(object.animation,source.animation);
    assert.ok(object.x>=0&&object.y>=0&&object.x+object.w<=1200&&object.y+object.h<=675);
  }
  assert.equal(speakingAvatarBoard.objects.find(o=>o.id==='mouth').animation.iterations,'infinite');
});

test('idle board tells the user to press the mic button, with a curved arrow',async()=>{
  const {idleBoard,speakingBoard}=await import('../src/initial-boards.mjs');
  const headline=idleBoard.objects.find(o=>o.id==='headline');
  assert.equal(headline.text,'マイクボタンを押してください');
  assert.equal(headline.x,337);
  assert.equal(headline.w,571);
  assert.equal(idleBoard.objects.find(o=>o.id==='hint').text,'押してから「今日の予定は？」と聞いてみてください');
  const arrow=idleBoard.objects.find(o=>o.id==='mic-arrow');
  assert.equal(arrow.type,'image');
  assert.deepEqual([arrow.x,arrow.y,arrow.w,arrow.h],[980,470,150,150]);
  assert.ok(arrow.src.startsWith('data:image/png;base64,'));
  assert.equal(speakingBoard.objects.find(o=>o.id==='hint').text,'そのままお話しください');
});
