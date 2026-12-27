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
const dares=['Make the chai stop order in your best movie-hero voice.','No phone for the whole sunset at Chilmiri Neck.','Give a one-minute New Year speech at dinner.','Take the group photo and make everyone jump.','Learn one local word and use it all day.','You’re the DJ for one hour. The car gets to rate you.','Carry the snack bag on the trek without eating any first.'];
let lastDare=-1;$('dareBtn').addEventListener('click',()=>{let n;do{n=Math.floor(Math.random()*dares.length);}while(n===lastDare);lastDare=n;$('dareText').textContent=dares[n];});
