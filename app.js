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
let full,first,college,username,timer,burst;

function openKit(){if(document.body.classList.contains('opening'))return;playCue(0);document.body.classList.add('opening');timer=setTimeout(()=>show(1),matchMedia('(prefers-reduced-motion:reduce)').matches?0:1750)}
function show(n){
if(!n){track.pause();track.currentTime=0}else if(n===2)playCue(3.5);else if(scene===2)playCue(1.75);scene=n;
clearTimeout(timer);clearTimeout(burst);document.body.classList.remove('opening');
[full,college,username]=member;first=full.split(' ')[0];
$('.inside').textContent='Welcome, '+first+'!';
$('.book').hidden=n!==0;$('.paper').hidden=n!==1;$('#machine').hidden=n!==2;
document.querySelectorAll('.spark').forEach(s=>s.hidden=!!n);
let h=$('h1');h.className=n||first.length>8?'short':'';h.innerHTML=['<span></span>, <br><i>you’re in.</i>','Your <br><i>appointment.</i>','Welcome, <br><i></i>'][n];if(!n)$('h1 span').textContent=first;if(n===2)$('h1 i').textContent=first+'!';
$('p').textContent=['You’ve been selected to represent GeeksforGeeks at '+college+'. Your welcome kit is ready.','For the next six months, you’ll bring your campus tech community together. Your Campus Mantri card is ready.','Your first move as Campus Mantri? Ask your classmates what they’d love to learn together.'][n];
$('.hand').textContent=full;$('.hand').style.fontSize=full.length>23?'22px':'';$('#letter').textContent='We’re pleased to appoint you as Campus Mantri, the official GeeksforGeeks representative at '+college+', for six months beginning 1 January 2027.\n\nYou’ll connect students with GeeksforGeeks, organize campus events and help your peers discover learning opportunities. We count on you to lead with integrity and professionalism.\n\nCongratulations and welcome aboard!';
$('#letter').style.whiteSpace='pre-line';
$('#buttons').replaceChildren();$('#note').textContent='';
function btn(t,f,primary=false){let b=document.createElement('button');b.className=primary?'primary':'outline';b.innerHTML=t;b.onclick=f;$('#buttons').append(b)}
if(!issued){$('p').textContent='Sample preview · '+$('p').textContent}if(!n)btn('Open my welcome kit <span>→</span>',openKit,true);
if(n===1){
 const replay=()=>{playCue(1.75);signLetter();for(const el of document.querySelectorAll('.hand,.seal'))for(const a of el.getAnimations()){a.currentTime=0;a.play()}};
 btn('Reveal my card <span>→</span>',()=>show(2),true);btn('Print / Save PDF',()=>{document.title='Campus Mantri '+username;window.print()});btn('↻ Replay signing',replay);
 requestAnimationFrame(()=>{if(scene===1)signLetter()});
 }else{drawTicket++;$('.signature').classList.remove('tracing')}
if(n===2){draw();burst=setTimeout(celebrate,1200);btn('Save card ↓',()=>{let a=document.createElement('a');a.href=$('.tray canvas').toDataURL();a.download=(username||'Campus-Mantri')+'.png';a.click()},true);if(username)btn('Copy username',()=>copyText(username,'Username copied'));if(issued)btn('Copy LinkedIn post',()=>copyText('I’m joining GeeksforGeeks as Campus Mantri at '+college+'! Over the next six months, I’ll be organizing learning sessions for our campus. What should we explore first? #CampusMantri #GeeksforGeeks','Post copied'));btn('View letter',()=>show(1))}
window.scrollTo(0,0)}
async function copyText(t,msg){try{await navigator.clipboard.writeText(t);$('#note').textContent=msg}catch{$('#note').textContent=t}}
function draw(){
let c=$('.tray canvas').getContext('2d'),g=c.createLinearGradient(0,0,1450,900);g.addColorStop(0,'#12634b');g.addColorStop(.7,'#032e24');g.addColorStop(1,'#08694b');c.fillStyle=g;c.fillRect(0,0,1500,930);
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
if(brand.naturalWidth)c.drawImage(brand,126,107,518,518*brand.naturalHeight/brand.naturalWidth);else brand.addEventListener('load',draw,{once:true});label(issued?'2027   /   MANTRI':'2027   /   PREVIEW',1030,147,35,370,gold);label('C A M P U S   M A N T R I',95,324,42,950,gold);label(full,90,478,121,1300,'#fff8e5','Georgia');let lines=[],line='';c.font='39px Arial';for(let word of college.split(' ')){let next=line?line+' '+word:word;if(line&&c.measureText(next).width>1280){lines.push(line);line=word}else line=next}lines.push(line);lines.forEach((s,i)=>label(s,98,567+i*43,lines.length===1?49:39,1290));if(username)label('GFG Username',98,749,37,500,gold);label(username,95,828,61,770)}
function celebrate(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let j=0;j<95;j++){let s=document.createElement('div');s.style.cssText='position:fixed;pointer-events:none;top:45%;left:50%;width:8px;height:15px;background:'+['#dba945','#13ae79','#074936','#f88961'][j%4];document.body.append(s);let x=Math.random()*120-60;s.animate([{transform:'scale(.1)'},{transform:'translate('+x+'vw,-34vh) rotate(270deg)',offset:.4},{transform:'translate('+x+'vw,65vh) rotate(740deg)',opacity:0}],1400+Math.random()*1100).onfinish=()=>s.remove()}}

let drawTicket=0;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function signLetter(){
 const container=$('.signature'), src=$('#sign'), ink=$('#inking'), ticket=++drawTicket;
 container.classList.remove('tracing');
 if(reduced()||!src.naturalWidth||container.hidden)return;
 const ctx=ink.getContext('2d'),mask=document.createElement('canvas');
 mask.width=1080;mask.height=480;
 const brush=mask.getContext('2d');
 brush.strokeStyle='#000';brush.lineWidth=25;brush.lineJoin='round';brush.lineCap='round';
 // The mask follows the uploaded handwriting. Only original pixels appear as ink.
 const paths=[
'M324 251 Q342 222 311 239 C245 308 363 293 344 332 Q334 352 282 334 Q247 319 239 326',
'M394 280 Q375 247 367 316 Q375 332 390 277 Q405 331 431 282 L417 264 L421 296 L439 263 Q454 312 478 260',
'M480 259 Q464 239 463 284 C505 303 472 157 466 211 Q469 326 526 255 Q514 211 507 261 Q513 296 562 241 Q558 202 547 247 Q551 268 585 245 L595 305 L580 218 Q626 202 597 243 L577 253',
'M640 166 L663 153 L682 230 Q686 261 634 235',
'M724 196 Q702 168 699 225 L717 195 Q737 234 751 201 L744 179 L751 214',
'M732 164 Q713 139 746 146 Q751 171 729 165',
'M765 186 L769 207 L791 175 Q814 213 832 164'
].map(d=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return [p,p.getTotalLength()]});
 const total=paths.reduce((sum,x)=>sum+x[1],0);
 let started=performance.now()+480;
 const render=now=>{
 if(ticket!==drawTicket)return;
 const t=Math.min(1,Math.max(0,(now-started)/2900));
 if(t>=1){container.classList.remove('tracing');return}
 let left=t*total,tip;
 brush.clearRect(0,0,1080,480);
 for(const [path,length] of paths){
 if(left<=0)break;
 let dist=Math.min(length,left),p=path.getPointAtLength(0);
 brush.beginPath();brush.moveTo(p.x,p.y);
 for(let i=4;i<dist;i+=4){p=path.getPointAtLength(i);brush.lineTo(p.x,p.y)}
 tip=path.getPointAtLength(dist);brush.lineTo(tip.x,tip.y);brush.stroke();left-=dist;
 }
 ctx.clearRect(0,0,1080,480);
 ctx.drawImage(src,0,0);ctx.globalCompositeOperation='destination-in';ctx.drawImage(mask,0,0);ctx.globalCompositeOperation='source-over';
 if(tip){ctx.save();ctx.translate(tip.x,tip.y);ctx.rotate(.62);ctx.fillStyle='#cba257';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-19,-55);ctx.lineTo(19,-55);ctx.closePath();ctx.fill();ctx.fillStyle='#103b32';ctx.fillRect(-20,-158,40,103);ctx.fillStyle='#f4da94';ctx.fillRect(-20,-70,40,8);ctx.restore()}
 requestAnimationFrame(render)
 };
 container.classList.add('tracing');requestAnimationFrame(render);
}

const signedImage="QhrodV_ZfktStHfPzp5qIMaqB2msnXyzq6b-S3KANkExvVbu27NWb8Z-yHgjWmQawpE9Rtav3gRWsLpuiib8fS2s5-I4wa6Pd0yf_v6Cgy4nTMbNAD2B8EyK0aiaG7BRc85RrEm0fCUW2MIYJ89WQ3EiCXZFlHTxzbDbELC2clJ0p-JwlW78l9EtNzaexjACErjEyUHZtxYjJwxHK6hFO340YpOmAphAdNlYENrxoUepJyXfV9HA49Y37vjDSTFzM-RvK2RxLbNVp0HDPdRi7l9Nwu-NdaYVrPfwwx_GZ4I6V-yAPw49Fzaf5DJG4oCu4y6kz7whq3eM3recyZUVsa_74IjGVApIXeQ4SiX3PmEuSpcv7RIWgIZsgG5c1-nmmXU6_fbfRU6ATvFaBM7X2ZcMZItROkPnjUo0IutqA7z2ahD2SKaaMDPrirO1edcKUkDWRm7_vY4BeLMNy9rKr64OXTIKohiWie3kFqtqfwEDPUO-hnaBa3OyZasvskHc3IrF6StgyxQ1ZgodaTY3baGMfC6h95A3ZjxPDcGUEb9lwOcV_wwAeBQpVK94WMGoH7Ti0-kr_86vusdW_rTBK33AwgY9t-MGcUsFUAAOeYWieUet6JIpyXRGrX9_CYevQdDHwl-SrJr11_wqHmwn_HVna5A9dvFXt41c2ZV_MkyKc7iurM7yaXW7xI65WVD8v7IXmctX9mnwBExEbRnewJ7YF99i-5KI1IEjcjW7Rr1RI_W7rItu1gL21E8jsSqTR9HKVD7FTefHxmRV7IVZVyL7Ung2S4Gn0jptzXatVYaK0HH2qDk1LY0mksHWQbrE82WYD_kphMvG24nzILTXuctbtrD6vhWN_30cONzOYWwN8zfaZfY-jkrdjzExofC2reol0RF3qtswH4oMquaB5BNL-muwZjEvsNjc3IdjTol4o42EP5WE_Ar5cnYG-b3rX5ek2uWqRAhMY5C7BgiXonJDM2JnKYhv36VITpBVQpezsCCB-74bsuZWCZoGQr9oW28E0fcDhz4aLC0ODEG1udwKZmWLTfGg5QBU5lqX4b13KQbul6WESbiBHSWnlT_X5wDwy04VWgD5kq1EkPQvHB9pjLz38O8NKzXbbijwCfszmDJ8WAuNrd4tf8v8MjLUrFt9xfpNOpGfYQ9GV3PKntjumV-jhA-1jbgaOp9FmA6ExwCyokd6EPe5J0WgRZzBkKM6wAzjQEX20aJlQntazoE1Q-yOOo-ukO-ySz4T6ZQbVZkBRQvacjpXL0PU0uueIyGM4MQtzFjtIS8JC080Q2GGl3kYBKpqgFn0zGVhdC5_N4xVSKJTz6WK4y_grSJML-ahQovjHjGi9V6cnFHffPaCKjHULdi-vxKf5GJv0sddUR_O9e36pIeDfB65KT80gouX72CNsvj1EKPYwrXoxX0AHh4gy4CsDAnLsbgF0wI3YsrC35UZRw7bOcq3vjNH5CxaVXQE8JDdXLlrdVxrzdS9BTyRJrgcW06R-tAuPUNwbsSm2OB6z-NGixInReVRHPiOe78wMF4qmo7IxormueHLUQYPHBJN8_qcJpSxt4SD_EAhB1ChWu5uqXsZLz3uGZOPCBJVIpRni4aJTFd4lHMGUY-iENl23TYwOev8TVrqwBs0HHXF-zYeXIqIek5-bHPKvcRX8-P8rxEEo5V2QJKnSQeseZdkWjw8EvD8d5lHYE3ZY4VwJin_evMpTWszT1N1MuqrOaE58rW9YHKzoen321StkOTjmwBqAkJ5LuLYppQ0z3uojk9E1ALW-TCQFZY63VzfRqJCisJ62u7yID__ijdy-CtwI3GkdTIYI36ilRg9-saVTF-atCUwvQKKE0FVg2XIK0wpzhA4gaca6VrKFQBDBIU_kQ3BTR6RmpqLKBdWEGUV3Tl_C63E10CP4UFGtLd8qEzRmFwQloWu8G0FyhzLdZEI6yeOqIXdb4Wic6RIB4xCtreIrLBsEfARwvo2lLRx-sJZooLsOyhXTq-NmniQG6THFCaSIc51K826zQ5T9iY1Cm_poIu2voVC3FaYgMy8maiojAP9tiZezJlzFP81NnQjhKMhJ5A2n-kgBMfdgjj0VW00pu4Dfu6h85uHIvq3BujSggXDoVrGX9pWYiVs3f0eVwSL2AfuudWSFVet080YViyUWnYAk76QMztAE5ZYWbCKIXB3m1Fcw007Py40Z0fYvuazIsbonIxIwW68y_oTeiYrPUwXSpPyzVzKvMvwl3UTk8vDSVb9fVj1fkE7kYtKvriOISlKjZY0t3XkgspU6VXSeY8cPgWwEpHrw1rdwczMgeRFL_38FYmu7rSoK8T1g_n0rlQwiBXChuvvZ6z8_W15MGZj3Z5YiE8whq3EXrFDwmNLqhkBBi8CdnQygKImHhcSc6mfMlNwXZkaL5ZrtmrusIHWnwikbBj-GH0cJ8uTlcaKZ7taLA_Hcgyk3aIoaFamwxl90yoHAQZnzb11IV9eHgSZd7D_khdubSa4uCpld48mfIrnCjnjRQYilT_HmbYgCJUj23YtZ1yOUfyljuxfoxsTbGlK2uV7QVN_ELJ6ibKs9xu5k0yMj-NVa8vot1mh4Gib6sfE_fjccygdt0UcE9toLJ2yfDSEPyDavbwPKnjbuATQqHuST9udDv67w0hEx3-prGkvzbXSOTDV0pKh246fluLxZnodX2iC4DPI0EKLqgV9tkRXZMUDWBfa9DGbj7U61--SuEoN0hfkUz4DruxJyAdARYyfu7mSE5RA0ATWOGO6bfwmw9KI4_tdlvBEdrdzphfTmhwO1T1Dfj_Fwotl2HYm6wNmdPdSHOcdx23ZSQ5YjnsLqLC7gLo8NJEm0lVez7qSSHIToruYyDaFIwgz5msuqnWthGFHeGzzH99fImN8CMNwdVwg1H1-X0VqW3j3M33c7vcm8M1R1P6Zo3noaBuUe6fzwfbseNglwUZUyvfTnifblLBhnP47XkH5Nn_gOf3dwUte2zqbylox6LEg26ydRe5sUAgd1k_IfG0M2vYyJGl3Z6mLdSyXmXDm_vO_wBJ32qHKmaxvNZ9zTBicDFuESu9YMdoDTXTx2G9P8Lld2lKsXYbzIj1Oxfl2us3cGo4tUS2YcZ_nGOIs8cegiIus0oMk1cmMuLEP35wdreQoL6lynG429eZ2OjKM-_sCgJY7uVJZVZbxeljbCZ3KCYll53oWL4jkV1A8rAmzccmhZeLn1tRFCdU3pKRpwK5JQrkUBtSF-rHxB_0Zb-ZK6i1ROwq1nHxYU8Od-iA4shOT_BAcLjxD4QQ-Qy82ksAp6y_TK59WTN1mgOkcjIIG5sPUTGWIEBc5BKltdVuFk8ooCHF95vHO6omzBJGtOhDydxTrdhUlO-bG6P86Nk7BAnhN7V0iv_95epDeiof997BkeqWJ9DeKfiZYHe27aEcRp-Xr9bvXd_2MhdQwnXfEMSmt3qUcd0CqAJTsxqNa8mWhB_N0VF1AIEPcJiQSbwjGt2VNW5JMMvHVwrt58vxkOjCU3dvOQbJ2plRwZ59q9SDiBUIiofJRWQrnQ-oa07kSFTIwMGFb6-ffnopPojINZBThaLpz0bflbZEcuoGqiM65XNXTlWe1Jlkasy5dcKhSU9lR1qaIqPw_4y4pp4Dps-ySuTgYLrVn9anwcAC9Jwm7lpwwDhlk8BkCgHZ9piv1BGC4jmH8PDsirX11DYO8wOs5W9tWgxsohswNw2OoYjI2aCgLxCmNQKG0N02qd7HlA4GXTH0HtTs_62ONbTlUFAmEyM28vlkLS9qcapdUwPyhLS33Gpm1_KG8Vqg5tGKeypbnpRv8hMXly93ViNDnjDMNeHTIDCOyaCigmKkdTb2x7LzJ3oJSZEIKAjjYCkhY6PVuexiq0xSSsMbK0iekCbMy_pNyz-Z0vRvvmDLAj08m_x0x7aN6jUYQRMgbKPI6CabvH2U5aC9pzoLrOxn3ad6J1DamjDaOshbZJqSmSAG7YrP5Msh69Gncqfj-NJKj3hZmYlrd2K1qHXsM68MQTqgnQvIjTn5GmbiUg4UlT3VCjtOMbY7D-EKj94KQXRIAGhuobdr4jtzNgGq4-0fYJuhwBpHvw7fZguSoGJpo_gMFobGHSaHUdipR2BBfUIU0LbszQJaS9Fb2Mhmdk9VzFvpRYWgRbgcP9YZgauPNAbsOoWD6Abm0jBiBmKbspdtEG3HM4Ra3gt81fsLqpuG9Spm9Ch-kjMkWvVWh60ijQk7GuJhcG5R-xz21mdHXV1h6aovPk9CLXQ1Wj8U_P3Hh3VSlP0Fqu1x4g98CcbRRrKnOUhU9JW_dIWZZUwFWojfhVHLpiLOvH-y8W93cd-l4i5EgFtus2NKQRbZa81u_KoyW9u4F5ZhJhPLrIbTeVUvwpUjMcJ55vqTOIawFIOp9oidAdj-ydcAigcNoZAzaAG6panZaAtJcQOlCu4in0ZLybbVg3AKDzinGxWTwOS3z5wC0xcN2SYG9ZMBbdkXZd3Ex7FU0qdGghiVPVJ8YMq5nbbjF8OFRgCi2qrxqmDrm7Q4SNisGBtbc0sDNtFJR4kuiMTKUZIDXkTQbRDgA1TPzlYStcoAm5QKIObIkWHOp_bp7LbklbWlEMpBSOZ6zpS3vF4yksKUDliFy30km-c1IIiniWbLFJ5cgsX1zqu7mb33wmU9CTit13XEedCOzngqrehWYMmkdHPJYWIuvG9nrj2SkeOeUNI2X9tdBFznGuaKzSQDTwIjWwxv5PHlI3jpBH_72mDH-_ZCMctimuLcS_ZnOR8mP-uKCI6VsAlrkK5wM7BVB-jMRo9zETwKKka4BFaXLWlMj_fBxzijeVCrssbGlj-Yj3kaQyldEQ5JaCTHLXf9kvDv_DLBYtC3DrQ32eVqQ6nBC8sG9x-WXR03drYqzB9v_3qMC4XalTz7jNA_6XQzYvx0mdTSEQYsvHYQQXNAzS2sQxUoDeDsEtO_nfGj9rI-LNRp8nm-okBfjRboWwSkmckDM4a0g3PjsJcclH7SC0g7JP_8WIHJfJiZGWPn6uBO8SXA5vGsFcnimNtxRtWxLWFqX761xRxy8q56mc_OF9YTEuLnR9WQBPD7y-mQQM6j7wPY8xiJWv-wVDh1Ix--wMTVjKK-gkE6nrzRXnAPvvQmv_BqBqlS_zfhWWHgWf4C7lI1geoazS-qJ5_J5aKqyCaTrY99TnWGnPdeiXD--ay-4WkQ6tDZfbZpuqe6o1rEAYsU49fu11CZH8Zj_UWPCWApN2K25Z1VBh6K2DQikREklC4tDMdSWV_fGEdGpChh2x-HlstFFwnixfwpfm_yk2oIFtnnvrf3XJ7c6St8LJgzCE4AuH8cqpzrxd32VWefCf-XgfOILo5xvUg05bfC2MH0-C7HiWwl-VTFvn6LjlwDPrEo0pabsfvBUT_HbRfWW8za5ZFUSIBUSasiVO7hHZhZl9QGDKSAp-SUGmEPYjMbmJdhhWqnNQAu0i8VdJwhxWVCq1T0L1KZ-q2OlIEeuO7i7OJnL2d4S64qw2ryTI4BGg88TKIRMaChrYhmFch3IfGtO0n5A5sZdhEphg82UG20EjV9M6JVBWgfem6gcVtJSY-hCF9ewCBSQNJvDAiUwArxT2lhmJZAANEoi0huqj06-fHM3n386iyV1Y5uS_b3T4z4q23ZeayiaLOjGqtRPa2yx6rY0dQyn0-0kokhK3DptsXIwd--sz5uqQvLq4TbXgZ0-YRENqEIfCo0V5xp6zh0gS0HJwLmxsDzIbS-QP0N2VLKLlWFsKfzAMG-8MI1CrevbEorKa7KrBUFWCq7yfGflZ0ZK-rhQiG6Fx0XwWgHmW9AHL0Xd8dqi8q1oFv8xxG-reP6gldx5akBsJ01LkQBOJBEsYnSlwzCNpC9jIjn0oG7YMzy2X0TYv2r9BEyxR7Qd2KSyVZfC8eAvkdG7awCYZqKxXeIrDbM1CurhVy-lpIPS5nofFx5q75lZHDm2OPEcTBMTnQUX-enTgUKn8UBdEoZtphs6ZUGq7VCtkU0cHZEiRLUkeVGID30lI1rKRrrKQ61RXmCWPuxKqIrPWWrp2i1hjMk5PxKp0JBA0OOgoOXdf8n4gLCmCKhKSuh1A7h5U5-GA0SI2Eqwi7BmkMoySjYo5zruTUPSpL0h-y3mCclx6Y3eIi1fRRXFjjdNBKqwgb8Q3yFnSYcO8xS7XUmqAe1VJH6_HuQ8JC4nkc4bN-3b-g2c3towt4KmJy_mAzv3HB9zTT3_KtS4MDLShHV7EvFTXlqGpioY2qR7WUNRx_AbkNSfAGgWj2WUjhO61EOglY-H7VFQ7l-abVqGXeneAd9BR2lHJoOj2i8aouGanKiu3HfHvPGPeGfr7sZAEcnnuEoPWY2-GClnw0qSB5DcqD3ltcJrf2fEv8T2VLRWV4qihTizyEWxSY6YXezyqN6-3KNFuc0qizGRw1Sg6BWHh5EAxlUjWN-RFnWombK9x44TbYthZIkpeSO1Td2aV42PyjymZ1XLbd9WRqqSmdSHNCE5cXwrXFghkZ5fo4DaOCy3SLg_eNgYg1dFZypYF5KLzhMzYuAg0Sr36ZtqDnvZVqP4WhKyfzRj4Uq8BZmgglGSzu_9EcxDwATIqVGCblWJHUEJ_ktDphV69HnxIKLeHAKTQB2k9veDCb7qS7No5FiMcY57UJ8C8FbOsHWhnv8oVrPpQeFHzKw8QQpuyh_tv8FIaVh8h-Zd4TzHHwtYt6b6mpy9rzO8XzdNXyyxaotukh3xYExj9uCjoJIlYY5yP3GEKiJQ5QzyRGI8Dd8lsq_RonJdLz5Caa4tqINIu-4ijP9_2J_cbHzMD7pW-8RtUVSXC5foIa7QxAHwHKK1LbTfUCgUcTgH1c5mAn5iMw92UYP19aRDlakg98oMUnuGW8qfREvCkVmEGcANjFQzT_e0FDbZYdGtKYrx2ouZemi6TFQxkjFcoQ5MuLMERwz-FiVjUik9NLNpnwCs2W8W4ef1CMmYVEk6FGPHhQBZCisQVQOQXTxwZFNANXluPcqjlhMfCWlSZrfjp5ntNXaWzZORMb5X__iExlTHk4C3fCSAICKeJX3vFp-WNtWqum4seaLZMPJXWK5SxBEzFpsYqXImICc1_68RsnA1q4opkaUgkKunJPiqzmvBy2BN8D09yjl-9laHXX6KmHstwQCO7BsNdUQ7AZ6tuUM1-sYSxHTXyou69hsitlEq9XTgKCn5lYuk-boJIupnDVHE-PzhfK9bdV_rwPgu_PD2TA84nUvAe3s4J_kWpPFal81FdQpZF6hkbgUbD15MLUDL66Czw7tcj2wFVMBYlPxLLYyvbgva2MAVlQo7JuwIZph5unu1KQOB13xozPDIWMOhfMDdHayr66DP_1AM1wmoDkbZKnVSp8YnmxZ0WGjZJ8XAx83qmTKtteR2XUKkNzJK06gJ9SkO4bpcd6JMUaa2WzozyoeEKjKXOsE25xcoqwSfcCQ_PdomF6lJMn9TlAxxVWa4ugc1GxcnsWT_oscCkVB5NG9iVAwR-cIx04Bvd88JOckSC358iPaox46urEA5Fo9jsS8b9MSgtOR_e_9ZxsmZriUrep_nCExl45lbypPk38L6FkGWmMkvXbtl7O8nPeh48esF9rKUJdXUHhpmqKpxb9bgpFRLVwHtPzXaKY_vyzfylAy-1xPGITQhXsXCcyrXFwIfdG3LZDC-Cj7pH848_kPrCmx1Kvop6liC2yGFx1bJqS7IeEHuf1a9fdCR-5CjRmnaXjBBzXYM6hCqILKl3QDr831zOHmbQ_tJeu6QjZh46W8ozQA_JOYTSbvX0P3kkfpPs9YoYjEvUXIOgtPdbj1LcznNulPv4RZGBNhFogVTaX0LsD8RMPhUrvDH5KHraTWBKYYQG6T493UY9iXu6Yv7AEtLisVibeVdNXgCLfTx2FWW7eQrwtD6yXGOn_-vy0bVfBUjZ_KeEPAy-PnWqoJ6-0eMmNRipF7UjnZvGKNIwN-fOAApRJiGs7mNG-1WflXpZW9eV3bVQlj92F4bKs2uWYzCT5zTDenSZg7tsFxFe6RCEIRc9tcJlV1tev4xyjGoKvKUbSd5hWEytslta8_4KYG-X8GLTFAFTT5xqhKTYXJ4zM20Cz0wWLJbdNGiaZHG0Ag5_MQwWKJd4Vb0tc98hWCKs1lahr1NLIIg9UE5tJEMh2ffH4hf9rCD6FbKpUsxj6djaXH04--BonV_LZueqT2bSqtRUdYW5hRX6nU2xwio1F21AvhT8I8nAX7XXBmdP-3V2NObJxpnCnpp4V8zibZKsBpPx-aomCTyvPbM6WSDSVsnoEAertxytfWdXKId1yuNSqerKib1DPUnogEGo_8_6XVj5EpBVJIigfuIDKYBNzTeU_EAoY6kb7AQ3mmMyIo3kN9Fqx_Zec6QrbPBjDqHOPO_K-ZEjXfFpfyrccxuL7MT3AdM2_fquz0kukzjCLojhIQAlwWKUjxJ6ANT7kaHRdARiRHSnCQLClkAaiKhXp2sn5r69aHRqwAHjxNYzFoZEaTIzj4i91-G7TUCIGhG8jS48KwsiQlnOgH3mouk9Nfps4QzmuY_oPWx1cU2MM6gbfej6fpUYgmCysLDml8y6opy3yFqPiUEbIs-oQ-dBNj1-DIo41VA0pTUXQeNKDV2dXd3yW5O6dMaSgXZrn8OnHK2iVgEQIsTbw2Ld0IEi52a3EXFmEYxayylGF0kbtwdW38bKoe105-b8zmqDy41dGGlMCSNhx_zhPa7kNniK0G9LYDCE_B4z-gACkYyf5h1bmwyuPhVZtnlUujlo1R8uJyw_YdcGV5d5cnSmN6wfzOv6Jr6m6hpVAW4VjqcFYJl_BaW9pGDuVDwLhq5eEoEP6wISaWRaOXeTWwJZ1HOz3LFcIE7fnTClg8pNn2SFAsqIbY3lk8ZSl6UdHLam30pg869mv8GRg6-yYS5usZhTlCwZhifeNtcSBFpYB-4QqFv4bm1oDmStE3d4zK3FVj5vp0v4NWyulCP_wVPRl5Z4cez1ts8S0pttju46AULrc7nPzFJmE2IL9n3WJwTbcovzV-CPIHptl5vJ19AJUVi6khU4rQsjVALzpUgQzudlxN-gox-NefNYw_64EdG3ntHKxN4OKOd2zRgkxkZDqjs_5_62OuJhpCWS76w6h_QcTRIJaqe-iMH1Hkwwa6f68hNNe5B8mqKfONJbZdpXfMMfZ2olvu34jn3kZIj2nS7l5E7SlY1SEiTIuuXJkyLtBfL1lUfbU-Dt_SVcZi_zrqdde9Leu0wxdwxpavmklmUaK0jqEKvYq48j2Km2ziAYS4GqXapc1D1hWSPPxRqCR5AjZfK6geSMXQNM7HZ9U-WWpyl7ac5-S5h0FrPpZL5GGshRsE8b38LPL_EK0M_3HrinLuahzNf2SUtZ3TOHKe49zGvJATxC3y_4Ibj4bWwG1N3nMeMq-R8PZOPUaApclqjyfx4uP8ssXn0mIL33Eb05uOvMX8HpGM7Bj2nEjEt3EW57MUKBvIO-5FMx_hYNa5WxKhh7YcQXMUG7XORyhwR7EtZdM_e4p2FSENjo_lANmJTIADZysHrCryCxn750MbwvfTqzcJ1ksCCekYZb0NsDMkNksV5KnZUbzEe_l9VQ2ICI2AiNTwaY3qsvvqwgV7WV67YLfqFRxKKDGSMRe6I8b94SMX2tt0tuJ2DT21csVAplv_uZNVTBX2qNaima8DesPpiruVIgs4eUMq9a1PeXQ9HDaKXxG_opIyYOtHckFNJtTZokNeeHx4pHNuOHZxZbAhTYULT5FlkP6e7h4S91JpFmWFhdrFJ_lmiX1ZE_9z8DAAkrKpFAbN64-9OmSkAuEjmwBKZuNsD2QwWjUojgDKp0mryiFsDqF4kcaXaRY1iwaiaY5vU5ql3bkw6vR3h4X92-M2D0-PKifdTE-Y44GszMwR8v2FSD-DtAXE_E-1wMf7XYkk4iRis01DkMHetDH6Y-Ootht-DyekeXxxMHUDYZVh-44t-ND1wqeBzrw6ZZiJp2ktAVn0z8VQOpJrXs_nyjI20CbtLfmDMuO__2UolkyVPJP9Svn_h2hldX6B1mghqLOsGyphOqBRAnnQKb-aMupcOJA5Sa2MtLcIQNUzf6XKZMnh4g7FYxBbCmdJkx6PTqPv5aqj3TbqqMkV9ZXHFXCoF7QxJ1iOz9TRFd6FXPs6uEccf-E57i7RtgtLB--soGbNLWAf2nukPvdLVFo02I6YGnUmS0NJAOKpe0jBkKWtV4Ec_8NLVDjKk-85BLl2rOmHlUhhHEuICaL-Mv4nxprU6meWRNsm-l8C5INN8_4dfJYkkjQCHWqQdGX_cfnZVB7vrX325mOSbYIdeB-CzXJGVGzpgiLlkZKkZzdL6QEbU8atzsheXn5RrsYlEHKmE5hOeQsoA52ZGOcF2p-tPbIbnVB7OOccmszzMNYUFGu9d_Ju1uAPzdICJSXMnx9NYK2ARIJPGDcTP_7K7vTsgpXwd_UbZI_WUfsM7KIOyNF3LizkAluK8_pAQeTBEiT1hu8hmDFx9Otnq7JMmmsx4Rxd9R7A_Vj5kYUrv5T9IwWoq2dLp_RS0t_uPieWuuSM2c7aMZoamoDYxPnSIfOlpjRkINl-Md7mjLuJQiGuY_lLLMV7dIo3owyI2a-osnxFDc_yI-CTdp2Z8QDboA2uc7SvzqpQSkPEIozs5QNncvt8haSUN9ixJSqutQsgvd12JnD7S0rICsFYY45O2hCZLrl7MAP-8gZma6G6lxnXNJM_iE64jZS8rE0GbcWEg_HXKjfp_YxqZhab-XjX2qpkkiRJNVttizk60nUHCUuPlyO1m2G0ErlevhbueFgVOufdZlzLa_ynUXUqqQhj8FKCICQ8T_HpRD8ZDsqEsE6Gqz8gulrAVqfBjpW8-uLOIqiyrmCabBNQrUQbPnps5nuLySRYx7tRGTmDp114Ssx90-r95IFpuNtlvPMjc4k2JajfRbzTipwufA9Ozf7cKVNE5hQbAdZS0otynh7MPFmqsrws0_zAm_3IU9OeuHyOJ6kWVrOlueR7WJj-C8b_1663kpzubDj_tOgmBDVKoamIZUp5E3y7Iq4RZ3kfZV1L4rlky4WiZEsoECk0hsRNK0tf0xCjS-4-rwuiGSd5EMQSS1RYJSY_Sl2RLQQHDGhcx996pubUk_HbMZYUs93V6z2EqBFLlflZehCabUnAqPuW19ZzsoOPXgJMjCiZEEtXdg2WhTxQQRZJJrcRnYBgMBpIfJY7XYRQDBv6vyj6NAg0jVuqDSQhbkN7gnBg2-IvffFTo66iJ4wz85SsaOEmbOmLTlrnLfMCSxkKPS51i55hq7sHxMQ4IqiiE2bQ7BNjNoMZoGLH5sVJYZquHLTB9mJ9pB1X1HCQSCwz0JeqOLvnSzNI4OsjDoh-u7lMQ9ruw_sZ-fJu2i7EbyYUQM_FIk7eyMt2Z-6ViIjqp6CEyAWoy88LFP_Je812V2f-vu5xlYUpjME5z6GPHMV_b_yNhrDMZWWZcKzC3GOCajIAkGZPmNLwGS8COxeWnoJqP5pgA-bWvC0RL0pHhGwc6J1cZ34CbB2YIs6cdpS0YKPviIIsFtN-qRViGupKx1fFIvLw4EBdV55ahiLlFogKGGeCwFS9CaCgRy5gaK7sxCCDF7AVrKWcDLja0CdDrdJbBCptLOpIn4EWboi78OvT8-nWHAjmFJx5hFyePwBsBv1eTKv6PU4hou6MWrKKFow0pRRsuKZGG8tRLsNjLtSqNWbO1n2JoBqwIJ-fUvMGokNgccBi4ouLrQzIhsQJzpmQSNPRs-z_xgVXUEafyqRIUug0Pig8BFU7v4Q7hR7PQuQQm1pJ4nBFKVRuE0vv5qYuEezgJifOFBCg9RMH83S1kRl1Qz1UkQv2G-VrbiiczMUXT9iqhPlXJOLtHr8_a39r5ZDmiWgOBqaT4ECvXwCgTVghjc7rIF6Al8bPeV6rcA2S4RhKwz13YGri8b7EY4obbAQPrWr60AZW3MT1D87r-rsKTxeenpInKtr1Y3IIVC6U4piaVH__zpRoEuf4lk4tWeyXoFEA1c2ucVanCqZTrRVXIeWemKCuyjRLE9kk58Lr5-yGQbVzMHpLrs6-ohQAXVFupsx6bAYQRuDjoGs1-GfxqoBt90jwAm7i8DJRHdnx39yyE6DoMPf0t5KX507FhgB28bKja7-eGS3iWVdayzTopIudAzVHclXXqXB05KtbDIjhstgWz36a-uyTrL3WuxU1XA2xEpuHLoxEqJv5blC5PHyTee3B1dsph1DIOATV2avyxHI-a7Qdzym-oaEPjC-E_erPCH_VLcf9V7myv6Y7z",verificationJwk={"kty":"EC","x":"CdbhnzDsFHvw8DFLSXGBlv2uvcYrxPVxiXIL3cqWWEI","y":"-4oRU9QlV-w0QTp7y390bfIp-H7PVxlnaDpgukz3Cvo","crv":"P-256"},samples=["lCaKnSyNbLgR38CkKB1CIkpJ3n34vx7iD66-t8Vk1zirVNPSVcwzWi5OcgoeVJ_9d1I-h4QyUZKMqZBJTUzEJYkCI7YifjjlHIOdJswSKa38oK5I-F2ipFtuC3Gif1I6vZxnUnjBGULzjbPeRdc8LR7H7h0M7uos3BMBA0wurR7RwfvwQycHLSo","T17VNJji8Co4n_o4PYBSU5w-iPQQcqx1kR65WGddzFzOujrZ-v5rGRIABSllijJidQOceyA5ZGseCAhlBa8u_pgMFvvxdyW7OTD4k4F63OLG6VSHmcK4TTTbvZsIMm0L1dTAm-hqR7HRZbYXmvsFnb0WwrAxaIbE","SijLYpCoCxi2b2fKQtHin5iwNbgywjbt_X_nJK8p123LDZNktXyMDPSrt48OEoo_T5Ydzd79pXg2jvDyw7kc4G_cKlndX6Ph7rxV4qeAiUSH5-wqfOwQMcUTxyjsH918K6ALPl1Kc7t5rpCfgt-7cO4DJKC8b8psQa5-jyJNfe1S1KV5tnI"];

const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
async function decrypt(raw,p){
 const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
 return crypto.subtle.decrypt({name:'AES-GCM',iv:p.slice(0,12)},key,p.slice(12));
}
async function loadInvite(token,sample){
 const parse=x=>JSON.parse(new TextDecoder().decode(x));
 if(token){
 const b=bytes(token),msg=b.slice(0,-64),key=msg.slice(0,32);
 let valid=false;for(const jwk of [{"kty":"EC","x":"tqFp4aTSaabbKulf5bGj-D5Pis9PRAPMGY8SFDPJwQo","y":"qNbTq8pbK_xylBE6gJR8ZZG8bA-3QAvSpFWhfedH3hI","crv":"P-256"},{"kty":"EC","x":"Ffzmcnc4seQa35ZLe564nli47qNoUIf18IQqz7gr5b8","y":"ji7bMj94QKiMAeWchZGNCPMbJHUoaoykeEKeEnXEm7c","crv":"P-256"},{"kty":"EC","x":"WULsKwxVYhPlP0HD8flx2PQWjjtg-KNFbtX8sVwlmxY","y":"wiURg6rQJ5H7ZKE8BdS8TLTgEmDfES8O2iDDXsLpyoo","crv":"P-256"},{"kty":"EC","x":"oplZbF57CR8ctfZ7fBCW3rvZq5IsC0RxRfd2QOYNVas","y":"qDrA0QaOci_NdzvALgFi76qiYU_PBoh_O3uVyIep1L0","crv":"P-256"},{"kty":"EC","x":"MXI3pdrjz2PIORKcL75E3xBi0xKh09bCVrYbvRLBhRk","y":"VRYTT3xWCXQ7dmmqv_yxT_G8yySnUZlQgwavJBRgaN4","crv":"P-256"},verificationJwk]){const pub=await crypto.subtle.importKey('jwk',jwk,{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
 if(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},pub,b.slice(-64),msg)){valid=true;break}}if(!valid)throw Error('Invalid link');
 const fields=parse(await decrypt(key,msg.slice(32)));fields[1]=fields[1].replaceAll("Ã©","é");return [key,fields,true];
 }
 const k=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sample));
 for(const item of samples){
 try{const [key,d]=parse(await decrypt(k,bytes(item)));return [bytes(key),d,false]}catch{}
 }
 throw Error('Unknown link');
}
let issued=false;
async function start(){
 const q=new URLSearchParams(location.hash.slice(1)),msg=$('#message');
 if(!q.has('kit')&&!q.has('preview')){
 msg.textContent='Please use the personal welcome link in your email. For help, contact campus@geeksforgeeks.org.';return}
 const [key,data,final]=await loadInvite(q.get('kit'),q.get('preview'));
 const sign=$('#sign'),stamp=await decrypt(key,bytes(signedImage));
 sign.src=URL.createObjectURL(new Blob([stamp],{type:'image/webp'}));await sign.decode();
 member=data;issued=final;
 $('.paper small').textContent=(final?'Appointment letter':'Sample letter')+'  ·  1 January 2027';
 $('.ref').textContent=data[2]?'GFG Username  ·  '+data[2]:'';
 if(final){
 $('.footnote').firstChild.textContent='Issued on 1 January 2027';
 $('footer').firstChild.textContent='GeeksforGeeks  /  Campus Mantri 2027';
 }
 $('#loading').hidden=true;$('main').hidden=false;show(0)
}
start().catch(()=>{$('#message').textContent='Unable to open the invitation. Copy the complete personal link from your email or contact campus@geeksforgeeks.org.'});
addEventListener('hashchange',()=>location.reload());
