import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {TEX} from './radio3d-textures.js';

export async function mountRadio3d(root){
const stage=root.querySelector('#r3d-stage');

/* ===== STATIONS: edit here. One per coloured light (red, yellow, green, blue). url:'' = empty slot ===== */
const STATIONS=[
 {name:'إذاعة القرآن الكريم من القاهرة', url:'https://stream.radiojar.com/8s5u5tpdtwzuv'},
 {name:'نجوم إف إم 100.6', url:'https://stream.zeno.fm/qb1zvsykm98uv'},
 {name:'راديو 9090', url:'https://9090streaming.mobtada.com/9090FMEGYPT'},
 {name:'Empty slot (add a station)', url:''}
];

const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
stage.appendChild(renderer.domElement);renderer.domElement.className='radio3d__canvas';
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(32,1,1,1000);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.enablePan=false;renderer.domElement.style.touchAction='pan-y';controls.minDistance=35;controls.maxDistance=190;
let introStart=null,introDone=false,introSph=null,introRestTheta=0;const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;controls.addEventListener('start',()=>{introDone=true;});
scene.add(new THREE.HemisphereLight(0xffffff,0x665544,2.2));
for(const [x,y,z,i] of [[20,40,35,1.6],[-35,15,-20,1.0],[10,-30,-10,.5]]){const l=new THREE.DirectionalLight(0xffffff,i);l.position.set(x,y,z);scene.add(l);}

const loader=new THREE.TextureLoader();
const load=k=>new Promise(r=>loader.load(TEX[k],t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;r(t)}));
const [front,top,left,right,glow]=await Promise.all(['front','top','left','right','glow'].map(load));
const mat=(map,extra={})=>new THREE.MeshStandardMaterial({map,roughness:.75,metalness:.05,...extra});
const plain=new THREE.MeshStandardMaterial({color:0x303030,roughness:.75,metalness:.05});
const dark=new THREE.MeshStandardMaterial({color:0x151515,roughness:.45,metalness:.3});

/* planar UVs so the artwork lines up on any shape */
function uv(g,w,h){const p=g.attributes.position,a=[];for(let i=0;i<p.count;i++)a.push(p.getX(i)/w+.5,p.getY(i)/h+.5);g.setAttribute('uv',new THREE.Float32BufferAttribute(a,2));return g}
const rect=(w,h,P=new THREE.Shape())=>P.moveTo(-w/2,-h/2).lineTo(w/2,-h/2).lineTo(w/2,h/2).lineTo(-w/2,h/2).lineTo(-w/2,-h/2);

const radio=new THREE.Group();radio.name='Radio';scene.add(radio);
function face(name,w,h,material,hole){
  const g=new THREE.Group();g.name=name;
  const s=rect(w,h);if(hole){const c=new THREE.Path();c.absarc(hole.x,hole.y,hole.r,0,Math.PI*2,true);s.holes.push(c)}
  g.add(new THREE.Mesh(uv(new THREE.ShapeGeometry(s,64),w,h),material));
  const ring=rect(w,h);ring.holes.push(rect(w-2,h-2,new THREE.Path()));
  g.add(new THREE.Mesh(uv(new THREE.ExtrudeGeometry(ring,{depth:.25,bevelEnabled:false}),w,h),material));
  radio.add(g);return g;
}
/* front coordinates: cm from the artwork's top-left corner */
const P=(x,y)=>[x-15,7.5-y];
const [sx,sy]=P(7.97,7.51);
const F=face('Front',30,15,mat(front),{x:sx,y:sy,r:5.7});F.position.z=10;
const T=face('Top',30,20,mat(top,{emissiveMap:glow,emissive:0xffffff,emissiveIntensity:.12}));T.rotation.x=-Math.PI/2;T.position.y=7.5;
const L=face('Side_vents',20,15,mat(left));L.rotation.y=-Math.PI/2;L.position.x=-15;
const R=face('Side_USB',20,15,mat(right));R.rotation.y=Math.PI/2;R.position.x=15;
const Bk=face('Back',30,15,plain);Bk.rotation.y=Math.PI;Bk.position.z=-10;
const Bt=face('Bottom',30,20,plain);Bt.rotation.x=Math.PI/2;Bt.position.y=-7.5;

/* corner strips close the gap between neighbouring frames */
for(const [ax,len] of [[0,30.5],[1,15.5],[2,20.5]])for(const i of [-1,1])for(const j of [-1,1]){
  const d=[.25,.25,.25],p=[i*15.125,j*7.625,0];d[ax]=len;
  if(ax===0){p[0]=0;p[1]=i*7.625;p[2]=j*10.125}else if(ax===1){p[0]=i*15.125;p[1]=0;p[2]=j*10.125}
  else{p[0]=i*15.125;p[1]=j*7.625}
  const e=new THREE.Mesh(new THREE.BoxGeometry(...d),plain);e.position.set(...p);radio.add(e)}

/* speaker: a real cone with the photo wrapped onto it */
const profile=[[0,-.6],[.6,-.7],[1.1,-.95],[1.55,-1.5],[1.62,-1.65],[2.6,-1.1],[3.7,-.45],[3.9,0],[4.15,.2],[4.4,.1],[4.6,-.15],[4.75,.12],[5.7,.12],[5.72,0]];
const sg=new THREE.LatheGeometry(profile.map(([r,z])=>new THREE.Vector2(r,z)).reverse(),96);
sg.rotateX(Math.PI/2);
{const p=sg.attributes.position,a=[];for(let i=0;i<p.count;i++)a.push((p.getX(i)+sx)/30+.5,(p.getY(i)+sy)/15+.5);sg.setAttribute('uv',new THREE.Float32BufferAttribute(a,2))}
const speaker=new THREE.Mesh(sg,mat(front,{side:THREE.DoubleSide}));speaker.position.set(sx,sy,0);speaker.name='Speaker';F.add(speaker);

const click=[];
function add(obj,x,y,z,name,action){const [a,b]=P(x,y);obj.position.set(a,b,z);obj.name=name;obj.userData=action||{};F.add(obj);if(action)click.push(obj);return obj}
const cyl=(r1,r2,h,m,n=48)=>{const g=new THREE.CylinderGeometry(r1,r2,h,n);g.rotateX(Math.PI/2);return new THREE.Mesh(g,m)};

/* knobs */
function knob(name,x,action){
  const k=new THREE.Group();
  const body=cyl(.9,.98,.8,dark);body.position.z=.4;k.add(body);
  for(let i=0;i<36;i++){const a=i/36*Math.PI*2,r=new THREE.Mesh(new THREE.BoxGeometry(.07,.07,.6),dark);r.position.set(Math.cos(a)*.95,Math.sin(a)*.95,.36);r.rotation.z=a;k.add(r)}
  const cap=cyl(.72,.72,.08,new THREE.MeshStandardMaterial({color:0x555555,roughness:.3,metalness:.7}));cap.position.z=.83;k.add(cap);
  const mark=new THREE.Mesh(new THREE.BoxGeometry(.13,.55,.06),new THREE.MeshBasicMaterial({color:0xe6e6e6}));mark.position.set(0,.45,.89);k.add(mark);
  k.children.forEach(c=>c.userData={owner:k});
  return add(k,x,9.84,0,name,action);
}
const volK=knob('Knob_VOL',16.37,{knob:'vol'}),tunK=knob('Knob_TUNING',19.56,{knob:'tune'}),toneK=knob('Knob_TONE',22.76,{knob:'tone'});

/* station lights = preset buttons */
const leds=[0xd91e1e,0xd9b51e,0x25a53c,0x2064c4].map((c,i)=>{
  const g=new THREE.SphereGeometry(.45,32,16,0,Math.PI*2,0,Math.PI/2);g.rotateX(Math.PI/2);
  return add(new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.08,roughness:.2})),[16.35,18.51,20.66,22.78][i],4.76,.05,'Light_'+(i+1),{preset:i});
});
const pg=new THREE.SphereGeometry(.3,24,12);const power=add(new THREE.Mesh(pg,new THREE.MeshStandardMaterial({color:0x550a0a,emissive:0xff2020,emissiveIntensity:0,roughness:.25})),26.25,4.72,.02,'Light_POWER');

/* rocker switch */
const sw=new THREE.Group();
const rocker=new THREE.Mesh(new THREE.BoxGeometry(.7,1.25,.35),dark);sw.add(rocker);
const white=new THREE.MeshBasicMaterial({color:0xdddddd});
const o=new THREE.Mesh(new THREE.TorusGeometry(.13,.028,8,24),white);o.position.set(0,.32,.19);rocker.add(o);
const one=new THREE.Mesh(new THREE.BoxGeometry(.055,.3,.02),white);one.position.set(0,-.32,.19);rocker.add(one);
sw.children[0].userData={owner:sw};rocker.children.forEach(c=>c.userData={owner:sw});
add(sw,26.25,10.21,.2,'Switch_Power',{power:true});

/* ---------- sound ---------- */
const audio=new Audio();audio.preload='none';
const $=id=>root.querySelector('#r3d-'+id);
let on=false,cur=0,playing=false,actx;
function hiss(){ /* short tuning noise */
  actx??=new (window.AudioContext||window.webkitAudioContext)();actx.resume();
  const n=actx.sampleRate*.35,b=actx.createBuffer(1,n,actx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);
  const s=actx.createBufferSource(),f=actx.createBiquadFilter(),g=actx.createGain();
  s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(600,actx.currentTime);f.frequency.exponentialRampToValueAtTime(3500,actx.currentTime+.35);
  g.gain.value=.25*audio.volume;s.connect(f).connect(g).connect(actx.destination);s.start();
}
const status=t=>$('status').textContent=t;
function ui(){
  $('name').textContent=STATIONS[cur].name;$('play').textContent=on?'■':'▶';
  power.material.emissiveIntensity=on?1.6:0;
  leds.forEach((l,i)=>l.material.emissiveIntensity=on&&i===cur?1.1:.08);
  T.children.forEach(m=>m.material.emissiveIntensity=on?.9:.12);
  rocker.rotation.x=on?-.22:.22;
}
function tune(){
  playing=false;audio.pause();audio.removeAttribute('src');audio.load();
  ui();if(!on){status('Off');return}
  const s=STATIONS[cur];
  if(!s.url){status('No station on this light yet');return}
  status('Tuning…');audio.src=s.url;
  audio.play().catch(e=>{if(e.name!=='AbortError')status('This station is not responding. Try another.')});
}
audio.onplaying=()=>{playing=true;status('● Live')};
audio.onwaiting=()=>status('Buffering…');
audio.onerror=()=>{if(audio.getAttribute('src')){playing=false;status('This station is not responding. Try another.')}};
const toggle=()=>{on=!on;tune()};
function go(i){const n=STATIONS.length;i=((i%n)+n)%n;const was=on;on=true;if(i!==cur||!was){cur=i;hiss();tunK.rotation.z=(1.5-cur)*.9;tune()}}
function setVol(v){v=Math.min(1,Math.max(0,v));audio.volume=v;$('vol').value=v;volK.rotation.z=(.5-v)*4.7}
$('play').onclick=toggle;$('next').onclick=()=>go(cur+1);$('prev').onclick=()=>go(cur-1);
$('vol').oninput=e=>setVol(+e.target.value);setVol(.7);tunK.rotation.z=1.35;ui();

/* ---------- touching the radio ---------- */
const ray=new THREE.Raycaster(),m=new THREE.Vector2();let drag=null;
function pick(e){const r=renderer.domElement.getBoundingClientRect();m.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(m,camera);
  const h=ray.intersectObjects(radio.children,true)[0];if(!h)return null;const u=h.object.userData;const t=u.owner||h.object;return click.includes(t)?t:null}
const el=renderer.domElement;
el.addEventListener('pointerdown',e=>{const t=pick(e);if(!t)return;introDone=true;controls.enabled=false;drag={t,y:e.clientY,x:e.clientX,v:audio.volume,moved:false,step:0};el.setPointerCapture(e.pointerId)},true);
el.addEventListener('pointermove',e=>{
  if(!drag){el.style.cursor=pick(e)?'pointer':'grab';return}
  const d=(drag.y-e.clientY)+(e.clientX-drag.x);if(Math.abs(d)>6)drag.moved=true;
  const k=drag.t.userData.knob;
  if(k==='vol')setVol(drag.v+d/200);
  if(k==='tune'){const s=Math.trunc(d/50);if(s!==drag.step){go(cur+s-drag.step);drag.step=s}}
  if(k==='tone'){toneK.rotation.z=Math.max(-2.3,Math.min(2.3,toneK.rotation.z-(e.movementX-e.movementY)*.02))}
});
el.addEventListener('pointerup',()=>{if(!drag)return;const u=drag.t.userData;
  if(!drag.moved){if(u.power)toggle();else if('preset'in u)go(u.preset);else if(u.knob==='tune')go(cur+1)}
  drag=null;controls.enabled=true});
el.addEventListener('pointercancel',()=>{drag=null;controls.enabled=true});

let framed=false;
function resize(){const w=stage.clientWidth||960,h=stage.clientHeight||560;renderer.setSize(w,h,false);camera.aspect=w/h;
  if(!framed){const d=Math.max(42,21/(Math.tan(THREE.MathUtils.degToRad(16))*camera.aspect));
  camera.position.set(.21,.34,.92).normalize().multiplyScalar(d);controls.maxDistance=Math.max(120,d*2.2);framed=true;}
  camera.setViewOffset(w,h,0,45,w,h);camera.updateProjectionMatrix()}
new ResizeObserver(resize).observe(stage);resize();
let visible=false;new IntersectionObserver(en=>{visible=en[0].isIntersecting;},{threshold:0.05}).observe(stage);
renderer.setAnimationLoop(t=>{if(!visible)return;if(!reduceMotion&&!introDone){if(introStart===null){introStart=t;introSph=new THREE.Spherical().setFromVector3(camera.position);introRestTheta=introSph.theta;}const p=Math.min(1,(t-introStart)/1800);const e=1-Math.pow(1-p,3);introSph.theta=introRestTheta-0.34*(1-e);camera.position.setFromSpherical(introSph);if(p>=1)introDone=true;}speaker.position.z=playing&&audio.volume>0?Math.abs(Math.sin(t*.021)*Math.sin(t*.0073))*.12*audio.volume:0;controls.update();renderer.render(scene,camera)});
}
