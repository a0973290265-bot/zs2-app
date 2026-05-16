import { useState } from "react";

var MACHINES = [
  {id:"001",rtp:81.53},{id:"002",rtp:100.16},{id:"003",rtp:70.27},{id:"004",rtp:87.89},
  {id:"005",rtp:80.57},{id:"006",rtp:101.13},{id:"007",rtp:77.35},{id:"008",rtp:93.05},
  {id:"009",rtp:80.42},{id:"010",rtp:99.18},{id:"011",rtp:73.93},{id:"012",rtp:77.57},
  {id:"013",rtp:91.08},{id:"014",rtp:102.08},{id:"015",rtp:81.99},{id:"016",rtp:87.64},
  {id:"017",rtp:102.57},{id:"018",rtp:94.55},{id:"019",rtp:72.70},{id:"020",rtp:90.82},
  {id:"021",rtp:88.48},{id:"022",rtp:93.00},{id:"023",rtp:98.62},{id:"024",rtp:93.60},
  {id:"025",rtp:79.17},{id:"026",rtp:79.50},{id:"027",rtp:107.66},{id:"028",rtp:105.34},
  {id:"029",rtp:85.17},{id:"030",rtp:85.93},
  {id:"501",rtp:79.91},{id:"502",rtp:89.07},{id:"503",rtp:105.51},{id:"504",rtp:90.55},
  {id:"505",rtp:81.02},{id:"506",rtp:87.80},{id:"507",rtp:91.19},{id:"508",rtp:79.49},
  {id:"509",rtp:87.57},{id:"510",rtp:141.83},{id:"511",rtp:78.35},{id:"512",rtp:121.95},
  {id:"513",rtp:83.68},{id:"514",rtp:58.74},{id:"515",rtp:98.98},{id:"516",rtp:99.39},
  {id:"517",rtp:104.99},{id:"518",rtp:88.29},{id:"519",rtp:98.15},{id:"520",rtp:97.86},
  {id:"521",rtp:72.64},{id:"522",rtp:82.35},{id:"523",rtp:99.40},{id:"524",rtp:110.06},
  {id:"525",rtp:77.71},{id:"526",rtp:93.94},{id:"527",rtp:92.39},{id:"528",rtp:95.82},
  {id:"529",rtp:92.98},{id:"530",rtp:83.32},
  {id:"1001",rtp:98.62},{id:"1002",rtp:90.27},{id:"1003",rtp:83.80},{id:"1004",rtp:96.24},
  {id:"1005",rtp:95.97},{id:"1006",rtp:148.93},{id:"1007",rtp:84.43},{id:"1008",rtp:103.63},
  {id:"1009",rtp:95.78},{id:"1010",rtp:73.18},{id:"1011",rtp:66.71},{id:"1012",rtp:113.54},
  {id:"1013",rtp:71.37},{id:"1014",rtp:66.33},{id:"1015",rtp:70.41},{id:"1016",rtp:81.74},
  {id:"1017",rtp:96.04},{id:"1018",rtp:103.96},{id:"1019",rtp:91.05},{id:"1020",rtp:81.31},
  {id:"1021",rtp:91.09},{id:"1022",rtp:100.71},{id:"1023",rtp:146.03},{id:"1024",rtp:76.50},
  {id:"1025",rtp:115.27},{id:"1026",rtp:84.23},{id:"1027",rtp:74.84},{id:"1028",rtp:42.54},
  {id:"1029",rtp:88.57},{id:"1030",rtp:80.41},
  {id:"1501",rtp:94.27},{id:"1502",rtp:88.37},{id:"1503",rtp:89.56},{id:"1504",rtp:84.90},
  {id:"1505",rtp:79.70},{id:"1506",rtp:81.57},{id:"1507",rtp:72.65},{id:"1508",rtp:89.41},
  {id:"1509",rtp:78.85},{id:"1510",rtp:109.30},{id:"1511",rtp:74.43},{id:"1512",rtp:77.80},
  {id:"1513",rtp:87.43},{id:"1514",rtp:225.92},{id:"1515",rtp:66.44},{id:"1516",rtp:83.56},
  {id:"1517",rtp:78.99},{id:"1518",rtp:88.77},{id:"1519",rtp:87.47},{id:"1520",rtp:92.04},
  {id:"1521",rtp:92.49},{id:"1522",rtp:74.48},{id:"1523",rtp:81.35},{id:"1524",rtp:91.15},
  {id:"1525",rtp:84.99},{id:"1526",rtp:86.10},{id:"1527",rtp:89.69},{id:"1528",rtp:86.88},
  {id:"1529",rtp:60.81},{id:"1530",rtp:80.26},
  {id:"2001",rtp:86.00},{id:"2002",rtp:103.95},{id:"2003",rtp:69.41},{id:"2004",rtp:104.34},
  {id:"2005",rtp:91.03},{id:"2006",rtp:83.88},{id:"2007",rtp:89.51},{id:"2008",rtp:81.09},
  {id:"2009",rtp:89.85},{id:"2010",rtp:103.10},{id:"2011",rtp:95.41},{id:"2012",rtp:105.69},
  {id:"2013",rtp:91.83},{id:"2014",rtp:86.89},{id:"2015",rtp:91.49},{id:"2016",rtp:77.26},
  {id:"2017",rtp:79.92},{id:"2018",rtp:110.86},{id:"2019",rtp:119.97},{id:"2020",rtp:86.63},
  {id:"2021",rtp:84.69},{id:"2022",rtp:92.78},{id:"2023",rtp:90.48},{id:"2024",rtp:86.90},
  {id:"2025",rtp:93.54},{id:"2026",rtp:65.78},{id:"2027",rtp:88.15},{id:"2028",rtp:104.09},
  {id:"2029",rtp:118.57},{id:"2030",rtp:74.74},
  {id:"2501",rtp:85.84},{id:"2502",rtp:113.08},{id:"2503",rtp:85.69},{id:"2504",rtp:99.57},
  {id:"2505",rtp:79.89},{id:"2506",rtp:93.30},{id:"2507",rtp:71.92},{id:"2508",rtp:80.82},
  {id:"2509",rtp:92.31},{id:"2510",rtp:71.76},{id:"2511",rtp:78.33},{id:"2512",rtp:91.77},
  {id:"2513",rtp:85.30},{id:"2514",rtp:100.55},{id:"2515",rtp:95.93},{id:"2516",rtp:90.67},
  {id:"2517",rtp:109.79},{id:"2518",rtp:90.96},{id:"2519",rtp:124.71},{id:"2520",rtp:131.69},
  {id:"2521",rtp:79.60},{id:"2522",rtp:94.60},{id:"2523",rtp:82.08},{id:"2524",rtp:95.82},
  {id:"2525",rtp:84.96},{id:"2526",rtp:112.91},{id:"2527",rtp:155.15},{id:"2528",rtp:110.61},
  {id:"2529",rtp:106.86},{id:"2530",rtp:77.17},
  {id:"3001",rtp:126.36},{id:"3002",rtp:86.46},{id:"3003",rtp:83.53},{id:"3004",rtp:165.20},
  {id:"3005",rtp:83.24},{id:"3006",rtp:134.11},{id:"3007",rtp:77.70},{id:"3008",rtp:109.59},
  {id:"3009",rtp:85.57},{id:"3010",rtp:147.10},{id:"3011",rtp:71.87},{id:"3012",rtp:89.36},
  {id:"3013",rtp:95.49},{id:"3014",rtp:93.18},{id:"3015",rtp:80.99},{id:"3016",rtp:86.14},
  {id:"3017",rtp:77.56},{id:"3018",rtp:78.71},{id:"3019",rtp:82.14},{id:"3020",rtp:83.95},
  {id:"3021",rtp:77.92},{id:"3022",rtp:72.83},{id:"3023",rtp:103.76},{id:"3024",rtp:76.31},
  {id:"3025",rtp:86.75},{id:"3026",rtp:82.09},{id:"3027",rtp:77.83},{id:"3028",rtp:79.11},
  {id:"3029",rtp:76.99},{id:"3030",rtp:62.81},
  {id:"3471",rtp:119.99},{id:"3472",rtp:71.55},{id:"3473",rtp:79.67},{id:"3474",rtp:72.47},
  {id:"3475",rtp:113.12},{id:"3476",rtp:71.10},{id:"3477",rtp:100.91},{id:"3478",rtp:111.73},
  {id:"3479",rtp:111.31},{id:"3480",rtp:77.71},{id:"3481",rtp:153.57},{id:"3482",rtp:76.68},
  {id:"3483",rtp:97.33},{id:"3484",rtp:69.52},{id:"3485",rtp:79.72},{id:"3486",rtp:77.52},
  {id:"3487",rtp:88.63},{id:"3488",rtp:101.56},{id:"3489",rtp:79.64},{id:"3490",rtp:74.16},
  {id:"3491",rtp:135.10},{id:"3492",rtp:82.55},{id:"3493",rtp:105.79},{id:"3494",rtp:83.90},
  {id:"3495",rtp:101.76},{id:"3496",rtp:97.37},{id:"3497",rtp:54.56},{id:"3498",rtp:72.48},
  {id:"3499",rtp:80.49},{id:"3500",rtp:86.15},
];

var SYMS = [
  {emoji:"👁️",name:"荷魯斯之眼",color:"#c9a84c"},
  {emoji:"🐍",name:"聖蛇",color:"#00ff88"},
  {emoji:"💎",name:"寶石",color:"#c084fc"},
  {emoji:"🏹",name:"弓箭",color:"#ff8c42"},
  {emoji:"🔴",name:"紅寶",color:"#ff4466"},
  {emoji:"🟡",name:"金幣",color:"#ffd700"},
  {emoji:"🟢",name:"綠寶",color:"#00cc66"},
];
var S_COMBOS = ["2眼2倍數球2甲","兩橫排大圖","紫球+2綠豆以上","3眼連線","全圖大爆"];
var A_COMBOS = ["大圖順子","4弓5刀5藍寶","6眼3免","4蛇3眼","雙排順子"];
var B_COMBOS = ["連續8次未消","單消綠寶","紅寶黃寶同時消","平轉免費","蛇連未消"];
var DETECT   = ["偵測到高能爆發區！建議立即跟進！","偵測到B級爆發訊號，建議平轉5轉觀察版面。","數據顯示即將進入免費遊戲觸發區！","RTP回升中，建議持續觀察。"];
var NAVS     = [{k:"home",icon:"⚡",l:"首頁"},{k:"search",icon:"🔍",l:"搜尋"},{k:"alert",icon:"◎",l:"警示"}];
var PAGE_LBL = {"全部":"ALL","1":"001-","2":"501-","3":"1001-","4":"1501-","5":"2001-","6":"2501-","7":"3001-"};

var AVG = (MACHINES.reduce(function(s,m){return s+m.rtp;},0)/MACHINES.length).toFixed(1);

var CSS = ""
  +"@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Rajdhani:wght@300;400;500;600;700&display=swap');"
  +"*{margin:0;padding:0;box-sizing:border-box;}"
  +"body{background:#05030a;color:#e8d5a0;font-family:Rajdhani,sans-serif;}"
  +"@keyframes goldSh{0%{background-position:0% 50%}100%{background-position:200% 50%}}"
  +"@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}"
  +"@keyframes slideR{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}"
  +"@keyframes pulse{0%,100%{opacity:1}50%{opacity:.22}}"
  +"@keyframes abAnim{0%,100%{box-shadow:0 0 0 0 rgba(255,45,85,0)}50%{box-shadow:0 0 16px 2px rgba(255,45,85,0.35)}}"
  +"@keyframes ggAnim{0%,100%{text-shadow:0 0 10px rgba(201,168,76,0.5)}50%{text-shadow:0 0 28px rgba(201,168,76,1),0 0 56px rgba(240,208,128,0.5)}}"
  +"@keyframes rgAnim{0%,100%{text-shadow:0 0 10px rgba(255,45,85,0.5)}50%{text-shadow:0 0 28px rgba(255,45,85,1),0 0 56px rgba(255,107,53,0.6)}}"
  +"@keyframes scan{0%{top:-2px}100%{top:102%}}"
  +"@keyframes pf0{0%{transform:translateY(0) translateX(0);opacity:.7}100%{transform:translateY(-110px) translateX(-35px);opacity:0}}"
  +"@keyframes pf1{0%{transform:translateY(0) translateX(0);opacity:.7}100%{transform:translateY(-110px) translateX(35px);opacity:0}}"
  +"@keyframes wf{0%,100%{opacity:1}50%{opacity:.25}}"
  +"@keyframes spinR{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}"
  +".fadeUp{animation:fadeUp .4s cubic-bezier(0.22,1,0.36,1) both;}"
  +".slideR{animation:slideR .35s cubic-bezier(0.22,1,0.36,1) both;}"
  +".gg{animation:ggAnim 2.5s ease infinite;}"
  +".rg{animation:rgAnim 1.5s ease infinite;}"
  +".ab{animation:abAnim 2s ease infinite;}"
  +"button,input,select{outline:none;cursor:pointer;font-family:Rajdhani,sans-serif;}"
  +"::-webkit-scrollbar{width:2px;}::-webkit-scrollbar-thumb{background:rgba(201,168,76,0.3);border-radius:2px;}";

/* helpers */
function getSeed(id) {
  var n=0; for(var i=0;i<id.length;i++) n+=id.charCodeAt(i);
  var d=new Date(); n+=d.getDate()*31+d.getMonth()*7; return n;
}
function pick(arr,seed){ return arr[seed%arr.length]; }
function grc(v){
  if(v>=150)return"#ff2d55"; if(v>=130)return"#ff6b35"; if(v>=115)return"#ffa500";
  if(v>=105)return"#c9a84c"; if(v>=95)return"#a8d8ff";  if(v>=85)return"#9b8fd4";
  if(v>=70)return"#5a6a7a";  return"#3a4a5a";
}
function gsc(rtp){
  if(rtp>=150)return 10; if(rtp>=130)return 9; if(rtp>=115)return 8;
  if(rtp>=105)return 7;  if(rtp>=95)return 6;  if(rtp>=88)return 5;
  if(rtp>=80)return 4;   if(rtp>=70)return 3;  if(rtp>=60)return 2; return 1;
}
function gsl(s){ return ["","COLD","COLD","COOL","COOL","WARM","WARM","HOT","HOT","ULTRA","ULTRA"][s]||""; }
function gsg(s){
  if(s>=9) return "linear-gradient(135deg,#ff2d55,#ff6b35)";
  if(s>=7) return "linear-gradient(135deg,#c9a84c,#f0d080)";
  if(s>=5) return "linear-gradient(135deg,#6a5acd,#a8d8ff)";
  if(s>=3) return "linear-gradient(135deg,#4a5a8a,#6a7aaa)";
  return "linear-gradient(135deg,#2a3a4a,#374151)";
}
function gpg(id){
  var n=parseInt(id);
  if(n<500)return"1"; if(n<1000)return"2"; if(n<1500)return"3";
  if(n<2000)return"4"; if(n<2500)return"5"; if(n<3000)return"6"; return"7";
}
function gdate(){ var d=new Date(); return d.getFullYear()+"/"+(d.getMonth()+1)+"/"+d.getDate(); }
function getGrade(rtp){ if(rtp>=110)return"S"; if(rtp>=95)return"A"; if(rtp>=80)return"B"; return"C"; }
function getSignal(rtp){
  if(rtp>=130)return{text:"🔴 偵測到超強爆發區！強烈建議立即跟進！",color:"#ff2d55",bg:"rgba(255,45,85,0.09)",bd:"rgba(255,45,85,0.32)"};
  if(rtp>=110)return{text:"🟠 偵測到高能爆發區！建議立即跟進！",color:"#ff6b35",bg:"rgba(255,107,53,0.08)",bd:"rgba(255,107,53,0.28)"};
  if(rtp>=95)return{text:"🟡 偵測到爆發訊號，建議持續觀察跟進。",color:"#c9a84c",bg:"rgba(201,168,76,0.07)",bd:"rgba(201,168,76,0.26)"};
  if(rtp>=85)return{text:"🔵 偵測到B級訊號，建議平轉5轉觀察版面。",color:"#9b8fd4",bg:"rgba(155,143,212,0.06)",bd:"rgba(155,143,212,0.22)"};
  return{text:"⚪ 目前訊號較弱，建議觀望。",color:"#4a6080",bg:"rgba(74,96,128,0.05)",bd:"rgba(74,96,128,0.14)"};
}
function getBurst(rtp,custom){ if(custom!==null)return custom; return Math.round(Math.min(rtp*0.92,99.9)*100)/100; }
function getRtpHist(rtp,id){
  var seed=getSeed(id); var pts=[]; var base=rtp;
  for(var i=0;i<10;i++){ var d=((seed*(i+1)*7)%21)-10; pts.push(Math.max(50,Math.min(200,base+d))); base=base+((seed*(i+3))%7)-3; }
  return pts;
}
function getRandSym(rtp,seed){
  var hi=rtp>=110?60:rtp>=95?40:rtp>=85?25:15;
  var roll=(seed*7+seed%13)%100;
  if(roll<hi) return SYMS[Math.floor(roll/hi*3)%3];
  return SYMS[3+((seed+roll)%(SYMS.length-3))];
}

/* ── PARTICLES ── */
function Particles() {
  var items = [0,1,2,3,4,5,6,7,8,9,10,11];
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:1,overflow:"hidden"}}>
      {items.map(function(i){
        var left=(i*83+17)%100;
        var delay=i*0.7;
        var dur=3+i*0.4;
        var anim=(i%2===0?"pf0":"pf1")+" "+dur+"s "+delay+"s ease-out infinite";
        var bg=i%3===0?"#c9a84c":i%3===1?"rgba(255,45,85,0.7)":"rgba(168,216,255,0.5)";
        return (
          <div key={i} style={{position:"absolute",bottom:"15%",left:left+"%",
            width:"2px",height:"2px",borderRadius:"50%",background:bg,animation:anim}}/>
        );
      })}
    </div>
  );
}

/* ── SLOT MACHINE ── */
function SlotMachine(props) {
  var rtp=props.rtp; var machineId=props.machineId;
  var seed=getSeed(machineId);
  function initGrid(){
    var g=[]; for(var r=0;r<3;r++){var row=[];for(var c=0;c<5;c++)row.push(getRandSym(rtp,seed+r*5+c));g.push(row);}return g;
  }
  var sg=useState(initGrid()); var grid=sg[0]; var setGrid=sg[1];
  var ss=useState(false);      var spinning=ss[0]; var setSpinning=ss[1];
  var sr=useState(null);       var result=sr[0];   var setResult=sr[1];
  var sc=useState(0);          var cnt=sc[0];      var setCnt=sc[1];

  function doSpin(){
    if(spinning)return;
    setSpinning(true); setResult(null);
    var nc=cnt+1; setCnt(nc);
    setTimeout(function(){
      var ng=[]; var ns=seed+nc*17;
      var isWin=rtp>=110?(Math.random()<0.55):rtp>=95?(Math.random()<0.35):rtp>=85?(Math.random()<0.2):(Math.random()<0.1);
      var isBig=rtp>=130?(Math.random()<0.3):rtp>=110?(Math.random()<0.15):false;
      for(var r=0;r<3;r++){
        var row=[];
        for(var c=0;c<5;c++){
          if(isWin&&r===1)row.push(isBig?SYMS[0]:SYMS[Math.floor(Math.random()*3)]);
          else row.push(getRandSym(rtp,ns+r*5+c+nc*3));
        }
        ng.push(row);
      }
      var mid=ng[1]; var mc=1; for(var i=1;i<5;i++){if(mid[i].name===mid[0].name)mc++;else break;}
      var res=null;
      if(isBig&&mc>=3)res={type:"BIG WIN",color:"#ff2d55",mult:Math.floor(rtp/10)};
      else if(isWin&&mc>=3)res={type:"WIN",color:"#c9a84c",mult:Math.floor(rtp/20)};
      else if(mc>=2)res={type:"小贏",color:"#9b8fd4",mult:1};
      setGrid(ng); setResult(res); setSpinning(false);
    },900);
  }

  var bC=rtp>=110?"rgba(255,45,85,0.38)":rtp>=95?"rgba(201,168,76,0.32)":"rgba(201,168,76,0.18)";
  var tG=rtp>=110?"linear-gradient(90deg,transparent,#ff2d55,#ff6b35,transparent)":"linear-gradient(90deg,transparent,#c9a84c,#f0d080,transparent)";
  var bG=spinning?"rgba(201,168,76,0.07)":rtp>=110?"linear-gradient(135deg,#ff2d55,#c0003a)":rtp>=95?"linear-gradient(135deg,#c9a84c,#8a6a20)":"linear-gradient(135deg,#6a5acd,#4a3a9a)";

  return (
    <div style={{borderRadius:"16px",padding:"16px",marginBottom:"14px",position:"relative",overflow:"hidden",
      background:"linear-gradient(160deg,#0e0a1a,#150c10)",border:"1px solid "+bC,
      boxShadow:"0 0 24px rgba(201,168,76,0.04),inset 0 1px 0 rgba(201,168,76,0.1)"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",background:tG}}/>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"12px"}}>
        <div style={{fontSize:"0.78rem",fontWeight:600,color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.12em"}}>⚜ 拉霸機模擬</div>
        <div style={{fontSize:"0.54rem",color:"rgba(201,168,76,0.38)",letterSpacing:"0.1em"}}>ROOM {machineId}</div>
      </div>

      <div style={{background:"linear-gradient(180deg,#020108,#060310)",borderRadius:"10px",padding:"8px",
        marginBottom:"12px",border:"1px solid rgba(201,168,76,0.09)",position:"relative",
        boxShadow:"inset 0 2px 12px rgba(0,0,0,0.8)"}}>
        <div style={{position:"absolute",left:0,right:0,height:"2px",zIndex:5,pointerEvents:"none",
          background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.22),transparent)",
          animation:"scan 3s linear infinite"}}/>
        {result&&<div style={{position:"absolute",left:"8px",right:"8px",top:"calc(33.33% + 8px)",
          height:"33.33%",background:"rgba(201,168,76,0.04)",
          border:"1px solid rgba(201,168,76,0.18)",borderRadius:"6px",zIndex:1,animation:"wf 0.5s ease 4"}}/>}

        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:"4px"}}>
          {grid.map(function(row,ri){
            return row.map(function(sym,ci){
              var isMid=ri===1;
              return (
                <div key={ri+"-"+ci} style={{
                  background:isMid?"rgba(201,168,76,0.04)":"rgba(255,255,255,0.02)",
                  borderRadius:"7px",padding:"7px 3px",textAlign:"center",
                  border:"1px solid "+(isMid?"rgba(201,168,76,0.14)":"rgba(255,255,255,0.03)"),
                  opacity:spinning?0.3:1,transition:"opacity 0.4s",position:"relative",zIndex:2}}>
                  <div style={{fontSize:isMid?"1.5rem":"1rem",
                    filter:isMid?"drop-shadow(0 0 8px "+sym.color+"77)":"none"}}>{sym.emoji}</div>
                  {isMid&&<div style={{fontSize:"0.3rem",color:sym.color,fontFamily:"Rajdhani,sans-serif",
                    marginTop:"2px",letterSpacing:"0.05em"}}>{sym.name}</div>}
                </div>
              );
            });
          })}
        </div>

        {spinning&&(
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",
            justifyContent:"center",background:"rgba(2,1,8,0.8)",borderRadius:"10px",zIndex:10}}>
            <div style={{textAlign:"center"}}>
              <div style={{display:"flex",gap:"5px",justifyContent:"center",marginBottom:"6px"}}>
                {[0,1,2,3,4].map(function(i){
                  return <div key={i} style={{width:"6px",height:"6px",borderRadius:"50%",
                    background:"#c9a84c",animation:"pulse 0.5s "+i*0.1+"s ease infinite"}}/>;
                })}
              </div>
              <div style={{fontSize:"0.6rem",color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.15em"}}>SPINNING</div>
            </div>
          </div>
        )}
      </div>

      <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"10px"}}>
        <div style={{flex:1,height:"1px",background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.18))"}}/>
        <div style={{fontSize:"0.44rem",color:"rgba(201,168,76,0.38)",letterSpacing:"0.2em",flexShrink:0}}>連線區</div>
        <div style={{flex:1,height:"1px",background:"linear-gradient(90deg,rgba(201,168,76,0.18),transparent)"}}/>
      </div>

      {result&&(
        <div style={{textAlign:"center",padding:"10px",borderRadius:"8px",marginBottom:"10px",
          background:result.type==="BIG WIN"?"rgba(255,45,85,0.1)":"rgba(201,168,76,0.07)",
          border:"1px solid "+(result.type==="BIG WIN"?"rgba(255,45,85,0.35)":"rgba(201,168,76,0.28)")}}>
          <div style={{fontSize:result.type==="BIG WIN"?"1.1rem":"0.9rem",fontWeight:700,
            color:result.color,fontFamily:"Cinzel,serif",letterSpacing:"0.1em"}}>{result.type} !</div>
          <div style={{fontSize:"0.62rem",color:"rgba(201,168,76,0.55)",marginTop:"2px"}}>x{result.mult}</div>
        </div>
      )}
      {(!result&&!spinning&&cnt>0)&&(
        <div style={{textAlign:"center",padding:"8px",borderRadius:"8px",marginBottom:"10px",
          background:"rgba(74,96,128,0.05)",border:"1px solid rgba(74,96,128,0.14)"}}>
          <div style={{fontSize:"0.64rem",color:"#4a6080"}}>未中獎，繼續加油！</div>
        </div>
      )}

      <button onClick={doSpin} disabled={spinning} style={{width:"100%",padding:"13px",borderRadius:"10px",
        border:"none",fontWeight:700,fontSize:"0.9rem",letterSpacing:"0.08em",fontFamily:"Cinzel,serif",
        background:bG,color:spinning?"rgba(201,168,76,0.28)":"#fff",
        boxShadow:spinning?"none":rtp>=110?"0 4px 24px rgba(255,45,85,0.28)":"0 4px 24px rgba(201,168,76,0.18)"}}>
        {spinning?"轉動中...":"旋轉"}
      </button>
      <div style={{textAlign:"center",fontSize:"0.44rem",color:"rgba(201,168,76,0.22)",
        marginTop:"6px",letterSpacing:"0.1em"}}>已旋轉 {cnt} 次 · 僅供模擬娛樂</div>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"1px",
        background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.12),transparent)"}}/>
    </div>
  );
}

/* ── DONUT CHART ── */
function DonutChart(props) {
  var rtp=props.rtp; var burst=props.burst;
  var s=gsc(rtp); var R=42,CX=60,CY=60,circ=2*Math.PI*R;
  var pct=Math.min(burst,100)/100;
  return (
    <div style={{borderRadius:"16px",padding:"16px",marginBottom:"14px",position:"relative",
      background:"linear-gradient(160deg,#0e0a1a,#100d08)",
      border:"1px solid rgba(201,168,76,0.16)",boxShadow:"inset 0 1px 0 rgba(201,168,76,0.07)"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",
        background:"linear-gradient(90deg,transparent,#c9a84c,transparent)"}}/>
      <div style={{fontSize:"0.72rem",fontWeight:600,color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.12em",marginBottom:"12px"}}>⊕ 爆分機率分析</div>
      <div style={{display:"flex",alignItems:"center",gap:"18px"}}>
        <div style={{flexShrink:0}}>
          <svg viewBox="0 0 120 120" width="120" height="120">
            <defs>
              <linearGradient id="dg1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={grc(rtp)}/>
                <stop offset="100%" stopColor={grc(rtp)+"55"}/>
              </linearGradient>
            </defs>
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(201,168,76,0.07)" strokeWidth="10"/>
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="url(#dg1)" strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={Math.round(pct*circ)+" "+circ}
              transform={"rotate(-90 "+CX+" "+CY+")"}/>
            <text x={CX} y={CY-8} textAnchor="middle" fontFamily="Cinzel,serif"
              fontSize="13" fontWeight="700" fill={grc(rtp)}>{burst}%</text>
            <text x={CX} y={CY+6} textAnchor="middle" fontFamily="Rajdhani,sans-serif"
              fontSize="7" fill="rgba(201,168,76,0.45)">爆分機率</text>
            <text x={CX} y={CY+20} textAnchor="middle" fontFamily="Cinzel,serif"
              fontSize="8" fill="rgba(201,168,76,0.65)">{s}★ {gsl(s)}</text>
          </svg>
        </div>
        <div style={{flex:1}}>
          {[{label:"爆分機率",val:burst+"%",c:grc(rtp),p:Math.min(burst,100)},
            {label:"剩餘空間",val:(100-Math.min(burst,100)).toFixed(1)+"%",c:"rgba(201,168,76,0.14)",p:100-Math.min(burst,100)},
          ].map(function(item){
            return (
              <div key={item.label} style={{marginBottom:"9px"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:"4px"}}>
                  <span style={{fontSize:"0.6rem",color:item.c}}>{item.label}</span>
                  <span style={{fontSize:"0.6rem",fontWeight:700,color:item.c,fontFamily:"Cinzel,serif"}}>{item.val}</span>
                </div>
                <div style={{height:"4px",background:"rgba(255,255,255,0.04)",borderRadius:"2px",overflow:"hidden"}}>
                  <div style={{width:item.p+"%",height:"100%",background:item.c,borderRadius:"2px"}}/>
                </div>
              </div>
            );
          })}
          <div style={{marginTop:"10px",padding:"8px 12px",borderRadius:"8px",
            background:"rgba(201,168,76,0.04)",border:"1px solid rgba(201,168,76,0.1)"}}>
            <div style={{fontSize:"0.46rem",color:"rgba(201,168,76,0.38)",marginBottom:"2px"}}>RTP 數值</div>
            <div style={{fontSize:"1rem",fontWeight:700,color:grc(rtp),fontFamily:"Cinzel,serif"}}>{rtp}%</div>
          </div>
        </div>
      </div>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"1px",
        background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.1),transparent)"}}/>
    </div>
  );
}

/* ── RTP CHART ── */
function RtpChart(props) {
  var rtp=props.rtp; var machineId=props.machineId;
  var pts=getRtpHist(rtp,machineId); var avg=parseFloat(AVG);
  var W=300,H=100,PX=28,PY=12;
  var minV=Math.min.apply(null,pts)-5; var maxV=Math.max.apply(null,pts)+5;
  minV=Math.min(minV,avg-5); maxV=Math.max(maxV,avg+5);
  function cx(i){return PX+(i/(pts.length-1))*(W-PX*2);}
  function cy(v){return H-PY-((v-minV)/(maxV-minV))*(H-PY*2);}
  var ptStr=pts.map(function(v,i){return cx(i)+","+cy(v);}).join(" ");
  var areaStr=cx(0)+","+cy(minV)+" "+ptStr+" "+cx(pts.length-1)+","+cy(minV);
  var avgY=cy(avg); var rtpY=cy(rtp);
  var maxPt=Math.max.apply(null,pts); var minPt=Math.min.apply(null,pts);
  return (
    <div style={{borderRadius:"16px",padding:"16px",marginBottom:"14px",position:"relative",
      background:"linear-gradient(160deg,#080d14,#0a0a12)",
      border:"1px solid rgba(201,168,76,0.12)",boxShadow:"inset 0 1px 0 rgba(201,168,76,0.06)"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",
        background:"linear-gradient(90deg,transparent,rgba(168,216,255,0.35),transparent)"}}/>
      <div style={{fontSize:"0.72rem",fontWeight:600,color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.12em",marginBottom:"10px"}}>◈ RTP 趨勢走勢</div>
      <svg viewBox={"0 0 "+W+" "+H} style={{width:"100%",height:"110px"}} preserveAspectRatio="none">
        <defs>
          <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={grc(rtp)} stopOpacity="0.26"/>
            <stop offset="100%" stopColor={grc(rtp)} stopOpacity="0.01"/>
          </linearGradient>
          <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(168,216,255,0.75)"/>
            <stop offset="50%" stopColor={grc(rtp)}/>
            <stop offset="100%" stopColor="#c9a84c"/>
          </linearGradient>
        </defs>
        <polygon points={areaStr} fill="url(#ag1)"/>
        <line x1={PX} y1={avgY} x2={W-PX} y2={avgY} stroke="rgba(168,216,255,0.22)" strokeWidth="1" strokeDasharray="4,4"/>
        <text x={W-PX-2} y={avgY-4} textAnchor="end" fill="rgba(168,216,255,0.38)" fontSize="7" fontFamily="Cinzel,serif">均 {avg}%</text>
        <line x1={PX} y1={rtpY} x2={W-PX} y2={rtpY} stroke={grc(rtp)+"44"} strokeWidth="1" strokeDasharray="2,5"/>
        <text x={PX+2} y={rtpY-4} fill={grc(rtp)+"77"} fontSize="7" fontFamily="Cinzel,serif">RTP {rtp}%</text>
        <polyline points={ptStr} fill="none" stroke="url(#lg1)" strokeWidth="2" strokeLinejoin="round"/>
        {pts.map(function(v,i){
          if(v!==maxPt&&v!==minPt)return null;
          return <circle key={i} cx={cx(i)} cy={cy(v)} r="3.5" fill={grc(rtp)} stroke="#05030a" strokeWidth="1.5"/>;
        })}
      </svg>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:"4px"}}>
        <span style={{fontSize:"0.42rem",color:"rgba(201,168,76,0.22)"}}>過去10轉</span>
        <span style={{fontSize:"0.42rem",color:"rgba(201,168,76,0.22)"}}>最新</span>
      </div>
    </div>
  );
}

/* ── DEEP AI ANALYSIS ── */
function DeepAI(props) {
  var m=props.m; var burst=props.burst; var custom=props.custom;
  var sl=useState(false); var loading=sl[0]; var setLoading=sl[1];
  var sr=useState(null);  var result=sr[0];  var setResult=sr[1];
  var sd=useState(false); var done=sd[0];    var setDone=sd[1];
  var su=useState({todayBet:"",score30:"",freeLeft:"",prevSpin1:"",prevSpin2:""});
  var userIn=su[0]; var setUserIn=su[1];
  var se=useState(false); var showIn=se[0]; var setShowIn=se[1];

  function updateIn(key,val){
    var n=Object.assign({},userIn); n[key]=val; setUserIn(n);
  }

  function runDeepAI(){
    if(loading)return;
    setLoading(true); setResult(null); setDone(false);
    setTimeout(function(){
      var rtp=m.rtp; var avg=parseFloat(AVG);
      var diff=(rtp-avg).toFixed(2);
      var diffSign=parseFloat(diff)>0?"+":"";
      var trend="";
      if(rtp>=130)trend="超強爆發態勢，遠超全站平均，屬頂級熱機。";
      else if(rtp>=110)trend="明顯高於平均，正處於活躍派彩週期。";
      else if(rtp>=95)trend="略高於平均，具備一定爆發潛力。";
      else if(rtp>=85)trend="接近平均水平，屬正常運行狀態。";
      else if(rtp>=75)trend="低於平均，目前偏冷，需謹慎評估。";
      else trend="顯著低於平均，建議暫時觀望。";
      var burstLevel="";
      if(burst>=95)burstLevel="極高，幾乎確定處於派彩週期。";
      else if(burst>=85)burstLevel="高，爆發訊號強烈。";
      else if(burst>=75)burstLevel="中高，有明顯爆發傾向。";
      else if(burst>=65)burstLevel="中等，需持續觀察。";
      else burstLevel="偏低，建議等待更佳時機。";
      var ua=[];
      if(userIn.todayBet&&parseFloat(userIn.todayBet)>0){
        var bet=parseFloat(userIn.todayBet);
        if(bet>100000)ua.push("今日下注量龐大（"+Math.round(bet).toLocaleString()+"點），機台活躍度極高，數據具高度參考價值。");
        else if(bet>50000)ua.push("今日下注量充足（"+Math.round(bet).toLocaleString()+"點），樣本數據可信度高。");
        else ua.push("今日下注量（"+Math.round(bet).toLocaleString()+"點），樣本仍在累積中，建議持續觀察。");
      }
      if(userIn.score30&&parseFloat(userIn.score30)>0){
        var s30=parseFloat(userIn.score30);
        if(s30>rtp)ua.push("近30天得分率"+s30+"%高於今日RTP"+rtp+"%，機台近期略有回落，後續可能回升。");
        else if(s30<rtp-5)ua.push("近30天得分率"+s30+"%低於今日"+rtp+"%，機台近期明顯回升，動能強勁。");
        else ua.push("近30天得分率"+s30+"%與今日RTP相近，機台表現穩定。");
      }
      if(userIn.freeLeft&&parseInt(userIn.freeLeft)>0){
        var fl=parseInt(userIn.freeLeft);
        if(fl>=100)ua.push("免費遊戲剩餘"+fl+"轉（大量），為絕佳進場時機，強烈建議把握。");
        else if(fl>=50)ua.push("免費遊戲剩餘"+fl+"轉，仍有相當爆發空間。");
        else ua.push("免費遊戲剩餘"+fl+"轉，建議快速把握剩餘機會。");
      }
      if(userIn.prevSpin1&&parseInt(userIn.prevSpin1)>0){
        var p1=parseInt(userIn.prevSpin1); var p2=parseInt(userIn.prevSpin2)||0;
        if(p1<10)ua.push("前一次免費遊戲僅"+p1+"轉開出，週期短，下一次爆發機率提升。");
        else if(p1>50)ua.push("前一次免費遊戲"+p1+"轉開出，為長週期機台，需耐心等待。");
        if(p2>0&&p2<p1)ua.push("前二次（"+p2+"轉）到前一次（"+p1+"轉）有縮短趨勢，爆發頻率可能提升。");
        else if(p2>0&&p2>p1)ua.push("免費週期有拉長趨勢，建議調整進場策略。");
      }
      var score=0;
      if(rtp>=130)score+=4; else if(rtp>=110)score+=3; else if(rtp>=95)score+=2; else if(rtp>=85)score+=1;
      if(burst>=85)score+=3; else if(burst>=70)score+=2; else if(burst>=60)score+=1;
      if(userIn.freeLeft&&parseInt(userIn.freeLeft)>=100)score+=2;
      else if(userIn.freeLeft&&parseInt(userIn.freeLeft)>=50)score+=1;
      var recommend="";
      if(score>=7)recommend="綜合評估極佳，強烈建議立即進場把握機會！";
      else if(score>=5)recommend="綜合評估良好，建議積極進場觀察。";
      else if(score>=3)recommend="綜合評估普通，可小額試探，隨時準備撤出。";
      else recommend="綜合評估偏低，建議繼續觀察，等待更佳時機。";
      var d=new Date();
      var t=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")+":"+String(d.getSeconds()).padStart(2,"0");
      setResult({rtp:rtp,burst:burst,diff:diff,diffSign:diffSign,trend:trend,burstLevel:burstLevel,ua:ua,recommend:recommend,score:score,custom:custom,time:t});
      setDone(true); setLoading(false);
    },1800);
  }

  var IS2={background:"rgba(0,0,0,0.45)",border:"1px solid rgba(201,168,76,0.18)",
    borderRadius:"7px",color:"#e8d5a0",padding:"8px 10px",
    fontFamily:"Rajdhani,sans-serif",fontSize:"0.8rem",width:"100%"};
  var fields=[
    {key:"todayBet",label:"今日下注總額（點）",ph:"例：30982"},
    {key:"score30",label:"近30天得分率（%）",ph:"例：96.56"},
    {key:"freeLeft",label:"免費遊戲剩餘（轉）",ph:"例：102"},
    {key:"prevSpin1",label:"前一次免費轉數",ph:"例：12"},
  ];

  return (
    <div style={{borderRadius:"16px",padding:"16px",marginBottom:"14px",position:"relative",overflow:"hidden",
      background:"linear-gradient(160deg,#0a0814,#100a06)",
      border:"1px solid rgba(201,168,76,0.22)",
      boxShadow:"0 0 24px rgba(201,168,76,0.05),inset 0 1px 0 rgba(201,168,76,0.1)"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",
        background:"linear-gradient(90deg,transparent,#c9a84c,#f0d080,#c9a84c,transparent)"}}/>

      <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"14px"}}>
        <div style={{width:"34px",height:"34px",borderRadius:"10px",flexShrink:0,
          background:"linear-gradient(135deg,#c9a84c,#8a6a20)",
          display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem"}}>🧠</div>
        <div>
          <div style={{fontSize:"0.82rem",fontWeight:700,color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.1em"}}>深度 AI 分析</div>
          <div style={{fontSize:"0.56rem",color:"rgba(201,168,76,0.42)",fontFamily:"Rajdhani,sans-serif",marginTop:"2px"}}>輸入實際數據，獲得更精準的分析建議</div>
        </div>
        <div style={{flex:1}}/>
        <button onClick={function(){setShowIn(!showIn);}} style={{
          padding:"5px 12px",borderRadius:"6px",border:"1px solid rgba(201,168,76,0.25)",
          background:showIn?"rgba(201,168,76,0.12)":"rgba(201,168,76,0.05)",
          color:"#c9a84c",fontFamily:"Cinzel,serif",fontSize:"0.6rem"}}>
          {showIn?"收起 ▲":"輸入數據 ▼"}
        </button>
      </div>

      {showIn&&(
        <div style={{background:"rgba(0,0,0,0.3)",borderRadius:"10px",padding:"13px",
          marginBottom:"14px",border:"1px solid rgba(201,168,76,0.1)"}}>
          <div style={{fontSize:"0.58rem",color:"rgba(201,168,76,0.45)",fontFamily:"Cinzel,serif",letterSpacing:"0.1em",marginBottom:"10px"}}>— 填入您看到的實際數據 —</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
            {fields.map(function(f){return(
              <div key={f.key}>
                <div style={{fontSize:"0.5rem",color:"rgba(201,168,76,0.42)",fontFamily:"Cinzel,serif",marginBottom:"4px"}}>{f.label}</div>
                <input type="number" placeholder={f.ph} value={userIn[f.key]}
                  onChange={function(e){updateIn(f.key,e.target.value);}} style={IS2}/>
              </div>
            );})}
          </div>
          <div style={{marginTop:"8px"}}>
            <div style={{fontSize:"0.5rem",color:"rgba(201,168,76,0.42)",fontFamily:"Cinzel,serif",marginBottom:"4px"}}>前二次免費轉數</div>
            <input type="number" placeholder="例：36" value={userIn.prevSpin2}
              onChange={function(e){updateIn("prevSpin2",e.target.value);}} style={IS2}/>
          </div>
          {custom===null&&(
            <div style={{marginTop:"8px",padding:"7px 10px",borderRadius:"6px",
              background:"rgba(201,168,76,0.04)",border:"1px solid rgba(201,168,76,0.1)"}}>
              <div style={{fontSize:"0.54rem",color:"rgba(201,168,76,0.45)",fontFamily:"Rajdhani,sans-serif"}}>
                💡 在上方「手動輸入爆分機率」填入實際數值可讓分析更準確
              </div>
            </div>
          )}
        </div>
      )}

      {loading&&(
        <div style={{padding:"22px 0",textAlign:"center"}}>
          <div style={{display:"flex",gap:"5px",justifyContent:"center",marginBottom:"10px"}}>
            {[0,1,2,3,4].map(function(i){
              return <div key={i} style={{width:"7px",height:"7px",borderRadius:"50%",
                background:"#c9a84c",animation:"pulse 0.6s "+i*0.12+"s ease infinite"}}/>;
            })}
          </div>
          <div style={{fontSize:"0.68rem",color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.15em"}}>深度分析中...</div>
        </div>
      )}

      {result&&!loading&&(
        <div className="fadeUp">
          <div style={{textAlign:"center",marginBottom:"12px",padding:"13px",borderRadius:"10px",
            background:result.score>=7?"rgba(201,168,76,0.08)":result.score>=5?"rgba(168,216,255,0.05)":"rgba(74,96,128,0.05)",
            border:"1px solid "+(result.score>=7?"rgba(201,168,76,0.28)":result.score>=5?"rgba(168,216,255,0.18)":"rgba(74,96,128,0.14)")}}>
            <div style={{fontSize:"0.54rem",color:"rgba(201,168,76,0.42)",fontFamily:"Cinzel,serif",letterSpacing:"0.12em",marginBottom:"6px"}}>綜合評估分數</div>
            <div style={{display:"flex",justifyContent:"center",gap:"3px",marginBottom:"8px"}}>
              {[1,2,3,4,5,6,7,8].map(function(i){
                return <div key={i} style={{width:"22px",height:"7px",borderRadius:"3px",
                  background:i<=result.score
                    ?(result.score>=7?"#c9a84c":result.score>=5?"#a8d8ff":"#6a7aaa")
                    :"rgba(255,255,255,0.05)"}}/>;
              })}
            </div>
            <div style={{fontSize:"0.82rem",fontWeight:700,fontFamily:"Cinzel,serif",
              color:result.score>=7?"#c9a84c":result.score>=5?"#a8d8ff":"#6a7aaa"}}>
              {result.score>=7?"⭐ 強烈推薦":result.score>=5?"✅ 建議進場":result.score>=3?"⚠️ 謹慎觀察":"❌ 建議觀望"}
            </div>
          </div>

          {[{title:"📊 RTP 狀態",content:"本機台 RTP "+result.rtp+"%，較全站平均（"+AVG+"%）"+result.diffSign+result.diff+"%。"+result.trend},
            {title:"💥 爆分機率",content:"目前爆分機率 "+result.burst+"%"+(result.custom!==null?"（手動輸入，高精準度）":"（模擬推算）")+"，評估："+result.burstLevel},
          ].map(function(sec){
            return(
              <div key={sec.title} style={{marginBottom:"9px",padding:"11px",borderRadius:"8px",
                background:"rgba(0,0,0,0.22)",border:"1px solid rgba(201,168,76,0.09)"}}>
                <div style={{fontSize:"0.62rem",fontWeight:700,color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.08em",marginBottom:"5px"}}>{sec.title}</div>
                <div style={{fontSize:"0.75rem",color:"rgba(232,213,160,0.78)",fontFamily:"Rajdhani,sans-serif",lineHeight:"1.7"}}>{sec.content}</div>
              </div>
            );
          })}

          {result.ua.length>0&&(
            <div style={{marginBottom:"9px",padding:"11px",borderRadius:"8px",
              background:"rgba(168,216,255,0.04)",border:"1px solid rgba(168,216,255,0.1)"}}>
              <div style={{fontSize:"0.62rem",fontWeight:700,color:"#a8d8ff",fontFamily:"Cinzel,serif",letterSpacing:"0.08em",marginBottom:"7px"}}>📋 您的數據分析</div>
              {result.ua.map(function(line,i){
                return(
                  <div key={i} style={{display:"flex",gap:"7px",marginBottom:"5px",alignItems:"flex-start"}}>
                    <span style={{color:"#a8d8ff",flexShrink:0,fontSize:"0.7rem"}}>▸</span>
                    <div style={{fontSize:"0.73rem",color:"rgba(232,213,160,0.72)",fontFamily:"Rajdhani,sans-serif",lineHeight:"1.6"}}>{line}</div>
                  </div>
                );
              })}
            </div>
          )}

          <div style={{padding:"12px",borderRadius:"10px",
            background:result.score>=7?"rgba(201,168,76,0.08)":"rgba(74,96,128,0.06)",
            border:"2px solid "+(result.score>=7?"rgba(201,168,76,0.32)":"rgba(74,96,128,0.18)"),
            boxShadow:result.score>=7?"0 0 16px rgba(201,168,76,0.08)":"none"}}>
            <div style={{fontSize:"0.58rem",color:"rgba(201,168,76,0.45)",fontFamily:"Cinzel,serif",letterSpacing:"0.1em",marginBottom:"5px"}}>🎯 AI 最終建議</div>
            <div style={{fontSize:"0.8rem",color:result.score>=7?"#c9a84c":"#a8b8c8",
              fontFamily:"Rajdhani,sans-serif",fontWeight:600,lineHeight:"1.7"}}>{result.recommend}</div>
            <div style={{fontSize:"0.48rem",color:"rgba(201,168,76,0.25)",fontFamily:"Cinzel,serif",marginTop:"7px",textAlign:"right"}}>分析時間 {result.time} · 僅供參考</div>
          </div>
        </div>
      )}

      <button onClick={runDeepAI} disabled={loading} style={{
        width:"100%",marginTop:"12px",padding:"12px",borderRadius:"10px",border:"none",
        background:loading?"rgba(201,168,76,0.06)":"linear-gradient(135deg,rgba(201,168,76,0.55),rgba(140,100,20,0.45))",
        color:loading?"rgba(201,168,76,0.28)":"#fff",fontFamily:"Cinzel,serif",
        fontSize:"0.82rem",fontWeight:700,letterSpacing:"0.08em",
        boxShadow:loading?"none":"0 4px 20px rgba(201,168,76,0.18)"}}>
        {loading?"⏳ 深度分析中...":done?"↻ 重新深度分析":"🧠 開始深度 AI 分析"}
      </button>

      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"1px",
        background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.15),transparent)"}}/>
    </div>
  );
}

/* ── ROOM DETAIL ── 獨立在 App 外 */
function RoomDetail(props) {
  var m=props.m; var onClose=props.onClose; var burstMap=props.burstMap; var setBurstMap=props.setBurstMap;
  var se=useState(false); var editMode=se[0]; var setEditMode=se[1];
  var sv=useState(""); var editVal=sv[0]; var setEditVal=sv[1];
  var custom=burstMap[m.id]!==undefined?burstMap[m.id]:null;
  var burst=getBurst(m.rtp,custom); var signal=getSignal(m.rtp);
  var seed=getSeed(m.id); var grade=getGrade(m.rtp); var s=gsc(m.rtp);
  var sC=pick(S_COMBOS,seed); var aC=pick(A_COMBOS,seed+1);
  var bC=pick(B_COMBOS,seed+2); var dMsg=pick(DETECT,seed+3);

  function saveBurst(){
    var v=parseFloat(editVal); if(isNaN(v)||v<0||v>300){setEditVal("");return;}
    var nb=Object.assign({},burstMap); nb[m.id]=v; setBurstMap(nb); setEditMode(false);
  }
  function clearBurst(){
    var nb=Object.assign({},burstMap); delete nb[m.id]; setBurstMap(nb); setEditMode(false); setEditVal("");
  }

  var gBg=grade==="S"?"linear-gradient(135deg,#ff2d55,#8b0020)":grade==="A"?"linear-gradient(135deg,#c9a84c,#7a5e1a)":"rgba(155,143,212,0.22)";
  var gBd=grade==="S"?"rgba(255,45,85,0.45)":grade==="A"?"rgba(201,168,76,0.45)":"rgba(155,143,212,0.28)";
  var topL=m.rtp>=110?"linear-gradient(90deg,transparent,#ff2d55,#ff6b35,#ffa500,transparent)":"linear-gradient(90deg,transparent,#c9a84c,#f0d080,#c9a84c,transparent)";

  return (
    <div className="slideR" style={{position:"fixed",inset:0,zIndex:200,overflowY:"auto",paddingBottom:"30px",
      background:"linear-gradient(160deg,#05030a 0%,#080510 40%,#050308 100%)"}}>
      <style>{CSS}</style>

      <div style={{position:"fixed",top:"10%",right:"-10%",width:"260px",height:"260px",borderRadius:"50%",
        background:"radial-gradient(circle,rgba(201,168,76,0.05),transparent 70%)",pointerEvents:"none"}}/>
      <div style={{position:"fixed",bottom:"20%",left:"-5%",width:"200px",height:"200px",borderRadius:"50%",
        background:"radial-gradient(circle,rgba(255,45,85,0.04),transparent 70%)",pointerEvents:"none"}}/>

      {/* header */}
      <div style={{position:"sticky",top:0,zIndex:10,backdropFilter:"blur(20px)",
        background:"rgba(5,3,10,0.88)",borderBottom:"1px solid rgba(201,168,76,0.13)",
        padding:"12px 16px",display:"flex",alignItems:"center",gap:"12px"}}>
        <button onClick={onClose} style={{width:"36px",height:"36px",borderRadius:"50%",flexShrink:0,
          border:"1px solid rgba(201,168,76,0.28)",background:"rgba(201,168,76,0.06)",
          color:"#c9a84c",fontSize:"1.1rem",boxShadow:"0 0 10px rgba(201,168,76,0.08)"}}>{"<"}</button>
        <div style={{fontSize:"1rem",fontWeight:700,fontFamily:"Cinzel,serif",letterSpacing:"0.1em",
          background:"linear-gradient(90deg,#f0d080,#c9a84c)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>房號 {m.id}</div>
        <div style={{flex:1}}/>
        <div style={{padding:"4px 12px",borderRadius:"4px",background:gBg,border:"1px solid "+gBd}}>
          <span style={{fontSize:"0.65rem",fontWeight:700,color:"#fff",fontFamily:"Cinzel,serif",letterSpacing:"0.1em"}}>{grade} 級</span>
        </div>
      </div>

      <div style={{padding:"16px",position:"relative",zIndex:1}}>
        {/* burst hero */}
        <div style={{borderRadius:"18px",padding:"24px",marginBottom:"14px",textAlign:"center",
          position:"relative",overflow:"hidden",
          background:"linear-gradient(160deg,#100a08,#0a0810)",
          border:"1px solid "+(m.rtp>=110?"rgba(255,45,85,0.32)":"rgba(201,168,76,0.22)"),
          boxShadow:m.rtp>=130?"0 0 40px rgba(255,45,85,0.1)":m.rtp>=110?"0 0 24px rgba(255,107,53,0.07)":"0 0 16px rgba(201,168,76,0.04)"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"2px",background:topL}}/>
          <div style={{position:"absolute",top:"12px",left:"12px",fontSize:"0.8rem",opacity:0.2}}>✦</div>
          <div style={{position:"absolute",top:"12px",right:"12px",fontSize:"0.8rem",opacity:0.2}}>✦</div>
          <div style={{fontSize:"0.6rem",color:"rgba(201,168,76,0.42)",fontFamily:"Rajdhani,sans-serif",
            letterSpacing:"0.25em",marginBottom:"10px"}}>{custom!==null?"— 手動輸入 —":"— 爆分機率 —"}</div>
          <div className={m.rtp>=110?"rg":"gg"} style={{
            fontFamily:"Cinzel,serif",fontSize:"clamp(2.5rem,9vw,3.5rem)",fontWeight:900,
            color:m.rtp>=130?"#ff2d55":m.rtp>=110?"#ff6b35":"#c9a84c",lineHeight:1,marginBottom:"12px"}}>{burst}%</div>
          <div style={{display:"inline-flex",alignItems:"center",gap:"8px",padding:"5px 14px",
            borderRadius:"20px",background:"rgba(201,168,76,0.06)",border:"1px solid rgba(201,168,76,0.16)"}}>
            <span style={{background:gsg(s),WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              backgroundClip:"text",fontFamily:"Cinzel,serif",fontSize:"0.65rem",fontWeight:700}}>{s}★ {gsl(s)}</span>
            <span style={{fontSize:"0.6rem",color:"rgba(201,168,76,0.35)"}}>·</span>
            <span style={{fontSize:"0.65rem",color:grc(m.rtp),fontFamily:"Cinzel,serif"}}>RTP {m.rtp}%</span>
          </div>
          <div style={{position:"absolute",bottom:0,left:0,right:0,height:"1px",
            background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.16),transparent)"}}/>
        </div>

        <SlotMachine rtp={m.rtp} machineId={m.id}/>
        <DonutChart rtp={m.rtp} burst={burst}/>
        <RtpChart rtp={m.rtp} machineId={m.id}/>

        <DeepAI m={m} burst={burst} custom={custom}/>

        {/* combos */}
        <div style={{borderRadius:"16px",padding:"16px",marginBottom:"14px",position:"relative",
          background:"linear-gradient(160deg,#0c0a14,#100c08)",border:"1px solid rgba(201,168,76,0.14)"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",
            background:"linear-gradient(90deg,transparent,#c9a84c,transparent)"}}/>
          <div style={{fontSize:"0.72rem",fontWeight:600,color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.14em",marginBottom:"12px"}}>⊞ 偵測圖案組合</div>
          {[{label:"S級",combo:sC,tc:"#ff8090",b:"rgba(255,45,85,0.07)",bd:"rgba(255,45,85,0.25)",bg:"linear-gradient(135deg,rgba(255,45,85,0.85),rgba(150,0,40,0.8))"},
            {label:"A級",combo:aC,tc:"#e8c060",b:"rgba(201,168,76,0.06)",bd:"rgba(201,168,76,0.25)",bg:"linear-gradient(135deg,rgba(201,168,76,0.85),rgba(100,70,10,0.8))"},
            {label:"B級",combo:bC,tc:"#b0a8e0",b:"rgba(155,143,212,0.04)",bd:"rgba(155,143,212,0.2)",bg:"rgba(155,143,212,0.22)"},
          ].map(function(item){
            return (
              <div key={item.label} style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"8px",
                padding:"11px 12px",borderRadius:"10px",background:item.b,border:"1px solid "+item.bd}}>
                <div style={{padding:"4px 10px",borderRadius:"5px",flexShrink:0,background:item.bg}}>
                  <span style={{fontSize:"0.6rem",fontWeight:700,color:"#fff",fontFamily:"Cinzel,serif",letterSpacing:"0.08em"}}>{item.label}</span>
                </div>
                <div style={{fontSize:"0.82rem",color:item.tc,fontFamily:"Rajdhani,sans-serif",fontWeight:500}}>{item.combo}</div>
              </div>
            );
          })}
          <div style={{position:"absolute",bottom:0,left:0,right:0,height:"1px",
            background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.1),transparent)"}}/>
        </div>

        {/* signal */}
        <div style={{padding:"16px",borderRadius:"14px",marginBottom:"14px",
          background:signal.bg,border:"1px solid "+signal.bd}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"6px"}}>
            <div style={{width:"7px",height:"7px",borderRadius:"50%",background:signal.color,
              animation:"pulse 1.5s ease infinite"}}/>
            <div style={{fontSize:"0.55rem",color:signal.color,fontFamily:"Cinzel,serif",letterSpacing:"0.15em"}}>SYSTEM DETECTION</div>
          </div>
          <div style={{fontSize:"0.85rem",color:signal.color,fontFamily:"Rajdhani,sans-serif",
            fontWeight:600,lineHeight:"1.6",marginBottom:"6px"}}>{signal.text}</div>
          <div style={{fontSize:"0.7rem",color:"rgba(232,213,160,0.42)",fontFamily:"Rajdhani,sans-serif",lineHeight:"1.5"}}>{dMsg}</div>
        </div>

        {/* manual burst */}
        <div style={{borderRadius:"14px",padding:"16px",position:"relative",overflow:"hidden",
          background:"linear-gradient(160deg,#0c0a0a,#100808)",border:"1px solid rgba(201,168,76,0.16)"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",
            background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.38),transparent)"}}/>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"12px"}}>
            <div style={{fontSize:"0.68rem",color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.12em"}}>✏️ 手動輸入爆分機率</div>
            {custom!==null&&(
              <button onClick={clearBurst} style={{fontSize:"0.58rem",color:"rgba(255,45,85,0.75)",
                background:"transparent",border:"1px solid rgba(255,45,85,0.2)",borderRadius:"4px",
                padding:"2px 8px",fontFamily:"Cinzel,serif"}}>清除</button>
            )}
          </div>
          {editMode?(
            <div style={{display:"flex",gap:"8px",alignItems:"center"}}>
              <input type="number" value={editVal} placeholder="輸入爆分機率..."
                onChange={function(e){setEditVal(e.target.value);}}
                onKeyDown={function(e){if(e.key==="Enter")saveBurst();}}
                style={{background:"rgba(0,0,0,0.5)",border:"1px solid rgba(201,168,76,0.38)",
                  borderRadius:"7px",color:"#c9a84c",padding:"10px 12px",
                  fontSize:"0.95rem",fontWeight:600,fontFamily:"Cinzel,serif",flex:1}} autoFocus/>
              <span style={{color:"#c9a84c",fontWeight:700,fontFamily:"Cinzel,serif"}}>%</span>
              <button onClick={saveBurst} style={{padding:"10px 14px",borderRadius:"7px",border:"none",
                background:"linear-gradient(135deg,#c9a84c,#8a6a20)",color:"#fff",
                fontFamily:"Cinzel,serif",fontSize:"0.7rem",fontWeight:700}}>確認</button>
              <button onClick={function(){setEditMode(false);}} style={{padding:"10px 10px",borderRadius:"7px",
                border:"1px solid rgba(255,255,255,0.08)",background:"transparent",
                color:"rgba(201,168,76,0.35)",fontFamily:"Cinzel,serif",fontSize:"0.7rem"}}>取消</button>
            </div>
          ):(
            <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
              <div style={{flex:1,padding:"11px 14px",background:"rgba(0,0,0,0.4)",borderRadius:"8px",
                border:"1px solid rgba(201,168,76,0.09)"}}>
                {custom!==null
                  ? <span style={{fontSize:"1rem",fontWeight:700,color:"#c9a84c",fontFamily:"Cinzel,serif"}}>{custom}%</span>
                  : <span style={{fontSize:"0.72rem",color:"rgba(201,168,76,0.28)",fontFamily:"Rajdhani,sans-serif"}}>模擬值 {burst}%</span>}
              </div>
              <button onClick={function(){setEditMode(true);setEditVal(custom!==null?String(custom):"");}} style={{
                padding:"11px 16px",borderRadius:"8px",border:"1px solid rgba(201,168,76,0.28)",
                background:"rgba(201,168,76,0.07)",color:"#c9a84c",
                fontFamily:"Cinzel,serif",fontSize:"0.65rem",fontWeight:700,flexShrink:0}}>
                {custom!==null?"修改":"輸入"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── ROOM CARD 獨立在 App 外，透過 props 接收所需資料 ── */
function RoomCard(props) {
  var m=props.m; var alHi=props.alHi; var alLo=props.alLo;
  var burstMap=props.burstMap; var onOpen=props.onOpen;

  var custom=burstMap[m.id]!==undefined?burstMap[m.id]:null;
  var burst=getBurst(m.rtp,custom); var s=gsc(m.rtp);
  var ia=m.rtp>=alHi||m.rtp<=alLo; var seed=getSeed(m.id);
  var grade=getGrade(m.rtp); var sCombo=pick(S_COMBOS,seed); var signal=getSignal(m.rtp);
  var gBg=grade==="S"?"linear-gradient(135deg,rgba(255,45,85,0.85),rgba(120,0,30,0.8))":grade==="A"?"linear-gradient(135deg,rgba(201,168,76,0.85),rgba(100,70,10,0.8))":"rgba(155,143,212,0.18)";
  var gBd=grade==="S"?"rgba(255,45,85,0.38)":grade==="A"?"rgba(201,168,76,0.32)":"rgba(155,143,212,0.22)";
  var tL=m.rtp>=110?"linear-gradient(90deg,transparent,#ff2d55,#ff6b35,transparent)":"linear-gradient(90deg,transparent,#c9a84c,#f0d080,transparent)";

  return (
    <div onClick={function(){onOpen(m);}}
      style={{position:"relative",overflow:"hidden",cursor:"pointer",marginBottom:"12px",
        borderRadius:"14px",padding:"16px",
        background:"linear-gradient(160deg,#0e0a14,#0c0a08)",
        border:"1px solid "+(ia?"rgba(255,45,85,0.38)":m.rtp>=110?"rgba(255,107,53,0.28)":"rgba(201,168,76,0.14)"),
        boxShadow:m.rtp>=130?"0 0 20px rgba(255,45,85,0.08)":m.rtp>=110?"0 0 14px rgba(255,107,53,0.06)":"none",
        animation:ia?"abAnim 2s ease infinite":"none"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",background:tL}}/>
      <div style={{position:"absolute",top:"10px",right:"12px",fontSize:"0.7rem",color:"rgba(201,168,76,0.16)"}}>✦</div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"10px"}}>
        <div>
          <div style={{fontSize:"0.52rem",color:"rgba(201,168,76,0.38)",fontFamily:"Rajdhani,sans-serif",
            letterSpacing:"0.15em",marginBottom:"3px"}}>ROOM NO.</div>
          <div style={{fontSize:"1.2rem",fontWeight:700,fontFamily:"Cinzel,serif",letterSpacing:"0.08em",
            background:"linear-gradient(90deg,#f0d080,#c9a84c)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>{m.id}</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:"0.52rem",color:"rgba(201,168,76,0.38)",fontFamily:"Rajdhani,sans-serif",
            letterSpacing:"0.12em",marginBottom:"2px"}}>{custom!==null?"爆分機率 ✏️":"爆分機率"}</div>
          <div className={m.rtp>=110?"rg":"gg"} style={{
            fontFamily:"Cinzel,serif",fontSize:"1.6rem",fontWeight:900,
            color:m.rtp>=130?"#ff2d55":m.rtp>=110?"#ff6b35":"#c9a84c",lineHeight:1}}>{burst}%</div>
        </div>
      </div>

      <div style={{display:"flex",gap:"7px",marginBottom:"10px",alignItems:"center"}}>
        <div style={{padding:"3px 11px",borderRadius:"4px",background:gBg,border:"1px solid "+gBd,
          boxShadow:grade==="S"?"0 0 10px rgba(255,45,85,0.15)":grade==="A"?"0 0 8px rgba(201,168,76,0.1)":"none"}}>
          <span style={{fontSize:"0.6rem",fontWeight:700,color:"#fff",fontFamily:"Cinzel,serif",letterSpacing:"0.08em"}}>{grade}級 {sCombo}</span>
        </div>
      </div>

      <div style={{padding:"9px 12px",borderRadius:"9px",
        background:signal.bg,border:"1px solid "+signal.bd,
        display:"flex",alignItems:"flex-start",gap:"8px"}}>
        <div style={{width:"6px",height:"6px",borderRadius:"50%",background:signal.color,
          flexShrink:0,marginTop:"3px",animation:"pulse 1.5s ease infinite"}}/>
        <div style={{fontSize:"0.68rem",color:signal.color,fontFamily:"Rajdhani,sans-serif",
          lineHeight:"1.5",fontWeight:500}}>{signal.text}</div>
      </div>

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"10px"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:"4px",padding:"2px 10px",
          borderRadius:"20px",border:"1px solid rgba(201,168,76,0.09)"}}>
          <span style={{fontSize:"0.46rem",fontWeight:700,fontFamily:"Cinzel,serif",
            background:gsg(s),WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
            {s}★ {gsl(s)}
          </span>
        </div>
        <div style={{fontSize:"0.48rem",color:"rgba(201,168,76,0.25)",fontFamily:"Rajdhani,sans-serif"}}>點擊查看詳情 →</div>
      </div>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"1px",
        background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.09),transparent)"}}/>
    </div>
  );
}

/* ── MAIN APP ── */
export default function App() {
  var sNav=useState("home");    var nav=sNav[0];      var setNav=sNav[1];
  var sSrch=useState("");       var srch=sSrch[0];    var setSrch=sSrch[1];
  var sPg=useState("全部");    var pg=sPg[0];         var setPg=sPg[1];
  var sSrt=useState("rtp_desc");var srt=sSrt[0];      var setSrt=sSrt[1];
  var sRoom=useState(null);     var room=sRoom[0];    var setRoom=sRoom[1];
  var sAlHi=useState(120);      var alHi=sAlHi[0];    var setAlHi=sAlHi[1];
  var sAlLo=useState(65);       var alLo=sAlLo[0];    var setAlLo=sAlLo[1];
  var sBM=useState({});         var burstMap=sBM[0];  var setBurstMap=sBM[1];
  var sRef=useState(false);     var refreshing=sRef[0];var setRefreshing=sRef[1];
  var sLast=useState("");       var lastRef=sLast[0]; var setLastRef=sLast[1];

  var alerts=MACHINES.filter(function(m){return m.rtp>=alHi||m.rtp<=alLo;});

  var filt=MACHINES.filter(function(m){
    return(srch===""||m.id.includes(srch))&&(pg==="全部"||gpg(m.id)===pg);
  });
  if(srt==="rtp_desc")filt=filt.slice().sort(function(a,b){return b.rtp-a.rtp;});
  else if(srt==="rtp_asc")filt=filt.slice().sort(function(a,b){return a.rtp-b.rtp;});
  else filt=filt.slice().sort(function(a,b){return parseInt(a.id)-parseInt(b.id);});

  function doRefresh(){
    if(refreshing)return;
    setRefreshing(true);
    setTimeout(function(){
      var d=new Date();
      var t=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")+":"+String(d.getSeconds()).padStart(2,"0");
      setLastRef(t); setSrch(""); setPg("全部"); setSrt("rtp_desc"); setRefreshing(false);
    },900);
  }

  var IS={background:"rgba(0,0,0,0.42)",border:"1px solid rgba(201,168,76,0.18)",borderRadius:"8px",
    color:"#e8d5a0",padding:"9px 12px",fontFamily:"Rajdhani,sans-serif",fontSize:"0.78rem",width:"100%"};

  return (
    <div style={{background:"linear-gradient(160deg,#05030a 0%,#07040e 50%,#050308 100%)",
                 minHeight:"100vh",color:"#e8d5a0",fontFamily:"Rajdhani,sans-serif",paddingBottom:"72px"}}>
      <style>{CSS}</style>

      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,
        background:"radial-gradient(ellipse 80% 60% at 50% 0%,rgba(201,168,76,0.05) 0%,transparent 60%)"}}/>
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,
        backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 59px,rgba(201,168,76,0.02) 59px,rgba(201,168,76,0.02) 60px),"
          +"repeating-linear-gradient(90deg,transparent,transparent 59px,rgba(201,168,76,0.02) 59px,rgba(201,168,76,0.02) 60px)"}}/>

      <Particles/>

      {room&&(
        <RoomDetail m={room} onClose={function(){setRoom(null);}}
          burstMap={burstMap} setBurstMap={setBurstMap}/>
      )}

      <div style={{position:"relative",zIndex:2,maxWidth:"900px",margin:"0 auto",padding:"16px 14px 10px"}}>

        {/* HEADER */}
        <div style={{marginBottom:"20px",textAlign:"center",position:"relative"}}>
          <button onClick={doRefresh} disabled={refreshing} style={{
            position:"absolute",top:0,left:0,width:"36px",height:"36px",borderRadius:"50%",
            border:"1px solid rgba(201,168,76,0.28)",background:"rgba(201,168,76,0.06)",
            color:"#c9a84c",fontSize:"1.1rem",display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:refreshing?"0 0 16px rgba(201,168,76,0.25)":"0 0 7px rgba(201,168,76,0.07)"}}>
            <span style={{display:"inline-block",
              animation:refreshing?"spinR 0.8s linear infinite":"none",transformOrigin:"center"}}>↻</span>
          </button>
          {(lastRef!=="")&&!refreshing&&(
            <div style={{position:"absolute",top:"40px",left:0,fontSize:"0.4rem",
              color:"rgba(201,168,76,0.28)",fontFamily:"Cinzel,serif",whiteSpace:"nowrap"}}>{lastRef}</div>
          )}
          {refreshing&&(
            <div style={{position:"absolute",top:"40px",left:0,fontSize:"0.4rem",
              color:"rgba(201,168,76,0.5)",fontFamily:"Cinzel,serif",
              animation:"pulse 0.5s ease infinite"}}>更新中</div>
          )}

          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",marginBottom:"4px"}}>
            <div style={{flex:1,height:"1px",background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.32))",maxWidth:"70px"}}/>
            <div style={{fontSize:"clamp(1rem,4vw,1.6rem)",fontWeight:900,fontFamily:"Cinzel,serif",
              background:"linear-gradient(135deg,#f0d080,#c9a84c,#8a6a20,#c9a84c,#f0d080)",
              backgroundSize:"200% 100%",animation:"goldSh 3s linear infinite",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              backgroundClip:"text",letterSpacing:"0.15em"}}>ZEUS SATE II</div>
            <div style={{flex:1,height:"1px",background:"linear-gradient(90deg,rgba(201,168,76,0.32),transparent)",maxWidth:"70px"}}/>
          </div>
          <div style={{fontSize:"clamp(0.8rem,3vw,1.2rem)",fontWeight:700,marginBottom:"4px",fontFamily:"Cinzel,serif",
            background:"linear-gradient(90deg,#c9a84c,#f0d080,#c9a84c)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",letterSpacing:"0.2em"}}>
            戰神賽特二
          </div>
          <div style={{fontSize:"0.56rem",color:"rgba(201,168,76,0.32)",fontFamily:"Rajdhani,sans-serif",letterSpacing:"0.28em"}}>
            INTELLIGENCE SYSTEM · {gdate()}
          </div>
          {alerts.length>0&&(
            <div style={{position:"absolute",top:0,right:0,padding:"3px 10px",borderRadius:"20px",
              background:"rgba(255,45,85,0.09)",border:"1px solid rgba(255,45,85,0.32)",
              animation:"abAnim 2s ease infinite"}}>
              <span style={{fontSize:"0.52rem",color:"#ff2d55",fontFamily:"Cinzel,serif",letterSpacing:"0.1em"}}>⚠ {alerts.length}</span>
            </div>
          )}
        </div>

        {/* HOME */}
        {nav==="home"&&(
          <div className="fadeUp">
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"8px",marginBottom:"18px"}}>
              {[{l:"總機台",v:String(MACHINES.length),c:"#c9a84c"},
                {l:"平均RTP",v:AVG+"%",c:"#a8d8ff"},
                {l:"HOT",v:String(MACHINES.filter(function(m){return m.rtp>=110;}).length),c:"#ff6b35"},
                {l:"警示",v:String(alerts.length),c:alerts.length>0?"#ff2d55":"rgba(201,168,76,0.26)"},
              ].map(function(item){
                return (
                  <div key={item.l} style={{textAlign:"center",padding:"12px 6px",borderRadius:"10px",
                    background:"linear-gradient(160deg,rgba(201,168,76,0.05),rgba(0,0,0,0.3))",
                    border:"1px solid rgba(201,168,76,0.12)",
                    boxShadow:"inset 0 1px 0 rgba(201,168,76,0.06)"}}>
                    <div style={{fontSize:"0.44rem",color:"rgba(201,168,76,0.36)",fontFamily:"Rajdhani,sans-serif",
                      letterSpacing:"0.12em",marginBottom:"4px"}}>{item.l}</div>
                    <div style={{fontSize:"clamp(0.9rem,2.5vw,1.1rem)",fontWeight:700,color:item.c,fontFamily:"Cinzel,serif"}}>{item.v}</div>
                  </div>
                );
              })}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"12px"}}>
              <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                <div style={{width:"3px",height:"16px",background:"linear-gradient(180deg,#c9a84c,transparent)",borderRadius:"2px"}}/>
                <div style={{fontSize:"0.65rem",color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.12em"}}>熱門房間</div>
              </div>
              <button onClick={function(){setNav("search");}} style={{fontSize:"0.56rem",color:"rgba(201,168,76,0.45)",
                background:"transparent",border:"none",fontFamily:"Cinzel,serif",letterSpacing:"0.08em"}}>全部 →</button>
            </div>
            {MACHINES.slice().sort(function(a,b){return b.rtp-a.rtp;}).slice(0,5).map(function(m){
              return <RoomCard key={m.id} m={m} alHi={alHi} alLo={alLo} burstMap={burstMap} onOpen={setRoom}/>;
            })}
          </div>
        )}

        {/* SEARCH */}
        {nav==="search"&&(
          <div className="fadeUp">
            <div style={{borderRadius:"12px",padding:"14px",marginBottom:"12px",
              background:"linear-gradient(160deg,rgba(201,168,76,0.04),rgba(0,0,0,0.3))",
              border:"1px solid rgba(201,168,76,0.12)"}}>
              <div style={{position:"relative",marginBottom:"10px"}}>
                <span style={{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",
                  fontSize:"0.85rem",color:"rgba(201,168,76,0.32)",pointerEvents:"none"}}>⊕</span>
                <input type="text" placeholder="輸入房號搜尋..." value={srch}
                  onChange={function(e){setSrch(e.target.value.trim());}}
                  style={Object.assign({},IS,{paddingLeft:"34px"})}/>
                {srch&&(
                  <button onClick={function(){setSrch("");}} style={{position:"absolute",right:"10px",top:"50%",
                    transform:"translateY(-50%)",background:"transparent",border:"none",
                    color:"rgba(201,168,76,0.38)",fontSize:"1rem"}}>x</button>
                )}
              </div>
              <div style={{display:"flex",gap:"4px",flexWrap:"wrap",marginBottom:"10px"}}>
                {["全部","1","2","3","4","5","6","7"].map(function(p){
                  return (
                    <button key={p} onClick={function(){setPg(p);}} style={{
                      padding:"4px 9px",borderRadius:"4px",
                      background:pg===p?"rgba(201,168,76,0.11)":"transparent",
                      border:"1px solid "+(pg===p?"rgba(201,168,76,0.38)":"rgba(201,168,76,0.09)"),
                      color:pg===p?"#c9a84c":"rgba(201,168,76,0.3)",
                      fontFamily:"Cinzel,serif",fontSize:"0.54rem",letterSpacing:"0.05em"}}>
                      {PAGE_LBL[p]}
                    </button>
                  );
                })}
              </div>
              <select value={srt} onChange={function(e){setSrt(e.target.value);}} style={IS}>
                <option value="id">排序：房號</option>
                <option value="rtp_desc">RTP 高到低</option>
                <option value="rtp_asc">RTP 低到高</option>
              </select>
            </div>
            <div style={{fontSize:"0.52rem",color:"rgba(201,168,76,0.28)",marginBottom:"12px",
              fontFamily:"Rajdhani,sans-serif",letterSpacing:"0.08em"}}>
              找到 <span style={{color:"#c9a84c"}}>{filt.length}</span> 台 · 點擊查看詳情
            </div>
            {filt.length===0
              ? <div style={{textAlign:"center",padding:"50px",color:"rgba(201,168,76,0.22)"}}>
                  <div style={{fontSize:"2.5rem",marginBottom:"10px",opacity:0.35}}>⊕</div>
                  <div style={{fontSize:"0.7rem",fontFamily:"Cinzel,serif",letterSpacing:"0.15em"}}>查無結果</div>
                </div>
              : filt.map(function(m){
                  return <RoomCard key={m.id} m={m} alHi={alHi} alLo={alLo} burstMap={burstMap} onOpen={setRoom}/>;
                })
            }
          </div>
        )}

        {/* ALERT */}
        {nav==="alert"&&(
          <div className="fadeUp">
            <div style={{borderRadius:"12px",padding:"14px",marginBottom:"12px",
              background:"linear-gradient(160deg,rgba(201,168,76,0.04),rgba(0,0,0,0.3))",
              border:"1px solid rgba(201,168,76,0.12)"}}>
              <div style={{fontSize:"0.68rem",color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.14em",marginBottom:"12px"}}>◎ 警示設定</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px"}}>
                {[{l:"高於（熱機）",c:"#ff2d55",bc:"rgba(255,45,85,0.22)",v:alHi,s:setAlHi},
                  {l:"低於（冷機）",c:"#9b8fd4",bc:"rgba(155,143,212,0.22)",v:alLo,s:setAlLo}].map(function(x){
                  return (
                    <div key={x.l} style={{background:x.l.includes("熱")?"rgba(255,45,85,0.05)":"rgba(155,143,212,0.04)",
                      border:"1px solid "+x.bc,borderRadius:"10px",padding:"12px"}}>
                      <div style={{fontSize:"0.5rem",color:x.c,fontFamily:"Cinzel,serif",letterSpacing:"0.08em",marginBottom:"8px"}}>{x.l}</div>
                      <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
                        <input type="number" value={x.v} onChange={function(e){x.s(Number(e.target.value));}}
                          style={{background:"rgba(0,0,0,0.5)",border:"1px solid "+x.bc,borderRadius:"6px",
                            color:x.c,padding:"6px 8px",fontSize:"1.1rem",fontWeight:700,
                            width:"72px",textAlign:"center",fontFamily:"Cinzel,serif"}}/>
                        <span style={{color:x.c,fontWeight:700,fontFamily:"Cinzel,serif"}}>%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{borderRadius:"12px",padding:"14px",background:"rgba(0,0,0,0.28)",
              border:"1px solid rgba(201,168,76,0.09)"}}>
              <div style={{fontSize:"0.65rem",color:"#c9a84c",fontFamily:"Cinzel,serif",letterSpacing:"0.12em",marginBottom:"10px"}}>
                觸發警示 ({alerts.length} 台)
              </div>
              {alerts.length===0
                ? <div style={{textAlign:"center",padding:"30px",color:"rgba(201,168,76,0.22)"}}>
                    <div style={{fontSize:"2rem",marginBottom:"8px",opacity:0.3}}>✦</div>
                    <div style={{fontSize:"0.62rem",fontFamily:"Cinzel,serif",letterSpacing:"0.15em"}}>NO ALERTS ACTIVE</div>
                  </div>
                : alerts.slice().sort(function(a,b){return b.rtp-a.rtp;}).map(function(m){
                    return <RoomCard key={m.id} m={m} alHi={alHi} alLo={alLo} burstMap={burstMap} onOpen={setRoom}/>;
                  })
              }
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM NAV */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,zIndex:100,
        background:"rgba(5,3,10,0.93)",backdropFilter:"blur(20px)",
        borderTop:"1px solid rgba(201,168,76,0.12)"}}>
        <div style={{position:"absolute",top:0,left:0,right:0,height:"1px",
          background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.38),transparent)"}}/>
        <div style={{maxWidth:"900px",margin:"0 auto",display:"flex"}}>
          {NAVS.map(function(n){
            var active=nav===n.k; var hasAlert=n.k==="alert"&&alerts.length>0;
            return (
              <button key={n.k} onClick={function(){setNav(n.k);}} style={{
                flex:1,padding:"10px 4px 8px",border:"none",background:"transparent",
                color:active?"#c9a84c":"rgba(201,168,76,0.26)",transition:"all .25s",position:"relative"}}>
                {active&&<div style={{position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",
                  width:"30px",height:"2px",borderRadius:"0 0 2px 2px",
                  background:"linear-gradient(90deg,#c9a84c,#f0d080)",
                  boxShadow:"0 0 8px rgba(201,168,76,0.55)"}}/>}
                <div style={{fontSize:"1rem",marginBottom:"2px",
                  filter:active?"drop-shadow(0 0 6px rgba(201,168,76,0.55))":"none"}}>{n.icon}</div>
                <div style={{fontSize:"0.42rem",letterSpacing:"0.1em",fontFamily:"Cinzel,serif",
                  color:active?"#c9a84c":"rgba(201,168,76,0.26)"}}>{n.l}</div>
                {hasAlert&&<div style={{position:"absolute",top:"6px",right:"calc(50% - 16px)",
                  width:"5px",height:"5px",background:"#ff2d55",borderRadius:"50%",
                  animation:"pulse 1s ease infinite"}}/>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
