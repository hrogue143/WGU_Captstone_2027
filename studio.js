
'use strict';
// Each poster is assembled from separate artwork planes. The subject illustrations
// are stored in a single embedded atlas so that all four projects work offline.
const projects = {
  mic: {name:'Open Mic', target:'mic', amount:30, stack:['type','mic','curtain'], paper:'#113f4d'},
  art: {name:'Art Show',target:'brush',amount:20,stack:['type','brush','wall'],paper:'#24545f'},
  field: {name:'Field Day',target:'runner',amount:15,stack:['type','trophy','runner','track'],paper:'#154670'},
  jazz: {name:'Jazz Night',target:'sax',amount:25,stack:['logo','headline','details','stars','notes','sax','shadow','light','floor','blue'],paper:'#142b54'}
};
const names = {mic:'Microphone', curtain:'Curtain', type:'Lettering', brush:'Paintbrush', wall:'Blue wall', trophy:'Trophy',runner:'Runner',track:'Track',sax:'Saxophone',spare:'Brightness/Contrast 2',light:'Spotlight',blue:'Blue curtain',adj:'Brightness/Contrast'};
const W=640,H=840, planes={};
const sprite=document.getElementById('sprites');
function surface(w=W,h=H){
  const canvas=document.createElement('canvas');
  canvas.width=w;
  canvas.height=h;
  return canvas;
}
function fill(ctx,color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function disc(ctx,color,x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=color;ctx.fill()}
function shape(ctx,color,points){
  ctx.beginPath();
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
  ctx.closePath();ctx.fillStyle=color;ctx.fill();
}
function glint(ctx,x,y,r,color='#ffdb82'){
  shape(ctx,color,[[x,y-r],[x+r*.18,y-r*.18],[x+r*.79,y],[x+r*.18,y+r*.18],[x,y+r],[x-r*.18,y+r*.18],[x-r*.79,y],[x-r*.18,y-r*.18]]);
}
function letters(ctx,text,x,y,w,h,color,face='Poster'){
  ctx.save();
  ctx.font='700 100px "'+face+'",sans-serif';
  const m=ctx.measureText(text);
  ctx.translate(x,y);ctx.scale(w/m.width,h/Math.max(m.actualBoundingBoxAscent,65));
  ctx.fillStyle=color;ctx.fillText(text,0,0);ctx.restore();
}
function smallText(c,t,x,y,w,color='#fae8c4'){letters(c,t,x,y,w,16,color,'DM Sans')}
function drawCurtain(c,jazz){
  const colors=jazz?['#142949','#1b3d62','#254d73','#132542']:['#752c2c','#b8452f','#e4633e','#8c2e2a'];
  fill(c,colors[0],0,0,W,H);
  for(let a=-2;a<12;a++){
    const x=a*72;
    shape(c,colors[1],[[x,0],[x+64,0],[x+50,840],[x-13,840]]);
    shape(c,colors[2],[[x+7,0],[x+39,0],[x+13,840],[x-7,840]]);
    shape(c,colors[3],[[x+49,0],[x+72,0],[x+62,840],[x+24,840]]);
  }
  if(jazz){
    disc(c,'#204b68',271,458,237);
    for(let i=0;i<4;i++){
      c.beginPath();c.strokeStyle='#69a9aa';c.lineWidth=2;c.arc(262,481,235+10*i,0,Math.PI*2);c.stroke();
    }
    for(const pt of [[82,278,28],[530,630,47],[559,358,22],[68,545,27],[511,287,41]])glint(c,...pt);
  }else{
    disc(c,'#173e48',321,468,234);
    for(let i=0;i<5;i++){
      c.beginPath();c.strokeStyle='#efaf65';c.lineWidth=i===4?4:2;c.arc(321,468,205+7*i,0,2*Math.PI);c.stroke();
    }
    for(const pt of [[123,372,40],[505,536,40],[93,599,22],[546,602,18],[539,295,28],[88,272,25]])glint(c,...pt);
  }
}
function background(c,id){
  if(id==='blue'||id==='curtain')drawCurtain(c,id==='blue');
  if(id==='wall'){
    fill(c,'#22596e',0,0,W,H);
    for(let y=0;y<H;y+=13)for(let x=0;x<W;x+=13)disc(c,'#367482',x,y,2);
    disc(c,'#f5ba61',315,477,232);
    disc(c,'#ef7845',315,477,182);
    for(let i=0;i<5;i++){
      c.beginPath();c.strokeStyle='#a0e4cf';c.lineWidth=6;
      c.moveTo(-25,413+i*16);c.bezierCurveTo(130,220,235,716,665,438+i*15);c.stroke();
    }
    glint(c,134,339,45);glint(c,506,610,38);
  }
  if(id==='track'){
    fill(c,'#185a71',0,0,W,H);
    disc(c,'#edbe72',308,405,214);
    for(let i=0;i<13;i++)fill(c,'#185a71',37,338+i*17,560,2+i*.76);
    shape(c,'#bf4b39',[[0,580],[640,451],[640,840],[0,840]]);
    for(let i=0;i<6;i++){
      shape(c,'#f9d3a2',[[0,594+i*46],[640,467+i*47],[640,471+i*47],[0,598+i*46]]);
    }
    fill(c,'#a74033',0,746,640,94);
  }
}
function drawTitle(c,id){
  const light='#fff0c8',yellow='#f7bc55',ink='#162b36';
  const heading={mic:'OPEN MIC',art:'ART SHOW',field:'FIELD DAY',jazz:'JAZZ NIGHT'}[id];
  const meta={mic:'STUDENT SHOWCASE',art:'STUDENT EXHIBITION',field:'SPRING ATHLETICS',jazz:'THE SCHOOL JAZZ CLUB'}[id];
  const place={mic:'AUDITORIUM',art:'GALLERY HALL',field:'STADIUM',jazz:'CONCERT HALL'}[id];
  const time={mic:'FRI   /   7 PM',art:'THU   /   6 PM',field:'SAT   /   9 AM',jazz:'SAT   /   7 PM'}[id];
  smallText(c,meta,43,50,239);
  fill(c,light,308,40,255,2);glint(c,586,41,16,light);
  letters(c,heading,38,215,565,139,ink);
  letters(c,heading,35,208,565,139,id==='jazz'?yellow:light);
  fill(c,light,36,757,568,3);
  smallText(c,place,38,802,173);
  smallText(c,time,436,802,166);
  glint(c,320,791,13,light);
}
function drawTrophy(c){
  c.save();c.translate(530,602);c.scale(.82,.82);
  const gold='#df982d',cream='#fee3a5';
  c.strokeStyle=gold;c.lineWidth=12;
  for(const x of [-38,38]){
    c.beginPath();c.arc(x,14,31,0,2*Math.PI);c.stroke();
  }
  fill(c,gold,-9,48,18,39);fill(c,cream,-38,84,76,10);fill(c,'#bb7632',-47,94,94,13);
  c.beginPath();c.moveTo(-47,-15);c.lineTo(47,-15);c.bezierCurveTo(44,91,-44,91,-47,-15);
  c.fillStyle=gold;c.fill();fill(c,cream,-50,-20,100,10);glint(c,0,17,24,cream);c.restore();
}
function drawSpotlight(c){
  c.save();
  c.fillStyle='#ffe299';c.translate(112,333);c.rotate(-.62);c.beginPath();
  c.ellipse(0,0,78,110,0,0,Math.PI*2);c.fill();
  glint(c,-8,0,54,'#f5aa50');c.restore();
}

// All three briefs use the same ten roles. The subject key stays stable across forms.
const clients=[
 {name:'Jazz Night',subject:'Saxophone',curtain:'Blue Curtain',symbol:'Musical Notes',venue:'CONCERT HALL',time:'SAT   /   7 PM',ink:'#132747',mid:'#285492',pop:'#ffc45f',glow:'#378795'},
 {name:'Talent Showcase',subject:'Electric Guitar',curtain:'Indigo Curtain',symbol:'Musical Notes',venue:'MAIN STAGE',time:'FRI   /   6 PM',ink:'#251846',mid:'#634181',pop:'#ffbd7a',glow:'#b85566'},
 {name:'Spring Production',subject:'Theater Mask',curtain:'Teal Curtain',symbol:'Musical Notes',venue:'AUDITORIUM',time:'THU   /   7 PM',ink:'#082d39',mid:'#0f656a',pop:'#ffcf84',glow:'#c65e38'}
];
const clientKeys=projects.jazz.stack;
function artLabel(v,k){
 const f=clients[v];
 return ({logo:'School Logo',headline:f.name+' Title',details:'Event Details',stars:'Decorative Stars',notes:f.symbol,sax:f.subject,shadow:f.subject+' Shadow',light:'Spotlight',floor:'Stage Floor',blue:f.curtain})[k];
}
function drawProp(c,v){
 const path=(d,color,border,width=4)=>{
   const p=new Path2D(d);c.fillStyle=color;c.fill(p);
   if(border){c.strokeStyle=border;c.lineWidth=width;c.stroke(p)}
 };
 const shade=(x1,y1,x2,y2,...stops)=>{
   const g=c.createLinearGradient(x1,y1,x2,y2);
   stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
 };
 c.translate(320,470);c.lineJoin='round';c.save();
 if(v===0){
  c.rotate(.15);c.filter='brightness(76%)';c.drawImage(sprite,673,619,501,635,-179,-229,365,463);
 }else if(v===1){
  c.rotate(.715);c.scale(.94,.94);
  const metal='#c4ad84',dark='#361632';
  const body='M-45 8 C-84 -60 -98 -4 -80 50 C-55 121 -153 110 -139 195 C-126 271 -37 258 0 258 C56 258 134 273 142 186 C149 113 78 102 92 47 Q112 -32 65 20 Q30 68 -45 8Z';
  c.save();c.translate(0,11);path(body,'#531827',dark,6);c.restore();
  path(body,shade(-130,35,125,235,'#e67c45','#b43127','#912232'),dark,6);
  path('M-63 75 Q-43 100 -67 139 Q-111 184 -76 205 Q-54 221 -25 186 L35 200 Q92 175 58 135 Q23 112 62 61 Q25 84 -63 75Z','#d8b978',dark);
  path('M-28 112 L-15 -210 L18 -210 L28 112Z','#462b37','#1c1932');
  for(let i=-178;i<102;i+=18)fill(c,metal,-18-(i+178)*.03,i,36+(i+178)*.06,2);
  for(let y of [-158,-104,-51,5,56])disc(c,metal,0,y,4);
  path('M-17 -190 L-33 -252 Q-28 -296 9 -281 L37 -258 L18 -190Z','#b03c27',dark);
  for(let i=0;i<3;i++)for(let x of [-1,1])disc(c,metal,x*(33-i*3),-260+i*20,7);
  for(let y of [105,137,175]){
    fill(c,dark,-38,y,76,19);fill(c,metal,-32,y+3,64,11);
  }
  for(let j=-2.5;j<=2.5;j++)fill(c,'#edd29e',j*5.25,-206,1.4,389);
  for(let [x,y] of [[91,156],[105,185],[82,205]]){disc(c,dark,x,y,11);disc(c,metal,x-2,y-2,7)}
  path('M-113 204 Q-137 172 -97 144 Q-117 171 -113 204Z','#e78355');
 }else{
  c.rotate(-.18);
  const edge='#44203d',gilt='#d58b37',cream='#edd196';
  const face='M-200 -165 Q-91 -127 0 -195 Q91 -127 200 -165 C175 -92 193 -10 149 75 Q78 207 0 217 Q-78 207 -149 75 C-193 -10 -175 -92 -200 -165Z';
  c.save();c.translate(7,13);path(face,edge,edge,8);c.restore();
  path(face,shade(-160,-120,163,100,cream,gilt,'#a53c27'),edge,8);
  path('M0 -190 Q90 -125 194 -161 Q173 -102 174 -61 Q143 26 0 54Z','#70233b');
  path('M0 -190 Q-76 -132 -190 -161 L-168 -98 Q-68 -122 0 -60Z','#b55735');
  path('M0 -125 L-36 23 L0 48 L42 29 L16 22Z','#86342d');
  path('M0 -124 L-34 22 L0 34Z',cream);
  for(let flip of [1,-1]){
   c.save();c.scale(flip,1);
   path('M33 -43 Q88 -107 150 -75 Q88 7 33 -43Z','#221935',gilt,6);
   path('M32 -77 Q65 -149 145 -117 Q83 -125 32 -77Z',cream);
   path('M96 -17 L106 16 L125 25 L101 30 L84 56 L87 28 L65 17 L89 14Z',cream);
   c.restore();
  }
  path('M-114 50 Q0 130 114 50 Q14 248 -114 50Z',edge,gilt,6);
  path('M-81 76 Q0 119 81 76 Q0 148 -81 76Z',cream);
  glint(c,0,-143,32,cream);
 }
 c.restore();
}
function configureClient(){
 const v=data.client.variant,f=clients[v],p=projects.jazz;
 steps[4]=p.name=f.name;
 const layer=planes.jazz={};
 for(const k of clientKeys){
   names[k]=artLabel(v,k);
   const a=layer[k]=surface(),c=a.getContext('2d');
   const gold=f.pop,white='#ffedca';
   if(k==='blue'){
    fill(c,f.ink,0,0,W,H);
    for(let x=-80;x<700;x+=80){
      const g=c.createLinearGradient(x,0,x+80,0);
      g.addColorStop(0,f.ink);g.addColorStop(.64,f.mid);g.addColorStop(1,f.ink);
      fill(c,g,x,0,80,H);
    }
   }else if(k==='floor'){
     fill(c,f.ink,0,690,W,150);fill(c,gold,0,690,W,4);
     for(let i=0;i<15;i++)shape(c,f.mid,[[i*50,695],[i*50+2,695],[i*72-123,746],[i*72-130,746]]);
     fill(c,gold,32,753,576,2);
   }else if(k==='light'){
     const g=c.createRadialGradient(320,360,10,320,460,221);
     g.addColorStop(0,gold);g.addColorStop(1,f.glow);
     disc(c,g,320,460,216);
     c.strokeStyle=gold;c.lineWidth=2;
     for(let r of [224,230]){c.beginPath();c.arc(320,460,r,0,Math.PI*2);c.stroke()}
   }else if(k==='logo'){
     disc(c,gold,61,52,31);disc(c,f.ink,61,52,26);letters(c,'EA',43,64,36,23,gold);
   }else if(k==='headline'){
     const t=f.name.toUpperCase();
     letters(c,t,34,213,579,116,f.ink);letters(c,t,30,206,579,116,gold);
   }else if(k==='details'){
     smallText(c,'EAST ASCENSION HIGH SCHOOL',112,59,332,white);
     smallText(c,'PRESENTS',497,59,110,gold);
     letters(c,f.venue,34,808,290,33,white);
     letters(c,f.time,391,808,214,33,gold);
   }else if(k==='stars'){
     for(const pt of [[66,295,32],[501,663,24],[576,430,32],[120,575,18],[565,260,13],[70,651,13],[145,260,11]])glint(c,...pt,white);
   }else if(k==='notes'){
     for(const [x,y,r,t] of [[57,454,-.2,1],[532,345,.18,.81],[550,598,.24,1.03]]){
      c.save();c.translate(x,y);c.rotate(r);c.scale(t,t);
      shape(c,gold,[[0,-51],[45,-67],[45,-49],[0,-33]]);
      for(let i of [0,1]){fill(c,gold,40*i,-48-15*i,5,51);c.beginPath();c.ellipse(40*i-7,-15*i,13,9,-.45,0,Math.PI*2);c.fillStyle=gold;c.fill()}
      c.restore();
     }
   }else if(k==='shadow'){
     c.drawImage(layer.sax,13,17);c.globalCompositeOperation='source-in';fill(c,'rgba(17,10,38,.58)',0,0,W,H);
     c.globalCompositeOperation='source-over';c.beginPath();c.ellipse(320,720,156,13,0,0,2*Math.PI);c.fillStyle='#070d2090';c.fill();
   }else if(k==='sax')drawProp(c,v);
 }
}


function createPlanes(){
  const tiles={
    mic:[130,0,390,618,168,211,321,513,.25],
    brush:[638,0,604,617,69,235,501,489,-.11],
    runner:[15,635,604,619,50,254,481,478,0],
    sax:[673,619,501,635,143,213,414,526,.15]
  };
  for(const [id,config] of Object.entries(projects)){
    if(id==='jazz')continue;
    planes[id]={};
    for(const layer of config.stack){
      const src=surface();
      const c=src.getContext('2d');
      if(tiles[layer]){
        const [sx,sy,sw,sh,x,y,w,h,turn]=tiles[layer];
        c.save();c.translate(x+w/2,y+h/2);c.rotate(turn);
        c.filter='brightness(76%)';c.drawImage(sprite,sx,sy,sw,sh,-w/2,-h/2,w,h);c.restore();
      }else if(layer==='type')drawTitle(c,id);
      else if(layer==='trophy')drawTrophy(c);
      else if(layer==='light')drawSpotlight(c);
      else background(c,layer);
      planes[id][layer]=src;
    }
  }
}
// Layer Logic's Brightness/Contrast lookup leaves source pixels and alpha intact.
function adjusted(source,b,c){
  if(b===0&&c===0)return source;
  const dst=surface();
  const ctx=dst.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,0,0);
  const image=ctx.getImageData(0,0,W,H),data=image.data;
  const gain=(100+c)/(100-c*.9);
  const lut=new Uint8ClampedArray(256);
  for(let i=0;i<256;i++)lut[i]=(i-127.5)*gain+127.5+b;
  for(let i=0;i<data.length;i+=4){
    if(data[i+3]){data[i]=lut[data[i]];data[i+1]=lut[data[i+1]];data[i+2]=lut[data[i+2]]}
  }
  ctx.putImageData(image,0,0);
  return dst;
}
function paint(canvas,id,state){
  const c=canvas.getContext('2d');c.clearRect(0,0,W,H);
  c.fillStyle='#e0e1e9';c.fillRect(0,0,W,H);
  const base=projects[id].stack;
  for(let i=base.length-1;i>=0;i--){
    const key=base[i];
    if(state.hidden.includes(key))continue;
    let art=planes[id][key];
    if(affected(id,state,key))art=adjusted(art,state.b,state.c);
    if(state.extra&&!state.hidden.includes('spare'))art=adjusted(art,-20,28);
    c.drawImage(art,0,0);
  }
}
function thumbnail(canvas,id,key){
  const src=planes[id][key],ctx=canvas.getContext('2d');
  ctx.fillStyle='#28364d';ctx.fillRect(0,0,64,60);
  if(key==='type')ctx.drawImage(src,10,55,620,188,1,15,62,30);
  else if(key==='trophy')ctx.drawImage(src,449,556,162,166,2,3,60,54);
  else if(id==='jazz'&&key!=='sax')ctx.drawImage(src,0,0,64,60);
  else if(key==='light')ctx.drawImage(src,0,208,235,246,0,0,64,60);
  else if(key===projects[id].target)ctx.drawImage(src,38,195,565,550,1,1,62,58);
  else ctx.drawImage(src,0,0,64,60);
}

// Short, separately scored practice files precede the two full project checks.
const exercises={
 art:[
  {title:'Find the subject',brief:'Hide the <strong>paintbrush</strong> without deleting it. Keep the blue wall and lettering visible.',
   start:{},pass:s=>matches(s.hidden,['brush'])&&!s.at,
   why:'The eye controls visibility. Hiding a layer preserves the artwork so you can bring it back.',
   hint:'Look for the eye on the Paintbrush row. Leave the eyes on for the wall and lettering. You only need the visibility controls here.',
   example:'If you hide the wrong layer, select its crossed-out eye to show it again. Reset the poster to remove any extra adjustment.'},
  {title:'Explore an unclipped edit',brief:'Brighten the <strong>paintbrush and wall</strong> together with one editable adjustment. Use Brightness <strong>+35</strong> and Contrast <strong>0</strong>. Keep the lettering unchanged.',
   start:{},pass:s=>s.at==='brush'&&!s.clip&&s.b===35&&s.c===0&&s.hidden.length===0,
   why:'An unclipped adjustment reaches the paintbrush and wall below it. The lettering above the adjustment stays the same.',
   hint:'Place Brightness/Contrast directly above Paintbrush. Release the clipping mask. Show all layers, set Brightness to +35, and leave Contrast at 0.',
   example:'From top to bottom, the rows should read Lettering, Brightness/Contrast, Paintbrush, Blue wall. Drag the adjustment row or select it and use Layer → Arrange.'},
  {title:'Protect the paintbrush',brief:'Use the existing adjustment to brighten <strong>only the blue wall</strong>. Keep Brightness at <strong>+35</strong> and Contrast at <strong>0</strong>. Protect the brush and lettering.',
   start:{at:'brush',b:35,pick:'adj'},pass:s=>s.at==='wall'&&s.clip&&s.b===35&&s.c===0&&!s.hidden.length,
   why:'Position determines the target. Clipping keeps the adjustment linked to the single layer below.',
   hint:'Move the adjustment immediately above Blue wall and choose Create Clipping Mask. Keep all eyes on and use +35 and 0.',
   example:'From the starter, move the adjustment down once. The bent arrow should point to Blue wall. Try Original to see the difference.'}
 ],
 field:[
  {title:'Recover a hidden edit',brief:'Restore the hidden <strong>Brightness/Contrast</strong> adjustment. Only the runner should brighten. Keep Brightness at <strong>+15</strong> and Contrast at <strong>0</strong>.',
   start:{at:'runner',clip:true,b:15,pick:'adj',hidden:['adj']},
   pass:s=>s.at==='runner'&&s.clip&&s.b===15&&s.c===0&&!s.hidden.length,
   why:'The control values were correct. The hidden adjustment could not affect the poster until you restored its visibility.',
   hint:'Check for a crossed-out eye in the layer stack. Show every layer. Keep the adjustment immediately above Runner and clipped to it at +15 and 0.',
   example:'After a reset, turn on the eye next to Brightness/Contrast. Compare the runner’s uniform with Original.'},
  {title:'Repair the background',brief:'Brighten only the <strong>runner</strong>. Restore Contrast to <strong>0</strong>, keep Brightness at <strong>+15</strong>, and fix the adjustment so the track stays the same.',
   start:{at:'runner',b:15,c:-28,pick:'adj'},
   pass:s=>s.at==='runner'&&s.clip&&s.b===15&&s.c===0&&!s.hidden.length,
   why:'You corrected two separate problems. Contrast controls the tones, while the clip limits which layer receives the edit.',
   hint:'Set Contrast to 0 and keep Brightness at +15. Check the clipping arrow above Runner. Keep all artwork visible.',
   example:'Start with the adjustment above Runner. Choose Create Clipping Mask and check that the track returns to its original color.'}
 ]
};
exercises.field.push({
 title:'Repair a team submission',
 brief:'Return a complete poster with <strong>only the runner</strong> brighter. Keep all artwork visible and exactly one editable adjustment at <strong>+15</strong> Brightness and <strong>0</strong> Contrast. The track, trophy and lettering must match the original.',
 start:{at:'trophy',clip:true,b:-18,c:-25,pick:'adj',hidden:['type'],extra:true},
 pass:s=>s.at==='runner'&&s.clip&&s.b===15&&s.c===0&&!s.hidden.length&&!s.extra,
 why:'You restored the lettering, removed the extra correction, fixed both values and confined the remaining edit to Runner. Each repair solves a separate problem.',
 hint:'Check the lettering’s eye first. Look for an extra adjustment affecting the whole poster. Remove Brightness/Contrast 2, then check the target and both values of the remaining adjustment.',
 example:'Drag Brightness/Contrast 1 onto Runner. Check for a clipping arrow and set +15 and 0. Compare the trophy and track with Original.'
});
function makeExercise(id,i){
 const list=exercises[id];
 return {index:i,misses:0,work:{...original(),...JSON.parse(JSON.stringify(list[i]?.start||{}))},response:null,mode:'edit',answer:[]};
}
function activeExercise(id){
 if(data.replay?.id===id)return data.replay.lab;
 const ex=data.practice[id];
 return ex&&ex.index<exercises[id].length?ex:null;
}
function exerciseGuide(id,l){
 const item=exercises[id][l.index];
 if(l.response===null)return '';
 const copy=l.response?item.why:item.hint+(l.misses>1?' '+item.example:'');
 return '<div class="feedback drill-message '+(l.response?'':'needs')+'" role="status"><strong>'+(l.response?'1/1 · Correct. ':'0/1 · Try again. ')+'</strong>'+copy+'</div>';
}
function runExercise(action){
 const id=pathIds[data.page],l=activeExercise(id);
 if(!l)return;
 const item=exercises[id][l.index];
 if(action==='checkDrill'){
  l.response=item.pass(l.work);
  if(!l.response)l.misses++;
  show();focusFeedback();
 }else if(action==='retryDrill'){
  l.response=null;show(true);
 }else if(action==='nextDrill'&&l.response===true){
  if(data.replay?.id===id)return go(5);
  data.practice[id]=makeExercise(id,l.index+1);
  clearHistory(id);show(true);
 }
}

const steps=['Spot the change','Open Mic demo','Art Show','Field Day','Jazz Night','My results','Open Mic challenge','Learn the concepts'];
const lengthMinutes=[5,7,9,8,15,5,0,8];
const pathIds=['','mic','art','field','jazz','','mic',''];
const criteria=['Brighten the subject','Protect the poster','Keep it editable','Verify the changes'];
const reviewNames=['Check brightness','Limit the edit','Save with layers','Compare details'];

// Stable page numbers allow progress files from the earlier six-section lesson to reopen.
const sequence=[0,7,1,2,3,4,5],demoOrder=[0,2,3,4,5,6];
const lessonDurations=[60,75,90];
const lessonNames=['Adjustment layers','Brightness and contrast','Clipping masks'];
function freshConcepts(){
 return {part:0,cc:true,muted:false,clips:lessonDurations.map(()=>({seconds:0,tries:0,first:null,b:0,c:0,choice:null,mode:'watch'}))};
}
function conceptCount(bundle=data.concepts){return bundle.clips.filter(a=>a.mode==='pass').length}
function nextConcept(bundle=data.concepts){return Math.min(2,conceptCount(bundle))}
function validConcepts(v){
 if(!v||typeof v.cc!=='boolean'||typeof v.muted!=='boolean'||!Number.isInteger(v.part)||v.part<0||v.part>2||!Array.isArray(v.clips)||v.clips.length!==3)return false;
 const yes=v.clips.every((a,i)=>{
  if(!a||!Number.isInteger(a.tries)||a.tries<0||a.tries>999999||!Number.isFinite(a.seconds)||a.seconds<0||a.seconds>lessonDurations[i]+.1)return false;
  if(![a.b,a.c].every(n=>Number.isInteger(n)&&Math.abs(n)<=100)||!(a.choice===null||Number.isInteger(a.choice)&&a.choice>=0&&a.choice<=[1,0,3][i]))return false;
  if(!['watch','ask','miss','pass'].includes(a.mode)||!(a.tries===0?a.first===null:typeof a.first==='boolean'))return false;
  if((a.mode==='pass'||a.mode==='miss')&&a.tries===0)return false;
  if(a.mode==='pass'&&(!checkConcept(i,a)||i>0&&v.clips[i-1].mode!=='pass'))return false;
  return true;
 });
 return yes&&v.part<=nextConcept(v);
}
function older(v){
 if(!v||v.version!=='LayerStudio-1')return v;
 v.version='LayerStudio-2';v.concepts=freshConcepts();
 v.demoDone=v.demoPass?.[1]===true&&v.demo===6;
 if(v.demo===1)v.demo=2;
 if([1,2,3,4,6].includes(v.page))v.page=7;
 return v;
}
function checkConcept(i,a){return i===1?a.b===20&&a.c===0:a.choice===1}
function conceptSummary(){
 const x=data.concepts.clips;
 const tries=x.reduce((s,a)=>s+a.tries,0);
 if(!tries)return 'Ready to begin';
 return conceptCount()+'/3 complete · '+x.filter(a=>a.first===true).length+' correct on first try · '+tries+(tries===1?' answer checked':' answers checked');
}



// Small ungraded matched checks. Feedback waits until the second check is complete.
const domains=['Identify the subject','Editable adjustments','Brightness and contrast','Clipping masks','Editable copies'];
const surveys={
 pre:[
 ['A team poster has separate layers for a stadium, a cyclist and a caption. Only the rider needs to be lighter. Which layer should you locate first?',['Stadium','Cyclist','Caption'],1],
 ['A photographer might change the exposure correction tomorrow. Which approach lets her return to the same controls?',['Use an adjustment layer','Paint highlights on the original photo','Merge all visible layers'],0],
 ['A picture is too dark. The difference between dark and light tones is already right. Which change best matches the request?',['Increase Contrast only','Decrease Brightness only','Increase Brightness and leave Contrast alone'],2],
 ['A correction sits above a vase, with a wall below both. What should happen when you clip that correction to the vase?',['Only the wall changes','Only the vase changes','Both layers change'],1],
 ['You need to reopen a poster and adjust one effect next week. Which handoff keeps that possible?',['A screenshot','A flattened JPEG','A PSD with the adjustment layer intact'],2]
 ],
 post:[
 ['A yearbook cover has separate layers for a portrait, a masthead and a hallway. The face is too dark. Which layer do you need to find?',['Masthead','Hallway','Portrait'],2],
 ['A client wants to turn a correction off for comparison while preserving the photograph. How should you build the edit?',['Replace the original pixels','Apply the correction on its own adjustment layer','Paint a lighter version over the photo'],1],
 ['A jacket looks too flat. Increase the separation between its highlights and shadows while leaving the Brightness setting alone. What should you do?',['Increase Contrast','Increase Brightness','Decrease Contrast'],0],
 ['A correction above a violin also brightens the rehearsal room underneath it. How can you limit it to the violin?',['Hide the room','Move the correction to the very top','Clip the correction to the violin directly below it'],2],
 ['An editor needs to change a previous correction without rebuilding it. Which file should you give them?',['A layered PSD with the correction intact','A JPEG proof','A flattened PSD'],0]
 ]
};
const areas=['Inspect the artwork','Submit a first proof','Respond to the client','Verify and deliver'];
const partPoints=[15,40,25,20],cuts=[0,3,7,10,12];
const weights=[5,5,5,10,5,10,15,10,10,5,10,10];
const standards=['Select the requested subject','Hide and restore the subject','Identify all protected artwork','Create a Brightness/Contrast adjustment','Position it directly above the subject','Match both proof settings','Clip the proof to the subject','Revise the same adjustment','Match both revision settings','Preserve all other artwork and visibility','Toggle the edit and report every difference','Choose an editable handoff'];
const essentials=['The intended subject visibly brightens','The rest of the poster stays unchanged','The same adjustment stays editable in the handoff','The revised settings and clipping match the request'];
function freshCheck(){return {a:[null,null,null,null,null],pos:0,done:false}}
function freshJob(variant=0){
 return {variant,work:starting('jazz'),mode:'edit',phase:0,serial:0,chosen:null,protected:[],inspected:[],concealed:[],proof:null,
    checked:0,format:'',answer:[]};
}
function surveyScore(k){return data.assess[k].a.reduce((n,x,i)=>n+Number(x===surveys[k][i][2]),0)*20}
function masteredAttempt(){return data.attempts.findIndex(j=>evaluate(j).mastered)}
function preserved(s){return !s.hidden.length&&different('jazz',s).every(k=>k==='sax')}
function evaluate(j){
 const p=j.proof,w=j.work;
 const same=!!(p.at&&w.at&&p.token&&p.token===w.token);
 const clip=s=>s.at==='sax'&&s.clip;
 const visible=s=>!s.hidden.includes('sax')&&affected('jazz',s,'sax')&&s.b>0;
 const revised=!!w.at&&w.b===15&&w.c===5;
 const proofSafe=preserved(p),finalSafe=preserved(w);
 const passed=[
   j.chosen==='sax',j.inspected.includes('sax'),matches(j.protected,clientKeys.filter(k=>k!=='sax')),
   !!p.at,p.at==='sax',!!p.at&&p.b===25&&p.c===10,clip(p)&&visible(p)&&proofSafe,
   same&&(p.b!==w.b||p.c!==w.c),revised,finalSafe,
   j.checked===2&&!!w.at&&!w.hidden.includes('adj')&&matches(j.answer,different('jazz',w)),j.format==='layers'
 ];
 const critical=[visible(w),finalSafe,same&&j.format==='layers',passed[7]&&revised&&clip(w)];
 const earned=passed.map((ok,i)=>ok?weights[i]:0),score=earned.reduce((n,x)=>n+x,0);
 const mastered=score>=90&&critical.every(Boolean);
 const band=score===100?'Exemplary':score>=90?(mastered?'Mastered':'Needs revision'):score>=80?'Approaching mastery':score>=70?'Developing':'Additional practice needed';
 return {passed,critical,score,earned,mastered,band};
}
function validCourse(v){
 const b=x=>typeof x==='boolean',n=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
 const subset=(a,list)=>Array.isArray(a)&&a.length<=list.length&&a.every(x=>list.includes(x))&&new Set(a).size===a.length;
 const check=x=>x&&n(x.pos,4)&&b(x.done)&&Array.isArray(x.a)&&x.a.length===5&&x.a.every((q,i)=>n(q,2)||(!x.done&&i>=x.pos&&q===null));
 const job=j=>{
  if(!j||!n(j.variant,2)||!n(j.serial,1e7)||!n(j.phase,3)||!n(j.checked,2)||!['edit','compare','result'].includes(j.mode))return false;
  const valid=w=>validWork('jazz',w)&&(!w.at||n(w.token,j.serial)&&w.token>0);
  return valid(j.work)&&(j.phase>=2?valid(j.proof):j.proof===null)
   &&(clientKeys.includes(j.chosen)||j.phase===0&&j.chosen===null)
   &&subset(j.protected,clientKeys)&&subset(j.inspected,clientKeys)&&subset(j.concealed,clientKeys)
   &&subset(j.answer,[...clientKeys,'none'])&&['','layers','flat'].includes(j.format)
   &&(j.mode==='edit'||j.phase===3&&!!j.format&&(j.mode!=='result'||j.answer.length>0));
 };
 const a=v.assess,history=v.attempts;
 if(!a||!check(a.pre)||!check(a.post)||!b(a.late)||!Array.isArray(history)||!job(v.client))return false;
 if(!history.every((j,i)=>job(j)&&j.mode==='result'&&(i===0?j.variant===0:j.variant>0)))return false;
 if(!history.length&&(a.post.done||v.client.variant!==0||v.client.mode==='result'))return false;
 if(v.client.mode==='result'&&JSON.stringify(v.client)!==JSON.stringify(history.at(-1)))return false;
 if(!(v.legacy===null||n(v.legacy,4)))return false;
 if(v.sandbox!==null&&(!v.sandbox||v.page!==6||v.sandbox.mode!=='edit'||!validWork('mic',v.sandbox.work)||v.sandbox.last))return false;
 const r=v.replay;
 return r===null||r&&['art','field'].includes(r.id)&&r.lab&&n(r.lab.index,exercises[r.id].length-1)&&validWork(r.id,r.lab.work)&&r.lab.mode==='edit'&&n(r.lab.misses,999999)&&(r.lab.response===null||b(r.lab.response));
}
function checkPage(k){
 const x=data.assess[k],pre=k==='pre',i=x.pos,[question,answers]=surveys[k][i],last=i===4;
 main.innerHTML=taskBanner(pre?'Before you begin':'After the client project',
   `Answer five questions on your own. They carry <strong>no points</strong>. Your first responses will be compared in My results.${pre?' Then compare two Open Mic posters.':''}`)+
 `<section class="checkpoint"><div class="kicker">${pre?'Starting check':'Exit check'} &nbsp; / &nbsp; ${i+1} of 5</div>
 <div class="segments">${domains.map((_,n)=>`<i class="${n<=i?'lit':''}"></i>`).join('')}</div>
 ${pre&&data.assess.late?'<p class="notice-line">We kept your earlier progress. You’ve already seen some of this lesson, so this check will be marked as a late start.</p>':''}
 <fieldset><legend>${question}</legend>${answers.map((a,n)=>option(a,n,x.a[i]===n,'radio','survey')).join('')}</fieldset>
 <div class="check-bottom"><span>${last?'Your answers will be recorded when you submit.':'Submitting locks this answer.'}</span>${button('surveyNext',last?pre?'Submit & compare':'Submit & see results':'Submit answer','primary','arrow')}</div>
 ${rating(k)}</section>`;
}
function submitAnswer(){
 const k=data.page===0?'pre':'post',x=data.assess[k];
 if(x.done)return;
 if(x.a[x.pos]===null)return toast('Select one answer first.');
 if(x.pos<4)x.pos++;
 else{
  x.done=true;
  if(k==='post')data.visitedReport=true;
 }
 show(true);
}


const rememberKey='curioforge.layer-studio.v3';
function original(){
  return {at:null,clip:false,b:0,c:0,hidden:[],pick:'type'};
}
function starting(id){
  if(id==='jazz')return {...original(),pick:'logo'};
  if(id==='field')return {...original(),at:'trophy',clip:true,b:15,pick:'adj'};
  return original();
}
function activity(id){
  return {work:starting(id),mode:'edit',format:'',answer:[],tries:0,first:null,best:null,last:null,miss:[0,0,0,0]};
}
function init(){
  return {version:'LayerStudio-3',assess:{pre:freshCheck(),post:freshCheck(),late:false},client:freshJob(),attempts:[],legacy:null,replay:null,sandbox:null,concepts:freshConcepts(),demoDone:false,walk:walkData(),seen:[],split:37,page:0,diagnostic:{passed:false,tries:0,answer:[],marked:false},
    demo:0,demoPass:[false,false],demoTries:[0,0],demoChoice:[null,null],demoValue:38,
    pre:0,post:0,visitedReport:false,practice:{art:makeExercise('art',0),field:makeExercise('field',0)},
    labs:Object.fromEntries(Object.keys(projects).map(id=>[id,activity(id)]))};
}
function affected(id,s,key){
  if(!s.at||s.hidden.includes('adj')||s.hidden.includes(key)||(s.b===0&&s.c===0))return false;
  if(s.clip)return key===s.at;
  const layers=projects[id].stack;
  return layers.indexOf(key)>=layers.indexOf(s.at);
}
function different(id,s){
  const changed=projects[id].stack.filter(k=>s.hidden.includes(k)||affected(id,s,k));
  return changed.length?changed:['none'];
}
function matches(a,b){return new Set(a).size===a.length&&a.length===b.length&&a.every(k=>b.includes(k))}
function flagsFor(id,s,format,answer){
  const p=projects[id],changed=different(id,s);
  return [s.b===p.amount&&s.c===0&&affected(id,s,p.target),
    s.at===p.target&&s.clip&&p.stack.every(k=>k===p.target||!changed.includes(k)),
    format==='layers'&&s.at!==null,
    matches(answer,changed)];
}
function record(id,lab){
  const passed=flagsFor(id,lab.work,lab.format,lab.answer);
  const result={passed,points:passed.filter(Boolean).length,snapshot:{work:JSON.parse(JSON.stringify(lab.work)),answer:lab.answer.slice(),format:lab.format}};
  lab.last=result;lab.tries++;
  if(lab.first===null)lab.first=result;
  if(lab.best===null||lab.best.points<result.points)lab.best=result;
  passed.forEach((success,i)=>{if(!success)lab.miss[i]++});
  lab.mode='result';
}
function validWork(id,w){
  const keys=projects[id].stack;
  if(!w||!(w.at===null||keys.includes(w.at))||typeof w.clip!=='boolean')return false;
  if(!Number.isInteger(w.b)||Math.abs(w.b)>150||!Number.isInteger(w.c)||Math.abs(w.c)>100)return false;
  if(w.extra!==undefined&&(id!=='field'||typeof w.extra!=='boolean'))return false;
  const legal=[...keys,...(w.at?['adj']:[]),...(w.extra?['spare']:[])];
  if(!legal.includes(w.pick)||(!w.at&&w.clip))return false;
  return Array.isArray(w.hidden)&&w.hidden.length<=legal.length&&w.hidden.every(k=>legal.includes(k))&&new Set(w.hidden).size===w.hidden.length;
}
function validState(v){
  const num=(a,max=999999)=>Number.isInteger(a)&&a>=0&&a<=max;
  const arr=(a,n,f)=>Array.isArray(a)&&a.length===n&&a.every(f);
  const bool=a=>typeof a==='boolean';
  const ans=(x,keys)=>Array.isArray(x)&&x.every(s=>keys.includes(s))&&new Set(x).size===x.length;
  const scored=s=>s===null||(s&&arr(s.passed,4,bool)&&num(s.points,4)&&s.points===s.passed.filter(Boolean).length);
  if(!v||v.version!=='LayerStudio-3'||!validCourse(v)||!validConcepts(v.concepts)||!bool(v.demoDone)||!num(v.page,7)||!demoOrder.includes(v.demo)||!num(v.demoValue,80)||!bool(v.visitedReport)||!num(v.pre,5)||!num(v.post,5))return false;
  const w=v.walk;
  if(!w||!num(w.n,8)||!num(w.high,8)||w.n>w.high||!bool(w.error)||!(w.choice===null||num(w.choice,2))||
    !Number.isInteger(w.b)||Math.abs(w.b)>150||!Number.isInteger(w.c)||w.c< -50||w.c>100||
    !num(v.split,77)||v.split<15||!Array.isArray(v.seen)||v.seen.length>8||!v.seen.every(n=>num(n,7))||new Set(v.seen).size!==v.seen.length)return false;
  if(!v.diagnostic||!bool(v.diagnostic.passed)||!num(v.diagnostic.tries)||!bool(v.diagnostic.marked)||!ans(v.diagnostic.answer,projects.mic.stack))return false;
  if(!arr(v.demoPass,2,bool)||!arr(v.demoTries,2,n=>num(n))||!arr(v.demoChoice,2,n=>n===null||num(n,2)))return false;
  if(!v.practice||!['art','field'].every(id=>{
    const l=v.practice[id];
    return l&&l.mode==='edit'&&num(l.index,exercises[id].length)&&validWork(id,l.work)&&num(l.misses)&&(l.response===null||bool(l.response));
  }))return false;
  return Object.keys(projects).every(id=>{
    const l=v.labs?.[id];
    const validScore=s=>scored(s)&&(!s||(s.snapshot&&validWork(id,s.snapshot.work)&&['layers','flat'].includes(s.snapshot.format)
      &&ans(s.snapshot.answer,[...projects[id].stack,'none'])&&flagsFor(id,s.snapshot.work,s.snapshot.format,s.snapshot.answer).every((flag,i)=>flag===s.passed[i])));
    return l&&validWork(id,l.work)&&['edit','compare','result'].includes(l.mode)&&['','layers','flat'].includes(l.format)&&num(l.tries)
      &&[l.best,l.last,l.first].every(validScore)&&arr(l.miss,4,n=>num(n))&&ans(l.answer,[...projects[id].stack,'none'])
      &&(l.mode!=='result'||l.last!==null)&&(l.tries===0||[l.best,l.last,l.first].every(Boolean));
  });
}
let data=init(),persistent=true;
try{
  const stored=upgrade(JSON.parse(localStorage.getItem(rememberKey)||localStorage.getItem('curioforge.layer-studio.v2')||localStorage.getItem('curioforge.layer-studio.v1.1')));
  if(validState(stored))data=stored;
}catch{persistent=false}
function remember(){
  try{localStorage.setItem(rememberKey,JSON.stringify(data));persistent=true}catch{persistent=false}
  const label=document.getElementById('saveStatus');
  label.textContent=persistent?'Saved on this device':'Use Save & resume';
  label.classList.toggle('volatile',!persistent);
}
function scoresDone(){
  return [data.assess.pre.done&&data.diagnostic.passed,data.demoDone&&data.demoPass[1]&&data.walk.high===8,...['art','field'].map(id=>data.practice[id].index===exercises[id].length&&data.labs[id].best?.points===4),masteredAttempt()>=0,data.visitedReport&&data.assess.post.done&&data.attempts.length>0,false,conceptCount()===3];
}
function labNow(){
 if(data.page===1)return demoLab();
 if(data.page===4)return data.client;
 if(data.page===6&&data.sandbox)return data.sandbox;
 const id=pathIds[data.page];return activeExercise(id)||data.labs[id];
}
function firstIssue(lab){return [2,1,0,3].find(i=>!lab.last.passed[i])}

const $=id=>document.getElementById(id);
const main=$('workspace'), modal=$('dialog');
const vectors={
  folder:'M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 10h18',
  help:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0 M9 9a3 3 0 1 1 4.6 2.5Q12 12.5 12 14 M12 17h.01',
  target:'M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l8-8 M16 4v4h4',
  clock:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0 M12 6v6l4 2',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0 M15 15l6 6 M7 10h6 M10 7v6',
  arrow:'M4 12h15 M13 5l7 7-7 7',back:'M20 12H5 M11 5l-7 7 7 7',down:'M12 4v16 M5 13l7 7 7-7',up:'M12 20V4 M5 11l7-7 7 7',
  check:'M4 12l5 5L20 6',tick:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M7 12l3 3 7-7',
  alert:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M12 7v6 M12 17h.01',cross:'M5 5l14 14 M19 5 5 19',
  layers:'M12 3 2 8l10 5 10-5Z M2 12l10 5 10-5 M2 16l10 5 10-5',
  reset:'M3 4v6h6 M3 10a9 9 0 1 1 2 8',undo:'M9 4 3 10l6 6 M3 10h11a6 6 0 0 1 6 6v3',
  eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  hide:'M3 3l18 18 M10 5a11 11 0 0 1 12 7l-3 4 M5 7q-2 2-3 5s4 7 10 7q2 0 4-1 M9 10a3 3 0 0 0 4 5',
  clip:'M6 3v9a3 3 0 0 0 3 3h11 M15 10l5 5-5 5',plus:'M4 12h16 M12 4v16',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1 1 M18 18l1 1 M5 19l1-1 M18 6l1-1',
  compare:'M3 5h18v14H3Z M12 2v20 M7 9h1 M7 12h1 M7 15h1',
  save:'M4 3h13l4 4v14H3V3Z M8 3v6h8V3 M7 21v-8h10v8',
  trash:'M3 6h18 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7',
  print:'M6 9V3h12v6 M6 17H3V9h18v8h-3 M6 14h12v7H6Z'
};
function icon(key){
 return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+vectors[key]+'"/></svg>';
}

function button(a,label,cls='primary',sym='',attrs=''){
  return '<button class="'+cls+'" data-do="'+a+'" '+attrs+'>'+label+(sym?icon(sym):'')+'</button>';
}
function tool(a,label,sym,attrs=''){
 return button(a,'','icon-btn',sym,'title="'+label+'" aria-label="'+label+'" '+attrs);
}
function announce(s){$('announce').textContent=s}
let noticeTimer;
function toast(s){
  $('notice').textContent=s;$('notice').hidden=false;
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').hidden=true,4300);
}

let home=true;
function destination(i){
 if(i!==0&&!data.assess.pre.done)return 0;
 if(i===5&&!data.attempts.length)i=4;
 if([1,2,3,4,6].includes(i)&&conceptCount()<3&&!(i===6&&data.sandbox))return 7;
 return i;
}
const gated=i=>destination(i)!==i;
const doneCount=()=>sequence.filter(i=>scoresDone()[i]).length;
function walkData(n=0){return {n,high:n,b:0,c:0,choice:null,error:false}}
function upgrade(v){
 if(!v||typeof v!=='object')return v;
 const a=older(v);
 if(a.version!=='LayerStudio-2')return a;
 if(!a.walk)a.walk=walkData(a.demoDone&&a.demoPass?.[1]?8:({2:3,3:4,4:6,5:7,6:8}[a.demo]||0));
 if(!a.seen){
  const old=[];
  if(a.diagnostic?.tries||a.diagnostic?.answer?.length)old.push(0);
  if(a.concepts?.clips?.some(c=>c.tries||c.seconds))old.push(7);
  if(a.walk.high)old.push(1);
  for(const i of [2,3,4,6]){
   const id=pathIds[i],l=a.labs?.[id],d=a.practice?.[id];
   if(l?.tries||d?.index||d?.misses||d?.response||l?.mode==='compare'||l?.work&&JSON.stringify(l.work)!==JSON.stringify(starting(id)))old.push(i);
  }
  if(a.page!==0||old.length)old.push(a.page);
  a.seen=[...new Set(old)];
 }
 if(!a.labs?.jazz?.best)a.visitedReport=false;
 if(a.walk?.high===8&&a.demoPass?.[1])a.demoDone=true;
 if(a.split===undefined)a.split=37;
 if(!a.labs?.jazz||!a.practice)return a;
 if(a.practice.field?.index===2)a.practice.field=makeExercise('field',2);
 a.legacy=a.labs.jazz.best?.points??null;a.labs.jazz=activity('jazz');
 a.version='LayerStudio-3';a.visitedReport=false;
 a.client=freshJob();a.attempts=[];a.replay=a.sandbox=null;
 a.assess={pre:freshCheck(),post:freshCheck(),late:!!(a.seen.length||a.diagnostic?.tries)};
 a.page=0;
 return a;
}
function nav(){
 const n=doneCount();
 $('meter').innerHTML=`<div class="progress-line">Course progress <b>${n} / 7 complete</b></div><div class="progress" role="progressbar" aria-label="Completed sections" aria-valuemin="0" aria-valuemax="7" aria-valuenow="${n}"><i style="width:${100*n/7}%"></i></div>`;
}
function welcome(){
 home=true;player?.pause();stopLesson();closeMenus();if(modal.open)modal.close();
 document.body.classList.remove('on-artboard');document.body.classList.add('at-home');
 $('appMenu').replaceChildren();$('resetProject').disabled=true;
 const started=data.seen.length>0,phase=data.page===4?' · Part '+'ABCD'[data.client.phase]:data.page===1?` · ${data.walk.n===8?'Demo complete':'Step '+(data.walk.n+1)+' of 8'}`:data.page===7?' · '+lessonNames[data.concepts.part]+' · '+timeLabel(currentClip().seconds):'';
 main.className='welcome';
 main.innerHTML=`<div class="welcome-wrap"><section class="hero">
 <div class="intro-copy"><div class="kicker">Welcome to Layer Logic Studio</div>
 <h1>Fix the Subject,<br><span>Not the Background</span></h1>
 <div class="hero-meta"><span>${icon('clock')}60 min · 3 min welcome</span><span>${icon('layers')}7 sections</span><span>No Photoshop required</span></div>
 <div class="goal-copy"><h2>Your goal</h2><p>Use a clipped Brightness/Contrast adjustment to brighten one subject while keeping the rest of the poster unchanged.</p></div>
 <div class="goals"><h2>Success criteria <small>Client project &nbsp;·&nbsp; 100 points</small></h2>
 <ul><li>${icon('sun')}Brighten just the requested subject.</li><li>${icon('clip')}Keep the background and other artwork unchanged.</li>
 <li>${icon('layers')}Preserve the editable adjustment for delivery.</li><li>${icon('compare')}Revise the same adjustment and verify your work.</li></ul>
 <p>Earn 90/100 or more and meet all four requirements in one attempt. Finish all seven sections for course mastery.</p></div>
 <div class="start-actions">${button('begin',started?'Resume '+steps[data.page]:'Start course','primary','arrow')}${button('load','Load progress','file-btn','folder')}</div>
 ${started?`<p class="saved-caption">${doneCount()} of 7 sections complete${phase}</p>`:''}
 </div><div class="hero-print">
 <div class="prints"><canvas width="640" height="840" id="backPrint" aria-hidden="true"></canvas>
 <canvas width="640" height="840" id="frontPrint" role="img" aria-label="Open Mic poster"></canvas></div>
 <button class="preview" data-do="preview" aria-pressed="true" aria-label="Preview microphone brightness">${icon('eye')}Microphone <b id="amount">+60</b><i></i></button>
 <p>Toggle the edit. Watch the microphone and curtain.</p></div></section>
 <section class="tips">${[
 ['save','Save &amp; pause',persistent?'Your browser saves automatically. Choose <b>Save &amp; resume → Pause lesson</b> to stop.':'Automatic saving is unavailable. Choose <b>Save &amp; resume → Save progress file</b> before leaving.'],
 ['folder','Pick up where you left off','Choose <b>Resume</b> in this browser. To switch devices, save a progress file first, then choose <b>Load progress</b>.'],
 ['reset','Start again','Choose <b>Save &amp; resume → Start a fresh session</b> to clear this browser’s work. Save a progress file first to keep it.']
 ].map(([sym,title,body])=>`<div>${icon(sym)}<div><h2>${title}</h2><p>${body}</p></div></div>`).join('')}</section></div>`;
 paint($('backPrint'),'jazz',{...original(),at:'sax',clip:true,b:25});preview(true);
 main.focus({preventScroll:true});window.scrollTo(0,0);
}
function preview(on){
 main.querySelector('.preview').setAttribute('aria-pressed',on);$('amount').textContent=on?'+60':'0';
 paint($('frontPrint'),'mic',on?{...original(),at:'mic',clip:true,b:60}:original());
 $('frontPrint').setAttribute('aria-label',on?'Open Mic with a brighter microphone and unchanged curtain':'Original Open Mic poster');
}
function go(i){
 if(!Number.isInteger(i)||i<0||i>7)return;
 if(modal.open)modal.close();
 const dest=destination(i);
 if(dest!==i){
   i=dest;if(i===7)data.concepts.part=nextConcept();
   toast('Complete '+(i===0&&!data.assess.pre.done?'the starting check':steps[i])+' first.');
 }
 if(data.replay&&pathIds[i]!==data.replay.id){clearHistory(data.replay.id);data.replay=null;desktop.key=''}
 if(data.sandbox&&i!==6){clearHistory('mic');data.sandbox=null;desktop.key=''}
 if(i!==data.page&&(data.page===1||i===1))clearHistory('mic');
 data.page=i;if(i===5&&data.assess.post.done)data.visitedReport=true;
 show(true);
}
function show(top=false){
 for(const el of main.querySelectorAll('[data-scroll]'))scrolls.set(el.dataset.scroll,el.scrollTop);
 stopLesson();closeMenus();home=false;
 document.body.classList.remove('at-home','on-artboard');
 if(!data.seen.includes(data.page))data.seen.push(data.page);
 remember();
 if(data.page===0)data.assess.pre.done?spot():checkPage('pre');
 else if(data.page===7)conceptScreen();
 else if(data.page===1)model();
 else if(data.page===5)data.assess.post.done?report():checkPage('post');
 else if(data.page===4)clientScreen();
 else{
  const id=currentId(),l=labNow();
  if(l.mode==='edit')editor(id,l);else if(l.mode==='compare')comparison(id,l);else result(id,l);
 }
 if(data.page===7){main.className='concept-view';buildMenuBar()}else finishWorkspace();
 activateShell();nav();
 if(data.page===7)mountVideo();
 if(top){main.focus({preventScroll:true});window.scrollTo(0,0)}
 if(data.page===1)highlight();
}
const sectionBrief=['Compare the two Open Mic posters. Identify every part that got brighter.','Follow the gold outline in the workspace. Complete each action to reveal the next step.','Complete three exercises. Then edit the Art Show poster independently.','Repair three practice edits. Then fix a misplaced adjustment on a full poster.','Inspect ten layers, submit a proof, respond to a revision and deliver an editable copy. Earn 90 points and meet all four critical requirements on one attempt.','Take the exit check and review your submissions, progress and next steps.','','Use the videos or study notes. Each check unlocks the next concept.'];
function detailsFor(i){
 const a=data.diagnostic,w=data.walk,j=data.client,seen=data.seen.includes(i);
 const row=(label,done,doing=false,miss=false)=>[label,done?'Complete':miss?'Try again':doing?'In progress':'To do'];
 if(i===0)return [row('Starting check · '+data.assess.pre.a.filter(x=>x!==null).length+'/5',data.assess.pre.done,seen),row('Select the areas that got brighter',a.passed||a.answer.length>0,seen),row('Check your comparison',a.passed,false,a.marked&&!a.passed)];
 if(i===7)return lessonNames.map((t,k)=>{
   const c=data.concepts.clips[k];return row(t+' · check '+(k+1),c.mode==='pass',c.seconds>0||c.mode==='ask'||seen&&data.concepts.part===k,c.mode==='miss');
 });
 if(i===1)return guide.map(([name],k)=>row(name,k<w.high,seen&&w.n===k,k===4&&w.n===4&&w.error));
 if(i===4)return [...areas.map((t,k)=>row(t+' · '+partPoints[k]+' points',j.phase>k||j.mode==='result',seen&&j.phase===k)),row('Meet all four requirements and earn 90+',masteredAttempt()>=0,false,data.assess.post.done&&j.mode==='result')];
 if(i===5)return [row('Submit the client project',!!data.attempts.length),row('Exit check · '+data.assess.post.a.filter(x=>x!==null).length+'/5',data.assess.post.done,seen),row('Review results and next steps',data.visitedReport)];
 const id=pathIds[i],l=data.labs[id],d=data.practice[id];
 const parts=(exercises[id]||[]).map((part,k)=>row(part.title,k<d.index||k===d.index&&d.response===true,seen&&k===d.index,k===d.index&&d.response===false));
 const started=!activeExercise(id)&&seen;
 const scored=l.best?.points===4?l.best:l.mode==='result'?l.last:null;
 const edited=l.mode==='compare';
 for(const [k,t] of ['Match the requested settings','Limit the effect to the subject','Choose an editable copy','Compare both posters and submit'].entries()){
   const item=row(t,scored?.passed[k],started&&(k<2||edited),scored&&!scored.passed[k]);
   if(started&&!scored&&k<2&&(edited||l.work.at&&(k===0?l.work.b!==0:l.work.clip)))item[1]='Edited';
   if(!scored&&k===2&&edited)item[1]='Answered';
   parts.push(item);
 }
 return parts;
}
function statusFor(i){
 if(scoresDone()[i])return 'Complete';
 if(gated(i))return 'Locked';
 if(i===4&&data.client.mode==='result')return data.assess.post.done?'Needs review':'Submitted';
 if(data.labs[pathIds[i]]?.mode==='result'&&i!==1)return 'Needs review';
 return data.seen.includes(i)||detailsFor(i).some(a=>a[1]!=='To do')?'In progress':'Not started';
}
function openJourney(){
 const n=doneCount(),sel=sequence.includes(data.page)?data.page:5;
 openDialog('Course sections',`<div class="map-meter"><b>${n} / 7 complete</b><div class="progress"><i style="width:${100*n/7}%"></i></div>About 60 min</div>
 <div class="section-map"><div class="section-index">${sequence.map((i,k)=>{
  const s=statusFor(i);
  return `<button class="map-link ${s==='Complete'?'met':''}" data-do="inspect" data-part="${i}" aria-pressed="${sel===i}" aria-controls="mapDetails"><span class="badge">${s==='Complete'?icon('check'):k+1}</span><span><b>${steps[i]}</b><small>${s}${data.seen.length&&data.page===i?' · Current':''}</small></span><span class="duration">${lengthMinutes[i]} min</span></button>`;
 }).join('')}</div><div id="mapDetails" aria-live="polite"></div></div>
 <div class="map-footer">${button('welcome','Welcome screen','text-link','back')}${button('close','Close','secondary')}</div>`);
 modal.classList.add('map-dialog');inspectPart(sel);
}
function inspectPart(i){
 const status=statusFor(i),locked=gated(i),best=i===2||i===3?data.labs[pathIds[i]].best:null;
 const dest=locked?destination(i):i===4&&data.client.mode==='result'?5:i;
 const action=locked?'Continue '+steps[dest]:dest===5?(data.assess.post.done?'View results':'Continue exit check'):status==='Complete'?'Review section':status==='Needs review'?'Review feedback':status==='In progress'?'Resume section':'Start section';
 modal.querySelectorAll('.map-link').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.part===i));
 $('mapDetails').innerHTML=`<div class="map-status">Section ${sequence.indexOf(i)+1} · ${status}</div><h3>${steps[i]}</h3><p>${sectionBrief[i]}</p>
 <ol>${detailsFor(i).map(([t,s],k)=>{
 const done=s==='Complete',body=`<span class="badge">${done?icon('check'):k+1}</span><span>${t}</span><small>${s}</small>`;
 return `<li class="${done?'met':s!=='To do'?'partial':''}">${i===7&&!locked&&k<=nextConcept()?button('chapter',body,'jump-chapter','',`data-part="${k}"`):'<div>'+body+'</div>'}</li>`;
 }).join('')}</ol>
 ${locked?'<p class="map-info">Continue with '+steps[dest]+' to unlock this section.</p>':i===4?'<p class="map-info">'+(data.assess.post.done?data.attempts.length+' submission(s) saved. Open My results for details.':'Scores appear after the exit check.')+'</p>':best?`<p class="map-info">Best attempt <b>${scoreText(pathIds[i],best.points)}</b>${best.points<4?' · Meet all four checks together.':''}</p>`:i>=2&&i<=4?'<p class="map-info">You’ll see all four scores after submitting your comparison.</p>':''}
 ${button('mapGo',action,'primary wide','arrow',`data-page="${dest}"`)}
 ${i===1&&data.walk.high&&!locked?button('replay','Replay guided demo','secondary wide','reset'):''}`;
 if(innerWidth<700)$('mapDetails').scrollIntoView({block:'nearest'});
}


function intro(title,sub){return taskBanner(title,sub)}
function imageTag(label,ref){
 return '<canvas class="art" width="640" height="840" id="'+ref+'" role="img" aria-label="'+label+'"></canvas>';
}
function posterPair(id){
 const fig=(label,ref)=>'<figure class="poster"><figcaption><span>'+label+'</span>'+tool('zoom','Enlarge '+label,'zoom','data-ref="'+ref+'"')+'</figcaption>'+imageTag(projects[id].name+' poster, '+label,ref)+'</figure>';
 return '<div class="stage pair">'+fig('Original','before')+fig(data.page===0?'Edited':'Your edit','after')+'</div>';
}
function option(s,value,checked,type='checkbox',group='answer'){
 return '<label class="opt"><input type="'+type+'" name="'+group+'" value="'+value+'" '+(checked?'checked':'')+'><span>'+s+'</span></label>';
}
function choices(keys,answers){
 return '<fieldset><legend class="sr">Choose every detail that changed</legend><div class="options">'+keys.map(k=>option(k==='none'?'No change':names[k],k,answers.includes(k))).join('')+'</div></fieldset>';
}
function feedback(ok,heading,body){
 return '<div class="feedback '+(ok?'':'needs')+'" role="status"><h3>'+heading+'</h3>'+body+'</div>';
}
function rating(key){
 return '<details class="optional"><summary>Confidence check · optional</summary><div>How sure are you that you can brighten one object on your own?</div><div class="options-row">'+[1,2,3,4,5].map(n=>button('rating',n,'rating','','data-key="'+key+'" data-value="'+n+'" aria-pressed="'+(data[key]===n)+'"')).join('')+'</div><div class="mini">1 = unsure &nbsp; · &nbsp; 5 = very sure</div></details>';
}
function spot(){
  const q=data.diagnostic;
  let msg='';
  if(q.marked){
    const note=!q.answer.includes('curtain')?'Check the dark folds at the edges of the curtain. Compare the two versions again.':!q.answer.includes('mic')?'Check the metal grille on the microphone. Look at its highlights in each poster.':'Compare the cream lettering at the top. Select only the parts that got brighter.';
    msg=q.passed?feedback(true,'1/1 · Both changes spotted','The microphone and curtain both got brighter. The title stayed the same. Next, see why the curtain changed.'):feedback(false,'0/1 · Look again',note);
  }
  const prompt=q.passed?'You found both changes. Choose <strong>Learn the concepts</strong> to see how to protect the curtain.':'Compare the two Open Mic posters. Select <strong>every part that got brighter</strong>, including accidental changes. Then choose <strong>'+(q.tries?'Check again':'Check answer')+'</strong>.';
  main.innerHTML=intro('Spot the change',prompt)+
  '<div class="work-grid">'+posterPair('mic')+'<div class="card question"><div class="eyebrow">'+icon('eye')+'Quick check</div><div class="quiz-copy"><h2>Which parts got brighter?</h2><p class="muted">The client wanted only the microphone brighter. Check each area carefully.</p></div>'+
  choices(['mic','curtain','type'],q.answer)+msg+
  (q.passed?button('go','Learn the concepts','primary wide','arrow','data-page="7"'):button('diagnose',q.tries?'Check again':'Check answer','primary wide','arrow'))+''+'</div></div>';
  paint($('before'),'mic',original());
  paint($('after'),'mic',{...original(),at:'mic',b:52});
  if(q.passed)main.querySelectorAll('input[name=answer]').forEach(x=>x.disabled=true);
}
function diagnose(){
 const q=data.diagnostic;
 if(!q.answer.length)return toast('Select the parts you think got brighter.');
 q.passed=matches(q.answer,['curtain','mic']);q.marked=true;q.tries++;show();
 focusFeedback();
}
function focusFeedback(){
 const el=main.querySelector('.feedback');
 if(!el)return;
 el.tabIndex=-1;el.focus({preventScroll:true});
 const next=el.nextElementSibling;
 const action=next?.matches('.bar,button')?next:el;
 el.scrollIntoView({block:'nearest'});
 if(action.getBoundingClientRect().bottom>window.innerHeight-10)action.scrollIntoView({block:'end'});
}
function passiveLayer(id,k,s){
 const adj=k==='adj';
 return '<div class="layer '+(s.pick===k?'chosen':'')+'">'+icon(s.hidden.includes(k)?'hide':'eye')+
 (adj?(s.clip?icon('clip'):'')+icon('sun'):'<canvas width="64" height="60" class="thumb" data-thumb="'+k+'" aria-hidden="true"></canvas>')+
 '<b>'+names[k]+'</b>'+(adj?' <span class="mini">+'+s.b+'</span>':'')+'</div>';
}
function layerOrder(id,s){
 const stack=projects[id].stack.slice();
 if(s.at)stack.splice(stack.indexOf(s.at),0,'adj');
 if(s.extra)stack.unshift('spare');
 return stack;
}
function thumbs(id){main.querySelectorAll('[data-thumb]').forEach(c=>thumbnail(c,id,c.dataset.thumb))}

const guide=[
 ['Select the microphone','In <strong>Layers</strong>, select the <strong>Microphone</strong> row. Our next adjustment will go directly above the subject.','[data-layer=mic] .pick'],
 ['Open Adjustments','Open <strong>Adjustments</strong> beside Properties. Or choose the <strong>half-filled circle</strong> below Layers to use its menu.','[data-cmd=tab][data-name=Adjustments]'],
 ['Add a brightness adjustment','Choose the <strong>Brightness/Contrast</strong> sun in Adjustments or the same command from the half-filled circle at the bottom of Layers.','.adj-cell:enabled'],
 ['Set the brightness','In <strong>Properties</strong>, set Brightness to <strong>30</strong>. Leave Contrast at <strong>0</strong>. Choose <strong>Check values</strong> or press Enter.','#bNumber'],
 ['Predict the clipping target','The microphone and curtain both got brighter. Which layer should be directly below the clipped adjustment if only the microphone should brighten?','#predictOptions'],
 ['Create a clipping mask','Choose <strong>Create Clipping Mask</strong> from the Layer menu or by right-clicking Brightness/Contrast. You can also hold <strong>Alt</strong> (Mac Option) and click the boundary beneath this row.','[data-layer=adj]'],
 ['Hide the adjustment','The bent arrow points to Microphone. Click the <strong>eye</strong> on the Brightness/Contrast row to hide the effect. Watch the microphone.','[data-do=visibility][data-key=adj]'],
 ['Restore the adjustment','Click the <strong>empty eye box</strong> on that same row to restore the edit. Look at the curtain as you switch the effect back on.','[data-do=visibility][data-key=adj]']
];
function demoState(){return {...original(),at:'mic',pick:'adj',clip:true,b:30}}
function demoLab(){
 const {n,b,c}=data.walk;
 return {mode:'edit',work:{...original(),pick:n===0?'type':n<=2?'mic':'adj',at:n>=3?'mic':null,b:n===3?b:n>=4?30:0,c:n===3?c:0,clip:n>=6,hidden:n===7?['adj']:[]}};
}
function walkNext(delta=1){
 const w=data.walk;
 w.error=false;w.choice=null;w.n=Math.max(0,Math.min(8,w.n+delta));
 if(w.n===3&&delta===1)w.c=w.b=0;
 w.high=Math.max(w.high,w.n);
 if(w.n===8){data.demoDone=true;data.demoPass[1]=true}
 show(true);announce(w.n===8?'Open Mic complete. Start Art Show.':`Step ${w.n+1}. ${guide[w.n][0]}`);
}
function walkNote(t){
 if($('walkNote')){$('walkNote').textContent=t;$('walkNote').hidden=false}
 announce(t);
}
function walkCheck(){
 const w=data.walk;
 if(w.n===3){
  if(!$('bNumber').value||!$('cNumber').value||w.b!==30||w.c!==0){
    walkNote('Set Brightness to +30 and Contrast to 0. Then check your values again.');highlight();return;
  }
 }else if(w.n===4){
  if(w.choice===null)return walkNote('Choose the layer you want to brighten.');
  data.demoTries[1]++;data.demoChoice[1]=w.choice;
  if(w.choice!==2){w.error=true;remember();walkNote('Try again. Pick the layer containing the subject. The curtain should keep its original brightness.');highlight();return}
  data.demoPass[1]=true;
 }else return;
 walkNext();
}
function model(){
 const w=data.walk,n=w.n,last=n===8;
 Object.assign(desktop,{tab:n===2?'Adjustments':'Properties',panels:true,layers:true});
 Object.assign(deskState,{props:false,layers:false,single:false,presets:true,list:false});
 editor('mic',demoLab());
 const task=$('assignment');
 task.querySelector('.brief-label').innerHTML=`<b>${last?'Demo complete':'Guided demo'}</b><span>Open Mic · ${last?'8 of 8':`Step ${n+1} of 8`}</span>`;
 task.querySelector('h1').textContent=last?'Only the microphone changed':guide[n][0];
 task.querySelector('p').innerHTML=last?'The curtain and lettering stayed the same. A <strong>layered project</strong> keeps this adjustment editable. A flat image combines the effect and artwork. Try the next poster without highlights.':guide[n][1];
 const quiz=n===4?`<fieldset id="predictOptions"><legend class="sr">Select the clipping target</legend>${['Curtain','Lettering','Microphone'].map((s,k)=>option(s,k,w.choice===k,'radio','prediction')).join('')}</fieldset>`:'';
 const cta=last?button('go','Start Art Show','primary','arrow','data-page="2"'):n===3||n===4?button('walkCheck',n===3?'Check values':'Check answer','primary','check'):'';
 $('primaryTask').innerHTML=quiz+`<div id="walkNote" role="status" ${w.error?'':'hidden'}>${w.error?'Try again. Which layer contains the subject?':''}</div>`+cta;
 task.insertAdjacentHTML('beforeend',`<div class="walk-actions">${n?button('walkBack','Back one step','small-back','back'):''}${last?button('replay','Replay demo','','reset'):button('locate','Show me where','','target')}</div>`);
 main.querySelectorAll('.selectable').forEach(el=>el.draggable=false);
}
function highlight(focus=false){
 if(home||data.page!==1)return;
 document.querySelectorAll('.guide-glow').forEach(e=>e.classList.remove('guide-glow'));
 const w=data.walk,n=w.n;
 if(n>=8)return;
 let sel=guide[n][2];
 if(n===3&&w.b===30)sel=w.c?'#cNumber':'[data-do=walkCheck]';
 if(n===4&&w.choice!==null&&!w.error)sel='[data-do=walkCheck]';
 if(n===2&&menuLayer.querySelector('[data-cmd=add]:enabled'))sel='#menuLayer [data-cmd=add]:enabled';
 if(n===5&&menuLayer.querySelector('[data-cmd=clip]:enabled'))sel='#menuLayer [data-cmd=clip]:enabled';
 const target=document.querySelector(sel);if(!target)return;
 target.classList.add('guide-glow');
 if(focus)(target.matches('button,input')?target:target.querySelector('.pick,input'))?.focus({preventScroll:true});
 keepVisible(target,target.closest('.layer-scroll,.property-content'));
 if(focus||target.closest('#menuLayer'))target.scrollIntoView({block:'nearest',inline:'nearest'});
}
function walkCommand(cmd,d={}){
 if(home||data.page!==1)return false;
 const n=data.walk.n;
 if(['journey','help','rubric','shortcuts','directions','print','report','progress','load','tool','railWide','optionsToggle','toolsToggle','zoomIn','zoomOut','fit','actual','doubleZoom','resetPanels','openMenu','submenu','psMenu'].includes(cmd))return false;
 closeMenus();
 if((n===1||n===2)&&cmd==='adjustMenu'){
   if(n===1)walkNext();
   putMenu('new',main.querySelector('[data-cmd=adjustMenu]'));return true;
 }
 if(n===5&&cmd==='pickLayer'&&d.key==='adj'){highlight(true);return true}
 if(cmd==='reset'){
   openDialog('Restart Open Mic?','<p>Return to the first step of the guided demo. Completed work and scores stay saved.</p><div class="modal-actions">'+button('close','Cancel','secondary')+button('replay','Restart demo')+'</div>');return true
 }
 if((n===0&&cmd==='pickLayer'&&d.key==='mic')||
    (n===1&&(cmd==='tab'&&d.name==='Adjustments'||cmd==='panelWindow'&&d.name==='adj'))||
    n===2&&cmd==='add'||n===5&&cmd==='clip'||
    [6,7].includes(n)&&cmd==='visibility'&&(!d.key||d.key==='adj')){
    walkNext();return true;
 }
 if(n===5&&cmd==='layerContext'&&d.key==='adj'){openLayerContext(main.querySelector('[data-layer=adj]'));return true}
 walkNote(n>=8?'Choose Start Art Show or Replay demo.':'Follow the gold outline. Choose “Show me where” to find the current control.');
 highlight();return true;
}
function saveProject(){
 if(data.page===1)return highlight(true);
 if(data.page===4)return advanceJob();
 if(data.sandbox)return go(7);
 const l=labNow(),id=currentId();
 const lines={art:'The art club may ask you to dim the brush tomorrow.',field:'The coach may want to change the runner’s brightness tomorrow.',mic:'The club may ask you to adjust the microphone again tomorrow.'};
 const options=[['layers','Layered PSD','Keep the adjustment and artwork on separate layers.'],['flat','Flattened JPEG','Combine everything into one image.']];
 if(id==='art')options.reverse();
 openDialog('Which copy keeps the edit adjustable?',`<div class="format-tag">${projects[id].name} · Knowledge check 3 of 4</div><p>${lines[id]} Which copy lets you reopen the <b>same Brightness slider</b>?</p>
 <fieldset class="format-options"><legend class="sr">Choose one copy</legend>${options.map(([v,t,s])=>`<label class="format-card"><input type="radio" name="format" value="${v}" ${l.format===v?'checked':''}><span><b>${t}</b><small>${s}</small></span></label>`).join('')}</fieldset>
 <p class="sim-note">This is a simulated choice. No image file will be saved to your device.</p>
 <div id="formatError" role="status"></div><div class="modal-actions">${button('close','Back to edit','secondary')}${button('compare','Check answer','primary','arrow')}</div>`);
}
function saveCopy(){
 const choice=modal.querySelector('[name=format]:checked'),note=$('formatError');
 if(!choice){note.textContent='Select one answer before continuing.';return}
 const l=labNow();
 if(!note.classList.contains('correct')){
   if(choice.value==='flat'){note.textContent='Try again. A flat image combines the effect with the artwork. Which option keeps them separate?';return}
   note.textContent='Correct. A layered project preserves the controls. Check that your edit has a separate adjustment layer.';
   note.className='correct';modal.querySelector('[data-do=compare]').innerHTML='Compare posters'+icon('arrow');
   modal.querySelectorAll('[name=format]').forEach(e=>e.disabled=true);return;
 }
 l.format=choice.value;l.mode='compare';l.answer=[];modal.close();show(true);
}


const journal=Object.fromEntries(Object.keys(projects).map(id=>[id,{past:[],future:[]}]));
let showOriginal=false;
let slidingKey='';
function clearHistory(id){journal[id]={past:[],future:[]};slidingKey=''}
function range(id,label,value,min=-100,max=100){
  return '<div class="range"><label for="'+id+'Slider">'+label+'</label><input type="range" id="'+id+'Slider" data-value-key="'+id+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'"><input type="number" id="'+id+'Number" aria-label="'+label+' value" data-value-key="'+id+'" min="'+min+'" max="'+max+'" step="1" value="'+value+'"></div>';
}
function summary(id){
 return {
  art:'Brighten only the <strong>paintbrush</strong> using a clipped adjustment. Set Brightness to <strong>+20</strong> and Contrast to <strong>0</strong>. Choose a copy you can revise later.',
  field:'The trophy is brighter by mistake. Repair the clip so only the <strong>runner</strong> brightens. Use Brightness <strong>+15</strong> and Contrast <strong>0</strong>. Keep the edit reversible.',

  mic:'Brighten only the <strong>microphone</strong> with a clipped adjustment. Use Brightness <strong>+30</strong> and Contrast <strong>0</strong>. Keep all layers editable.'
 }[id];
}

function historyPanel(id){
 const {past,future}=journal[id];
 const actions=['Open poster',...past.map(m=>m.label),...future.slice().reverse().map(m=>m.label)];
 return '<div class="history-list">'+actions.map((txt,i)=>'<button data-cmd="history" data-index="'+i+'" aria-pressed="'+(past.length===i)+'">'+icon(i===0?'folder':'history')+txt+'</button>').join('')+'</div>';
}
function projectAction(id,l,drill){
 if(id==='jazz')return clientActions(l);
 if(data.sandbox)return labActions(l);
 if(data.replay&&drill?.response===true)return button('go','Return to results','primary','arrow','data-page="5"');
 if(!drill)return button('saveProject','Check editability','primary','arrow');
 if(l.response!==true)return button('checkDrill',l.response===false?'Check again':'Check work','primary','check');
 const last=l.index===exercises[id].length-1;
 return button('nextDrill',last?'Open '+projects[id].name:'Next exercise','primary','arrow');
}
function editor(id,l){
 const s=l.work,p=projects[id],drill=activeExercise(id);
 showOriginal=false;
 const heading=data.sandbox?'Try it · '+lessonNames[data.concepts.part]:id==='jazz'?areas[l.phase]:drill?exercises[id][l.index].title:id==='mic'?'Bonus · Open Mic':p.name;
 const ready=drill?.response===true;
 const next=drill&&l.index===exercises[id].length-1?'Choose <strong>Open '+p.name+'</strong> to apply the skills you practiced to a full poster.':'Choose <strong>Next exercise</strong> to continue with a fresh copy of the poster.';
 const summaryText=data.sandbox?methodsCopy(data.concepts.part):id==='jazz'?clientBrief(l):data.replay&&ready?'You met the goal. Your earlier results are saved.':ready?next:drill?exercises[id][l.index].brief:summary(id);
 const action=projectAction(id,l,drill);
 const panels=panelSet(id,s);
 const dock=panels?'<div class="panel dock">'+panels+'</div>':'';
 const feedbackPanel=drill?exerciseGuide(id,l):'';
 main.innerHTML=taskBanner(heading,summaryText,action)+feedbackPanel+
  '<div class="stage-main"><div class="stage"><div class="stage-head"><span id="previewTitle">'+p.name+' · Your edit</span><div class="tools">'+button('original','Original','','compare','aria-pressed="false"')+tool('zoom','Enlarge poster','zoom','data-ref="editing"')+'</div></div><div class="single-wrap">'+imageTag('Live '+p.name+' poster','editing')+'</div></div>'+dock+'</div>';
 thumbs(id);paint($('editing'),id,s);
 const current=main.querySelector('.history-list [aria-pressed=true]');
 if(current)current.parentNode.scrollTop=current.offsetTop-current.parentNode.offsetTop-current.parentNode.clientHeight/2;
}
function snap(id,label){
 const h=journal[id];
 h.past.push({work:structuredCopy(labNow().work),label});h.future.length=0;
 if(h.past.length>60)h.past.shift();
}
function structuredCopy(a){return JSON.parse(JSON.stringify(a))}
function invalidate(l){
 l.answer=[];
 if('response' in l)l.response=null;
}
function mutate(fn,focus,label='Edit layer'){
 if(data.page===1)return;
 const id=pathIds[data.page],lab=labNow();
 const before=evidenceKey(lab.work);
 snap(id,label);fn(lab.work);invalidate(lab);
 if(id==='jazz'&&lab.phase===3&&evidenceKey(lab.work)!==before)lab.checked=0;
 slidingKey='';show();
 if(focus){const el=main.querySelector(focus);el?.focus({preventScroll:true});keepVisible(el?.closest?.('.layer'),main.querySelector('.layer-scroll'))}
 announce(label);
}
function navigateHistory(index){
 const id=pathIds[data.page],h=journal[id],l=labNow();
 if(index<0||index>h.past.length+h.future.length||index===h.past.length)return;
 while(h.past.length!==index){
  const back=index<h.past.length,src=back?h.past:h.future,dest=back?h.future:h.past;
  const item=src.pop();dest.push({work:structuredCopy(l.work),label:item.label});l.work=item.work;
 }
 if(id==='jazz'&&l.phase===3)l.checked=0;
 if(id==='jazz'&&l.phase===0)l.concealed=[];
 invalidate(l);show();announce('History restored');
}
function moveAdjustment(delta,target){
 const id=pathIds[data.page],order=projects[id].stack,s=labNow().work;
 const place=target||order[order.indexOf(s.at)+delta];
 if(!order.includes(place)||!s.at||s.at===place)return;
 mutate(w=>{w.at=place;w.pick='adj'},'.selectable .pick','Move above '+names[place]);
}
function toggleBefore(){
 showOriginal=!showOriginal;
 const id=pathIds[data.page];
 paint($('editing'),id,showOriginal?original():labNow().work);
 updateStudioLabel();
 const b=main.querySelector('[data-do=original]');
 b.setAttribute('aria-pressed',showOriginal);
 b.innerHTML=(showOriginal?'Your edit':'Original')+icon('compare');
 announce(showOriginal?'Original poster':'Your edit');
}
function changeValue(input,commit){
 const key=input.dataset.valueKey;
 if(!key)return;
 const value=Number(input.value);
 if(!commit&&(!input.value||!Number.isFinite(value)))return;
 const parsed=Math.min(+input.max,Math.max(+input.min,Math.round(value||0)));
 const other=$(key+(input.type==='number'?'Slider':'Number'));
 if(commit||input.type==='range')input.value=parsed;
 if(other)other.value=parsed;
 if(data.page===1){
   if(data.walk.n!==3){input.value=data.walk[key]??0;if(other)other.value=input.value;return}
   data.walk[key]=parsed;
   paint($('editing'),'mic',demoLab().work);
   if($('walkNote'))$('walkNote').hidden=true;
   highlight();
 }else{
   const id=pathIds[data.page],l=labNow();
   if(slidingKey!==key&&l.work[key]!==parsed){snap(id,key==='b'?'Change brightness':'Change contrast');slidingKey=key}
   if(showOriginal)toggleBefore();
   if(l.work[key]!==parsed){
     l.work[key]=parsed;invalidate(l);
     if(id==='jazz'&&l.phase===3)l.checked=0;
     if(data.sandbox)$('primaryTask').innerHTML=labActions(l);
     if(activeExercise(id)){
       main.querySelector('.drill-message')?.remove();
       $('assignment').querySelector('.brief-label b').textContent='Project brief';
       $('assignment').querySelector('p').innerHTML=exercises[id][l.index].brief;
       $('primaryTask').innerHTML=projectAction(id,l,true);
     }
   }
   paint($('editing'),id,l.work);
   syncHistoryControls();
 }
 if(commit)slidingKey='';
 remember();
}


function comparison(id,l){
 const p=projects[id];
 main.innerHTML=intro('Verify your edit','Compare the original and your <strong>'+p.name+' '+(l.format==='layers'?'layered project':'flat image')+'</strong>. Select every part that changed, including mistakes, then choose <strong>Grade now</strong>.')+
 '<div class="work-grid">'+posterPair(id)+'<div class="card question"><div class="eyebrow">'+icon('compare')+'Check 4 of 4</div><div class="quiz-copy"><h2>What changed?</h2><p class="muted">Select every layer that looks different.</p></div>'+
 choices([...p.stack,'none'],l.answer)+button('grade','Grade now','primary wide','check')+button('edit','Return to editing','secondary wide')+'</div></div>';
 paint($('before'),id,original());paint($('after'),id,l.work);
}
function gradeNow(){
 const lab=labNow(),id=pathIds[data.page];
 if(!lab.answer.length)return toast('Choose at least one detail or select No change.');
 record(id,lab);show(true);
 announce('Score '+scoreText(id,lab.last.points)+'. Read your Next Steps.');
}
function handleEdit(a,el){
 const l=labNow(),id=pathIds[data.page];
 if(!l)return;
 const s=l.work,k=el.dataset.key;
 switch(a){
  case 'pick':pickLayer(k);break;
  case 'visibility':toggleVisibility(k);break;
  case 'moveUp':moveAdjustment(-1);break;
  case 'moveDown':moveAdjustment(1);break;
  case 'original':toggleBefore();break;
  case 'resetLab':
   if(data.sandbox)return extensionAction('resetExample');
   if(id==='jazz')return openDialog('Reset this stage?', '<p>'+(l.phase>=2?'Restore the first proof to revise it again.':'Restore the artwork for this stage.')+' Previous submissions will stay in My results.</p><div class="modal-actions">'+button('close','Keep editing','secondary')+button('confirmReset','Reset stage','danger')+'</div>');
   openDialog('Reset '+projects[id].name+'?','<p>Restore the starter poster. Your scores stay in My results.</p><div class="modal-actions">'+button('close','Keep editing','secondary')+button('confirmReset','Reset poster','danger')+'</div>');break;
  case 'confirmReset':
   if(id==='jazz')return restartStage();
   modal.close();snap(id,'Reset poster');
   if(activeExercise(id)){l.work=makeExercise(id,l.index).work;l.response=null}else l.work=starting(id);
   l.answer=[];l.format='';desktop.tab=l.work.at?'Properties':'Adjustments';deskState.props=deskState.layers=false;show();break;
  case 'saveProject':saveProject();break;
  case 'compare':saveCopy();break;
  case 'grade':gradeNow();break;
  case 'edit':l.mode='edit';show(true);break;
  case 'compareRetry':l.mode='compare';l.answer=[];show(true);break;
  case 'oldResult':openDialog('Last result',scoreBlock(id,{...l,...l.last.snapshot},false)+'<div class="modal-actions">'+button('close','Return to your work')+'</div>');break;
 }
}
main.addEventListener('dragstart',event=>{
 if(!event.target.closest('.selectable'))return;
 event.dataTransfer.setData('text/plain','layer-studio-adjustment');
});
main.addEventListener('dragover',event=>{
 const row=event.target.closest('[data-layer]');
 if(!row||row.dataset.layer==='adj'||!labNow()?.work.at)return;
 event.preventDefault();row.classList.add('over');
});
main.addEventListener('dragleave',event=>event.target.closest('[data-layer]')?.classList.remove('over'));
main.addEventListener('drop',event=>{
 event.preventDefault();
 const row=event.target.closest('[data-layer]');
 main.querySelectorAll('.over').forEach(r=>r.classList.remove('over'));
 if(row&&event.dataTransfer.getData('text/plain')==='layer-studio-adjustment')moveAdjustment(0,row.dataset.layer);
});

function scoreText(id,n){return n+'/4'}
function feedbackFor(id,l,i){
 const p=projects[id],w=l.work,subject=names[p.target].toLowerCase();
 const changed=different(id,w).filter(k=>k!==p.target&&k!=='none');
 const success=[
 'The '+subject+' is brighter at +'+p.amount+' with Contrast at 0. Keep those settings.',
 'The clip is linked to the '+subject+'. The other artwork matches the original.',
 'A layered project keeps the original artwork and adjustment separate. You can change the settings later.',
 'Your selections match every visible change in the edited poster.'
 ];
 if(l.last.passed[i])return success[i];
 if(i===3){
   const actual=different(id,w);
   const overlooked=actual.find(k=>!l.answer.includes(k));
   if(overlooked&&overlooked!=='none')return 'Look again at the '+names[overlooked].toLowerCase()+'. Zoom in and compare it with the original. Include unwanted changes too.';
   if(actual[0]==='none')return 'The two previews match. Choose No change when every detail stays the same.';
   return 'You selected an extra detail. Compare the '+names[l.answer.find(k=>!actual.includes(k))].toLowerCase()+' in both posters.';
 }
 if(i===2){
   if(!w.at)return 'Your project needs a separate adjustment. Select the '+subject+', then add Brightness/Contrast.';
   return 'A flat image combines the adjustment with the artwork. Choose the layered project so you can change the settings later.';
 }
 if(!w.at)return 'Select the '+subject+' layer. Add Brightness/Contrast above it, then set the two values in the brief.';
 if(i===1){
   const hidden=w.hidden.find(k=>k!=='adj'&&k!==p.target);
   if(hidden)return 'The '+names[hidden].toLowerCase()+' is hidden. Turn its eye back on, then check your clip.';
   if(w.at!==p.target)return 'The adjustment sits above the '+names[w.at].toLowerCase()+'. Move it directly above the '+subject+' and clip it there.';
   return (changed.length?'The '+names[changed[0]].toLowerCase()+' changed too. ':'The adjustment is still unlinked. ')+'Choose Create Clipping Mask to limit the effect to the '+subject+'.';
 }
 if(w.hidden.includes('adj')||w.hidden.includes(p.target))return 'The adjustment or the '+subject+' is hidden. Turn both eyes on and compare the poster.';
 if(w.b!==p.amount||w.c!==0)return 'Brightness is '+w.b+' and Contrast is '+w.c+'. Change them to +'+p.amount+' and 0, then compare the '+subject+'.';
 return 'The settings are correct, but the '+subject+' is outside the adjustment. Move the adjustment directly above the '+subject+'.';
}
function scoreBlock(id,l,allowReview=true){
 const p=1;
 return '<div class="card check-list">'+criteria.map((label,i)=>{
    const ok=l.last.passed[i];
    return '<div class="check-row"><div class="status '+(ok?'':'miss')+'">'+icon(ok?'tick':'alert')+'</div><div><b>'+label+'</b><p>'+feedbackFor(id,l,i)+'</p>'+
    (!ok&&allowReview?button('review',reviewNames[i],'text-link','arrow','data-review="'+i+'"'):'')+'</div><b class="'+(ok?'status':'miss')+'">'+(ok?p:0)+'/'+p+'</b></div>';
  }).join('')+'</div>';
}
function nextSteps(id,l){
 const first=firstIssue(l),done=l.last.points===4;
 if(!done){
  const compareOnly=first===3;
  const repeated=l.miss[first]>1;
  return '<p>'+['Check the settings and make sure the subject gets brighter.','Start with the clipping arrow. It should point to the requested subject.','Restore an editable copy before changing any other settings.','Your edit meets the brief. Recheck only the details that changed.'][first]+'</p>'+
  (repeated?'<p>You’ve tried this skill twice. See the worked example, then try it again.</p>':'')+
  button('review',repeated?'View worked example':reviewNames[first],'subtle wide','arrow','data-review="'+first+'"')+
  button(compareOnly?'compareRetry':'edit',compareOnly?'Compare again':'Revise poster','primary wide','arrow');
 }
 const next={art:3,field:4,jazz:5,mic:5}[id];
 return '<p>'+({art:'You kept the brush editable and protected the wall. Now find a clipping error on a different poster.',field:'You repaired the misplaced adjustment. Apply what you learned to a new client brief on your own.',jazz:'All four checks passed together. View your results to see the progress you made.',mic:'You applied the technique to a different subject. Your client project grade is unchanged.'})[id]+'</p>'+
 button('go',next===5?'View my results':'Start '+steps[next],'primary wide','arrow','data-page="'+next+'"')+
 button('edit','Open my poster','secondary wide');
}
function result(id,l){
 const done=l.last.points===4;
 main.innerHTML=intro(projects[id].name+' results','This practice check gives you feedback and carries no course points.')+
 '<div class="report-top"><div><div class="score">'+scoreText(id,l.last.points)+'</div><p>'+(done?(l.first.points===4?'All four checks met':'Mastered after revision'):'Review and retry')+'</p></div>'+
 '<div class="stats"><div><span>First</span><b>'+scoreText(id,l.first.points)+'</b></div><div><span>Best</span><b>'+scoreText(id,l.best.points)+'</b></div><div><span>Attempts</span><b>'+l.tries+'</b></div></div></div>'+
 '<div class="work-grid">'+scoreBlock(id,l)+'<div class="card next-card"><h2>Next Steps</h2>'+nextSteps(id,l)+'</div></div>';
}
function review(index){
 const id=pathIds[data.page],lab=labNow(),p=projects[id],target=names[p.target];
 const text=[
   ['Find the requested values','Check that both the artwork and adjustment eyes are on. Set Brightness to +'+p.amount+' and Contrast to 0. Compare the target before saving.'],
   ['Follow the arrow','The adjustment affects the layer immediately below it when clipped. Use Layer → Arrange to move it above '+target+'. Select the adjustment, then choose Layer → Create Clipping Mask.'],
   ['Keep your layers','Use a separate adjustment layer. When you save, choose Layered project. This keeps the brightness controls available the next time you open the project.'],
   ['Look for every difference','Use the zoom control on each poster. Compare the subject, letters, and background one at a time. Select every detail that changed, including accidental changes.']
 ][index];
 const example=lab.miss[index]>=2?'<h3>Worked example</h3><div class="demo-stack">'+layerOrder('mic',demoState(4)).map(k=>passiveLayer('mic',k,demoState(4))).join('')+'</div><p class="space-top">In Open Mic the adjustment arrow points to Microphone. A layered save keeps the settings editable. Only the microphone changes, so that is the only detail to select.</p>':'';
 openDialog(reviewNames[index],'<h3>'+text[0]+'</h3><p>'+text[1]+'</p>'+example+'<div class="modal-actions">'+button('close','Back','secondary')+
 button(index===3?'compareRetry':'edit',index===3?'Try comparison':'Revise poster','primary','arrow')+'</div>');
 modal.querySelectorAll('[data-thumb]').forEach(c=>thumbnail(c,'mic',c.dataset.thumb));
}

function clientBrief(j){
 const who='<strong>'+artLabel(j.variant,'sax')+'</strong>';
 return [
 `East Ascension High School wants only the ${who} brighter. Inspect the ten artwork layers. Hide and restore the subject to confirm its identity, then leave it selected. You’ll identify the artwork to protect.`,
 `Brighten only the ${who}. Use an editable Brightness/Contrast adjustment at <strong>+25</strong> Brightness and <strong>+10</strong> Contrast. Clip it to the subject. Keep all other artwork unchanged.`,
 `“The ${who} looks too bright. Please revise the same adjustment to <strong>+15</strong> Brightness and <strong>+5</strong> Contrast. Keep everything else as it was in the original.”`,
 `Hide and restore the adjustment to inspect its effect. Keep it editable. The ${who} needs <strong>+15</strong> Brightness and <strong>+5</strong> Contrast. Check the rest of the artwork against the original.`
 ][j.phase];
}
function clientActions(j){
 const phase=j.phase;
 return `<div class="phase-strip" aria-label="Part ${phase+1} of 4">${['Inspect','Proof','Revise','Deliver'].map((label,i)=>`<span class="${i===phase?'current':i<phase?'past':''}">${label}</span>`).join('')}</div>`+
 button('advanceJob',['Identify protected artwork','Submit first proof','Review revision','Choose delivery copy'][phase],'primary','arrow');
}
function clientScreen(){
 const j=data.client;
 if(j.mode==='result'){
  main.innerHTML=taskBanner('Project submitted',data.assess.post.done?'Review this attempt in My results.':'Finish the five ungraded exit questions to see the full report.',button('go',data.assess.post.done?'My results':'Start exit check','primary','arrow','data-page="5"'))+
   `<section class="checkpoint"><div class="kicker">Submission ${data.attempts.length} · ${clients[j.variant].name}</div><h2>Delivered to East Ascension High School</h2><p>This handoff is simulated. No artwork was sent or downloaded.</p></section>`;
 }else if(j.mode==='compare'){
  main.innerHTML=taskBanner('Final comparison','Compare the original with your revision. Select <strong>every visible difference</strong>, including any you didn’t intend. Submit to finish this attempt.')+
  '<div class="work-grid">'+posterPair('jazz')+'<div class="card question final-check"><div class="eyebrow">D &nbsp; / &nbsp; Delivery</div><h2>What changed?</h2>'+
  choices([...clientKeys,'none'],j.answer)+button('deliver','Submit project','primary wide','check')+button('backToJob','Back to revision','secondary wide')+'</div></div>';
  paint($('before'),'jazz',original());paint($('after'),'jazz',j.work);
 }else editor('jazz',j);
}
function advanceJob(){
 const j=data.client;
 if(data.page!==4||j.mode!=='edit')return;
 if(j.phase===0){
   openDialog('What must stay unchanged?',`<p>You selected <strong>${names[j.work.pick]}</strong> as the subject. Mark every artwork layer the school wants protected. Return to the poster to change your selection.</p>
   <fieldset class="protected"><legend class="sr">Select all protected layers</legend>${clientKeys.map(k=>option(names[k],k,j.protected.includes(k),'checkbox','protected')).join('')}</fieldset>
   <div class="modal-actions">${button('close','Return to poster','secondary')}${button('sendInspection','Submit inspection','primary','arrow')}</div>`);
 }else if(j.phase===1){
   openDialog('Send your first proof?',`<p>The client will review this version. Your proof settings and layer arrangement will be recorded. You can make the client’s next change on this same file.</p><div class="modal-actions">${button('close','Keep editing','secondary')}${button('sendProof','Send proof','primary','arrow')}</div>`);
 }else if(j.phase===2){
   j.phase=3;j.checked=0;clearHistory('jazz');show(true);
 }else{
  openDialog('Which copy will you hand off?',`<p>The school wants to reopen the adjustment and change the settings later. Which version should you deliver?</p>
   <fieldset class="format-options"><legend class="sr">Select one copy</legend>${[['flat','JPEG proof','A flattened image for viewing'],['layers','Layered PSD','A project with separate layers']].map(([k,a,b])=>`<label class="format-card"><input type="radio" name="handoff" value="${k}" ${j.format===k?'checked':''}><span><b>${a}</b><small>${b}</small></span></label>`).join('')}</fieldset>
  <p class="sim-note">Simulated delivery only. No file will be written to your computer.</p><p id="handoffNote" role="status"></p>
  <div class="modal-actions">${button('close','Back','secondary')}${button('compareJob','Compare posters','primary','arrow')}</div>`);
 }
}
function sendInspection(){
 const j=data.client;
 if(j.phase!==0)return;
 j.chosen=j.work.pick;j.phase=1;
 // Restore the untouched source for the proof. The inspection evidence stays with this attempt.
 j.work={...starting('jazz'),pick:j.chosen};
 clearHistory('jazz');modal.close();show(true);
}
function sendProof(){
 const j=data.client;
 if(j.phase!==1)return;
 j.proof=structuredCopy(j.work);j.phase=2;clearHistory('jazz');
 modal.close();show(true);
 openDialog('A message from the client',`<div class="format-tag">East Ascension High School · ${clients[j.variant].name}</div><p>${clientBrief(j)}</p><div class="modal-actions">${button('close','Revise this proof','primary','arrow')}</div>`);
}
function compareJob(){
 const j=data.client;
 if(!j.format){$('handoffNote').textContent='Choose one copy first.';return}
 j.mode='compare';modal.close();show(true);
}
function deliver(){
 const j=data.client;
 if(data.page!==4||j.mode!=='compare'||j.phase!==3)return;
 if(!j.answer.length)return toast('Choose at least one layer or select No change.');
 j.mode='result';data.attempts.push(structuredCopy(j));clearHistory('jazz');
 go(5);
}
function nextClient(){
 if(!data.assess.post.done||data.client.mode!=='result')return go(4);
 const last=data.client.variant;
 const v=last?3-last:(Math.random()<.5?1:2);
 data.client=freshJob(v);configureClient();clearHistory('jazz');resetDesktop();go(4);
}
function restartStage(){
 const j=data.client;
 modal.close();clearHistory('jazz');
 j.work=j.phase>=2?structuredCopy(j.proof):starting('jazz');
 if(j.phase===0){j.inspected=[];j.protected=[];j.concealed=[]}
 if(j.phase===3)j.phase=2;
 j.checked=0;j.format='';j.answer=[];desktop.key='';show(true);
}
function evidenceKey(s){
 return JSON.stringify([s.at,s.token,s.clip,s.b,s.c,s.hidden.filter(k=>k!=='adj').sort()]);
}
function logVisibility(j,w,key,solo){
 if(j.phase===0){
   if(solo)j.concealed=[];
   else if(w.hidden.includes(key)){
     if(j.concealed.includes(key)&&!j.inspected.includes(key))j.inspected.push(key);
     j.concealed=j.concealed.filter(k=>k!==key);
   }else if(!j.concealed.includes(key))j.concealed.push(key);
 }
 if(j.phase===3&&key==='adj'&&!solo){
   if(!w.hidden.includes('adj'))j.checked=1;
   else if(j.checked===1)j.checked=2;
 }
}
function reviewLink(type,num,label){
 return button('reviewTopic',label,'text-link','arrow',`data-kind="${type}" data-num="${num}"`);
}
function reviewTopic(el){
 const kind=el.dataset.kind,n=Number(el.dataset.num);
 if(kind==='concept'){
   data.concepts.part=n;go(7);
 }else{
   data.replay={id:kind,lab:makeExercise(kind,n)};
   clearHistory(kind);desktop.key='';go(kind==='art'?2:3);
 }
}
function nextTip(j,i){
 const subject=artLabel(j.variant,'sax');
 return [
 [`Check the artwork on the selected row. The school asked for ${subject}.`,'art',0],
 [`Switch ${subject} off and on to confirm its identity.`,'art',0],
 [`Protect all nine other layers, including the separate shadow.`,'art',0],
 ['Add a Brightness/Contrast adjustment to the proof.','concept',0],
 [`Place the adjustment directly above ${subject}.`,'field',2],
 ['In the first proof, check both values against the original request of +25 and +10.','concept',1],
 [`Clip to ${subject}. Check the arrow, visibility and surrounding artwork.`,'concept',2],
 ['Select the original adjustment and change its settings in Properties. Rebuilding the layer loses the link to the proof.','concept',0],
 ['The second request asks for +15 Brightness and +5 Contrast.','concept',1],
 ['Keep every original layer visible and exclude it from the adjustment unless it is the subject.','field',2],
 ['After the last change, switch the adjustment off and on. Compare all ten layers and include any unintended differences.','field',0],
 ['Choose the layered PSD. A flattened JPEG lacks the separate adjustment controls.','concept',0]
 ][i];
}
function topicShortcut(kind,n){
 return reviewLink(kind,n,kind==='concept'?'Review '+lessonNames[n]:'Practice · '+exercises[kind][n].title);
}
function attemptCard(j,i,expanded){
 const r=evaluate(j),title=clients[j.variant].name;
 const state=s=>!s.at?'No adjustment':`${artLabel(j.variant,s.at)} · ${s.clip?'clipped':'unclipped'} · ${s.b>0?'+':''}${s.b} / ${s.c>0?'+':''}${s.c}${s.hidden.length?' · '+s.hidden.length+' hidden':''}`;
 return `<details class="try-card" ${expanded?'open':''}><summary><span>Attempt ${i+1} &nbsp;·&nbsp; ${title}</span><span class="${r.mastered?'good':'again'}">${r.score}/100 &nbsp; ${r.band}</span></summary>
 <div class="try-content"><p>Proof &nbsp; ${state(j.proof)}<br>Revision &nbsp; ${state(j.work)} · ${j.format==='flat'?'JPEG':'Layered PSD'}</p>
 <h3>Critical requirements · ${r.critical.filter(Boolean).length}/4</h3>
 ${essentials.map((t,n)=>`<div class="critical"><strong class="${r.critical[n]?'good':'again'}">${r.critical[n]?'Met':'Review'}</strong>${t}</div>`).join('')}
 ${areas.map((part,n)=>`<h3>${'ABCD'[n]} &nbsp; ${part}<span>${r.earned.slice(cuts[n],cuts[n+1]).reduce((a,b)=>a+b,0)}/${partPoints[n]}</span></h3>`+
    standards.map((label,k)=>{
      if(k<cuts[n]||k>=cuts[n+1])return '';
      const [tip,kind,num]=nextTip(j,k);
      return `<div class="criterion"><div>${label}${r.passed[k]?'':`<p>${tip}</p>${topicShortcut(kind,num)}`}</div><b class="${r.passed[k]?'good':'again'}">${r.earned[k]}/${weights[k]}</b></div>`;
    }).join('')).join('')}</div></details>`;
}
function assessmentSummary(){
 const h=data.attempts,r=h.map(evaluate),best=r.reduce((ix,e,i)=>e.score>r[ix].score||e.score===r[ix].score&&e.mastered&&!r[ix].mastered?i:ix,0);
 const firstMaster=r.findIndex(s=>s.mastered),pre=surveyScore('pre'),post=surveyScore('post'),growth=post-pre;
 return {h,r,best,firstMaster,pre,post,growth};
}
function report(){
 const {h,r,best,firstMaster,pre,post,growth}=assessmentSummary();
 const n=h.length,latest=r.at(-1),miss=latest.passed.indexOf(false);
 const unfilled=sequence.filter(i=>i!==4&&i!==5&&!scoresDone()[i]);
 const complete=doneCount()===7;
 const result=complete?'Course mastered':firstMaster>=0?'Project mastered':'Keep practicing';
 const tip=miss<0?null:nextTip(h.at(-1),miss);
 const action=data.client.mode!=='result'?'Resume '+steps[4]:firstMaster>=0?'Try another poster':'Start reassessment';
 const delta=(growth>0?'+':'')+growth;
 const confidence=a=>a?a+'/5':'Skipped';
 const facts=[['First',r[0].score+'/100'],['Latest',latest.score+'/100'],['Best',r[best].score+'/100'],['Attempts',n]];
 main.innerHTML=taskBanner('My results',`<strong>${result}</strong> · ${doneCount()}/7 sections complete. ${firstMaster>=0?'All four critical requirements were met on attempt '+(firstMaster+1)+' with '+r[firstMaster].score+'/100.':'Earn 90 or higher and meet all four critical requirements on the same submission.'}`,
 button('print','Print or save report','primary','print')+button('csv','Download results CSV','small-back','down'))+
 `<article class="record"><div class="kicker">Client project &nbsp; / &nbsp; ${result}</div><h2>${firstMaster>=0?'Mastery on attempt '+(firstMaster+1):'Next steps for your revision'}</h2>
 <div class="metrics">${facts.map(([label,value])=>`<div>${label}<b>${value}</b></div>`).join('')}</div>
 <p>Best score on attempt ${best+1} · ${r[best].band} · ${r[best].critical.filter(Boolean).length}/4 critical requirements met.</p>
 <section class="plan"><h3>Next steps</h3>
 ${tip?`<p>From your latest submission &nbsp;·&nbsp; ${tip[0]}</p>${topicShortcut(tip[1],tip[2])}`:'<p>Your latest project meets every criterion. Try the bonus poster or explain how you checked the background.</p>'}
 ${unfilled.length?`<p>Finish ${unfilled.map(x=>steps[x]).join(', ')} to complete your course work.</p>`:''}
 <div class="plan-actions">${unfilled.length?button('go','Continue '+steps[unfilled[0]],'secondary','arrow','data-page="'+unfilled[0]+'"'):''}
 ${button('nextClient',action,'primary','arrow')}${firstMaster>=0?button('go','Bonus Open Mic','secondary','','data-page="6"'):''}</div></section>
 <h2>Client submissions</h2><p>Each submission stands alone. Expand one to review all 12 criteria. The first, latest and best scores include every submitted project.</p>
 ${h.map((j,i)=>attemptCard(j,i,i===n-1)).reverse().join('')}
 <h2>Knowledge checks</h2>
 <p>Before ${pre}% · After ${post}% · ${delta} percentage points${data.assess.late?' (late start)':''}. These five questions do not affect your grade.</p>
 ${data.assess.late?'<p>You saw part of the course before the first check. Interpret this difference with care.</p>':''}
 <div class="table-scroll"><table><thead><tr><th>Skill</th><th>Before</th><th>After</th></tr></thead><tbody>
 ${domains.map((d,i)=>`<tr><th>${d}${data.assess.post.a[i]===surveys.post[i][2]?'':'<br>'+[topicShortcut('art',0),topicShortcut('concept',0),topicShortcut('concept',1),topicShortcut('concept',2),topicShortcut('concept',0)][i]}</th>${['pre','post'].map(k=>`<td>${data.assess[k].a[i]===surveys[k][i][2]?'Correct':'Review'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 <p>Confidence · Before ${confidence(data.pre)} · After ${confidence(data.post)} ${data.pre&&data.post?' · Change '+(data.post>data.pre?'+':'')+(data.post-data.pre):''}</p>
 <h2>Practice record</h2><p>Spot the change · ${data.diagnostic.passed?'Complete':'Incomplete'} · ${data.diagnostic.tries} checks<br>Concepts · ${conceptSummary()}<br>Open Mic · ${data.walk.high}/8 demo steps</p>
 ${['art','field'].map(id=>{const l=data.labs[id];return `<p>${projects[id].name} · ${data.practice[id].index}/3 exercises · ${l.tries} poster attempts · ${l.best?'Best '+l.best.points+'/4':'Poster pending'}</p>`}).join('')}
 ${data.legacy===null?'':`<p>Previous course version · Jazz Night ${data.legacy*25}/100. This earlier rubric is kept separately.</p>`}
 <p class="local-note">Scores stay in this browser profile. Download a progress file to resume elsewhere. Print and CSV include results only.</p></article>`;
}
function printReport(){
 if(!data.assess.post.done||!main.querySelector('.record'))return go(5);
 const copy=main.querySelector('.record').cloneNode(true);
 copy.querySelectorAll('button,.local-note').forEach(el=>el.remove());
 copy.querySelectorAll('details').forEach(el=>el.open=true);
 $('printout').innerHTML=`<h1>Layer Logic Studio · ${doneCount()}/7 complete</h1><p>Fix the Subject, Not the Background &nbsp; · &nbsp; ${new Date().toLocaleDateString()}</p>`;
 $('printout').append(copy);window.print();
}
function downloadReport(){
 if(!data.assess.post.done)return;
 const {h,r,best,firstMaster,pre,post,growth}=assessmentSummary();
 const fields=['Attempt','Poster','Form','Score','Band','Project mastered','First score','Best score','Latest score','Attempts','First mastery attempt','Sections complete','Before %','After %','Change in percentage points','Late start','Confidence before','Confidence after',...domains.map(d=>d+' before'),...domains.map(d=>d+' after'),...standards,...essentials,'Proof brightness','Proof contrast','Revised brightness','Revised contrast','Copy','Art Show attempts','Art Show best / 4','Field Day attempts','Field Day best / 4'];
 const items=k=>surveys[k].map((q,i)=>Number(data.assess[k].a[i]===q[2]));
 const rows=h.map((j,i)=>[i+1,clients[j.variant].name,'ABC'[j.variant],r[i].score,r[i].band,r[i].mastered,r[0].score,r[best].score,r.at(-1).score,h.length,firstMaster<0?'':firstMaster+1,doneCount(),pre,post,growth,data.assess.late,data.pre||'',data.post||'',...items('pre'),...items('post'),...r[i].earned,...r[i].critical,j.proof.b,j.proof.c,j.work.b,j.work.c,j.format,...['art','field'].flatMap(k=>[data.labs[k].tries,data.labs[k].best?.points??''])]);
 const file=[fields,...rows].map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob(['\uFEFF',file],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.download='Layer_Logic_Results.csv';a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}


function methodsCopy(i){
 if(i===0)return `Select the artwork first. In <strong>Adjustments</strong>, choose the sun under Single adjustments. Or use the <strong>half-filled circle</strong> at the bottom of Layers and choose Brightness/Contrast. Both place a separate row above your selection.`;
 if(i===1)return `In Properties, try changing Brightness, then Contrast. Return both to zero. A layered PSD can keep these controls for a later revision. A JPEG proof combines the layers.`;
 return `Put the adjustment directly above the artwork. Select the adjustment and choose <strong>Layer → Create Clipping Mask</strong>, right-click it and choose <strong>Create Clipping Mask</strong>, or hold <strong>Alt</strong> (Mac <strong>Option</strong>) and click its bottom edge where the two rows meet. Look for the bent arrow.`;
}
function methodGuide(i){
 const paths=[
  [['Adjustments panel','Select Microphone. Open Adjustments and find Single adjustments. Choose the sun icon for Brightness/Contrast.'],['Layers panel','Select Microphone. Click the half-filled circle at the bottom of Layers, then choose Brightness/Contrast.']],
  [['Brightness','Change Brightness to make the selected area lighter or darker.'],['Contrast','Change Contrast to increase or reduce the separation between dark and light tones.']],
  [['Layer menu','Select the adjustment. Choose Layer → Create Clipping Mask.'],['Layer context menu','Right-click the adjustment and choose Create Clipping Mask. Its three-dot menu and Shift+F10 open the same commands.'],['Layer boundary','Hold Alt (Windows) or Option (Mac) and click the dividing line at the bottom of the adjustment row, just above its base. Repeat to release the mask.']]
 ];
 const mark=i===0?['sun','addAdjustment']:i===1?['sun','contrast']:['clipPS','more','clip'];
 return `<div class="method-guide"><h3>${['Two ways to add the same adjustment','Two settings in Properties','Three ways to clip the adjustment'][i]}</h3>
 ${paths[i].map(([name,desc],n)=>`<div class="method-path"><span>${glyph(mark[n])||icon('sun')}</span><div><b>${name}</b><p>${desc}</p></div></div>`).join('')}
 <p>${['Both routes create an editable row directly above Microphone. Choose Reset example to try the other route.','An editable, layered PSD preserves the adjustment. JPEG combines the visible artwork and effects into one image.','Each method produces a bent arrow beside the adjustment. It points to the artwork immediately below. Try each route on a fresh example.'][i]}</p>${button('tryMethods','Try in the workspace','primary','arrow')}</div>`;
}
function newSandbox(i){
 return {mode:'edit',answer:[],work:{...original(),pick:i===0?'mic':'adj',at:i===0?null:'mic',b:i===2?35:0,c:0}};
}
function tryMethods(){
 if(data.page!==7)return;
 modal.close();data.sandbox=newSandbox(data.concepts.part);desktop.key='';clearHistory('mic');go(6);
}
function labActions(s){
 const i=data.concepts.part,w=s.work;
 const ok=i===0?w.at==='mic':i===2?w.at==='mic'&&w.clip&&w.b===35:!!(w.at&&(w.b||w.c));
 const message=ok?['A separate adjustment now sits above Microphone. Reset to try the other route.','Compare the highlights and shadows. Reset to try another value.','The arrow points to Microphone. The curtain has returned to its original shade. Reset to try another method.'][i]:'';
 return `<div class="lab-note" role="status">${message}</div>`+button('resetExample','Reset example','small-back','reset')+button('go','Return to lesson','primary','arrow','data-page="7"');
}
function rubric(){
 openDialog('Goal & success criteria',`<p>Brighten one subject, protect the rest of the design, and revise your edit when the school changes the brief.</p><h3>Client project · 100 points</h3><p>Earn at least 90 points and meet all four critical requirements in one attempt. Complete all seven sections to master the course.</p>
 <ul>${essentials.map(x=>`<li>${x}</li>`).join('')}</ul>
 ${areas.map((label,i)=>`<h3>${'ABCD'[i]} · ${label} · ${partPoints[i]} points</h3><ul>${standards.slice(cuts[i],cuts[i+1]).map((t,k)=>`<li>${t} · ${weights[cuts[i]+k]} points</li>`).join('')}</ul>`).join('')}
 <p>100 earns Exemplary. Scores of 90–99 earn Mastered when all critical requirements are met. Missing a critical requirement means you need a revision. Scores of 80–89 are Approaching mastery, 70–79 are Developing, and a score below 70 calls for additional practice.</p>
 <p>Use any available method to achieve the requested result. Practice and knowledge checks carry no points. Your report keeps every submission separate.</p><div class="modal-actions">${button('close','Return to lesson')}</div>`);
}
function extensionAction(a,el){
 switch(a){
  case 'methods':openDialog('In the workspace',methodGuide(data.concepts.part));break;
  case 'tryMethods':tryMethods();break;
  case 'resetExample':data.sandbox=newSandbox(data.concepts.part);clearHistory('mic');desktop.key='';show(true);break;
  case 'surveyNext':submitAnswer();break;
  case 'advanceJob':advanceJob();break;
  case 'sendInspection':sendInspection();break;
  case 'sendProof':sendProof();break;
  case 'compareJob':compareJob();break;
  case 'deliver':deliver();break;
  case 'backToJob':data.client.mode='edit';show(true);break;
  case 'nextClient':nextClient();break;
  case 'reviewTopic':reviewTopic(el);break;
  case 'csv':downloadReport();break;
  default:return false;
 }
 return true;
}


// Shared viewport and workspace controls. The lesson's state remains the source of truth.
Object.assign(vectors,{
 menu:'M3 6h18 M3 12h18 M3 18h18',
 more:'M5 12h.1 M12 12h.1 M19 12h.1 M5 11v2 M12 11v2 M19 11v2',
 move:'M3 3l7 16 2-7 7-2Z M17 14v8 M13 18h8 M17 14l-2 2 M17 14l2 2 M13 18l2 2 M13 18l2-2',
 pick:'M16 3a3 3 0 0 1 5 4l-5 5-4-4Z M10 6l8 8 M11 9l-8 8v4h4l8-8 M4 18l2 2',
 hand:'M8 12V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v6q0 5-4 8H9l-6-8a2 2 0 0 1 3-2l2 2Z',
 half:'M22 12A10 10 0 1 0 2 12a10 10 0 0 0 20 0 M12 2v20 M15 4v16 M18 6v12 M20 8v8',
 redo:'M15 4l6 6-6 6 M21 10h-11a6 6 0 0 0-6 6v3',
 minus:'M4 12h16',fit:'M3 9V4h5 M16 4h5v5 M21 15v5h-5 M8 20H3v-5 M8 8h8v8H8Z',
 history:'M3 4v6h6 M3 10a9 9 0 1 1 2 8 M12 7v5l3 2',
 expand:'M8 3H3v5 M16 3h5v5 M3 16v5h5 M21 16v5h-5 M3 3l6 6 M21 3l-6 6 M3 21l6-6 M21 21l-6-6',
 details:'M8 5h13 M8 12h13 M8 19h13 M2 5h1 M2 12h1 M2 19h1',
 chevron:'M9 5l7 7-7 7',
 flag:'M5 22V3m0 1c6-4 8 3 15 0v10c-7 3-9-4-15 0',
 inspect:'M9 3H4v5 M15 3h5v5 M4 16v5h5 M20 16v5h-5 M8 12h8 M12 8v8'
});
const toolNames={move:'Move',hand:'Hand',zoom:'Zoom',pick:'Eyedropper'};
const desktop={key:'',tool:'move',scale:1,dx:0,dy:0,tab:'Adjustments',panels:true,layers:true,auto:true,sample:'#F1BD61',tools:true};
let viewDrag=null;
let spaceHeld=false;
let menuWasOpen=false;
function currentId(){return pathIds[data.page]}
function editing(){return Boolean($('editing'))}
function resetDesktop(){
 Object.assign(deskState,deskDefaults);
 Object.assign(desktop,{key:'',tool:'move',scale:1,dx:0,dy:0,panels:true,layers:true,auto:true,tab:'Adjustments',tools:true});
 spaceHeld=false;viewDrag=null;
}
function cmdButton(action,label,sym='',cls='',attrs=''){
 return '<button type="button" data-cmd="'+action+'" class="'+cls+'" '+attrs+'>'+(sym?icon(sym):'')+label+'</button>';
}
function cmdIcon(action,label,sym,attrs=''){
 return cmdButton(action,'',sym,'icon-btn','aria-label="'+label+'" title="'+label+'" '+attrs);
}
function taskBanner(title,sub,action=''){
 const id=currentId(),drill=id&&activeExercise(id);
 let tag=drill?projects[id].name+' · '+(drill.index+1)+' of '+exercises[id].length:
   data.page===7?'Lesson '+(data.concepts.part+1)+' of 3':data.page===0?'Open Mic':data.page===5?'Course summary':id?projects[id].name:'';
 if(id&&!drill&&labNow().mode==='edit')tag=id==='jazz'?'Final · 100 points':id==='mic'?'Bonus practice':'Practice project';
 if(data.sandbox)tag='Practice example';
 if(id==='jazz')tag='Part '+'ABCD'[data.client.phase]+' · '+partPoints[data.client.phase]+' points';
 if(data.page===0&&!data.assess.pre.done||data.page===5&&!data.assess.post.done)tag='Ungraded';
 const passed=(data.page===7&&currentClip().mode==='pass')||(data.page===0&&data.diagnostic.passed)||drill?.response===true;
 const label=data.page===5&&data.assess.post.done||id&&labNow().mode==='result'?'Results':passed?'Next step':'Your task';
 const extra=id==='jazz'&&!drill&&labNow().mode==='edit'?'View brief':'Directions';
 return '<section id="assignment" aria-label="Current instructions"><div class="task-symbol">'+icon('flag')+'</div><div class="brief"><div class="brief-label"><b>'+label+'</b><span>'+tag+'</span></div><h1>'+title+'</h1><p>'+sub+'</p></div><div class="task-buttons">'+cmdButton('directions',extra,'details','task-info')+'<div id="primaryTask">'+action+'</div></div></section>';
}
function taskDetails(){
 const id=currentId(),drill=id&&activeExercise(id),lab=id&&labNow();
 const title=$('assignment').querySelector('h1').textContent;
 const task=$('assignment').querySelector('p').innerHTML;
 let info=[];
 if(data.page===0&&!data.assess.pre.done||data.page===5&&!data.assess.post.done)info=['Choose one answer for each question. Submit each answer to continue.','Your first answers are recorded for comparison. These questions carry no points.'];
 else if(data.sandbox)info=['Try any of the methods. Choose Reset example to work on a fresh copy.','Return to lesson when you are ready. Your graded work stays separate.'];
 else if(data.page===4)info=['This is an independent client project. Each proof is recorded when you submit it.','You can pause and resume. Each completed submission is graded separately.'];
 else if(data.page===0)info=data.diagnostic.passed?['Choose Learn the concepts. You can play each video or read the study notes, then take the same three checks.','In Art Show you’ll use the tools, menus, and Layers panel to make your own edit.']:['Compare the microphone grille, red curtain, and lettering. Use Zoom if a detail is hard to see.','Select every part that is brighter in the edited poster. The client asked for only the microphone to change.','Check your answer. If you miss a detail, use the feedback and try again.'];
 else if(data.page===7)info=['Choose Play or read the study notes. Pause and replay as needed.','Choose Go to check when you are ready. The third lesson pauses for your prediction before you see the result.','Earn 1/1 on each check to open the demo and editing projects. Try again as often as you need. Only the client project counts toward your course grade.'];
 else if(data.page===1)info=['Follow the gold outline. Complete each action in the workspace to reveal the next step.','Choose Show me where to locate the current control. Right-click a layer, use its three-dot button, or press Shift+F10 for its menu.','After comparing both views, start Art Show and choose the tools yourself.'];
 else if(data.page===5)info=['Review each submission and choose a suggested practice activity. Your best score and first qualifying attempt are saved separately.','Use Print or save report to keep your results. Save & resume downloads a separate progress file.'];
 else if(lab.mode==='result')info=['Read the feedback for each check and open the suggested review.','Choose Revise poster or Compare again if a check needs work. Your best complete score counts.'];
 else if(lab.mode==='compare')info=['Compare every element of the original poster with your edited copy. Enlarge either preview for a closer look.','Select every detail that changed, even if you changed the wrong part. If the posters match, choose No change.','Select Grade now for immediate feedback on all four checks.'];
 else if(drill){
   const guides={
    art:[
     ['Only the background and lettering should be visible. Keep all three original layers.'],
     ['Change two areas with one adjustment. Keep all artwork visible and check the original lettering.'],
     ['Protect the paintbrush and lettering. Compare the new wall with the original.']
    ],
    field:[
      ['Check the eyes beside the layers. Look for the adjustment that is switched off.','Restore its visibility. Confirm that it is clipped to Runner and that the two values are +15 and 0.'],
      ['Select Brightness/Contrast and inspect both values in Properties.','Make the clip point to Runner. Use Original to confirm that the track stays the same.'],
      ['Restore the requested result with a single adjustment and all the original artwork. You can compare the target and your poster.']
    ]
   };
   info=drill.response===true?[exercises[id][drill.index].why,'Continue using the button in the project brief.']:guides[id][drill.index].concat('Choose Check work. Read the feedback and continue when the check passes.');
 }else if(id==='art')info=['Use the same technique you practiced in Open Mic. Choose the tools and panels yourself.','Keep the lettering and blue wall unchanged. Compare the brush with the original.','Choose Check editability. Answer the question and compare the posters to get feedback.'];
 else if(id==='field')info=['Find the adjustment above the trophy. Repair its position so the clipping arrow points to Runner.','Keep Brightness at +15 and Contrast at 0. Use Original to check the track, trophy, and lettering.','Answer the editability question, compare the two posters, and select Grade now.'];
 else info=['Use a visible Brightness/Contrast adjustment with the requested values.','Clip the edit to the named subject. All other artwork should match the original.','Choose Check editability to answer the question about future revisions.','Use the comparison to report every visible change, then select Grade now.'];
 const goal=data.page===0?'<h3>Fix the Subject, Not the Background</h3><p>By the end, you’ll brighten one subject, protect the rest of the poster, choose an editable copy, and identify what changed. Open Success criteria for the scoring guide.</p>':'';
 openDialog(title,goal+'<div class="task-recap">'+task+'</div><ol class="task-steps">'+info.map(t=>'<li>'+t+'</li>').join('')+'</ol><div class="modal-actions">'+button('close','Back to task','primary','arrow')+'</div>');
}
function finishWorkspace(){
 const lab=labNow(),id=currentId();
 const board=main.querySelector('.stage-main,.work-grid:has(.pair)');
 const key=[data.page,lab?.mode,lab?.phase,activeExercise(id)?.index,data.page===1?data.walk.n:''].join('.');
 main.className=board?'in-studio':'reading';
 if(key!==desktop.key){
   scrolls.clear();desktop.key=key;desktop.scale=1;desktop.dx=desktop.dy=0;desktop.tool=editing()?'move':'zoom';
   if(editing()){
     if(data.page!==1)desktop.tab=lab.work.at&&lab.work.pick==='adj'?'Properties':'Adjustments';
     deskState.props=false;deskState.adj=false;deskState.layers=false;
     desktop.layers=true;desktop.panels=true;
     const dock=main.querySelector('.dock');
     if(dock)dock.innerHTML=panelSet(id,lab.work);
     else board.insertAdjacentHTML('beforeend','<div class="panel dock">'+panelSet(id,lab.work)+'</div>');
     thumbs(id);
   }
 }
 buildMenuBar();
 if(!board)return;
 board.classList.add('studio-board');
 board.querySelectorAll('canvas.art').forEach(art=>{
    const port=document.createElement('div');
    port.className='viewport';
    art.parentElement.insertBefore(port,art);port.appendChild(art);
    art.tabIndex=0;
 });
 board.insertAdjacentHTML('beforebegin','<div id="optionBar"></div>');
 board.insertAdjacentHTML('afterbegin','<div id="toolRail" role="toolbar" aria-label="Workspace tools" aria-orientation="vertical"></div>');
 if(board.querySelector('.pair')){
   const id=data.page===0?'mic':currentId();
   board.querySelectorAll('.poster figcaption').forEach(cap=>{
     const prefix=document.createElement('b');prefix.textContent=projects[id].name+' / ';
     cap.querySelector('span').prepend(prefix);
   });
 }
 updateToolControls();applyZoom();
}
function toolHint(){
 if(spaceHeld)return 'Drag to pan';
 if(desktop.tool==='hand')return 'Drag to pan the poster';
 if(desktop.tool==='zoom')return 'Click to zoom in. Alt / Option-click to zoom out.';
 if(desktop.tool==='pick')return 'Select a color on the poster';
 return 'Select artwork on the poster';
}
function syncHistoryControls(){
 if(!editing())return;
 const steps=journal[currentId()];
 $('optionBar')?.querySelectorAll('[data-cmd="undo"],[data-cmd="redo"]').forEach(el=>el.disabled=!steps[el.dataset.cmd==='undo'?'past':'future'].length);
}
function setCursor(){
 main.querySelectorAll('.viewport').forEach(v=>v.style.cursor=spaceHeld?'grab':({hand:'grab',zoom:'zoom-in',move:'default',pick:'crosshair'})[desktop.tool]);
}
function changeTool(key){
 if(!$('toolRail')||(key==='move'&&!editing()))return;
 desktop.tool=key;updateToolControls();announce(toolHint());
}
function refreshPercent(){
 const art=main.querySelector('.viewport canvas');
 if(art&&$('zoomLabel'))$('zoomLabel').textContent=Math.round(art.offsetWidth/W*desktop.scale*100)+'%';updateStudioLabel();
}
function applyZoom(){
 const art=main.querySelector('.viewport canvas');
 if(!art)return;
 const port=art.parentElement;
 const maxX=Math.max(0,(art.offsetWidth*desktop.scale-port.clientWidth)/2);
 const maxY=Math.max(0,(art.offsetHeight*desktop.scale-port.clientHeight)/2);
 desktop.dx=Math.max(-maxX,Math.min(maxX,desktop.dx));
 desktop.dy=Math.max(-maxY,Math.min(maxY,desktop.dy));
 main.querySelectorAll('.viewport canvas').forEach(a=>{
   a.style.transform='translate('+desktop.dx+'px,'+desktop.dy+'px) scale('+desktop.scale+')';
 });
 refreshPercent();
}
function zoomView(command,x=0,y=0){
 const art=main.querySelector('.viewport canvas');if(!art)return;
 const last=desktop.scale;
 const next={fit:1,doubleZoom:2*W/art.offsetWidth,actual:W/art.offsetWidth,zoomIn:last*1.25,zoomOut:last/1.25}[command];
 desktop.scale=Math.min(10,Math.max(.5,next));
 const ratio=desktop.scale/last;
 desktop.dx=command==='fit'?0:desktop.dx*ratio+x*(1-ratio);
 desktop.dy=command==='fit'?0:desktop.dy*ratio+y*(1-ratio);
 applyZoom();
}
function canvasPoint(event){
 const art=event.target.closest('canvas.art');if(!art)return null;
 const rect=art.getBoundingClientRect();
 const x=Math.floor((event.clientX-rect.left)/rect.width*W),y=Math.floor((event.clientY-rect.top)/rect.height*H);
 return x>=0&&x<W&&y>=0&&y<H?{art,x,y}:null;
}
function layersAt(point){
 if(!point||!editing())return [];
 const id=currentId(),s=showOriginal?original():labNow().work;
 return projects[id].stack.filter(k=>!s.hidden.includes(k)&&planes[id][k].getContext('2d').getImageData(point.x,point.y,1,1).data[3]>18);
}
function startPan(event){
 const port=event.target.closest('.viewport');if(!port||event.button!==0)return;
 if(spaceHeld||desktop.tool==='hand'){
   viewDrag={x:event.clientX-desktop.dx,y:event.clientY-desktop.dy,port};
   port.setPointerCapture(event.pointerId);port.style.cursor='grabbing';event.preventDefault();
 }
}
main.addEventListener('pointerdown',startPan);
main.addEventListener('pointermove',event=>{
 if(!viewDrag)return;
 desktop.dx=event.clientX-viewDrag.x;desktop.dy=event.clientY-viewDrag.y;applyZoom();
});
function endPan(){viewDrag=null;setCursor()}
main.addEventListener('pointerup',endPan);
main.addEventListener('pointercancel',endPan);
main.addEventListener('click',event=>{
 const port=event.target.closest('.viewport');
 if(!port||spaceHeld||event.button!==0||menuWasOpen)return;
 const point=canvasPoint(event);
 if(desktop.tool==='zoom'){
   const r=port.getBoundingClientRect();
   zoomView(event.altKey?'zoomOut':'zoomIn',event.clientX-r.left-r.width/2,event.clientY-r.top-r.height/2);
 }else if(desktop.tool==='pick'&&point){
   const rgb=point.art.getContext('2d').getImageData(point.x,point.y,1,1).data.slice(0,3);
   desktop.sample='#'+Array.from(rgb,n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
   updateToolControls();announce('Sampled color '+desktop.sample);
 }else if(desktop.tool==='move'&&editing()&&(desktop.auto||event.ctrlKey||event.metaKey)){
   const hit=layersAt(point)[0];if(hit)pickLayer(hit);
 }
});
main.addEventListener('change',e=>{if(e.target.id==='autoSelect')desktop.auto=e.target.checked});
main.addEventListener('wheel',e=>{
 if(!e.target.closest('.viewport')||!e.altKey)return;
 e.preventDefault();zoomView(e.deltaY>0?'zoomOut':'zoomIn');
},{passive:false});
window.addEventListener('resize',()=>{closeMenus();applyZoom()});
window.addEventListener('blur',()=>{spaceHeld=false;endPan();closeMenus()});


// Shared English Windows menu inventory from CurioForge Menu Madness, Photoshop 26.x.
const psInventory="File\n  New…|Ctrl+N\n  Open…|Ctrl+O\n  Browse in Bridge…|Ctrl+Alt+O\n  Open As…|Ctrl+Alt+Shift+O\n  Open as Smart Object…\n  Open Recent\n    !Practice artwork.psd\n    -\n    Clear Recent File List\n  -\n  Close|Ctrl+W\n  Close All|Ctrl+Alt+W\n  Close Others|Ctrl+Alt+P\n  Close and Go to Bridge…|Ctrl+Shift+W\n  Save|Ctrl+S\n  Save As…|Ctrl+Shift+S\n  Save a Copy…|Ctrl+Alt+S\n  Revert|F12\n  -\n  Invite to Edit…\n  Share for Review\n  -\n  Export\n    Quick Export as PNG\n    Export As…|Ctrl+Alt+Shift+W\n    Export Preferences…\n    -\n    Save for Web (Legacy)…|Ctrl+Alt+Shift+S\n    -\n    Artboards to Files…\n    Artboards to PDF…\n    Layer Comps to Files…\n    Layer Comps to PDF…\n    Layers to Files…\n    -\n    Color Lookup Tables…\n    Data Sets as Files…\n    Paths to Illustrator…\n    Render Video…\n  -\n  Search Adobe Stock…\n  Search Adobe Express Templates…\n  -\n  Place Embedded…\n  Place Linked…\n  Package…\n  -\n  Automate\n    Batch…\n    PDF Presentation…\n    Create Droplet…\n    -\n    Generator Plugins\n      Image Assets\n    -\n    Crop and Straighten Photos\n    -\n    Contact Sheet II…\n    Conditional Mode Change…\n    Fit Image…\n    Lens Correction…\n    Merge to HDR Pro…\n    Photomerge…\n  Scripts\n    Image Processor…\n    -\n    Delete All Empty Layers\n    Flatten All Layer Effects\n    Flatten All Masks\n    Script Events Manager…\n    -\n    Load Files into Stack…\n    Load Multiple DICOM Files…\n    Statistics…\n    -\n    Browse…\n  Import\n    Variable Data Sets…\n    Video Frames to Layers…\n    Notes…\n    WIA Support…\n  -\n  File Info…|Ctrl+Alt+Shift+I\n  Version History\n  -\n  Print…|Ctrl+P\n  Print One Copy|Ctrl+Alt+Shift+P\n  -\n  Exit|Ctrl+Q\nEdit\n  Undo|Ctrl+Z\n  Redo|Ctrl+Shift+Z\n  Toggle Last State|Ctrl+Alt+Z\n  -\n  Fade…|Ctrl+Shift+F\n  -\n  Cut|Ctrl+X\n  Copy|Ctrl+C\n  Copy Merged|Ctrl+Shift+C\n  Paste|Ctrl+V\n  Paste Special\n    Paste without Formatting\n    Paste in Place|Ctrl+Shift+V\n    Paste Into|Ctrl+Alt+Shift+V\n    Paste Outside\n  Clear\n  -\n  Search|Ctrl+F\n  -\n  Check Spelling…\n  Find and Replace Text…\n  -\n  Fill…|Shift+F5\n  Stroke…\n  -\n  Content-Aware Fill…\n  Generative Fill…\n  Generate Image…\n  -\n  Content-Aware Scale|Ctrl+Alt+Shift+C\n  Puppet Warp\n  Perspective Warp\n  Free Transform|Ctrl+T\n  Transform\n    Again|Ctrl+Shift+T\n    Scale\n    Rotate\n    Skew\n    Distort\n    Perspective\n    Warp\n    Split Warp Horizontally\n    Split Warp Vertically\n    Split Warp Crosswise\n    Remove Warp Split\n    Convert warp anchor point\n    Toggle Guides\n    -\n    Rotate 180°\n    Rotate 90° Clockwise\n    Rotate 90° Counter Clockwise\n    -\n    Flip Horizontal\n    Flip Vertical\n  -\n  Auto-Align Layers…\n  Auto-Blend Layers…\n  Sky Replacement…\n  -\n  Define Brush Preset…\n  Define Pattern…\n  Define Custom Shape…\n  -\n  Purge\n    Clipboard\n    Histories\n    All\n    -\n    Video Cache\n  -\n  Adobe PDF Presets…\n  Presets\n    Preset Manager…\n    Migrate Presets\n    Export/Import Presets…\n  -\n  Remote Connections…\n  -\n  Color Settings…|Ctrl+Shift+K\n  OpenColorIO Settings…\n  Assign Profile…\n  Convert to Profile…\n  -\n  Keyboard Shortcuts…|Ctrl+Alt+Shift+K\n  Menus…|Ctrl+Alt+Shift+M\n  Toolbar…\n  Preferences\n    General…|Ctrl+K\n    Interface…\n    Workspace…\n    Tools…\n    History & Content Credentials…\n    File Handling…\n    Export…\n    Performance…\n    Image Processing…\n    Scratch Disks…\n    Cursors…\n    Transparency & Gamut…\n    Units & Rulers…\n    Guides, Grid & Slices…\n    Plug-Ins…\n    Type…\n    Enhanced Controls…\n    Technology Previews…\n    -\n    Camera Raw…\nImage\n  Mode\n    Bitmap\n    Grayscale\n    Duotone\n    Indexed Color\n    RGB Color\n    CMYK Color\n    Lab Color\n    Multichannel\n    -\n    8 Bits/Channel\n    16 Bits/Channel\n    32 Bits/Channel\n    -\n    Color Table…\n  -\n  Adjustments\n    Brightness/Contrast…\n    Levels…|Ctrl+L\n    Curves…|Ctrl+M\n    Exposure…\n    -\n    Vibrance…\n    Hue/Saturation…|Ctrl+U\n    Color Balance…|Ctrl+B\n    Black & White…|Ctrl+Alt+Shift+B\n    Photo Filter…\n    Channel Mixer…\n    Color Lookup…\n    -\n    Invert|Ctrl+I\n    Posterize…\n    Threshold…\n    Gradient Map…\n    Selective Color…\n    -\n    Shadows/Highlights…\n    HDR Toning…\n    -\n    Desaturate|Ctrl+Shift+U\n    Match Color…\n    Replace Color…\n    Equalize\n  Auto Tone|Ctrl+Shift+L\n  Auto Contrast|Ctrl+Alt+Shift+L\n  Auto Color|Ctrl+Shift+B\n  -\n  Image Size…|Ctrl+Alt+I\n  Canvas Size…|Ctrl+Alt+C\n  Image Rotation\n    180°\n    90° Clockwise\n    90° Counter Clockwise\n    Arbitrary…\n    -\n    Flip Canvas Horizontal\n    Flip Canvas Vertical\n  Crop\n  Trim…\n  Reveal All\n  -\n  Duplicate…\n  Apply Image…\n  Calculations…\n  -\n  Variables\n    Define…\n    Data Sets…\n  Apply Data Set…\n  -\n  Trap…\n  -\n  Analysis\n    Set Measurement Scale\n      Default\n      Custom…\n    -\n    Select Data Points\n      Custom…\n    -\n    Record Measurements\n    Ruler Tool\n    Count Tool\n    Place Scale Marker…\nLayer\n  New\n    Layer…|Ctrl+Shift+N\n    Background from Layer\n    Group…\n    Group from Layers…\n    Artboard…\n    Artboard from Group…\n    Artboard from Layers…\n    Frame from Layers…\n    Convert to Frame\n    -\n    Layer Via Copy|Ctrl+J\n    Layer Via Cut|Ctrl+Shift+J\n  -\n  Copy CSS\n  Copy SVG\n  -\n  Duplicate Layer…\n  Delete\n    Layer\n    Hidden Layers\n  -\n  Quick Export as PNG\n  Export As…\n  -\n  Rename Layer…\n  -\n  Layer Style\n    Blending Options…\n    -\n    Bevel & Emboss…\n    Stroke…\n    Inner Shadow…\n    Inner Glow…\n    Satin…\n    Color Overlay…\n    Gradient Overlay…\n    Pattern Overlay…\n    Outer Glow…\n    Drop Shadow…\n    -\n    Copy Layer Style\n    Paste Layer Style\n    Clear Layer Style\n    -\n    Global Light…\n    -\n    Create Layer\n    Hide All Effects\n    -\n    Scale Effects…\n  -\n  Smart Filter\n    Disable Smart Filters\n    Delete Filter Mask\n    Disable Filter Mask\n    Clear Smart Filters\n  -\n  New Fill Layer\n    Solid Color…\n    Gradient…\n    Pattern…\n  New Adjustment Layer\n    Brightness/Contrast…\n    Levels…\n    Curves…\n    Exposure…\n    -\n    Vibrance…\n    Hue/Saturation…\n    Color Balance…\n    Black & White…\n    Photo Filter…\n    Channel Mixer…\n    Color Lookup…\n    -\n    Invert…\n    Posterize…\n    Threshold…\n    Gradient Map…\n    Selective Color…\n  Layer Content Options…\n  -\n  Layer Mask\n    Reveal All\n    Hide All\n    Reveal Selection\n    Hide Selection\n    From Transparency\n    -\n    Delete\n    Apply\n    Disable\n    -\n    Unlink\n  Vector Mask\n    Reveal All\n    Hide All\n    Current Path\n    -\n    Delete\n    Disable\n    Unlink\n  Create Clipping Mask|Ctrl+Alt+G\n  Mask All Objects\n  -\n  Smart Objects\n    Convert to Smart Object\n    -\n    New Smart Object via Copy\n    Reveal in Explorer\n    Update Modified Content\n    Update All Modified Content\n    -\n    Edit Contents\n    Reset Transform\n    -\n    Relink to File…\n    Relink to Library Graphic…\n    Replace Contents…\n    Export Contents…\n    -\n    Embed Linked\n    Embed All Linked\n    -\n    Convert to Linked…\n    Convert to Layers\n    -\n    Stack Mode\n      None\n      Entropy\n      Kurtosis\n      Maximum\n      Mean\n      Median\n      Minimum\n      Range\n      Skewness\n      Standard Deviation\n      Summation\n      Variance\n    -\n    Rasterize\n  Video Layers\n    New Video Layer from File…\n    New Blank Video Layer\n    -\n    Insert Blank Frame\n    Duplicate Frame\n    Delete Frame\n    -\n    Replace Footage…\n    Interpret Footage…\n    -\n    Show Altered Video\n    Restore Frame\n    Restore All Frames\n    -\n    Reload Frame\n    Rasterize\n  -\n  Rasterize\n    Type\n    Shape\n    Fill Content\n    Vector Mask\n    Smart Object\n    Generative\n    Video\n    -\n    Layer Style\n    Layer\n    All Layers\n  -\n  New Layer Based Slice\n  -\n  Group Layers|Ctrl+G\n  Ungroup Layers|Ctrl+Shift+G\n  Hide Layers|Ctrl+,\n  -\n  Arrange\n    Bring to Front|Ctrl+Shift+]\n    Bring Forward|Ctrl+]\n    Send Backward|Ctrl+[\n    Send to Back|Ctrl+Shift+[\n    -\n    Reverse\n  -\n  Combine Shapes\n    Unite Shapes\n    Subtract Front Shape\n    Unite Shapes at Overlap\n    Subtract Shapes at Overlap\n  -\n  Align\n    Top Edges\n    Vertical Centers\n    Bottom Edges\n    -\n    Left Edges\n    Horizontal Centers\n    Right Edges\n  Distribute\n    Top Edges\n    Vertical Centers\n    Bottom Edges\n    -\n    Left Edges\n    Horizontal Centers\n    Right Edges\n    -\n    Horizontally\n    Vertically\n  -\n  Lock Layers…|Ctrl+/\n  -\n  Link Layers\n  Select Linked Layers\n  -\n  Merge Down|Ctrl+E\n  Merge Visible|Ctrl+Shift+E\n  Flatten Image\n  -\n  Matting\n    Color Decontaminate…\n    Defringe…\n    Remove Black Matte\n    Remove White Matte\nType\n  More from Adobe Fonts…\n  -\n  Panels\n    Character Panel\n    Paragraph Panel\n    Glyphs Panel\n    Character Styles Panel\n    Paragraph Styles Panel\n  -\n  Anti-Alias\n    None\n    Sharp\n    Crisp\n    Strong\n    Smooth\n    Windows LCD\n    Windows\n  Orientation\n    Horizontal\n    Vertical\n  OpenType\n    Standard Ligatures\n    Contextual Alternates\n    Discretionary Ligatures\n    Swash\n    Oldstyle\n    Stylistic Alternates\n    Titling Alternates\n    Ornaments\n    Ordinals\n    Fractions\n    Justification Alternates\n    Japanese 78\n    Japanese Expert\n    Japanese Traditional\n    Proportional Metrics\n    Kana\n    Roman Italics\n  -\n  Create Work Path\n  Convert to Shape\n  Rasterize Type Layer\n  Convert to Paragraph Text\n  -\n  Warp Text…\n  Match Font…\n  -\n  Font Preview Size\n    None\n    Small\n    Medium\n    Large\n    Extra Large\n    Huge\n  Language Options\n    Default Features\n    East Asian Features\n    Middle Eastern Features\n    -\n    Standard Vertical Roman Alignment\n    Tate-chu-yoko\n    -\n    Top-to-Top Leading\n    Bottom-to-Bottom Leading\n    -\n    LTR Arabic Digits - 123%\n    RTL Arabic Digits - %123\n    Hindi Digits\n    Farsi Digits\n    Kashidas\n    -\n    Default Direction\n    Left-to-Right Character Direction\n    Right-to-Left Character Direction\n  -\n  Update All Text Layers\n  Manage Missing Fonts\n  -\n  Paste Lorem Ipsum\n  -\n  Load Default Type Styles\n  Save Default Type Styles\nSelect\n  All|Ctrl+A\n  Deselect|Ctrl+D\n  Reselect|Ctrl+Shift+D\n  Inverse|Ctrl+Shift+I\n  -\n  All Layers|Ctrl+Alt+A\n  Deselect Layers\n  Find Layers|Ctrl+Alt+Shift+F\n  Isolate Layers\n  -\n  Color Range…\n  Focus Area…\n  Subject\n  Sky\n  -\n  Select and Mask…|Ctrl+Alt+R\n  Modify\n    Border…\n    Smooth…\n    Expand…\n    Contract…\n    Feather…|Shift+F6\n  Grow\n  Similar\n  -\n  Transform Selection\n  Edit in Quick Mask Mode\n  -\n  Load Selection…\n  Save Selection…\nFilter\n  !Last Filter|Ctrl+Alt+F\n  -\n  Convert for Smart Filters\n  -\n  Neural Filters…\n  -\n  Filter Gallery…\n  Adaptive Wide Angle…|Ctrl+Alt+Shift+A\n  Camera Raw Filter…|Ctrl+Shift+A\n  Lens Correction…|Ctrl+Shift+R\n  Liquify…|Ctrl+Shift+X\n  Vanishing Point…|Ctrl+Alt+V\n  -\n  Blur\n    Average\n    Blur\n    Blur More\n    Box Blur…\n    Gaussian Blur…\n    Lens Blur…\n    Motion Blur…\n    Radial Blur…\n    Shape Blur…\n    Smart Blur…\n    Surface Blur…\n  Blur Gallery\n    Field Blur…\n    Iris Blur…\n    Tilt-Shift…\n    Path Blur…\n    Spin Blur…\n  Distort\n    Displace…\n    Pinch…\n    Polar Coordinates…\n    Ripple…\n    Shear…\n    Spherize…\n    Twirl…\n    Wave…\n    ZigZag…\n  Noise\n    Add Noise…\n    Despeckle\n    Dust & Scratches…\n    Median…\n    Reduce Noise…\n  Pixelate\n    Color Halftone…\n    Crystallize…\n    Facet\n    Fragment\n    Mezzotint…\n    Mosaic…\n    Pointillize…\n  Render\n    Flame…\n    Picture Frame…\n    Tree…\n    Clouds\n    Difference Clouds\n    Fibers…\n    Lens Flare…\n  Sharpen\n    Sharpen\n    Sharpen Edges\n    Sharpen More\n    Smart Sharpen…\n    Unsharp Mask…\n  Stylize\n    Diffuse…\n    Emboss…\n    Extrude…\n    Find Edges\n    Oil Paint…\n    Solarize\n    Tiles…\n    Trace Contour…\n    Wind…\n  Video\n    De-Interlace…\n    NTSC Colors\n  Other\n    Custom…\n    High Pass…\n    HSB/HSL\n    Maximum…\n    Minimum…\n    Offset…\nView\n  Proof Setup\n    Custom…\n    Working CMYK\n    Working Cyan Plate\n    Working Magenta Plate\n    Working Yellow Plate\n    Working Black Plate\n    Working CMY Plates\n    -\n    Legacy Macintosh RGB (Gamma 1.8)\n    Internet Standard RGB (sRGB)\n    Monitor RGB\n    -\n    Color Blindness - Protanopia-type\n    Color Blindness - Deuteranopia-type\n  Proof Colors|Ctrl+Y\n  Gamut Warning|Ctrl+Shift+Y\n  -\n  Pixel Aspect Ratio\n    Custom Pixel Aspect Ratio…\n    Delete Pixel Aspect Ratio…\n    Reset Pixel Aspect Ratios…\n    -\n    Square\n    D1/DV NTSC (0.91)\n    D1/DV PAL (1.09)\n    D1/DV NTSC Widescreen (1.21)\n    HDV 1080/DVCPRO HD 720 (1.33)\n    D1/DV PAL Widescreen (1.46)\n    Anamorphic 2:1 (2)\n    DVCPRO HD 1080 (1.5)\n  Pixel Aspect Ratio Correction\n  32-bit Preview Options…\n  -\n  Zoom In|Ctrl++\n  Zoom Out|Ctrl+-\n  Fit on Screen|Ctrl+0\n  Fit Layer(s) on Screen\n  Fit Artboard on Screen\n  100%|Ctrl+1\n  200%\n  Print Size\n  Actual Size\n  -\n  Flip Horizontal\n  Pattern Preview\n  Screen Mode\n    Standard Screen Mode\n    Full Screen Mode With Menu Bar\n    Full Screen Mode\n  -\n  Extras|Ctrl+H\n  Show\n    Layer Edges\n    Selection Edges\n    Target Path|Ctrl+Shift+H\n    Grid|Ctrl+'\n    Guides|Ctrl+;\n    Canvas Guides\n    Artboard Guides\n    Artboard Names\n    Count\n    Smart Guides\n    Slices\n    Notes\n    Pixel Grid\n    Pattern Preview Tile Bounds\n    Mesh\n    Edit Pins\n    -\n    All\n    None\n    -\n    Show Extras Options…\n  -\n  Rulers|Ctrl+R\n  -\n  Snap|Ctrl+Shift+;\n  Snap To\n    Guides\n    Grid\n    Layers\n    Slices\n    Document Bounds\n    -\n    All\n    None\n  -\n  Guides\n    Edit Selected Guides\n    Lock Guides|Ctrl+Alt+;\n    Clear Guides\n    Clear Selected Guides\n    Clear Selected Artboard Guides\n    Clear Canvas Guides\n    -\n    New Guide…\n    New Guide Layout…\n    New Guides From Shape\n  -\n  Lock Slices\n  Clear Slices\nPlugins\n  Plugins Panel\n  -\n  Browse Plugins…\n  Manage Plugins…\nWindow\n  Arrange\n    Tile All Vertically\n    Tile All Horizontally\n    2-up Horizontal\n    2-up Vertical\n    3-up Horizontal\n    3-up Vertical\n    3-up Stacked\n    4-up\n    6-up\n    -\n    Consolidate All to Tabs\n    -\n    Cascade\n    Tile\n    Float in Window\n    Float All in Windows\n    -\n    Match Zoom\n    Match Location\n    Match Rotation\n    Match All\n    -\n    New Window for Practice artwork.psd\n  Workspace\n    Core Tools\n    Essentials (Default)\n    Graphic and Web\n    Motion\n    Painting\n    Photography\n    -\n    Reset Essentials\n    New Workspace…\n    Delete Workspace…\n    Keyboard Shortcuts & Menus…\n    -\n    Lock Workspace\n  -\n  Find Extensions on Exchange (legacy)…\n  Extensions (legacy)\n    !No extensions installed\n  -\n  Actions|Alt+F9\n  Adjustments\n  Brush Settings|F5\n  Brushes\n  Channels\n  Character\n  Character Styles\n  Clone Source\n  Color|F6\n  Comments\n  Content Credentials (Beta)\n  Glyphs\n  Gradients\n  Histogram\n  History\n  Info|F8\n  Layer Comps\n  Layers|F7\n  Libraries\n  Materials\n  Measurement Log\n  Navigator\n  Notes\n  Paragraph\n  Paragraph Styles\n  Paths\n  Patterns\n  Properties\n  Shapes\n  Styles\n  Swatches\n  Timeline\n  Tool Presets\n  Version History\n  -\n  Options\n  Tools\n  Contextual Task Bar\n  -\n  !Practice artwork.psd\nHelp\n  Photoshop Help…|F1\n  Hands-on Tutorials…\n  -\n  What's New…\n  -\n  About Photoshop…\n  About Plug-In\n    Camera Raw…\n  System Info…\n  GPU Compatibility…\n  -\n  Generative AI Terms…\n  -\n  Manage My Account…\n  Sign In…\n  -\n  Updates…\n";
const menuLabels={file:'File',edit:'Edit',image:'Image',layer:'Layer',type:'Type',select:'Select',filter:'Filter',view:'View',plugins:'Plugins',window:'Window',help:'Help'};
const modelMenus={},menuPaths={};
function parseDesktopMenus(){
 let stack=[];
 for(const line of psInventory.split('\n')){
   if(!line.trim())continue;
   const depth=(line.length-line.trimStart().length)/2;
   let [name,key='']=line.trim().split('|');
   name=name.replace(/^[!@]/,'');
   if(!depth){
     const root=name.toLowerCase();stack=[{id:root,items:[],path:name}];
     modelMenus[root]=stack[0];continue;
   }
   const parent=stack[depth-1],id='m'+Object.keys(menuPaths).length;
   const node={id,items:[],path:parent.path+'/'+name,name,key};
   parent.items.push(node);stack[depth]=node;
   if(name!=='-'){modelMenus[id]=node;menuPaths[node.path]=id}
 }
}
parseDesktopMenus();
const canAdd=(s=editing()?labNow().work:null)=>!!s&&!s.at&&s.pick!=='spare'&&!(data.page===4&&data.client.phase===0);
const canEdit=()=>editing()&&!!labNow().work.at;
const masks=['Solid Color…','Gradient…','Pattern…'];
const adjustments=['Brightness/Contrast','Levels','Curves','Exposure','Vibrance','Hue/Saturation','Color Balance','Black & White','Photo Filter','Channel Mixer','Color Lookup','Invert','Posterize','Threshold','Gradient Map','Selective Color'];
const modes=['Normal','Dissolve','-','Darken','Multiply','Color Burn','Linear Burn','Darker Color','-','Lighten','Screen','Color Dodge','Linear Dodge (Add)','Lighter Color','-','Overlay','Soft Light','Hard Light','Vivid Light','Linear Light','Pin Light','Hard Mix','-','Difference','Exclusion','Subtract','Divide','-','Hue','Saturation','Color','Luminosity'];
function menuEntries(id,point){
 const ed=editing(),l=labNow(),w=ed?l.work:null,isAdj=w?.pick==='adj',has=canEdit(),cv=!!main.querySelector('.viewport');
 const curId=currentId(),order=ed?projects[curId].stack:[],pos=has?order.indexOf(w.at):-1;
 const canSave=ed&&data.page!==1&&!activeExercise(curId),panel=deskState;
 const it=(s,action='',enabled=false,key='',args={})=>menuItem(s,action,key,!!enabled,args);
 const plain=s=>s==='-'?'-':it(s);
 const sub=(s,ref,available=true)=>it(s,'submenu',true,'',{sub:ref,dim:!available});
 const layerScope=w?.clip?'Release Clipping Mask':'Create Clipping Mask';
 const clip=it(layerScope,'clip',has&&isAdj,modifier+'+'+altKey+'+G');
 const vis=it(w?.hidden.includes(w?.pick)?'Show Layer':'Hide Layer','visibility',ed,'Ctrl+,');
 const adjust=it('Brightness/Contrast…','add',canAdd());
 const all=it('Show All Layers','showAll',ed&&w.hidden.length);
 const change=it('Edit Adjustment…','properties',has);
 const orderMenu=sub('Arrange',menuPaths['Layer/Arrange'],isAdj);
 const deleteLayer=it('Delete Layer','remove',isAdj||w?.pick==='spare','Delete');
 const pickMenu=()=>layerOrder(curId,w).map(k=>it(names[k],'pickLayer',true,'',{keyId:k,tick:k===w.pick}));
 const disabledList=names=>names.map(plain);
 const commands={
  'File/Save':['saveAs',canSave],'File/Save As…':['saveAs',canSave],'File/Save a Copy…':['saveAs',canSave],
  'File/Revert':['reset',ed],
  'Edit/Undo':['undo',ed&&journal[curId].past.length>0],'Edit/Redo':['redo',ed&&journal[curId].future.length>0],
  'Edit/Keyboard Shortcuts…':['shortcuts',true],
  'Layer/Delete/Layer':['remove',isAdj||w?.pick==='spare'],
  'Layer/New Adjustment Layer/Brightness/Contrast…':['newLayerDialog',canAdd()],
  'Layer/Layer Content Options…':['properties',has&&isAdj],
  'Layer/Create Clipping Mask':['clip',isAdj&&has,{},layerScope],
  'Layer/Hide Layers':['visibility',ed,{},w?.hidden.includes(w?.pick)?'Show Layers':'Hide Layers'],
  'Layer/Arrange/Bring to Front':['front',isAdj&&pos>0],
  'Layer/Arrange/Bring Forward':['up',isAdj&&pos>0],
  'Layer/Arrange/Send Backward':['down',isAdj&&pos<order.length-1],
  'Layer/Arrange/Send to Back':['bottom',isAdj&&pos<order.length-1],
  'View/Zoom In':['zoomIn',cv],'View/Zoom Out':['zoomOut',cv],'View/Fit on Screen':['fit',cv],'View/100%':['actual',cv],
  'View/200%':['doubleZoom',cv],
  'Window/Workspace/Reset Essentials':['resetPanels',cv],
  'Window/Workspace/Essentials (Default)':['resetPanels',cv,{tick:cv}],
  'Window/Tools':['toolsToggle',cv,{tick:cv&&desktop.tools}],
  'Window/Options':['optionsToggle',cv,{tick:cv&&!panel.noOptions}],
  'Window/Adjustments':['panelWindow',ed,{name:'adj',tick:ed&&desktop.panels&&desktop.tab==='Adjustments'&&!panel.props}],
  'Window/History':['panelWindow',ed,{name:'history',tick:ed&&desktop.panels&&desktop.tab==='History'&&!panel.props}],
  'Window/Properties':['panelWindow',ed,{name:'props',tick:ed&&desktop.panels&&desktop.tab==='Properties'&&!panel.props}],
  'Window/Layers':['panelWindow',ed,{name:'layers',tick:ed&&desktop.layers&&!panel.layers}],
  'Help/Photoshop Help…':['help',true]
 };
 const isEnabled=node=>node.items.length?node.items.some(isEnabled):!!commands[node.path]?.[1];
 const node=modelMenus[id];
 if(node){
   return node.items.map(child=>{
    if(child.name==='-')return '-';
    if(child.items.length)return sub(child.name,child.id,isEnabled(child));
    const [action='',on=false,attrs={},alt]=commands[child.path]||[];
    const label=child.name==='Practice artwork.psd'?(ed?projects[curId].name+'.psd':'No open project'):alt||child.name;
    return it(label,action,on,child.key.replace('Ctrl',modifier),attrs);
   });
 }
 if(id==='new')return [...disabledList(masks),'-',...adjustments.flatMap((s,j)=>[...([4,11].includes(j)?['-']:[]),j===0?adjust:it(s+'…')])];
 if(id==='context'||id==='panelMenu'){
   const common= [it('Blending Options…'),'-',it('Duplicate Layer…'),deleteLayer,it('Group from Layers…'),'-',it('Quick Export as PNG'),it('Export As…'),'-',it('Convert to Smart Object'),it('Rasterize Layer'),it('Rasterize Layer Style'),'-',clip,it('Link Layers'),it('Select Linked Layers'),'-',it('Copy Layer Style'),it('Paste Layer Style'),it('Clear Layer Style'),'-',it('Merge Down'),it('Merge Visible'),it('Flatten Image')];
   const clipTools=[vis,it('Show Only This Layer','solo',ed,altKey+'+click eye'),all];
   if(id==='panelMenu')return [it('New Layer…'),it('New Group…'),it('New Group from Layers…'),it('New Artboard…'),it('New Artboard from Layers…'),it('New Frame from Layers…'),'-',...common.slice(1),'-',it('Animation Options…'),it('Panel Options…'),it('Close','layersToggle',true),it('Close Tab Group','layersToggle',true)];
   const nearby=has&&!isAdj&&w.pick!==w.at?[it('Move adjustment above '+names[w.pick],'moveHere',true)]:[];
   return [common[0],'-',...clipTools,...(w.pick==='spare'?[deleteLayer]:isAdj?[change,clip,orderMenu,it('Reset Adjustment','resetValues',has),deleteLayer]:[sub('New Adjustment Layer',menuPaths['Layer/New Adjustment Layer'],canAdd()),...nearby,clip]),'-',
    ...common.slice(2).filter(e=>e!==clip&&e!==deleteLayer),'-',sub('Color','colors',false),sub('Mask','masks',false),it('Copy CSS'),it('Copy SVG')];
 }
 if(id==='colors')return disabledList(['No Color','Red','Orange','Yellow','Green','Blue','Violet','Gray','Magenta','Fuchsia','Seafoam','Indigo']);
 if(id==='masks')return disabledList(['Disable Layer Mask','Delete Layer Mask','Apply Layer Mask','Add Mask To Selection','Subtract Mask From Selection','Intersect Mask With Selection','Select and Mask…','Mask Options…']);
 if(id==='modes')return disabledList(modes);
 if(id==='kind')return disabledList(['Kind','Name','Effect','Mode','Attribute','Color','Smart Object','Selected','Artboard']);
 if(id==='fx')return disabledList(['Blending Options…','-','Bevel & Emboss…','Stroke…','Inner Shadow…','Inner Glow…','Satin…','Color Overlay…','Gradient Overlay…','Pattern Overlay…','Outer Glow…','Drop Shadow…']);
 if(id==='adjPanel')return [...adjustments.map((s,j)=>j===0?adjust:it(s+'…')),'-',it('Add Mask by Default'),it('Clip to Layer'),it('Auto-Select Parameter'),it('Auto-Select Targeted Adjustment Tool'),'-',it('Show Presets','fold',true,'',{name:'presets',tick:!panel.presets}),it('Show as List','adjustList',true,'',{tick:panel.list}),it('Close','fold',true,'',{name:'adj'}),it('Close Tab Group','fold',true,'',{name:'adj'})];
 if(id==='historyMenu')return [it('Undo','undo',journal[curId].past.length>0),it('Redo','redo',journal[curId].future.length>0),'-',it('Close','fold',true,'',{name:'props'})];
 if(id==='propMenu')return [change,clip,it('Reset Adjustment','resetValues',has),it('Auto Options…'),it('Save Preset…'),it('Load Preset…'),'-',it('Close','fold',true,'',{name:'props'})];
 if(id==='chooseArtwork')return ed?pickMenu():[];
 if(id==='canvas'){
   const hits=layersAt(point).map(k=>it('Select '+names[k],'pickLayer',true,'',{keyId:k,tick:k===w?.pick}));
   return [...hits,...(ed?[sub('Choose Layer','chooseArtwork'),'-']:[]),it('Fit on Screen','fit',cv,'Ctrl+0'),it('100%','actual',cv,'Ctrl+1'),it('200%','doubleZoom',cv),it('Zoom In','zoomIn',cv,'Ctrl++'),it('Zoom Out','zoomOut',cv,'Ctrl+-')];
 }
 if(id.startsWith('tools_')){
   const def=toolRows.find(k=>k[0]===id.slice(6));
   return def?def[1].split('|').map((s,k)=>it(s+' Tool','tool',!k&&def[3]&&(def[0]!=='move'||ed),def[2],{name:def[0]})):[];
 }
 return [];
}


// The brief is independent of the simulated canvas, so tools keep their familiar positions.
const oldGlyph=icon;
const gameGlyphs={"move": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"move\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M10.69,3.86h2.38c.38,0,.49-.24.25-.53L10.45.22c-.18-.24-.53-.29-.77-.11-.04.03-2.97,3.22-2.97,3.22-.24.29-.14.53.25.53h2.37v5.49H3.81v-2.39c0-.38-.24-.49-.53-.25L.24,9.58c-.24.18-.29.53-.11.77.03.04,3.15,2.95,3.15,2.95.29.24.53.14.53-.25v-2.33h5.51v5.49h-2.36c-.38,0-.51.25-.27.55l2.87,2.99c.16.25.5.32.74.16.05-.03,2.83-3.19,2.83-3.19.26-.28.16-.51-.23-.51h-2.21v-5.49h5.49v2.33c0,.38.24.49.53.25l3.04-2.74c.24-.18.29-.53.11-.77-.03-.04-3.15-3.09-3.15-3.09-.29-.24-.53-.14-.53.25v2.4h-5.49V3.86Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path></svg></svg>", "rectangular-marquee": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"rectangular-marquee\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M0,11.18h1.76v3.53H0v-3.53ZM0,5.29h1.76v3.53H0v-3.53ZM1.76,18.24v-1.18H0v2.35C0,19.74.26,20,.59,20h2.35v-1.76h-1.18ZM5.29,18.24h3.53v1.76h-3.53v-1.76ZM11.18,18.24h3.53v1.76h-3.53v-1.76ZM18.24,5.29h1.76v3.53h-1.76v-3.53ZM18.24,11.18h1.76v3.53h-1.76v-3.53ZM18.24,17.06v1.18h-1.18v1.76h2.35c.32,0,.59-.26.59-.59v-2.35h-1.76ZM19.41,0h-2.35v1.76h1.18v1.18h1.76V.59C20,.26,19.74,0,19.41,0ZM11.18,0h3.53v1.76h-3.53V0ZM5.29,0h3.53v1.76h-3.53V0ZM2.94,0H.59C.26,0,0,.26,0,.59v2.35h1.76v-1.18h1.18V0Z\" fill=\"#dedede\" fill-rule=\"evenodd\" stroke-width=\"0px\"></path></svg></svg>", "elliptical-marquee": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"elliptical-marquee\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M10,18.75c-.77,0-1.54-.07-2.29-.24-.11-.02-.11-.38-.08-.71.03-.27.08-.47.13-.47.74.16,1.49.25,2.25.25.76,0,1.51-.08,2.25-.25.06,0,.16.38.2.71.03.29,0,.46-.08.48-.78.16-1.58.24-2.37.24ZM5.54,17.87c-1.74-.68-3.21-1.9-4.19-3.48v-.03c.21-.25.47-.46.75-.62.74,1.6,2.15,2.79,3.84,3.26l-.41.87h0ZM14.45,17.85l-.4-.83c1.63-.41,2.99-1.54,3.7-3.07l.12-.2s.02-.01.03-.01c.3.13.57.33.78.57,0,.01,0,.02,0,.02-.95,1.64-2.45,2.88-4.23,3.52h0ZM.54,12.55c-.08,0-.13-.02-.14-.05C.13,11.69,0,10.85,0,10c.02-.86.19-1.71.52-2.5,0,0,.02-.01.05-.01.34.03.67.13.97.28,0,0,0,.01,0,.02-.5,1.42-.51,2.97,0,4.39,0,.02,0,.03,0,.04-.29.2-.63.31-.98.33ZM19.54,12.49c-.37-.06-.72-.19-1.04-.39,0,0,0-.02,0-.02.47-1.41.45-2.94-.06-4.33l1.08-.25c.31.8.48,1.64.48,2.5,0,.84-.14,1.68-.41,2.47,0,.01-.02.02-.05.02h0ZM2.24,6.26c-.32-.17-.61-.4-.86-.67,0-.01,0-.02,0-.02.96-1.62,2.48-2.83,4.27-3.41l.32.93c-1.63.5-2.97,1.65-3.72,3.18,0,0,0,0-.02,0ZM17.71,6.25h-.01c-.69-1.55-2-2.72-3.61-3.24l.4-.89c1.79.59,3.28,1.84,4.17,3.49v.02c-.27.26-.59.47-.94.62ZM7.84,2.65c-.07,0-.15-.32-.18-.62-.03-.23-.03-.51.06-.52.75-.17,1.52-.26,2.29-.25.69.01,1.38.11,2.05.28l.2.05c.07.01.09.16.07.4-.03.3-.14.65-.23.65h0c-1.4-.28-2.85-.27-4.25.02h0Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path></svg></svg>", "lasso": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"lasso\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M5.3,20.03h-1.31s1.63-1.79,1.55-2.75c-.05-.69-1.02-1.35-1.43-1.63-.15.01-.29.02-.45.02C1.68,15.67.06,14.66.06,13.42c.04-.62.38-1.19.92-1.51C.3,10.92-.06,9.74-.03,8.53c.11-2.3,1.28-4.42,3.17-5.74C5.32,1.16,7.92.19,10.64,0c.36-.03.71-.04,1.04-.04,5.2,0,8.33,3.16,8.36,6.22-.16,2.16-1.32,4.13-3.13,5.33-2.17,1.62-4.77,2.56-7.48,2.69-.47.02-.88.04-1.24.04-.44,0-.81-.02-1.15-.05-.39.57-.97.99-1.63,1.18.54.47.94,1.08,1.17,1.76-.23,1.04-.67,2.03-1.28,2.9ZM2.14,12.63c-.36.13-.6.46-.63.85,0,.72.67,1.04,2.19,1.04h.19c-.44-.56-.93-1.09-1.45-1.59h0s-.1-.11-.1-.11h0s-.19-.19-.19-.19h0ZM3.68,12.35c-.14,0-.26,0-.38.01.64.67,1.4,1.54,1.78,2.01.45-.06.79-.46.77-.92,0-.74-.71-1.1-2.17-1.1ZM3.67,11.17c1.41-.14,2.78.54,3.51,1.76.4.03.79.05,1.22.05.3,0,.64,0,1.01-.02,3.02-.12,5.88-1.41,7.95-3.61.86-.85,1.35-2,1.36-3.2-.14-1.33-.86-2.53-1.98-3.28-1.6-1.04-3.49-1.55-5.39-1.47-.28,0-.57,0-.87.03-3.17.16-6.11,1.68-8.07,4.17-.92,1.13-1.27,2.62-.95,4.04.15.66.43,1.28.84,1.83.09-.03.18-.05.27-.08.35-.12.71-.19,1.08-.2Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path></svg></svg>", "polygonal-lasso": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"polygonal-lasso\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M6.46,20.09c-.18,0-.35-.08-.48-.21-.1-.12-.16-.27-.14-.43.02-.16.1-.31.22-.41.13-.1.28-.21.43-.33l.03-.02c.99-.66,1.85-1.5,2.53-2.48-.13,0-.24.01-.33.01-.52.02-1.03-.13-1.45-.42-.42-.3-.74-.71-.92-1.19-1.24,1.16-2.7,2.05-4.3,2.61-.08.03-.16.05-.24.05-.25,0-.47-.14-.57-.36-.06-.14-.06-.3,0-.45.06-.15.18-.27.34-.33,1.86-.78,3.52-1.97,4.87-3.47.04-.08.08-.16.12-.24L.59,3.22c-.14-.22-.12-.51.06-.7.12-.13.29-.21.48-.21.09,0,.17.02.25.05l10.65,3.9L18.46.06c.12-.1.27-.16.42-.16.09,0,.17.02.25.05.22.09.37.3.37.55v10.84c0,.24-.15.46-.38.55l-7.82,3.66c-.21.1-.42.2-.64.28-.88,1.56-2.1,2.9-3.56,3.93l-.06.05-.19.15c-.11.09-.26.14-.4.14ZM8.63,12.38h-.02c-.09,0-.17,0-.26.02-.55.12-.95.59-.96,1.16-.04.52.2,1.02.62,1.31.2.13.44.19.68.18.35-.01.71-.07,1.05-.17.15-.35.23-.73.25-1.11.03-.38-.12-.76-.41-1.02-.26-.24-.6-.37-.96-.37ZM8.68,11.16c.65.02,1.27.27,1.75.71.55.48.85,1.19.81,1.92,0,.17-.03.35-.06.52l7.07-3.36V1.86l-5.68,5.54c-.12.1-.27.16-.42.16-.09,0-.17-.02-.25-.05L2.73,4.24l4.7,7.28c.37-.24.81-.36,1.25-.36h0Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path></svg></svg>", "object-selection": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"object-selection\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M10.73,6.7c1.1.42,2.13.99,3.08,1.68V3.59H4.24v9.58h4.79v-4.68c-.1-.88.53-1.68,1.41-1.79.1-.01.19-.01.29,0Z\" fill-rule=\"evenodd\" fill=\"#dedede\"></path><path d=\"M11.93,9.58c-.12-.12-.31-.11-.42,0-.06.06-.09.13-.08.21v9.95c0,.14.11.26.25.26h0c.07,0,.13-.03.18-.08l3.15-3.21h4.15c.23,0,.25-.38.12-.51-.11-.11-5.63-4.91-7.35-6.63Z\" fill-rule=\"evenodd\" fill=\"#dedede\"></path><path d=\"M1.84,15.56v-1.2H.64v1.86c0,.29.24.53.53.53h3.06v-1.2H1.84Z\" fill-rule=\"evenodd\" fill=\"#dedede\"></path><path d=\"M9.02,15.56h-2.99v1.2h2.99v-1.2Z\" fill=\"#dedede\"></path><path d=\"M17.4,4.19h-1.2v2.99h1.2v-2.99Z\" fill=\"#dedede\"></path><path d=\"M16.21,8.98v1.8l1.2,1.2v-2.99h-1.2Z\" fill-rule=\"evenodd\" fill=\"#dedede\"></path><path d=\"M1.84,4.19H.64v2.99h1.2v-2.99Z\" fill=\"#dedede\"></path><path d=\"M1.84,8.98H.64v2.99h1.2v-2.99Z\" fill=\"#dedede\"></path><path d=\"M16.81,0h-2.39v1.2h1.8v1.2h1.2V.6c0-.33-.27-.6-.6-.6Z\" fill-rule=\"evenodd\" fill=\"#dedede\"></path><path d=\"M12.62,0h-2.99v1.2h2.99V0Z\" fill=\"#dedede\"></path><path d=\"M7.83,0h-2.99v1.2h2.99V0Z\" fill=\"#dedede\"></path><path d=\"M3.04,0h-1.8c-.33,0-.6.27-.6.6v1.8h1.2v-1.2h1.2V0Z\" fill-rule=\"evenodd\" fill=\"#dedede\"></path></svg></svg>", "magic-wand": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"magic-wand\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M16.45.07l.91,1.86,2.27.87-2.27.87-.88,2.24-.88-2.24-2.27-.87,2.27-.87.86-1.86Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path><path d=\"M7.31.03l.8,1.98,2.06.79-2.06.79-.8,2.03-.8-2.03-2.06-.79,2.06-.79L7.31.03Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path><path d=\"M17.62,7.31l.64,1.63,1.65.63-1.65.63-.64,1.63-.64-1.63-1.65-.63,1.65-.63.64-1.63Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path><path d=\"M14.39,5.88c-.44-.43-1.02-.65-1.6-.65s-1.16.22-1.6.65L.75,16.18c-.44.43-.66,1-.66,1.57s.22,1.14.66,1.57c.44.43,1.02.65,1.6.65s1.16-.22,1.6-.65l10.45-10.3c.88-.87.88-2.28,0-3.15ZM13.58,8.23l-2.62,2.59-1.57-1.55,2.62-2.59c.21-.21.49-.32.79-.32s.58.11.79.32c.21.21.33.48.33.77s-.12.57-.33.77Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path></svg></svg>", "brush": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"brush\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><g data-name=\"brush tool ps\"><g data-name=\"brush tool ps\"><path d=\"M6.54,12A3.06,3.06,0,0,0,4,12.71a8,8,0,0,0-1.65,3A3.47,3.47,0,0,1,.22,18.61a.37.37,0,0,0-.21.44.57.57,0,0,0,.4.41c.36.09.78.17,1.22.24,1.61.26,4.62.46,6.67-1A4.26,4.26,0,0,0,10,15.88,4.21,4.21,0,0,0,6.54,12Z\" fill=\"#dedede\"></path><path d=\"M11.11,13.87C15.57,8.79,21.24,1.81,19.76.32S12.12,5.77,7.7,10.61A6.26,6.26,0,0,1,11.11,13.87Z\" fill=\"#dedede\"></path></g></g></svg></svg>", "hand": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"hand\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M18.02,6.06l-1.02,4.97c-.26-.25-1.44-.59-1.44-.8l-.03-8.25c.02-.53-.39-.97-.92-.99s-.97.39-.99.92c0,.02,0,.05,0,.07l.03,7.42s-1.94-.1-1.94-.12V.99c.02-.53-.39-.97-.92-.99-.53-.02-.97.39-.99.92,0,.02,0,.05,0,.07l.02,8.43c-.67,0-1.34.15-1.93.47V2.97c.05-.53-.35-.99-.88-1.04-.53-.05-.99.35-1.04.88,0,.05,0,.11,0,.16v9c-.07.38-.21.73-.42,1.05l-3.16-3.49c-.32-.57-1.04-.77-1.61-.46-.01,0-.03.02-.04.02-.44.19-.63.71-.44,1.14.04.1.11.19.19.27,0,0,1.65,2.16,3.95,5.74,2.25,3.51,4.54,3.74,6.76,3.74,6.82,0,7.33-6.55,7.33-6.55l1.22-6.89c.08-.54-.05-1.1-.66-1.25-.58-.16-.91.21-1.07.75Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path></svg></svg>", "zoom": "<svg aria-hidden=\"true\" class=\"tool-glyph\" data-glyph=\"zoom\" viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"currentColor\"  focusable=\"false\"><svg viewBox=\"0 0 20 20\" x=\"2\" y=\"2\" width=\"20\" height=\"20\" fill=\"#dedede\" stroke=\"none\"><path d=\"M18.85,19.99c-.41-.03-.81-.18-1.13-.44l-5.77-5.73c-3.43,2.41-8.17,1.57-10.58-1.86C-1.03,8.53-.2,3.79,3.24,1.38,6.67-1.02,11.41-.19,13.81,3.25c1.86,2.65,1.83,6.18-.06,8.8,1.28,1.27,3.45,3.38,4.74,4.64l.03.02c.59.58.98.96,1.04,1.01.26.35.79,1.23.1,1.92-.21.22-.5.34-.8.34ZM7.63,1.43c-3.42.05-6.15,2.86-6.1,6.27.05,3.35,2.75,6.05,6.1,6.1,1.26,0,2.49-.38,3.53-1.1.54-.44,1.03-.93,1.48-1.46.76-1.05,1.18-2.31,1.17-3.61,0-3.42-2.76-6.19-6.18-6.19Z\" fill=\"#dedede\" fill-rule=\"evenodd\"></path></svg></svg>", "quick-mask": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/></svg>", "lock-transparent": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M2.5 2.5h15v15h-15z\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M3 3h5v5H3zm10 0h4v5h-4zM8 8h5v5H8zm-5 5h5v4H3zm10 0h4v4h-4z\"></path></svg>", "lock-image": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"m8 11 6.8-8c1.4-1.6 3.7.2 2.3 1.9L10 13z\"></path><path d=\"M9.6 13c-.7 4.3-4.1 4.6-7.1 3.5C5 16 3.9 12.7 6.3 12z\" fill=\"currentColor\"></path></svg>", "lock-position": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M10 2v16M2 10h16M7 5l3-3 3 3M15 7l3 3-3 3M7 15l3 3 3-3M5 7l-3 3 3 3\"></path></svg>", "lock-all": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><rect x=\"4\" y=\"8\" width=\"12\" height=\"9\" rx=\"2\"></rect><path d=\"M7 8V6a3 3 0 0 1 6 0v2m-3 3v3\"></path></svg>", "linkLayers": "<svg aria-hidden=\"true\" viewBox=\"0 0 22 22\" ><path d=\"m9 14 6-6m-5-2 2-2a4 4 0 0 1 6 6l-2 2M8 9l-3 3a4 4 0 0 0 6 6l2-2\"></path></svg>", "layerFx": "<svg aria-hidden=\"true\" viewBox=\"0 0 22 22\" ><text x=\"2\" y=\"17\" fill=\"currentColor\" stroke=\"none\" font-style=\"italic\" font-size=\"18\">fx</text></svg>", "addMask": "<svg aria-hidden=\"true\" viewBox=\"0 0 22 22\" ><rect x=\"2\" y=\"5\" width=\"18\" height=\"13\" rx=\"1\"></rect><circle cx=\"11\" cy=\"11.5\" r=\"3\"></circle></svg>", "addAdjustment": "<svg aria-hidden=\"true\" viewBox=\"0 0 22 22\" ><circle cx=\"11\" cy=\"11\" r=\"8\"></circle><path fill=\"currentColor\" d=\"M11 3a8 8 0 0 1 0 16Z\"></path></svg>", "group": "<svg aria-hidden=\"true\" viewBox=\"0 0 22 22\" ><path d=\"M2 6h7l2 2h9v10H2Z\"></path></svg>", "newLayer": "<svg aria-hidden=\"true\" viewBox=\"0 0 22 22\" ><rect x=\"4\" y=\"4\" width=\"14\" height=\"14\"></rect><path d=\"M7 11h8m-4-4v8\"></path></svg>", "trash": "<svg aria-hidden=\"true\" viewBox=\"0 0 22 22\" ><path d=\"M4 6h14M8 6V4h6v2M6 7l1 12h8l1-12\"></path></svg>", "pixel": "<svg aria-hidden=\"true\" viewBox=\"0 0 18 18\" ><rect x=\"2.5\" y=\"3\" width=\"13\" height=\"12\" rx=\"1\"></rect><circle cx=\"6.5\" cy=\"7\" r=\".8\"></circle><path d=\"m4 13 3.5-3.5 2.2 2 2.5-3 2.5 3\"></path></svg>", "filterAdj": "<svg aria-hidden=\"true\" viewBox=\"0 0 18 18\" ><circle cx=\"9\" cy=\"9\" r=\"6.5\"></circle><path d=\"M9 2.5a6.5 6.5 0 0 0 0 13Z\" fill=\"currentColor\" stroke=\"none\"></path></svg>", "textFilter": "<svg aria-hidden=\"true\" viewBox=\"0 0 18 18\" ><path d=\"M3 4h12M3 4v2.4M15 4v2.4M9 4v10.5M6 14.5h6\"></path></svg>", "shapeFilter": "<svg aria-hidden=\"true\" viewBox=\"0 0 18 18\" ><path d=\"M4 4h10v10H4z\"></path><path fill=\"currentColor\" d=\"M2.5 2.5h3v3h-3zM12.5 2.5h3v3h-3zM12.5 12.5h3v3h-3zM2.5 12.5h3v3h-3z\"></path></svg>", "objectFilter": "<svg aria-hidden=\"true\" viewBox=\"0 0 18 18\" ><path d=\"M4 2.5h7l3 3V10M10.5 2.8V6h3m-6 8H4V2.5\"></path><path d=\"m9 10 3.2-1.4L16 10.3v4.5l-3.7 1.5L9 14.8zm0 0 3.3 1.6 3.7-1.3m-3.7 1.3v4.7\"></path></svg>", "al0": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M3.5 2v16\"></path><path class=\"bars\" d=\"M6 4h7v4H6zm0 7h11v4H6z\"></path></svg>", "al1": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M10 2v16\"></path><path class=\"bars\" d=\"M6 4h8v4H6zm-3 7h14v4H3z\"></path></svg>", "al2": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M16.5 2v16\"></path><path class=\"bars\" d=\"M7 4h7v4H7zM3 11h11v4H3z\"></path></svg>", "al3": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M2 3.5h16\"></path><path class=\"bars\" d=\"M4 6h4v7H4zm7 0h4v11h-4z\"></path></svg>", "al4": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M2 10h16\"></path><path class=\"bars\" d=\"M4 6h4v8H4zm7-3h4v14h-4z\"></path></svg>", "al5": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path d=\"M2 16.5h16\"></path><path class=\"bars\" d=\"M4 7h4v7H4zm7-4h4v11h-4z\"></path></svg>", "al6": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path class=\"bars\" d=\"M2 4h2v12H2zm14 0h2v12h-2z\"></path><path d=\"M6 10h8m-6-2-2 2 2 2m4-4 2 2-2 2\"></path></svg>", "al7": "<svg aria-hidden=\"true\" viewBox=\"0 0 20 20\" ><path class=\"bars\" d=\"M4 2h12v2H4zm0 14h12v2H4z\"></path><path d=\"M10 6v8m-2-6 2-2 2 2m-4 4 2 2 2-2\"></path></svg>"};
const deskDefaults={props:false,adj:false,layers:false,wide:false,presets:true,single:false,list:false,noOptions:false,compact:false,brief:false};
const deskState={...deskDefaults};
Object.assign(vectors,{
 rightArrow:'M9 5L16 12L9 19',disclosure:'M5 9L12 16L19 9',panelRight:'M5 6l6 6-6 6M13 6l6 6-6 6',panelLeft:'M19 6l-6 6 6 6M11 6l-6 6 6 6',
 report:'M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3',path:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15M15 6v15',
 levels:'M2 20h20M4 16v3M7 13v6M10 7v12M13 10v9M16 4v15M19 15v4',curves:'M3 3h18v18H3zM4 19c10-2 6-13 16-14M8 3v18M15 3v18M3 9h18M3 15h18',exposure:'M3 3h18v18H3Z M3 21L21 3M7 8h5m-2.5-2.5v5M13 16h5',
 vibrance:'M2 4h20L12 21zM6 7h12l-6 9z',hue:'M3 5h18v5H3zM3 14h18v5H3zM7 5v5M11 5v5M15 5v5M13 14v5M16 14v5M19 14v5',
 balance:'M12 2v19M6 21h12M3 6h18M6 6l-4 9h8zM18 6l-4 9h8z',bw:'M3 3h18v18H3zM12 3v18M15 3v18M18 3v18',photo:'M2 6h14v11H2zM8 17v4M5 21h6M13 10a5 5 0 1 0 10 0a5 5 0 1 0-10 0',
 channel:'M7 8a5 5 0 1 0 10 0A5 5 0 1 0 7 8M2 16a5 5 0 1 0 10 0A5 5 0 1 0 2 16M12 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0',lookup:'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',
 invert:'M3 3h18v18H3zM3 21L21 3M5 12l6-7M9 21l11-11M13 21l7-7M17 21l3-3',posterize:'M2 20V4h20v16zM2 17h6v-5h7V7h7M9 16h12M15 12h7',threshold:'M2 4h20v16H2zM3 16l6-9 3 7 4-4 5 7M6 17h13',
 gradient:'M3 4h18v16H3zM6 4v16M8 4v16M11 4v16M15 4v16M19 4v16',selective:'M3 5h18v14H3zM3 19L21 5M4 14l9-8M11 18l9-8',
 artLock:'M5 4v15h15M2 9h13v13M13 3h8v8M21 3l-9 9',
 pointer:'M6 3l14 12-7-1 3 6-3 1-3-6-4 5Z',crop:'M6 2v16h16M2 6h16v16M7 17L21 3',
 frame:'M2 5h20v14H2zM2 5l20 14M2 19L22 5',heal:'M5 20Q1 16 4 13L13 4Q16 1 20 5Q23 8 20 11L11 20Q8 23 5 20ZM8 9l7 7M10 7l7 7M6 15h.1M17 8h.1',
 stamp:'M4 20h16M3 17v-3l6-1v-3a4 5 0 1 1 6 0v3l6 1v3Z',histBrush:'M3 12a8 8 0 1 1 8 8M2 7v6h6M3 21l6-9 7-5-4 8z',erase:'M2 14L13 3l9 8-10 10H8zM7 9l9 8M12 21h10',
 drop:'M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0C19 11 15 7 12 2ZM8 15q0 3 3 3',dodge:'M2 22l9-9M9 9a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0',
 pen:'M3 21l3-12 10-4 4 4-4 10-13 2zM3 21l7-7M9 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0M14 3l7 7',
 typeTool:'M4 8V4h16v4M12 4v16M8 20h8',rect:'M3 5h18v14H3z',screen:'M2 4h20v15H2zM9 22h6',linkMini:'M9 15l6-6M5 12l-2 2a5 5 0 0 0 7 7l3-3M19 12l2-2a5 5 0 0 0-7-7l-3 3',
 clipPS:'M2 7h12v14H2zM11 3h10v13h-4M4 3v11h7M8 10l4 4-4 4',bin:'M4 7h16M7 7l1 14h8l1-14M9 3h6',
 toggle:'M12 2a5 5 0 0 0-5 5v10a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5zM10 16h4M10 18h4',ruler:'M2 6h20v12H2zM6 6v6M10 6v4M14 6v6M18 6v4',
});
function glyph(sym){return gameGlyphs[sym]||oldGlyph(sym)}
function inactive(label,sym,more=''){
 return '<button type="button" class="ps-ghost" aria-label="'+label+'" title="'+label+' · Unavailable for this task" disabled '+more+'>'+glyph(sym)+'</button>'
}
function pbutton(action,label,sym,extra='',enable=true,cls=''){
 return cmdButton(action,glyph(sym),'','ps-glyph '+cls,'title="'+label+'" aria-label="'+label+'" '+extra+(enable?'':' disabled'));
}
function popupIcon(id,label,sym,cls=''){
 return pbutton('psMenu',label,sym,'data-group="'+id+'" aria-haspopup="menu"',true,cls)
}
const toolRows=[
 ['move','Move|Artboard','V',true],['rectangular-marquee','Rectangular Marquee|Elliptical Marquee|Single Row Marquee|Single Column Marquee','M'],['lasso','Lasso|Polygonal Lasso|Magnetic Lasso','L'],['object-selection','Object Selection|Quick Selection|Magic Wand','W'],
 ['crop','Crop|Perspective Crop|Slice|Slice Select','C'],['frame','Frame','K'],['pick','Eyedropper|Color Sampler|Ruler|Note|Count','I',true],['heal','Spot Healing Brush|Remove|Healing Brush|Patch|Content-Aware Move|Red Eye','J'],
 ['brush','Brush|Pencil|Color Replacement|Mixer Brush','B'],['stamp','Clone Stamp|Pattern Stamp','S'],['histBrush','History Brush|Art History Brush','Y'],['erase','Eraser|Background Eraser|Magic Eraser','E'],
 ['gradient','Gradient|Paint Bucket','G'],['drop','Blur|Sharpen|Smudge',''],['dodge','Dodge|Burn|Sponge','O'],['pen','Pen|Freeform Pen|Curvature Pen|Add Anchor Point|Delete Anchor Point|Convert Point','P'],
 ['typeTool','Horizontal Type|Vertical Type|Horizontal Type Mask|Vertical Type Mask','T'],['pointer','Path Selection|Direct Selection','A'],['rect','Rectangle|Ellipse|Triangle|Polygon|Line|Custom Shape','U'],['hand','Hand|Rotate View','H',true],['zoom','Zoom','Z',true]
];
function toolStrip(ed){
 const bits=toolRows.map(([key,labels,letter,use])=>{
   const title=labels.split('|')[0]+' tool'+(letter?' ('+letter+')':'');
   const legal=!!use&&(key!=='move'||ed);
   return '<span class="tool-stack'+(labels.includes('|')?' has-family':'')+'" data-stack="'+key+'" title="'+title+(legal?'':' · Unavailable in this task')+'">'+pbutton('tool',title,key,'data-name="'+key+'" aria-pressed="'+(desktop.tool===key)+'"',legal)+'</span>'
 }).join('');
 const swatches='<div class="swatches" title="Foreground / background colors" style="--sample:'+desktop.sample+'"><span></span><i></i><b>↔</b></div>';
 return '<div class="tool-layout">'+pbutton('railWide',deskState.wide?'One-column toolbar':'Two-column toolbar',deskState.wide?'panelLeft':'panelRight')+'</div><div class="ps-tools">'+bits+inactive('Edit Toolbar','more')+'</div>'+swatches+inactive('Quick Mask Mode (Q)','quick-mask')+inactive('Screen Mode (F)','screen')
}
function updateToolControls(){
 const rail=$('toolRail');if(!rail)return;
 const ed=editing(),tool=desktop.tool,b=rail.parentElement;
 rail.hidden=!desktop.tools;b.classList.toggle('rail-closed',!desktop.tools);
 b.classList.toggle('two-tools',deskState.wide);
 b.classList.toggle('dock-closed',!b.querySelector('.panel,.question'));
 rail.innerHTML=toolStrip(ed);
 let group=pbutton('tool',toolNames[tool]+' tool',tool,'data-name="'+tool+'"')+'<span class="small-caret">▾</span>';
 if(tool==='move')group+='<label><input type="checkbox" id="autoSelect" '+(desktop.auto?'checked':'')+'>Auto-Select</label><span class="fake-field">Layer &nbsp; ▾</span><label class="faux"><input type="checkbox" disabled>Show Transform Controls</label><div class="alignment">'+alignment.map(([title,key])=>inactive(title,key)).join('')+inactive('Additional alignment options','more')+'</div>';
 if(tool==='zoom'||tool==='hand')group+=cmdButton('actual','100%')+cmdButton('fit','Fit Screen')+'<button disabled>Fill Screen</button><label class="faux"><input type="checkbox" disabled>Zoom All Windows</label>';
 if(tool==='pick')group+='<span>Sample Size</span><span class="fake-field">Point Sample ▾</span><span>Sample</span><span class="fake-field">All Layers ▾</span><b id="sampleLabel">'+desktop.sample+'</b>';
 let last=ed&&labNow().last?button('oldResult','Last score','mini-act'):'';
 const bar=$('optionBar');bar.hidden=deskState.noOptions;
 bar.innerHTML='<div class="ps-option-field">'+group+'</div><div class="ps-option-end">'+last+(ed?cmdIcon('undo','Undo','undo')+cmdIcon('redo','Redo','redo'):'')+cmdIcon('resetPanels','Reset workspace','reset')+'</div>';
 setCursor();syncHistoryControls();refreshPercent();
}
const alignment=[['Align left edges','al0'],['Align horizontal centers','al1'],['Align right edges','al2'],['Align top edges','al3'],['Align vertical centers','al4'],['Align bottom edges','al5'],['Distribute horizontal spacing','al6'],['Distribute vertical spacing','al7']];
function psSectionTitle(name,id,extra,menu){
 return '<div class="ps-tabrow">'+cmdButton('fold',glyph(deskState[id]?'rightArrow':'disclosure')+name,'','ps-tab current','aria-expanded="'+!deskState[id]+'" data-name="'+id+'"')+(extra||'')+(menu?popupIcon(menu,name+' panel menu','menu','tab-menu'):'')+'</div>';
}
function controlMenu(id,txt,label,cls=''){
 return cmdButton('psMenu',txt+'<span>▾</span>','','fake-field '+cls,'data-group="'+id+'" aria-haspopup="menu" title="'+label+'" aria-label="'+label+'"')
}
function layerRow(id,k,s){
 const visible=!s.hidden.includes(k),selected=s.pick===k,adj=k==='adj',clip=adj&&s.clip,label=names[k];
 const eye=tool('visibility',(visible?'Hide ':'Show ')+label,visible?'eye':'hide','data-key="'+k+'" aria-pressed="'+visible+'"');
 const thumb=k==='spare'?'<span class="adj-thumb thumb">'+glyph('sun')+'</span>':adj?(clip?'<span class="clip-arr" title="Clipped to '+names[s.at]+'">'+glyph('clip')+'</span>':'')+'<span class="adj-thumb thumb" title="Brightness/Contrast properties">'+glyph('sun')+'</span><span class="mask-link" title="Linked mask">'+glyph('linkMini')+'</span><span class="white-mask" title="Layer mask · Unavailable in this task"></span>':'<canvas data-thumb="'+k+'" class="thumb" width="64" height="60" aria-hidden="true"></canvas>';
 const name=adj?'Brightness/Contrast 1':label;
 return '<div class="layer '+(adj?'selectable ':'')+(selected?'chosen ':'')+(visible?'':'off ')+(s.clip&&k===s.at?'base-target':'')+'" data-layer="'+k+'" '+(adj?'draggable="true"':'')+'>'+eye+'<button class="pick" data-do="pick" data-key="'+k+'" aria-label="'+label+'" aria-pressed="'+selected+'" title="'+name+'">'+thumb+'<span class="ps-layer-name">'+name+'</span></button>'+pbutton('layerContext',label+' options','more','data-key="'+k+'"',true,'rowmore')+(adj?'<span class="clip-edge" title="Alt-click or Option-click to toggle clipping"></span>':'')+'</div>'
}
function layerPanel(id,s){
 const controls='<div class="filters">'+controlMenu('kind','Kind','Filter layers by kind')+
 [['Filter pixel layers','pixel'],['Filter adjustment layers','filterAdj'],['Filter type layers','textFilter'],['Filter shape layers','shapeFilter'],['Filter smart objects','objectFilter'],['Toggle layer filtering','toggle']].map(([a,b])=>inactive(a,b)).join('')+'</div>'+
 '<div class="filters">'+controlMenu('modes','Normal','Blending mode','blend')+'<span class="dim-txt">Opacity</span><span class="fake-field" title="Opacity · Unavailable in this task">100% ▾</span></div>'+
 '<div class="filters lockbar"><span>Lock</span>'+[['Lock transparent pixels','lock-transparent'],['Lock image pixels','lock-image'],['Lock position','lock-position'],['Prevent auto-nesting into and out of artboards','artLock'],['Lock all','lock-all']].map(([a,b])=>inactive(a,b)).join('')+'<span class="dim-txt">Fill</span><span class="fake-field">100% ▾</span></div>';
 const low='<div class="layer-bottom">'+inactive('Link layers','linkLayers')+popupIcon('fx','Add a layer style','layerFx','dimmed')+inactive('Add layer mask','addMask')+
 pbutton('adjustMenu','Create new fill or adjustment layer','addAdjustment','aria-haspopup="menu"',true,canAdd(s)?'':'dimmed')+inactive('Create a new group','group')+inactive('Create a new layer','newLayer')+
 pbutton('remove','Delete layer','trash','',s.pick==='adj'||s.pick==='spare')+'</div>';
 return '<section id="layersPanel" class="layer-panel ps-section" data-fold="'+deskState.layers+'">'+psSectionTitle('Layers','layers','<button class="ps-tab" disabled>Channels</button><button class="ps-tab" disabled>Paths</button>','panelMenu')+
 '<div class="layer-scroll" data-scroll="layers" tabindex="0" role="region" aria-label="Layer controls and rows"><div class="layer-head">'+controls+'</div><div id="stack">'+layerOrder(id,s).map(k=>layerRow(id,k,s)).join('')+'</div></div>'+low+'</section>'
}
const adjustmentKeys=['sun','levels','curves','exposure','vibrance','hue','balance','bw','photo','channel','lookup','invert','posterize','threshold','gradient','selective'];
function adjustmentPanel(s){
 let adjust=adjustments.map((name,i)=>{
  const usable=i===0&&canAdd(s);
  const btn=cmdButton('add',glyph(adjustmentKeys[i])+(deskState.list?name:''),'','adj-cell','aria-label="'+name+' adjustment" title="'+name+(usable?'':' · Unavailable for this task')+'" '+(usable?'':'disabled'));
  return '<span class="adj-wrap" data-label="'+name+'" title="'+name+'">'+btn+'</span>';
 });

 const previews='<div class="preset-examples">'+['Portraits','Landscape','Photo Repair','Creative','Black & White','Cinematic'].map((n,i)=>'<button disabled title="'+n+'" aria-label="'+n+'"><canvas data-preset="'+i+'" width="72" height="48"></canvas></button>').join('')+'</div>';
 const sub=(id,label)=>cmdButton('fold',glyph(deskState[id]?'rightArrow':'disclosure')+label,'','sub-fold','data-name="'+id+'" aria-expanded="'+!deskState[id]+'"');
 let body=sub('presets','Adjustment presets')+(deskState.presets?'':previews)+sub('single','Single adjustments');
 if(!deskState.single){
 const grid=deskState.list?adjust.join(''):[adjust.slice(0,4),adjust.slice(4,11),adjust.slice(11)].map(a=>'<div>'+a.join('')+'</div>').join('');
 body+='<div class="adj-grid'+(deskState.list?' list-mode':'')+'">'+grid+'</div>';
 }
 return '<div class="ps-adjust">'+body+'</div>';
}
function dockPanel(id,s){
 const hist=desktop.tab==='History',ed=s.at&&s.pick==='adj';
 let content='';
 if(desktop.tab==='Adjustments')content=adjustmentPanel(s);
 else if(hist)content=historyPanel(id);
 else if(s.pick==='spare')content='<div class="pixel-props"><b>Brightness/Contrast 2</b><p>Brightness −20 · Contrast +28<br>All visible artwork</p>'+cmdButton('remove','Delete layer','trash','secondary')+'</div>';
 else if(ed)content='<div class="adj-controls"><div class="prop-title">'+glyph('sun')+inactive('Masks','addMask')+'<strong>Brightness/Contrast</strong><button disabled>Auto</button></div>'+
 range('b','Brightness',s.b,-150,150)+range('c','Contrast',s.c,-50,100)+
 '<div class="legacy"><label><input type="checkbox" disabled> Use Legacy</label><span class="scope-text">'+(s.clip?'Clipped to '+names[s.at]:'All layers below')+'</span></div>'+
 '<div class="ps-prop-tools">'+pbutton('clip',s.clip?'Release Clipping Mask':'Create Clipping Mask','clipPS','aria-pressed="'+s.clip+'"')+
 pbutton('toggleOriginal','Compare with original','compare','aria-pressed="'+showOriginal+'"')+pbutton('resetValues','Reset adjustment values','reset')+pbutton('visibility','Toggle adjustment visibility','eye','aria-pressed="'+!s.hidden.includes('adj')+'"')+pbutton('remove','Delete adjustment','trash')+'</div></div>';
 else content='<div class="pixel-props"><b>'+names[s.pick]+'</b> &nbsp; '+(s.pick==='type'?'Type layer':'Pixel layer')+'<div class="fake-transform">Transform &nbsp; &nbsp; W &nbsp; — &nbsp; H &nbsp; — &nbsp; &nbsp; X &nbsp; — &nbsp; Y &nbsp; —</div><p>'+(s.at?'Select Brightness/Contrast in Layers to edit its settings.':'Use the Adjustments panel to add an editable effect.')+'</p></div>';
 const tab=desktop.tab;
 const toggle=cmdButton('fold',glyph(deskState.props?'rightArrow':'disclosure'),'','group-arrow','aria-label="'+(deskState.props?'Expand':'Collapse')+' panel group" aria-expanded="'+!deskState.props+'" data-name="props"');
 const tabs=['Properties','Adjustments','History'].map(name=>cmdButton('tab',name,'','ps-tab'+(tab===name?' current':''),'data-name="'+name+'" aria-pressed="'+(name===tab&&!deskState.props)+'"')).join('');
 const menu=popupIcon(hist?'historyMenu':tab==='Adjustments'?'adjPanel':'propMenu',tab+' panel menu','menu','tab-menu');
 return '<section class="ps-section ps-props" id="upperPanel" data-fold="'+deskState.props+'"><div class="ps-tabrow">'+toggle+tabs+menu+'</div><div role="region" aria-label="'+tab+' panel" tabindex="0" data-scroll="'+tab+'" class="property-content">'+content+'</div></section>';
}

function panelSet(id,w){
 const both=desktop.layers&&desktop.panels&&!deskState.props&&!deskState.layers;
 const divider=both?`<div class="divider-resize" tabindex="0" role="separator" aria-label="Resize panels" aria-controls="upperPanel layersPanel" aria-orientation="horizontal" aria-valuemin="15" aria-valuemax="77" aria-valuenow="${data.split}" title="Drag up to expand Layers or down to expand the group above. Use arrow keys to resize. Double-click to reset."><span></span></div>`:'';
 return (desktop.panels?dockPanel(id,w):'')+divider+(desktop.layers?layerPanel(id,w):'');
}
const scrolls=new Map();
function keepVisible(el,pane){
 if(!pane||!el)return;
 const box=pane.getBoundingClientRect(),r=el.getBoundingClientRect();
 if(r.top<box.top+4)pane.scrollTop+=r.top-box.top-4;
 else if(r.bottom>box.bottom-4)pane.scrollTop+=r.bottom-box.bottom+4;
}
function sizeDock(raw=data.split){
 const h=main.querySelector('.divider-resize');
 if(!h)return;
 const pct=data.split=Math.max(15,Math.min(77,Math.round(raw)));
 h.setAttribute('aria-valuenow',pct);h.setAttribute('aria-valuetext',pct+'% above, '+(100-pct)+'% for Layers');
 h.parentElement.style.setProperty('--upper',pct+'%');
 const item=main.querySelector('.guide-glow');
 if(item)keepVisible(item,item.closest('.layer-scroll,.property-content'));
}
let dragSplit=null;
main.addEventListener('pointerdown',e=>{
 const bar=e.target.closest('.divider-resize');if(!bar||e.button!==0)return;
 e.preventDefault();dragSplit={id:e.pointerId,y:e.clientY,pct:data.split,height:bar.parentElement.clientHeight,bar};
 bar.setPointerCapture(e.pointerId);bar.classList.add('moving');bar.focus({preventScroll:true});
});
main.addEventListener('pointermove',e=>{
 const d=dragSplit;if(d&&d.id===e.pointerId)sizeDock(d.pct+100*(e.clientY-d.y)/d.height);
});
function finishSplit(e){
 if(!dragSplit||e?.pointerId!=null&&e.pointerId!==dragSplit.id)return;
 dragSplit.bar.classList.remove('moving');dragSplit=null;remember();
}
for(const k of ['pointerup','pointercancel','lostpointercapture'])main.addEventListener(k,finishSplit,true);
window.addEventListener('blur',()=>finishSplit());
main.addEventListener('keydown',e=>{
 if(!e.target.matches('.divider-resize'))return;
 const d=e.shiftKey?10:3,v={ArrowUp:data.split-d,ArrowDown:data.split+d,Home:15,End:77,Enter:37}[e.key];
 if(v===undefined)return;
 e.preventDefault();e.stopPropagation();sizeDock(v);remember();
});
main.addEventListener('dblclick',e=>{if(e.target.closest('.divider-resize')){sizeDock(37);remember()}});
function activateShell(){
 const ed=editing(),board=main.querySelector('.studio-board');
 $('resetProject').disabled=!ed;
 document.body.classList.add('on-artboard');main.classList.add('in-studio');
 const rail=document.createElement('aside'),lesson=document.createElement('div');
 rail.className='brief-rail';rail.setAttribute('aria-label','Course progress and project brief');
 rail.innerHTML='<div id="meter"></div><div class="brief-scroll"></div>';
 const info=rail.lastElementChild,task=$('assignment'),h=task.querySelector('.brief-label b');
 if(h?.textContent==='Your task')h.textContent=data.page===7?'Concept lesson':'Project brief';
 info.append(task,...main.querySelectorAll('.drill-message'));
 lesson.className='ps-center';
 if(data.replay||data.assess.post.done&&data.page===7){
   task.insertAdjacentHTML('beforeend',button('go','Back to my results','return-report','back','data-page="5"'));
 }
 if(data.page===7){
  const i=data.concepts.part;
  task.insertAdjacentHTML('beforeend','<div class="learn-paths"><b>'+['Two ways to add an adjustment','Try the controls','Three ways to clip'][i]+'</b><p>'+methodsCopy(i)+'</p>'+button('methods','See methods & try','method-link','arrow')+'</div>');
  const article=main.querySelector('.lesson-column');
  article.append(main.querySelector('.concept-list'));lesson.append(article);rail.append(main.querySelector('.concept-side'));
 }else if(board){
  lesson.append($('optionBar'),board);
  const doc=board.querySelector('.stage');
  if(ed){
    doc.querySelector('#previewTitle').innerHTML='<span class="file-mark">Ps</span> '+projects[currentId()].name+'.psd <span class="tab-info"></span>';
    doc.querySelector('.stage-head').insertAdjacentHTML('beforeend',cmdButton('directions',glyph('help'),'','doc-help','title="Project directions" aria-label="Project directions"'));
  }
  doc?.insertAdjacentHTML('beforeend','<div class="ps-status">'+cmdIcon('zoomOut','Zoom out','minus')+cmdButton('actual','100%','','percent','id="zoomLabel" title="Actual size"')+cmdIcon('zoomIn','Zoom in','plus')+cmdButton('fit','Fit on Screen','','ps-fit')+'<span>640 px × 840 px</span><span class="status-right">RGB/8</span></div>');
  if(currentId()==='field'&&activeExercise('field'))task.querySelector('.task-buttons').insertAdjacentHTML('beforeend',cmdButton('target','Show target','eye','task-info'));
 }else{
   lesson.classList.add('reading-pane');lesson.append(...Array.from(main.children));
 }
 main.replaceChildren(lesson,rail);
 if(data.page===1){
   main.querySelectorAll('.selectable').forEach(el=>el.draggable=false);
   if(data.walk.n!==3)main.querySelectorAll('[data-value-key]').forEach(el=>el.disabled=true);
 }
 updatePanelVisuals();sizeDock();
 for(const el of main.querySelectorAll('[data-scroll]'))el.scrollTop=scrolls.get(el.dataset.scroll)||0;
 keepVisible(main.querySelector('.layer.chosen'),main.querySelector('.layer-scroll'));
 keepVisible(main.querySelector('.history-list [aria-pressed=true]'),main.querySelector('.property-content'));
 if(board){applyZoom();requestAnimationFrame(applyZoom)}
}
function windowPanel(key){
 if(key==='layers'){
   if(!desktop.layers||deskState.layers){desktop.layers=true;deskState.layers=false}else desktop.layers=false;
 }else{
   const tab={adj:'Adjustments',props:'Properties',history:'History'}[key];
   deskState.props=desktop.panels&&desktop.tab===tab&&!deskState.props;desktop.panels=true;desktop.tab=tab;
 }
 show();
}


function updatePanelVisuals(){
 for(const canv of main.querySelectorAll('[data-preset]')){
   const c=canv.getContext('2d');c.drawImage(planes[currentId()][projects[currentId()].stack.at(-1)],0,0,72,48);
   c.drawImage(planes[currentId()][projects[currentId()].target],0,-8,72,80);
 }
}
function targetExample(){
 const id=currentId(),d=activeExercise(id),state={...original(),at:projects[id].target,clip:true,b:projects[id].amount};
 if(d&&id==='art'){
  if(d.index===0)Object.assign(state,{...original(),hidden:['brush']});
  if(d.index===1)Object.assign(state,{b:35,clip:false});
  if(d.index===2)Object.assign(state,{b:35,clip:true,at:'wall'});
 }
 openDialog('Target preview','<p>'+$('assignment').querySelector('p').innerHTML+'</p><div class="goal-picture">'+imageTag('Target for '+projects[id].name,'goalCanvas')+'</div><div class="modal-actions">'+button('close','Back to my work')+'</div>');
 paint($('goalCanvas'),id,state)
}
function foldDock(key){
 if(key==='adj')key='props';
 const area=deskState;
 area[key]=!area[key];
 if(key==='layers'&&!area[key])desktop.layers=true;
 if(key==='adj'&&!area[key])desktop.panels=true;
 show();
 main.querySelector('[data-cmd="fold"][data-name="'+key+'"]')?.focus({preventScroll:true});
}

main.addEventListener('contextmenu',e=>{
 const target=e.target.closest('[data-stack]');
 if(target){
   e.preventDefault();
   putMenu('tools_'+target.dataset.stack,target,e.clientX,e.clientY);
 }
 const adj=e.target.closest('.ps-adjust');
 if(adj&&!target){e.preventDefault();putMenu('adjPanel',adj,e.clientX,e.clientY)}
});
main.addEventListener('dblclick',e=>{
 const sel=e.target.closest('.ps-tab.current');
 if(sel&&editing()&&data.page!==1)foldDock(sel.dataset.name==='layers'?'layers':'props');
});
function updateStudioLabel(){
 const field=main.querySelector('.tab-info');
 if(field&&editing())field.textContent=' @ '+($('zoomLabel')?.textContent||'100%')+' ('+(showOriginal?'Original':names[labNow().work.pick])+', RGB/8)';
}
function guideIntro(){
 return '<p><strong>Read the brief on the right.</strong> Choose Course sections for a list of tasks and progress. In Open Mic, follow the gold outline. In Art Show, select the tools yourself.</p><p>Open any application menu to explore its layout. Dimmed controls are unavailable in this task. Switch between Properties, Adjustments and History with the tabs. Drag the divider up for a taller Layers panel, or down to expand the upper group. Use the arrow keys on the divider for small changes. Each panel scrolls separately. Window restores a hidden panel. Choose Window → Workspace → Reset Essentials to reset the layout.</p>'
}


const menuLayer=$('menuLayer');
const isMac=/Mac|iPad|iPhone/.test(navigator.platform);
const modifier=isMac?'⌘':'Ctrl';
const altKey=isMac?'Option':'Alt';
let openRoot='';
let menuAnchor=null;
function buildMenuBar(){
 $('appMenu').innerHTML=Object.entries(menuLabels).map(([key,text])=>cmdButton('openMenu',text,'','menu-trigger','data-menu="'+key+'" aria-haspopup="menu" aria-expanded="false"')).join('');
}
function menuItem(text,action,key='',enabled=true,extra={}){
 return {text,action,key,enabled,...extra};
}
function closeMenus(restore=false){
 if(!menuLayer)return;
 menuLayer.replaceChildren();openRoot='';
 document.querySelectorAll('#appMenu [aria-expanded=true]').forEach(el=>el.setAttribute('aria-expanded','false'));
 if(!home&&data.page===1&&data.walk.n===5)main.querySelector('[data-layer=adj]')?.classList.add('guide-glow');
 if(restore)menuAnchor?.focus({preventScroll:true});
 menuAnchor=null;
}
function putMenu(id,anchor,x,y,parent,point,focus=true){
 if(!parent){
   closeMenus();openRoot=id;menuAnchor=anchor;
   if(anchor?.dataset.menu)anchor.setAttribute('aria-expanded','true');
 }else{
   while(parent.nextElementSibling)parent.nextElementSibling.remove();
   parent.querySelectorAll('[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
   anchor.setAttribute('aria-expanded','true');
 }
 const popup=document.createElement('div');
 popup.className='dropdown';popup.setAttribute('role','menu');
 popup.setAttribute('aria-label',menuLabels[id]||'Workspace commands');
 popup.innerHTML=menuEntries(id,point).map(item=>{
   if(item==='-')return '<div role="separator"></div>';
   const attrs='role="menuitem" '+(item.enabled?'':'disabled ')+(item.sub?'aria-haspopup="menu" aria-expanded="false" data-sub="'+item.sub+'" ':'')+
     (item.keyId?'data-key="'+item.keyId+'" ':'')+(item.name?'data-name="'+item.name+'" ':'');
   const title='<span class="menu-check">'+(item.tick?icon('check'):'')+'</span><span>'+item.text+'</span><span class="combo">'+(item.sub?icon('chevron'):item.key)+'</span>';
   return cmdButton(item.action,title,'','drop-item'+(item.dim?' inspect-only':''),attrs+(item.dim?' title="Explore commands in this submenu"':''));
 }).join('');
 popup._parentButton=parent?anchor:null;
 menuLayer.appendChild(popup);
 const rect=anchor?.getBoundingClientRect();
 if(x===undefined){x=parent?rect.right-3:rect.left;y=parent?rect.top-5:rect.bottom+3}
 if(x+popup.offsetWidth>innerWidth-6)x=parent?rect.left-popup.offsetWidth+2:innerWidth-popup.offsetWidth-6;
 if(!parent&&rect&&y+popup.offsetHeight>innerHeight-6&&rect.top>popup.offsetHeight)y=rect.top-popup.offsetHeight-3;
 popup.style.left=Math.max(5,x)+'px';
 popup.style.top=Math.max(5,Math.min(y,innerHeight-popup.offsetHeight-5))+'px';
 if(focus)popup.querySelector('button:enabled')?.focus({preventScroll:true});
 if(data.page===1&&(data.walk.n===5&&popup.querySelector('[data-cmd=clip]:enabled')||data.walk.n===2&&popup.querySelector('[data-cmd=add]:enabled')))highlight(focus);
 popup.addEventListener('scroll',()=>{if(popup.nextElementSibling){while(popup.nextElementSibling)popup.nextElementSibling.remove();popup.querySelectorAll('[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'))}});
}
function pickLayer(key,focus=true){
 if(walkCommand('pickLayer',{key}))return;
 if(!editing())return;
 const w=labNow().work;
 if(!layerOrder(currentId(),w).includes(key))return;
 w.pick=key;desktop.layers=true;
 deskState.layers=false;if(key==='adj'||key==='spare'){desktop.tab='Properties';desktop.panels=true;deskState.props=false}
 show();
 if(focus)main.querySelector('.chosen .pick')?.focus({preventScroll:true});
 announce('Selected '+names[key]);
}
function toggleVisibility(key,solo=false){
 if(walkCommand('visibility',{key}))return;
 const id=currentId();
 mutate(w=>{
  if(id==='jazz')logVisibility(data.client,w,key,solo);
  if(solo){
    const rest=layerOrder(id,w).filter(k=>k!==key);
    w.hidden=matches(w.hidden,rest)?[]:rest;
  }else w.hidden=w.hidden.includes(key)?w.hidden.filter(k=>k!==key):[...w.hidden,key];
 },'[data-do="visibility"][data-key="'+key+'"]',solo?'Isolate '+names[key]:'Toggle '+names[key]);
}
function newLayerDialog(){
 const base=names[labNow().work.pick];
 openDialog('New Layer','<div class="new-layer-title">'+icon('sun')+'<b>Brightness/Contrast</b></div>'+
   '<p>The new adjustment will appear directly above <b>'+base+'</b>.</p>'+
   '<label class="format-card"><input type="checkbox" id="startClipped"><span><b>Use Previous Layer to Create Clipping Mask</b><small id="scopeLabel" aria-live="polite"></small></span></label>'+
   '<div class="modal-actions">'+button('close','Cancel','secondary')+cmdButton('confirmLayer','OK','','primary')+'</div>');
 const update=()=>$('scopeLabel').textContent=$('startClipped').checked?'On · Only '+base+' will receive the adjustment.':'Off · The adjustment will affect every visible layer below it.';
 $('startClipped').onchange=update;
 update();$('startClipped').focus();
}
function addAdjustment(clipped=false){
 if(!canAdd())return;deskState.layers=false;deskState.props=false;
 const w=labNow().work;
 if(w.at){pickLayer('adj');return}
 desktop.layers=true;desktop.panels=true;desktop.tab='Properties';
 mutate(s=>{if(data.page===4)s.token=++data.client.serial;s.at=s.pick;s.pick='adj';s.clip=clipped;s.b=0;s.c=0},'#bNumber',clipped?'New clipped adjustment':'New Brightness/Contrast');
 $('bNumber')?.select();
}
function toggleClip(){
 if(walkCommand('clip'))return;
 if(!labNow()?.work.at)return;
 const create=!labNow().work.clip;
 mutate(w=>{w.clip=create;w.pick='adj'},'.chosen .pick',create?'Create Clipping Mask':'Release Clipping Mask');
 toast(create?'Clipped to '+names[labNow().work.at]:'Clipping mask released');
}
function shortcutGuide(){
 openDialog('Keyboard shortcuts','<dl class="key-list">'+[
  ['V','Move · select artwork'],['H or hold Space','Pan a zoomed poster'],['Z','Zoom in'],[altKey+' + click with Zoom','Zoom out'],['I','Sample a color'],[modifier+' + 0 / 1','Fit / actual size'],
  [modifier+' + '+altKey+' + G','Create or release clipping mask'],[modifier+' + [ / ]','Move selected adjustment down / up'],
  [modifier+' + Z','Undo'],[modifier+' + Shift + Z','Redo'],['F7','Toggle Layers'],['Shift + F10','Open the focused layer menu'],
  [modifier+' + S','Open the copy question or the progress menu'],[modifier+' + Shift + S','Save and compare a project']
 ].map(([key,t])=>'<dt>'+key+'</dt><dd>'+t+'</dd>').join('')+'</dl><p class="mini">If your browser uses a shortcut, choose the same command from the menu.</p>');
}
function runCmd(cmd,el){
 const id=currentId(),ed=editing(),l=labNow(),w=l?.work;
 const menu=el?.dataset||{};
 if(walkCommand(cmd,menu))return;
 if(cmd==='submenu'){putMenu(menu.sub,el,undefined,undefined,el.closest('.dropdown'));return}
 if(cmd==='openMenu'){
   if(openRoot===menu.menu)closeMenus(true);else putMenu(menu.menu,el);
   return;
 }
 closeMenus();
 switch(cmd){
  case 'journey':return openJourney();
  case 'target':return targetExample();
  case 'railWide':deskState.wide=!deskState.wide;updateToolControls();applyZoom();return;
  case 'optionsToggle':deskState.noOptions=!deskState.noOptions;updateToolControls();applyZoom();return;
  case 'panelWindow':if(ed)windowPanel(menu.name);return;
  case 'doubleZoom':zoomView('doubleZoom');return;
  case 'psMenu':return putMenu(menu.group,el);
  case 'fold':return foldDock(menu.name);
  case 'adjustList':deskState.list=!deskState.list;deskState.single=false;show();return;
  case 'directions':return taskDetails();
  case 'help':return help();
  case 'shortcuts':return shortcutGuide();
  case 'rubric':return rubric();
  case 'progress':return downloadProgress();
  case 'load':return $('importProgress').click();
  case 'report':return go(5);
  case 'print':return printReport();
  case 'tool':return changeTool(menu.name);
  case 'toolsToggle':desktop.tools=!desktop.tools;updateToolControls();applyZoom();return;
  case 'fit':case 'actual':case 'zoomIn':case 'zoomOut':return zoomView(cmd);
  case 'resetPanels':resetDesktop();data.split=37;show();return;
 }
 if(!ed)return;
 const h=journal[id],order=projects[id].stack;
 switch(cmd){
  case 'saveAs':if(!activeExercise(id))saveProject();return;
  case 'pickLayer':return pickLayer(menu.key);
  case 'toggleOriginal':return toggleBefore();
  case 'layerContext':{
   const box=el.getBoundingClientRect();pickLayer(menu.key,false);
   putMenu('context',main.querySelector('.chosen .pick'),box.left,box.bottom);return;
  }
  case 'panelMenu':return putMenu('panelMenu',el);
  case 'adjustMenu':return putMenu('new',el);
  case 'newLayerDialog':return newLayerDialog();
  case 'confirmLayer':{
    const clipped=$('startClipped').checked;
    modal.close();return addAdjustment(clipped);
  }
  case 'add':return addAdjustment();
  case 'properties':return pickLayer('adj');
  case 'visibility':return toggleVisibility(w.pick);
  case 'solo':return toggleVisibility(w.pick,true);
  case 'showAll':return mutate(z=>{z.hidden=[];if(id==='jazz')l.concealed=[]},null,'Show all layers');
  case 'clip':return toggleClip();
  case 'moveHere':return moveAdjustment(0,w.pick);
  case 'front':return moveAdjustment(0,order[0]);
  case 'bottom':return moveAdjustment(0,order[order.length-1]);
  case 'up':case 'down':return moveAdjustment(cmd==='up'?-1:1);
  case 'resetValues':return mutate(s=>{s.b=0;s.c=0},null,'Reset adjustment');
  case 'remove':
    if(w.pick==='spare'&&w.extra){
     return mutate(s=>{s.extra=false;s.hidden=s.hidden.filter(k=>k!=='spare');s.pick=s.at?'adj':'runner'},null,'Delete Brightness/Contrast 2');
    }
    if(!w.at||w.pick!=='adj')return;
    desktop.tab='Adjustments';deskState.props=false;deskState.adj=false;
    return mutate(s=>{s.pick=s.at;s.at=null;s.b=0;s.c=0;s.clip=false;s.hidden=s.hidden.filter(k=>k!=='adj')},null,'Delete adjustment');
  case 'undo':return navigateHistory(h.past.length-1);
  case 'redo':return navigateHistory(h.past.length+1);
  case 'history':return navigateHistory(+menu.index);
  case 'reset':return handleEdit('resetLab',el||{dataset:{}});
  case 'layersToggle':if(deskState.layers){deskState.layers=false;desktop.layers=true}else desktop.layers=!desktop.layers;show();return;
  case 'panelToggle':desktop.panels=!desktop.panels;show();return;
  case 'tab':deskState.props=false;desktop.panels=true;desktop.tab=menu.name;show();
   main.querySelector('[data-cmd="tab"].current')?.focus({preventScroll:true});return;
 }
}
document.addEventListener('pointerdown',e=>{
 menuWasOpen=!!openRoot;
 if(!e.target.closest('#menuLayer,#appMenu'))closeMenus();
},true);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-cmd]');
 if(b&&!b.disabled){e.preventDefault();runCmd(b.dataset.cmd,b)}
});
$('appMenu').addEventListener('pointerover',e=>{
 const trigger=e.target.closest('[data-menu]');
 if(e.pointerType!=='touch'&&trigger&&menuLabels[openRoot]&&trigger.dataset.menu!==openRoot)putMenu(trigger.dataset.menu,trigger,undefined,undefined,null,null,false);
});
menuLayer.addEventListener('pointerover',e=>{
 const row=e.target.closest('.drop-item');
 if(!row||row.contains(e.relatedTarget)||e.pointerType==='touch')return;
 const parent=row.parentElement;
 if(row.dataset.sub&&!row.disabled&&row.getAttribute('aria-expanded')!=='true'){
   putMenu(row.dataset.sub,row,undefined,undefined,parent,null,false);
 }else if(!row.dataset.sub||row.disabled){
   while(parent.nextElementSibling)parent.nextElementSibling.remove();
   parent.querySelectorAll('[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
 }
});
function openLayerContext(row,x,y){
 const key=row.dataset.layer;
 const r=row.getBoundingClientRect();
 if(data.page===1){
   if(data.walk.n===5&&key==='adj')putMenu('context',row,x??r.left+24,y??r.top+22);
   else{walkNote('Follow the highlighted step first.');highlight()}
   return;
 }
 pickLayer(key,false);
 putMenu('context',main.querySelector('.chosen .pick'),x??r.left+24,y??r.top+22);
}
main.addEventListener('contextmenu',e=>{
 const row=e.target.closest('[data-layer]'),port=e.target.closest('.viewport');
 if(row&&editing()){e.preventDefault();openLayerContext(row,e.clientX,e.clientY)}
 else if(port){e.preventDefault();putMenu('canvas',port,e.clientX,e.clientY,null,canvasPoint(e))}
});
main.addEventListener('click',e=>{
 const row=e.target.closest('[data-layer]');
 if(!row||!editing())return;
 const eye=e.target.closest('[data-do=visibility]');
 if(e.altKey&&eye){e.stopPropagation();e.preventDefault();toggleVisibility(row.dataset.layer,true);return}
 if(e.altKey&&labNow().work.at&&(e.target.closest('.clip-edge')||row.dataset.layer==='adj'&&Math.abs(row.getBoundingClientRect().bottom-e.clientY)<=7||row.dataset.layer===labNow().work.at&&Math.abs(row.getBoundingClientRect().top-e.clientY)<=7)){
   e.stopPropagation();e.preventDefault();toggleClip();
 }
},true);
main.addEventListener('dblclick',e=>{
 const el=e.target.closest('[data-cmd=tool]');
 if(el?.dataset.name==='hand')zoomView('fit');
 if(el?.dataset.name==='zoom')zoomView('actual');
});
function menuKeys(e){
 const panel=menuLayer.lastElementChild;if(!panel)return;
 const list=Array.from(panel.querySelectorAll('button:enabled')),i=list.indexOf(document.activeElement);
 if(['ArrowUp','ArrowDown','Home','End'].includes(e.key)){
   e.preventDefault();
   const next={ArrowUp:i<1?list.length-1:i-1,ArrowDown:(i+1)%list.length,Home:0,End:list.length-1};
   list[next[e.key]]?.focus();return;
 }
 if(e.key==='ArrowRight'&&list[i]?.dataset.sub){e.preventDefault();runCmd('submenu',list[i]);return}
 if(e.key==='ArrowLeft'&&panel._parentButton){
   e.preventDefault();panel._parentButton.setAttribute('aria-expanded','false');panel._parentButton.focus();panel.remove();return;
 }
 if(['ArrowRight','ArrowLeft'].includes(e.key)&&menuLabels[openRoot]){
   e.preventDefault();
   const keys=Object.keys(menuLabels),step=e.key==='ArrowRight'?1:-1;
   const key=keys[(keys.indexOf(openRoot)+step+keys.length)%keys.length];
   putMenu(key,$('appMenu').querySelector('[data-menu='+key+']'));return;
 }
 if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();closeMenus(true)}
}
document.addEventListener('keydown',e=>{
 if(modal.open)return;
 if(openRoot){menuKeys(e);return}
 if(home)return;
 if(data.page===1&&data.walk.n===3&&e.key==='Enter'&&e.target.matches('[data-value-key]')){
   e.preventDefault();walkCheck();return;
 }
 const key=e.key.toLowerCase(),mod=e.metaKey||e.ctrlKey;
 const typing=e.target.matches('input,textarea,select,[contenteditable]')&&!['checkbox','radio'].includes(e.target.type);
 const workspaceCommand=key==='f7'||(mod&&(key==='s'||(e.altKey&&(key==='g'||e.code==='KeyG'))));
 if(typing&&!workspaceCommand)return;
 const row=e.target.closest('[data-layer]');
 if(row&&((e.shiftKey&&e.key==='F10')||e.key==='ContextMenu')){
    e.preventDefault();openLayerContext(row);return;
 }
 if(!mod&&!e.altKey&&e.key==='?'){e.preventDefault();shortcutGuide();return}
 if(mod&&key==='s'){
   e.preventDefault();
   if(editing()&&!activeExercise(currentId()))saveProject();else fileMenu();
   return;
 }
 if(!main.querySelector('.viewport'))return;
 if(mod&&['=','+','-','0','1'].includes(key)){
   e.preventDefault();zoomView(({'=':'zoomIn','+':'zoomIn','-':'zoomOut','0':'fit','1':'actual'})[key]);return;
 }
 if(e.code==='Space'&&!e.target.closest('button,input,summary,a')){
   e.preventDefault();spaceHeld=true;setCursor();return;
 }
 if(!mod&&!e.altKey&&['h','v','z','i'].includes(key)){
   e.preventDefault();changeTool({h:'hand',v:'move',z:'zoom',i:'pick'}[key]);return;
 }
 if(!editing())return;
 const state=labNow().work;
 let action='';
 if(mod&&key===',')action='visibility';
 else if(mod&&key==='z')action=e.shiftKey?'redo':'undo';
 else if(mod&&key==='y')action='redo';
 else if(key==='f7')action='layersToggle';
 else if(mod&&e.altKey&&(key==='g'||e.code==='KeyG')&&state.at&&state.pick==='adj')action='clip';
 else if(state.pick==='adj'&&mod&&(key==='['||key===']'||e.code==='BracketLeft'||e.code==='BracketRight')){
   const down=key==='['||e.code==='BracketLeft';
   action=e.shiftKey?(down?'bottom':'front'):(down?'down':'up');
 }else if((key==='delete'||key==='backspace')&&['adj','spare'].includes(state.pick))action='remove';
 if(action){e.preventDefault();if(!e.repeat||action==='up'||action==='down')runCmd(action)}
});
document.addEventListener('keyup',e=>{if(e.code==='Space'){spaceHeld=false;endPan()}});
window.addEventListener('scroll',()=>{if(openRoot)closeMenus()},{passive:true});


function openDialog(title,body,wide=false){
  $('conceptMedia')?.pause();closeMenus();
  if(modal.open)modal.close();
  modal.className=wide?'zoom':'';
  modal.innerHTML='<div class="dialog-top"><h2 id="dialogTitle">'+title+'</h2>'+tool('close','Close dialog','cross')+'</div><div class="dialog-body">'+body+'</div>';
  modal.showModal();modal.scrollTop=0;
}

function help(){
 openDialog('Workspace guide',guideIntro()+
 '<h3>In a practice or final poster</h3><ol><li><b>Select.</b> Click a Layers row or use the Move tool (V) to select artwork on the poster. The original artwork stays in place.</li>'+
 '<li><b>Adjust.</b> Start with the artwork selected. Use the sun in Adjustments or the half-filled circle below Layers and choose Brightness/Contrast. Layer → New Adjustment Layer also opens a setup dialog. Edit the values in Properties. These projects use one working adjustment at a time. If one is already present, select it to change its settings.</li>'+
 '<li><b>Reorder.</b> Drag the adjustment onto the layer it belongs above, or select the adjustment and use Layer → Arrange.</li>'+
 '<li><b>Clip.</b> Select the adjustment, then choose Layer → Create Clipping Mask. Or right-click the row and choose Create Clipping Mask. Or hold Alt (Mac Option) and click the boundary below the adjustment.</li>'+
 '<li><b>Finish.</b> Choose Check work during practice. In the client project, follow the four briefs and submit the comparison. Poster handoffs are simulated.</li></ol>'+
 '<h3>Inspect the artwork</h3><p>Zoom (Z) enlarges a detail. Alt-click or Option-click to zoom out. Drag with Hand (H) or hold Space to pan. Use the Eyedropper (I) to compare colors. Double-click Hand to fit the artwork.</p>'+
 '<p>Right-click a layer, select its menu button, or use Shift+F10. Window reopens closed panels. Save & resume lets you move between computers.</p>'+
 '<div class="modal-actions">'+button('close','Back to lesson')+'</div>');
}

function fileMenu(){
 openDialog('Save & resume',(home?'':button('pause','Pause lesson','primary wide','pause'))+'<p>'+(persistent?'This browser saves automatically. Pause to return to the welcome screen. Choose Resume to continue. Anyone using this browser profile may see the latest session.':'Automatic storage is unavailable here. Download a progress file before you close the lesson.')+'</p><p>To switch devices, download your progress file. Open this lesson on the other device and choose Load progress.</p>'+
 '<div class="modal-actions">'+button('export','Save progress file','primary','down')+button('load','Load progress','secondary','folder')+'</div>'+
 '<p class="mini space-top">The JSON file saves your progress. To work without internet, open the separate offline HTML lesson and choose Load progress.</p>'+
 '<div class="modal-actions">'+button('resetCourse','Start a fresh session','danger')+'</div>');
}
function downloadProgress(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
 const a=document.createElement('a');
 a.href=url;a.download='Layer_Logic_Progress_'+new Date().toISOString().slice(0,10)+'.json';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 modal.close();toast('Progress file prepared. Use Load progress to resume your work.');
}
let pendingLoad;
$('importProgress').addEventListener('change',async event=>{
 const f=event.target.files[0];if(!f)return;
 try{
   if(f.size>5000000)throw Error();
   const raw=upgrade(JSON.parse(await f.text()));
   if(!validState(raw))throw Error();
   pendingLoad=raw;
   openDialog('Load this session?','<p>This replaces the current browser session with the selected progress file. Save your current work first if you need both.</p><div class="modal-actions">'+button('close','Cancel','secondary')+button('restore','Load progress')+'</div>');
 }catch{
  openDialog('Choose a course progress file','<p>Open the JSON file downloaded from this Layer Logic lesson. Your current progress is safe.</p><div class="modal-actions">'+button('load','Choose another file')+'</div>');
 }finally{event.target.value=''}
});
function startSession(next,fresh=false){
 stopLesson();modal.close();data=next;pendingLoad=null;configureClient();
 Object.keys(projects).forEach(clearHistory);resetDesktop();
 if(fresh){remember();welcome();announce('Fresh session ready')}
 else{go(data.page);announce('Session loaded')}
}
function zoom(ref){
 const src=$(ref);
 openDialog(src.getAttribute('aria-label'),'<div class="zoom-box"><canvas width="640" height="840" id="large"></canvas></div><div class="zoom-tools">'+button('zoomFit','Fit','secondary small-btn')+button('zoomIn','Zoom in','secondary small-btn','zoom')+button('close','Done','primary small-btn')+'</div>',true);
 $('large').getContext('2d').drawImage(src,0,0);
}
document.addEventListener('input',event=>{
 const el=event.target;
 if(el.dataset.valueKey)changeValue(el,false);
});
document.addEventListener('change',event=>{
 const el=event.target;
 if(el.dataset.valueKey){changeValue(el,true);return}
 if(el.name==='survey'){
   const x=data.assess[data.page===0?'pre':'post'];
   if(!x.done){x.a[x.pos]=Number(el.value);remember()}return;
 }
 if(el.name==='protected'){data.client.protected=Array.from(modal.querySelectorAll('[name=protected]:checked'),e=>e.value);remember();return}
 if(el.name==='handoff'){data.client.format=el.value;$('handoffNote').textContent='';remember();return}
 if(el.name==='format'&&$('formatError'))$('formatError').textContent='';
 if(el.name==='prediction'&&data.page===1){
   data.walk.choice=Number(el.value);data.walk.error=false;$('walkNote').hidden=true;remember();highlight();return;
 }
 if(el.id==='clip'){
   const checked=el.checked;
   mutate(w=>{w.clip=checked;w.pick='adj'},'#clip',checked?'Create Clipping Mask':'Release Clipping Mask');
   announce(checked?'Clipped to '+names[labNow().work.at]:'Clipping released');return;
 }
 if(el.name==='answer'){
   if(el.value==='none'&&el.checked)main.querySelectorAll('[name=answer]:not([value=none])').forEach(o=>o.checked=false);
   else if(el.checked&&main.querySelector('[value=none]'))main.querySelector('[value=none]').checked=false;
   const a=data.page===0?data.diagnostic:labNow();
   a.answer=Array.from(main.querySelectorAll('[name=answer]:checked'),o=>o.value);
   if(data.page===0){a.marked=false;main.querySelector('.feedback')?.remove()}
   remember();
 }
 if(el.name==='prediction'){main.querySelector('.feedback')?.remove()}
});
document.addEventListener('click',event=>{
 const el=event.target.closest('button[data-do]');if(!el||el.disabled)return;
 const a=el.dataset.do;
 if(extensionAction(a,el))return;
 if(modal.open&&(a==='edit'||a==='compareRetry'))modal.close();
 switch(a){
  case 'go':go(Number(el.dataset.page));break;
  case 'diagnose':diagnose();break;
  case 'nextDrill':case 'retryDrill':case 'checkDrill':runExercise(a);break;
  case 'rating':
    data[el.dataset.key]=Number(el.dataset.value);remember();
    el.parentNode.querySelectorAll('[data-do=rating]').forEach(b=>b.setAttribute('aria-pressed',b===el));
    announce('Confidence rating saved');
    
    break;
  case 'begin':go(data.page);break;
  case 'preview':preview(el.getAttribute('aria-pressed')!=='true');break;
  case 'welcome':case 'pause':welcome();break;
  case 'inspect':inspectPart(Number(el.dataset.part));break;
  case 'mapGo':if(+el.dataset.page===7&&conceptCount()<3)data.concepts.part=nextConcept();go(+el.dataset.page);break;
  case 'chapter':data.concepts.part=Number(el.dataset.part);go(7);break;
  case 'replay':data.walk={...walkData(),high:data.walk.high};go(1);break;
  case 'walkCheck':walkCheck();break;
  case 'walkBack':walkNext(-1);break;
  case 'locate':highlight(true);break;
  case 'rubric':rubric();break;
  case 'help':help();break;
  case 'review':review(Number(el.dataset.review));break;
  case 'zoom':zoom(el.dataset.ref);break;
  case 'zoomIn':$('large').style.width=Math.min(1650,$('large').offsetWidth*1.5)+'px';break;
  case 'zoomFit':$('large').style.width='';break;
  case 'files':fileMenu();break;
  case 'export':downloadProgress();break;
  case 'load':$('importProgress').click();break;
  case 'restore':if(pendingLoad)startSession(pendingLoad);break;
  case 'resetCourse':
    openDialog('Start a fresh session?','<p>This clears the current progress on this browser, including scores. Keep a downloaded progress file if you plan to return.</p><div class="modal-actions">'+button('close','Cancel','secondary')+button('startFresh','Clear & start over','danger')+'</div>');break;
  case 'startFresh':startSession(init(),true);break;
  case 'print':printReport();break;
  case 'close':modal.close();break;
  default:handleEdit(a,el);
 }
});

// Each concept pairs a video with separate study notes and a knowledge check.
const conceptInfo=[
 {heading:'What is an adjustment layer?',prompt:'Find the row that lets you revise brightness later. Choose <strong>Play</strong> or <strong>Study notes</strong>, then pick the editable copy.',question:'Which copy keeps the original slider?',detail:'The club wants to change Brightness from +30 to +15 tomorrow. Choose the copy you can revise.',options:['A. Flat image','B. Layered project'],answer:'The adjustment stays separate. You can reopen it and type +15.',review:33,example:'The layered copy has a Brightness/Contrast row. Select B to keep this control.'},
 {heading:'Brightness or contrast?',prompt:'Watch the metal grille and the dark gaps. Compare the two sliders, then make the microphone <strong>20 points brighter</strong> without changing contrast.',question:'Can you meet the brief?',detail:'Make the microphone 20 points brighter. Keep contrast unchanged. Both controls start at 0.',answer:'You set Brightness to +20 and kept Contrast at 0. The grille looks lighter.',review:14,example:'Start at 0 on both sliders. Move Brightness to +20. Leave Contrast at 0.'},
 {heading:'Why did the curtain change?',prompt:'Follow the bent arrow in Layers. The video pauses at <strong>0:55</strong>. Predict what will brighten before you see the result.',question:'Which part will brighten now?',detail:'The adjustment moved down one row. Clipping is still on. Predict what will change when you raise Brightness.',options:['Microphone','Curtain','Lettering','Both the microphone and curtain'],answer:'Only the curtain will brighten. The adjustment moved, so its clipping arrow now points to Curtain.',review:39,example:'Find Brightness/Contrast. Read the next row down. It says Curtain. That is the only layer the clipped edit reaches.'}
];
const lectureIcons={
 play:'M6 3L21 12L6 21Z',pause:'M8 4V20M16 4V20',sound:'M3 8H7L13 3V21L7 16H3Z M16 8Q20 12 16 16 M19 5Q25 12 19 19',
 quiet:'M2 8H7L12 3V21L7 16H2Z M16 8L23 16 M16 16L23 8',
 rewind:'M11 5L3 12L11 19Z M21 5L13 12L21 19Z',
};
Object.assign(vectors,lectureIcons);
let player=null,filmUrl='',raf=0,previousSec=-1;
function currentClip(){return data.concepts.clips[data.concepts.part]}
function timeLabel(x){x=Math.max(0,Math.floor(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0')}
function learningBtn(action,txt,cls='',attrs='',glyph=''){
 return '<button type="button" data-learn="'+action+'" class="'+cls+'" '+attrs+'>'+(glyph?icon(glyph):'')+txt+'</button>'
}
function conceptScreen(){
 const i=data.concepts.part,a=currentClip(),s=conceptInfo[i];
 let prompt=s.prompt;
 if(a.mode==='ask'||a.mode==='miss')prompt=[s.detail,'Make the microphone <strong>20 points brighter</strong> and keep Contrast unchanged. Use either slider or type a value.','The clip is on. Find the row below <strong>Brightness/Contrast</strong>, then choose the layer you expect to brighten.'][i];
 if(a.mode==='pass')prompt=['You kept the edit reversible. Next, choose which slider will make the microphone lighter.','You matched the brief. Next, predict where an adjustment will appear.','All three checks passed. See the result in the video or study notes, then try the <strong>Open Mic demo</strong>.'][i];
 main.innerHTML=taskBanner(s.heading,prompt)+
 '<div class="lesson-layout"><article class="lesson-column"><div class="film-title"><span><b>Open Mic</b><span class="topic-sep"> / </span>'+lessonNames[i]+'</span>'+learningBtn('notes','Study notes','text-open','','details')+'</div>'+
 '<div id="playerShell"><div class="film-wrap"><video playsinline preload="auto" id="conceptMedia" tabindex="0" aria-label="'+s.heading+' Press Space to play or pause."  disablepictureinpicture></video>'+
 '<button type="button" data-learn="play" id="centerPlay" aria-label="Play video">'+icon('play')+'</button></div>'+
 '<div class="playback">'+learningBtn('play','','transport','aria-label="Play" id="playLabel" title="Play or pause"','play')+
 learningBtn('rewind','','transport','aria-label="Back 10 seconds" title="Back 10 seconds"','rewind')+'<span class="readout" id="elapsed">0:00</span><input type="range" aria-label="Video position" step=".05" min="0" max="'+lessonDurations[i]+'" id="position"><span class="readout">'+timeLabel(lessonDurations[i])+'</span>'+
 learningBtn('full','','transport','aria-label="Full screen" title="Full screen"','expand')+
 '</div><div class="media-fallback" id="mediaFallback" hidden>Video unavailable here. Open Study notes to read the lesson and take the same check.</div></div></article>'+
 '<aside class="concept-side" aria-label="Lesson and practice"><div class="concept-list"><div class="list-top"><strong>Learn the concepts</strong><span>'+conceptCount()+'/3 checks</span></div>'+
 lessonNames.map((label,n)=>{
 const b=data.concepts.clips[n],done=b.mode==='pass',unlock=n<=nextConcept();
 return learningBtn('jump','<span class="part-number">'+(done?icon('check'):n+1)+'</span><span>'+label+'</span><small>'+(done?'1/1':timeLabel(lessonDurations[n]))+'</small>','concept-link','data-part="'+n+'" '+(unlock?'':'disabled')+(n===i?' aria-current="step"':''))
 }).join('')+'</div><div id="knowledge" tabindex="-1"></div></aside></div>';
 renderCheck();
}
function checkError(i,a){
 if(i===0)return 'The flat image combines the artwork and its effect. Look for the project with a separate Brightness/Contrast row.';
 if(i===2)return a.choice===3?'Clipping is on. It limits this adjustment to one layer. Choose just the row below it.':'The adjustment moved. Read the row directly below Brightness/Contrast. Which artwork does it contain?';
 const fix=[];
 if(a.b!==20)fix.push('Brightness is '+a.b+'. Set it to +20.');
 if(a.c!==0)fix.push('Return Contrast to 0. That slider changes the difference between light and dark areas.');
 return fix.join(' ');
}
function checkRange(key,label,n){
 return '<div class="quiz-range"><label for="concept'+key+'">'+label+'</label><input id="concept'+key+'" type="range" min="-100" max="100" step="1" data-concept-control="'+key+'" value="'+n+'"><input type="number" min="-100" max="100" step="1" data-concept-control="'+key+'" aria-label="Practice '+label+' value" value="'+n+'"></div>'
}
function paintPractice(){
 const el=$('practiceDetail');if(!el)return;
 const a=currentClip();const img=surface();paint(img,'mic',{...original(),at:'mic',clip:true,b:a.b,c:a.c});
 el.getContext('2d').drawImage(img,184,312,312,100,0,0,624,200);
}
function renderCheck(){
 const i=data.concepts.part,a=currentClip(),s=conceptInfo[i],container=$('knowledge');
 let body='';
 const chip='<div class="mini-label">Knowledge check '+(i+1)+' of 3</div>';
 if(a.mode==='pass'){
   body='<div class="grade-good">'+icon('tick')+'<b>1/1 · Correct</b></div><p>'+s.answer+'</p><h3>Next steps</h3><p>'+['Compare Brightness and Contrast in the next lesson.','Find out what controls which layer changes.','Watch the result or read the rest of the study notes. Try the edit on Open Mic.'][i]+'</p>';
   if(i===2)body+=learningBtn('reveal','Play the result','secondary wide','','play');
   body+=learningBtn('next',i===2?'Start Open Mic demo':'Next concept','primary wide','','arrow')+
     learningBtn('again','Replay this lesson','text-open','','reset');
 }else if(a.mode==='watch'){
   body=chip+'<h2>'+s.question+'</h2><p>'+['Watch what happens when the adjustment eye switches off and on. Then compare the two saved copies.','Watch the two examples, then use the practice sliders to follow a new brief.','At 0:55 the video will pause for a prediction. The study notes stop at the same point.'][i]+'</p>'+
     learningBtn('ask','Go to check','primary wide','','arrow')+
     '<p class="check-help">Use the silent video or study notes. You can retry each check. Only the client project counts toward your grade.</p>';
 }else{
   body=chip+'<h2>'+s.question+'</h2><p>'+s.detail+'</p>';
   if(i===1)body+='<canvas width="624" height="200" role="img" aria-label="Live preview of the microphone grille" id="practiceDetail"></canvas>'+checkRange('b','Brightness',a.b)+checkRange('c','Contrast',a.c);
   else body+='<fieldset class="response-set"><legend class="sr">'+s.question+'</legend>'+s.options.map((t,k)=>option(t,k,a.choice===k,'radio','concept-choice')).join('')+'</fieldset>';
   if(a.mode==='miss')body+='<div id="checkHint" role="status" tabindex="-1"><strong>0/1 · Try again</strong><p>'+checkError(i,a)+'</p>'+(a.tries>=2?'<p><b class="screen-label">Worked example</b> '+s.example+'</p>':'')+'</div>';
   body+=learningBtn('score',a.tries?'Check again':i===1?'Check settings':'Check answer','primary wide','','check')+
   learningBtn('review','Replay this part','text-open','','rewind');
 }
 container.innerHTML=body;paintPractice();
}
function stopLesson(){
 if(player){
   cancelAnimationFrame(raf);player.pause();player.removeAttribute('src');player.load();
   player=null;
 }
 filmUrl='';
}
function mountVideo(){
 const i=data.concepts.part,clip=currentClip(),c=data.concepts;
 const movie=player=$('conceptMedia');
 previousSec=-1;
 filmUrl='media/concept-'+i+'.webm';
 movie.addEventListener('loadedmetadata',()=>{
  if(player!==movie)return;
  if(clip.seconds>.05)movie.currentTime=Math.min(clip.seconds,lessonDurations[i]-.03);
  syncPlayer(false);
 });
 movie.addEventListener('error',()=>{if(player===movie&&movie.hasAttribute('src')){$('mediaFallback').hidden=false;$('centerPlay').hidden=true}});
 movie.addEventListener('play',()=>{if(movie!==player)return;syncPlayer(true);cancelAnimationFrame(raf);raf=requestAnimationFrame(tickMovie)});
 movie.addEventListener('timeupdate',()=>{if(movie===player)syncPlayer(true)});
 movie.addEventListener('seeking',()=>{if(movie===player)syncPlayer(true)});
 movie.addEventListener('pause',()=>{if(movie===player){syncPlayer(true);remember()}});
 movie.addEventListener('ended',()=>{
  if(movie!==player)return;
  if(clip.mode==='watch')openCheck(false);
  else if(clip.mode==='pass'&&i===2)announce('See the clipping result, then start the Open Mic demo.');
 });
 movie.addEventListener('click',togglePlayer);
 movie.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();togglePlayer()}});
 $('position').oninput=e=>{if(player){
    const n=Number(e.target.value);seekVideo(n);
    if(i===2&&clip.mode!=='pass'&&n>=55)openCheck(false);
 }};
 movie.src=filmUrl;
 syncPlayer(false);
}
function timeCap(){
 return data.concepts.part===2&&currentClip().mode!=='pass'?55:lessonDurations[data.concepts.part]
}
function seekVideo(time){
 if(!player)return;
 const a=currentClip(),value=Math.min(timeCap(),Math.max(0,time));
 a.seconds=value;
 if(player.readyState>=1)player.currentTime=value;
 syncPlayer(false);remember();
}
function tickMovie(){
 if(!player)return;
 syncPlayer(true);
 if(player&&!player.paused)raf=requestAnimationFrame(tickMovie)
}
function playLesson(){
 const el=player;if(!el)return;
 el.play().catch(err=>{if(player===el&&err.name!=='AbortError')toast('Choose Play again or use the study notes to continue.')});
}
function togglePlayer(){
 if(!player)return;
 if(!player.paused){player.pause();return}
 if(player.ended||player.currentTime>=timeCap()-.055)seekVideo(0);
 playLesson()
}
function syncPlayer(record){
 if(!player)return;
 const c=data.concepts,i=c.part,a=c.clips[i],duration=lessonDurations[i],v=player;
 const cur=Math.min(duration,v.currentTime);
 if(i===2&&a.mode!=='pass'&&cur>=54.985&&(!v.paused||cur>55.04)){
    v.pause();a.seconds=55;
    if(Math.abs(v.currentTime-55)>.04)v.currentTime=55;
    if(a.mode==='watch')openCheck(false);
    else if(a.mode==='ask'||a.mode==='miss')announce('Video paused for your prediction.');
 }
 const t=Math.min(timeCap(),cur);
 if(record&&v.readyState>=1){
   a.seconds=Math.round(t*100)/100;
   if(previousSec!==Math.floor(t)){previousSec=Math.floor(t);remember()}
 }
 const set=(el,k,val)=>{if(el.getAttribute(k)!==String(val))el.setAttribute(k,String(val))};
 const paused=v.paused,txt=paused?'Play':'Pause';
 const btn=$('playLabel');
 if(btn.title!==txt){btn.title=txt;btn.setAttribute('aria-label',txt);btn.innerHTML=icon(paused?'play':'pause')}
 $('centerPlay').hidden=!paused||t>.1||!$('mediaFallback').hidden;
 const pos=$('position');if(Math.abs(+pos.value-t)>.045)pos.value=t;
 set(pos,'aria-valuetext',timeLabel(t)+' of '+timeLabel(duration));
 if($('elapsed').textContent!==timeLabel(t))$('elapsed').textContent=timeLabel(t);
}
function focusKnowledge(){
 const node=$('checkHint')||$('knowledge');
 if(!node)return;
 node.focus({preventScroll:true});
 const rail=node.closest('.brief-rail');
 if(rail&&rail.scrollHeight>rail.clientHeight)keepVisible(node,rail);
 else if(node.getBoundingClientRect().bottom>innerHeight||node.getBoundingClientRect().top<0)node.scrollIntoView({block:'nearest'});
}
function openCheck(jump=true){
 if(!player||currentClip().mode==='pass')return;
 const a=currentClip(),i=data.concepts.part;
 player.pause();
 if(a.mode!=='miss')a.mode='ask';
 if(jump)seekVideo([52,62,55][i]);
 if(i===2&&a.seconds>=54.85)a.seconds=55;
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 $('playerShell').classList.remove('large-view');
 renderCheck();refreshConceptHeader();remember();focusKnowledge();
}
function refreshConceptHeader(){
 const i=data.concepts.part,s=conceptInfo[i],a=currentClip();
 const p=$('assignment').querySelector('p');
 if(a.mode==='pass')return;
 p.innerHTML=a.mode==='watch'?s.prompt:[s.detail,'Make the microphone <strong>20 points brighter</strong> and keep Contrast unchanged. Use either slider or type a value.','The clip is on. Find the row below <strong>Brightness/Contrast</strong>, then choose the layer you expect to brighten.'][i]
}
function scoreConcept(){
 const i=data.concepts.part,a=currentClip();
 if(a.mode==='pass')return;
 if(i!==1&&a.choice===null){toast('Select one answer before checking.');return}
 if(i===1&&Array.from(main.querySelectorAll('.quiz-range input[type="number"]')).some(el=>!el.value||!el.validity.valid)){
   toast('Enter a whole number between −100 and 100 for each setting.');return
 }
 player?.pause();
 const ok=checkConcept(i,a);
 if(a.first===null)a.first=ok;
 a.tries++;a.mode=ok?'pass':'miss';
 if(ok){
   if(i===2)a.seconds=55;
   show(true);announce('1/1. '+conceptInfo[i].answer+' '+conceptCount()+' out of 3 checks passed.');
   focusKnowledge()
 }else{
   renderCheck();remember();focusKnowledge();announce('0/1. '+checkError(i,a))
 }
}

const lessonNotes=[
 [
 [0,'Adjustment layer','A separate layer that stores color or tone settings. It changes how the artwork looks while the original pixels remain available. This is called non-destructive editing.'],
 [15,'When to use it','A school club may ask you to revise a poster after approval. Keep Brightness/Contrast separate so you can lower the same setting tomorrow without editing the original image.'],
 [33,'How to check it','Turn off the adjustment eye. The effect disappears and the microphone remains. Turn the eye back on to restore the effect.'],
 [47,'When you save','A flat image combines the artwork and effect. A layered project preserves the adjustment controls. In desktop Photoshop, a PSD saved with layers is one such format.']
 ],
 [
 [0,'Brightness','How light or dark the image looks overall. A positive setting makes the affected artwork lighter. A negative setting makes it darker.'],
 [14,'A dark subject','For a microphone in shadow, raise Brightness and check the grille. Stop before bright details disappear. Keep Contrast at 0 when the light and dark tones already look distinct.'],
 [32,'Contrast','The difference between light and dark tones. More contrast separates the tones. Less contrast brings them closer together.'],
 [42,'A faded photo or harsh light','Try increasing contrast when a team photo looks washed out. Reduce contrast when a stage light produces overly harsh differences between bright faces and dark shadows.'],
 [55,'Using both','A dim, flat picture can benefit from more brightness and a small increase in contrast. This example tries +20 and +10. Judge each project by its own brief.'],
 [65,'One change at a time','In this practice brief, increase Brightness by 20 points. Leave Contrast unchanged. The two practice settings start at 0.']
 ],
 [
 [0,'Unclipped adjustment','An unclipped adjustment affects the visible layers beneath it in this stack. Put it at the top when the whole poster should change together. Here the lettering is above the edit, so it stays unchanged.'],
 [18,'Clipping mask','The visible pixels of a base layer determine where the clipped layers above it appear. For a single clipped adjustment, check the arrow pointing to the row below.'],
 [29,'Choosing the base','An isolated microphone with transparency around it can receive an edit on its own. If the microphone and curtain share a single photograph, clipping to that photo alone cannot separate them. Isolate the subject or use a layer mask first.'],
 [39,'Predict the result','The stack now reads Lettering, Microphone, a clipped Brightness/Contrast adjustment at 0, then Curtain. When Brightness increases, what will change?'],
 [55,'What the move did','Only the curtain brightens. The clip is on, but the layer directly below the adjustment changed.'],
 [70,'Using the tools together','Choose an editable Brightness/Contrast adjustment for a dim microphone. Place it above Microphone, clip it, and set Brightness. Toggle its eye to verify the microphone changes while the curtain stays the same.']
 ]
];
function readAlong(){
 const i=data.concepts.part,a=currentClip();
 const body=lessonNotes[i].filter(r=>r[0]<timeCap()).map(([tm,heading,note])=>'<section class="transcript-part">'+learningBtn('listen',timeLabel(tm),'time-jump','data-from="'+tm+'" aria-label="Play from '+timeLabel(tm)+'"','play')+'<div><h3>'+heading+'</h3><p>'+note+'</p></div></section>').join('');
 const advance=a.mode==='pass'?learningBtn('next',i===2?'Start Open Mic demo':'Next concept','primary','','arrow'):learningBtn('ask','Go to check','primary','','arrow');
 openDialog('Study notes · '+lessonNames[i],body+methodGuide(i)+(i===2&&a.mode!=='pass'?'<p class="transcript-pause">Answer the prediction at 0:55 to see the remaining example.</p>':'')+'<div class="modal-actions">'+button('close','Back','secondary')+advance+'</div>');
}


document.addEventListener('change',e=>{
 if(data.page!==7)return;
 if(e.target.name==='concept-choice'){
   const a=currentClip();a.choice=+e.target.value;
   if(a.mode==='miss'){a.mode='ask';$('checkHint')?.remove()}
   remember()
 }
});
document.addEventListener('input',e=>{
 const key=e.target.dataset.conceptControl;
 if(!key||data.page!==7||!['b','c'].includes(key))return;
 const input=e.target,a=currentClip();
 if(a.mode==='miss'){a.mode='ask';$('checkHint')?.remove()}
 if(!input.value||!input.validity.valid)return;
 a[key]=Number(input.value);
 main.querySelectorAll('[data-concept-control="'+key+'"]').forEach(o=>{if(o!==input)o.value=a[key]});
 paintPractice();remember();
});
document.addEventListener('click',ev=>{
 const el=ev.target.closest('button[data-learn]');if(!el||el.disabled||data.page!==7)return;
 const action=el.dataset.learn,i=data.concepts.part,c=data.concepts,a=currentClip();
 if(modal.open)modal.close();
 switch(action){
  case 'play':togglePlayer();break;
  case 'rewind':seekVideo((player?.currentTime||0)-10);break;
  case 'full':{
   const area=$('playerShell');
   if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
   else if(area.requestFullscreen)area.requestFullscreen().catch(()=>area.classList.toggle('large-view'));
   else area.classList.toggle('large-view');break;
  }
  case 'notes':readAlong();break;
  case 'ask':openCheck();break;
  case 'score':scoreConcept();break;
  case 'listen':seekVideo(+el.dataset.from);playLesson();break;
  case 'again':seekVideo(0);playLesson();break;
  case 'review':seekVideo(conceptInfo[i].review);playLesson();break;
  case 'reveal':seekVideo(55);playLesson();break;
  case 'jump':if(+el.dataset.part<=nextConcept()){c.part=+el.dataset.part;show(true)}break;
  case 'next':if(a.mode!=='pass')return;if(i===2)go(1);else{c.part++;show(true)}break;
 }
});
window.addEventListener('pagehide',()=>{if(player){currentClip().seconds=Math.min(timeCap(),player.currentTime);remember()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)player?.pause()});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')$('playerShell')?.classList.remove('large-view')});


async function launch(){
 document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
 try{
  await Promise.all([sprite.decode(),document.fonts.load('700 100px Poster'),document.fonts.load('700 16px "DM Sans"'),document.fonts.load('400 16px "DM Sans"')]);
  createPlanes();configureClient();remember();welcome();
 }catch(err){
  main.innerHTML='<div class="card"><h2>Open the complete course file</h2><p>Download the HTML file and open it in a current browser. The poster artwork could not load here.</p></div>';
  console.error(err);
 }
}
launch();

