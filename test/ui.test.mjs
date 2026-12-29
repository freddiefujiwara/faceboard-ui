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

test('idle face sleeps and speaking face retains schema 2 animations', async()=>{
  const {idleBoard,speakingBoard,disconnectedBoard,initialBoardForState}=await import('../src/index.mjs');
  assert.equal(idleBoard.schema,2);
  assert.equal(speakingBoard.schema,2);
  assert.equal(idleBoard.objects.length,19);
  assert.equal(idleBoard.objects.some(o=>o.id==='state'||o.id==='state-dot'),false);
  for(const id of ['left-eye','right-eye']){
    const eye=idleBoard.objects.find(o=>o.id===id);
    assert.equal(eye.type,'polygon');assert.equal(eye.animation,undefined);
    assert.ok(speakingBoard.objects.find(o=>o.id===id).animation);
  }
  assert.equal(idleBoard.objects.find(o=>o.id==='sleep-zzz').text,'Zzz');
  assert.equal(idleBoard.objects.find(o=>o.id==='mouth').animation.iterations,'infinite');
  assert.equal(disconnectedBoard.objects.find(o=>o.id==='mouth').animation,undefined);
  const sleepMouth=idleBoard.objects.find(o=>o.id==='mouth');
  assert.equal(sleepMouth.w,54);
  assert.equal(sleepMouth.h,20);
  const openMouth=idleBoard.objects.find(o=>o.id==='sleep-open-mouth');
  assert.equal(openMouth.type,'ellipse');
  assert.ok(openMouth.w<speakingBoard.objects.find(o=>o.id==='mouth').w);
  assert.equal(openMouth.animation.durationMs,sleepMouth.animation.durationMs);
  assert.equal(openMouth.animation.keyframes[0].opacity,0);
  assert.ok(openMouth.animation.keyframes.some(k=>k.opacity===1));
  assert.ok(sleepMouth.animation.keyframes.some(k=>k.scaleY<0.7));
  for(const [i,frame] of openMouth.animation.keyframes.entries()){
    assert.equal(frame.t,sleepMouth.animation.keyframes[i].t);
    assert.equal(frame.opacity+sleepMouth.animation.keyframes[i].opacity,1);
  }
  assert.equal(disconnectedBoard.objects.some(o=>o.id==='sleep-open-mouth'),false);
  assert.equal(speakingBoard.objects.some(o=>o.id==='sleep-open-mouth'),false);
  assert.equal(speakingBoard.objects.some(o=>o.id==='sleep-zzz'),false);
  assert.equal(disconnectedBoard.objects.some(o=>o.id==='sleep-zzz'),false);
  assert.equal(initialBoardForState('speaking'),speakingBoard);
  assert.equal(initialBoardForState('idle'),idleBoard);
  assert.equal(initialBoardForState('idle',false),disconnectedBoard);
  assert.equal(initialBoardForState('speaking',false),disconnectedBoard);
  assert.deepEqual(disconnectedBoard.objects.map(o=>o.id),['background','surface','halo','shadow','face','left-eye','right-eye','left-cheek','right-cheek','mouth']);
  assert.ok(disconnectedBoard.objects.every(o=>o.type!=='text'&&o.type!=='image'));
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
  for(const key of ['idleBoard','speakingBoard','speakingAvatarBoard','disconnectedBoard','initialBoardForState']) assert.equal(publicBoards[key],root[key]);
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

test('idle board labels the volume and mic buttons, with curved arrows',async()=>{
  const {idleBoard,speakingBoard}=await import('../src/initial-boards.mjs');
  const headline=idleBoard.objects.find(o=>o.id==='headline');
  assert.equal(headline.text,'音量ボタンかマイクボタンで起こしてください');
  assert.deepEqual([headline.x,headline.y,headline.w,headline.h],[227,510,746,33]);
  assert.equal(idleBoard.objects.find(o=>o.id==='hint').text,'起きたら「今日の予定は？」と聞いてみてください');
  const arrow=idleBoard.objects.find(o=>o.id==='mic-arrow');
  assert.equal(arrow.type,'image');
  assert.deepEqual([arrow.x,arrow.y,arrow.w,arrow.h],[980,470,150,150]);
  assert.ok(arrow.src.startsWith('data:image/png;base64,'));
  const volumeArrow=idleBoard.objects.find(o=>o.id==='volume-arrow');
  assert.equal(volumeArrow.type,'image');
  assert.deepEqual([volumeArrow.x,volumeArrow.y,volumeArrow.w,volumeArrow.h],[265,110,150,150]);
  assert.ok(volumeArrow.src.startsWith('data:image/png;base64,'));
  assert.notEqual(volumeArrow.src,arrow.src);
  const volumeLabel=idleBoard.objects.find(o=>o.id==='volume-label');
  assert.deepEqual([volumeLabel.type,volumeLabel.x,volumeLabel.y,volumeLabel.w,volumeLabel.h,volumeLabel.color,volumeLabel.text],['text',300,94,200,24,'#446C89','+/-音量ボタン']);
  const micLabel=idleBoard.objects.find(o=>o.id==='mic-label');
  assert.deepEqual([micLabel.type,micLabel.x,micLabel.y,micLabel.w,micLabel.h,micLabel.color,micLabel.text],['text',1048,628,140,24,'#446C89','マイク']);
  for(const a of [arrow,volumeArrow]){
    const png=Buffer.from(a.src.split(',')[1],'base64');
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[600,600]);
  }
  assert.equal(speakingBoard.objects.some(o=>o.id==='hint'||o.id==='headline'),false);
  assert.equal(speakingBoard.objects.some(o=>o.id==='state'||o.id==='state-dot'),false);
});
