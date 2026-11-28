const c=document.getElementById('world'),ctx=c.getContext('2d');
const dialog=document.getElementById('dialog'),speaker=document.getElementById('speaker'),message=document.getElementById('message'),choices=document.getElementById('choices');
const player={x:365,y:310,r:11,speed:2.5};
const npc={x:545,y:245,name:'Mira',color:'#e8a6b7'};
let keys={},active=false,step=0,hasQuest=false,questDone=false,berries=0;
const trees=[[70,80],[130,55],[205,92],[680,80],[740,125],[690,180],[90,400],[160,420],[735,400],[620,60],[260,65]];
function rect(x,y,w,h,col){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
function circle(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function draw(){
 ctx.clearRect(0,0,800,480);
 // grass clearing and forest
 rect(0,0,800,480,'#294638');
 // distant sea and cliff edge
 rect(0,0,800,125,'#d87555');
 rect(0,0,800,92,'#f3a45f');
 for(let i=0;i<18;i++){ctx.strokeStyle='rgba(255,220,160,.22)';ctx.beginPath();ctx.moveTo(i*50,75+(i%3)*8);ctx.lineTo(i*50+35,75+(i%3)*8);ctx.stroke()}
 // cliff rim
 rect(0,116,800,12,'#8a674e');rect(0,128,800,352,'#31503d');
 // path
 ctx.fillStyle='#80664b';ctx.beginPath();ctx.moveTo(310,480);ctx.lineTo(440,480);ctx.lineTo(570,220);ctx.lineTo(480,210);ctx.closePath();ctx.fill();
 // trees
 for(const [x,y] of trees){rect(x-4,y+8,8,25,'#68462e');circle(x,y,21,'#183a2d');circle(x-10,y-8,14,'#24503a')}
 // hut
 rect(585,115,145,85,'#755037');ctx.fillStyle='#493326';ctx.beginPath();ctx.moveTo(570,120);ctx.lineTo(655,65);ctx.lineTo(745,120);ctx.closePath();ctx.fill();
 rect(635,148,28,52,'#38291f');rect(680,137,24,20,'#e9a45c');rect(680,137,24,20,'rgba(255,190,90,.35)');
 // campfire
 circle(395,230,25,'#6e5944');circle(395,230,17,'#332c26');
 ctx.strokeStyle='#9a5d32';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(380,238);ctx.lineTo(410,220);ctx.moveTo(380,220);ctx.lineTo(410,239);ctx.stroke();
 circle(395,218,10,'#ff9a35');circle(395,216,5,'#ffe18b');
 // log seat
 rect(285,326,130,13,'#68452e');circle(285,332,7,'#9a7048');circle(415,332,7,'#9a7048');
 // NPC
 circle(npc.x,npc.y+12,9,'#17241e');circle(npc.x,npc.y,10,npc.color);rect(npc.x-7,npc.y+9,14,18,'#a65b76');
 // player
 circle(player.x,player.y+11,9,'#17241e');circle(player.x,player.y,10,'#e9c19b');rect(player.x-8,player.y+8,16,20,'#526c91');
 // prompt
 let d=Math.hypot(player.x-npc.x,player.y-npc.y);
 if(d<55){ctx.fillStyle='#fff2cf';ctx.font='bold 14px sans-serif';ctx.fillText('E · Bicara',npc.x-35,npc.y-24)}
 ctx.fillStyle='rgba(15,22,20,.65)';ctx.fillRect(12,438,260,28);ctx.fillStyle='#f5ead7';ctx.font='13px sans-serif';ctx.fillText('Pondok Tebing · Senja Hari',22,457);
 requestAnimationFrame(draw);
}
function show(name,text,opts=[]){active=true;dialog.style.display='block';speaker.textContent=name;message.textContent=text;choices.innerHTML='';opts.forEach(o=>{let b=document.createElement('button');b.textContent=o.label;b.onclick=o.fn;choices.appendChild(b)})}
function closeDialog(){active=false;dialog.style.display='none'}
function talk(){
 if(active){closeDialog();return}
 if(Math.hypot(player.x-npc.x,player.y-npc.y)>58){show('','Tidak ada siapa-siapa di dekatmu. Dekati Mira dulu.');return}
 if(!hasQuest&&!questDone){
 show('Mira','Hei, petualang! Aku Mira, pengelana yang tersesat saat mencari tanaman obat. Boleh minta bantuan?',[
 {label:'Tentu. Apa yang kamu cari?',fn:()=>show('Mira','Aku butuh 3 buah beri merah dari semak di tepi hutan. Semaknya tumbuh di dekat pepohonan.',[{label:'Aku carikan.',fn:()=>{hasQuest=true;show('Mira','Terima kasih! Cari semak kecil berwarna merah di sekitar pepohonan. (Untuk demo, tekan tombol Cari beri.)',[{label:'Mengerti',fn:closeDialog},{label:'Cari beri',fn:collect}])}}])},
 {label:'Maaf, belum bisa.',fn:()=>show('Mira','Tidak apa-apa. Aku akan menunggu di sini.',[{label:'Baik',fn:closeDialog}])}
 ]);return}
 if(hasQuest&&!questDone){show('Mira',`Kamu sudah menemukan ${berries}/3 beri merah?`,[{label:'Cari beri',fn:collect},{label:'Nanti dulu',fn:closeDialog}]);return}
 show('Mira','Terima kasih sudah membantuku! Kalau beristirahat, api unggun di sana cukup hangat. Semoga kita bertemu lagi.',[{label:'Sampai nanti',fn:closeDialog}]);
}
function collect(){
 if(!hasQuest){show('','Kamu belum menerima permintaan Mira.',[{label:'Oke',fn:closeDialog}]);return}
 berries=Math.min(3,berries+1);
 if(berries>=3){hasQuest=false;questDone=true;document.getElementById('stats').innerHTML='❤️ HP 100/100 · ⭐ Lv. 1<br>🪙 40 koin';show('Mira','Wah, lengkap! Ini hadiah 15 koin untukmu. Terima kasih banyak!',[{label:'Sama-sama',fn:closeDialog}])}
 else show('','Kamu menemukan 1 beri merah. ('+berries+'/3)',[{label:'Lanjut',fn:closeDialog}]);
}
function move(dx,dy){if(active)return;player.x=Math.max(18,Math.min(782,player.x+dx));player.y=Math.max(150,Math.min(425,player.y+dy))}
window.addEventListener('keydown',e=>{let k=e.key.toLowerCase();if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();keys[k]=true;if(k==='e')talk();if(k==='escape')closeDialog()});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function loopMove(){if(keys['w']||keys['arrowup'])move(0,-player.speed);if(keys['s']||keys['arrowdown'])move(0,player.speed);if(keys['a']||keys['arrowleft'])move(-player.speed,0);if(keys['d']||keys['arrowright'])move(player.speed,0);requestAnimationFrame(loopMove)}
document.querySelectorAll('[data-move]').forEach(b=>{let dir=b.dataset.move,delta={up:[0,-5],down:[0,5],left:[-5,0],right:[5,0]}[dir];let timer; b.addEventListener('pointerdown',e=>{e.preventDefault();move(...delta);timer=setInterval(()=>move(...delta),45)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>clearInterval(timer)))});
document.getElementById('talk').onclick=talk;document.getElementById('close').onclick=closeDialog;
draw();loopMove();
