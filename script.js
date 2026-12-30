// Countdown to the planned Delhi departure: 31 December 2026, 04:00 IST.
const departure = new Date('2026-12-31T04:00:00+05:30').getTime();
const $ = (id) => document.getElementById(id);
function updateCountdown(){
  const diff = departure - Date.now();
  if(diff <= 0){ $('daysLeft').textContent='00'; $('hoursLeft').textContent='00'; $('minsLeft').textContent='00'; $('secsLeft').textContent='00'; $('countNote').textContent='Departure time has arrived — travel safe!'; return; }
  const d=Math.floor(diff/86400000), h=Math.floor(diff%86400000/3600000), m=Math.floor(diff%3600000/60000), s=Math.floor(diff%60000/1000);
  $('daysLeft').textContent=String(d).padStart(2,'0'); $('hoursLeft').textContent=String(h).padStart(2,'0'); $('minsLeft').textContent=String(m).padStart(2,'0'); $('secsLeft').textContent=String(s).padStart(2,'0');
}
updateCountdown(); setInterval(updateCountdown,1000);
// Day selector
const tabs=[...document.querySelectorAll('.day-tab')], panels=[...document.querySelectorAll('.day-panel')];
tabs.forEach(tab=>tab.addEventListener('click',()=>{const n=tab.dataset.day;tabs.forEach(t=>t.classList.toggle('active',t===tab));panels.forEach(p=>p.classList.toggle('active',p.dataset.panel===n));}));
// Winter contingency switch
const planCopy={open:'Go only after confirming road access, forest permissions, weather and a local guide. Start early and return before dark.',closed:'Skip the Moila Top trail. Do not try to push through snow, ice or a closed forest road. Choose a safe, locally recommended walk around Chakrata/Lokhandi, or enjoy a slower day at your stay.'};
document.querySelectorAll('.switch').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.switch').forEach(b=>b.classList.toggle('active',b===btn));$('planResult').textContent=planCopy[btn.dataset.plan];}));
// Budget calculator: split group-level ranges across the selected headcount.
let people=6;function formatINR(n){return '₹'+Math.round(n).toLocaleString('en-IN');}
function updateBudget(){ $('peopleCount').textContent=people; const low=34000/people, high=48000/people; $('perPerson').textContent=formatINR(low)+'–'+formatINR(high); }
$('minusPeople').addEventListener('click',()=>{people=Math.max(1,people-1);updateBudget();});$('plusPeople').addEventListener('click',()=>{people=Math.min(12,people+1);updateBudget();});updateBudget();
// Checklist progress persists in this browser.
const items=[...document.querySelectorAll('.pack-item')];items.forEach((item,i)=>{item.checked=localStorage.getItem('chakrata-pack-'+i)==='1';item.addEventListener('change',()=>{localStorage.setItem('chakrata-pack-'+i,item.checked?'1':'0');updateProgress();});});
function updateProgress(){const done=items.filter(x=>x.checked).length,pct=Math.round(done/items.length*100);$('progressLabel').textContent=pct+'% ready';$('progressCount').textContent=done+' / '+items.length+' done';$('progressBar').style.width=pct+'%';$('progressMessage').textContent=pct===100?'All set. Now charge your phone and get some sleep.':pct>=60?'Looking good. Finish the last few essentials.':pct>=25?'Nice start. Keep ticking things off.':'The mountains aren’t going anywhere. Your checklist is waiting.';}
updateProgress();
// Share/copy helpers
const summary='CHAKRATA ESCAPE 🔥 31 Dec – 3 Jan\nDay 1: 4 AM roll out, The Mountain Shadow, Chilmiri Neck sunset, New Year party\nDay 2: Chakrata Conifers, Moila Top trek, chill and food hunt\nDay 3: Deoban forest\nDay 4: Breakfast, then home\nCheck road, trail and weather every morning.';
$('copyBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(summary);$('copyStatus').textContent='Trip summary copied — send it to the group!';}catch(e){$('copyStatus').textContent='Copy unavailable in this browser. You can share the page instead.';}});
$('shareBtn').addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:'Chakrata Escape',text:'Four days, zero boring. Chakrata, 31 Dec – 3 Jan. Are you in? 🔥',url:location.href});}catch(e){}}else{try{await navigator.clipboard.writeText(location.href);$('shareBtn').textContent='Link copied ✓';}catch(e){$('shareBtn').textContent='Share from browser menu';}}});

// Booking checklist: each item is saved separately in this browser.
const bookings=[...document.querySelectorAll('.book-item')];
function updateBookings(){$('bookCount').textContent=bookings.filter(x=>x.checked).length+' / '+bookings.length+' done';}
bookings.forEach(item=>{const key='chakrata-book-'+item.dataset.key;item.checked=localStorage.getItem(key)==='1';item.addEventListener('change',()=>{localStorage.setItem(key,item.checked?'1':'0');updateBookings();});});
updateBookings();

// Hype extras: snow, confetti and trip dares.
for(let i=0;i<45;i++){const f=document.createElement('i'),size=2+Math.random()*4;f.style.cssText=`left:${Math.random()*100}%;width:${size}px;height:${size}px;opacity:${.3+Math.random()*.6};animation-duration:${7+Math.random()*9}s;animation-delay:-${Math.random()*16}s`;$('snow').appendChild(f);}
$('imInBtn').addEventListener('click',()=>{const icons=['🎉','❄️','⛰','✨','🔥'];for(let i=0;i<40;i++){const c=document.createElement('span');c.className='confetti';c.textContent=icons[i%icons.length];c.style.left=Math.random()*96+'vw';c.style.fontSize=14+Math.random()*16+'px';c.style.animationDelay=Math.random()*.7+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),3600);}$('imInBtn').textContent='You’re in! 🏔';});
// Secret missions: each one is encrypted with that player's personal code.
const locked={"Pranav":["1QDdPaECmFWv62x0nqXE7Q==","4qk3HETxyQ3XQ/I4","ojMKXFiY0Qma8/7ajJXglYs5yQ63qsqR9dcYGKinTUnIILujzZ1DlqKkw4dxyq4uKj6Gg7IBU19okNeXMiHNb3TkyVhSwYAJfQ1x4I0ASxa38wOexbDKOC1dm+EPfftBOeczdmP3m1oUpzWraZ6DamOj+mIFW+sqYzEbRqjRT/R82IHmpUp6oA=="],"Sanya":["yzaYSzFSb7ArtZSdgGnMew==","tTrlAXWSez8x5oRG","/0wUIutxPkRlCMlHmKYjMDXFxeVj9n31OXDsefm72EAn3VReJI3b09F1YYgEg+8S3WqdUmOQoYgWuvvD4xiFOt1PIZLxKG5aMPimWgpIRU/wEKje+rBm8De7I1XMNW3XpxTkIgr69KyJ+yh3eeG2+An9e4Ic0NR7XTEdnT8rFUwjViB9mq0R+A=="],"Junaid":["FNzgbuvmY4CAT97N3wDy6A==","Kwlqn/Vv8+vdubx2","eZvnkD7UqMql7LGyFw1G+xy29r9UPA3bFrbfc3/rpGAGYHOtQCNw8FMOuf1ViVdCuSUMzaG8UZ5xc2U6fehir8w1bhDCpB/a4OyTnyCDdpFxZxAGuBAHx+q5smb4zxOAJy0N/BVADNCK3YyXkkTXsAXgN63CsbD6iSeYpPhazZcK3ua+XcNhxQ=="],"Ujjwal":["XMFFwYrRjwH101h7aUb9PA==","ecAEdnKLjcn8Osi0","qT6H4jfagFhoZwH1aug0c0XTZsmCtHrfowaq65ltDdQ3VfDv9EFrDz4fx+GGtCynU1Y7nCXHsF9eYLEQD2fPZ2iEqW0lvDP0c7aqLGqy8Jm4sIrUpXjvUd8NW3RuBPQPxfs4Qsa+u5iMIKBraFwDGOjmngjJN1Hqs/pUj3twwc2LWIFuF07DGg=="],"Kavya":["NXHZZQE+k51QfV6+oz2C0w==","nf39Ar1ol8M156xE","pfNit2t+HDy9IYdjoDD4iP2Ba1B4H5Q1vyT6sHG7dQtFvTvjujZH18MPGfSjgSfC0N+P/VGgXI1iUlFKD5syxmUfOOh3WF5WK+Tw3mr4BpJKMr1gSIvKqZioc9biWJVKcS4fHnbPpgcIyT4WxHzBOVSPvIsCcc960PdRz2I+zJyjp5MxOY07Lg=="],"Jaswant":["sQWyaBfkfHlC63Au0+pcOg==","qfaln2j+LukMgvlr","06FtduIKYTvYavBWWdmTYc9qhGPxJPt0e/ItZyg/LwykiAF4OJXqzMUvwv6WI76Jrgao2O3DJgI+gWkmpk+BJeR2xxO+X+OuWdWDe5GSIPXeDz8NNKH3u1OKs1CLg/8NN3XskKpdJjF5l9noMaoI/aEUHFa71xdxpyOOrchDOK47Kk7NWHEmHw=="]};
const who=$('playerName'),codeBox=$('playerCode'),missionBox=$('missionText'),peek=$('peekBtn'),done=$('doneBtn'),idle=missionBox.textContent;
const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
let shown='';
function hideMission(){shown='';codeBox.value='';missionBox.textContent=idle;peek.textContent='Reveal my mission 🤫';done.hidden=true;}
function markDone(){done.textContent=localStorage.getItem('chakrata-mission-'+shown)==='1'?'Done ✓':'Mark as done';}
async function openMission(name,code){const [salt,iv,data]=locked[name];const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bytes(salt),iterations:200000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},key,bytes(data))).trim();}
who.addEventListener('change',hideMission);
peek.addEventListener('click',async()=>{if(shown){hideMission();return;}const name=who.value,code=codeBox.value.trim().toUpperCase();if(!name||!code){missionBox.textContent='Pick your name and enter your code.';return;}try{const text=await openMission(name,code);if(who.value!==name)return;shown=name;codeBox.value='';missionBox.textContent=text;peek.textContent='Hide it 🙈';done.hidden=false;markDone();}catch(e){missionBox.textContent='That code doesn’t match this name.';}});
done.addEventListener('click',()=>{const key='chakrata-mission-'+shown;localStorage.setItem(key,localStorage.getItem(key)==='1'?'0':'1');markDone();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hideMission();});

// Trip song: official YouTube player, loaded only when tapped. Closing it stops the music.
const songBtn=$('songBtn'),songBox=$('songBox'),songFrame=$('songFrame');
function setSong(open){songBox.hidden=!open;songFrame.replaceChildren();if(open){const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/lSPNH_rYKIg?autoplay=1&playsinline=1';f.title='Ilahi, sung by Arijit Singh';f.allow='autoplay; encrypted-media';f.referrerPolicy='strict-origin-when-cross-origin';songFrame.appendChild(f);}songBtn.textContent=open?'✕ Stop song':'🎵 Play trip song';songBtn.setAttribute('aria-expanded',String(open));}
// Browsers block sound until the visitor taps, so the song starts on the first tap anywhere.
const firstTap=e=>{document.removeEventListener('click',firstTap,true);if(!songBtn.contains(e.target))setSong(true);};
document.addEventListener('click',firstTap,true);
songBtn.addEventListener('click',()=>setSong(songBox.hidden));
