// 새해 다짐 카드. 미리보기와 저장본은 같은 canvas 를 쓴다.
// 고른 표시(테두리, 지우기, 크기)만 canvas 위에 겹친 svg 에 그려서 저장본에 들어가지 않는다.
'use strict';
const SITE='';      // 카드 맨 아래에 찍는 주소. 비워 두면 아무것도 찍지 않는다
const SIZE={tall:[1440,2560],wide:[2560,1440]};
const $=s=>document.querySelector(s);

const BACK=[
 {name:'해돋이',sky:['#f6b67c','#fbe3c0'],ink:'#4a2318',hill:['#d9785a','#a94a3d','#6e2f33'],sun:'#e2492f'},
 {name:'새벽 바다',sky:['#8fc3cf','#f4e6d2'],ink:'#123f4c',hill:['#5fa3b0','#2f7889','#17505f'],sun:'#f08a5b'},
 {name:'밤하늘',sky:['#101d3d','#3b4f80'],ink:'#fff4d6',hill:['#2b3d69','#1c2b50','#101b36'],sun:'#f7e3a1'},
 {name:'눈 덮인 산',sky:['#c9d9e2','#f5f8f9'],ink:'#26404f',hill:['#dfe9ee','#b7cbd5','#7f9cab'],sun:'#e8604c'},
 {name:'솔숲',sky:['#dfe8cf','#f7f4e2'],ink:'#1f4433',draw:forest},
 {name:'매화',sky:['#f8e6e4','#fdf6f0'],ink:'#6d2438',foot:'#6d2438',draw:plum},
 {name:'불꽃놀이',sky:['#150f35','#4a2a63'],ink:'#fff3d9',draw:fireworks},
 {name:'도시 야경',sky:['#1b2a4e','#d98a6a'],ink:'#fff6e6',draw:city},
 {name:'눈 오는 마을',sky:['#5f83a3','#c4d8e4'],ink:'#10283b',foot:'#26404f',draw:village},
 {name:'조각보',sky:['#fbf5e6','#fbf5e6'],ink:'#3b2a24',draw:patchwork},
 {name:'색종이',sky:['#fff8e8','#fff8e8'],ink:'#2a3350',foot:'#2a3350',draw:confetti},
 {name:'붉은 봉투',sky:['#bf3328','#9d221f'],ink:'#ffe6ab',draw:envelope}];
const PHOTO={name:'내 사진',ink:'#fff'};

// ── 배경 그림: 모두 코드로 직접 그린다. 글이 놓이는 가운데는 비워 둔다 ──
function rnd(i){const v=Math.sin(i*12.9898+4.1)*43758.5453;return v-Math.floor(v);}
function range(n,f){return Array.from({length:n},(_,i)=>f(i)).join('');}
function forest(w,h){const m=Math.min(w,h);
 const row=(y,size,color,n,seed)=>range(n,i=>{const x=w*(i+.5)/n+(rnd(seed+i)-.5)*w/n*.6,s=size*(.75+rnd(seed+i+40)*.5);
  return `<path d="M${x} ${y-s*2.3}l${s*.42} ${s*.85}h${-s*.18}l${s*.36} ${s*.8}h${-s*.2}l${s*.32} ${s*.8}h${-s*1.44}l${s*.32} ${-s*.8}h${-s*.2}l${s*.36} ${-s*.8}h${-s*.18}z" fill="${color}"/>`;})+
  `<rect y="${y-2}" width="${w}" height="${h-y+2}" fill="${color}"/>`;
 return `<circle cx="${w*.78}" cy="${h*.13}" r="${m*.09}" fill="#d9543c"/>`+row(h*.86,m*.1,'#a5bf9b',11,1)+row(h*.92,m*.13,'#5d8d70',9,2)+row(h*.985,m*.14,'#275443',8,3);}
function plum(w,h){const m=Math.min(w,h);
 const flower=(x,y,r)=>`<g transform="translate(${x} ${y})">${range(5,i=>`<circle cx="${Math.cos(i*1.2566-1.57)*r}" cy="${Math.sin(i*1.2566-1.57)*r}" r="${r*.72}" fill="#e77c8d"/>`)}<circle r="${r*.42}" fill="#f8d364"/></g>`;
 const branch=`<path d="M0 ${m*.02}C${m*.2} ${m*.1} ${m*.32} ${m*.02} ${m*.58} ${m*.17}M${m*.24} ${m*.07}C${m*.3} ${m*.16} ${m*.3} ${m*.2} ${m*.36} ${m*.27}" fill="none" stroke="#5a3a35" stroke-width="${m*.016}" stroke-linecap="round"/>`+
  [[.1,.05,.028],[.24,.08,.034],[.36,.27,.032],[.43,.07,.026],[.58,.17,.036],[.3,.17,.022]].map(([x,y,r])=>flower(m*x,m*y,m*r)).join('');
 return `<g>${branch}</g><g transform="translate(${w} ${h}) rotate(180)">${branch}</g>`+
  range(14,i=>`<ellipse cx="${w*rnd(i+70)}" cy="${h*(.7+rnd(i+90)*.24)}" rx="${m*.013}" ry="${m*.008}" fill="#efa3ae"/>`);}
function fireworks(w,h){const m=Math.min(w,h);
 return range(50,i=>`<circle cx="${w*rnd(i)}" cy="${h*rnd(i+60)}" r="${2+rnd(i+120)*4}" fill="#fff" opacity=".5"/>`)+
 [[.2,.11,.17,'#ffcf5c'],[.8,.13,.2,'#ff7d8b'],[.5,.8,.2,'#7fd8e8'],[.13,.76,.14,'#ff9d5c'],[.88,.75,.16,'#c9a2ff']].map(([x,y,r,c])=>
  `<g transform="translate(${w*x} ${h*y})" stroke="${c}" stroke-width="${m*.007}" stroke-linecap="round">${range(18,i=>{const a=i*Math.PI/9,p=m*r*(i%2?.72:1);
   return `<path d="M${Math.cos(a)*p*.35} ${Math.sin(a)*p*.35}L${Math.cos(a)*p} ${Math.sin(a)*p}"/>`;})}</g>`).join('');}
function city(w,h){const n=w>h?15:8,bw=w/n;
 return range(n,i=>{const bh=h*(.12+rnd(i+5)*.17),x=i*bw,y=h-bh;
  return `<rect x="${x}" y="${y}" width="${bw+2}" height="${bh}" fill="${i%2?'#16203c':'#22305a'}"/>`+range(18,k=>{
   const wy=y+36+Math.floor(k/3)*62;return rnd(i*20+k)>.4&&wy<h-120?`<rect x="${x+bw*(.17+k%3*.26)}" y="${wy}" width="${bw*.14}" height="30" fill="#ffd88a"/>`:'';});});}
function village(w,h){const n=w>h?8:4,s=w/n*.6,y=h*.9;
 return `<path d="M0 ${h*.8}Q${w*.3} ${h*.7} ${w*.55} ${h*.8}T${w} ${h*.77}V${h}H0z" fill="#e3edf2"/>`+range(n,i=>{const x=w*(i+.5)/n-s/2,t=y-s*(.6+rnd(i+9)*.35);
  return `<rect x="${x}" y="${t}" width="${s}" height="${y-t+20}" fill="${['#a8493c','#d49a4e','#4f7384','#8a5a4a'][i%4]}"/><path d="M${x-s*.14} ${t}L${x+s/2} ${t-s*.5}L${x+s*1.14} ${t}z" fill="#fff"/><rect x="${x+s*.36}" y="${t+s*.2}" width="${s*.28}" height="${s*.28}" fill="#ffe09a"/>`;})+
  `<rect y="${y}" width="${w}" height="${h-y}" fill="#fff"/>`+range(70,i=>`<circle cx="${w*rnd(i+200)}" cy="${h*rnd(i+300)}" r="${4+rnd(i+400)*8}" fill="#fff" opacity=".75"/>`);}
function patchwork(w,h){const c=['#c8402f','#e0a63a','#2f7a68','#36527e','#e58f86','#8f3a52','#9cbf9a'],n=w>h?16:9,k=w>h?9:16,cw=w/n,ch=h/k;
 return range(n*k,i=>{const x=i%n,y=Math.floor(i/n),edge=x===0||x===n-1||y<(w>h?1:2)||y>=k-2;   // 컴퓨터용은 위쪽을 한 줄로 줄여 제목 자리를 비운다
  if(!edge)return '';const a=c[Math.floor(rnd(i+1)*7)],b=c[Math.floor(rnd(i+500)*7)];
  return `<rect x="${x*cw}" y="${y*ch}" width="${cw+1}" height="${ch+1}" fill="${a}"/>`+(rnd(i+900)>.5?`<path d="M${x*cw} ${y*ch}h${cw}l${-cw} ${ch}z" fill="${b}"/>`:'');})+
  `<rect y="${h-105}" width="${w}" height="105" fill="#3b2a24"/>`;}
function confetti(w,h){const c=['#e4572e','#f3a712','#2a9d8f','#457b9d','#e56b8a'];
 return range(150,i=>{const x=rnd(i+11),y=rnd(i+222);if(x>.07&&x<.93&&y>.19&&y<.68||y>.94)return '';
  return `<g transform="translate(${w*x} ${h*y}) rotate(${rnd(i+333)*180})" fill="${c[i%5]}">${i%3===0?'<circle r="20"/>':i%3===1?'<rect x="-30" y="-10" width="60" height="20"/>':'<path d="M0-26L24 18H-24z"/>'}</g>`;});}
function envelope(w,h){const g='#e9bd5b',ring=(x,y,r)=>[1,.72,.44].map(k=>`<circle cx="${x}" cy="${y}" r="${r*k}" fill="none" stroke="${g}" stroke-width="8"/>`).join('');
 const m=Math.min(w,h);
 return `<g opacity=".45">${range(7,i=>ring(w*i/6,h*.86,m*.15))}${range(7,i=>ring(w*(i+.5)/6,h*.94,m*.15))}</g>
 <rect y="${h-105}" width="${w}" height="105" fill="#861b1a"/><rect x="50" y="50" width="${w-100}" height="${h-210}" rx="34" fill="none" stroke="${g}" stroke-width="10"/>`;}
let sceneNo=0;
function scene(b,w,h){
 const id='g'+(++sceneNo),y=h*.8;
 const wave=(dy,k)=>`M0 ${y+dy}C${w*.2} ${y+dy-k} ${w*.32} ${y+dy-k} ${w*.5} ${y+dy}S${w*.82} ${y+dy+k*.6} ${w} ${y+dy-k*.4}V${h}H0z`;
 return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${b.sky[0]}"/><stop offset="1" stop-color="${b.sky[1]}"/></linearGradient></defs>
 <rect width="${w}" height="${h}" fill="url(#${id})"/>${b.draw?b.draw(w,h):hills(b,w,h,y,wave)}`;}
function hills(b,w,h,y,wave){
 return `<circle cx="${w*.5}" cy="${y}" r="${Math.min(w,h)*.17}" fill="${b.sun}"/>
 <path d="${wave(h*.02,h*.07)}" fill="${b.hill[0]}"/><path d="${wave(h*.08,-h*.05)}" fill="${b.hill[1]}"/><path d="${wave(h*.14,h*.04)}" fill="${b.hill[2]}"/>`;}

const FONT=[
 {name:'바탕',family:'Gowun Batang',css:'"Gowun Batang",AppleMyungjo,serif'},
 {name:'둥근',family:'Jua',css:'"Jua","Apple SD Gothic Neo",sans-serif'},
 {name:'손글씨',family:'Nanum Pen Script',css:'"Nanum Pen Script",cursive'}];
// 스티커: 100x100 안에 직접 그린 그림
const STICK=[
 {name:'해',art:'<circle cx="50" cy="50" r="22" fill="#f0592b"/><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9" stroke="#f0592b" stroke-width="7" stroke-linecap="round"/>'},
 {name:'구름',art:'<path d="M25 72a17 17 0 0 1 2-34 24 24 0 0 1 45-3 19 19 0 0 1 3 37z" fill="#fff" stroke="#86a6b5" stroke-width="4"/>'},
 {name:'별',art:'<path d="M50 10l12 27 29 3-22 19 7 29-26-15-26 15 7-29L9 40l29-3z" fill="#f5bd2e"/>'},
 {name:'복주머니',art:'<path d="M35 34C14 48 10 88 32 90h36c22-2 18-42-3-56z" fill="#c8402f"/><path d="M33 34l-7-18 14 7 10-9 10 9 14-7-7 18z" fill="#e2604a"/><path d="M31 35h38" stroke="#f5c84b" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="63" r="12" fill="#f5c84b"/>'},
 {name:'꽃',art:'<g fill="#ea7f95"><circle cx="50" cy="28" r="17"/><circle cx="71" cy="44" r="17"/><circle cx="63" cy="69" r="17"/><circle cx="37" cy="69" r="17"/><circle cx="29" cy="44" r="17"/></g><circle cx="50" cy="51" r="11" fill="#f8d364"/>'},
 {name:'하트',art:'<path d="M50 88C8 58 8 20 31 18c10 0 16 7 19 14 3-7 9-14 19-14 23 2 23 40-19 70z" fill="#e0475b"/>'}];
// 처음 놓이는 자리(왼쪽 위). 60자 글과 겹치지 않게 폰용은 글의 위아래, 컴퓨터용은 글의 양옆에 둔다
const SPOT={tall:[[130,130],[1030,150],[610,110],[180,1850],[1010,1830],[600,1900]],
            wide:[[20,110],[2270,120],[20,540],[20,960],[2270,950],[2270,540]]};

const state={text:'',back:0,font:0,photo:null,items:[],sel:null,
 kind:matchMedia('(min-width:800px) and (pointer:fine)').matches?'wide':'tall',
 textAt:{tall:{x:0,y:0},wide:{x:0,y:0}}};       // textAt: 글을 원래 자리에서 옮긴 거리
const canvas=$('#card'),ctx=canvas.getContext('2d'),over=$('#over'),area=$('textarea');
const say=t=>{$('.say').textContent=t;};

// 카드 위 스티커. at: 카드 모양별 가운데 위치(x, y)와 너비(s). 그림이면 k(번호), 사진이면 img 와 ratio(세로/가로)
function addItem(o){
 const item={ratio:1,...o,at:{}};
 const used=new Set(state.items.filter(x=>o.img?x.img:x.k===o.k).map(x=>x.n));
 item.n=0;while(used.has(item.n))item.n++;
 const same=item.n%5+Math.floor(item.n/5)*.35;    // 같은 자리에 겹쳐 안 보이지 않게, 비어 있는 자리로 조금씩 비켜 놓는다
 for(const kind of ['tall','wide']){
  const [W,H]=SIZE[kind],tall=kind==='tall',max=tall?520:340;
  const a=o.img?{x:W/2,y:H*(tall?.76:.805),s:Math.max(120,Math.min(max,max/item.ratio))}
   :{x:SPOT[kind][o.k][0]+135,y:SPOT[kind][o.k][1]+135,s:270};
  if(o.img||tall)a.x+=(a.x>900&&tall?-1:1)*same*110;else a.y+=(a.y>700?-1:1)*same*80;
  item.at[kind]=a;}
 state.items.push(item);return item;}
function removeItem(o){state.items=state.items.filter(x=>x!==o);if(state.sel===o)state.sel=null;free(o.img);}
function free(c){if(c)c.width=c.height=0;}         // 안 쓰는 canvas 는 바로 비워 아이폰 메모리를 아낀다

// ── 그림 준비 ──
function loadImage(src){return new Promise((ok,no)=>{const img=new Image();img.onload=()=>ok(img);img.onerror=no;img.src=src;});}
function sheet(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;}
async function raster(inner,box,w,h){           // svg 그림을 canvas 로 바꿔 둔다. 사진과 글꼴은 svg 에 넣지 않아 빠질 일이 없다
 const img=await loadImage('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${box}">${inner}</svg>`));
 const c=sheet(w,h);c.getContext('2d').drawImage(img,0,0,w,h);return c;}
async function openPhoto(file,scale){           // 사진은 이 기기 안에서만 열고, 필요한 크기로 줄여 둔다
 const src=URL.createObjectURL(file);
 try{const img=await loadImage(src),w=img.naturalWidth,h=img.naturalHeight;
  if(!w||!h)throw new Error('크기를 알 수 없는 사진');
  const k=Math.min(1,scale(w,h),Math.sqrt(12e6/(w*h)));   // 아이폰 canvas 한도(약 1,600만 화소)보다 작게
  const c=sheet(w*k,h*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c;
 }finally{URL.revokeObjectURL(src);}}
let bg={key:'',img:null},bgWant='';
function loadBack(key){
 if(bgWant===key)return;
 bgWant=key;
 const [w,h]=SIZE[state.kind];
 raster(scene(BACK[state.back],w,h),`0 0 ${w} ${h}`,w,h).then(img=>{if(bgWant===key){free(bg.img);bg={key,img};refresh();}else free(img);})
  .catch(()=>{if(bgWant===key){bgWant='';say('배경을 그리지 못했어요. 다른 배경을 골라 주세요.');}});}
const fonts=new Map();
function loadFont(i){
 if(!fonts.has(i))fonts.set(i,document.fonts.load(`100px "${FONT[i].family}"`,'가나다').then(l=>{if(!l.length)throw new Error('글꼴 없음');})
  .catch(()=>{if(state.font===i)say('글꼴을 불러오지 못해 기본 글꼴로 보여요.');})
  .then(()=>{memo.key='';refresh();}));
 return fonts.get(i);}

// ── 글 배치 ──
function units(s){ctx.font=`100px ${FONT[state.font].css}`;return ctx.measureText(s).width/100;}   // 글자 크기 1 일 때의 너비
function wrap(text,max){                       // 낱말 단위로 줄을 나누고, 너무 긴 낱말만 글자에서 자른다
 const lines=[];
 for(const para of text.split('\n')){let line='';
  for(let word of para.split(' ')){
   while(units(word)>max){if(line){lines.push(line);line='';}
    let cut='';for(const c of word){if(cut&&units(cut+c)>max)break;cut+=c;}lines.push(cut);word=word.slice(cut.length);}
   const next=line?line+' '+word:word;
   if(line&&units(next)>max){lines.push(line);line=word;}else line=next;}
  lines.push(line);}
 return lines;}
function fit(text,w,h){                        // 가운데 글 자리에 들어가는 가장 큰 글자. 줄바꿈이 아주 많으면 더 작아진다
 for(let px=190;px>12;px-=px>60?6:4){const l=wrap(text,w/px);if(l.length*px*1.38<=h)return{px,l};}
 return{px:12,l:wrap(text,w/12)};}
const memo={key:'',val:null};
function layout(){
 const tall=state.kind==='tall',[w,h]=SIZE[state.kind],text=state.text.trim()||'올해의 다짐을 적어 주세요',key=[state.kind,state.font,text].join('|');
 if(memo.key!==key){
  const t=fit(text,w*.76,h*(tall?.42:.4)),top=h*(tall?.42:.45)-(t.l.length-1)*t.px*.69;
  memo.key=key;memo.val={...t,top};}
 return memo.val;}

// ── 카드 그리기(미리보기이자 저장본) ──
function paint(){
 const [w,h]=SIZE[state.kind],photo=state.back==='photo',b=photo?PHOTO:BACK[state.back],key=state.back+'-'+state.kind;
 if(!photo&&bg.key!==key){loadBack(key);return false;}
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 ctx.globalAlpha=1;
 if(photo){const p=state.photo,k=Math.max(w/p.width,h/p.height);
  ctx.fillStyle='#333';ctx.fillRect(0,0,w,h);
  ctx.drawImage(p,(w-p.width*k)/2,(h-p.height*k)/2,p.width*k,p.height*k);
  ctx.fillStyle='rgba(0,0,0,.38)';ctx.fillRect(0,0,w,h);           // 글이 잘 보이게 조금 어둡게 한다
 }else ctx.drawImage(bg.img,0,0);
 const t=layout(),at=state.textAt[state.kind],css=FONT[state.font].css;
 ctx.save();ctx.translate(at.x,at.y);ctx.textAlign='center';ctx.fillStyle=b.ink;
 ctx.font=`62px ${css}`;ctx.fillText('2027년 나의 다짐',w/2,t.top-t.px*.95-30);
 ctx.font=`${t.px}px ${css}`;ctx.globalAlpha=state.text.trim()?1:.45;
 t.l.forEach((l,i)=>ctx.fillText(l,w/2,t.top+i*t.px*1.38+t.px*.35));
 ctx.restore();
 for(const o of state.items){const a=o.at[state.kind],k=a.s/100;
  if(o.img){const r=o.ratio*50;
   ctx.fillStyle='#fff';ctx.fillRect(a.x-53*k,a.y-(r+3)*k,106*k,(r*2+6)*k);
   ctx.drawImage(o.img,a.x-50*k,a.y-r*k,100*k,r*2*k);
  }else if(STICK[o.k].img)ctx.drawImage(STICK[o.k].img,a.x-50*k,a.y-50*k,100*k,100*k);}
 ctx.save();ctx.textAlign='center';ctx.globalAlpha=.85;ctx.fillStyle=b.foot||'#fff';ctx.font='38px sans-serif';
 ctx.fillText(SITE,w/2,h-50);ctx.restore();
 return true;}

// ── 저장본 미리 만들기: 공유는 누른 즉시 파일이 있어야 해서 화면이 바뀔 때마다 만들어 둔다 ──
let version=0,frame=0,timer=0,ready=null;
function refresh(){
 version++;ready=null;clearTimeout(timer);
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(paint()&&state.text.trim())timer=setTimeout(make,350);});}
async function make(){
 const v=version,kind=state.kind;
 await Promise.all([loadFont(state.font),sticksReady]);
 if(v!==version)return;                         // 그사이 바뀌었으면 새로 그린 뒤 다시 만든다
 canvas.toBlob(blob=>{
  if(v!==version)return;
  if(!blob){say('이미지를 만들지 못했어요. 사진을 줄이고 다시 해 주세요.');return;}
  ready=new File([blob],`newyear-card-${kind==='tall'?'phone':'pc'}.png`,{type:'image/png'});},'image/png');}

// ── 고른 표시와 잡는 자리(canvas 위 svg) ──
const place=o=>{const a=o.at[state.kind];return `translate(${a.x} ${a.y}) scale(${a.s/100})`;};
function handles(o,r){                          // 오른쪽 위: 지우기, 오른쪽 아래: 크기. 스티커 크기와 상관없이 같은 크기로 보인다
 const u=640/o.at[state.kind].s,far=Math.max(0,19*u-57);   // 스티커가 작으면 손잡이를 바깥으로 밀어, 가운데를 잡으면 옮겨지게 한다
 const dot=(act,y,mark)=>`<g data-act="${act}" transform="translate(${57+far} ${y+Math.sign(y)*far}) scale(${u})"><circle r="19" fill="transparent"/><circle r="11" fill="#c8402f" stroke="#fff" stroke-width="2"/><path d="${mark}" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>`;
 return dot('del',-r-7,'M-4-4L4 4M4-4L-4 4')+dot('size',r+7,'M-4-4L4 4M4 0V4H0M-4 0V-4H0');}
function overlay(){
 const [w,h]=SIZE[state.kind],t=layout(),at=state.textAt[state.kind];
 over.setAttribute('viewBox',`0 0 ${w} ${h}`);
 over.innerHTML=`<g data-text transform="translate(${at.x} ${at.y})"><rect x="${w*.12}" y="${t.top-t.px*.95-110}" width="${w*.76}" height="${t.l.length*t.px*1.38+t.px*.3+130}" fill="transparent"/></g>`+
 state.items.map((o,i)=>{const r=o.ratio*50,edge=`x="-57" y="${-r-7}" width="114" height="${r*2+14}" fill="none" vector-effect="non-scaling-stroke"`;
  return `<g data-item="${i}" transform="${place(o)}"><rect x="-53" y="${-r-3}" width="106" height="${r*2+6}" fill="transparent"/>${o===state.sel
   ?`<rect ${edge} stroke="#fff" stroke-width="4"/><rect ${edge} stroke="#c8402f" stroke-width="2" stroke-dasharray="6 4"/>${handles(o,r)}`:''}</g>`;}).join('');}

function draw(){
 const has=!!state.text.trim();
 $('.card').className='card '+state.kind;
 canvas.setAttribute('aria-label','카드 미리보기: '+(has?state.text.trim():'문구 없음'));
 $('[data-count]').textContent=state.text.length;
 for(const b of document.querySelectorAll('[data-size]'))b.setAttribute('aria-pressed',b.dataset.size===state.kind);
 for(const b of document.querySelectorAll('[data-set]'))if(b.dataset.set!=='stick')
  b.setAttribute('aria-pressed',state[b.dataset.set]===Number(b.dataset.i));
 $('.edit').hidden=!state.sel;
 if(state.sel)$('.edit input').value=state.sel.at[state.kind].s;
 $('#share').disabled=$('#save').disabled=!has;
 overlay();refresh();}

// ── 끌기: 끄는 동안에는 그 표시만 옮기고 카드를 다시 그린다. 손을 떼면 전체를 맞춘다 ──
let drag=null;
// 스티커나 글을 잡았을 때만 화면이 같이 밀리지 않게 한다
over.addEventListener('touchstart',e=>{if(e.target.closest('[data-item],[data-text]'))e.preventDefault();},{passive:false});
$('.stage').addEventListener('pointerdown',e=>{
 if(drag||e.button)return;
 const g=e.target.closest('[data-item],[data-text]');
 if(!g){if(state.sel){state.sel=null;draw();}return;}
 e.preventDefault();area.blur();
 const [W,H]=SIZE[state.kind],box=over.getBoundingClientRect(),k=W/box.width,base={id:e.pointerId,g,W,H,k,px:e.clientX,py:e.clientY};
 if('text' in g.dataset){const t=state.textAt[state.kind];state.sel=null;drag={...base,mode:'text',x:t.x,y:t.y};return;}
 const o=state.items[Number(g.dataset.item)],act=e.target.closest('[data-act]')?.dataset.act,a=o.at[state.kind];
 if(act==='del'){removeItem(o);draw();return;}
 state.sel=o;
 const cx=box.left+a.x/k,cy=box.top+a.y/k;      // 크기 조절은 스티커 가운데에서 손가락까지의 거리로 정한다
 drag={...base,o,mode:act||'move',x:a.x,y:a.y,s:a.s,cx,cy,far:Math.max(8,Math.hypot(e.clientX-cx,e.clientY-cy))};});
addEventListener('pointermove',e=>{
 const d=drag;if(!d||e.pointerId!==d.id)return;
 const lim=(v,lo,hi)=>Math.max(lo,Math.min(hi,v)),dx=(e.clientX-d.px)*d.k,dy=(e.clientY-d.py)*d.k;
 if(d.mode==='text'){const t=state.textAt[state.kind];
  t.x=lim(d.x+dx,-d.W*.4,d.W*.4);t.y=lim(d.y+dy,-d.H*.4,d.H*.4);
  d.g.setAttribute('transform',`translate(${t.x} ${t.y})`);
 }else{const a=d.o.at[state.kind];
  if(d.mode==='size')a.s=lim(d.s*Math.hypot(e.clientX-d.cx,e.clientY-d.cy)/d.far,120,1200);
  else{a.x=lim(d.x+dx,0,d.W);a.y=lim(d.y+dy,0,d.H);}
  d.g.setAttribute('transform',place(d.o));}
 refresh();});
const drop=e=>{if(drag&&e.pointerId===drag.id){drag=null;draw();}};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);

// ── 메뉴 ──
const pick=(set,i,name,inner)=>`<button type="button" data-set="${set}" data-i="${i}" aria-label="${name}">${inner}</button>`;
$('#backs').innerHTML=BACK.map((b,i)=>pick('back',i,b.name,`<svg viewBox="0 0 400 400" width="100%" height="44" preserveAspectRatio="xMidYMax slice">${scene(b,400,400)}</svg>`)).join('');
$('#fonts').innerHTML=FONT.map((f,i)=>pick('font',i,f.name,`<span style='font-family:${f.css}'>${f.name}</span>`)).join('');
$('#sticks').innerHTML=STICK.map((s,i)=>pick('stick',i,s.name,`<svg viewBox="0 0 100 100" width="28" height="28">${s.art}</svg>`)).join('');
$('.app').addEventListener('click',e=>{
 const b=e.target.closest('[data-size],[data-set]');if(!b)return;
 const i=Number(b.dataset.i);say('');
 if(b.dataset.size)state.kind=b.dataset.size;
 else if(b.dataset.set==='stick')state.sel=addItem({k:i});   // 누를 때마다 하나씩 더 붙는다
 else state[b.dataset.set]=i;
 if(b.dataset.set==='font')loadFont(i);
 draw();});
$('#del').addEventListener('click',()=>{if(state.sel)removeItem(state.sel);draw();});
$('.edit input').addEventListener('input',e=>{if(state.sel){state.sel.at[state.kind].s=Number(e.target.value);draw();}});
area.addEventListener('input',()=>{state.text=area.value.slice(0,60);draw();});
area.addEventListener('change',()=>{if(area.value!==state.text)area.value=state.text;});   // 한글 조합 중에는 고치지 않고 입력이 끝나면 맞춘다
const badPhoto=()=>say('이 사진은 열 수 없어요. 다른 사진을 골라 주세요.');
$('#photo').addEventListener('change',async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 say('');
 try{const p=await openPhoto(f,(w,h)=>2560/Math.min(w,h));free(state.photo);state.photo=p;state.back='photo';draw();}catch{badPhoto();}});
$('#photos').addEventListener('change',async e=>{
 const files=[...e.target.files];e.target.value='';say('');
 for(const f of files){
  if(state.items.filter(x=>x.img).length>=12){say('사진 스티커는 12장까지 붙일 수 있어요.');break;}
  try{const img=await openPhoto(f,(w,h)=>1200/Math.max(w,h));state.sel=addItem({img,ratio:img.height/img.width});draw();}catch{badPhoto();}}});

// ── 공유와 저장 ──
const box=$('#sheet');let boxUrl='',sharing=false;
function download(file,a=document.createElement('a')){
 const url=URL.createObjectURL(file);a.href=url;a.download=file.name;return url;}
function showSheet(file){                       // 저장이 막히는 브라우저를 위해 길게 눌러 저장할 이미지를 띄운다
 if(boxUrl)URL.revokeObjectURL(boxUrl);
 boxUrl=download(file,$('#file'));box.querySelector('img').src=boxUrl;
 if(box.showModal)box.showModal();else box.setAttribute('open','');}
$('#close').addEventListener('click',()=>{if(box.close)box.close();else box.removeAttribute('open');});
const wait=()=>say('이미지를 만드는 중이에요. 잠시 뒤 다시 눌러 주세요.');
$('#share').addEventListener('click',async()=>{
 const file=ready;if(!file)return wait();
 say('');
 let can=false;try{can=!!navigator.share&&!!navigator.canShare&&navigator.canShare({files:[file]});}catch{}
 if(!can){say('이 브라우저는 바로 공유할 수 없어요. 이미지를 저장한 뒤 카톡에서 보내 주세요.');showSheet(file);return;}
 if(sharing)return;                               // 공유 창이 떠 있는데 또 누른 경우
 sharing=true;
 try{await navigator.share({files:[file]});}
 catch(err){if(err.name==='AbortError')return;   // 사용자가 공유를 취소한 것은 오류가 아니다
  say('공유하지 못했어요. 이미지를 저장한 뒤 카톡에서 보내 주세요.');showSheet(file);}
 finally{sharing=false;}});
$('#save').addEventListener('click',()=>{
 const file=ready;if(!file)return wait();
 say('');
 if(matchMedia('(pointer:coarse)').matches){showSheet(file);return;}
 const a=document.createElement('a'),url=download(file,a);
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 say('이미지를 저장했어요.');});

const sticksReady=Promise.all(STICK.map(async s=>{s.img=await raster(s.art,'0 0 100 100',1200,1200);}))
 .catch(()=>say('스티커를 그리지 못했어요. 화면을 새로 고쳐 주세요.')).then(refresh);
addItem({k:1});addItem({k:3});
area.value='';
draw();loadFont(state.font);
