const $=q=>document.querySelector(q);let member;
for(let j=0;j<30;j++)$('.lines').innerHTML+='<path d="M-10 '+(25+5*j)+' Q220 '+(230-4*j)+' 410 '+(5*j)+'" fill="none" stroke="#d8b97c" stroke-opacity=".5" stroke-width=".65"/>';
const track=$('#theme');let sound=true,scene=0;
function playCue(start){
track.pause();track.volume=.57;track.currentTime=start;
if(sound)track.play().catch(e=>{if(e.name!=='AbortError')$('#note').textContent='Tap Sound to enable music.'})
}
function toggleMusic(){
sound=!sound;$('#music').textContent=sound?'♫ Sound on':'♫ Sound off';$('#music').setAttribute('aria-pressed',String(sound));
if(!sound)track.pause();else playCue(scene===2?3.5:0)
}
let full,first,college,uid,timer,burst;

function openKit(){if(document.body.classList.contains('opening'))return;playCue(0);document.body.classList.add('opening');timer=setTimeout(()=>show(1),matchMedia('(prefers-reduced-motion:reduce)').matches?0:1750)}
function show(n){
if(!n){track.pause();track.currentTime=0}else if(n===2)playCue(3.5);else if(scene===2)playCue(1.75);scene=n;
clearTimeout(timer);clearTimeout(burst);document.body.classList.remove('opening');
[full,college,uid]=member;first=full.split(' ')[0];
$('.inside').textContent='Welcome, '+first+'!';
$('.book').hidden=n!==0;$('.paper').hidden=n!==1;$('#machine').hidden=n!==2;
document.querySelectorAll('.spark').forEach(s=>s.hidden=!!n);
let h=$('h1');h.className=n||first.length>8?'short':'';h.innerHTML=['<span></span>, <br><i>you’re in.</i>','Your <br><i>appointment.</i>','Welcome, <br><i></i>'][n];if(!n)$('h1 span').textContent=first;if(n===2)$('h1 i').textContent=first+'!';
$('p').textContent=['You’ve been selected to represent GeeksforGeeks at '+college+'. Your welcome kit is ready.','For the next six months, you’ll bring your campus tech community together. Your personal member card is ready.','Your first move as Campus Mantri? Ask your classmates what they’d love to learn together.'][n];
$('.hand').textContent=full;$('.hand').style.fontSize=full.length>23?'22px':'';$('#letter').textContent='We’re pleased to appoint you as Campus Mantri, the official GeeksforGeeks representative at '+college+', for six months from the date of issue.\n\nYou’ll connect students with GeeksforGeeks, organize campus events and help your peers discover learning opportunities. We count on you to lead with integrity and professionalism.\n\nCongratulations and welcome aboard!';
$('#letter').style.whiteSpace='pre-line';
$('#buttons').replaceChildren();$('#note').textContent='';
function btn(t,f,primary=false){let b=document.createElement('button');b.className=primary?'primary':'outline';b.innerHTML=t;b.onclick=f;$('#buttons').append(b)}
if(!n)btn('Open my welcome kit <span>→</span>',openKit,true);
if(n===1){btn('Reveal my card <span>→</span>',()=>show(2),true);btn('Print / Save PDF',()=>window.print());btn('↻ Replay signing',()=>{playCue(1.75);for(const el of document.querySelectorAll('.hand,.signature,.seal'))for(const a of el.getAnimations()){a.currentTime=0;a.play()}})}
if(n===2){draw();burst=setTimeout(celebrate,1200);btn('Save card ↓',()=>{let a=document.createElement('a');a.href=$('canvas').toDataURL();a.download='Campus-Mantri.png';a.click()},true);btn('Copy ID',()=>copyText(uid,'ID copied'));btn('Copy LinkedIn post',()=>copyText('I’m joining GeeksforGeeks as Campus Mantri at '+college+'! Over the next six months, I’ll be organizing learning sessions for our campus. What should we explore first? #CampusMantri #GeeksforGeeks','Post copied'));btn('View letter',()=>show(1))}
window.scrollTo(0,0)}
async function copyText(t,msg){try{await navigator.clipboard.writeText(t);$('#note').textContent=msg}catch{$('#note').textContent=t}}
function draw(){
let c=$('canvas').getContext('2d'),g=c.createLinearGradient(0,0,1450,900);g.addColorStop(0,'#12634b');g.addColorStop(.7,'#032e24');g.addColorStop(1,'#08694b');c.fillStyle=g;c.fillRect(0,0,1500,930);
c.strokeStyle='#f7d59577';c.lineWidth=2;c.strokeRect(34,34,1432,862);
for(let j=0;j<60;j++){c.beginPath();c.ellipse(1440,870,240+j*9,100+j*5,-.75,0,7);c.stroke()}
function label(t,x,y,size,width,color='#fff8e5',font='Arial'){c.fillStyle=color;c.font=size+'px '+font;c.fillText(t,x,y,width)}
let gold='#ffdfa3',brand=$('header img');
c.save();
const enamel=c.createLinearGradient(90,70,480,208);
enamel.addColorStop(0,'#fffdf4');enamel.addColorStop(1,'#edf5e9');
c.fillStyle=enamel;c.strokeStyle='#dfc58c';c.lineWidth=3;
c.shadowColor='#001e1a66';c.shadowBlur=15;c.shadowOffsetY=6;
c.beginPath();c.roundRect(88,74,594,134,42);c.fill();c.shadowColor='transparent';c.stroke();c.restore();
if(brand.naturalWidth)c.drawImage(brand,126,107,518,518*brand.naturalHeight/brand.naturalWidth);else brand.addEventListener('load',draw,{once:true});label(issued?'2027   /   MEMBER':'2027   /   PREVIEW',1030,147,35,370,gold);label('C A M P U S   M A N T R I',95,324,42,950,gold);label(full,90,478,121,1300,'#fff8e5','Georgia');label(college,98,567,49,1290);label('GFGMantri ID',98,749,37,500,gold);label(uid,95,828,61,770)}
function celebrate(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let j=0;j<95;j++){let s=document.createElement('div');s.style.cssText='position:fixed;pointer-events:none;top:45%;left:50%;width:8px;height:15px;background:'+['#dba945','#13ae79','#074936','#f88961'][j%4];document.body.append(s);let x=Math.random()*120-60;s.animate([{transform:'scale(.1)'},{transform:'translate('+x+'vw,-34vh) rotate(270deg)',offset:.4},{transform:'translate('+x+'vw,65vh) rotate(740deg)',opacity:0}],1400+Math.random()*1100).onfinish=()=>s.remove()}}
let issued='';
async function start(){
 const key=new URLSearchParams(location.hash.slice(1)).get('k');
 const message=$('#message');
 const sample=new URLSearchParams(location.hash.slice(1)).get('preview');
 if(sample){
 try{
 const bytes=Uint8Array.from(atob(sample.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
 const secret=await crypto.subtle.importKey('raw',bytes.slice(0,32),'AES-GCM',false,['decrypt']);
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(32,44)},secret,bytes.slice(44));
 const data=JSON.parse(new TextDecoder().decode(plain));
 if(!Array.isArray(data)||data.length!==3||!data.every(x=>typeof x==='string'&&x.length<=120))throw Error();
 member=data;$('.signature').hidden=true;reveal();return;
 }catch{message.textContent='This preview link is incomplete. Open the full link from the email.';return}
 }
 if(!key){
 message.textContent='Please open the personal link in your selection email. ';
 let btn=document.createElement('button');btn.className='outline';btn.textContent='View a fictional demo';btn.onclick=()=>{member=['Aarav Mehta','XYZ College','DEMO-01'];$('.signature').hidden=true;reveal()};message.append(btn);return;
 }
 if(!/^[a-f0-9]{64}$/.test(key)||!/^https:\/\/[a-z0-9.-]+\.workers\.dev$/.test(window.CM_API)){message.textContent='Check the original invitation link or contact the campus team.';return}
 try{
 const res=await fetch(window.CM_API+'/kit',{method:'POST',body:key,credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer'});
 if(!res.ok)throw Error();
 const data=await res.json();member=data.member;issued=data.issued;
 $('#sign').src=data.stamp;
 if(issued){
 $('.paper small').textContent='Appointment letter · '+issued;
 $('.footnote').firstChild.textContent='Issued on '+issued;
 $('footer').firstChild.textContent='GeeksforGeeks / Campus Mantri 2027';
 }
 reveal()
 }catch{message.textContent='This invitation is unavailable. Please retry or contact campus@geeksforgeeks.org.'}
}
function reveal(){$('#loading').hidden=true;$('main').hidden=false;show(0)}
start();
