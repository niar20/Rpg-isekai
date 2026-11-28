const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
const W=960,H=600;let player={x:470,y:340,hp:100,level:1,gold:40},dir={x:0,y:0},last=0,storyStep=0,metNpc=false,shopUsed=false,quest=0;
const npc={x:600,y:315,name:'Lina'};let monsters=[{x:760,y:210,hp:3,alive:true},{x:820,y:365,hp:3,alive:true}];
const trees=[[90,140],[160,90],[260,150],[830,100],[900,180],[100,440],[220,500],[870,470],[740,520],[350,90],[520,95]];
const buildings=[{x:420,y:105,w:150,h:110,c:'#9a6842',roof:'#593c2e'},{x:135,y:300,w:120,h:92,c:'#9b7048',roof:'#60432e'},{x:700,y:410,w:140,h:100,c:'#8a603e',roof:'#52382c'}];
function iso(x,y){return{x:(x-y)*.82+480,y:(x+y)*.43+40}}
function poly(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach((p,i)=>{let q=iso(p[0],p[1]);i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y)});ctx.closePath();ctx.fill()}
function tile(x,y,color){let p=iso(x,y);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+42,p.y+22);ctx.lineTo(p.x,p.y+44);ctx.lineTo(p.x-42,p.y+22);ctx.closePath();ctx.fill()}
function drawTree(x,y){let p=iso(x,y);ctx.fillStyle='#503b2b';ctx.fillRect(p.x-5,p.y-12,10,27);ctx.fillStyle='#173e30';ctx.fillRect(p.x-23,p.y-38,46,30);ctx.fillStyle='#276044';ctx.fillRect(p.x-17,p.y-47,34,23);ctx.fillStyle='#47794b';ctx.fillRect(p.x-8,p.y-48,13,8)}
function house(b){let p=iso(b.x,b.y);ctx.fillStyle='#0005';ctx.fillRect(p.x-4,p.y+30,b.w+10,12);ctx.fillStyle=b.c;ctx.fillRect(p.x,p.y-b.h/2,b.w,b.h/2);ctx.fillStyle=b.roof;ctx.beginPath();ctx.moveTo(p.x-15,p.y-b.h/2);ctx.lineTo(p.x+b.w/2,p.y-b.h/2-48);ctx.lineTo(p.x+b.w+15,p.y-b.h/2);ctx.closePath();ctx.fill();ctx.fillStyle='#34251f';ctx.fillRect(p.x+b.w*.43,p.y-35,27,35);ctx.fillStyle='#f6d27d';ctx.fillRect(p.x+b.w*.72,p.y-55,19,18)}
function person(x,y,color,hero=false){let p=iso(x,y);ctx.fillStyle='#0006';ctx.fillRect(p.x-12,p.y+17,25,6);ctx.fillStyle='#d8ae8b';ctx.fillRect(p.x-8,p.y-16,16,17);ctx.fillStyle=hero?'#365c91':color;ctx.fillRect(p.x-12,p.y,24,24);ctx.fillStyle='#252323';ctx.fillRect(p.x-5,p.y-9,3,3);ctx.fillRect(p.x+3,p.y-9,3,3);ctx.fillStyle='#30261f';ctx.fillRect(p.x-9,p.y-19,18,6);if(hero){ctx.fillStyle='#d6c7a3';ctx.fillRect(p.x-14,p.y+22,10,8);ctx.fillRect(p.x+4,p.y+22,10,8)}}
function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle='#315b42';ctx.fillRect(0,0,W,H);
for(let y=0;y<12;y++)for(let x=0;x<18;x++){let p=iso(x*58,y*58);ctx.fillStyle=(x+y)%2?'#356447':'#315d43';ctx.fillRect(p.x-25,p.y-13,50,26)}
// roads
poly([[0,390],[0,470],[390,470],[570,260],[520,230],[340,390]],'#96764e');poly([[390,470],[455,470],[560,330],[525,315]],'#a7895c');
trees.forEach(t=>drawTree(...t));buildings.forEach(house);
let camp=iso(330,300);ctx.fillStyle='#594633';ctx.fillRect(camp.x-20,camp.y-5,40,9);ctx.fillStyle='#f59a3d';ctx.fillRect(camp.x-8,camp.y-22,16,18);ctx.fillStyle='#ffe29a';ctx.fillRect(camp.x-4,camp.y-18,8,10);
person(npc.x,npc.y,'#c66b91');person(player.x,player.y,'#416a9d',true);
monsters.forEach(m=>{if(!m.alive)return;let p=iso(m.x,m.y);ctx.fillStyle='#20352b';ctx.fillRect(p.x-15,p.y-12,30,25);ctx.fillStyle='#8fbd67';ctx.fillRect(p.x-11,p.y-20,22,12);ctx.fillStyle='#f8df9a';ctx.fillRect(p.x-7,p.y-12,4,4);ctx.fillRect(p.x+4,p.y-12,4,4)});
let pp=iso(player.x,player.y);ctx.strokeStyle='#ffe19b';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(pp.x,pp.y+16,22,8,0,0,Math.PI*2);ctx.stroke();requestAnimationFrame(draw)}
function update(){let mag=Math.hypot(dir.x,dir.y)||1;player.x=Math.max(30,Math.min(900,player.x+dir.x/mag*2.3));player.y=Math.max(30,Math.min(560,player.y+dir.y/mag*2.3));}
setInterval(update,16);draw();
const $=id=>document.getElementById(id);
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1800)}
function story(speaker,text){$('speaker').textContent=speaker;$('story').textContent=text}
const intro=[['Suara misterius','Kau terbangun di padang rumput asing. Kehidupan lamamu telah berakhir… tetapi takdir memberimu kesempatan kedua.'],['Dewi Elysia','Maaf atas kesalahanku memanggilmu. Sebagai kompensasi, kau memperoleh skill unik: ONLINE SHOP.'],['Sistem','Skill Online Shop aktif. Kau dapat membeli barang dari dunia asal menggunakan koin dunia ini.'],['Catatan petualang','Desa ini adalah tempat awal para petualang. Temui Lina untuk mendapatkan petunjuk menuju Guild.']];
$('nextStory').onclick=()=>{storyStep=Math.min(storyStep+1,intro.length-1);story(...intro[storyStep]);if(storyStep===3){$('questTitle').textContent='Temui Lina';$('questDesc').textContent='Dekati gadis di alun-alun dan tekan BICARA.'}};
function openModal(title,text,html){$('modalTitle').textContent=title;$('modalText').textContent=text;$('modalContent').innerHTML=html;$('modal').classList.add('open')}
$('closeModal').onclick=()=>$('modal').classList.remove('open');
$('shopBtn').onclick=()=>openModal('✦ ONLINE SHOP','Katalog dari dunia asal. Pembelian demo menggunakan koin dalam game.','<button data-buy="potion">Potion HP — 8 koin</button><button data-buy="bread">Roti — 3 koin</button><button data-buy="sword">Pedang besi — 25 koin</button>');
$('modalContent').onclick=e=>{let b=e.target.closest('[data-buy]');if(!b)return;let cost={potion:8,bread:3,sword:25}[b.dataset.buy];if(player.gold<cost){toast('Koin belum cukup!');return}player.gold-=cost;$('gold').textContent=player.gold;toast('Barang berhasil dibeli!');$('modal').classList.remove('open')};
$('talkBtn').onclick=()=>{if(Math.hypot(player.x-npc.x,player.y-npc.y)>100){toast('Dekati Lina dulu!');return}metNpc=true;story('Lina, petualang pemula','Kau pendatang baru? Guild ada di sebelah timur desa. Kalau ingin menjadi petualang, daftarkan dirimu di sana.');$('questTitle').textContent='Pergi ke Guild';$('questDesc').textContent='Cari bangunan Guild di sisi timur desa.';toast('Quest diperbarui!')};
$('attackBtn').onclick=()=>{let target=monsters.find(m=>m.alive&&Math.hypot(m.x-player.x,m.y-player.y)<105);if(!target){toast('Tidak ada monster dalam jangkauan!');return}target.hp--;if(target.hp<=0){target.alive=false;player.gold+=5;$('gold').textContent=player.gold;toast('Monster dikalahkan! +5 koin')}else toast('Serangan mengenai monster!')};
$('bagBtn').onclick=()=>openModal('🎒 TAS','Perlengkapan petualang','<p>Belum ada barang di tas. Coba gunakan Online Shop untuk membeli perlengkapan.</p>');
$('mapBtn').onclick=()=>toast('Kamu berada di Desa Awal.');
// virtual joystick
const base=$('joyBase'),knob=$('joyKnob');let active=false;
function joy(e){let r=base.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,max=32,len=Math.hypot(dx,dy)||1,k=Math.min(max,len);dir.x=dx/len*(k/max);dir.y=dy/len*(k/max);knob.style.transform=`translate(${dir.x*max}px,${dir.y*max}px)`}
base.addEventListener('pointerdown',e=>{active=true;base.setPointerCapture(e.pointerId);joy(e)});base.addEventListener('pointermove',e=>{if(active)joy(e)});function reset(){active=false;dir={x:0,y:0};knob.style.transform=''}base.addEventListener('pointerup',reset);base.addEventListener('pointercancel',reset);
window.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='w')dir.y=-1;if(e.key==='ArrowDown'||e.key==='s')dir.y=1;if(e.key==='ArrowLeft'||e.key==='a')dir.x=-1;if(e.key==='ArrowRight'||e.key==='d')dir.x=1});window.addEventListener('keyup',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(e.key))dir={x:0,y:0}});
