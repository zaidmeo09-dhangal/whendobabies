/* theme: light is the default, the header button switches to dark for this visit */
var themeToggle=document.getElementById('themeToggle'), themeToggleLabel=document.getElementById('themeToggleLabel');
function toggleTheme(){
 var dark=document.documentElement.getAttribute('data-theme')==='dark';
 if(dark){document.documentElement.removeAttribute('data-theme');}
 else{document.documentElement.setAttribute('data-theme','dark');}
 var nowDark=document.documentElement.getAttribute('data-theme')==='dark';
 themeToggle.setAttribute('aria-pressed',nowDark?'true':'false');
 themeToggle.setAttribute('aria-label',nowDark?'Switch to light theme':'Switch to dark theme');
 themeToggleLabel.textContent=nowDark?'Light':'Dark';
 document.querySelector('meta[name="color-scheme"]').setAttribute('content',nowDark?'dark':'light');
}
themeToggle.addEventListener('click',toggleTheme);
/* mobile menu: hamburger opens the nav as a dropdown under the single header row */
var menuToggle=document.getElementById('menuToggle'), primaryNav=document.getElementById('primaryNav');
function setMenu(open){
 primaryNav.classList.toggle('open',open);
 menuToggle.setAttribute('aria-expanded',open?'true':'false');
 menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menuToggle.addEventListener('click',function(){setMenu(!primaryNav.classList.contains('open'));});
primaryNav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
/* age picker: tapping an age filters the questions below, tapping again shows all */
var agePills=document.querySelectorAll('.age-pill'), filterNote=document.getElementById('filterNote');
if(filterNote){
var AGE_LABELS={'0-3':'0 to 3 months','4-6':'4 to 6 months','7-9':'7 to 9 months','10-12':'10 to 12 months','1-2':'1 to 2 years'};
agePills.forEach(function(pill){
 pill.addEventListener('click',function(){
  var age=pill.dataset.age, wasOn=pill.getAttribute('aria-pressed')==='true';
  agePills.forEach(function(p){p.setAttribute('aria-pressed','false');});
  document.querySelectorAll('#qlist .qrow').forEach(function(row){
   row.hidden=!wasOn && row.dataset.age!==age;
  });
  if(wasOn){
   filterNote.textContent='Showing every question. Tap an age to see only what fits your baby.';
  }else{
   pill.setAttribute('aria-pressed','true');
   filterNote.textContent='Showing questions for '+AGE_LABELS[age]+'. Tap the age again to see every question.';
   document.getElementById('ages').scrollIntoView({behavior:'smooth'});
  }
 });
});
} /* end age-pill guard */
/* search: header icon jumps to the big search box, results update as you type */
document.getElementById('searchToggle').addEventListener('click',function(){
 var inp=document.getElementById('searchInput');
 if(!inp){location.href=SITE_ROOT+'blog/';return;}
 inp.scrollIntoView({behavior:'smooth',block:'center'});
 setTimeout(function(){inp.focus();},350);
});
var INDEX=[
 {t:'When do babies start smiling?',r:'Typically 6 to 8 weeks',url:'blog/when-do-babies-start-smiling/',k:'smiling smile grin laugh social first smile reflex'},
 {t:'When do babies start rolling over?',r:'4 to 6 months',url:'blog/when-do-babies-start-rolling-over/',k:'rolling over roll flip tummy time turn over swaddle'},
 {t:'When do babies start teething?',r:'4 to 7 months',url:'blog/when-do-babies-start-teething/',k:'teething teeth tooth drool gum first tooth bite chew fever'},
 {t:'When do babies start babbling?',r:'4 to 6 months',url:'blog/when-do-babies-start-babbling/',k:'babbling babble ma ba ga sounds coo cooing jargoning'},
 {t:'When do babies start crawling?',r:'7 to 10 months',url:'blog/when-do-babies-start-crawling/',k:'crawling crawl scoot creep move hands and knees babyproof'},
 {t:'When do babies say their first word?',r:'Around 12 months',url:'blog/when-do-babies-say-their-first-word/',k:'first word words mama dada ball milk bye-bye say speak'},
 {t:'When do babies start talking?',r:'First words around 12 months',url:'blog/when-do-babies-start-talking/',k:'talking talk speak language vocabulary phrases toddler words'},
 {t:'When do babies start walking?',r:'Usually around 14 months',url:'blog/when-do-babies-start-walking/',k:'walking walk steps stand cruise first steps toddler walker shoes'},
 {t:'CDC checklists: 2, 4, 6, 9 and 12 months',r:'By age',url:'tools/cdc-checklists/',k:'cdc checklist checklists months domains milestones list motor language'},
 {t:'When should I worry?',r:'Act early lines',url:'tools/cdc-checklists/#act-early',k:'worry worried late delay red flag doctor pediatrician concern behind'},
 {t:'Milestone tracker and printable checklist',r:'60 seconds',url:'tools/milestone-tracker/',k:'tracker checklist track progress checkup printable birth date age'}
];
var sInp=document.getElementById('searchInput'), sBox=document.getElementById('searchResults'), sHint=document.getElementById('searchHint');
if(sInp){
function findMatches(q){
 q=q.toLowerCase().trim(); if(!q)return [];
 var words=q.split(/\s+/).filter(function(w){return ['when','do','does','babies','baby','start','the','a','my','is','what','how'].indexOf(w)===-1});
 if(!words.length)words=q.split(/\s+/);
 return INDEX.filter(function(it){
  var hay=(it.t+' '+it.k).toLowerCase();
  return words.some(function(w){return hay.indexOf(w)>-1});
 });
}
function goTo(url){location.href=SITE_ROOT+url;}
function showResults(){
 var m=findMatches(sInp.value);
 if(!sInp.value.trim()){sBox.hidden=true;sInp.setAttribute('aria-expanded','false');return;}
 if(!m.length){sBox.innerHTML='<div class="sres-none">No match on this page. Try: teething, smiling, babbling, crawling, first word, walking.</div>';}
 else{
  sBox.innerHTML=m.map(function(it){return '<button type="button" class="sres" data-target="'+it.id+'"><span>'+it.t+'</span><span class="r">'+it.r+'</span></button>'}).join('');
  sBox.querySelectorAll('.sres').forEach(function(b){
   b.addEventListener('click',function(){
    sBox.hidden=true; sInp.setAttribute('aria-expanded','false');
    goTo(b.dataset.url);
    sHint.textContent='Found it. Scrolling to your answer now.';
   });
  });
 }
 sBox.hidden=false; sInp.setAttribute('aria-expanded','true');
}
sInp.addEventListener('input',showResults);
sInp.addEventListener('focus',showResults);
document.getElementById('searchForm').addEventListener('submit',function(e){
 e.preventDefault();
 var m=findMatches(sInp.value);
 if(m.length){
  sBox.hidden=true;
  goTo(m[0].url);
  sHint.textContent='Found it: '+m[0].t+' Answer: '+m[0].r+'.';
 } else {
  sHint.textContent='No match for that yet. Try one of these: smiling, teething, rolling over, babbling, crawling, first word, talking, walking.';
 }
});
} /* end search guard */
/* tracker */
if(document.getElementById('dobBtn')){
var TRACK={
 "2 months":{Motor:["Lifts head in tummy time","Moves both arms and legs","Opens hands briefly"],Sensory:["Watches your face","Reacts to loud sounds","Follows a toy with eyes"],Communication:["Coos, makes gurgling sounds","Turns head toward voices","Has different cries for needs"]},
 "4 months":{Motor:["Holds head steady","Pushes up on elbows","Brings hands to mouth"],Sensory:["Looks at hands with interest","Follows moving things","Opens mouth for breast or bottle"],Communication:["Babbles and coos back","Makes sounds when talked to","Chuckles softly"]},
 "6 months":{Motor:["Rolls tummy to back","Sits leaning on hands","Pushes up with straight arms"],Sensory:["Puts things in mouth to explore","Reaches for toys","Closes lips to show full"],Communication:["Laughs out loud","Makes squealing sounds","Blows raspberries"]},
 "9 months":{Motor:["Sits without support","Moves things hand to hand","Uses fingers to rake food"],Sensory:["Watches things fall","Looks for hidden toys","Turns when name is called"],Communication:["Babbles mama, baba sounds","Lifts arms to be picked up","Waves bye bye"]},
 "12 months":{Motor:["Pulls up to stand","Walks holding furniture","Drinks from a held cup"],Sensory:["Puts things in a container","Looks at named pictures","Bangs two things together"],Communication:["Says mama or dada on purpose","Understands no","Copies waving and clapping"]}
};
var ages=Object.keys(TRACK), curAge="6 months", state={};
var caro=document.getElementById('carousel'), tg=document.getElementById('tgroups');
ages.forEach(function(a){
 var b=document.createElement('button'); b.type='button'; b.textContent=a;
 b.setAttribute('aria-pressed', a===curAge?'true':'false');
 b.addEventListener('click',function(){setAge(a);});
 caro.appendChild(b);
});
function renderTracker(){
 var data=TRACK[curAge]; tg.innerHTML='';
 var total=0, done=0;
 Object.keys(data).forEach(function(group){
  var items=data[group];
  var gDone=items.filter(function(it){return state[curAge+'|'+group+'|'+it]}).length;
  total+=items.length; done+=gDone;
  var div=document.createElement('div'); div.className='tgroup';
  var html='<h4>'+group+' <output>'+gDone+' of '+items.length+' seen</output></h4>';
  items.forEach(function(it){
   var isDone=!!state[curAge+'|'+group+'|'+it];
   html+='<button type="button" class="titem'+(isDone?' done':'')+'" data-g="'+group+'" data-it="'+it.replace(/"/g,'&quot;')+'"><span class="box">'+(isDone?'&#10003;':'')+'</span><span class="lbl">'+it+'</span></button>';
  });
  div.innerHTML=html; tg.appendChild(div);
 });
 tg.querySelectorAll('.titem').forEach(function(btn){
  btn.addEventListener('click',function(){
   var k=curAge+'|'+btn.dataset.g+'|'+btn.dataset.it; state[k]=!state[k]; renderTracker();
  });
 });
 document.getElementById('trackSummary').textContent=done+' of '+total+' seen at '+curAge+(total?' ('+Math.round(done/total*100)+'%)':'');
 var cel=document.getElementById('trackCelebrate');
 if(total && done===total){cel.innerHTML='<span class="hearts" aria-hidden="true">&#9829;&#9829;&#9829;</span><strong>All seen at '+curAge+'.</strong> Lovely progress. Take the printable checklist to your next checkup so your pediatrician can see it too.';cel.classList.add('show');}
 else{cel.classList.remove('show');cel.innerHTML='';}
 document.getElementById('trackBar').style.width=(total?Math.round(done/total*100):0)+'%';
 document.getElementById('checklistOut').style.display='none';
}
function setAge(a){
 curAge=a;
 caro.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed', x.textContent===a?'true':'false')});
 renderTracker();
}
renderTracker();
document.getElementById('dobBtn').addEventListener('click',function(){
 var v=document.getElementById('dobInput').value, msg=document.getElementById('dobMsg');
 if(!v){msg.textContent='Pick a birth date first.';return;}
 var dob=new Date(v+'T00:00:00'), now=new Date();
 if(dob>now){msg.textContent='That date is in the future. Check it and try again.';return;}
 var months=(now.getFullYear()-dob.getFullYear())*12+(now.getMonth()-dob.getMonth());
 if(now.getDate()<dob.getDate())months--;
 if(months<0)months=0;
 var weeks=Math.floor((now-dob)/(7*24*60*60*1000));
 var order=['2 months','4 months','6 months','9 months','12 months'], caps=[2,4,6,9,12], pick='12 months';
 for(var i=0;i<caps.length;i++){if(months<=caps[i]){pick=order[i];break;}}
 setAge(pick);
 if(months>=24){msg.textContent='About '+Math.floor(months/12)+' years old ('+weeks+' weeks), past the first year checklists here. Showing 12 months.';}
 else{msg.textContent='About '+months+(months===1?' month':' months')+' old ('+weeks+' weeks). Showing the '+pick+' checklist.';}
 document.getElementById('tgroups').scrollIntoView({behavior:'smooth',block:'center'});
});
document.getElementById('resetBtn').addEventListener('click',function(){state={}; renderTracker();});
document.getElementById('printBtn').addEventListener('click',function(){
 var out=document.getElementById('checklistOut'); var data=TRACK[curAge];
 var lines=['<strong style="font-family:Fraunces,Georgia,serif;font-size:21px;color:var(--berry-deep)">Checklist for '+curAge+': take this to your pediatrician</strong>'];
 Object.keys(data).forEach(function(g){
  lines.push('<div style="margin-top:16px"><span class="label">'+g+'</span><br>'+data[g].map(function(it){return (state[curAge+'|'+g+'|'+it]?'&#9746; Seen: ':'&#9744; Not yet: ')+it}).join('<br>')+'</div>');
 });
 lines.push('<p style="margin-top:16px;color:var(--muted);font-size:13.5px">From whendobabies.com. General information only, not medical advice.</p>');
 out.innerHTML=lines.join(''); out.style.display='block'; out.scrollIntoView({behavior:'smooth',block:'center'});
});
} /* end tracker guard */

/* contact form: placeholder only, no inbox is connected yet */
var cForm=document.getElementById('contactForm');
if(cForm){cForm.addEventListener('submit',function(e){
 e.preventDefault();
 var n=document.getElementById('contactNote');
 if(n){n.hidden=false;n.textContent='Thanks. This form is not connected to an inbox yet, so nothing was sent. Contact details will be added here before whendobabies.com goes live.';}
});}
