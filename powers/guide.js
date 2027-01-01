const entries={"timearmor":{"id":"timearmor","category":"Powers & Forms","title":"Noon Armor","subtitle":"Aevren’s configuration","icon":"☀","description":"Aevren's armor responds continuously to the domain of time. Local noon brings maximum protection and midnight the lightest, fastest configuration. The moving edge of the forearm plates aligns with marks beneath the armor, allowing Aevren to consult local time.","chapter":"arc1-ch1","image":"timearmor.jpg"},"spacearmor":{"id":"spacearmor","category":"Powers & Forms","title":"Altitude Armor","subtitle":"Sorel’s configuration","icon":"△","description":"Sorel's armor responds to the domain of space, changing continuously with elevation: higher elevations bring lighter armor, lower elevations heavier protection.","chapter":"arc1-ch1","image":"spacearmor.jpg"},"aevren-battleaxe":{"id":"aevren-battleaxe","category":"Powers & Forms","title":"Aries","subtitle":"Time Warrior · Monthly battleaxe","icon":"⚔","description":"Aevren's crescent-edged battleaxe, named after the constellation governing its form. Its deep-blue blade shimmers with starlight, with golden lines tracing Aries. Each month brings a different constellation-named weapon.","chapter":"arc1-ch3","image":"aevren-battleaxe.webp"},"aevren-light":{"id":"aevren-light","category":"Powers & Forms","title":"Light Affinity","subtitle":"Time Warrior element","icon":"☀","description":"Aevren's affinity on the first day of the week is Light. His element changes with the day of the week. In Chapter 3 he releases a glare from his axe to interrupt an archer's aim. His light also stimulates the growth of Mote’s living wooden body, allowing his partner to enlarge and protect Tavia.","chapter":"arc1-ch3","image":"aevren-light.jpg"},"sorel-spear":{"id":"sorel-spear","category":"Powers & Forms","title":"Spear Configuration","subtitle":"Space Warrior weapon","icon":"⚔","description":"Sorel's long, leaf-bladed spear is the weapon of his present longitudinal sector. His weapon changes when he enters another sector. He uses its reach and shaft to control the roadside fight.","chapter":"arc1-ch3","image":"sorel-spear.jpg"},"sorel-water":{"id":"sorel-water","category":"Powers & Forms","title":"Water Affinity","subtitle":"Space Warrior element","icon":"≈","description":"Sorel's present latitude band grants Water affinity. His element changes between latitude bands. In Chapter 3 he draws water from a nearby stream and sweeps it toward an attacker.","chapter":"arc1-ch3","image":"sorel-water.jpg"}}
entries["aevren-fire"]={"id":"aevren-fire","category":"Powers & Forms","title":"Fire Affinity","subtitle":"Time Warrior element · Third day","icon":"♨","description":"Aevren's affinity on the third day of the week is Fire. At twilight in Harrowmere, he directs a small flame from his open palm into the oil-soaked cloth of each practice-ground torch. He and Sorel agree not to use flame against one another during their spar.","chapter":"arc1-ch10","image":"../art/encyclopedia/aevren-fire.jpg?v=462953c5"};
entries["aevren-earth"]={"id":"aevren-earth","category":"Powers & Forms","title":"Earth Affinity","subtitle":"Time Warrior element · Seventh day","icon":"◇","description":"Aevren’s affinity on the seventh day of the week is Earth. At midnight beside the Shifting Road, he lowers his palm toward the ground, draws a few grains of soil up against his skin and lets them fall. His constellation battleaxe remains unchanged. Later that morning he gathers loose soil to repair a bank without obstructing its drainage channel.","chapter":"arc1-ch18","image":"../art/encyclopedia/aevren-earth.png"};
entries["aevren-battleaxe"].description+=" In Harrowmere he continues his regular training with Sorel, readjusting to Aries after eleven months of practicing with other weapons.";
const armorPhases = [["Midnight",0,"The lightest, fastest configuration; protection is at its minimum."],["Early",180,"In the hours before dawn, the armor begins to thicken."],["Dawn",360,"Defense and speed are balanced as the sun rises."],["Morning",540,"Broader plates provide strong protection as noon approaches."],["Noon",720,"The heaviest and most protective configuration; speed is at its minimum."],["Afternoon",900,"The armor begins to lighten after noon, while protection remains strong."],["Dusk",1080,"Defense and speed are balanced again as the sun sets."],["Evening",1260,"The plates grow thinner as midnight approaches."]].map(([name,minute,description])=>{
 const id='armor-'+name.toLowerCase(), time=String(minute/60).padStart(2,'0')+':00'
 const d=Math.round(5000*(1+Math.cos(Math.PI*(minute-720)/720)))
 entries[id]={id,category:'Powers & Forms',title:name+' Armor · '+time,phase:true,chapter:'arc1-ch1',image:name==='Noon'?'timearmor.jpg':id+'.webp',description:description+' At '+time+' local solar time: defense '+(d/100).toFixed(2)+'%, speed '+((10000-d)/100).toFixed(2)+'%. The change is continuous; these are illustrative points on the daily cycle.'}
 return {name,minute,id,time}
})
function chooseArmorPhase(minute,id){r.value=minute;update();entry(id)}
function armorSlot(phase,n,total){
 const {id,name,minute,time}=phase
 return '<button class="gem armor-gem" style="'+place(n,total)+'" data-minute="'+minute+'" onclick="chooseArmorPhase('+minute+',&quot;'+id+'&quot;)" aria-label="'+name+' Armor · '+time+'" title="'+name+' · '+time+'"><img src="'+entries[id].image+'" alt=""><span class="phase-label">'+name+'</span></button>'
}
function entry(id){
const e=entries[id],ch=e.chapter.split('ch')[1]
set('chapter','Encyclopedia · '+e.category);$('art').src=e.image;$('art').alt=e.title
set('scene',e.title);set('story',e.description);set('read',(e.phase?'Armor cycle · Chapter ':'First appearance · Chapter ')+ch+' ↗');$('read').href='../#read/'+e.chapter;$('detail').showModal()
}
function point(n,total,radius=39){let a=n/total*Math.PI*2;return [50+radius*Math.sin(a),50-radius*Math.cos(a)]}
function place(n,total,radius){let [x,y]=point(n,total,radius);return 'left:'+x+'%;top:'+y+'%'}
function slot(id,n,total,label){
return '<button class="gem" style="'+place(n,total)+'" onclick="entry(\''+id+'\')" aria-label="'+label+'" title="'+label+'"><img src="'+entries[id].image+'" alt=""></button>'
}
function wheel(type,title,count,id,caption){
const clock=count===24
let dots=''
for(let n=0;n<count;n++){
if(clock&&n%3===0)dots+=armorSlot(armorPhases.find(p=>p.minute===(720+n*60)%1440),n,count)
else if(!clock&&count===7&&n===2)dots+=slot('aevren-fire',n,count,'Day 3 · Fire Affinity')
else if(!clock&&count===7&&n===6)dots+=slot('aevren-earth',n,count,'Day 7 · Earth Affinity')
else if(!clock&&!n)dots+=slot(id,n,count,count===7?'Day 1 · Light Affinity':entries[id].title)
else dots+='<i class="'+(clock?'tick':'empty')+'" style="'+place(n,count)+'" aria-hidden=true></i>'
}
return '<div class="cycle"><small>'+type+'</small><h3>'+title+'</h3><div class="wheel">'+
(clock?'<div id="hand"></div>':'')+dots+'<div class="core">'+(clock?'<strong id="dial"></strong><span>Local time</span>':'<strong>'+ (count===7?'7 days':'Aries')+'</strong><span>'+(count===7?'3 revealed':'Battleaxe')+'</span>')+'</div></div><p>'+caption+'</p></div>'
}
$('wheels').innerHTML=wheel('Daily · 24 hours','Armor',24,'timearmor','Noon above, midnight below. Turn the dial to explore the hours.')+wheel('Weekly · 7 days','Affinity',7,'aevren-light','Light is known for the first day; Fire for the third; Earth for the seventh. Four days remain unrevealed.')+wheel('Annual · 12 Constellations','Weapon',12,'aevren-battleaxe','Aries is the only monthly weapon revealed so far.')
const daily=document.querySelector('.cycle')
$('dialMount').append(daily.querySelector('.wheel'))
daily.remove()
const control=$('dial').parentElement
control.tabIndex=0
control.setAttribute('role','slider')
control.setAttribute('aria-label','Local solar time')
control.setAttribute('aria-valuemin',0)
control.setAttribute('aria-valuemax',1440)
control.onkeydown=e=>{
 const v=+r.value, times={ArrowUp:v+5,ArrowRight:v+5,ArrowLeft:v-5,ArrowDown:v-5,PageUp:v+60,PageDown:v-60,Home:0,End:1440}
 if(!Object.hasOwn(times,e.key))return
 e.preventDefault()
 r.value=(times[e.key]+1440)%1440
 update()
}
// Mote: one continuous 60-year cycle, not five separately closed rings.
const moteRadii=Array.from({length:5},(_,k)=>44-k*8.25)
const motePoint=n=>point(n%12,12,moteRadii[Math.floor(n/12)])
const xy=p=>p.map(v=>v.toFixed(4)).join(' ')
let ringEdges='',ringLinks=''
for(let n=0;n<59;n++){
 const from=motePoint(n),to=motePoint(n+1),r=moteRadii[Math.floor(n/12)]
 if(n%12===11){
  const d='M'+xy(from)+' L'+xy(to)
  ringLinks+='<path class="ring-bridge-halo" d="'+d+'"/><path class="ring-bridge" data-from="'+(n+1)+'" data-to="'+(n+2)+'" d="'+d+'"/>'
 }else ringEdges+='<path class="ring-edge" data-from="'+(n+1)+'" data-to="'+(n+2)+'" d="M'+xy(from)+' A'+r+' '+r+' 0 0 1 '+xy(to)+'"/>'
}
const resetPath='M'+xy(motePoint(59))+' Q46.8 39 46.4 36.6 L40.2 13.4 Q39.4 10.4 '+xy(motePoint(0))
$('rings').innerHTML='<svg class="ring-edges" viewBox="0 0 100 100" aria-hidden="true"><g>'+ringEdges+'</g><path class="ring-return" data-from="60" data-to="1" d="'+resetPath+'"/><g>'+ringLinks+'</g></svg>'
for(let k=0;k<5;k++){
 let circle=document.createElement('div'),radius=moteRadii[k]
 circle.className='orbit';circle.style.inset=(50-radius)+'%';circle.style.setProperty('--dot',(k===4?14:Math.min(12,200/radius))+'%')
 for(let j=0;j<12;j++)if(k||j)circle.innerHTML+='<i aria-hidden="true" data-year="'+(12*k+j+1)+'" style="'+place(j,12,50)+'"></i>'
 $('rings').append(circle)
}
$('rings').insertAdjacentHTML('beforeend','<button class="gem" data-year="1" aria-label="Year 1 · Wood Rat Form" onclick="entry(&quot;rat&quot;)"><img src="mote-wood-rat.webp" alt=""></button><div class="year">Year 1</div>')
let w=$('dialMount').querySelector('.wheel')
function turn(e){
let b=w.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2
if(Math.hypot(x,y)<10)return
r.value=(720+Math.round(Math.atan2(x,-y)*144/Math.PI)*5+1440)%1440;update()
}
w.onpointerdown=e=>{if(e.target.closest('button'))return;w.setPointerCapture(e.pointerId);turn(e)}
w.onpointermove=e=>{if(w.hasPointerCapture(e.pointerId))turn(e)}
function fmt(n,axis){return Math.abs(n)+'°'+(n===0?'':axis===0?n>0?'E':'W':n>0?'N':'S')}
let grid=''
for(let i=-5;i<=5;i++){
let x=360+60*i
grid+='<path d="M'+x+' 0V360"/><text x="'+x+'" y="18">'+fmt(i*30,0)+'</text>'
}
for(let j=-2;j<=2;j++){
let y=180-60*j
grid+='<path d="M0 '+y+'H720"/><text x="25" y="'+(y-6)+'">'+fmt(j*30,1)+'</text>'
}
$('lines').innerHTML=grid
const weapons={7:'sorel-spear'}, affinities={2:'sorel-water'}
function setAxis(axis,v){$(axis).value=v;coord()}
function resetCell(){$('longitude').value=45;$('latitude').value=15;coord()}
function cellInfo(col,row){
 const pair=[weapons[col],affinities[row]]
 $('selected').setAttribute('x',col*60);$('selected').setAttribute('y',row*60)
 $('pair').innerHTML=pair.map((key,i)=>{
 if(!key)return '<div class="unknown"><small>'+(i?'Latitude · Affinity':'Longitude · Weapon')+'</small><h3>Unrevealed</h3><p>'+(i?'Select a latitude in blue to see Water.':'Select a longitude in gold to see the spear.')+'</p></div>'
 const e=entries[key],ch=e.chapter.split('ch')[1]
 return '<div><img src="'+e.image+'" alt=""><small>'+(i?'Latitude · Affinity':'Longitude · Weapon')+'</small><h3>'+e.title+'</h3><p>'+e.description+'</p><a href="../#read/'+e.chapter+'">Chapter '+ch+' ↗</a></div>'
 }).join('')
}
function coord(){
let lon=+$('longitude').value,lat=+$('latitude').value
cellInfo(Math.min(11,Math.floor((lon+180)/30)),Math.min(5,Math.floor((90-lat)/30)));set('east',fmt(lon,0));set('north',fmt(lat,1))
$('cross').setAttribute('transform','translate('+(360+lon*2)+' '+(180-lat*2)+')')
}
for(let k of ['longitude','latitude'])$(k).oninput=coord
let map=$('atlas')
function locate(e){let b=map.getBoundingClientRect();$('longitude').value=360*(e.clientX-b.left)/b.width-180;$('latitude').value=90-180*(e.clientY-b.top)/b.height;coord()}
map.onpointerdown=e=>{map.setPointerCapture(e.pointerId);locate(e)}
map.onpointermove=e=>{if(map.hasPointerCapture(e.pointerId))locate(e)}
coord()
Object.assign(entries,{"mote":{"id":"mote","category":"Characters","title":"Mote","subtitle":"Speaking familiar","icon":"♧","description":"A speaking, shapeshifting companion who travels by choice. His animal form changes with the turning years, not at will. In the present year he is a rat with Wood affinity. He can embody living wood, and Aevren’s light temporarily stimulates his growth, as demonstrated when they defend Tavia in Chapter 3. Witty and fond of provisions, he nevertheless volunteers for dangerous tasks. In Harrowmere he pulls a leather strip through sand between two stationary pebbles. His fee is a piece of dried apple, which he calls “an insultingly small research grant.”","chapter":"arc1-ch1","image":"mote.jpg"},"rat":{"id":"rat","category":"Powers & Forms","title":"Wood Rat Form","subtitle":"Mote · Year 1 · Wood affinity","icon":"♧","description":"Mote’s rat form is small enough to navigate rubble, as seen during Elin’s rescue. In Chapter 3 he reveals his Wood affinity, transforming his body into living wood without changing his animal shape. Aevren’s Light affinity accelerates his growth, temporarily enlarging him to the size of a mastiff. When the light fades, Mote returns to his usual small rat form.","chapter":"arc1-ch1","image":"mote-wood-rat.webp"}})
