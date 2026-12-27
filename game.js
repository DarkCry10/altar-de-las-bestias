/* El Altar de las Bestias · motor digital de prueba v1.1
   Reglas de referencia: Hoja Cerrada de Mazos y Reglas — Modo Asimétrico v3.0. */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const MASK_ROWS=[
 ["I.B.","Doggy",1,3000],["I.B.","Kittens",2,4100],["I.B.","Kitsune",4,4500],["I.B.","Panthera leo",3,5000],
 ["Violet","Doggy",1,6000],["Violet","Kittens",2,6200],["Violet","Kitsune",4,6500],["Violet","Panthera leo",3,6900],
 ["Dolly","Doggy",1,7400],["Dolly","Kittens",2,7800],["Dolly","Kitsune",4,8100],["Dolly","Panthera leo",3,8600],
 ["DCX","Doggy",1,9100],["DCX","Kittens",2,9300],["DCX","Kitsune",4,9900],["DCX","Panthera leo",3,9600]
];
const MASKS=MASK_ROWS.map((r,i)=>({id:"mask-"+(i+1),type:"mask",avatar:r[0],animal:r[1],step:r[2],pwr:r[3],name:r[0]+" · "+r[1],art:"mascaras-"+String(i+1).padStart(2,"0")+".jpg"}));
const SUPPORTS=[
 {id:"fireice",type:"support",group:"atmosphere",name:"FireIce",detail:"+500 PWR a Kitsune; mira una carta aleatoria de J2.",art:"extras-01.jpg"},
 {id:"bloodcherry",type:"support",group:"atmosphere",name:"Blood Cherry",detail:"+500 PWR a Dolly o Panthera leo; anula frenos de Teddy Bear Era Z y Call waiting.",art:"extras-02.jpg"},
 {id:"grassbass",type:"support",group:"atmosphere",name:"Grass Bass",detail:"Reduce en uno el requisito de Pira para Dolly; busca un módulo o Kittens.",art:"extras-03.jpg"},
 {id:"sxw",type:"support",group:"module",name:"Módulo SXW",detail:"Cara B o pago de una carta. Inmunidad frente a °Hunter Común.",art:"extras-04.jpg"},
 {id:"gloomgrass",type:"support",group:"module",name:"Módulo Gloom Grass",detail:"Cada dos turnos propios recupera una máscara del Descarte a la mano.",art:"extras-05.jpg"},
 {id:"adonis",type:"support",group:"module",name:"Módulo Adonis / Neblina",detail:"Permite bajar la próxima máscara boca abajo antes de revelarla.",art:"extras-06.jpg"},
 {id:"tigris",type:"support",group:"special",name:"Panthera tigris",detail:"Reemplaza una Panthera leo; −500 ante Bull o Nemean Skin.",art:"extras-07.jpg"},
 {id:"falsehunter",type:"support",group:"special",name:"Falso Cazador",detail:"Expulsa Little Mouse/Teddy Bear o libera una máscara secuestrada por Hunter Común.",art:"extras-08.jpg"},
 {id:"peluche",type:"support",group:"special",name:"Peluche Leo",detail:"Cara A: intercepta un secuestro o Castigo Completo de Hunter contra I.B.",art:"extras-09.jpg"},
 {id:"cow",type:"support",group:"special",name:"Cow / Gatita Mala",detail:"Acoplada a Kittens: +800 ante Bull o Little Mouse y anula la atadura Cow.",art:"extras-10.jpg"}
];
const MOLD_BLUEPRINTS=[
 {family:"Hunter",variant:"Común",name:"°Hunter · Común",copies:3,pwr:7900,duration:3,special:"hunter",arts:[1,2,3]},
 {family:"Hunter",variant:"Locked Door",name:"°Hunter · Locked Door",copies:1,pwr:8200,duration:2,special:"locked",arts:[4]},
 {family:"Hunter",variant:"Captivity",name:"°Hunter · Captivity",copies:1,pwr:8400,duration:3,special:"captivity",arts:[5]},
 {family:"Hunter",variant:"shaking GLASS",name:"°Hunter · shaking GLASS",copies:1,pwr:8000,duration:1,special:"glass",arts:[6]},
 {family:"Bull",variant:"Mas/AG",name:"°Bull · Mas/AG",copies:2,pwr:8800,duration:1,special:"bull",arts:[7,8]},
 {family:"Bull",variant:"Bull",name:"°Bull · Bull",copies:1,pwr:8900,duration:1,special:"bullcow",arts:[9]},
 {family:"Bull",variant:"Savage",name:"°Bull · Savage",copies:1,pwr:9200,duration:1,special:"savage",arts:[10]},
 {family:"Bear",variant:"Taste like bear",name:"°Bear · Taste like bear",copies:2,pwr:9000,duration:null,special:"deshielo",arts:[11,12]},
 {family:"Bear",variant:"Your Eromenos",name:"°Bear · Your Eromenos",copies:1,pwr:9000,duration:null,special:"freeze",arts:[13]},
 {family:"Bear",variant:"Taste like beer",name:"°Bear · Taste like beer",copies:1,pwr:8900,duration:2,special:"beer",arts:[14]},
 {family:"Teddy Bear",variant:"Era Z / Lover sober",name:"°Teddy Bear · Era Z",copies:2,pwr:3400,duration:2,special:"eraZ",arts:[15,16]},
 {family:"Teddy Bear",variant:"Chubby, I'm Fuzzy",name:"°Teddy Bear · Chubby",copies:1,pwr:3900,duration:2,special:"chubby",arts:[17]},
 {family:"Teddy Bear",variant:"Golden Cage",name:"°Teddy Bear · Golden Cage",copies:1,pwr:4200,duration:3,special:"cage",arts:[18]},
 {family:"Teddy Bear",variant:"The Knife",name:"°Teddy Bear · The Knife",copies:1,pwr:3600,duration:1,special:"knife",arts:[19]},
 {family:"Nemean Skin",variant:"Lock the Latch",name:"°Nemean Skin · Lock the Latch",copies:1,pwr:10000,duration:1,special:"nemean",arts:[20]},
 {family:"Little Mouse",variant:"Miau Miau",name:"°Little Mouse · Miau Miau",copies:2,pwr:2800,duration:1,special:"mouse",arts:[21,22]},
 {family:"Little Mouse",variant:"KITTY KITTY",name:"°Little Mouse · KITTY KITTY",copies:1,pwr:3200,duration:1,special:"kitty",arts:[23]},
 {family:"Young Wolf",variant:"Before Six / In the Ocaso",name:"°Young Wolf · Before Six",copies:2,pwr:6000,duration:2,special:"before",arts:[24,25]},
 {family:"Young Wolf",variant:"Tie in the mirror",name:"°Young Wolf · Tie in the mirror",copies:1,pwr:6100,duration:2,special:"tie",arts:[26]},
 {family:"Young Wolf",variant:"Call waiting",name:"°Young Wolf · Call waiting",copies:1,pwr:6300,duration:1,special:"call",arts:[27]},
 {family:"Young Wolf",variant:"Burn the heaven",name:"°Young Wolf · Burn the heaven",copies:1,pwr:7100,duration:1,special:"burn",arts:[28]}
];
const MODIFIERS=[
 {id:"daddy",type:"modifier",name:"[Daddy]",pwr:400,detail:"+400 PWR a Bull, Bear, Nemean o Hunter.",art:"extras-11.jpg"},
 {id:"silverfox",type:"modifier",name:"[Silver Fox]",pwr:400,detail:"+400 PWR a Bull, Bear, Nemean o Hunter y +1 turno.",art:"extras-12.jpg"}
];
function buildMolds(){let a=[];MOLD_BLUEPRINTS.forEach(bp=>bp.arts.forEach(n=>a.push({id:"mold-"+n,type:"mold",family:bp.family,variant:bp.variant,name:bp.name,pwr:bp.pwr,duration:bp.duration,special:bp.special,art:"moldes-"+String(n).padStart(2,"0")+".jpg",fledOnce:false,hunterBlockRound:null,hunterBlockUsed:false,_disposed:false})));return a.concat(MODIFIERS.map(x=>Object.assign({},x)));}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function artUrl(n){return window.CARD_ART&&window.CARD_ART[n]||"";}
function clone(x){return JSON.parse(JSON.stringify(x));}
function take(deck,hand){while(deck.length&&hand.length<5)hand.push(deck.pop());}
function drawOne(deck,hand){if(deck.length&&hand.length<5)hand.push(deck.pop());}
function createDecks(){return {j1:shuffle(MASKS.filter(x=>x.id!=="mask-1").map(clone).concat(SUPPORTS.map(clone))),j2:shuffle(buildMolds())};}
function newState(mode,piraLimit){
 const decks=createDecks();const s={
 mode:mode||"cpu",round:1,phase:"j1",stage:1,activeMask:clone(MASKS[0]),ladderHistory:[],
 j1Deck:decks.j1,j1Hand:[],j1Discard:[],j1Pira:[],j1Captured:[],j1Reclusion:null,lockedCard:null,
 j2Deck:decks.j2,j2Hand:[],j2Discard:[],j2Active:[],chassis:"A",deshielo:0,resets:0,coldLaw:0,collapses:0,
 luckyOpen:true,burnUsed:false,piraLimit:piraLimit===10?10:8,nemeanReturns:0,doubleCollapseSafeguardUsed:false,cortafuegosUsed:false,recycleJ1NextRecovery:false,atmosphere:null,module:null,extras:[],pelucheLeo:false,pelucheDisabled:false,cowAttached:false,tigris:false,tigrisEnteredRound:null,
 unlocked:{"I.B.":true,"Violet":false,"Dolly":false,"DCX":false},contactHunterTeddy:false,contactBullKnife:false,
 blockTurns:0,blockCreatedRound:0,lockedCreatedRound:0,lockedRemaining:0,reclusionCreatedRound:0,
 tasteBeerTurns:0,tasteBeerCreatedRound:0,freeze:false,slowClock:false,tieMirror:false,waitTurns:0,waitCreatedRound:0,
 hunger:false,hungerNeeds:0,maskPlays:0,maskPlaysAllowed:1,supportPlayed:false,mirrorUsed:false,j2Played:false,
 selectedJ1:null,selectedJ2:null,selectedMod:null,bonusAdvance:false,doubleCollapsePending:false,pendingSeal:false,
 turnHadMold:false,knifeTrigger:false,gloomTicks:0,gloomgrass:false,forceDolly:false,goldenCage:false,adonisPending:false,maskHidden:false,pendingFalseHunter:null,falseHunterFailed:false,nextTurnBonusAdvance:false,relinquishedAltar:false,violetDrawBlocked:false,doggyLockPendingRound:null,unlocksDeferredUntil:0,j2MulliganUsed:false,forceAvatar:null,kittensBlockedUntil:0,
 log:[],victory:null,savedAt:null
 };
 for(let i=0;i<4&&s.j1Deck.length;i++)s.j1Hand.push(s.j1Deck.pop());take(s.j2Deck,s.j2Hand);
 s.log.push({round:1,text:"La partida comienza. I.B. · Doggy ocupa el Altar; Chasis Kitsune en Cara A."});return s;
}
function loadState(){try{const x=localStorage.getItem("darkcry-altar-save");return x?JSON.parse(x):null;}catch(e){return null;}}
let state=loadState()||newState("cpu");
function saveState(){try{state.savedAt=new Date().toISOString();localStorage.setItem("darkcry-altar-save",JSON.stringify(state));}catch(e){}}
function log(t){state.log.unshift({round:state.round,text:t});state.log=state.log.slice(0,90);}
function removeCard(a,id){const i=a.findIndex(x=>x.id===id);return i<0?null:a.splice(i,1)[0];}
function sendDiscard(c){if(c)state.j1Discard.push(c);}
function sendPira(c,why){if(!c)return;state.j1Pira.push(c);log((c.name||c.avatar+" · "+c.animal)+" va a Pira"+(why?" · "+why:"")+".");piraCheck();}
function sendMoldDiscard(c){if(!c)return;state.j2Active=state.j2Active.filter(x=>x.id!==c.id);state.j2Discard.push(c);}
function findSupport(id){return SUPPORTS.find(x=>x.id===id)||null;}
function unlocks(){
 if(state.j1Pira.length>=1||state.contactHunterTeddy)state.unlocked.Violet=true;
 const threshold=state.atmosphere==="grassbass"?1:2;
 if(state.j1Pira.length>=threshold||state.contactBullKnife||state.atmosphere==="bloodcherry")state.unlocked.Dolly=true;
 if(state.chassis==="B")state.unlocked.DCX=true;
}
function win(side,title,description){if(state.victory)return;state.victory={side,title,description};log("VICTORIA "+side+": "+title+".");}
function checkDoggyLock(){
 const locked=new Set(state.j1Pira.filter(x=>x.type==="mask").map(x=>x.id));
 state.j1Captured.forEach(x=>locked.add(x.card.id));
 if(["mask-1","mask-5","mask-9","mask-13"].every(x=>locked.has(x))&&!state.victory)win("J2","Muerte Súbita","Las cuatro copias Doggy están en Pira o secuestradas.");
}
function piraCheck(){
 unlocks();
 if(state.j1Pira.length>=8&&!state.victory)win("J2","Colapso por Pira","El Altar acumuló ocho cartas en la Pira.");
 if(state.j1Captured.length>=3&&!state.victory)win("J2","Captura Triple","J2 mantiene tres o más máscaras secuestradas simultáneamente.");
 checkDoggyLock();
}
function currentPwr(){
 const m=state.activeMask;if(!m)return 0;let n=m.pwr;
 if(state.atmosphere==="fireice"&&m.animal==="Kitsune")n+=500;
 if(state.atmosphere==="bloodcherry"&&(m.avatar==="Dolly"||m.animal==="Panthera leo"))n+=500;
 if(state.cowAttached&&m.animal==="Kittens"){} 
 return n;
}
function maskVsMoldPwr(m){
 let n=currentPwr();
 if(state.cowAttached&&state.activeMask&&state.activeMask.animal==="Kittens"&&(m.family==="Bull"||m.family==="Little Mouse"))n+=800;
 if(state.tigris&&state.activeMask&&state.activeMask.animal==="Panthera leo"&&(m.family==="Bull"||m.family==="Nemean Skin"))n-=500;
 return n;
}
function moldPwr(m){
 let n=m.pwr+(m.modifier?400:0);
 if(state.atmosphere==="bloodcherry"&&m.special==="savage")n+=500;
 return n;
}
function flipB(reason){if(state.chassis==="B")return;state.chassis="B";state.unlocked.DCX=true;log("Chasis Kitsune: Cara B activada"+(reason?" · "+reason:"")+".");}
function resetLadder(reason){
 const old=state.stage;if(state.activeMask){sendDiscard(state.activeMask);state.activeMask=null;}
 if(old>=2)state.resets++;state.ladderHistory=[];state.stage=0;state.pendingSeal=false;state.maskPlays=0;state.maskPlaysAllowed=1;
 const recycled=state.j1Discard.splice(0);state.j1Deck=shuffle(state.j1Deck.concat(recycled));
 log("La progresión se reinicia"+(reason?" · "+reason:"")+". El Descarte recuperable vuelve al mazo de J1.");
 if(state.resets>=3)win("J2","Tres reinicios","El Altar alcanzó tres reinicios desde el peldaño 2 o superior.");
}
function defeatMask(reason,opts){
 opts=opts||{};const m=state.activeMask;if(!m)return;
 if(m.avatar==="Violet"&&!opts.hunter&&!opts.noVioletDraw){drawOne(state.j1Deck,state.j1Hand);log("Violet roba una carta antes de abandonar el Altar.");}
 if(opts.capture){
  state.j1Captured.push({card:m,remaining:3,createdRound:state.round,source:opts.source||"Hunter"});
  state.activeMask=null;state.stage=0;state.ladderHistory=[];state.pendingSeal=false;
  if(state.resets<3)state.resets++;
  log(m.name+" queda secuestrada en Jaula. "+reason);piraCheck();return;
 }
 if(opts.pira)sendPira(m,reason);else sendDiscard(m);
 const old=state.stage;state.activeMask=null;state.stage=0;state.ladderHistory=[];state.pendingSeal=false;state.maskPlays=0;
 if(old>=2)state.resets++;
 const rec=state.j1Discard.splice(0);state.j1Deck=shuffle(state.j1Deck.concat(rec));
 log("La máscara cae: "+reason+". La escalera vuelve a Doggy.");
 if(state.resets>=3)win("J2","Tres reinicios","El Altar alcanzó tres reinicios.");piraCheck();
}
function backstep(reason){
 if(!state.activeMask)return;
 const old=state.activeMask,oldStage=state.stage;sendDiscard(old);state.pendingSeal=false;
 if(oldStage<=1){state.activeMask=null;state.stage=0;state.ladderHistory=[];log("Deshielo: "+reason+". I.B. · Doggy retrocede al inicio sin Pira.");return;}
 const previous=state.ladderHistory.pop();state.stage=oldStage-1;
 if(previous){removeCard(state.j1Discard,previous.id);state.activeMask=previous;}else{state.activeMask=null;state.stage=0;state.ladderHistory=[];}
 log("Deshielo: "+reason+". El Altar retrocede un peldaño sin Pira.");
}
function drawTopToPira(n,why){for(let i=0;i<n;i++){const c=state.j1Deck.pop();if(!c)break;sendPira(c,why);}piraCheck();}
function freeCaptures(source){
 const released=state.j1Captured.splice(0);released.forEach(x=>sendDiscard(x.card));
 if(released.length)log(source+" libera "+released.length+" máscara(s), sin Cold Law.");piraCheck();
}
function addMould(m,modifier){
 if(modifier){m.modifier=modifier;removeCard(state.j2Hand,modifier.id);if(modifier.id==="silverfox"&&m.duration!==null)m.duration++;}
 m.enteredRound=state.round;m.remaining=m.duration;state.j2Active.push(m);state.turnHadMold=true;
 if(m.family==="Hunter"||m.family==="Teddy Bear")state.contactHunterTeddy=true;
 if(m.family==="Bull"||m.special==="knife"||m.special==="burn")state.contactBullKnife=true;
 if(m.family==="Bull"||m.family==="Little Mouse")state.knifeTrigger=true;
 unlocks();
}
function applyHunter(m){
 const mask=state.activeMask;if(!mask)return false;
 if(m.special==="hunter"&&state.module==="sxw"){sendMoldDiscard(m);log("Módulo SXW neutraliza el secuestro, el Castigo Completo y el bloqueo de °Hunter Común.");return true;}
 if(mask.avatar==="I.B."&&m.special==="hunter"){
  if(state.pelucheLeo&&state.chassis==="A"){
   state.pelucheLeo=false;state.extras=state.extras.filter(x=>x!=="peluche");sendPira(findSupport("peluche"),"intercepción Hunter");
   sendMoldDiscard(m);log("Peluche Leo intercepta el Castigo Completo; I.B. permanece en el Altar.");return true;
  }
  defeatMask("Hunter Común: secuestro, dos cartas quemadas y bloqueo de dos turnos.",{capture:true,hunter:true,source:"Hunter Común"});
  drawTopToPira(2,"Castigo Completo de Hunter");state.blockTurns=2;state.blockCreatedRound=state.round;return true;
 }
 if(mask.avatar==="Violet"&&m.special==="hunter"){
  defeatMask("Hunter Común secuestra a Violet sin quemar cartas.",{capture:true,hunter:true,source:"Hunter Común"});return true;
 }
 return false;
}
function applySpecialMouldBase(m){
 const mask=state.activeMask;if(!mask)return false;
 if(m.special==="glass"){
  if(mask.avatar==="I.B."&&mask.animal==="Kitsune"){sendMoldDiscard(m);log("Rostro Visible: shaking GLASS es neutro frente a I.B. · Kitsune.");return true;}
  if(mask.avatar==="DCX"&&mask.animal==="Kitsune"&&state.chassis==="B"){
   defeatMask("Espejo Acústico X*: DCX Kitsune va a Pira y el Chasis colapsa a Cara A.",{pira:true,noVioletDraw:true});
   state.chassis="A";state.collapses++;state.deshielo=0;if(state.collapses>=2)state.doubleCollapsePending=true;sendMoldDiscard(m);return true;
  }
 }
 if(m.special==="nemean"){
  if(mask.avatar==="I.B."&&mask.animal==="Panthera leo"&&state.chassis==="A"&&state.luckyOpen&&!state.burnUsed){
   sendMoldDiscard(m);win("J1","Ucronía LuckyCharm","Sostener el Peluche neutraliza Lock the Latch frente a I.B. · Panthera leo.");return true;
  }
  if(mask.avatar==="DCX"&&mask.animal==="Panthera leo"&&state.chassis==="B"){
   defeatMask("Paradoja Maestra X*: DCX Panthera leo es destruida por Nemean Skin.",{pira:true,noVioletDraw:true});
   state.chassis="A";state.collapses++;state.deshielo=0;if(state.collapses>=2)state.doubleCollapsePending=true;sendMoldDiscard(m);return true;
  }
  if(state.j1Hand.length){
   const i=Math.floor(Math.random()*state.j1Hand.length);
   state.j1Reclusion={card:state.j1Hand.splice(i,1)[0],remaining:2,createdRound:state.round};
   state.reclusionCreatedRound=state.round;log("Nemean Skin activa Reclusión del Santuario sobre una carta de J1.");
  }
 }
 if(m.special==="hunter"&&applyHunter(m))return true;
 if(m.special==="locked"){
  state.lockedRemaining=2;state.lockedCreatedRound=state.round;state.blockTurns=2;state.blockCreatedRound=state.round;
  if(state.j1Hand.length){const i=Math.floor(Math.random()*state.j1Hand.length);state.lockedCard=state.j1Hand.splice(i,1)[0];}
  log("Locked Door: efecto Al Revelarse. Bloquea dos turnos y retiene una carta Bajo Llave aunque pierda PWR.");
 }
 if(m.special==="captivity"){
  if((mask.avatar==="Dolly"||mask.avatar==="DCX")&&mask.animal==="Panthera leo"){
   sendMoldDiscard(m);state.hunger=true;state.hungerNeeds=1;log(mask.name+" rompe Captivity desde dentro. Hambre intacta: debe resolver un molde adicional.");return true;
  }
  if(mask.step<=3&&(mask.avatar==="I.B."||mask.avatar==="Violet"||mask.avatar==="Dolly")){
   defeatMask("Captivity captura la máscara en La Jaula.",{capture:true,hunter:true,source:"Captivity"});return true;
  }
 }
 if(m.special==="deshielo"){
  if(mask.avatar==="Violet"||mask.avatar==="Dolly"){defeatMask("Taste like bear anula automáticamente a "+mask.avatar+".");return true;}
  if(mask.avatar==="I.B."){backstep("Taste like bear");return true;}
  if(mask.avatar==="DCX"){state.deshielo=Math.min(2,state.deshielo+1);log("Taste like bear acumula Deshielo "+state.deshielo+"/2 contra DCX.");if(state.deshielo>=2){defeatMask("Segundo Deshielo colapsa el Cortafuegos.",{noVioletDraw:true});state.chassis="A";state.collapses++;state.deshielo=0;if(state.collapses>=2)state.doubleCollapsePending=true;}return true;}
 }
 if(m.special==="freeze"){
  state.freeze=true;log("Your Eromenos congela los relojes mientras permanezca activo.");
  if(mask.avatar==="I.B."||mask.avatar==="Violet"){defeatMask("Freeze the Clock frena a "+mask.avatar+".");return true;}
 }
 if(m.special==="beer"&&mask.avatar==="I.B."&&mask.animal==="Panthera leo"&&state.chassis==="A"&&!state.burnUsed){log("Taste like beer conserva el empate protector de I.B. · Panthera leo; su ventana de dos turnos se gestiona en la capa v3.0.");}
 if(m.special==="eraZ"&&mask.avatar==="I.B."&&mask.animal==="Doggy"&&state.atmosphere!=="bloodcherry")log("Anhedonia: Era Z frena a I.B. · Doggy.");
 if(m.special==="chubby"&&mask.avatar==="Violet"){state.forceDolly=true;log("Guerra interna: en la próxima Fase de Altar J1 debe transmutar a Dolly o quemar una carta.");}
 if(m.special==="cage"){state.goldenCage=true;log("Golden Cage impide Falso Cazador y bloquea la entrada de Dolly.");}
 if(m.special==="knife"&&state.knifeTrigger){
  if(mask.avatar==="I.B."&&state.pelucheLeo){state.pelucheLeo=false;state.extras=state.extras.filter(x=>x!=="peluche");sendPira(findSupport("peluche"),"The Knife");log("The Knife destruye Peluche Leo; I.B. permanece en el Altar.");return true;}
  if(mask.avatar==="Violet"||mask.avatar==="Dolly"){defeatMask("The Knife destruye la máscara ignorando PWR.",{pira:true});return true;}
 }
 if((m.special==="mouse"||m.special==="kitty")&&mask.animal==="Kittens"){
  sendMoldDiscard(m);log(mask.name+" captura Little Mouse; J1 abre un avance adicional.");state.maskPlaysAllowed=2;
  if(mask.avatar==="Dolly"||mask.avatar==="DCX")log("130–155 BPM activado: doble avance en esta Fase de Altar.");return true;
 }
 if(m.special==="before"||m.special==="tie"||m.special==="call"){
  if(mask.avatar==="DCX"){state.j2Active=state.j2Active.filter(x=>x.id!==m.id);state.j2Hand.push(m);log("DCX repele Young Wolf: el molde huye a la mano de J2.");return true;}
  if(m.special==="before"){state.slowClock=true;log("Slow the Clock activo: máximo una carta por jugador y contadores retrasados.");}
  if(m.special==="tie"){state.tieMirror=true;log("Tie in the mirror impide voltear el Chasis y bloquea shaking GLASS mientras esté activo.");}
  if(m.special==="call"){state.waitTurns=1;state.waitCreatedRound=state.round;log("Call waiting coloca un contador de espera.");}
 }
 if(m.special==="burn"){
  state.burnUsed=true;state.luckyOpen=false;state.contactBullKnife=true;
  if(mask.avatar==="I.B."&&mask.animal==="Panthera leo"){
   defeatMask("Burn the heaven destruye I.B. · Panthera leo ignorando PWR.",{pira:true,noVioletDraw:true});
   if(state.pelucheLeo){state.pelucheLeo=false;sendPira(findSupport("peluche"),"Burn the heaven");}
  }
  flipB("Burn the heaven");unlocks();
  const hi=state.j2Deck.findIndex(x=>x.family==="Hunter");
  if(hi>=0){state.j2Hand.push(state.j2Deck.splice(hi,1)[0]);log("Burn the heaven permite buscar un Hunter del mazo de J2.");}
  return !state.activeMask;
 }
 return false;
}
function compareMold(m){
 const beforeHunger=state.hunger;
 if(applySpecialMould(m)){if(beforeHunger&&state.hungerNeeds>0&&state.activeMask){state.hungerNeeds--;if(!state.hungerNeeds)state.hunger=false;}return;}
 const mp=maskVsMoldPwr(m),ep=moldPwr(m);
 if(mp>ep){sendMoldDiscard(m);log((state.activeMask?state.activeMask.name:"La máscara")+" vence a "+m.name+" ("+mp+" vs. "+ep+" PWR).");if(beforeHunger){state.hungerNeeds=Math.max(0,state.hungerNeeds-1);if(!state.hungerNeeds)state.hunger=false;}}
 else if(mp===ep)log("Empate neutro: "+state.activeMask.name+" y "+m.name+" permanecen ("+mp+" PWR).");
 else{log(m.name+" supera a "+state.activeMask.name+" ("+ep+" vs. "+mp+" PWR).");defeatMask("Choque perdido contra "+m.name+".");}
}
function playSupport(card){
 if(state.supportPlayed){alert("Ya jugaste un soporte en esta Fase de Altar.");return;}
 if(state.slowClock&&state.maskPlays>0){alert("Slow the Clock limita a una carta por jugador.");return;}
 if(card.group==="atmosphere"){
  if(state.atmosphere){const old=findSupport(state.atmosphere);if(old)sendDiscard(old);}
  state.atmosphere=card.id;
  if(card.id==="fireice"&&state.j2Hand.length){const peek=state.j2Hand[Math.floor(Math.random()*state.j2Hand.length)];log("FireIce revela en secreto una carta de J2: "+peek.name+".");}
  if(card.id==="grassbass"){const i=state.j1Deck.findIndex(x=>(x.type==="support"&&x.group==="module")||(x.type==="mask"&&x.animal==="Kittens"));if(i>=0){const c=state.j1Deck.splice(i,1)[0];state.j1Hand.push(c);log("Grass Bass busca "+c.name+" y la añade a la mano.");}}
  log(card.name+" sustituye la atmósfera activa.");
 }else if(card.group==="module"){
  if(state.module){const old=findSupport(state.module);if(old)sendDiscard(old);}
  if(card.id==="sxw"&&state.chassis!=="B"){const costIndex=state.j1Hand.findIndex(x=>x.id!==card.id);if(costIndex<0){alert("SXW necesita Cara B o una carta distinta como coste.");return;}sendPira(state.j1Hand.splice(costIndex,1)[0],"coste de SXW");}
  state.module=card.id;state.gloomgrass=card.id==="gloomgrass";log(card.name+" queda equipado. Solo hay un módulo activo.");
 }else{
  if(card.id==="peluche"){if(state.chassis!=="A"){alert("Peluche Leo solo funciona con Cara A.");return;}state.pelucheLeo=true;state.extras.push(card.id);log("Peluche Leo protege la ruta LuckyCharm.");}
  else if(card.id==="cow"){state.cowAttached=true;state.extras.push(card.id);log("Cow / Gatita Mala queda preparada para Kittens.");}
  else if(card.id==="tigris"){if(!state.activeMask||state.activeMask.animal!=="Panthera leo"){alert("Panthera tigris solo puede reemplazar una Panthera leo activa.");return;}state.tigris=true;state.extras.push(card.id);log("Panthera leo adopta la variante Panthera tigris.");}
  else if(card.id==="falsehunter"){
   const prey=state.j2Active.find(x=>x.family==="Little Mouse"||x.family==="Teddy Bear");
   if(prey){sendMoldDiscard(prey);log("Falso Cazador expulsa "+prey.name+".");}
   else if(state.j1Captured.length&&state.j2Active.some(x=>x.special==="hunter"))freeCaptures("Falso Cazador");
   else if(state.j2Active.some(x=>x.special==="captivity"||x.special==="locked")){state.blockTurns=1;state.blockCreatedRound=state.round;if(state.j1Hand.length)sendPira(state.j1Hand.pop(),"Falso Cazador fallido");log("Falso Cazador falla: bloqueo de un turno y una carta a Pira.");}
   else log("Falso Cazador no encontró una trampa que expulsar.");
  }
 }
 state.supportPlayed=true;removeCard(state.j1Hand,card.id);state.selectedJ1=null;unlocks();piraCheck();
}
function playMask(card){
 if(state.blockTurns>0||state.lockedRemaining>0){alert("La evolución está bloqueada.");return;}
 if(state.slowClock&&state.supportPlayed){alert("Slow the Clock limita a una carta por jugador.");return;}
 if(!state.unlocked[card.avatar]){alert(card.avatar+" aún no está desbloqueado.");return;}
 if(state.goldenCage&&card.avatar==="Dolly"){alert("Golden Cage bloquea a Dolly mientras esté activo.");return;}
 if(state.forceDolly&&card.avatar!=="Dolly"){alert("Guerra interna exige una máscara Dolly.");return;}
 if(card.avatar==="DCX"&&state.chassis!=="B"){alert("DCX requiere el Chasis Cara B.");return;}
 if(card.step!==state.stage+1){alert("La siguiente carta debe ser del peldaño "+(state.stage+1)+".");return;}
 if(state.maskPlays>=state.maskPlaysAllowed){alert("Ya jugaste el máximo de máscaras de este turno.");return;}
 if(state.activeMask){state.ladderHistory.push(state.activeMask);sendDiscard(state.activeMask);}
 removeCard(state.j1Hand,card.id);state.activeMask=card;state.stage=card.step;state.maskPlays++;state.selectedJ1=null;
 if(state.forceDolly)state.forceDolly=false;
 state.pendingSeal=card.step===4;log("J1 despliega "+card.name+" ("+card.pwr+" PWR).");
 if(card.animal==="Kittens"){
  const mouse=state.j2Active.find(x=>x.special==="mouse"||x.special==="kitty");
  if(mouse){sendMoldDiscard(mouse);state.maskPlaysAllowed=2;log(card.name+" captura Little Mouse: se abre un avance adicional.");if(card.avatar==="Dolly"||card.avatar==="DCX")log("130–155 BPM activado: doble avance en esta Fase de Altar.");}
 }
 if(state.pendingSeal)log("Sello Kitsune desplegado. J1 debe sobrevivir la respuesta de J2 para ganar.");
 unlocks();
}
function playJ1Selected(){if(state.phase!=="j1"||state.victory)return;const c=state.j1Hand.find(x=>x.id===state.selectedJ1);if(!c)return;if(c.type==="mask")playMask(c);else if(c.type==="support")playSupport(c);render();}
function j1Espera(){
 if(state.phase!=="j1"||state.mirrorUsed||!state.j1Hand.length){alert("Espera en el Espejo solo puede usarse una vez por turno y necesita una carta.");return;}
 const c=removeCard(state.j1Hand,state.selectedJ1)||state.j1Hand.shift();sendDiscard(c);if(state.j1Hand.length<5)take(state.j1Deck,state.j1Hand);state.mirrorUsed=true;log("Espera en el Espejo: J1 descarta una carta y roba una.");state.selectedJ1=null;render();
}
function apagarLlanto(){if(state.phase!=="j1"||state.chassis!=="A"||state.j1Hand.length<2){alert("Apagar el Llanto requiere Cara A y dos cartas en la mano.");return;}sendPira(state.j1Hand.pop(),"Apagar el Llanto");sendPira(state.j1Hand.pop(),"Apagar el Llanto");flipB("Apagar el Llanto");piraCheck();render();}
function activateChassis(){if(state.phase!=="j1"||state.chassis!=="A")return;if(state.tieMirror){alert("Tie in the mirror impide activar Cara B.");return;}if(state.j1Pira.length<3&&!state.burnUsed){alert("Necesitas tres cartas en Pira o haber resuelto Burn the heaven.");return;}flipB("umbral de Pira");render();}
function huidaFisica(){
 if(state.phase!=="j1"||state.lockedRemaining<=0){alert("No hay un bloqueo de Locked Door que pueda romperse.");return;}
 const payment=state.j1Hand.find(x=>x.id===state.selectedJ1);
 if(!payment){alert("Selecciona una carta de tu mano para pagar la Huida Física.");return;}
 removeCard(state.j1Hand,payment.id);sendPira(payment,"Huida Física");
 state.lockedRemaining=0;state.blockTurns=0;
 if(state.lockedCard){if(state.j1Hand.length<5)state.j1Hand.push(state.lockedCard);else state.j1Deck.push(state.lockedCard);state.lockedCard=null;}drawOne(state.j2Deck,state.j2Hand);
 log("Huida Física rompe Locked Door: la carta Bajo Llave vuelve a la mano y J2 roba una carta.");
 state.selectedJ1=null;piraCheck();render();
}
function reconcile(){if(!state.doubleCollapsePending||state.j1Hand.length<2){alert("Reconciliar requiere un Colapso doble pendiente y dos cartas en la mano.");return;}sendPira(state.j1Hand.pop(),"Reconciliación");sendPira(state.j1Hand.pop(),"Reconciliación");state.doubleCollapsePending=false;state.collapses=0;state.stage=1;state.activeMask=clone(MASKS[0]);state.pendingSeal=false;log("J1 paga la reconciliación: el Cortafuegos vuelve a I.B. y se evita el segundo colapso.");render();}
function isHunterModAllowed(mod,m){return !mod||(["Bull","Bear","Nemean Skin","Hunter"].includes(m.family));}
function playJ2Selected(){
 if(state.phase!=="j2"||state.j2Played||state.victory)return;
 const m=state.j2Hand.find(x=>x.id===state.selectedJ2);if(!m||m.type!=="mold"){alert("Selecciona un molde del Mundo Externo.");return;}
 const mod=state.selectedMod?state.j2Hand.find(x=>x.id===state.selectedMod):null;
 if(mod&&!isHunterModAllowed(mod,m)){alert("[Daddy] y [Silver Fox] solo pueden acoplarse a Bull, Bear, Nemean o Hunter.");return;}
 removeCard(state.j2Hand,m.id);addMould(m,mod||null);state.selectedJ2=null;state.selectedMod=null;state.j2Played=true;log("J2 juega "+m.name+(mod?" con "+mod.name:"")+".");compareMold(m);finishJ2();
}
function aiChoose(){
 const mask=state.activeMask;let a=state.j2Hand.filter(x=>x.type==="mold");
 if(!a.length)return null;
 function score(m){let s=m.pwr/100;if(mask){
  if(m.special==="nemean"&&mask.avatar==="I.B."&&mask.animal==="Panthera leo"&&state.chassis==="A"&&state.luckyOpen&&!state.burnUsed)s+=500;
  if(m.special==="glass"&&mask.avatar==="DCX"&&mask.animal==="Kitsune"&&state.chassis==="B")s+=400;
  if(m.special==="hunter"&&mask.avatar==="I.B.")s+=350;if(m.special==="hunter"&&mask.avatar==="Violet")s+=220;
  if(m.special==="deshielo"&&(mask.avatar==="Violet"||mask.avatar==="Dolly"||mask.avatar==="DCX"))s+=300;
  if(m.special==="captivity"&&mask.animal==="Panthera leo"&&(mask.avatar==="Dolly"||mask.avatar==="DCX"))s-=120;
  if((m.special==="mouse"||m.special==="kitty")&&mask.animal==="Kittens")s+=260;
  if(m.special==="burn"&&mask.avatar==="I.B."&&mask.animal==="Panthera leo")s+=460;
 }return s;}
 a.sort((x,y)=>score(y)-score(x));const m=a[0];const mod=state.j2Hand.find(x=>x.type==="modifier"&&isHunterModAllowed(x,m));return {m,mod};
}
function cpuTurn(){if(state.phase!=="j2"||state.victory)return;take(state.j2Deck,state.j2Hand);const c=aiChoose();if(c){removeCard(state.j2Hand,c.m.id);addMould(c.m,c.mod||null);state.j2Played=true;log("La IA juega "+c.m.name+(c.mod?" con "+c.mod.name:"")+".");compareMold(c.m);}else log("La IA no tiene un molde jugable y pasa el choque.");finishJ2();}
function tickJ1Timers(){
 if(state.freeze)return;
 if(state.blockTurns>0&&state.blockCreatedRound<state.round)state.blockTurns--;
 if(state.lockedRemaining>0&&state.lockedCreatedRound<state.round){
  state.lockedRemaining--;if(state.lockedRemaining<=0&&state.lockedCard){if(state.j1Hand.length<5)state.j1Hand.push(state.lockedCard);else state.j1Deck.push(state.lockedCard);state.lockedCard=null;log("Locked Door libera la carta Bajo Llave.");}
 }
 if(state.j1Reclusion&&state.reclusionCreatedRound<state.round){state.j1Reclusion.remaining--;if(state.j1Reclusion.remaining<=0){state.j1Deck.push(state.j1Reclusion.card);state.j1Reclusion=null;shuffle(state.j1Deck);log("La carta recluida vuelve al mazo y se baraja.");}}
 if(state.tasteBeerTurns>0&&state.tasteBeerCreatedRound<state.round){state.tasteBeerTurns--;if(state.tasteBeerTurns===0&&state.activeMask&&state.activeMask.avatar==="I.B."&&state.chassis==="A"&&!state.burnUsed)win("J1","Ucronía LuckyCharm","I.B. resistió los dos turnos de Taste like beer con Cara A y LuckyCharm abierto.");}
 if(state.waitTurns>0&&state.waitCreatedRound<state.round&&state.j2Active.some(x=>x.special==="call")){
  const call=state.j2Active.find(x=>x.special==="call");
  if(state.atmosphere==="bloodcherry"){if(call)sendMoldDiscard(call);log("Blood Cherry anula Call waiting.");}
  else{for(let i=0;i<2&&state.j1Hand.length;i++)sendPira(state.j1Hand.pop(),"Call waiting");state.blockTurns=1;state.blockCreatedRound=state.round;if(call)sendMoldDiscard(call);log("Call waiting se resuelve: dos cartas de mano a Pira y un turno de freno.");}
  state.waitTurns=0;
 }
 if(state.forceDolly&&!state.unlocked.Dolly&&state.j1Hand.length)sendPira(state.j1Hand.pop(),"Guerra interna");
}
function finishJ1(){
 if(state.phase!=="j1"||state.victory)return;
 if(state.doubleCollapsePending){win("J2","Doble Colapso de Cortafuegos","J1 dejó pasar la ventana de reconciliación tras el segundo colapso.");render();return;}
 tickJ1Timers();if(state.victory){render();return;}
 state.phase="j2";state.selectedJ1=null;state.selectedJ2=null;state.selectedMod=null;state.j2Played=false;
 log("Termina la Fase de Altar. El Mundo Externo prepara su respuesta.");render();
 if(state.mode==="cpu")setTimeout(cpuTurn,500);
}
function finishJ2(){
 if(state.victory){render();return;}
 if(state.j2Active.some(x=>x.special==="deshielo")&&state.activeMask&&state.activeMask.avatar==="DCX"&&!state.freeze){
  state.deshielo=Math.min(2,state.deshielo+1);log("Taste like bear mantiene presión: Deshielo "+state.deshielo+"/2.");
  if(state.deshielo>=2){defeatMask("Segundo Deshielo colapsa el Cortafuegos.",{noVioletDraw:true});state.chassis="A";state.collapses++;state.deshielo=0;if(state.collapses>=2)state.doubleCollapsePending=true;}
 }
 if(state.j1Captured.length&&!state.freeze){
  state.j1Captured.forEach(x=>{if(x.createdRound<state.round)x.remaining--;});
  const freed=state.j1Captured.filter(x=>x.remaining<=0);
  state.j1Captured=state.j1Captured.filter(x=>x.remaining>0);
  freed.forEach(x=>{sendDiscard(x.card);state.coldLaw++;log(x.card.name+" se libera al Descarte: Cold Law +1.");});
 }
 state.j2Active.slice().forEach(m=>{
  if(m.special==="nemean"||m.special==="mouse"||m.special==="kitty"||m.special==="call"){
   if(m.enteredRound<state.round){
    if(m.special==="nemean"){sendMoldDiscard(m);state.j2Deck.push(m);shuffle(state.j2Deck);log("Retorno Perpetuo: Nemean Skin vuelve al mazo de J2 y se baraja.");}
    else if(m.special==="mouse"||m.special==="kitty"){log(m.name+" sobrevivió sin ser capturado; J2 roba una carta si hay espacio.");take(state.j2Deck,state.j2Hand);sendMoldDiscard(m);}
   }
  }else if(m.remaining!==null&&m.remaining!==undefined&&!state.freeze){
   m.remaining--;if(m.remaining<=0)sendMoldDiscard(m);
  }
 });
 state.freeze=state.j2Active.some(x=>x.special==="freeze");
 state.slowClock=state.j2Active.some(x=>x.special==="before");
 state.tieMirror=state.j2Active.some(x=>x.special==="tie");
 state.goldenCage=state.j2Active.some(x=>x.special==="cage");
 if(state.pendingSeal&&state.activeMask&&state.stage===4&&!state.hunger&&!state.victory)win("J1","Altar Completo","El Sello Kitsune sobrevivió intacto la ventana de respuesta del Mundo Externo.");
 if(!state.victory&&state.j2Deck.length===0&&state.j2Hand.length===0&&state.j2Active.length===0)win("J1","Resistencia","J2 agotó mazo y mano sin moldes activos ni retorno pendiente.");
 piraCheck();if(state.victory){render();return;}
 if(state.round>=12){const j1=state.stage>=2&&state.j1Pira.length<=4&&state.resets<=1;win(j1?"J1":"J2","Desempate · Ronda 12",j1?"J1 conserva Kittens o superior, Pira ≤4 y Reinicios ≤1.":"J1 no cumple los requisitos de desempate de la ronda 12.");render();return;}
 state.round++;state.phase="j1";state.supportPlayed=false;state.maskPlays=0;state.maskPlaysAllowed=1;state.mirrorUsed=false;state.j2Played=false;state.selectedJ1=null;state.selectedJ2=null;state.selectedMod=null;state.turnHadMold=false;
 take(state.j1Deck,state.j1Hand);take(state.j2Deck,state.j2Hand);log("Comienza la ronda "+state.round+". El Altar repone su mano hasta cinco cartas.");render();
}

/* ===== CAPA DE CONFORMIDAD CON LA HOJA CERRADA v3.0 ===== */
function ensureV3State(s){
 const d={piraLimit:8,nemeanReturns:0,doubleCollapseSafeguardUsed:false,cortafuegosUsed:false,recycleJ1NextRecovery:false,pelucheDisabled:false,tigrisEnteredRound:null,adonisPending:false,maskHidden:false,pendingFalseHunter:null,falseHunterFailed:false,nextTurnBonusAdvance:false,relinquishedAltar:false,violetDrawBlocked:false,doggyLockPendingRound:null,unlocksDeferredUntil:0,j2MulliganUsed:false,gloomTicks:0,forceAvatar:null,kittensBlockedUntil:0};
 Object.keys(d).forEach(k=>{if(s[k]===undefined)s[k]=d[k];});if(s.piraLimit!==10)s.piraLimit=8;
 if(!Array.isArray(s.j2Discard))s.j2Discard=[];
 s.j2Active.forEach(m=>{if(m.fledOnce===undefined)m.fledOnce=false;if(m._disposed===undefined)m._disposed=false;});
 return s;
}
ensureV3State(state);
function unlocks(){
 if(state.round>=state.unlocksDeferredUntil){
  if(state.j1Pira.length>=1||state.contactHunterTeddy)state.unlocked.Violet=true;
  const threshold=state.atmosphere==="grassbass"?1:2;
  if(state.j1Pira.length>=threshold||state.contactBullKnife||state.atmosphere==="bloodcherry")state.unlocked.Dolly=true;
 }
 if(state.chassis==="B")state.unlocked.DCX=true;
}
function checkDoggyLock(){
 const ids=["mask-1","mask-5","mask-9","mask-13"],locked=new Set(state.j1Pira.filter(x=>x.type==="mask").map(x=>x.id));
 state.j1Captured.forEach(x=>locked.add(x.card.id));
 const n=ids.filter(x=>locked.has(x)).length;
 if(n===4){state.doggyLockPendingRound=null;if(!state.victory)win("J2","Muerte Súbita","Las cuatro máscaras Doggy están en Pira o secuestradas.");return;}
 if(n===3&&state.j1Reclusion&&ids.includes(state.j1Reclusion.card.id)){if(state.doggyLockPendingRound===null)state.doggyLockPendingRound=state.round+1;}
 else state.doggyLockPendingRound=null;
}
function piraCheck(){
 unlocks();
 if(state.j1Pira.length>=state.piraLimit&&!state.victory)win("J2","Colapso por Cold Law","El Altar alcanzó el umbral de "+state.piraLimit+" cartas en Pira.");
 if(state.j1Captured.length>=3&&!state.victory)win("J2","Captura Triple","J2 mantiene tres o más máscaras secuestradas simultáneamente.");
 checkDoggyLock();
}
function currentPwr(){
 const m=state.activeMask;if(!m)return 0;let n=m.pwr;
 if(state.atmosphere==="fireice"&&m.animal==="Kitsune")n+=500;
 if(state.atmosphere==="bloodcherry"&&(m.avatar==="Dolly"||m.animal==="Panthera leo"))n+=500;
 return n;
}
function maskVsMoldPwr(m){
 let n=currentPwr();
 if(state.cowAttached&&state.activeMask&&state.activeMask.animal==="Kittens"&&(m.family==="Bull"||m.family==="Little Mouse"))n+=800;
 if(state.tigris&&state.activeMask&&state.activeMask.animal==="Panthera leo"&&(state.activeMask.avatar==="Violet"||state.activeMask.avatar==="Dolly")&&(m.family==="Bull"||m.family==="Nemean Skin"))n-=500;
 return n;
}
function moldPwr(m){
 let n=m.pwr+(m.modifier?400:0);
 if(state.atmosphere==="bloodcherry"&&m.special==="savage")n+=500;
 if(state.atmosphere==="fireice"&&m.special==="glass")n+=500;
 return n;
}
function releaseLockedCard(){
 if(!state.lockedCard)return;
 if(state.j1Hand.length<5)state.j1Hand.push(state.lockedCard);else state.j1Deck.push(state.lockedCard);
 state.lockedCard=null;
}
function returnNemean(m){
 if(!m||m._disposed)return;
 state.j2Active=state.j2Active.filter(x=>x!==m);m._disposed=true;
 const remaining=state.j2Deck.length+state.j2Hand.length+state.j2Active.length;
 if(state.nemeanReturns<2&&remaining>0){
  state.nemeanReturns++;m._disposed=false;state.j2Deck.push(m);shuffle(state.j2Deck);
  log("Retorno Perpetuo: Nemean Skin vuelve al mazo de J2 ("+state.nemeanReturns+"/2 retornos).");
 }else{state.j2Discard.push(m);log("Nemean Skin alcanza el tope anti-bucle y pasa al Descarte Finito de J2.");}
}
function sendMoldDiscard(c){
 if(!c)return;
 if(c.special==="nemean"){returnNemean(c);return;}
 if(c._disposed)return;
 state.j2Active=state.j2Active.filter(x=>x!==c);c._disposed=true;state.j2Discard.push(c);
}
function fleeYoungWolf(m,reason){
 if(!m||m._disposed)return false;
 state.j2Active=state.j2Active.filter(x=>x!==m);
 if(m.special==="call")state.waitTurns=0;if(m.special==="before")state.slowClock=false;if(m.special==="tie")state.tieMirror=false;
 if(!m.fledOnce){m.fledOnce=true;m._disposed=false;state.j2Hand.push(m);log(m.name+" huye a la mano de J2"+(reason?" · "+reason:"")+"; conserva su única huida.");}
 else{m._disposed=true;state.j2Discard.push(m);log(m.name+" ya había huido y pasa al Descarte Finito.");}
 return true;
}
function fleeActiveYoungWolves(reason){
 state.j2Active.filter(x=>["before","tie","call"].includes(x.special)).slice().forEach(x=>fleeYoungWolf(x,reason));
}
function freeOneHunterCapture(){
 const i=state.j1Captured.findIndex(x=>x.source==="Hunter Común");if(i<0)return false;
 const x=state.j1Captured.splice(i,1)[0];sendDiscard(x.card);log("Falso Cazador libera una máscara secuestrada por °Hunter Común.");piraCheck();return true;
}
function releaseReclusionByBattle(){
 if(!state.j1Reclusion)return;
 state.j1Deck.push(state.j1Reclusion.card);shuffle(state.j1Deck);state.j1Reclusion=null;
 log("La victoria de J1 en el choque libera la carta de Reclusión y la devuelve al mazo.");
}
function clearMaskAttachments(m){
 if(m&&m.animal==="Kittens"&&state.cowAttached){state.cowAttached=false;state.extras=state.extras.filter(x=>x!=="cow");sendDiscard(findSupport("cow"));log("Cow acompaña a Kittens al Descarte.");}
 if(m&&m.animal==="Panthera leo"&&state.tigris){state.tigris=false;state.tigrisEnteredRound=null;state.extras=state.extras.filter(x=>x!=="tigris");sendDiscard(findSupport("tigris"));log("Panthera tigris vuelve al Descarte al dejar el campo.");}
}
function defeatMask(reason,opts){
 opts=opts||{};const m=state.activeMask;if(!m)return;const old=state.stage;
 if(m.avatar==="Violet"&&!opts.hunter&&!opts.noVioletDraw&&!state.violetDrawBlocked){drawOne(state.j1Deck,state.j1Hand);log("Violet roba 1 carta por una derrota ante un molde no-Hunter.");}
 clearMaskAttachments(m);
 if(opts.capture){
  state.j1Captured.push({card:m,remaining:3+(state.slowClock?1:0),createdRound:state.round,source:opts.source||"Hunter"});
  state.activeMask=null;state.stage=0;state.ladderHistory=[];state.pendingSeal=false;state.maskPlays=0;state.maskHidden=false;
  if(old>=2)state.resets++;
  state.recycleJ1NextRecovery=true;
  log(m.name+" queda secuestrada en Jaula. "+reason+" El Descarte se reciclará en la próxima Fase de Recuperación.");
  if(state.resets>=3&&!state.victory)win("J2","Tres reinicios","El Altar alcanzó tres reinicios desde el Paso 2 o superior.");
  piraCheck();return;
 }
 if(opts.pira)sendPira(m,reason);else sendDiscard(m);
 state.activeMask=null;state.stage=0;state.ladderHistory=[];state.pendingSeal=false;state.maskPlays=0;state.maskHidden=false;
 if(old>=2)state.resets++;
 state.recycleJ1NextRecovery=true;
 log("La máscara cae: "+reason+". La escalera vuelve a Doggy; el Descarte recuperable se reciclará en la próxima Fase de Recuperación.");
 if(state.resets>=3&&!state.victory)win("J2","Tres reinicios","El Altar alcanzó tres reinicios desde el Paso 2 o superior.");
 piraCheck();
}
function resetLadder(reason){
 const old=state.stage;if(state.activeMask){clearMaskAttachments(state.activeMask);sendDiscard(state.activeMask);state.activeMask=null;}
 if(old>=2)state.resets++;state.ladderHistory=[];state.stage=0;state.pendingSeal=false;state.maskPlays=0;state.maskPlaysAllowed=1;state.maskHidden=false;
 state.recycleJ1NextRecovery=true;log("La progresión se reinicia"+(reason?" · "+reason:"")+". El Descarte se reciclará en la próxima Fase de Recuperación.");
 if(state.resets>=3&&!state.victory)win("J2","Tres reinicios","El Altar alcanzó tres reinicios desde el Paso 2 o superior.");
}
function tryHandFirewall(m){
 const mask=state.activeMask;
 if(!mask||mask.avatar!=="I.B."||state.cortafuegosUsed||!m||!["hunter","locked","captivity"].includes(m.special))return false;
 const dcx=state.j1Hand.find(x=>x.type==="mask"&&x.avatar==="DCX");if(!dcx||!state.j1Hand.length)return false;
 const choices=state.j1Hand.map((x,i)=>(i+1)+". "+x.name).join("\n");
 let yes=true;if(typeof window!=="undefined"&&typeof window.confirm==="function")yes=window.confirm("DCX Cortafuegos: ¿mostrar "+dcx.name+" y pagar exactamente una carta a Pira para anular "+m.name+"?");
 if(!yes)return false;
 let answer=String(state.j1Hand.indexOf(dcx)+1);
 if(typeof window!=="undefined"&&typeof window.prompt==="function"){const p=window.prompt("Elige la carta que pagarás a Pira:\n"+choices,answer);if(p===null)return false;answer=p;}
 const idx=Number.parseInt(answer,10)-1;if(!Number.isInteger(idx)||idx<0||idx>=state.j1Hand.length)return false;
 const cost=state.j1Hand[idx];state.cortafuegosUsed=true;removeCard(state.j1Hand,cost.id);
 if(cost===dcx)state.unlocksDeferredUntil=Math.max(state.unlocksDeferredUntil,state.round+1);
 sendPira(cost,"coste exacto de DCX Cortafuegos en mano");
 log("DCX Cortafuegos desde la mano anula el castigo Hunter: empate neutro, sin secuestro, bloqueo ni Castigo Completo.");state.selectedJ1=null;return true;
}
function applyHunter(m){
 const mask=state.activeMask;if(!mask)return false;
 if(tryHandFirewall(m))return true;
 if(mask.avatar==="I.B."&&state.tasteBeerTurns>0&&m.special==="hunter"){sendMoldDiscard(m);log("Taste like beer protege a I.B. de Hunter Común durante su ventana.");return true;}
 if(m.special==="hunter"&&state.module==="sxw"){sendMoldDiscard(m);log("Módulo SXW neutraliza el secuestro, el Castigo Completo y el bloqueo de °Hunter Común.");return true;}
 if(mask.avatar==="I.B."&&m.special==="hunter"){
  if(state.pelucheLeo&&state.chassis==="A"){state.pelucheLeo=false;state.extras=state.extras.filter(x=>x!=="peluche");sendPira(findSupport("peluche"),"intercepción Hunter");sendMoldDiscard(m);log("Peluche Leo intercepta el Castigo Completo; I.B. permanece.");return true;}
  defeatMask("Hunter Común: secuestro, dos cartas quemadas y bloqueo de dos turnos.",{capture:true,hunter:true,source:"Hunter Común"});
  drawTopToPira(2,"Castigo Completo de Hunter");state.blockTurns=2;state.blockCreatedRound=state.round;return true;
 }
 if(mask.avatar==="Violet"&&m.special==="hunter"){defeatMask("Hunter Común secuestra a Violet sin quemar cartas.",{capture:true,hunter:true,source:"Hunter Común"});return true;}
 return false;
}
function resolveFalseHunter(success){
 const card=state.pendingFalseHunter;if(!card)return;
 if(success){
  const prey=state.j2Active.find(x=>x.family==="Little Mouse"||x.family==="Teddy Bear");if(prey){sendMoldDiscard(prey);log("Falso Cazador expulsa "+prey.name+".");}
  freeOneHunterCapture();log("Falso Cazador se resuelve sin contra-trampa.");
 }else{
  state.blockTurns=1;state.blockCreatedRound=state.round;if(state.j1Hand.length)sendPira(state.j1Hand.pop(),"Falso Cazador fallido");
  log("Captivity/Locked Door responde a Falso Cazador: bloqueo de 1 turno y una carta a Pira.");
 }
 sendDiscard(card);state.pendingFalseHunter=null;state.falseHunterFailed=false;piraCheck();
}
function applySpecialMould(m){
 const mask=state.activeMask;if(!mask)return false;
 if(state.pendingFalseHunter&&(m.special==="locked"||m.special==="captivity"))resolveFalseHunter(false);
 if((m.special==="locked"||m.special==="captivity")&&mask.avatar==="I.B."&&tryHandFirewall(m))return true;
 if(m.special==="locked"){
  state.lockedRemaining=2;state.lockedCreatedRound=state.round;state.blockTurns=2;state.blockCreatedRound=state.round;
  if(mask.step!==4&&state.j1Hand.length){const i=Math.floor(Math.random()*state.j1Hand.length);state.lockedCard=state.j1Hand.splice(i,1)[0];}
  log("Locked Door bloquea dos turnos y retiene una carta"+(mask.step===4?" (sin retención en el sello final)":"")+" aunque pierda por PWR.");return false;
 }
 if(m.special==="captivity"){
  if(mask.avatar==="Dolly"&&mask.animal==="Kitsune"&&state.atmosphere==="bloodcherry"&&currentPwr()>moldPwr(m)){sendMoldDiscard(m);log("Blood Cherry permite a Dolly · Kitsune vencer Captivity por PWR, sin Hambre intacta.");return true;}
  if((mask.avatar==="Dolly"||mask.avatar==="DCX")&&mask.animal==="Panthera leo"){sendMoldDiscard(m);state.hunger=true;state.hungerNeeds=1;log(mask.name+" rompe Captivity: Hambre intacta, debe resolver un molde adicional.");return true;}
 }
 if(state.tigris&&state.tigrisEnteredRound===state.round&&(m.special==="hunter"||m.special==="knife")){
  const nemeanInHand=state.j2Hand.find(x=>x.special==="nemean");
  let reduceProtection=false;
  if(nemeanInHand){
   reduceProtection=state.mode==="cpu"||state.mode==="sim"||(typeof window!=="undefined"&&window.confirm("Nemean Skin en mano: ¿revelarla sin gastarla para reducir en 1 turno la protección de despliegue de Panthera tigris?"));
  }
  if(!reduceProtection){sendMoldDiscard(m);log("Panthera tigris no puede ser interceptada por Hunter Común ni The Knife durante su despliegue.");return true;}
  log("Nemean Skin se revela desde la mano sin gastarse: reduce en 1 turno la protección de despliegue de Panthera tigris.");
 }
 if(m.special==="glass"&&state.tieMirror){sendMoldDiscard(m);log("Tie in the mirror bloquea shaking GLASS.");return true;}
 if(["before","tie","call"].includes(m.special)&&mask.avatar==="DCX"){fleeYoungWolf(m,"exposición ante DCX");return true;}
 if(m.special==="knife"&&state.knifeTrigger){
   if(mask.avatar==="I.B."){
   if(state.pelucheLeo){state.pelucheLeo=false;state.extras=state.extras.filter(x=>x!=="peluche");sendPira(findSupport("peluche"),"The Knife");log("The Knife destruye Peluche Leo; I.B. permanece.");}
   else defeatMask("The Knife ignora PWR y destruye I.B. al Descarte reciclable.");
   return true;
  }
  if(mask.avatar==="Violet"||mask.avatar==="Dolly"){defeatMask("The Knife ignora PWR y destruye la máscara activa.");return true;}
 }
 if(m.special==="burn"){
  state.burnUsed=true;state.luckyOpen=false;state.pelucheDisabled=true;
  const inHand=removeCard(state.j1Hand,"peluche");if(inHand)sendPira(inHand,"Burn the heaven clausura Peluche Leo");
  if(state.pelucheLeo){state.pelucheLeo=false;state.extras=state.extras.filter(x=>x!=="peluche");sendPira(findSupport("peluche"),"Burn the heaven clausura Peluche Leo");}
 }
 if(m.special==="nemean"){
  const hunters=state.j2Active.filter(x=>x.family==="Hunter");hunters.forEach(x=>sendMoldDiscard(x));
  if(hunters.length){freeCaptures("Nemean Skin");state.blockTurns=0;state.lockedRemaining=0;releaseLockedCard();log("Fuego amigo de Nemean Skin expulsa Hunter y libera sus máscaras secuestradas.");}
  if(mask.avatar==="I.B."&&mask.animal==="Panthera leo"&&state.chassis==="A"&&state.luckyOpen&&!state.burnUsed){sendMoldDiscard(m);win("J1","Ucronía LuckyCharm","I.B. · Panthera leo sostiene LuckyCharm ante Lock the Latch.");return true;}
  if(state.j1Reclusion){const hand=state.j1Hand.slice();state.j1Hand.length=0;const out=applySpecialMouldBase(m);state.j1Hand=hand;return out;}
 }
 if(m.special==="deshielo"&&mask.avatar==="DCX"){
  if(moldPwr(m)>currentPwr()){defeatMask("Taste like bear con modificador supera a DCX por PWR.",{noVioletDraw:true});return true;}
  log("DCX supera Taste like bear; el Deshielo se contará al cierre de Fase 4.");return true;
 }
 if(m.special==="beer"&&mask.avatar==="I.B."&&mask.animal==="Panthera leo"&&state.chassis==="A"&&!state.burnUsed){
  state.tasteBeerTurns=2;state.tasteBeerCreatedRound=state.round;log("Taste like beer crea un empate protector LuckyCharm de dos turnos.");return true;
 }
 const out=applySpecialMouldBase(m);
 if(m.special==="call"&&state.waitTurns>0&&state.slowClock){state.waitTurns++;m.remaining=(m.remaining||1)+1;log("Slow the clock añade un turno a Call waiting.");}
 if((m.special==="mouse"||m.special==="kitty")&&mask.animal==="Kittens")state.nextTurnBonusAdvance=true;
 return out;
}
function compareMold(m){
 const hungry=state.hunger;
 if(applySpecialMould(m)){if(hungry&&state.hungerNeeds>0&&state.activeMask){state.hungerNeeds--;if(!state.hungerNeeds)state.hunger=false;}return;}
 if(!state.activeMask){log(m.name+" entra al campo sin comparación porque el Altar está vacío.");return;}
 const ours=maskVsMoldPwr(m),enemy=moldPwr(m);
 if(ours>enemy){sendMoldDiscard(m);releaseReclusionByBattle();log((state.activeMask?state.activeMask.name:"La máscara")+" vence a "+m.name+" ("+ours+" vs. "+enemy+" PWR).");if(hungry){state.hungerNeeds=Math.max(0,state.hungerNeeds-1);if(!state.hungerNeeds)state.hunger=false;}}
 else if(ours===enemy)log("Empate neutro: "+state.activeMask.name+" y "+m.name+" permanecen ("+ours+" PWR).");
 else{
  if(m.special==="bullcow"&&state.activeMask.avatar==="Dolly"&&state.chassis==="A"&&state.module!=="sxw")state.forceAvatar="I.B.";
  if(m.special==="bullcow"&&state.activeMask.animal==="Kittens"&&state.activeMask.avatar==="DCX"&&!state.cowAttached)state.kittensBlockedUntil=state.round+1;
  log(m.name+" supera a "+state.activeMask.name+" ("+enemy+" vs. "+ours+" PWR).");defeatMask("Choque perdido contra "+m.name+".");
  if(m.special==="nemean")sendMoldDiscard(m);
 }
}
function addMould(m,modifier){
 if(modifier){m.modifier=modifier;removeCard(state.j2Hand,modifier.id);if(modifier.id==="silverfox"&&m.duration!==null)m.duration++;}
 m._disposed=false;
 if(m.special==="tie"&&(state.chassis==="B"||state.j2Active.some(x=>["Bull","Bear","Nemean Skin"].includes(x.family)))){fleeYoungWolf(m,"Cara B o coloso ya activo");return;}
 if(["Bull","Bear","Nemean Skin"].includes(m.family))fleeActiveYoungWolves("entrada de un coloso");
 if(state.slowClock&&m.special==="hunter")m.duration++;if(state.slowClock&&m.special==="captivity")m.duration++;
 m.enteredRound=state.round;m.remaining=m.duration;
 if(m.special==="before"){m.hunterBlockRound=state.round+1;m.hunterBlockUsed=false;}
 state.j2Active.push(m);state.turnHadMold=true;
 if(m.family==="Hunter"||m.family==="Teddy Bear")state.contactHunterTeddy=true;
 if(m.family==="Bull"||m.special==="knife"||m.special==="burn")state.contactBullKnife=true;
 if(m.family==="Bull"||m.family==="Little Mouse")state.knifeTrigger=true;
 if(m.special==="savage")state.violetDrawBlocked=true;unlocks();
}
function playSupport(card){
 if(state.supportPlayed){alert("Ya jugaste un soporte en esta Fase de Altar.");return;}
 if(state.slowClock&&state.maskPlays>0){alert("Slow the Clock limita a una carta por jugador en su turno.");return;}
 if(card.group==="atmosphere"){
  if(state.atmosphere){const old=findSupport(state.atmosphere);if(old)sendDiscard(old);}state.atmosphere=card.id;
  if(card.id==="fireice"&&state.j2Hand.length){const peek=state.j2Hand[Math.floor(Math.random()*state.j2Hand.length)];log("FireIce revela en secreto una carta de J2: "+peek.name+".");}
  if(card.id==="grassbass"){const i=state.j1Deck.findIndex(x=>(x.type==="support"&&x.group==="module")||(x.type==="mask"&&x.animal==="Kittens"));if(i>=0&&state.j1Hand.length<5){const c=state.j1Deck.splice(i,1)[0];state.j1Hand.push(c);log("Grass Bass busca "+c.name+" y la añade a la mano.");}}
  if(card.id==="bloodcherry"){state.j2Active.filter(x=>x.special==="call").slice().forEach(x=>sendMoldDiscard(x));state.waitTurns=0;}
  log(card.name+" sustituye la atmósfera activa.");
 }else if(card.group==="module"){
  if(state.chassis!=="B"){
   if(!state.activeMask||state.activeMask.avatar!=="Dolly"){alert("Los módulos requieren Cara B o una Dolly activa para pre-equipar.");return;}
   const i=state.j1Hand.findIndex(x=>x.id!==card.id);if(i<0){alert("Pre-equipar un módulo con Dolly requiere descartar una carta adicional.");return;}
   sendDiscard(state.j1Hand.splice(i,1)[0]);log("Dolly pre-equipa el módulo descartando una carta.");
  }
  if(state.module){const old=findSupport(state.module);if(old)sendDiscard(old);}
  state.module=card.id;state.gloomgrass=card.id==="gloomgrass";state.gloomTicks=0;state.adonisPending=card.id==="adonis";log(card.name+" queda equipado.");
 }else{
  if(card.id==="peluche"){if(state.chassis!=="A"||state.pelucheDisabled){alert("Peluche Leo solo funciona con Cara A y antes de Burn the heaven.");return;}state.pelucheLeo=true;state.extras.push(card.id);log("Peluche Leo queda preparado para interceptar Hunter contra I.B.");}
  else if(card.id==="cow"){if(!state.activeMask||state.activeMask.animal!=="Kittens"){alert("Cow solo puede acoplarse a Kittens activa.");return;}if(state.cowAttached){alert("Cow ya está acoplada.");return;}state.cowAttached=true;state.extras.push(card.id);log("Cow / Gatita Mala queda acoplada a Kittens.");}
  else if(card.id==="tigris"){if(!state.activeMask||state.activeMask.animal!=="Panthera leo"){alert("Panthera tigris solo reemplaza una Panthera leo activa.");return;}if(state.tigris){alert("Panthera tigris ya está aplicada.");return;}state.tigris=true;state.tigrisEnteredRound=state.round;state.extras.push(card.id);log("Panthera leo adopta Panthera tigris.");}
  else if(card.id==="falsehunter"){if(state.goldenCage){alert("Falso Cazador no es jugable mientras Golden Cage esté activo.");return;}state.pendingFalseHunter=card;state.falseHunterFailed=false;log("Falso Cazador queda pendiente de la respuesta de J2.");}
 }
 state.supportPlayed=true;removeCard(state.j1Hand,card.id);state.selectedJ1=null;unlocks();piraCheck();
}
function playMask(card){
 if(state.blockTurns>0||state.lockedRemaining>0){alert("La evolución está bloqueada.");return;}
 if(state.slowClock&&state.supportPlayed){alert("Slow the Clock limita a una carta por jugador en su turno.");return;}
 if(!state.unlocked[card.avatar]){alert(card.avatar+" aún no está desbloqueado.");return;}
 if(state.goldenCage&&card.avatar==="Dolly"){alert("Golden Cage bloquea a Dolly mientras esté activo.");return;}
 if(state.forceDolly&&card.avatar!=="Dolly"){alert("Guerra interna exige transmutar a Dolly o pagar una carta a Pira al cierre.");return;}
 if(state.forceAvatar&&card.step===1&&card.avatar!==state.forceAvatar){alert("La siguiente apertura debe ser "+state.forceAvatar+" por la atadura Bull.");return;}
 if(card.avatar==="DCX"&&state.chassis!=="B"){alert("DCX requiere el Chasis Cara B.");return;}
 if(card.step===3&&card.animal==="Panthera leo"&&state.kittensBlockedUntil>=state.round){alert("La atadura Bull bloquea el avance al Paso 3 durante este turno.");return;}
 if(card.step!==state.stage+1){alert("La siguiente carta debe ser del peldaño "+(state.stage+1)+".");return;}
 if(state.maskPlays>=state.maskPlaysAllowed){alert("Ya jugaste el máximo de máscaras de este turno.");return;}
 if(state.activeMask){clearMaskAttachments(state.activeMask);state.ladderHistory.push(state.activeMask);sendDiscard(state.activeMask);}
 removeCard(state.j1Hand,card.id);state.activeMask=card;state.stage=card.step;state.maskPlays++;state.selectedJ1=null;
 if(state.forceDolly)state.forceDolly=false;if(state.forceAvatar&&card.step===1&&card.avatar===state.forceAvatar)state.forceAvatar=null;
 state.pendingSeal=card.step===4;
 if(state.module==="adonis"&&state.adonisPending){state.maskHidden=true;state.adonisPending=false;log("Efecto Neblina: la máscara queda boca abajo hasta la declaración de molde o pase de J2.");}
 else state.maskHidden=false;
 log("J1 despliega "+(state.maskHidden?"una máscara oculta":card.name)+" (peldaño "+card.step+").");
 if(card.avatar==="DCX")fleeActiveYoungWolves("entrada de DCX");
 if(card.animal==="Kittens"){
  const mouse=state.j2Active.find(x=>x.special==="mouse"||x.special==="kitty");
  if(mouse){sendMoldDiscard(mouse);state.maskPlaysAllowed=2;
   if(mouse.special==="kitty"){const guard=state.j2Active.find(x=>x.special==="cage"||x.family==="Teddy Bear");if(guard){sendMoldDiscard(guard);state.goldenCage=false;log("Profanación del hogar: KITTY KITTY anula "+guard.name+".");}}
   log(card.name+" captura Little Mouse y obtiene un avance gratis.");if(card.avatar==="Dolly"||card.avatar==="DCX")log("130–155 BPM: se permite encadenar dos peldaños.");
  }
 }
 unlocks();
}
function activateChassis(){
 if(state.phase!=="j1"||state.chassis!=="A")return;
 if(state.tieMirror){alert("Tie in the mirror impide activar Cara B.");return;}
 if(state.tasteBeerTurns>0){alert("Taste like beer impide voltear Cara A a Cara B.");return;}
 if(state.j1Pira.length<3&&!state.burnUsed){alert("Necesitas tres cartas en Pira o haber resuelto Burn the heaven.");return;}
 flipB("umbral de Pira");render();
}
function reconcile(){
 const safeguard=!!state.doubleCollapsePending;
 if(state.phase!=="j1"||state.j1Hand.length<2||(!safeguard&&state.chassis!=="B")){alert("La Reconciliación voluntaria requiere Cara B; la salvaguarda se realiza tras un segundo colapso forzado. Ambas requieren dos cartas en mano.");return;}
 if(safeguard){
  if(state.doubleCollapseSafeguardUsed||!state.luckyOpen||state.burnUsed){alert("La salvaguarda única requiere LuckyCharm abierta y no haber resuelto Burn the heaven.");return;}
  state.doubleCollapseSafeguardUsed=true;state.doubleCollapsePending=false;
  log("Salvaguarda única: J1 paga dos cartas al Descarte para volver a Cara A e intentar LuckyCharm. Los colapsos forzados permanecen registrados.");
 }else log("Reconciliación voluntaria: J1 paga dos cartas al Descarte y devuelve el Chasis a Cara A, sin sumar colapso.");
 sendDiscard(state.j1Hand.pop());sendDiscard(state.j1Hand.pop());
 if(state.activeMask&&state.activeMask.avatar==="DCX"){
  const dcx=state.activeMask;clearMaskAttachments(dcx);sendDiscard(dcx);
  const previous=state.ladderHistory.pop();
  if(previous){removeCard(state.j1Discard,previous.id);state.activeMask=previous;state.stage=previous.step;log("La máscara anterior recupera el Altar al retirarse DCX.");}
  else{state.activeMask=null;state.stage=0;state.ladderHistory=[];}
 }
 state.chassis="A";state.deshielo=0;state.pendingSeal=false;state.maskHidden=false;state.maskPlays=0;state.maskPlaysAllowed=1;
 state.selectedJ1=null;unlocks();render();
}
function huidaFisica(){
 if(state.phase!=="j1"||state.lockedRemaining<=0){alert("No hay bloqueo de Locked Door que romper.");return;}
 const cost=state.j1Hand.find(x=>x.id===state.selectedJ1);if(!cost){alert("Selecciona una carta para pagar Huida Física.");return;}
 removeCard(state.j1Hand,cost.id);sendPira(cost,"Huida Física");state.lockedRemaining=0;state.blockTurns=0;releaseLockedCard();const locked=state.j2Active.find(x=>x.special==="locked");if(locked)sendMoldDiscard(locked);drawOne(state.j2Deck,state.j2Hand);
 log("Huida Física rompe Locked Door: Bajo Llave vuelve a la mano y J2 roba una carta.");state.selectedJ1=null;piraCheck();render();
}
function releaseReclusion(){
 if(state.phase!=="j1"||!state.j1Reclusion){alert("No hay carta en Reclusión.");return;}
 if(state.maskPlays>0||state.supportPlayed){alert("Debes renunciar a toda la Fase de Altar para liberar Reclusión.");return;}
 state.j1Deck.push(state.j1Reclusion.card);shuffle(state.j1Deck);state.j1Reclusion=null;state.relinquishedAltar=true;
 log("J1 renuncia a su Fase de Altar: la carta recluida vuelve al mazo.");checkDoggyLock();finishJ1();
}
function tickJ1Timers(){
 if(state.freeze)return;
 if(state.blockTurns>0&&state.blockCreatedRound<state.round)state.blockTurns--;
 if(state.lockedRemaining>0&&state.lockedCreatedRound<state.round){state.lockedRemaining--;if(state.lockedRemaining<=0){releaseLockedCard();const locked=state.j2Active.find(x=>x.special==="locked");if(locked)sendMoldDiscard(locked);log("Locked Door libera la carta Bajo Llave y termina su bloqueo.");}}
 if(state.j1Reclusion&&state.reclusionCreatedRound<state.round){state.j1Reclusion.remaining--;if(state.j1Reclusion.remaining<=0){state.j1Deck.push(state.j1Reclusion.card);state.j1Reclusion=null;shuffle(state.j1Deck);log("La carta recluida vuelve al mazo y se baraja.");}}
 if(state.tasteBeerTurns>0&&state.tasteBeerCreatedRound<state.round){
  state.tasteBeerTurns--;
  if(state.tasteBeerTurns===0){
   const beer=state.j2Active.find(x=>x.special==="beer");if(beer)sendMoldDiscard(beer);
   if(state.activeMask&&state.activeMask.avatar==="I.B."&&state.activeMask.animal==="Panthera leo"&&state.chassis==="A"&&!state.burnUsed&&!state.victory)
    win("J1","Ucronía LuckyCharm","I.B. · Panthera leo sostuvo los dos turnos completos de Taste like beer con Cara A.");
  }
 }
 if(state.waitTurns>0&&state.waitCreatedRound<state.round&&state.j2Active.some(x=>x.special==="call")){
  state.waitTurns--;
  if(state.waitTurns<=0){
   const call=state.j2Active.find(x=>x.special==="call");
   if(state.atmosphere==="bloodcherry"){if(call)sendMoldDiscard(call);log("Blood Cherry anula Call waiting.");}
   else{for(let i=0;i<2&&state.j1Hand.length;i++)sendPira(state.j1Hand.pop(),"Call waiting");state.blockTurns=1;state.blockCreatedRound=state.round;if(call)sendMoldDiscard(call);log("Call waiting se resuelve: dos cartas a Pira y un turno de freno.");}
  }
 }
 if(state.gloomgrass&&state.module==="gloomgrass"){state.gloomTicks++;if(state.gloomTicks>=2){state.gloomTicks=0;const i=state.j1Discard.findIndex(x=>x.type==="mask");if(i>=0&&state.j1Hand.length<5){const c=state.j1Discard.splice(i,1)[0];state.j1Hand.push(c);log("Gloom Grass devuelve "+c.name+" del Descarte a la mano.");}}}
 if(state.forceDolly){if(state.j1Hand.length)sendPira(state.j1Hand.pop(),"Guerra civil de Chubby");state.forceDolly=false;log("J1 no transmutó a Dolly y paga una carta a Pira.");}
}
function resolveHunterBlock(m){
 const before=state.j2Active.find(x=>x.special==="before"&&!x.hunterBlockUsed&&x.hunterBlockRound===state.round);
 if(m&&m.special==="hunter"&&before){before.hunterBlockUsed=true;log("Before Six bloquea °Hunter Común durante su primer turno.");return true;}return false;
}
function resolveHunterBlockPreview(m){return m.special==="hunter"&&state.j2Active.some(x=>x.special==="before"&&!x.hunterBlockUsed&&x.hunterBlockRound===state.round);}
function hasNemeanSanctuary(){return state.j2Active.some(x=>x.special==="nemean");}
function playJ2Selected(){
 if(state.phase!=="j2"||state.j2Played||state.victory)return;
 const m=state.j2Hand.find(x=>x.id===state.selectedJ2);if(!m||m.type!=="mold"){alert("Selecciona un molde del Mundo Externo.");return;}
 const mod=state.selectedMod?state.j2Hand.find(x=>x.id===state.selectedMod):null;
 if(mod&&!isHunterModAllowed(mod,m)){alert("[Daddy] y [Silver Fox] solo se acoplan a Bull, Bear, Nemean o Hunter.");return;}
 if(resolveHunterBlock(m)){alert("Before Six bloquea °Hunter Común durante este turno; elige otro molde o pasa.");state.selectedJ2=null;render();return;}
 if(state.tieMirror&&m.special==="glass"){alert("Tie in the mirror impide jugar shaking GLASS.");return;}
 if(hasNemeanSanctuary()&&["hunter","locked","captivity"].includes(m.special)){alert("Nemean Skin impide nuevos secuestros o castigos Hunter.");return;}
 removeCard(state.j2Hand,m.id);m._disposed=false;addMould(m,mod||null);state.selectedJ2=null;state.selectedMod=null;state.j2Played=true;
 if(state.maskHidden){state.maskHidden=false;log("Efecto Neblina: la máscara se revela al declarar el molde de J2.");}
 if(!state.j2Active.includes(m)){log(m.name+" huye al revelarse por una restricción activa; J2 consume su respuesta sin comparar PWR.");finishJ2();return;}
 log("J2 juega "+m.name+(mod?" con "+mod.name:"")+".");compareMold(m);finishJ2();
}
function aiChoose(){
 const mask=state.activeMask;let a=state.j2Hand.filter(x=>x.type==="mold");
 a=a.filter(m=>!(state.tieMirror&&m.special==="glass"));
 a=a.filter(m=>!(hasNemeanSanctuary()&&["hunter","locked","captivity"].includes(m.special)));
 a=a.filter(m=>!resolveHunterBlockPreview(m));
 if(mask&&mask.avatar==="I.B."&&mask.animal==="Panthera leo"&&state.chassis==="A"&&state.luckyOpen&&!state.burnUsed)a=a.filter(m=>m.special!=="nemean"&&m.special!=="beer");
 if(!a.length)return null;
 function score(m){
  let s=m.pwr/100;if(state.maskHidden)return s+(["glass","deshielo","hunter","burn"].includes(m.special)?15:0);
  if(mask){
   if(m.special==="glass"&&mask.avatar==="DCX"&&mask.animal==="Kitsune"&&state.chassis==="B")s+=500;
   if(m.special==="nemean"&&mask.avatar==="DCX"&&mask.animal==="Panthera leo"&&state.chassis==="B")s+=600;
   if(m.special==="hunter"&&mask.avatar==="I.B.")s+=350;if(m.special==="hunter"&&mask.avatar==="Violet")s+=220;
   if(m.special==="deshielo"&&(mask.avatar==="Violet"||mask.avatar==="Dolly"||mask.avatar==="DCX"))s+=300;
   if(m.special==="captivity"&&mask.animal==="Panthera leo"&&(mask.avatar==="Dolly"||mask.avatar==="DCX"))s-=120;
   if((m.special==="mouse"||m.special==="kitty")&&mask.animal==="Kittens")s+=260;
   if(m.special==="burn"&&mask.avatar==="I.B."&&mask.animal==="Panthera leo")s+=460;
   if(m.special==="savage"&&mask.avatar==="DCX"&&mask.animal==="Doggy")s+=220;
  }return s;
 }
 a.sort((x,y)=>score(y)-score(x));const m=a[0],mod=state.j2Hand.find(x=>x.type==="modifier"&&isHunterModAllowed(x,m));return {m,mod};
}
function cpuMulligan(){
 if(state.j2MulliganUsed||state.round!==1)return;
 const weak=x=>x.type==="modifier"||x.family==="Little Mouse"||x.family==="Teddy Bear";
 const allWeak=state.j2Hand.length===5&&state.j2Hand.every(weak);
 const strong=state.j2Hand.some(x=>["Hunter","Bull","Bear","Nemean Skin","Young Wolf"].includes(x.family));
 if(!allWeak&&(strong||state.j2Hand.filter(weak).length<2))return;
 const returned=allWeak?state.j2Hand.splice(0):state.j2Hand.filter(weak).slice(0,2);
 returned.forEach(c=>state.j2Deck.push(c));shuffle(state.j2Deck);take(state.j2Deck,state.j2Hand);state.j2MulliganUsed=true;log("La IA usa su mulligan único de J2.");
}
function mulliganJ2(){
 if(state.phase!=="j2"||state.j2MulliganUsed||state.round!==1||state.mode!=="hotseat"){alert("El mulligan solo está disponible una vez en la primera Fase de Choque.");return;}
 const weak=x=>x.type==="modifier"||x.family==="Little Mouse"||x.family==="Teddy Bear",allWeak=state.j2Hand.length===5&&state.j2Hand.every(weak);
 let chosen=[];
 if(allWeak)chosen=state.j2Hand.slice();
 else{const list=state.j2Hand.map((x,i)=>(i+1)+". "+x.name).join("\n"),p=window.prompt("Devuelve hasta dos cartas indicando sus números:\n"+list,"");if(p===null)return;chosen=p.split(",").map(x=>state.j2Hand[Number.parseInt(x.trim(),10)-1]).filter(Boolean).slice(0,2);}
 if(!chosen.length){state.j2MulliganUsed=true;render();return;}
 chosen.forEach(c=>{removeCard(state.j2Hand,c.id);state.j2Deck.push(c);});shuffle(state.j2Deck);take(state.j2Deck,state.j2Hand);
 state.j2MulliganUsed=true;log("J2 completa su mulligan único y repone la mano hasta cinco cartas.");render();
}
function cpuTurn(){
 if(state.phase!=="j2"||state.victory)return;take(state.j2Deck,state.j2Hand);cpuMulligan();const c=aiChoose();
 if(c){removeCard(state.j2Hand,c.m.id);c.m._disposed=false;addMould(c.m,c.mod||null);state.j2Played=true;
  if(state.maskHidden){state.maskHidden=false;log("Efecto Neblina revela la máscara ante la IA.");}
  if(!state.j2Active.includes(c.m)){log(c.m.name+" huye al revelarse por una restricción activa; la IA consume su respuesta sin comparar PWR.");finishJ2();return;}
  log("La IA juega "+c.m.name+(c.mod?" con "+c.mod.name:"")+".");compareMold(c.m);
 }else log("La IA pasa el choque: no tiene una respuesta legal.");
 finishJ2();
}
function finishJ1(){
 if(state.phase!=="j1"||state.victory)return;
 if(state.doubleCollapsePending&&state.doubleCollapseSafeguardUsed){win("J2","Doble Colapso de Cortafuegos","El Cortafuegos volvió a colapsar después de la salvaguarda única.");render();return;}
 if(state.doubleCollapsePending){win("J2","Doble Colapso de Cortafuegos","J1 dejó pasar la ventana única de reconciliación.");render();return;}
 if(state.doggyLockPendingRound!==null&&state.round>=state.doggyLockPendingRound&&state.j1Reclusion&&["mask-1","mask-5","mask-9","mask-13"].includes(state.j1Reclusion.card.id)){win("J2","Muerte Súbita","La última copia Doggy permaneció recluida más allá del siguiente turno.");render();return;}
 checkDoggyLock();if(state.victory){render();return;}tickJ1Timers();if(state.victory){render();return;}
 state.phase="j2";state.selectedJ1=null;state.selectedJ2=null;state.selectedMod=null;state.j2Played=false;state.cortafuegosUsed=false;
 log("Termina la Fase de Altar. El Mundo Externo prepara su respuesta.");render();if(state.mode==="cpu")setTimeout(cpuTurn,350);
}
function finishJ2(){
 if(state.victory)return;
 if(state.pendingFalseHunter)resolveFalseHunter(true);
 state.freeze=state.j2Active.some(x=>x.special==="freeze");
 if(!state.freeze){
  const bear=state.j2Active.find(x=>x.special==="deshielo");
  if(bear&&state.activeMask&&state.activeMask.avatar==="DCX"&&state.chassis==="B"){
   if(moldPwr(bear)>currentPwr())defeatMask("Taste like bear con modificador supera a DCX por PWR.",{noVioletDraw:true});
   else{state.deshielo=Math.min(2,state.deshielo+1);log("Fase 4: Taste like bear acumula Deshielo "+state.deshielo+"/2.");if(state.deshielo>=2){defeatMask("Segundo Deshielo colapsa el Cortafuegos.",{noVioletDraw:true});state.chassis="A";state.collapses++;state.deshielo=0;if(state.collapses>=2)state.doubleCollapsePending=true;}}
  }
  if(state.j1Captured.length){
   state.j1Captured.forEach(x=>{if(x.createdRound<=state.round)x.remaining--;});
   const freed=state.j1Captured.filter(x=>x.remaining<=0);state.j1Captured=state.j1Captured.filter(x=>x.remaining>0);
   freed.forEach(x=>{sendDiscard(x.card);state.coldLaw++;log(x.card.name+" se libera al Descarte: Cold Law +1.");});
  }
  state.j2Active.slice().forEach(m=>{
   if(!state.j2Active.includes(m))return;
   if(m.special==="nemean"){sendMoldDiscard(m);return;}
   if(m.special==="mouse"||m.special==="kitty"){if(m.enteredRound<state.round){log(m.name+" sobrevivió un turno sin ser enfrentado; J2 roba 1 carta.");take(state.j2Deck,state.j2Hand);sendMoldDiscard(m);}return;}
   if(m.special==="call"||m.special==="beer"||m.special==="locked")return;
   if(m.remaining!==null&&m.remaining!==undefined){m.remaining--;if(m.remaining<=0)sendMoldDiscard(m);}
  });
 }
 state.freeze=state.j2Active.some(x=>x.special==="freeze");state.slowClock=state.j2Active.some(x=>x.special==="before");
 state.tieMirror=state.j2Active.some(x=>x.special==="tie");state.goldenCage=state.j2Active.some(x=>x.special==="cage");
 if(state.maskHidden){state.maskHidden=false;log("J2 pasa sin molde: Efecto Neblina revela la máscara al cierre.");}
 if(state.pendingSeal&&state.activeMask&&state.stage===4&&!state.hunger&&!state.victory)win("J1","Altar Completo","El Sello Kitsune sobrevivió intacto la ventana de respuesta del Mundo Externo.");
 if(!state.victory&&state.j2Deck.length===0&&state.j2Hand.length===0&&state.j2Active.length===0)win("J1","Resistencia","J2 agotó mazo y mano sin moldes activos ni retorno pendiente.");
 state.violetDrawBlocked=false;piraCheck();if(state.victory){render();return;}
 if(state.round>=12){const limit=state.piraLimit===10?5:4,j1=state.stage>=2&&state.j1Pira.length<=limit&&state.resets<=1;win(j1?"J1":"J2","Desempate · Ronda 12",j1?"J1 conserva Kittens o superior, Pira dentro del umbral y Reinicios ≤1.":"J1 no cumple el desempate de la Ronda 12.");render();return;}
 state.round++;state.phase="j1";if(state.recycleJ1NextRecovery){const recycled=state.j1Discard.splice(0);state.j1Deck=shuffle(state.j1Deck.concat(recycled));state.recycleJ1NextRecovery=false;log("Fase de Recuperación: "+recycled.length+" cartas del Descarte vuelven al mazo de J1 y se barajan.");}state.supportPlayed=false;state.maskPlays=0;state.maskPlaysAllowed=state.nextTurnBonusAdvance?2:1;state.nextTurnBonusAdvance=false;
 state.mirrorUsed=false;state.j2Played=false;state.selectedJ1=null;state.selectedJ2=null;state.selectedMod=null;state.turnHadMold=false;state.relinquishedAltar=false;
 take(state.j1Deck,state.j1Hand);take(state.j2Deck,state.j2Hand);log("Comienza la ronda "+state.round+". Ambos jugadores reponen hasta cinco cartas.");render();
}

function selectJ1(id){if(state.phase!=="j1")return;state.selectedJ1=id;render();}
function selectJ2(id){if(state.phase!=="j2"||state.mode==="cpu")return;const c=state.j2Hand.find(x=>x.id===id);if(!c)return;if(c.type==="modifier")state.selectedMod=state.selectedMod===id?null:id;else state.selectedJ2=state.selectedJ2===id?null:id;render();}
function cardHtml(c,owner,selected){
 const img=artUrl(c.art);const meta=c.type==="mask"?(c.pwr+" PWR · "+c.avatar):c.type==="mold"?(c.pwr+" PWR · "+c.family):c.type==="modifier"?"+400 PWR · modificador":(c.group||"soporte");
 const kind=c.type==="mask"?"MÁSCARA":c.type==="mold"?"MOLDE":c.type==="modifier"?"MOD":"SOPORTE";
 return '<button class="card'+(selected?" selected":"")+'" data-owner="'+owner+'" data-card="'+c.id+'" type="button"><span class="art '+(img?"":"missing")+'">'+(img?'<img loading="lazy" src="'+img+'" alt="'+c.name+'">':'')+'<span class="card-kind">'+kind+'</span></span><b class="card-title">'+c.name+'</b><span class="card-meta"><span>'+meta+'</span>'+(c.type==="mask"?'<b class="pwr">'+c.pwr+'</b>':'')+'</span></button>';
}
function activeMaskHtml(){
 const m=state.activeMask;if(!m)return '<div class="empty-card"><span>IB</span><p>Sin máscara activa · juega Doggy para reiniciar</p></div>';
 if(state.maskHidden)return '<div class="empty-card"><span>NEBLINA</span><p>Máscara oculta · se revela al declarar molde o pasar</p></div>';
 const img=artUrl(m.art);return '<div class="active-card">'+(img?'<img src="'+img+'" alt="'+m.name+'">':'<div class="empty-card"><span>MASK</span></div>')+'<span class="active-pwr">'+currentPwr().toLocaleString("es-CL")+' PWR</span><div class="active-info"><b>'+m.name+(state.tigris?" · Panthera tigris":"")+'</b><span>PELDAÑO '+state.stage+' · '+m.animal+'</span></div></div>';
}
function activeMoldsHtml(){
 if(!state.j2Active.length)return '<div class="empty-card"><span>BEAST</span><p>Sin molde activo</p></div>';
 return state.j2Active.map(m=>'<div class="mold-mini">'+(artUrl(m.art)?'<img loading="lazy" src="'+artUrl(m.art)+'" alt="'+m.name+'">':'<div class="empty-card">BEAST</div>')+'<div><b>'+m.name+'</b><small>'+(m.remaining===null?"Permanente":("Restan "+Math.max(0,m.remaining)+" turnos"))+(m.modifier?" · "+m.modifier.name:"")+'</small><span class="pwr">'+moldPwr(m).toLocaleString("es-CL")+' PWR</span></div></div>').join("");
}
function render(){
 unlocks();
 $("#round-value").textContent=String(state.round).padStart(2,"0");$("#phase-value").textContent=state.phase==="j1"?"ALTAR":"CHOQUE";$("#chassis-value").textContent="CARA "+state.chassis;
 $("#pira-value").textContent=state.j1Pira.length+" / "+state.piraLimit;$("#reset-value").textContent=state.resets+" / 3";$("#deshielo-value").textContent=state.deshielo+" / 2";$("#cold-value").textContent=state.coldLaw;$("#lucky-value").textContent=state.luckyOpen?"ABIERTA":"CLAUSURADA";$("#mode-value").textContent=state.mode==="cpu"?"IA":"2 JUGADORES";
 $("#deck-meta").textContent="J1 "+state.j1Deck.length+" · J2 "+state.j2Deck.length+" cartas en mazo";
 $("#avatar-unlocks").innerHTML=["I.B.","Violet","Dolly","DCX"].map(a=>'<span class="unlock-chip '+(state.unlocked[a]?"unlocked":"")+'">'+a+(state.unlocked[a]?" · DISPONIBLE":" · BLOQUEADO")+'</span>').join("");
 $("#j1-hand-count").textContent=state.j1Hand.length+" / 5";$("#j2-hand-count").textContent=state.mode==="cpu"?"MANO OCULTA":state.j2Hand.length+" CARTAS";
 $("#j1-deck-count").textContent=state.j1Deck.length;$("#j1-discard-count").textContent=state.j1Discard.length;$("#j1-pira-count").textContent=state.j1Pira.length;$("#j1-captured-count").textContent=state.j1Captured.length;
 $("#j2-deck-count").textContent=state.j2Deck.length;$("#j2-discard-count").textContent=state.j2Discard.length;$("#j2-active-count").textContent=state.j2Active.length;$("#j2-real-hand-count").textContent=state.j2Hand.length;
 $("#mask-state").textContent=state.activeMask?"PELDAÑO "+state.stage:"ESPERA";$("#mold-state").textContent=state.j2Active.length?state.j2Active.length+" ACTIVO(S)":"SIN MOLDE";$("#turn-chip").textContent=state.phase==="j1"?"TURNO DEL ALTAR":"TURNO DEL MUNDO EXTERNO";
 $("#active-mask").innerHTML=activeMaskHtml();$("#active-molds").innerHTML=activeMoldsHtml();
 document.querySelectorAll(".ladder-step").forEach(el=>{const n=Number(el.dataset.step);el.classList.toggle("active",n===state.stage);el.classList.toggle("complete",n<state.stage);});
 const sup=[];if(state.atmosphere){const c=findSupport(state.atmosphere);if(c)sup.push('<span class="support-chip atm">ATM · '+c.name+'</span>');}if(state.module){const c=findSupport(state.module);if(c)sup.push('<span class="support-chip mod">MÓD · '+c.name+'</span>');}if(state.pelucheLeo)sup.push('<span class="support-chip">AMULETO · Peluche Leo</span>');if(state.cowAttached)sup.push('<span class="support-chip">FRONTERIZA · Cow</span>');if(state.tigris)sup.push('<span class="support-chip">VARIANTE · Panthera tigris</span>');
 $("#support-slots").innerHTML=sup.join("")||'<span class="muted">Atmósfera, módulo y amuletos aparecerán aquí.</span>';$("#support-count").textContent=sup.length+" instalados";
 $("#chassis-description").textContent=state.chassis==="A"?"Cara A · LuckyCharm "+(state.luckyOpen?"abierta":"clausurada"):"Cara B · Cortafuegos activo";$("#chassis-badge").textContent=state.chassis;$("#chassis-emblem").textContent=state.chassis==="A"?"狐":"X";
 $("#j1-panel").classList.toggle("phase-active",state.phase==="j1");$("#j2-panel").classList.toggle("phase-active",state.phase==="j2");
 $("#j1-hint").textContent=state.phase==="j1"?"Juega una máscara del siguiente peldaño y, si procede, un soporte.":"La Fase de Altar terminó.";
 $("#j2-hint").textContent=state.phase==="j2"?(state.mode==="cpu"?"La IA elige la respuesta del Mundo Externo.":"Selecciona un molde y, opcionalmente, un modificador."):"La mano de J2 permanece oculta.";
 $("#j1-hand").innerHTML=state.j1Hand.map(c=>cardHtml(c,"j1",c.id===state.selectedJ1)).join("")||'<p class="muted">Sin cartas en mano.</p>';
 $("#play-j1-button").disabled=state.phase!=="j1"||!state.selectedJ1||!!state.victory;
 const sel=state.j1Hand.find(c=>c.id===state.selectedJ1);$("#j1-selection").textContent=sel?"Seleccionada: "+sel.name+" · "+(sel.type==="mask"?"peldaño "+sel.step:sel.group||"soporte"):"Selecciona una carta de tu mano.";
 $("#mirror-button").disabled=state.phase!=="j1"||state.mirrorUsed||!state.j1Hand.length||!!state.victory;$("#apagar-button").disabled=state.phase!=="j1"||state.chassis!=="A"||state.j1Hand.length<2||!!state.victory;
 $("#chassis-button").disabled=state.phase!=="j1"||state.chassis!=="A"||(state.j1Pira.length<3&&!state.burnUsed)||state.tieMirror||!!state.victory;$("#reconcile-button").disabled=state.phase!=="j1"||state.chassis!=="B"||state.j1Hand.length<2||!!state.victory||(state.doubleCollapsePending&&(state.doubleCollapseSafeguardUsed||!state.luckyOpen||state.burnUsed));$("#escape-button").disabled=state.phase!=="j1"||state.lockedRemaining<=0||!state.selectedJ1||!!state.victory;$("#reclusion-release-button").disabled=state.phase!=="j1"||!state.j1Reclusion||state.maskPlays>0||state.supportPlayed||!!state.victory;$("#j2-mulligan-button").disabled=state.phase!=="j2"||state.round!==1||state.j2MulliganUsed||state.mode!=="hotseat";$("#j2-mulligan-button").style.display=state.phase==="j2"&&state.round===1&&state.mode==="hotseat"&&!state.j2MulliganUsed?"inline-block":"none";$("#pira-value").textContent=state.j1Pira.length+" / "+state.piraLimit;$("#finish-j1-button").disabled=state.phase!=="j1"||!!state.victory;
 $("#j2-hand").innerHTML=state.phase==="j2"&&state.mode==="hotseat"?state.j2Hand.map(c=>cardHtml(c,"j2",c.id===state.selectedJ2||c.id===state.selectedMod)).join(""):Array.from({length:Math.min(10,state.j2Hand.length)},()=>'<span class="card-back">✦</span>').join("");
 $("#j2-selection").textContent=state.mode==="cpu"?"La IA administra su mano oculta.":(state.selectedJ2?"Molde: "+((state.j2Hand.find(c=>c.id===state.selectedJ2)||{}).name||"")+(state.selectedMod?" + modificador":""):"Selecciona un molde.");
 $("#play-j2-button").disabled=state.mode==="cpu"||state.phase!=="j2"||!state.selectedJ2||state.j2Played||!!state.victory;$("#pass-j2-button").disabled=state.phase!=="j2"||state.mode==="cpu"||!!state.victory;
 $("#block-counter").textContent=state.blockTurns+" turnos";$("#reclusion-counter").textContent=state.j1Reclusion?state.j1Reclusion.remaining+" turnos":"0";$("#capture-counter").textContent=state.j1Captured.length;$("#hunger-counter").textContent=state.hunger?"Sí · falta "+state.hungerNeeds+" molde":"No";$("#coldlaw-counter").textContent=state.coldLaw+" fichas";
 $("#game-log").innerHTML=state.log.map(x=>'<div class="log-line"><time>R'+String(x.round).padStart(2,"0")+'</time><span>'+x.text+'</span></div>').join("");
 if(state.victory)showVictory();saveState();
}
function showVictory(){
 if($("#modal-backdrop").classList.contains("hidden")){
  openModal("RESULTADO",state.victory.side==="J1"?"El Altar prevalece":"El Mundo Externo vence",
  '<div class="victory-box"><div class="victory-symbol">'+(state.victory.side==="J1"?"✧":"☠")+'</div><h3>'+state.victory.title+'</h3><p>'+state.victory.description+'</p><button class="button button-primary" id="victory-new">Nueva partida</button></div>');
 }
}
function openModal(eyebrow,title,html){$("#modal-eyebrow").textContent=eyebrow;$("#modal-title").textContent=title;$("#modal-content").innerHTML=html;$("#modal-backdrop").classList.remove("hidden");}
function closeModal(){$("#modal-backdrop").classList.add("hidden");}
function openNewGame(){
 openModal("PREPARACIÓN","Nueva partida",
 '<p class="help-copy">Elige modalidad y umbral de Cold Law. J1 inicia con I.B. · Doggy en campo y cuatro cartas en mano; J2 roba cinco y dispone de un mulligan único.</p>'+
 '<div class="mode-choice">'+
 '<button class="mode-card" data-mode="cpu" data-pira="8"><b>Contra la IA · Estándar</b><span>J1 controla El Altar. Pira: 8.</span></button>'+
 '<button class="mode-card" data-mode="cpu" data-pira="10"><b>Contra la IA · Sello de la Pira</b><span>Variante larga. Pira: 10.</span></button>'+
 '<button class="mode-card" data-mode="hotseat" data-pira="8"><b>Dos jugadores · Estándar</b><span>Modo local. Pira: 8.</span></button>'+
 '<button class="mode-card" data-mode="hotseat" data-pira="10"><b>Dos jugadores · Sello de la Pira</b><span>Modo local. Pira: 10.</span></button>'+
 '</div>');
}
function openHelp(){
 openModal("REGLAS RÁPIDAS","Reglas v3.0",
 '<div class="help-copy"><h3>Objetivo</h3><p>J1 completa Doggy → Kittens → Panthera leo → Sello Kitsune y sobrevive la respuesta. J2 busca Pira (8 estándar o 10 variante), tres reinicios desde Paso 2, Captura Triple o Doble Colapso.</p>'+
 '<h3>Preparación</h3><p>J1 inicia con I.B. · Doggy fuera del mazo y cuatro cartas robadas; J2 roba cinco y puede hacer un mulligan único.</p>'+
 '<h3>Cortafuegos</h3><p>Una carta DCX en la mano puede mostrarse para neutralizar un castigo Hunter contra I.B., pagando exactamente una carta a Pira. Solo una vez por choque.</p>'+
 '<h3>Relojes y Reclusión</h3><p>Slow the clock limita cartas y retrasa espera/captura; freeze the clock detiene contadores. Una carta recluida se libera derrotando un molde o renunciando a la Fase de Altar. Nemean Skin retorna como máximo dos veces.</p>'+
 '<h3>Alcance</h3><p>La IA es heurística y el modo local no ofrece multijugador por internet. Algunas decisiones de pago o excepciones requieren intervención durante la partida.</p></div>');
}
let catalogCards=[];
function openCatalog(){catalogCards=MASKS.concat(SUPPORTS,buildMolds());openModal("ARCHIVO DE CARTAS","Catálogo completo",'<p class="help-copy">Cartas registradas en los mazos asimétricos. Los duplicados conservan copias individuales.</p><div class="catalog-grid">'+catalogCards.map(c=>cardHtml(c,"catalog",false)).join("")+'</div>');}
function cardsById(id){return catalogCards.find(c=>c.id===id)||MASKS.concat(SUPPORTS,buildMolds()).find(c=>c.id===id)||null;}
function openCardModal(c){const img=artUrl(c.art);openModal("ARCHIVO DE CARTAS",c.name,'<div class="victory-box">'+(img?'<img src="'+img+'" alt="'+c.name+'" style="max-width:240px;max-height:330px;object-fit:contain;border-radius:10px">':'')+'<p>'+(c.detail||c.special||"Carta del juego")+'</p></div>');}
$("#new-game-button").addEventListener("click",openNewGame);$("#help-button").addEventListener("click",openHelp);$("#catalog-button").addEventListener("click",openCatalog);
$("#modal-close").addEventListener("click",closeModal);$("#modal-backdrop").addEventListener("click",e=>{if(e.target.id==="modal-backdrop")closeModal();});
$("#modal-content").addEventListener("click",e=>{
 const mode=e.target.closest("[data-mode]");if(mode){state=newState(mode.dataset.mode,Number(mode.dataset.pira)||8);closeModal();render();return;}
 if(e.target.id==="victory-new"){openNewGame();return;}
 const c=e.target.closest('[data-owner="catalog"]');if(c){const found=cardsById(c.dataset.card);if(found)openCardModal(found);}
});
document.addEventListener("click",e=>{const c=e.target.closest("[data-card]");if(!c)return;if(c.dataset.owner==="j1")selectJ1(c.dataset.card);if(c.dataset.owner==="j2")selectJ2(c.dataset.card);});
$("#play-j1-button").addEventListener("click",playJ1Selected);$("#mirror-button").addEventListener("click",j1Espera);$("#apagar-button").addEventListener("click",apagarLlanto);$("#chassis-button").addEventListener("click",activateChassis);$("#reconcile-button").addEventListener("click",reconcile);$("#escape-button").addEventListener("click",huidaFisica);$("#finish-j1-button").addEventListener("click",finishJ1);
$("#play-j2-button").addEventListener("click",playJ2Selected);$("#pass-j2-button").addEventListener("click",()=>{if(state.phase==="j2"&&state.mode==="hotseat"){log("J2 pasa el choque.");finishJ2();}});$("#j2-mulligan-button").addEventListener("click",mulliganJ2);$("#reclusion-release-button").addEventListener("click",releaseReclusion);
$("#save-button").addEventListener("click",()=>{saveState();log("Partida guardada en este navegador.");render();});
$("#load-button").addEventListener("click",()=>{const s=loadState();if(s){state=s;render();log("Último guardado cargado.");render();}else alert("No hay una partida guardada.");});
$("#clear-log-button").addEventListener("click",()=>{state.log=[];render();});
function boot(){if(!state||!state.j1Deck)state=newState("cpu");render();}
boot();
})();