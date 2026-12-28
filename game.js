import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const root = $('game-root');
const isMobile = matchMedia('(pointer: coarse)').matches || innerWidth < 760;
if (isMobile) document.body.classList.add('mobile');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x82958a);
scene.fog = new THREE.FogExp2(0x82958a, 0.00225);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 700);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
root.appendChild(renderer.domElement);

const hemi = new THREE.HemisphereLight(0xdce5d5, 0x394535, 2.0); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe0ad, 3.0); sun.position.set(-90, 130, 50); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -90; sun.shadow.camera.right = 90; sun.shadow.camera.top = 90; sun.shadow.camera.bottom = -90; sun.shadow.bias = -0.0004; scene.add(sun);
const fill = new THREE.DirectionalLight(0xa9c5b5, 0.8); fill.position.set(80, 40, -100); scene.add(fill);

const WORLD = 420;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (() => { let seed = 731992; return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; })();
const heightAt = (x, z) => 1.25 + Math.sin(x * .035) * 1.3 + Math.cos(z * .027) * 1.4 + Math.sin((x + z) * .019) * 1.1 + Math.cos(x * .081 + z * .044) * .35;
const groundMat = new THREE.MeshStandardMaterial({ color: 0x647654, roughness: 1 });
const groundGeo = new THREE.PlaneGeometry(WORLD, WORLD, 140, 140); groundGeo.rotateX(-Math.PI / 2);
const pos = groundGeo.attributes.position;
for (let i=0; i<pos.count; i++) { const x=pos.getX(i), z=pos.getZ(i); pos.setY(i,heightAt(x,z)); }
groundGeo.computeVertexNormals();
const ground = new THREE.Mesh(groundGeo, groundMat); ground.receiveShadow = true; scene.add(ground);

// A quiet lake and a weathered trail break up the pine forest.
const lake = new THREE.Mesh(new THREE.CircleGeometry(18, 48), new THREE.MeshStandardMaterial({ color:0x477d7c, roughness:.25, metalness:.1, transparent:true, opacity:.88 }));
lake.rotation.x=-Math.PI/2; lake.position.set(-47, heightAt(-47,-63)+.12, -63); lake.scale.set(1.5, .75, 1); scene.add(lake);
const shore = new THREE.Mesh(new THREE.RingGeometry(17.5,20.3,48), new THREE.MeshStandardMaterial({color:0xb4a77b,roughness:1})); shore.rotation.x=-Math.PI/2; shore.position.set(-47,heightAt(-47,-63)+.08,-63); shore.scale.set(1.5,.75,1); scene.add(shore);
const pathMat = new THREE.MeshStandardMaterial({ color:0x897b59, roughness:1 });
const trail = new THREE.Mesh(new THREE.PlaneGeometry(7, 260), pathMat); trail.rotation.x=-Math.PI/2; trail.position.set(8,2.0,45); trail.rotation.z=.09; trail.receiveShadow=true; scene.add(trail);

const barkMat = new THREE.MeshStandardMaterial({color:0x554534,roughness:1});
const leafMats = [0x40573c,0x506846,0x596c46,0x364f3b,0x65764a].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:1}));
const trunkGeo = new THREE.CylinderGeometry(.28,.48,1,7);
const coneGeo = new THREE.ConeGeometry(1,1,7);
const trees=[];
function makeTree(x,z,scale=1){
 const g=new THREE.Group(); const y=heightAt(x,z); g.position.set(x,y,z); g.scale.setScalar(scale);
 const trunk=new THREE.Mesh(trunkGeo,barkMat); trunk.position.y=1.35; trunk.castShadow=true; g.add(trunk);
 for(let i=0;i<3;i++){const crown=new THREE.Mesh(coneGeo,leafMats[Math.floor(rand()*leafMats.length)]); crown.position.y=2.15+i*.78; crown.scale.set(1.45-i*.12,2.35-i*.12,1.45-i*.12); crown.castShadow=true; crown.receiveShadow=true; g.add(crown);}
 scene.add(g); trees.push({x,z,r:1.1*scale,scale,mesh:g,hp:3+Math.ceil(scale*1.5)});
}
for(let i=0;i<260;i++){
 let x=(rand()-.5)*(WORLD-24),z=(rand()-.5)*(WORLD-24);
 if(Math.hypot(x,z)<16 || Math.hypot(x+47,z+63)<29 || (Math.abs(x-8)<6 && Math.abs(z)<136)) continue;
 makeTree(x,z,.72+rand()*.72);
}
// Distant ridge silhouettes make the map feel larger than its walkable boundary.
const ridgeMat=new THREE.MeshStandardMaterial({color:0x586b5a,roughness:1});
for(let i=0;i<30;i++){const a=i/30*Math.PI*2, r=223, s=12+rand()*18;const hill=new THREE.Mesh(new THREE.ConeGeometry(s,22+rand()*26,6),ridgeMat);hill.position.set(Math.cos(a)*r,8,Math.sin(a)*r);hill.rotation.y=rand()*6.28;scene.add(hill);}

const props=[];
const resourceSpecs={wood:{icon:'▤',name:'Pine wood'},stone:{icon:'◆',name:'Stone'},berry:{icon:'●',name:'Wild berries'},herb:{icon:'✿',name:'Medicinal herb'},meat:{icon:'◈',name:'Raw meat'}};
function addResource(type,x,z,count=1){
 const y=heightAt(x,z); let mesh;
 if(type==='wood'){
  mesh=new THREE.Group(); for(let i=0;i<2;i++){const log=new THREE.Mesh(new THREE.CylinderGeometry(.17,.2,.95,7),barkMat);log.rotation.z=Math.PI/2;log.rotation.y=i*.7;log.position.y=.18+i*.08;log.castShadow=true;mesh.add(log);}
 } else if(type==='stone'){
  mesh=new THREE.Mesh(new THREE.DodecahedronGeometry(.4+rand()*.16,0),new THREE.MeshStandardMaterial({color:0x85867b,roughness:1}));mesh.scale.set(1,.72,.9);mesh.castShadow=true;
 } else if(type==='berry'){
  mesh=new THREE.Group();const bush=new THREE.Mesh(new THREE.IcosahedronGeometry(.48,1),new THREE.MeshStandardMaterial({color:0x536b43,roughness:1}));bush.scale.set(1,.68,1);bush.position.y=.36;mesh.add(bush);
  for(let i=0;i<5;i++){const berry=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),new THREE.MeshStandardMaterial({color:i%2?0xb14743:0x873c4d,roughness:.55}));const a=i*1.27;berry.position.set(Math.cos(a)*.34,.47+(i%2)*.12,Math.sin(a)*.34);mesh.add(berry);}
 }else if(type==='meat'){
  mesh=new THREE.Mesh(new THREE.DodecahedronGeometry(.28,0),new THREE.MeshStandardMaterial({color:0x9b5146,roughness:.8}));mesh.scale.set(1.25,.62,.8);mesh.castShadow=true;
 }else{
  mesh=new THREE.Group();for(let i=0;i<4;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(.16,7,6),new THREE.MeshStandardMaterial({color:i%2?0x8c9a5b:0x64784a,roughness:1}));leaf.scale.set(.7,1.5,.5);leaf.position.set(Math.sin(i*1.7)*.13,.22+i*.04,Math.cos(i*1.7)*.13);mesh.add(leaf);}
 }
 mesh.position.set(x,y,z);mesh.userData={type,count};scene.add(mesh);props.push(mesh);
}
for(let i=0;i<28;i++){let x,z;do{x=(rand()-.5)*350;z=(rand()-.5)*350;}while(Math.hypot(x,z)<18||Math.hypot(x+47,z+63)<23);addResource(i%3===0?'stone':'wood',x,z,1+Math.floor(rand()*2));}
for(let i=0;i<30;i++){let x,z;do{x=(rand()-.5)*360;z=(rand()-.5)*360;}while(Math.hypot(x,z)<12);addResource(i%4===0?'herb':'berry',x,z,1+Math.floor(rand()*2));}

// The abandoned lookout tower is a visible landmark and the long-range objective.
const towerX=122,towerZ=-136,towerY=heightAt(towerX,towerZ);
const tower=new THREE.Group();tower.position.set(towerX,towerY,towerZ);scene.add(tower);
const metal=new THREE.MeshStandardMaterial({color:0x535b53,metalness:.45,roughness:.7});
for(const x of [-1.2,1.2])for(const z of [-1.2,1.2]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.11,.16,9,6),metal);leg.position.set(x,4.5,z);leg.castShadow=true;tower.add(leg);}
for(const y of [1,3.4,6.1,8.4]){const beam=new THREE.Mesh(new THREE.BoxGeometry(2.8,.13,2.8),metal);beam.position.y=y;tower.add(beam);}
const hut=new THREE.Mesh(new THREE.BoxGeometry(3.4,2.2,3.3),new THREE.MeshStandardMaterial({color:0x6a604b,roughness:1}));hut.position.y=9.5;hut.castShadow=true;tower.add(hut);
const beacon=new THREE.PointLight(0xe6a25f,4,38);beacon.position.y=11.2;tower.add(beacon);
const beaconMesh=new THREE.Mesh(new THREE.OctahedronGeometry(.48),new THREE.MeshStandardMaterial({color:0xffbb62,emissive:0xc55c28,emissiveIntensity:2}));beaconMesh.position.y=11.2;tower.add(beaconMesh);

// Character silhouettes are built from primitives to keep the world asset-free.
function makePerson(zombie=false,deer=false){
 const g=new THREE.Group();
 if(deer){
  const fur=new THREE.MeshStandardMaterial({color:0x9a7550,roughness:1}), dark=new THREE.MeshStandardMaterial({color:0x44352a,roughness:1});
  const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.75,3,7),fur);torso.rotation.z=Math.PI/2;torso.position.y=1.05;g.add(torso);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.13,.24,.62,7),fur);neck.position.set(0,1.46,-.42);neck.rotation.x=-.42;g.add(neck);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.24,8,7),fur);head.position.set(0,1.78,-.66);head.scale.set(.8,.8,1.2);g.add(head);
  for(const x of [-.25,.25])for(const zz of [-.37,.37]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,.73,6),dark);leg.position.set(x,.46,zz);leg.userData.leg=true;g.add(leg);}
  for(const x of [-.13,.13]){const ear=new THREE.Mesh(new THREE.ConeGeometry(.07,.32,5),fur);ear.position.set(x,2,-.62);ear.rotation.z=x*1.7;g.add(ear);}
 }else{
  const skin=new THREE.MeshStandardMaterial({color:zombie?0x87917b:0xcab69b,roughness:1});
  const cloth=new THREE.MeshStandardMaterial({color:zombie?0x455449:0x35413b,roughness:1});
  const jacket=new THREE.Mesh(new THREE.CapsuleGeometry(.35,.62,4,8),cloth);jacket.position.y=1.08;g.add(jacket);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.25,10,8),skin);head.position.y=1.77;g.add(head);
  const pants=new THREE.MeshStandardMaterial({color:zombie?0x34392e:0x353d38,roughness:1});
  for(const x of [-.14,.14]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.105,.12,.62,7),pants);leg.position.set(x,.39,0);leg.userData.leg=true;g.add(leg);}
  for(const x of [-.44,.44]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.1,.52,3,6),skin);arm.position.set(x,1.14,zombie?-.07:0);arm.rotation.z=x<0?-.28:.28;arm.userData.arm=true;g.add(arm);}
  if(!zombie){const pack=new THREE.Mesh(new THREE.BoxGeometry(.42,.49,.2),new THREE.MeshStandardMaterial({color:0x73573c,roughness:1}));pack.position.set(0,1.16,.29);g.add(pack);}
 }
 return g;
}
const player=makePerson();player.position.set(0,heightAt(0,0),0);scene.add(player);
const entities=[];
function addEntity(kind,x,z){const g=makePerson(kind==='zombie',kind==='deer');g.position.set(x,heightAt(x,z),z);scene.add(g);entities.push({kind,mesh:g,hp:kind==='zombie'?65:kind==='wolf'?45:35,alive:true,phase:rand()*8,attack:0,homeX:x,homeZ:z});}
for(let i=0;i<13;i++){let x,z;do{x=(rand()-.5)*340;z=(rand()-.5)*340;}while(Math.hypot(x,z)<40);addEntity(i%4===0?'zombie':'deer',x,z);}
for(let i=0;i<4;i++){let x,z;do{x=(rand()-.5)*300;z=(rand()-.5)*300;}while(Math.hypot(x,z)<60);addEntity('zombie',x,z);}

// Camp at the trailhead gives each run a safe place to regroup.
const camp=new THREE.Group();camp.position.set(-5,heightAt(-5,4),4);scene.add(camp);
const firepit=new THREE.Mesh(new THREE.CylinderGeometry(.66,.73,.22,9),new THREE.MeshStandardMaterial({color:0x665b48,roughness:1}));firepit.position.y=.12;camp.add(firepit);
const fireLight=new THREE.PointLight(0xff8139,0,14);fireLight.position.y=1;camp.add(fireLight);
const flame=new THREE.Mesh(new THREE.ConeGeometry(.22,.8,6),new THREE.MeshBasicMaterial({color:0xff9d43,transparent:true,opacity:.9}));flame.position.y=.62;flame.visible=false;camp.add(flame);
for(let i=0;i<3;i++){const log=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,1.05,7),barkMat);log.rotation.z=Math.PI/2;log.rotation.y=i*1.05;log.position.set(0,.27,0);camp.add(log);}

const state={health:100,stamina:100,hunger:100,thirst:100,inventory:{wood:0,stone:0,berry:0,herb:0,meat:0,torch:0,spear:0,bandage:0},day:1,minutes:8*60,alive:true,started:false,paused:false,selected:0,dropSelection:'wood',hasFire:false,attacking:0,chopCooldown:0,toastTimer:0,objective:0,discoveries:0};
const keys={};let yaw=0, pitch=.16, last=performance.now(), clockTime=0, mouseDown=false;
const slots=[{item:'hatchet',icon:'⛏',label:'HATCHET'},{item:'spear',icon:'↗',label:'SPEAR'},{item:'torch',icon:'♨',label:'TORCH'},{item:'berry',icon:'●',label:'BERRIES'}];

function toast(text){const el=$('toast');el.textContent=text;el.classList.add('show');state.toastTimer=2.5;}
function updateHUD(){
 $('health-fill').style.width=state.health+'%';$('health-num').textContent=Math.ceil(state.health);
 $('stamina-fill').style.width=state.stamina+'%';$('stamina-num').textContent=Math.ceil(state.stamina);
 $('hunger-fill').style.width=state.hunger+'%';$('thirst-fill').style.width=state.thirst+'%';
 const mins=Math.floor(state.minutes%60),hours=Math.floor(state.minutes/60)%24;
 $('clock').textContent=`DAY ${String(state.day).padStart(2,'0')} · ${String(hours).padStart(2,'0')}:${String(mins).padStart(2,'0')}`;
 const phase=state.minutes<360||state.minutes>1140; $('weather').textContent=phase?'PINE RIDGE · NIGHTFALL':'PINE RIDGE · CLEAR';
 const inv=$('inventory');inv.innerHTML='';
 for(const key of ['wood','stone','berry','herb','meat']){const s=document.createElement('button');s.type='button';s.className='inventory-slot'+(state.dropSelection===key?' selected':'');s.title=`Select ${resourceSpecs[key].name} to drop`;s.innerHTML=`${resourceSpecs[key].icon}<small>${state.inventory[key]}</small>`;s.addEventListener('click',()=>{state.dropSelection=key;toast(`DROP SELECTED · ${resourceSpecs[key].name.toUpperCase()}`);updateHUD();});inv.appendChild(s);}
 const bar=$('hotbar');bar.innerHTML='';slots.forEach((s,i)=>{const el=document.createElement('button');el.type='button';el.className='hot-slot'+(state.selected===i?' selected':'');el.dataset.slot=i;el.innerHTML=`<span>${i+1}</span>${s.icon}<small>${s.item==='berry'?state.inventory.berry:s.item==='spear'?state.inventory.spear:s.item==='torch'?state.inventory.torch:'∞'}</small>`;el.addEventListener('click',()=>{state.selected=i;updateHUD();});bar.appendChild(el);});
 const objective=state.objective===0?'Gather 3 wood and 2 stone to prepare for the night.':state.objective===1?'Make a campfire. The cold is coming.':state.objective===2?'Find the lookout tower to the northeast.':'The radio signal is coming from somewhere beyond the ridge.';
 $('objective-text').textContent=objective;
}
function startGame(){state.started=true;state.paused=false;document.querySelectorAll('.hud').forEach(e=>e.classList.remove('hidden'));$('overlay').classList.add('hidden');$('pause-screen').classList.add('hidden');$('crosshair').classList.remove('hidden');if(isMobile)$('touch-controls').classList.remove('hidden');if(!isMobile)renderer.domElement.requestPointerLock?.();updateHUD();}
$('start-button').addEventListener('click',startGame);
$('resume-button').addEventListener('click',()=>{state.paused=false;$('pause-screen').classList.add('hidden');if(!isMobile)renderer.domElement.requestPointerLock?.();});
function pause(){if(!state.started||!state.alive)return;state.paused=true;$('pause-screen').classList.remove('hidden');document.exitPointerLock?.();}
$('pause-button').addEventListener('click',pause);
$('restart-button').addEventListener('click',()=>location.reload());$('try-again').addEventListener('click',()=>location.reload());
$('map-button').addEventListener('click',()=>{$('minimap-wrap').classList.toggle('hidden');});
$('craft-button').addEventListener('click',()=>toggleCraft());$('close-craft').addEventListener('click',()=>toggleCraft(false));
function toggleCraft(force){const panel=$('craft-panel');const open=force===undefined?panel.classList.contains('hidden'):force;panel.classList.toggle('hidden',!open);}

const recipes=[
 {id:'spear',name:'FIELD SPEAR',desc:'A sharpened length of pine. Better reach, better odds.',cost:{wood:2,stone:1},result:'spear'},
 {id:'campfire',name:'CAMPFIRE',desc:'A little warmth goes a long way. Restores health nearby.',cost:{wood:3,stone:2},result:'fire'},
 {id:'bandage',name:'CLOTH WRAP',desc:'Bind your wounds and keep moving.',cost:{herb:2},result:'bandage'},
 {id:'torch',name:'PINE TORCH',desc:'Light the dark. Keep the things out there guessing.',cost:{wood:2,herb:1},result:'torch'}
];
function canCraft(recipe){return Object.entries(recipe.cost).every(([k,v])=>state.inventory[k]>=v);}
function renderRecipes(){const host=$('recipes');host.innerHTML='';for(const r of recipes){const div=document.createElement('div');div.className='recipe';const cost=Object.entries(r.cost).map(([k,v])=>`${resourceSpecs[k].icon} ${v} ${k}`).join('  ·  ');div.innerHTML=`<h3>${r.name}</h3><p>${r.desc}</p><div class="recipe-foot"><span>${cost}</span><button ${canCraft(r)?'':'disabled'}>CRAFT</button></div>`;div.querySelector('button').addEventListener('click',()=>craft(r));host.appendChild(div);}}
function craft(r){if(!canCraft(r)){toast('NOT ENOUGH MATERIALS');return;}for(const [k,v] of Object.entries(r.cost))state.inventory[k]-=v;
 if(r.result==='fire'){state.hasFire=true;flame.visible=true;fireLight.intensity=2.2;toast('CAMPFIRE BUILT AT YOUR FEET');state.objective=2;}
 else if(r.result==='bandage'){state.inventory.bandage+=1;toast('CLOTH WRAP CRAFTED');}
 else {state.inventory[r.result]+=1;toast(`${r.name} CRAFTED`);}
 updateHUD();renderRecipes();}

window.addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.repeat)return;
 if(e.code==='Escape'){if(!$('craft-panel').classList.contains('hidden'))toggleCraft(false);else if(state.paused) $('resume-button').click();else pause();}
 if(e.code==='KeyC'&&state.started)toggleCraft();if(e.code==='KeyE'&&state.started)interact();
 if(e.code==='Space'&&state.started)attack();if(e.code==='KeyQ'&&state.started)dropItem();if(/^Digit[1-4]$/.test(e.code)){state.selected=Number(e.code.slice(-1))-1;updateHUD();}
});window.addEventListener('keyup',e=>keys[e.code]=false);
renderer.domElement.addEventListener('click',()=>{if(state.started&&!state.paused&&document.pointerLockElement!==renderer.domElement&&!isMobile)renderer.domElement.requestPointerLock?.();});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement&&state.started&&!state.paused){yaw-=e.movementX*.0024;pitch=clamp(pitch-e.movementY*.0015,-.16,.55);}});
document.addEventListener('mousedown',e=>{if(e.button===0&&e.target===renderer.domElement&&state.started&&!state.paused){attack();}});

function closestProp(){let best=null,dist=3.3;for(const p of props){const d=Math.hypot(player.position.x-p.position.x,player.position.z-p.position.z);if(d<dist){dist=d;best=p;}}return best;}
function closestTree(){let best=null,dist=4.1;for(const t of trees){const d=Math.hypot(player.position.x-t.x,player.position.z-t.z);if(d<dist){dist=d;best=t;}}return best;}
function chopTree(tree){if(!tree||state.chopCooldown>0)return;if(state.stamina<4){toast('TOO EXHAUSTED TO SWING');return;}state.chopCooldown=.42;state.stamina=Math.max(0,state.stamina-4);tree.hp--;tree.mesh.rotation.z=(3+Math.ceil(tree.scale*1.5)-tree.hp)*.012;tree.mesh.rotation.x=Math.sin(tree.hp*8)*.008;if(tree.hp>0){toast(`CHOPPING PINE · ${tree.hp} ${tree.hp===1?'HIT':'HITS'} LEFT`);updateHUD();return;}
 scene.remove(tree.mesh);const stump=new THREE.Mesh(new THREE.CylinderGeometry(.3*tree.scale,.42*tree.scale,.34*tree.scale,7),barkMat);stump.position.set(tree.x,heightAt(tree.x,tree.z)+.17*tree.scale,tree.z);stump.rotation.x=.06;stump.castShadow=true;scene.add(stump);trees.splice(trees.indexOf(tree),1);const wood=2+Math.floor(tree.scale*1.5);addResource('wood',tree.x,tree.z,wood);toast(`PINE FELLED · +${wood} WOOD`);updateHUD();}
function dropItem(){if(!state.started||state.paused)return;const slotItem=slots[state.selected].item;const preferred=['berry','spear','torch'].includes(slotItem)&&state.inventory[slotItem]>0?slotItem:state.dropSelection; if(!state.inventory[preferred]){toast(`NO ${preferred.toUpperCase()} TO DROP`);return;}state.inventory[preferred]--;const x=player.position.x+Math.sin(yaw)*1.25,z=player.position.z-Math.cos(yaw)*1.25;addResource(preferred,x,z,1);toast(`DROPPED 1 ${resourceSpecs[preferred]?.name.toUpperCase()||preferred.toUpperCase()}`);updateHUD();}
function interact(){if(state.paused||!state.started)return;
 const p=closestProp();if(p){const {type,count}=p.userData;state.inventory[type]=(state.inventory[type]||0)+count;scene.remove(p);props.splice(props.indexOf(p),1);toast(`+${count} ${resourceSpecs[type].name.toUpperCase()}`);updateHUD();if(state.objective===0&&state.inventory.wood>=3&&state.inventory.stone>=2)state.objective=1;return;}
 const tree=closestTree();if(tree){chopTree(tree);return;}
 const d=Math.hypot(player.position.x+47,player.position.z+63);if(d<22){state.thirst=Math.min(100,state.thirst+34);toast('FRESH WATER · THIRST RESTORED');return;}
 if(Math.hypot(player.position.x+5,player.position.z-4)<3.5){if(state.hasFire){state.health=Math.min(100,state.health+14);state.stamina=100;toast('YOU REST BY THE FIRE · +HEALTH');}else toast('A CAMPFIRE COULD KEEP YOU ALIVE');return;}
 const td=Math.hypot(player.position.x-towerX,player.position.z-towerZ);if(td<6){if(state.objective<3)state.objective=3;state.discoveries++;state.health=Math.min(100,state.health+8);toast('LOOKOUT REACHED · SIGNAL TO THE NORTH');return;}
 toast('NOTHING TO USE HERE');
}
function attack(){if(!state.started||state.paused||state.attacking>0)return;state.attacking=.28;const hasSpear=state.inventory.spear>0&&state.selected===1;const range=hasSpear?3.35:2.25;const damage=hasSpear?47:27;let victim=null,best=range;
 for(const en of entities){if(!en.alive)continue;const dx=en.mesh.position.x-player.position.x,dz=en.mesh.position.z-player.position.z,d=Math.hypot(dx,dz);if(d<best){const dot=(dx*Math.sin(yaw)-dz*Math.cos(yaw))/Math.max(d,.01);if(dot>.05){best=d;victim=en;}}}
 if(victim){victim.hp-=damage;victim.mesh.userData.hit=1;victim.mesh.position.x+=Math.sin(yaw)*.7;victim.mesh.position.z-=Math.cos(yaw)*.7;if(victim.hp<=0){victim.alive=false;scene.remove(victim.mesh);if(victim.kind==='deer'||victim.kind==='wolf'){state.inventory.meat+=2;toast('GAME · +2 RAW MEAT');}else{state.inventory.herb+=1;toast('INFECTED · +1 MEDICINAL HERB');}updateHUD();}else toast(victim.kind==='zombie'?'HIT · IT’S STILL COMING':'A CLEAN HIT');}
}

// Touch joystick and action buttons mirror the keyboard controls.
if(isMobile){
 let pad=$('move-pad'),knob=$('joystick-knob'),touchOrigin=null;
 const resetJoystick=()=>{touchOrigin=null;knob.style.transform='translate(-50%, -50%)';keys.KeyW=keys.KeyS=keys.KeyA=keys.KeyD=false;};
 pad.addEventListener('touchstart',e=>{e.preventDefault();const t=e.changedTouches[0],r=pad.getBoundingClientRect();touchOrigin={x:r.left+r.width/2,y:r.top+r.height/2,id:t.identifier};},{passive:false});
 pad.addEventListener('touchmove',e=>{e.preventDefault();if(!touchOrigin)return;const t=[...e.changedTouches].find(v=>v.identifier===touchOrigin.id)||e.touches[0];if(!t)return;let dx=t.clientX-touchOrigin.x,dy=t.clientY-touchOrigin.y;const max=40,r=Math.hypot(dx,dy);if(r>max){dx=dx/r*max;dy=dy/r*max;}knob.style.transform=`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;keys.KeyW=dy<-8;keys.KeyS=dy>8;keys.KeyA=dx<-8;keys.KeyD=dx>8;},{passive:false});
 pad.addEventListener('touchend',resetJoystick,{passive:false});pad.addEventListener('touchcancel',resetJoystick,{passive:false});
 let lookTouch=null;
 renderer.domElement.addEventListener('touchstart',e=>{if(!state.started||state.paused)return;const t=e.changedTouches[0],r=pad.getBoundingClientRect();if(t.clientX<r.right+30)return;lookTouch={x:t.clientX,y:t.clientY,id:t.identifier};},{passive:true});
 renderer.domElement.addEventListener('touchmove',e=>{if(!lookTouch)return;const t=[...e.changedTouches].find(v=>v.identifier===lookTouch.id);if(!t)return;const dx=t.clientX-lookTouch.x,dy=t.clientY-lookTouch.y;yaw-=dx*.004;pitch=clamp(pitch-dy*.003,-.16,.55);lookTouch={x:t.clientX,y:t.clientY,id:t.identifier};},{passive:true});
 renderer.domElement.addEventListener('touchend',()=>{lookTouch=null;},{passive:true});
 document.querySelectorAll('.touch-actions button').forEach(b=>{const a=b.dataset.action;b.addEventListener('touchstart',e=>{e.preventDefault();if(a==='attack')attack();if(a==='interact')interact();if(a==='drop')dropItem();if(a==='run')keys.ShiftLeft=true;},{passive:false});b.addEventListener('touchend',()=>{if(a==='run')keys.ShiftLeft=false;},{passive:true});});
}

const mini=$('minimap'),mctx=mini.getContext('2d');
function drawMap(){const w=mini.width,h=mini.height;mctx.clearRect(0,0,w,h);mctx.save();mctx.beginPath();mctx.arc(w/2,h/2,w/2-2,0,Math.PI*2);mctx.clip();mctx.fillStyle='#344a3b';mctx.fillRect(0,0,w,h);for(let i=0;i<90;i++){let x=(i*73%w),y=(i*119%h);mctx.fillStyle=i%3?'#536a4b':'#66784e';mctx.beginPath();mctx.arc(x,y,2+i%4,0,Math.PI*2);mctx.fill();}mctx.fillStyle='#477d7c';mctx.beginPath();mctx.ellipse(w*.38,h*.67,9,6,-.4,0,Math.PI*2);mctx.fill();mctx.strokeStyle='#aa9a73';mctx.lineWidth=2;mctx.beginPath();mctx.moveTo(w*.52,h);mctx.lineTo(w*.52,h*.44);mctx.stroke();
 const px=w/2,py=h/2;for(const en of entities){if(!en.alive)continue;const dx=(en.mesh.position.x-player.position.x)*.35,dz=(en.mesh.position.z-player.position.z)*.35;if(Math.hypot(dx,dz)>68)continue;mctx.fillStyle=en.kind==='zombie'?'#cf765f':'#d8ca9e';mctx.beginPath();mctx.arc(px+dx,py+dz,2.5,0,7);mctx.fill();}mctx.fillStyle='#e0a16a';mctx.beginPath();mctx.arc(px,py,4,0,7);mctx.fill();mctx.strokeStyle='#eee6d5';mctx.lineWidth=1;mctx.beginPath();mctx.moveTo(px,py);mctx.lineTo(px+Math.sin(yaw)*9,py-Math.cos(yaw)*9);mctx.stroke();mctx.restore();}

function setObjectiveProgress(){if(state.objective===0&&state.inventory.wood>=3&&state.inventory.stone>=2){state.objective=1;toast('MATERIALS READY · CRAFT A CAMPFIRE');}if(state.objective===1&&state.hasFire)state.objective=2;const towerDist=Math.hypot(player.position.x-towerX,player.position.z-towerZ);if(state.objective===2&&towerDist<9){state.objective=3;toast('LOOKOUT DISCOVERED · THE SIGNAL IS REAL');}const d=Math.hypot(player.position.x-towerX,player.position.z-towerZ);if(d<48&&state.objective<3){$('objective-text').textContent=`Lookout tower · ${Math.round(d)}m northeast`;}}

function updateEntities(dt){
 for(const en of entities){if(!en.alive)continue;const g=en.mesh;en.phase+=dt*5;const dx=player.position.x-g.position.x,dz=player.position.z-g.position.z,dist=Math.hypot(dx,dz);let vx=0,vz=0;
  if(en.kind==='zombie'){
   if(dist<27){const d=Math.max(dist,.01);vx=dx/d;vz=dz/d;g.rotation.y=Math.atan2(vx,-vz);if(dist<1.65){en.attack-=dt;if(en.attack<=0){en.attack=1.25;state.health=Math.max(0,state.health-(7+rand()*5));$('player-state').textContent='UNDER ATTACK';toast('A ZOMBIE GRABS YOU');}}}
   else{en.phase+=dt*.45;const t=en.phase*.19;vx=Math.sin(t)*.18;vz=Math.cos(t)*.18;g.rotation.y=Math.atan2(vx,-vz);}
   const speed=dist<27?1.32:.28;g.position.x+=vx*speed*dt;g.position.z+=vz*speed*dt;
   for(const limb of g.children){if(limb.userData.arm)limb.rotation.x=Math.sin(en.phase)*.48;}
  }else{
   if(dist<13){const d=Math.max(dist,.01);vx=-dx/d;vz=-dz/d;g.rotation.y=Math.atan2(vx,-vz);}
   else if(rand()<.015){en.homeX=clamp(en.homeX+(rand()-.5)*8,-WORLD/2+6,WORLD/2-6);en.homeZ=clamp(en.homeZ+(rand()-.5)*8,-WORLD/2+6,WORLD/2-6);}
   else{const hx=en.homeX-g.position.x,hz=en.homeZ-g.position.z,hd=Math.hypot(hx,hz);if(hd>2){vx=hx/hd*.45;vz=hz/hd*.45;g.rotation.y=Math.atan2(vx,-vz);}}
   const speed=dist<13?5.4:1.15;g.position.x+=vx*speed*dt;g.position.z+=vz*speed*dt;
   for(const limb of g.children){if(limb.userData.leg)limb.rotation.x=Math.sin(en.phase)*.55;}
  }
  g.position.x=clamp(g.position.x,-WORLD/2+5,WORLD/2-5);g.position.z=clamp(g.position.z,-WORLD/2+5,WORLD/2-5);g.position.y=heightAt(g.position.x,g.position.z)+Math.sin(en.phase*1.7)*.025;
 }
 if($('player-state').textContent==='UNDER ATTACK'&&entities.every(e=>!e.alive||e.kind!=='zombie'||Math.hypot(e.mesh.position.x-player.position.x,e.mesh.position.z-player.position.z)>2.3))$('player-state').textContent='SURVIVOR';
}
function updatePlayer(dt){
 const f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0),s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);const moving=f!==0||s!==0;
 const running=(keys.ShiftLeft||keys.ShiftRight)&&state.stamina>1&&moving;const speed=running?7.2:4.1;
 if(moving){const len=Math.hypot(f,s),forwardX=Math.sin(yaw),forwardZ=-Math.cos(yaw),rightX=Math.cos(yaw),rightZ=Math.sin(yaw);const mx=(forwardX*f+rightX*s)/len,mz=(forwardZ*f+rightZ*s)/len;player.position.x+=mx*speed*dt;player.position.z+=mz*speed*dt;player.rotation.y=Math.atan2(mx,-mz);}
 player.position.x=clamp(player.position.x,-WORLD/2+4,WORLD/2-4);player.position.z=clamp(player.position.z,-WORLD/2+4,WORLD/2-4);player.position.y=heightAt(player.position.x,player.position.z);
 if(moving){for(const limb of player.children){if(limb.userData.leg)limb.rotation.x=Math.sin(clockTime*(running?13:8))*.38;}}
 if(running)state.stamina=Math.max(0,state.stamina-18*dt);else state.stamina=Math.min(100,state.stamina+11*dt);
 state.hunger=Math.max(0,state.hunger-.026*dt);state.thirst=Math.max(0,state.thirst-.039*dt);
 if(state.hunger<=0||state.thirst<=0)state.health=Math.max(0,state.health-(state.hunger<=0&&state.thirst<=0?2.2:1.05)*dt);
 const cp=Math.hypot(player.position.x+5,player.position.z-4);if(state.hasFire&&cp<4)state.health=Math.min(100,state.health+1.4*dt);
 const target=new THREE.Vector3(player.position.x+Math.sin(yaw)*7.2,player.position.y+3.65+pitch*5,player.position.z+Math.cos(yaw)*7.2);
 camera.position.lerp(target,1-Math.pow(.0008,dt));const look=new THREE.Vector3(player.position.x,player.position.y+1.2,player.position.z);camera.lookAt(look);
}
function updateWorld(dt){
 state.chopCooldown=Math.max(0,state.chopCooldown-dt);state.minutes+=dt*3.4;if(state.minutes>=1440){state.minutes-=1440;state.day++;toast(`DAY ${String(state.day).padStart(2,'0')} · THE FOREST IS CHANGING`);}
 const cycle=(state.minutes/1440)*Math.PI*2, daylight=clamp(.18+.82*(Math.sin(cycle-Math.PI/2)+1)/2,.12,1);
 sun.intensity=1.05+daylight*2.15;hemi.intensity=.75+daylight*1.4;fill.intensity=.3+daylight*.5;
 const skyDay=new THREE.Color(0x82958a),skyNight=new THREE.Color(0x263a3d),skyDusk=new THREE.Color(0xc18461);
 const night=1-daylight;const sky=skyDay.clone().lerp(skyNight,night*.82);if(state.minutes>990&&state.minutes<1200)sky.lerp(skyDusk,Math.sin((state.minutes-990)/210*Math.PI)*.4);scene.background.copy(sky);scene.fog.color.copy(sky);scene.fog.density=.00185+night*.0013;
 sun.color.copy(new THREE.Color(0xffe0ad).lerp(new THREE.Color(0x9ab0cc),night*.8));
 beacon.intensity=1.2+night*4;flame.scale.y=.86+Math.sin(clockTime*9)*.15;fireLight.intensity=state.hasFire?(1.8+Math.sin(clockTime*11)*.2):0;
 if(state.attacking>0)state.attacking-=dt;
 if(state.toastTimer>0){state.toastTimer-=dt;if(state.toastTimer<=0)$('toast').classList.remove('show');}
 setObjectiveProgress();
}
function getPrompt(){const p=closestProp();if(p){const r=resourceSpecs[p.userData.type];return `<kbd>E</kbd> PICK UP ${r.name.toUpperCase()}`;}const tree=closestTree();if(tree)return `<kbd>E</kbd> CHOP PINE · ${tree.hp} HITS <span class="prompt-hint">Q DROP ITEM</span>`;if(Math.hypot(player.position.x+47,player.position.z+63)<22)return '<kbd>E</kbd> DRINK FROM THE LAKE';if(Math.hypot(player.position.x+5,player.position.z-4)<3.5)return state.hasFire?'<kbd>E</kbd> REST BY THE FIRE':'<kbd>E</kbd> EXAMINE FIRE PIT';if(Math.hypot(player.position.x-towerX,player.position.z-towerZ)<6)return '<kbd>E</kbd> SEARCH THE LOOKOUT';return '';}
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;clockTime+=dt;if(state.started&&state.alive&&!state.paused){updatePlayer(dt);updateEntities(dt);updateWorld(dt);const p=getPrompt();$('prompt').innerHTML=p;$('prompt').classList.toggle('visible',!!p);$('coordinates').textContent=`${Math.round(player.position.x)} · ${Math.round(player.position.z)}`;if(Math.floor(clockTime*3)!==Math.floor((clockTime-dt)*3)){updateHUD();if(!$('craft-panel').classList.contains('hidden'))renderRecipes();}if(Math.floor(clockTime*2)!==Math.floor((clockTime-dt)*2))drawMap();if(state.health<=0){state.alive=false;$('death-message').textContent=state.thirst<=0?'The thirst got you before the dark did.':'The wilderness is unforgiving. Your journey lasted '+Math.floor(state.minutes/60)+' hours.';$('game-over').classList.remove('hidden');document.exitPointerLock?.();}}
 renderer.render(scene,camera);}
requestAnimationFrame(loop);
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});
updateHUD();drawMap();
