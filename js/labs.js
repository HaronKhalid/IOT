/* Interactive labs for the IoT notes. Everything runs in the browser, no libraries.
   Labs: flow, layers, compute, mqtt, network, cloudstack, build, zoo. Opened from the Labs page or from "Try it" boxes in lessons. */

const LABS=[
 ["flow","🔁","Sense → Act simulator","Run a smart home, farm or health monitor"],
 ["layers","🧱","Layer explorer","Send data through 3, 4 or 5 layers"],
 ["compute","⚡","Edge · Fog · Cloud","Race the three computing models"],
 ["mqtt","📮","MQTT playground","Publish, subscribe, watch the broker"],
 ["network","📶","Network lab","Network sizes and a technology chooser"],
 ["cloudstack","☁️","SaaS · PaaS · IaaS","Who manages what, then classify"],
 ["build","🛠️","Device builder","Build an IoT device and test it"],
 ["zoo","🦓","Device zoo","Explore devices and match sensors"]];
let labCur=store.get("iot-lab-last","flow"),labBuilt=false,labSeen=store.get("iot-labs",{});
const wait=ms=>new Promise(r=>setTimeout(r,ms));

function labShow(){
  if(!labBuilt){
    $("#labMenu").innerHTML=LABS.map(([id,ic,t,s])=>`<button data-l="${id}" aria-label="${t}"><span class="i">${ic}</span><b>${t}</b><small>${s}</small></button>`).join("");
    $("#labBox").innerHTML=LABS.map(([id])=>`<div class="lab" id="lab-${id}"></div>`).join("");
    $$("#labMenu button").forEach(b=>b.onclick=()=>{labSelect(b.dataset.l);scrollTo({top:$("#labBox").offsetTop-90,behavior:"smooth"})});
    labBuilt=true;
  }
  labSelect(labCur);
}
const LAB_INIT={};
function labSelect(id){
  if(!LAB_INIT[id]){LAB_INIT[id]=true;({flow:labFlow,layers:labLayers,compute:labCompute,mqtt:labMqtt,network:labNetwork,cloudstack:labCloud,build:labBuild,zoo:labZoo})[id]()}
  labCur=id;store.set("iot-lab-last",id);labSeen[id]=true;store.set("iot-labs",labSeen);
  $$("#labMenu button").forEach(b=>{const on=b.dataset.l===id;b.classList.toggle("on",on);const t=$("b",b);t.textContent=LABS.find(l=>l[0]===b.dataset.l)[2]+(labSeen[b.dataset.l]&&!on?" ✓":"")});
  $$(".lab").forEach(l=>l.classList.toggle("on",l.id==="lab-"+id));
}
function labOpen(id){labCur=id;go("labs");window.scrollTo({top:$("#labBox").offsetTop-90})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-lab]");if(b)labOpen(b.dataset.lab)});

const seg=(id,opts,cur)=>`<div class="seg" id="${id}" role="group">${opts.map(([v,t])=>`<button data-v="${v}" class="${v===cur?"on":""}" aria-pressed="${v===cur}">${t}</button>`).join("")}</div>`;
function bindSeg(id,fn){const el=$("#"+id);$$("button",el).forEach(b=>b.onclick=()=>{$$("button",el).forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});fn(b.dataset.v)})}
const bar=(n,v,max,txt,cls)=>`<div class="bar ${cls||""}"><span class="n">${n}</span><div class="t"><i style="width:${Math.max(2,Math.min(100,v/max*100))}%"></i></div><span class="v">${txt}</span></div>`;

/* =============== 1. Sense → Connect → Process → Act =============== */
const FLOW_CASES={
 ac:{name:"Smart AC",ic:"🌡️",unit:"°C",min:10,max:50,val:34,lim:30,gt:true,sense:"Temperature sensor",act:"AC",on:"❄️ AC is ON, cooling the room",off:"AC stays OFF",rule:"too hot"},
 farm:{name:"Smart irrigation",ic:"🌱",unit:"% moisture",min:0,max:100,val:18,lim:30,gt:false,sense:"Soil-moisture sensor",act:"Water pump",on:"💧 Pump is ON, watering the field",off:"Pump stays OFF",rule:"too dry"},
 light:{name:"Street light",ic:"💡",unit:" lux",min:0,max:1000,val:40,lim:100,gt:false,sense:"Light sensor",act:"Street lamp",on:"💡 Lamp is ON",off:"Lamp stays OFF",rule:"too dark"},
 health:{name:"Health monitor",ic:"❤️",unit:" bpm",min:40,max:180,val:135,lim:120,gt:true,sense:"Heart-rate sensor",act:"Alert",on:"🚨 Alert sent to the doctor's phone",off:"No alert, all normal",rule:"too high"}};
function labFlow(){
  const el=$("#lab-flow");let uc="ac",where="cloud",net=true,run=0,n=0;
  el.innerHTML=`<h2>🔁 Sense → Connect → Process → Act</h2>
  <div class="goal"><b>Goal:</b> see the four steps of every IoT system working. Change the reading, move the limit, turn the network off, and move the decision between <b>cloud</b> and <b>edge</b>.</div>
  <div class="lab-panel"><h3>1. Choose a use case</h3>${seg("fl-uc",Object.entries(FLOW_CASES).map(([k,c])=>[k,c.ic+" "+c.name]),uc)}
   <div class="lab-grid two"><div>
    <div class="ctl"><label for="fl-val"><span id="fl-vl">Sensor reading</span><output id="fl-vo"></output></label><input type="range" id="fl-val"></div>
    <div class="ctl"><label for="fl-lim"><span>Decision limit</span><output id="fl-lo"></output></label><input type="range" id="fl-lim"></div></div>
   <div><div class="ctl"><label>Where is the decision made?</label>${seg("fl-wh",[["cloud","☁️ Cloud"],["edge","📷 Edge (local)"]],where)}</div>
    <label class="toggle"><input type="checkbox" id="fl-net" checked> Network is connected</label>
    <div class="btnrow"><button class="b" id="fl-go">▶ Send the reading</button></div></div></div></div>
  <div class="lab-panel"><h3>2. Watch the data travel</h3>
   <div class="pipe" id="fl-pipe"><div class="st"><span class="ic">🌡️</span><b>Sense</b><small id="fl-s1">waiting</small></div><div class="st"><span class="ic">📡</span><b>Connect</b><small id="fl-s2">waiting</small></div><div class="st"><span class="ic">🧠</span><b>Process</b><small id="fl-s3">waiting</small></div><div class="st"><span class="ic">⚙️</span><b>Act</b><small id="fl-s4">waiting</small></div></div>
   <div class="readout"><div class="rd"><small>Reading</small><b id="fl-r1">-</b></div><div class="rd"><small>Limit</small><b id="fl-r2">-</b></div><div class="rd"><small>Decision</small><b id="fl-r3">-</b></div><div class="rd"><small>Response time</small><b id="fl-r4">-</b></div></div>
   <div class="say" id="fl-say">Press <b>Send the reading</b> to start.</div>
   <div class="logbox" id="fl-log" aria-live="polite"><span class="t">log</span> ready</div></div>`;
  const C=()=>FLOW_CASES[uc];
  function setup(){const c=C();const v=$("#fl-val"),l=$("#fl-lim");v.min=l.min=c.min;v.max=l.max=c.max;v.value=c.val;l.value=c.lim;$("#fl-vl").textContent=c.sense+" reading";upd();reset()}
  function upd(){const c=C();$("#fl-vo").textContent=$("#fl-val").value+c.unit;$("#fl-lo").textContent=($("#fl-lim").value)+c.unit}
  function reset(){run++;$$("#fl-pipe .st").forEach((s,i)=>{s.className="st";$("#fl-s"+(i+1)).textContent="waiting"});["fl-r1","fl-r2","fl-r3","fl-r4"].forEach(i=>$("#"+i).textContent="-");$("#fl-say").className="say";$("#fl-say").innerHTML="Press <b>Send the reading</b> to start."}
  const log=(t,c)=>{const b=$("#fl-log");b.insertAdjacentHTML("beforeend",`<br><span class="t">#${++n}</span> <span class="${c||""}">${t}</span>`);b.scrollTop=b.scrollHeight};
  const st=(i,cls,txt)=>{$$("#fl-pipe .st").forEach((s,k)=>{if(k+1<i&&!s.classList.contains("fail"))s.className="st done"});const s=$$("#fl-pipe .st")[i-1];s.className="st "+cls;$("#fl-s"+i).textContent=txt};
  async function go1(){
    const c=C(),v=+$("#fl-val").value,lim=+$("#fl-lim").value,my=++run;reset();run=my;
    const trig=c.gt?v>lim:v<lim,ms=where==="edge"?15:180;
    $("#fl-r1").textContent=v+c.unit;$("#fl-r2").textContent=(c.gt?"> ":"< ")+lim+c.unit;
    st(1,"active",v+c.unit);log(`${c.sense} measures ${v}${c.unit}`);await wait(650);if(run!==my)return;
    if(where==="edge"){
      st(2,"active","stays on the device");log("Edge: data does not leave the device");
    }else if(!net){
      st(2,"fail","NO NETWORK");log("Network is down: the reading cannot reach the cloud","no");
      $("#fl-say").className="say bad";$("#fl-say").innerHTML="<b>Connectivity broke the chain.</b> With cloud processing and no network, the decision never happens, so the actuator never acts. Switch the decision to <b>Edge</b> and try again.";$("#fl-r3").textContent="none";$("#fl-r4").textContent="never";return}
    else{st(2,"active","sent over the network");log("Reading sent to the cloud platform","ok")}
    await wait(650);if(run!==my)return;
    st(3,"active",trig?c.rule:"normal");log(`${where==="edge"?"Edge device":"Cloud"} checks: ${v} ${c.gt?">":"<"} ${lim}? ${trig?"YES, "+c.rule:"no, all fine"}`);
    $("#fl-r3").textContent=trig?"ACT":"do nothing";$("#fl-r4").textContent=ms+" ms";await wait(650);if(run!==my)return;
    st(4,trig?"done":"active",trig?c.act+" ON":c.act+" OFF");log(trig?c.on:c.off,trig?"ok":"");
    let extra="";
    if(where==="edge"&&!net)extra=" The network is down, so the cloud/app does not get the update, but the <b>local action still worked</b>. That is the strength of edge computing.";
    $("#fl-say").className="say "+(trig?"ok":"");
    $("#fl-say").innerHTML=(trig?`<b>${c.on}.</b> The reading (${v}${c.unit}) crossed the limit, so the system decided to act.`:`<b>${c.off}.</b> The reading (${v}${c.unit}) is within the limit, so the system takes no action.`)+extra+` Response time: about <b>${ms} ms</b> (${where==="edge"?"local decision, very fast":"travels to the cloud and back"}).`;
  }
  bindSeg("fl-uc",k=>{uc=k;setup()});bindSeg("fl-wh",k=>{where=k;reset()});
  $("#fl-val").oninput=()=>{upd()};$("#fl-lim").oninput=upd;$("#fl-net").onchange=e=>{net=e.target.checked;reset()};
  $("#fl-go").onclick=go1;setup();
}

/* =============== 2. Layer explorer =============== */
const LAYER_SETS={
 3:[["application","Application layer","Gives the service to the user: see data and control devices.",["Smart home app","Health dashboard","Farm dashboard"],"Mobile and web apps"],
    ["network","Network layer","Transfers data between the devices and the application.",["Wi-Fi","Bluetooth","5G","Gateway, router"],"Wi-Fi, Bluetooth, cellular, Ethernet"],
    ["perception","Perception layer","The physical layer: collects data from the real world and can perform actions.",["Temperature sensor","RFID tag","Camera","GPS","Actuator"],"Sensors, RFID, cameras, actuators"]],
 4:[["application","Application layer","User-facing services: dashboards, alerts, mobile apps.",["Smart home","Healthcare","Logistics","Smart farming"],"Node-RED dashboard, mobile apps"],
    ["processing","Processing (middleware) layer","Stores, filters, analyses and manages data; triggers rules.",["Cloud database","AWS IoT Core","ThingsBoard","Analytics"],"Cloud, edge server, IoT platform"],
    ["network","Network / transport layer","Moves data from devices to gateways and processing systems.",["Wi-Fi","5G","Zigbee","LoRa","Gateway"],"Wi-Fi, Zigbee, LoRa, cellular"],
    ["perception","Perception / device layer","Collects physical data and identifies objects; actuators act.",["Temperature sensor","RFID","Camera","Actuator"],"Sensors, RFID, ESP32 nodes"]],
 5:[["business","Business layer","Manages the whole IoT system: business plans, privacy, security and how data is used.",["Business plan","Privacy policy","Decision making"],"Policies and management"],
    ["application","Application layer","The app and dashboards the user sees (smart city app).",["Smart city app","Smart home app"],"Apps and dashboards"],
    ["processing","Processing (middleware) layer","Stores and processes data and takes decisions.",["Cloud","Database"],"Cloud and database"],
    ["network","Network (transport) layer","Sends data between layers using the internet or wireless links.",["Wi-Fi","5G","NFC"],"Wi-Fi, 5G, NFC"],
    ["perception","Perception layer","Bottom layer: sensors collect data from the environment.",["Temperature sensor","Camera"],"Sensors and cameras"]]};
const PACKET_MSG={perception:"The sensor measures <b>29°C</b> (data is born here).",network:"The reading travels over <b>Wi-Fi</b> to the gateway or cloud.",processing:"The platform <b>stores</b> it and checks the rule: is it above 35°C?",application:"The user's app <b>shows 29°C</b> on the dashboard.",business:"Business rules decide <b>who may see and use</b> this data."};
const CMD_MSG={application:"You tap <b>“Fan ON”</b> in the app.",network:"The command travels back <b>down</b> over the network.",processing:"The platform checks permissions and routes the command.",perception:"The <b>actuator</b> (fan motor) switches on.",business:""};
const LAYER_ITEMS=[["Temperature sensor","perception"],["RFID tag","perception"],["Camera","perception"],["GPS module","perception"],["Fan motor (actuator)","perception"],["Wi-Fi","network"],["5G cellular","network"],["Bluetooth link","network"],["Router / gateway","network"],["Zigbee","network"],["Cloud database","processing"],["AWS IoT Core","processing"],["Analytics engine","processing"],["Mobile app","application"],["Web dashboard","application"],["Smart-home app","application"],["Business plan","business"],["Privacy and security policy","business"],["Decision on how data is used","business"]];
function labLayers(){
  const el=$("#lab-layers");let model=3,sel=0,tk=0;
  el.innerHTML=`<h2>🧱 Layer explorer</h2><div class="goal"><b>Goal:</b> understand how the 3-, 4- and 5-layer models stack up. Tap a layer, send data <b>up</b> and a command <b>down</b>, then place devices in the correct layer.</div>
  <div class="lab-panel"><h3>Choose a model</h3>${seg("lx-m",[["3","3-layer"],["4","4-layer"],["5","5-layer"]],"3")}
   <div class="lab-grid two"><div><div class="lx-layers" id="lx-l"></div></div><div><div class="lx-detail" id="lx-d"></div>
   <div class="btnrow"><button class="b" id="lx-up">▲ Send a reading up</button><button class="b alt" id="lx-dn">▼ Send a command down</button></div>
   <div class="say" id="lx-say">Press a button to follow data through the layers.</div></div></div></div>
  <div class="lab-panel"><h3>Place it in the right layer</h3><p class="muted" style="margin-top:0">Which layer does each item belong to in the model you chose above?</p><div id="lx-game"></div></div>`;
  function draw(){
    const L=LAYER_SETS[model];sel=Math.min(sel,L.length-1);
    $("#lx-l").innerHTML=L.map((l,i)=>`<button data-i="${i}" class="${i===sel?"on":""}"><span class="no">${L.length-i}</span><span><b>${l[1]}</b></span></button>`).join("");
    $$("#lx-l button").forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw()});
    const l=L[sel];$("#lx-d").innerHTML=`<h4>${L.length-sel}. ${l[1]}</h4><p style="margin:.2em 0 .5em">${l[2]}</p><b>Examples</b><div class="chipz">${l[3].map(x=>`<span>${x}</span>`).join("")}</div><p class="muted" style="margin:.5em 0 0">Technologies: ${l[4]}</p>`;
    const keys=L.map(x=>x[0]);const items=LAYER_ITEMS.filter(([,k])=>keys.includes(k)).map(([t,k])=>({t,a:keys.indexOf(k),w:"It belongs to the "+L[keys.indexOf(k)][1]+"."}));
    sorter("lx-game",L.map(x=>x[1]),items);
  }
  async function pulse(order,msgs,say){const my=++tk;const L=LAYER_SETS[model];
    for(const k of order){if(tk!==my)return;const i=L.findIndex(x=>x[0]===k);if(i<0||!msgs[k])continue;
      $$("#lx-l button").forEach((b,j)=>b.classList.toggle("pulse",j===i));$("#lx-say").innerHTML=msgs[k];await wait(1100)}
    if(tk===my){$$("#lx-l button").forEach(b=>b.classList.remove("pulse"));$("#lx-say").innerHTML=say+" "+(model===3?"(In the 3-layer model, processing is not shown as its own layer.)":"")}}
  $("#lx-up").onclick=()=>pulse(["perception","network","processing","application","business"],PACKET_MSG,"<b>Done.</b> Data moves up: collect → transfer → process → use.");
  $("#lx-dn").onclick=()=>pulse(["application","network","processing","perception"],CMD_MSG,"<b>Done.</b> Commands move down to the actuator.");
  bindSeg("lx-m",v=>{model=+v;tk++;draw()});draw();
}

/* =============== 3. Edge · Fog · Cloud =============== */
const CMP_CASES=[
 {id:"car",name:"🚗 Self-driving car: brake for a pedestrian",work:8,deadline:50,mb:20,need:"Decide in milliseconds"},
 {id:"cam",name:"📷 Security camera: spot a person",work:40,deadline:300,mb:6,need:"Alert within a second"},
 {id:"fac",name:"🏭 Smart factory: 200 machines checked together",work:300,deadline:200,mb:12,need:"Local coordination of many devices"},
 {id:"rep",name:"📊 City energy report for the whole year",work:5000,deadline:5000,mb:3,big:true,need:"Heavy analysis of a year of data, no hurry. Needs huge storage"}];
function labCompute(){
  const el=$("#lab-compute");let cs=CMP_CASES[0],rtt=120,mb=cs.mb,down=false,guess=null;
  el.innerHTML=`<h2>⚡ Edge · Fog · Cloud lab</h2><div class="goal"><b>Goal:</b> pick the best place to process data. Choose a scenario, change the internet delay and data volume, and see which model meets the deadline.</div>
  <div class="lab-panel"><h3>1. Scenario</h3><div class="seg" id="cp-s">${CMP_CASES.map(c=>`<button data-v="${c.id}" class="${c.id===cs.id?"on":""}">${c.name}</button>`).join("")}</div>
   <p class="say warn" id="cp-need" style="margin:8px 0"></p>
   <div class="lab-grid two"><div><div class="ctl"><label for="cp-rtt"><span>Internet delay to the cloud</span><output id="cp-ro"></output></label><input type="range" id="cp-rtt" min="20" max="400" step="10" value="120"></div>
   <div class="ctl"><label for="cp-mb"><span>Data produced</span><output id="cp-mo"></output></label><input type="range" id="cp-mb" min="1" max="50" value="20"></div></div>
   <div><label class="toggle"><input type="checkbox" id="cp-dn"> The internet is down</label>
   <p class="muted" style="margin:.4em 0 0">Edge: tiny delay but small computer. Fog: local server. Cloud: huge computer but far away.</p></div></div></div>
  <div class="lab-panel"><h3>2. Your guess first</h3><div class="seg" id="cp-g"><button data-v="edge">I pick Edge</button><button data-v="fog">I pick Fog</button><button data-v="cloud">I pick Cloud</button></div><div class="say" id="cp-gf">Choose a model, then compare with the results below.</div></div>
  <div class="lab-panel"><h3>3. Results</h3><div id="cp-res"></div><div class="say" id="cp-why"></div></div>`;
  const M={edge:{n:"Edge",net:2,cap:1,send:.02},fog:{n:"Fog",net:15,cap:5,send:.1},cloud:{n:"Cloud",net:0,cap:100,send:1}};
  function calc(){
    const r={};for(const k in M){const m=M[k];const net=k==="cloud"?rtt:m.net;const nostore=!!cs.big&&k!=="cloud";r[k]={lat:nostore?Infinity:net+cs.work/m.cap,bw:mb*m.send,up:!(k==="cloud"&&down)&&!nostore,note:nostore?"NO SPACE":"DOWN"}}
    r.cloud.lat=down?Infinity:r.cloud.lat;return r}
  function best(r){const ok=Object.keys(r).filter(k=>r[k].up&&r[k].lat<=cs.deadline);
    if(ok.length)return ok.sort((a,b)=>r[a].bw-r[b].bw)[0];
    return Object.keys(r).filter(k=>r[k].up).sort((a,b)=>r[a].lat-r[b].lat)[0]}
  function draw(){
    $("#cp-need").innerHTML=`<b>Need:</b> ${cs.need}. <b>Deadline:</b> ${cs.deadline>=1000?cs.deadline/1000+" s":cs.deadline+" ms"}.`;
    $("#cp-ro").textContent=rtt+" ms";$("#cp-mo").textContent=mb+" MB/s";
    const r=calc(),b=best(r),mx=Math.max(...Object.values(r).map(x=>isFinite(x.lat)?x.lat:0),cs.deadline)*1.05;
    $("#cp-res").innerHTML=`<b>Time to decide</b> (deadline ${cs.deadline} ms)`+Object.keys(r).map(k=>r[k].up?bar(M[k].n,r[k].lat,mx,Math.round(r[k].lat)+" ms",r[k].lat<=cs.deadline?"best":"bad"):bar(M[k].n,0,1,r[k].note,"bad")).join("")+
      `<b style="display:block;margin-top:12px">Data sent over the internet</b>`+Object.keys(r).map(k=>bar(M[k].n,r[k].bw,mb,(Math.round(r[k].bw*100)/100)+" MB/s")).join("");
    const why={edge:"Edge decides right next to the device, so it is fastest and sends almost nothing to the cloud.",fog:"Fog uses a local server: much stronger than a small edge device, but closer than the cloud, so it meets the deadline and keeps most data local.",cloud:"This job is heavy and not urgent, so the cloud's huge power wins and the internet delay does not matter."};
    const anyOk=r[b].lat<=cs.deadline;
    $("#cp-why").className="say "+(anyOk?"ok":"bad");
    if(cs.big)why.cloud="This job needs a year of data stored and heavy analysis. Only the cloud has that much storage and power, and the internet delay does not matter because there is no hurry.";
    $("#cp-why").innerHTML=anyOk?`<b>Best choice: ${M[b].n}.</b> ${why[b]}${down?" The internet is down, so only local models can work.":""}`:`<b>Nothing meets the deadline.</b> ${M[b].n} is the closest (about ${Math.round(r[b].lat)} ms). Try lowering the internet delay or pick a lighter job.`;
    if(guess){const g=guess,ok=g===b;$("#cp-gf").className="say "+(ok?"ok":"bad");$("#cp-gf").innerHTML=ok?`✔ Good guess: <b>${M[g].n}</b> is the best fit here.`:`✘ You picked <b>${M[g].n}</b>${r[g].up?(r[g].lat<=cs.deadline?" (it works but sends more data than needed)":" (too slow for this deadline)"):" (it is unavailable)"}. The best is <b>${M[b].n}</b>.`}
  }
  bindSeg("cp-s",id=>{cs=CMP_CASES.find(c=>c.id===id);mb=cs.mb;$("#cp-mb").value=mb;guess=null;$$("#cp-g button").forEach(x=>x.classList.remove("on"));$("#cp-gf").className="say";$("#cp-gf").textContent="Choose a model, then compare with the results below.";draw()});
  bindSeg("cp-g",v=>{guess=v;draw()});
  $("#cp-rtt").oninput=e=>{rtt=+e.target.value;draw()};$("#cp-mb").oninput=e=>{mb=+e.target.value;draw()};$("#cp-dn").onchange=e=>{down=e.target.checked;draw()};
  $("#cp-mb").value=mb;draw();
}

/* =============== 4. MQTT playground =============== */
const MQ_PUB=[["🌡️ Living-room temperature","home/livingroom/temp","°C",15,45,29],["💧 Living-room humidity","home/livingroom/humidity","%",20,90,55],["🚪 Front door","home/door/status","",0,1,0],["🌱 Field soil moisture","farm/field1/moisture","%",0,100,35]];
function mqMatch(f,t){const F=f.split("/"),T=t.split("/");for(let i=0;i<F.length;i++){if(F[i]==="#")return true;if(i>=T.length)return false;if(F[i]!=="+"&&F[i]!==T[i])return false}return F.length===T.length}
function labMqtt(){
  const el=$("#lab-mqtt");let subs=[["📱 Dashboard","home/livingroom/#",[]],["🔔 Phone alerts","home/+/status",[]],["🚜 Farm app","farm/#",[]]],pi=0;
  el.innerHTML=`<h2>📮 MQTT playground</h2><div class="goal"><b>Goal:</b> understand <b>publish / subscribe</b>. Devices never talk to each other directly: they publish to a <b>topic</b> on the <b>broker</b>, and the broker delivers to everyone subscribed to a matching topic. Edit a subscription filter and publish again.</div>
  <div class="lab-panel"><h3>1. Publish</h3>${seg("mq-p",MQ_PUB.map((p,i)=>[String(i),p[0]]),"0")}
   <div class="ctl"><label for="mq-v"><span id="mq-vl">Value</span><output id="mq-vo"></output></label><input type="range" id="mq-v"></div>
   <p class="muted" style="margin:.2em 0 .6em">Topic: <code id="mq-t"></code></p>
   <div class="btnrow"><button class="b" id="mq-go">📤 Publish</button></div></div>
  <div class="lab-panel"><h3>2. The broker delivers</h3><div class="mq"><div class="col"><h4>Publisher</h4><div id="mq-pub"><div class="box">nothing sent yet</div></div></div><div class="col"><div class="broker" id="mq-br"><span class="ic">📮</span>Broker<small style="font-weight:500">(e.g. Mosquitto)</small></div></div><div class="col subs"><h4>Subscribers</h4><div id="mq-subs"></div></div></div>
   <p class="muted" style="margin:.2em 0">Filter rules: <code>+</code> = any single level, <code>#</code> = everything below. Example: <code>home/+/status</code> matches <code>home/door/status</code>.</p>
   <div class="logbox" id="mq-log"><span class="t">broker log</span> ready</div></div>`;
  const P=()=>MQ_PUB[pi];
  function subsHtml(){$("#mq-subs").innerHTML=subs.map((s,i)=>`<div class="box" id="mq-sb${i}"><b>${s[0]}</b><label style="margin:2px 0"><span class="muted" style="font-size:.75rem">subscribed to</span><input type="text" id="mq-f${i}" value="${s[1]}" aria-label="Filter for ${s[0]}" spellcheck="false"></label><div class="muted" id="mq-r${i}" style="font-size:.78rem">no messages yet</div></div>`).join("");
    subs.forEach((s,i)=>$("#mq-f"+i).oninput=e=>{s[1]=e.target.value.trim()})}
  function pset(){const p=P(),v=$("#mq-v");v.min=p[3];v.max=p[4];v.value=p[5];$("#mq-t").textContent=p[1];$("#mq-vl").textContent=p[0].replace(/^\S+\s/,"");updv()}
  function updv(){const p=P(),v=+$("#mq-v").value;$("#mq-vo").textContent=p[1].endsWith("status")?(v?"OPEN":"CLOSED"):v+p[2]}
  async function pub(){const p=P(),v=+$("#mq-v").value,payload=p[1].endsWith("status")?(v?"OPEN":"CLOSED"):v+p[2];
    $("#mq-pub").innerHTML=`<div class="box hit"><b>${p[1]}</b><br>${payload}</div>`;$("#mq-br").classList.add("flash");
    const lg=$("#mq-log");lg.insertAdjacentHTML("beforeend",`<br><span class="t">PUBLISH</span> ${p[1]} = ${payload}`);
    await wait(350);
    subs.forEach((s,i)=>{const hit=mqMatch(s[1],p[1]);const b=$("#mq-sb"+i);b.classList.toggle("hit",hit);b.classList.toggle("miss",!hit);
      $("#mq-r"+i).innerHTML=hit?`✔ received <b>${payload}</b> on ${p[1]}`:"✘ not subscribed to this topic";
      lg.insertAdjacentHTML("beforeend",`<br><span class="${hit?"ok":"no"}">${hit?"DELIVER":"skip   "}</span> → ${s[0].replace(/^\S+\s/,"")} (filter ${s[1]})`)});
    lg.scrollTop=lg.scrollHeight;$("#mq-br").classList.remove("flash")}
  bindSeg("mq-p",v=>{pi=+v;pset()});$("#mq-v").oninput=updv;$("#mq-go").onclick=pub;subsHtml();pset();
}

/* =============== 5. Network lab =============== */
const NET_RINGS=[["pan","PAN","Personal Area Network","about 1–10 m","One person's own devices.","Smart watch to phone (Bluetooth), AirDrop, earbuds","Bluetooth, NFC"],
 ["lan","LAN","Local Area Network","a home, office, school or lab","Connected by a router or switch; Wi-Fi version is WLAN.","Smart cameras and plugs on a home router","Ethernet, Wi-Fi"],
 ["can","CAN","Campus Area Network","a campus or corporate park","Several LANs joined together.","University-wide smart lighting and sensors","Fibre + Ethernet + Wi-Fi"],
 ["man","MAN","Metropolitan Area Network","a whole city","Bigger than a LAN, smaller than a WAN (cable TV, city ISP).","City CCTV network, smart traffic","Fibre, wireless links"],
 ["wan","WAN","Wide Area Network","countries and continents","The internet is the biggest WAN.","A company monitoring devices in many cities, vehicle trackers","4G/5G, leased lines, the internet"]];
const NET_TECH=[
 {n:"Bluetooth LE",dist:30,pow:1,data:1,why:"low power, short range"},
 {n:"Zigbee",dist:100,pow:1,data:1,why:"low-power mesh for groups of home devices"},
 {n:"Wi-Fi",dist:100,pow:3,data:3,why:"fast and everywhere, but uses more power"},
 {n:"Ethernet (wired)",dist:100,pow:4,data:3,why:"very stable, needs a cable and mains power"},
 {n:"LoRaWAN",dist:15000,pow:1,data:1,why:"very long range and very low power, tiny messages only"},
 {n:"NB-IoT / LTE-M",dist:100000,pow:2,data:1,why:"cellular IoT: wide coverage, modest power, small data"},
 {n:"4G / 5G",dist:100000,pow:4,data:3,why:"wide area and high speed, but heavy on power"}];
function labNetwork(){
  const el=$("#lab-network");let ring="pan",D=10,P=1,R=1;
  el.innerHTML=`<h2>📶 Network lab</h2><div class="goal"><b>Goal:</b> know the network sizes (<b>PAN &lt; LAN &lt; CAN &lt; MAN &lt; WAN</b>) and choose the right IoT technology for a situation.</div>
  <div class="lab-panel"><h3>1. Tap a ring</h3><div class="lab-grid two"><div><svg class="rings" viewBox="0 0 400 400" id="nt-svg" role="img" aria-label="Network size rings"></svg></div><div class="lx-detail" id="nt-d"></div></div></div>
  <div class="lab-panel"><h3>2. Choose the technology</h3>
   <div class="ctl"><label>How far must the signal travel?</label>${seg("nt-dist",[["10","a few metres"],["100","a building"],["15000","a farm / campus (km)"],["100000","a city or country"]],"10")}</div>
   <div class="ctl"><label>Power</label>${seg("nt-p",[["1","battery must last years"],["3","battery, charged often"],["4","mains power"]],"1")}</div>
   <div class="ctl"><label>How much data?</label>${seg("nt-r",[["1","tiny readings"],["3","video or large files"]],"1")}</div>
   <div id="nt-res"></div></div>`;
  const cols=["#e7f6ec","#fff3dd","#ece9fb","#fde8ee","#e6f1fc"],strokes=["#2f9e5b","#d08a12","#6a5acd","#d0436a","#2f7fd0"],radii=[52,95,135,165,192];
  function drawRings(){let s="";[4,3,2,1,0].forEach(i=>{const r=NET_RINGS[i];s+=`<circle class="ring ${r[0]===ring?"on":""}" data-r="${r[0]}" cx="200" cy="200" r="${radii[i]}" fill="${cols[i]}" stroke="${strokes[i]}" stroke-width="${r[0]===ring?5:2.5}" tabindex="0" role="button" aria-label="${r[2]}"/>`});
    NET_RINGS.forEach((r,i)=>{const y=i===0?206:200-radii[i-1]-(radii[i]-radii[i-1])/2+5;s+=`<text x="200" y="${y}" text-anchor="middle" font-size="${i===0?20:17}" font-weight="800" style="fill:#1b1b1b;pointer-events:none">${r[1]}</text>`});
    $("#nt-svg").innerHTML=s;$$("#nt-svg .ring").forEach(c=>{const f=()=>{ring=c.dataset.r;drawRings();info()};c.onclick=f;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}})}
  function info(){const r=NET_RINGS.find(x=>x[0]===ring);$("#nt-d").innerHTML=`<h4>${r[1]}: ${r[2]}</h4><p style="margin:.3em 0"><b>Range:</b> ${r[3]}</p><p style="margin:.3em 0">${r[4]}</p><p style="margin:.3em 0"><b>IoT example:</b> ${r[5]}</p><p style="margin:.3em 0"><b>Technologies:</b> ${r[6]}</p>`}
  function choose(){
    const ok=[],no=[];NET_TECH.forEach(t=>{const why=[];if(t.dist<D)why.push("range too short");if(t.pow>P)why.push("uses too much power");if(t.data<R)why.push("too slow for this much data");(why.length?no:ok).push([t,why])});
    ok.sort((a,b)=>a[0].pow-b[0].pow||a[0].dist-b[0].dist);
    $("#nt-res").innerHTML=(ok.length?`<div class="say ok"><b>Good choices:</b></div><ul class="checks">${ok.map(([t],i)=>`<li>${i===0?"<b>"+t.n+" (best fit)</b>":t.n}: ${t.why}</li>`).join("")}</ul>`:`<div class="say bad"><b>No single technology fits.</b> Relax one requirement (for example allow mains power, or send less data).</div>`)+
      `<details><summary>Why were the others rejected?</summary><ul class="checks">${no.map(([t,w])=>`<li class="x">${t.n}: ${w.join(", ")}</li>`).join("")}</ul></details>`}
  bindSeg("nt-dist",v=>{D=+v;choose()});bindSeg("nt-p",v=>{P=+v;choose()});bindSeg("nt-r",v=>{R=+v;choose()});drawRings();info();choose();
}

/* =============== 6. SaaS · PaaS · IaaS =============== */
const STACK_ROWS=["Applications","Data","Runtime and middleware","Operating system","Servers and virtualisation","Storage","Networking"];
const STACK_MODELS={onprem:["On-premises",[1,1,1,1,1,1,1],"You buy and run everything yourself.","A company with its own server room","IT team"],
 iaas:["IaaS",[1,1,1,1,0,0,0],"The provider gives virtual servers, storage and networking. You control the OS and apps.","Amazon EC2, Azure Virtual Machines, Google Compute Engine","IT administrators and developers"],
 paas:["PaaS",[1,1,0,0,0,0,0],"The provider also runs the OS and runtime. You only bring your application and data.","Google App Engine, Azure App Service, Heroku","Developers"],
 saas:["SaaS",[0,0,0,0,0,0,0],"The provider runs everything. You just sign in and use the software.","Gmail, Google Docs, Microsoft 365, Salesforce, Dropbox","End users"]};
const CLOUD_ITEMS=[["Gmail",0,"Ready-to-use email software."],["Google Docs",0,"Finished online software."],["Microsoft 365",0,"Ready-to-use online apps."],["Salesforce",0,"Ready-made CRM software."],["Dropbox",0,"Ready-to-use file storage software."],
 ["Subscription dashboard for storage-room sensors",0,"Ready-made software used through a browser."],["Google App Engine",1,"A platform where developers deploy apps."],["Heroku",1,"A platform for building and deploying apps."],["Azure App Service",1,"A managed app platform."],["A developer deploys a web app without managing servers",1,"Platform: the provider manages the servers."],
 ["Amazon EC2",2,"Rented virtual servers."],["Azure Virtual Machines",2,"Virtual servers you control."],["Google Compute Engine",2,"Virtual machines in the cloud."],["A company rents virtual servers instead of buying physical ones",2,"That is infrastructure."]];
function labCloud(){
  const el=$("#lab-cloudstack");let m="saas";
  el.innerHTML=`<h2>☁️ SaaS · PaaS · IaaS</h2><div class="goal"><b>Goal:</b> see <b>who manages what</b> in each model, then classify real services.</div>
  <div class="lab-panel"><h3>1. Slide between the models</h3>${seg("cs-m",Object.entries(STACK_MODELS).map(([k,v])=>[k,v[0]]),m)}<div id="cs-g"></div><div class="legend"><span><i style="background:#fff3dd;border-color:#d08a12"></i>You manage</span><span><i style="background:#e7f6ec;border-color:#2f9e5b"></i>Provider manages</span></div><div class="say" id="cs-t"></div></div>
  <div class="lab-panel"><h3>2. Classify the service</h3><div id="cs-game"></div></div>`;
  function draw(){const M=STACK_MODELS[m];const you=M[1].filter(x=>x).length;
    $("#cs-g").innerHTML=`<div class="stack" style="margin:10px 0">`+STACK_ROWS.map((r,i)=>`<div class="ly ${M[1][i]?"":"c-a"}" style="${M[1][i]?"background:#fff3dd;border-color:#d08a12;color:#222":"color:#14301f"}"><span class="no" style="${M[1][i]?"background:#d08a12":"background:#2f9e5b"}">${M[1][i]?"Y":"P"}</span><div><b>${r}</b><span class="d" style="color:inherit;opacity:.8">${M[1][i]?"you manage":"provider manages"}</span></div></div>`).join("")+`</div>`;
    $("#cs-t").innerHTML=`<b>${M[0]}:</b> ${M[2]}<br><b>You manage ${you} of 7 layers.</b> Examples: ${M[3]}. Used by: ${M[4]}.`}
  bindSeg("cs-m",v=>{m=v;draw()});draw();
  sorter("cs-game",["SaaS","PaaS","IaaS"],CLOUD_ITEMS.map(([t,a,w])=>({t,a,w})));
}

/* =============== 7. Device builder =============== */
const B_BOARDS={uno:["Arduino Uno","🟦",[],"microcontroller"],esp32:["ESP32","📟",["wifi","ble"],"microcontroller"],rpi:["Raspberry Pi","🍓",["wifi","ble","eth"],"single-board computer"],mb:["micro:bit","🔷",["ble"],"microcontroller"]};
const B_SENS={dht:["DHT11 temperature + humidity","🌡️","room monitor"],soil:["Soil-moisture sensor","🌱","irrigation node"],pir:["PIR motion sensor","🚶","security / lighting node"],cam:["Camera","📷","security camera"],gps:["GPS module","📍","vehicle tracker"],hr:["Heart-rate sensor","❤️","fitness tracker"]};
const B_ACT={none:["None","➖"],relay:["Relay + fan","🌀"],pump:["Water pump","💧"],buzz:["Buzzer","🔔"],lock:["Smart lock servo","🔒"]};
const B_CONN={wifi:["Wi-Fi","📶"],ble:["Bluetooth LE","🔵"],lora:["LoRa","📡"],cell:["Cellular","📱"],none:["No network","⛔"]};
const B_PRESETS=[["Room monitor",{b:"esp32",s:"dht",a:"relay",c:"wifi"}],["Irrigation node",{b:"esp32",s:"soil",a:"pump",c:"lora"}],["Fitness tracker",{b:"mb",s:"hr",a:"buzz",c:"ble"}],["Security camera",{b:"rpi",s:"cam",a:"lock",c:"wifi"}]];
function labBuild(){
  const el=$("#lab-build");let d={b:"esp32",s:"dht",a:"relay",c:"wifi"};
  const group=(id,title,map)=>`<div class="ctl"><label>${title}</label>${seg(id,Object.entries(map).map(([k,v])=>[k,v[1]+" "+v[0]]),d[id.slice(3)])}</div>`;
  el.innerHTML=`<h2>🛠️ Device builder</h2><div class="goal"><b>Goal:</b> pick a board, sensor, actuator and connectivity. The lab checks if your parts really work together and tells you what you built.</div>
  <div class="lab-panel"><h3>Presets</h3><div class="seg" id="bd-pre">${B_PRESETS.map((p,i)=>`<button data-v="${i}">${p[0]}</button>`).join("")}</div></div>
  <div class="bld"><div class="lab-panel"><h3>1. Choose the parts</h3>${group("bd-b","Board (the brain)",B_BOARDS)}${group("bd-s","Sensor (input)",B_SENS)}${group("bd-a","Actuator (output)",B_ACT)}${group("bd-c","Connectivity",B_CONN)}</div>
  <div class="lab-panel"><h3>2. Your device</h3><div id="bd-fig"></div><div id="bd-out"></div></div></div>`;
  function draw(){
    const B=B_BOARDS[d.b],S=B_SENS[d.s],A=B_ACT[d.a],C=B_CONN[d.c];
    $("#bd-fig").innerHTML=`<div class="flow"><div class="nd c-a"><span class="ic">${S[1]}</span><b>${S[0]}</b><small>Perception: input</small></div><div class="ar">→</div><div class="nd c-c"><span class="ic">${B[1]}</span><b>${B[0]}</b><small>${B[3]}</small></div><div class="ar">→</div><div class="nd c-b"><span class="ic">${C[1]}</span><b>${C[0]}</b><small>Network layer</small></div></div>
     <div class="flow" style="margin-top:8px"><div class="nd c-d"><span class="ic">${A[1]}</span><b>${A[0]}</b><small>Perception: output (actuator)</small></div></div>`;
    const ok=[],warn=[],bad=[];
    if(d.c==="none")bad.push("No connectivity: this is a stand-alone embedded system, not an IoT device. IoT needs a network.");
    else{const has=B[2].includes(d.c==="wifi"?"wifi":d.c==="ble"?"ble":"x");
      if(has)ok.push(`${B[0]} has ${C[0]} built in.`);
      else warn.push(`${B[0]} has no built-in ${C[0]}. Add a ${d.c==="lora"?"LoRa module":d.c==="cell"?"GSM/cellular module":d.c==="wifi"?"Wi-Fi module":"Bluetooth module"}.`)}
    if(d.s==="cam"){if(d.b==="rpi")ok.push("Raspberry Pi can run an OS and handle camera video.");else bad.push(`${B[0]} is too small to process camera video. Use a Raspberry Pi.`);
      if(d.c==="lora"||d.c==="ble")bad.push(`${C[0]} is too slow for video. Use Wi-Fi or cellular.`)}
    if(d.s==="soil"&&d.b==="rpi")warn.push("Raspberry Pi has no analog input: a soil sensor needs an extra ADC chip.");
    if(d.s==="hr"&&d.c==="ble")ok.push("Heart-rate over Bluetooth LE: low power, ideal for wearables.");
    if(d.s==="gps"&&d.c==="wifi")warn.push("A moving tracker will leave Wi-Fi range. Cellular is the better link.");
    if(d.s==="gps"&&d.c==="cell")ok.push("Cellular keeps a moving vehicle connected.");
    if(d.s==="soil"&&d.c==="lora")ok.push("LoRa: long range and low power, ideal for fields.");
    if((d.a==="pump"||d.a==="relay")&&d.a!=="none")ok.push("Drive the "+A[0].toLowerCase()+" through a relay with its own power supply, not straight from a board pin.");
    if(d.a==="lock"&&d.c==="wifi")warn.push("A smart lock must be secured: change default passwords and use encryption.");
    const verdict=bad.length?["bad","✘ This build will not work as designed"]:warn.length?["warn","! Works, but with extra parts or care"]:["ok","✔ A good, working IoT device"];
    const name=d.c==="none"?"stand-alone gadget":S[2];
    $("#bd-out").innerHTML=`<div class="say ${verdict[0]}"><b>${verdict[1]}.</b> You built a <b>${name}</b>.</div><ul class="checks">${ok.map(x=>`<li>${x}</li>`).join("")}${warn.map(x=>`<li class="w">${x}</li>`).join("")}${bad.map(x=>`<li class="x">${x}</li>`).join("")}</ul>
     <p class="muted" style="margin:.4em 0 0"><b>In the 3-layer model:</b> sensor, actuator and board = <b>Perception</b>; ${C[0]} = <b>Network</b>; the app that shows its data = <b>Application</b>.</p>`}
  ["b","s","a","c"].forEach(k=>bindSeg("bd-"+k,v=>{d[k]=v;draw()}));
  bindSeg("bd-pre",i=>{d=Object.assign({},B_PRESETS[+i][1]);["b","s","a","c"].forEach(k=>{$$("#bd-"+k+" button").forEach(x=>{const on=x.dataset.v===d[k];x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)})});draw()});
  draw();
}

/* =============== 8. Device zoo =============== */
const ZOO=[
 ["⌚","Smart watch","wearable","Heart rate, steps","Bluetooth LE to the phone","Shows stats, reminds you, can alert a caregiver","PAN","Healthcare IoT"],
 ["❄️","Smart AC","home","Room temperature","Wi-Fi","Switches cooling on or off automatically","LAN / WLAN","Smart home"],
 ["📷","Smart camera","home","Video, motion","Wi-Fi","Streams live video, sends motion alerts (edge detection)","LAN, then internet","Smart home"],
 ["🔒","Smart lock","home","Door state, fingerprint or code","Wi-Fi / Bluetooth / Zigbee","Locks and unlocks the door","PAN / LAN","Smart home"],
 ["🧊","Smart fridge","home","Temperature, door, food items","Wi-Fi","Adjusts cooling, reminds about food","LAN","Smart home"],
 ["⚡","Smart meter","industrial","Electricity use","Cellular / LoRaWAN","Sends readings to the utility, enables smart-grid control","WAN","Energy"],
 ["⚙️","Machine vibration sensor","industrial","Vibration, motor temperature","Ethernet / Wi-Fi to a gateway","Warns before a motor fails (predictive maintenance)","LAN, gateway","Industry"],
 ["🌱","Soil-moisture node","environmental","Soil moisture, weather","LoRaWAN","Starts irrigation when soil is dry","LPWAN","Smart agriculture"],
 ["🌫️","Air-quality monitor","environmental","Dust, gas, pollution","Wi-Fi / cellular","Raises pollution alerts, feeds city dashboards","MAN / WAN","Smart city"],
 ["🚚","GPS fleet tracker","transport","Location, speed","Cellular 4G/5G","Shows vehicle position, helps navigation and fleet control","WAN","Connected vehicle"],
 ["🚦","Traffic sensor","transport","Vehicle count, speed","Fibre / wireless to a controller","Adjusts signal timing","MAN","Smart city"],
 ["🅿️","Parking sensor","environmental","Is the space taken?","LoRaWAN / NB-IoT","Shows free spaces, creates reports","MAN","Smart city"],
 ["💡","Smart street light","industrial","Light level, motion","Zigbee / LoRa","Switches on at dark, dims when empty","MAN","Smart city"]];
function labZoo(){
  const el=$("#lab-zoo");let type="all",sel=0;
  el.innerHTML=`<h2>🦓 Device zoo</h2><div class="goal"><b>Goal:</b> explore real IoT devices: what each <b>senses</b>, how it <b>connects</b> and what it <b>does</b>. Then test yourself by matching sensors to applications.</div>
  <div class="lab-panel"><h3>1. Browse the devices</h3>${seg("zo-t",[["all","All"],["wearable","Wearables"],["home","Home"],["industrial","Industrial"],["environmental","Environmental"],["transport","Transport"]],"all")}<div class="cardz" id="zo-c"></div><div class="zoo-detail" id="zo-d"></div></div>
  <div class="lab-panel"><h3>2. Which application uses this sensor?</h3><div id="zo-g"></div></div>`;
  function draw(){const L=ZOO.map((z,i)=>[z,i]).filter(([z])=>type==="all"||z[2]===type);if(!L.some(([,i])=>i===sel))sel=L[0][1];
    $("#zo-c").innerHTML=L.map(([z,i])=>`<button data-i="${i}" class="${i===sel?"on":""}"><span class="i">${z[0]}</span><b>${z[1]}</b><small>${z[2]}</small></button>`).join("");
    $$("#zo-c button").forEach(b=>b.onclick=()=>{sel=+b.dataset.i;draw()});
    const z=ZOO[sel];$("#zo-d").innerHTML=`<h4 style="margin:0 0 6px">${z[0]} ${z[1]} <small class="muted">(${z[2]} device)</small></h4><div class="row2"><div><small>Senses</small>${z[3]}</div><div><small>Connects with</small>${z[4]}</div><div><small>Does / acts</small>${z[5]}</div></div><p class="muted" style="margin:.6em 0 0"><b>Network size:</b> ${z[6]} · <b>Application area:</b> ${z[7]}</p>`}
  bindSeg("zo-t",v=>{type=v;draw()});draw();
  const apps=["Smart home","Smart city","Healthcare IoT","Smart agriculture","Connected vehicle"];
  const G=[["Temperature and motion sensor",0],["Door sensor",0],["Traffic sensor",1],["Pollution sensor",1],["Parking sensor",1],["Heart-rate sensor",2],["SpO₂ (blood oxygen) sensor",2],["Glucose sensor",2],["Soil-moisture sensor",3],["Weather sensor",3],["GPS and accelerometer",4],["OBD (on-board diagnostics) port",4]];
  sorter("zo-g",apps,G.map(([t,a])=>({t,a,w:"This sensor is typical for "+apps[a]+"."})));
}
