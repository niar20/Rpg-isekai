const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;
const W=1600,H=1200,T=32;
const player={x:790,y:760,dir:'down',moving:false,frame:0,hp:100};
const npc={x:900,y:650,name:'Mira'};
const dialog=document.getElementById('dialog'),speaker=document.getElementById('speaker'),message=document.getElementById('message'),choices=document.getElementById('choices');
const keys={};let active=false,hasQuest=false,questDone=false,berries=0,coins=25,lastTime=0,anim=0;
const bushes=[{x:560,y:510},{x:1160,y:500},{x:1260,y:850},{x:480,y:930},{x:1040,y:1030}];
const trees=[];
for(let y=100;y<H-80;y+=95)for(let x=90;x<W-80;x+=105){if(Math.abs(x-800)>250||Math.abs(y-700)>220){if(((x*7+y*3)%5)!==0)trees.push({x:x+((y%3)*13),y:y+((x%4)*9)})}}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function tile(x,y,c){rect(x,y,T,T,c)}
function drawTree(x,y){ // chunky pixel canopy with trunk + highlights
 rect(x-5,y+14,11,23,'#62432e');rect(x-9,y+18,18,5,'#795238');
 rect(x-22,y-8,44,30,'#174333');rect(x-16,y-20,32,24,'#20543b');rect(x-8,y-27,19,16,'#286344');
 rect(x-17,y-9,9,8,'#34734a');rect(x+8,y+2,8,7,'#123b30');rect(x-3,y+29,7,4,'#4b3929');
}
function drawHouse(x,y){ // cottage
 rect(x,y+32,150,95,'#936345');rect(x+13,y+47,124,80,'#b17a4f');
 rect(x-12,y+24,174,20,'#553b2d');rect(x+8,y-10,140,40,'#67452f');rect(x+27,y-25,105,22,'#80563a');
 rect(x+63,y+77,29,50,'#382b25');rect(x+112,y+59,22,22,'#f5c477');rect(x+116,y+63,14,14,'#ffe0a0');
}
function drawBush(b){rect(b.x-15,b.y,30,18,'#376b43');rect(b.x-10,b.y-7,20,13,'#4b824b');rect(b.x-7,b.y+3,5,5,'#e34f50');rect(b.x+5,b.y-1,5,5,'#e34f50');rect(b.x+1,b.y+7,5,5,'#f47b61')}
function drawPerson(x,y,type,frame=0){ // detailed tiny 16-bit adventurer/NPC
 const bob=frame?Math.sin(anim/110)*2:0;y+=bob;
 // shadow
 rect(x-12,y+24,25,5,'#15251f88');
 if(type==='player'){
  // boots, cloak, body, arms
  rect(x-9,y+17,7,8,'#49352d');rect(x+3,y+17,7,8,'#49352d');
  rect(x-10,y+2,20,18,'#426b9a');rect(x-14,y+5,5,12,'#d3a77c');rect(x+9,y+5,5,12,'#d3a77c');
  rect(x-8,y-1,16,7,'#d8e0e3');rect(x-7,y-13,14,14,'#d8aa82');rect(x-8,y-17,16,6,'#513b2d');rect(x-10,y-14,4,8,'#513b2d');
  rect(x-4,y-7,2,2,'#30251f');rect(x+3,y-7,2,2,'#30251f');rect(x-7,y-20,14,4,'#b7c9d0');
 }else{
  rect(x-8,y+17,7,8,'#533a32');rect(x+2,y+17,7,8,'#533a32');
  rect(x-10,y+1,20,18,'#a95f79');rect(x-14,y+5,5,11,'#e2b18c');rect(x+9,y+5,5,11,'#e2b18c');
  rect(x-8,y-13,16,15,'#edc09a');rect(x-10,y-18,20,8,'#8d4d58');rect(x-12,y-12,5,13,'#8d4d58');rect(x+7,y-12,5,13,'#8d4d58');
  rect(x-4,y-7,2,2,'#382823');rect(x+3,y-7,2,2,'#382823');rect(x-9,y-20,18,4,'#d9a66e');
 }
}
function drawWorld(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 const camX=Math.max(0,Math.min(W-canvas.width,player.x-canvas.width/2));
 const camY=Math.max(0,Math.min(H-canvas.height,player.y-canvas.height/2));
 ctx.save();ctx.translate(-Math.floor(camX),-Math.floor(camY));
 // grass checker tiles
 for(let y=0;y<H;y+=T)for(let x=0;x<W;x+=T)tile(x,y,((x/T+y/T)%2?'#315a42':'#355f45'));
 // patches of flowers and grass
 for(let i=0;i<170;i++){let x=(i*197+83)%W,y=(i*113+57)%H;rect(x,y,3,3,i%3?'#668653':'#d1b76b')}
 // pond
 rect(1120,160,330,220,'#254c58');rect(1140,180,290,180,'#367184');rect(1160,195,80,5,'#78a6a0');rect(1300,310,95,5,'#78a6a0');
 // winding paths
 ctx.fillStyle='#9a7955';ctx.beginPath();ctx.moveTo(700,1200);ctx.lineTo(860,1200);ctx.lineTo(900,830);ctx.lineTo(1010,690);ctx.lineTo(940,610);ctx.lineTo(760,750);ctx.lineTo(620,900);ctx.closePath();ctx.fill();
 ctx.fillStyle='#b08a61';ctx.fillRect(850,680,210,38);ctx.fillRect(985,675,30,110);
 // bridge
 rect(1110,250,150,28,'#80583a');for(let x=1120;x<1250;x+=24)rect(x,245,4,38,'#c0925c');
 // trees
 trees.forEach(t=>drawTree(t.x,t.y));
 // cottages/camp
 drawHouse(1020,430);drawHouse(270,700);
 // campfire
 rect(700,660,42,8,'#77523a');rect(710,650,24,8,'#a76b3c');rect(714,638,15,15,'#e87935');rect(718,630,8,12,'#ffd16d');
 // berry bushes
 bushes.forEach(drawBush);
 // NPC and player
 drawPerson(npc.x,npc.y,'npc',1);drawPerson(player.x,player.y,'player',player.moving?1:0);
 if(Math.hypot(player.x-npc.x,player.y-npc.y)<65){rect(npc.x-28,npc.y-52,56,19,'#17251f');ctx.fillStyle='#ffe5a5';ctx.font='bold 13px monospace';ctx.fillText('E BICARA',npc.x-25,npc.y-38)}
 bushes.forEach(b=>{if(Math.hypot(player.x-b.x,player.y-b.y)<55){ctx.fillStyle='#fff0c7';ctx.font='bold 12px monospace';ctx.fillText('E AMBIL',b.x-25,b.y-20)}});
 ctx.restore();
 document.getElementById('location').textContent=player.y<400?'Tepi Danau':player.x<500?'Hutan Barat':player.y>900?'Jalur Selatan':'Desa Tepi Tebing';
}
function render(){drawWorld();requestAnimationFrame(render)}
function show(name,text,opts=[]){active=true;dialog.style.display='block';speaker.textContent=name||'INFO';message.textContent=text;choices.innerHTML='';opts.forEach(o=>{let b=document.createElement('button');b.textContent=o.label;b.onclick=o.fn;choices.appendChild(b)})}
function closeDialog(){active=false;dialog.style.display='none'}
function collect(){
 if(!hasQuest){show('INFO','Semak ini memiliki beberapa buah beri merah. Mira mungkin membutuhkannya.');return}
 let b=bushes.find(b=>Math.hypot(player.x-b.x,player.y-b.y)<58);
 if(!b){show('INFO','Dekati semak beri yang terlihat di sekitar hutan.');return}
 bushes.splice(bushes.indexOf(b),1);berries++;
 if(berries>=3){hasQuest=false;questDone=true;coins+=15;document.getElementById('coins').textContent=coins;document.getElementById('questTag').textContent='✓ Misi selesai';show('Mira','Kamu berhasil! Terima kasih sudah mengumpulkan tiga beri merah. Ini 15 koin untukmu!',[{label:'Sama-sama',fn:closeDialog}])}
 else{document.getElementById('questTag').textContent=`Beri merah ${berries}/3`;show('INFO',`Kamu menemukan beri merah (${berries}/3). Cari semak lainnya!`,[{label:'Lanjut',fn:closeDialog}])}
}
function talk(){
 if(active){closeDialog();return}
 if(Math.hypot(player.x-npc.x,player.y-npc.y)>65){let b=bushes.find(b=>Math.hypot(player.x-b.x,player.y-b.y)<58);if(b){collect();return}show('INFO','Tidak ada siapa-siapa di dekatmu. Jelajahi map dan dekati Mira.');return}
 if(!hasQuest&&!questDone){show('Mira','Hei, petualang! Aku Mira. Aku sedang mencari tanaman obat. Bisa bantu mengumpulkan 3 buah beri merah dari semak di sekitar hutan?',[
 {label:'Tentu, aku bantu.',fn:()=>{hasQuest=true;document.getElementById('questTag').textContent='Misi: beri merah 0/3';show('Mira','Terima kasih! Cari semak dengan buah merah. Dekati semak lalu tekan E atau tombol AKSI.',[{label:'Mengerti',fn:closeDialog}])}},
 {label:'Maaf, nanti dulu.',fn:()=>show('Mira','Tidak apa-apa. Aku akan menunggu di sini.',[{label:'Baik',fn:closeDialog}])}]);return}
 if(hasQuest){show('Mira',`Bagaimana pencariannya? Beri merah terkumpul ${berries}/3.`,[{label:'Mengerti',fn:closeDialog}]);return}
 show('Mira','Terima kasih atas bantuanmu! Istirahatlah di dekat api unggun. Dunia ini masih luas untuk dijelajahi.',[{label:'Sampai nanti',fn:closeDialog}]);
}
function interact(){if(active){closeDialog();return}if(Math.hypot(player.x-npc.x,player.y-npc.y)<65){talk();return}collect()}
function move(dx,dy){if(active)return;let nx=Math.max(28,Math.min(W-28,player.x+dx)),ny=Math.max(35,Math.min(H-30,player.y+dy));player.x=nx;player.y=ny;player.moving=true;if(Math.abs(dx)>Math.abs(dy))player.dir=dx<0?'left':'right';else if(dy)player.dir=dy<0?'up':'down';}
window.addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();keys[k]=true;if(k==='e')interact();if(k===' '){interact()}if(k==='escape')closeDialog()});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function loop(t){let dt=Math.min(32,t-lastTime||16);lastTime=t;anim+=dt;player.moving=false;let s=2.8*dt/16;if(keys.w||keys.arrowup)move(0,-s);if(keys.s||keys.arrowdown)move(0,s);if(keys.a||keys.arrowleft)move(-s,0);if(keys.d||keys.arrowright)move(s,0);requestAnimationFrame(loop)}
document.querySelectorAll('[data-move]').forEach(btn=>{let delta={up:[0,-5],down:[0,5],left:[-5,0],right:[5,0]}[btn.dataset.move],timer;btn.addEventListener('pointerdown',e=>{e.preventDefault();move(...delta);timer=setInterval(()=>move(...delta),45)});['pointerup','pointerleave','pointercancel'].forEach(ev=>btn.addEventListener(ev,()=>clearInterval(timer)))});
document.getElementById('talk').onclick=interact;document.getElementById('action').onclick=interact;
render();requestAnimationFrame(loop);
