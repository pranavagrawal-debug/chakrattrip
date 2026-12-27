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
let people=4;function formatINR(n){return '₹'+Math.round(n).toLocaleString('en-IN');}
function updateBudget(){ $('peopleCount').textContent=people; const low=26000/people, high=38000/people; $('perPerson').textContent=formatINR(low)+'–'+formatINR(high); }
$('minusPeople').addEventListener('click',()=>{people=Math.max(1,people-1);updateBudget();});$('plusPeople').addEventListener('click',()=>{people=Math.min(12,people+1);updateBudget();});updateBudget();
// Checklist progress persists in this browser.
const items=[...document.querySelectorAll('.pack-item')];items.forEach((item,i)=>{item.checked=localStorage.getItem('chakrata-pack-'+i)==='1';item.addEventListener('change',()=>{localStorage.setItem('chakrata-pack-'+i,item.checked?'1':'0');updateProgress();});});
function updateProgress(){const done=items.filter(x=>x.checked).length,pct=Math.round(done/items.length*100);$('progressLabel').textContent=pct+'% ready';$('progressCount').textContent=done+' / '+items.length+' done';$('progressBar').style.width=pct+'%';$('progressMessage').textContent=pct===100?'All set. Now charge your phone and get some sleep.':pct>=60?'Looking good. Finish the last few essentials.':pct>=25?'Nice start. Keep ticking things off.':'The mountains aren’t going anywhere. Your checklist is waiting.';}
updateProgress();
// Share/copy helpers
const summary='Chakrata Escape | 31 Dec 2026 – 3 Jan 2027\nDay 1: Delhi (4 AM) to Chakrata, Ram Tal if time, Chilmiri Neck sunset, New Year’s Eve dinner\nDay 2: Tiger Falls, lunch, Deoban and Vyas Shikhar, back to Chakrata\nDay 3: Koti Kanasar (optional), Lokhandi, Moila Top (weather permitting), stay near Lokhandi\nDay 4: Early breakfast, drive to Delhi\nWinter note: check road, trail and weather before each leg.';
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
const locked={"Pranav":["ug2SH4ZHYRJPZhDXcxhlFw==","Qc9JXwMVdgHiAoSy","nHwLu2o5Lb200k5QWFRkPm4CzlY7IzmxX61YT9f6hXD4pn/W028zxcN3INt4QKs4zX3tkGxAauZXH1jtKRFk0YBmLBIJDqLza0Hz51EDV3hp7wXKhOUtjttr6MfS3jVKYeEZA9taRKE8cRku+I3seyIxGzFQPnLwm2is1/uF9wtwb8hKJ1dkrA=="],"Sanya":["xaIVXdMeH3D/WV1VG+PgXQ==","YjZcKQcsBNFMJczw","aTTegcBXmYhdmCys4SP0IOUyUOwFfZAon6eS6c64cqx9/U6S2xfaEvFdKj+paus4Fa9+RmuF6QHzVCV4EA3MHJAWHwje4qLQLlRqLjB450xpTrsRZRJjip7ZWxKVJeX9VJoVneb7smx+YFsyQJ+egvvolMyiyvAUKuAwxNGDbV/Nr8tWoObrYQ=="],"Junaid":["yMtMkEcT9z5ZinD8erTbfg==","muN3Ebdg+bQ9srLc","UZ3c93UEcI+B3RWF5Iwl6eHL+bd7TRCiBeTWWUoVp7JCP/UnH4LpFv0P80xQzW9ZNQmonGDEIU8/HzRAnYRb8H53DcDEn7TOiZrnLcGXwjqDMZWxVbEHphZjY+wPNQOzE08mYkWM/iiJdm8hX9E0dVEQkkSZP8/9BbJr7rOJ/fwXy8FVjdea3A=="],"Ujjwal":["nCYOzJRHNfNdK3BhVdLI1Q==","WJ9MYPfO+dH0MfaG","0LQmY8nZ9CqBvz0yLVbm1+kHLb78pRXJYBF5ABegKjppYTJ3Ki5e+qcAQUu5dTLCzJqIBQ2vYKQp4xultrLNSAMlA+pKWL+zLnj80RSGkbavIiS/x5SurWcDRA8Tqp7P4KQPbZx/Vn8d4bC64L/SKaFCD9uBglW/DlDXfZ8rgI3mJ/yE1EsEtQ=="],"Kavya":["f6B6dBYaVdUMvUOhQQfE/A==","KhU+WwUIAjxwHZBY","XcMNfv3gtt+LmUGDF2t5T9JRtkk054qLphxp2cfS+YHqylyjnNlwZA8KyBoOYTLrK/xfQuFf5JkT3roT2EeYd8zRQ4+6gUFDKo8bxdpMwQZsMM2UZjk7H/RKO8DLuk6noE5OWxHl7fK+YnXPzvEV9/HvK8suMade1Ucz0JKjjf8oRMIo/e99AQ=="],"Jaswant":["jOQFDEJNEVybVIEh2Lp+uA==","aBC4IiXO6nqjR3mW","eNw/GJUuoXHNZDFnTRt0RD8OktMm/r6yVE+ZLW9js2Up5GCe+kxcexU6XsaC5b7jd15E3xtW0fdCeSCoK6dLjKoEmbjOYv7lKpR+e9KyHNC1uAphRSEK6Jy4J02s9IlUFcHZWWsWpq+fn6Y/D341pPQ1dbkPWsPM/edkdLiTRqP0l41rWBiDNSW+Edg="]};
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
