import{L as Xn,P as fn,a as gn,n as on,C as jn,p as Qn,b as Jn,c as $n,d as ne,e as ee,D as Nn,f as te,g as oe,h as se,k as yn}from"./index-tHfVeAEs.js";const d=10,x=6,E=16,un=256,f=256,T=16,$=21,_e=44,W=10,H=12,qn=12,Gn=6,Z=14,re=8+f*T,dn=106664,ae=dn-re,pn=51,ie=0,Ce=1,Ke=2,zn=3,nn=1792,Tn="keybard.fakeBoard.v1",le=[E,f,un,f];function V(){const _=new Uint8Array(f*W);for(let e=0;e<f;e++)_[e*W+8]=200,_[e*W+9]=0;return{keymap:new Uint8Array(E*d*x*2),macros:new Uint8Array(dn),tapDance:_,combo:new Uint8Array(f*H),keyOverride:new Uint8Array(f*qn),altRepeatKey:new Uint8Array(f*Gn),leader:new Uint8Array(f*Z),labels:le.map(e=>new Uint8Array(e*T)),qmkSettings:ce(),magic:128,fragments:new Uint8Array($),custom:Ne(),rgb:Uint8Array.from([255,1,0,0,0]),identityName:"",defaultLayer:0,storageFlags:0,appRules:new Uint8Array(nn)}}function R(_,n,e){_[n]=e&255,_[n+1]=e>>8&255}function ce(){const _=new Uint8Array(_e);return R(_,0,175),R(_,2,5e3),R(_,4,30),R(_,6,16),R(_,8,1),R(_,10,15),R(_,12,40),R(_,14,10),R(_,16,80),R(_,18,8),R(_,20,40),R(_,22,50),R(_,24,200),_[26]=0,_[27]=0,_[28]=5,_[29]=9,R(_,30,10),R(_,32,80),_[34]=5,R(_,36,200),R(_,38,0),R(_,40,300),_[42]=1,_}function Ne(){const _=new Uint8Array(pn*2),n=(o,t,r=0)=>{_[o*2]=t,_[o*2+1]=r};n(0,3),n(1,1),n(2,3),n(3,0),n(4,1),n(5,3),n(6,15),n(7,0),n(8,1),n(9,0),n(10,7),n(11,1),n(12,1);for(let o=25;o<=29;o++)n(o,0);return[22015,5631,38399,2992,11263,33023,255,255,60159,49151,2992,27391,33023,33023,11263,54783].forEach((o,t)=>n(32+t,o>>8,o&255)),_}function bn(_){let n="";for(let e=0;e<_.length;e+=32768)n+=String.fromCharCode(..._.subarray(e,e+32768));return btoa(n)}function kn(_,n){const e=new Uint8Array(n),o=atob(_);for(let t=0;t<o.length&&t<n;t++)e[t]=o.charCodeAt(t);return e}function wn(_){let n=_.length;for(;n>0&&_[n-1]===0;)n--;return _.subarray(0,n)}const Wn=["keymap","macros","tapDance","combo","keyOverride","altRepeatKey","leader","qmkSettings","fragments","custom","rgb","appRules"];function ue(_){const n={v:1,magic:_.magic,identityName:_.identityName,defaultLayer:_.defaultLayer,storageFlags:_.storageFlags};for(const e of Wn)n[e]=bn(wn(_[e]));return _.labels.forEach((e,o)=>{n[`labels${o}`]=bn(wn(e))}),JSON.stringify(n)}function pe(_){try{const n=JSON.parse(_);if(n.v!==1)return null;const e=V();for(const o of Wn)typeof n[o]=="string"&&(e[o]=kn(n[o],e[o].length));return e.labels=e.labels.map((o,t)=>typeof n[`labels${t}`]=="string"?kn(n[`labels${t}`],o.length):o),e.magic=Number(n.magic)>>>0,e.identityName=String(n.identityName??""),e.defaultLayer=Number(n.defaultLayer)||0,e.storageFlags=Number(n.storageFlags)||0,e}catch{return null}}function Rn(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function Se(){const _=Rn()?.getItem(Tn);return _?pe(_):null}function En(_){try{Rn()?.setItem(Tn,ue(_))}catch(n){console.warn("[fake board] Could not save the simulated board's settings:",n)}}function de(){try{Rn()?.removeItem(Tn)}catch{}}const Vn=[{name:"quick tap",ms:90,fingers:1,x:1500,y:1700,dx:15,dy:10,gap:900},{name:"tap that rolls 0.6 mm at the lift",ms:120,fingers:1,x:2400,y:2100,dx:50,dy:35,late:40,gap:1100},{name:"slow touch, too long for a tap",ms:280,fingers:1,x:2e3,y:1500,dx:10,dy:15,gap:1e3},{name:"press and hold",ms:1100,fingers:1,x:1800,y:2300,dx:30,dy:20,gap:1100},{name:"hold that drifts 0.65 mm",ms:700,fingers:1,x:2600,y:1600,dx:45,dy:47,by:400,gap:1100},{name:"two-finger tap",ms:110,fingers:2,x:1300,y:2e3,dx:10,dy:0,others:[{ox:1600,oy:-150}],gap:1100},{name:"two-finger scroll",ms:700,fingers:2,x:1300,y:1200,dx:0,dy:900,others:[{ox:1700,oy:-100,delay:40}],gap:1100},{name:"two fingers that move 0.6 mm, too little to scroll",ms:450,fingers:2,x:1400,y:1800,dx:40,dy:45,others:[{ox:1600,oy:120,delay:30}],gap:1e3},{name:"three-finger touch",ms:500,fingers:3,x:800,y:2e3,dx:20,dy:10,others:[{ox:1500,oy:-250,delay:30},{ox:3e3,oy:50,delay:60}],gap:1e3},{name:"resting palm",ms:900,fingers:1,x:2700,y:2700,dx:80,dy:-40,area:14,gap:1100},{name:"pointer move",ms:600,fingers:1,x:1e3,y:2600,dx:1800,dy:-700,gap:1400}],sn=Vn.reduce((_,n)=>_+n.ms+n.gap,0);function _n(_){const n=Math.sin(_*12.9898)*43758.5453;return(n-Math.floor(n))*2-1}function Te(_){let n=0;for(const[e,o]of Vn.entries()){if(_<n+o.ms){const t=_-n,r=Math.min(1,o.late?Math.max(0,(t-(o.ms-o.late))/(o.late-10)):t/((o.by??o.ms)-10)),s=6*_n(e*1e3+Math.floor(t/10)),a=Math.min(1,(t+10)/(o.area?150:60)),i=Math.round((420+380*a)*(1+.05*_n(e*7+Math.floor(t/30)))),C=o.area??(o.fingers>1?4:3),K=Math.max(1,Math.round(C*a)),l=Math.round(o.x+o.dx*r+s),c=Math.round(o.y+o.dy*r-s),u=[{slot:0,x:l,y:c,area:K}];for(const[M,b]of(o.others??[]).entries()){if(t<(b.delay??0))continue;const g=5*_n(e*1e3+97*(M+1)+Math.floor(t/10)),A=Math.min(1,(t-(b.delay??0)+10)/60);u.push({slot:M+1,x:l+b.ox+Math.round(g),y:c+b.oy-Math.round(g),area:Math.max(1,Math.round((b.area??4)*A))})}return{t:_,x:l,y:c,fingers:u.length,strength:i,area:K,points:u}}if(n+=o.ms+o.gap,_<n)return{t:_,x:o.x+o.dx,y:o.y+o.dy,fingers:0,points:[]}}return{t:_,x:0,y:0,fingers:0,points:[]}}const Re="XQAAAAT//////////wA9iInGVDbDF0/k5i20IEFAa6A1i4aNevXOOFOphT5cHOBLs5Do+nG6zZaqdPbnO+mNn7UIYXy944A8HRv5tFUVIGyb3lx+r69MT1djAEMSfS2iX2smOIwlDBAof+6NyY3seBQV/iouN20AQYhFBVtp7ElXSYjDFB2UVn8C3lO2ynN8H+NM5rHbfpWonnz1s2FXh5dyX98GwYRVJVdrO3auZdeT+b6eYIe8Q/UlNxOmzR8+DbPJXpwtBr9IQ9n6jU9y6cOjaMy56ck/TRLodroMFXhvAktki6gyzDBNU9+slSldP9XY6C+vwdLe9D80qZjyPNRl6Oe3MC1w+Fusu3HhXBuWNTxkiPMHmMLvjJGkyk+Nzx95HXuHPOmoHqXZnKe9m1muckGsuEwHx7DLjo5Rf02aatb9+pIuy9LQCKPEeaWPSjqSttiUL6UmdJU3s+/VZpJocqijZxM1xSCbgOVT8DbOTZGfMSuTmM/zIkSoAjXUanGtmFIS5wRXsxSNnCLQNcddAr4zszFwaADIjQ5u9TDouS7ctxtdsi+LJiaqKdYIpbju+RybqvgwvfCnpWDUNBX+Hkpiyhu3yMKbZ3ByWqiCIf/4QtZymGPbGdjQDmlE0M1EYCDPsj4mdaV+AytZzohNe2XJ9IegwoeS7lNgZ66aNcxxpRytZdVVrAMXVpfxIDxdOdxqclQGg6F2s3ig+xQAgZBhak5pT688unB/V8PoR8IuxNbXsvCnxOZKVpmsEAV6bbgZztcPcQfpOE5wv7qFgPhE3UUpYTC2uJ23pDXkrT/6oS7fgkxbHoxkJ0kb+3lEDO5KdWj0O2nG2A034NQCILzy107yUSSz/uRhHR3ctue+VOprUDrC7RdZG9wqTBb5G1JjB5bc1cxZ7bGW3g2tLsQ7bdo7wpmV/CQxwT/t+V6LBaJ2BA3ZHzf32rrWDg6aTjw0CZeLlMLp/qYMoYaZuifQSeKCcJQSrtosUAKgWAd1dUqtwi6/pay1Al3LJS0vuPhE90XvD/FUSAO1dA8DP4zbwc3IjOevUOCC/e7hR/aGaszQklMnfgn2XtEcWAe5hRVE1erfyi9EDkJIW+8GPiWD+V1fmEvJGMiuTuo8glAbrz0HkZIPXXs6/Bm1gaHyoJr1osO+V8Ocw/L3LGIT4voV1oXQUmhnXkHu0PG/sOIhyX1c31es5vDIndUAtje4tUkgH7E513+A/Sr+WVY7QA6bc8nrY8bz/cawv1zuwSf9DoCvGUaHoMNJnmAPlufCJPxZfky2WeH/xEUcQ7h/bOTRMqxrY+TV7vvGXvAz2rXs6XfxC7wtVnIRaPY1WqwelkGdOBzIeXnmzt9zuKxxoG8ADFWuIVMU+YfmbQVxI/7LI7h0pUXT4pDHkpoaMS7oLfpqUZ8VQTkwDysNrMuMCs5ebhHURNwwV7PMZu8F1TL7Aw/TqdPCxWKaaJBYFheybnvoF0NpGNL91Wu8+yA9ghD/rNOCEwFawN2NVgpAGpTANjlxFz/8OpwjAJCqb3rWOhcovDLY+CCIE5ZdORpilEWIkAETicLWP2fqbyHkPRMYs5SL2hKQTRHOeIzpshGeJjdmaymfokUER7kslmvwitMzcY2yDdRXDafDXTVSYApO+oip37GB33Qv6V9A8mMvqDdfrxbb0b3NhvexvrRK5yH+FHrYbh4j/pXZjzQVHfQbGA2AeMwadLA5VVKTL2/xdVg+/0LBS651IQIPRIShkLV3WWLm2qwWWV5COq231BsyxKDXtlzZV8KhAX61mEVsi9ugycLFf6dtojpfMOXEznExGQx7NTnf5K/m38WtAvXaGcz22biKHGzyP39EKxjJ/kYWtkhFScSzRhETwheSKulE5/coPDUnmiD4f5ccid5NJjQhxxvk6iWJjfBlcWhsjx+0x+ig3Go5Bjc+lxlPLPzu38d6m8FdadJrO7JY3W4U8C4vfi58nQD8HoTmU3oq5BnFjGCRbT0+cZX+5bBp/ZVSb9NOYiG/elRGy4uAo76Z9KbIIs5e++CC+yNpH36ENSKovzSNUSsONVckBbV19EtAFANTnrTM4tI+MQg/iC6awLee04LH7ICZZMKXUepQFGF9zUiYM1gU1DBYE29hyI6onegbYFOr8vbx40VN5asdC1KDvgVU7lMYXb8rYrde3iI2AICu+vLXjPB7vZtBFwCkYLTuq33Ic29un0rCVFwcUF3WIaQ8SsoQog9Cr25g11zoqfYbkSY9PCaEv9H0H5d12MpSZXJJRxaQtOa9RzNEy0ugq2+2gMAGuQkCqn2ZNaAr8Qbj4yw9Z+bLOXzj4/qbaG1X4KVyWXpdRsRbh+Iu4F4eWqqnQUh51SUB38R2mceaQK0YzIjSxAwfCrVeeDghXvX1hNeOCC97hT69FCEZ4AA66tjdvVNpQkmzf0WOxTLoE3VKVLG2y2pJ0jsirkmQbjiZ/Y/tK8o6fClt8/eJeaue8Lx43O+ELB8Vw8BUM011IrUzpx0/03EwVShQ7QVt07Xl6sAOIYwnTsh44RdDmpJr80k/yuaoKXahuUdsGWGlVloD+2t/OLSqFgtUJIcrMYj8/szwB3UrWS/ZG7vTRbQ3VK5iHeo6kixod4bmNHfWzVTM6wOdj0a9Ynvy0vpcG9u2gvqL5NYoczk7RRp+U+R7r008TkK5rmeEX95ZWo0mEahyi20ZeRWYyWwuJnkAi5gIVsJJI8cI9dcT/Sdrjb41TIdGt06yvhJ+/5jraPY97KEG5PpzOehwNVZ/KaSv02dLZgqmg/OE2OCyS6BnpxQpq/nvCcGpo2zFcH2m6IUk7TXhJ+WF5t3+0QEmeXn0P7DnC779SidYqxpLTO5gYdXw4oGw4nVt/HxbfmFBKlCjdrW5fFLciBfW1RGvDobZkocfOjto5OtuTHAfY497WrMoaE44EWcRiJCk51K6r49Ol99oAL/kKuw90rfvKZI9jqVO5jvvg6GhpZ7m+WJ2UQu5dhG2d5b5sq+pcDdFnt1WnTK6ACrIGKwiyvTKfGuvpxkCJrUvjAuSH09TOngaN+VERMTuGjFo3wTNGG4sd/1iuORe+KJboSjCeDjxybHCFyG+Tro9bT8AWBGaBxzhsIquh1QeIYOLDQkAgDU+9IQ09EccXSvwhghinfRJXXUqZHNEZz9FMnLdWVKulQ+4VSwuMS3AbDZdzZj0YEItFLC4JDF+M8R6ddL2RIM8IcbVTdHu84ReKdHqqn4kPYbXbJGtOxGB0eEnCzQfeK0zmE3snEVEc5Fr6uxPFt/ezLR1XbwdAlemb9kK+BR5kMfAFzY9BnVwyHsmJ7ahNT1oTjRJINCQ1BtEcOPIMZQMiJjXTdvmtpLEaMHMosvXlwSxjccIYsra731q9+25aBxsOnlvNZRbDI9ibNqfiJ8iZ/C3ZawhnlBYK2/VEFUi92TlszHRZ3v/FBOBgG+fdosvC4fheNHh7d7gb8QcCEjzbIu+Km0nFcbwCpQenW06iPrNMKB0INh6/QZ6ng0NjKoivQQC9sYGEOZqYlry6as65r+keOv7zgX/vKvc8A==";function me(_){const n=atob(_),e=new Uint8Array(n.length);for(let o=0;o<n.length;o++)e[o]=n.charCodeAt(o);return e}const G=me(Re);function he(_){let n=0;const e=[];return Xn.decompressFile({readByte:()=>n<_.length?_[n++]:-1},{writeByte:o=>{e.push(o)}}),new TextDecoder().decode(new Uint8Array(e))}const B=JSON.parse(he(G)),mn=B.composition?.instances??[],U=mn.length,Hn=mn.flatMap((_,n)=>_.hardware_detect?[n]:[]),Oe=B.fragments?.pointing_none?.id??255,fe=B.fragments?.pointing_touchpad_azoteq?.id??7,ge={none:Oe,pmw3389:B.fragments?.pointing_trackball_pmw3389?.id??6,azoteq:fe,trackpoint:B.fragments?.pointing_trackpoint?.id??8},ye=Object.fromEntries(Hn.map(_=>[_,mn[_].id.startsWith("right")?"right":"left"])),rn=221,an=223,xn=254,be=4294967295,ke=1,we=3,An=120,Ee=6,xe=3,h=255,Ln=22,Ae=[27,24,125,242,33,246,41,72],z=[0,0,9],Le=75,Me=15,Ie=128,Fe=4,De=8,ve=16,Pe=32,Ue=64,Be=128,qe=1,Ge=2,ze=4,We=8,Ve=32,He=64,Ze=128,Ye=1,Xe=2,je=4,Qe={pmw3389:{built:2,detected:2,id0:71,id1:184},azoteq:{built:5,detected:5,id0:0,id1:40},trackpoint:{built:6,detected:6,id0:0,id1:0},none:{built:0,detected:3,id0:0,id1:0}},j=105,q=[300,20,50,100,150,200,250,350,400,500,600,700,800,1e3,1200,1500],v=6,Q=5,Cn=1500,Je=500,Mn=13,P=255,$e=2,nt=73,et=83,Kn=24,In=5,w=[90,60,45,30,25,20,15],L=9,tt=48,I=5,y=49,Sn=50,en=[200,300,400,500,800],F=5,ot=84,J=64,st=[83,86,65,76,66,79,65,82],p=(_,n)=>_[n]|_[n+1]<<8,D=(_,n)=>(_[n]|_[n+1]<<8|_[n+2]<<16|_[n+3]<<24)>>>0,N=(_,n,e)=>{_[n]=e&255,_[n+1]=e>>8&255},O=(_,n,e)=>{_[n]=e&255,_[n+1]=e>>>8&255,_[n+2]=e>>>16&255,_[n+3]=e>>>24&255},Fn={0:{bytes:_=>_.tapDance,size:W,used:_=>!!(p(_,0)||p(_,2)||p(_,4)||p(_,6))},1:{bytes:_=>_.combo,size:H,used:_=>!!(p(_,0)||p(_,8))},2:{bytes:_=>_.keyOverride,size:qn,used:_=>!!(p(_,0)||p(_,2))},3:{bytes:_=>_.altRepeatKey,size:Gn,used:_=>!!(p(_,0)||p(_,2))},4:{bytes:_=>_.leader,size:Z,used:_=>!!(p(_,0)||p(_,10))}},_t={1:{table:0,set:!1,minLength:0},2:{table:0,set:!0,minLength:14},3:{table:1,set:!1,minLength:0},4:{table:1,set:!0,minLength:16},5:{table:2,set:!1,minLength:0},6:{table:2,set:!0,minLength:16},7:{table:3,set:!1,minLength:0},8:{table:3,set:!0,minLength:10},20:{table:4,set:!1,minLength:0},21:{table:4,set:!0,minLength:18}},ln=[{qsid:1,size:1,offset:26,bit:0},{qsid:2,size:2,offset:22,bit:0},{qsid:5,size:1,offset:28,bit:0},{qsid:6,size:2,offset:2,bit:0},{qsid:7,size:2,offset:24,bit:0},{qsid:9,size:2,offset:4,bit:0},{qsid:10,size:2,offset:6,bit:0},{qsid:11,size:2,offset:8,bit:0},{qsid:12,size:2,offset:10,bit:0},{qsid:13,size:2,offset:12,bit:0},{qsid:14,size:2,offset:14,bit:0},{qsid:15,size:2,offset:16,bit:0},{qsid:16,size:2,offset:18,bit:0},{qsid:17,size:2,offset:20,bit:0},{qsid:18,size:2,offset:30,bit:0},{qsid:19,size:2,offset:32,bit:0},{qsid:20,size:1,offset:34,bit:0},{qsid:21,size:0,offset:0,bit:0},{qsid:22,size:1,offset:29,bit:0},{qsid:23,size:1,offset:29,bit:1},{qsid:24,size:1,offset:29,bit:2},{qsid:25,size:2,offset:36,bit:0},{qsid:26,size:1,offset:29,bit:3},{qsid:27,size:2,offset:38,bit:0},{qsid:28,size:2,offset:40,bit:0},{qsid:29,size:1,offset:42,bit:0}],Dn=_=>_>=22&&_<=26&&_!==25||_===29,vn=new Set([6,13,14,20,21,22,23,24,y]),rt=_=>_<=15||_>=20&&_<=31||_>=32&&_<48,at=_=>_<=14||_>=20&&_<=30||_>=32&&_<48,it=new Set([y,Sn]),Pn=_=>en.reduce((n,e,o)=>Math.abs(e-_)<Math.abs(en[n]-_)?o:n,0);class hn{constructor(n,e={}){this.state=n,this.comboLabels=e.comboLabels??!0,this.unread=e.unread,this.typingPause=e.typingPause??!0,this.flickerLatch=e.flickerLatch??!0,this.debugConsole=e.debugConsole??!0,this.statusReport=e.statusReport??!0,this.debounceSwitch=e.debounceSwitch??!0,this.timingUsOnly=e.timingUsOnly??!0,this.padGestures=e.padGestures??!0,this.scrollSpeed=e.scrollSpeed??!0,this.autoMouseLayers=e.autoMouseLayers??!0,this.appRules=e.appRules??!0,this.leaderFallback=e.leaderFallback??!0,this.appRulesFormat=e.appRulesFormat??2;const o=e.touchpad??!1;this.modules=e.modules??(o?{left:e.leftTrackball?"pmw3389":"azoteq",right:"azoteq"}:{left:"none",right:"none"}),this.touchpad=this.modules.left==="azoteq"||this.modules.right==="azoteq",this.leftTrackball=this.modules.left==="pmw3389",this.touchpad&&this.modules.left!=="azoteq"&&(this.leftMissing=!0),this.hostTouchpad=e.hostTouchpad??!1,this.multiFinger=e.multiFinger??!0,this.onChange=e.onChange,this.timingUsOnly&&this.migrateTiming(),this.factoryKeymap=e.factoryKeymap,this.serial=e.serial??st;const t=Date.now();this.now=e.now??(()=>Date.now()-t),this.idCounter=Math.floor(Math.random()*65536)}comboLabels;typingPause;flickerLatch;debugConsole;statusReport;hostOs=2;statusFails=!1;statusRequests=[];debugEnable=!1;debugRequests=[];debounceSwitch;timingUsOnly;padGestures;scrollSpeed;autoMouseLayers;appRules;leaderFallback;appRulesFormat;appRulesStaging=new Uint8Array(nn);appRulesOps=[];appForeground=0;appForegroundUntil=0;autoMouseLayersMode=0;autoMouseLayerMask=0;leftTrackball;scrollSpeedPct=[100,100];touchpad;modules;hostTouchpad;multiFinger;leftMissing=!1;padMode=0;invalidFrameEvery=0;leftOsDropEvery=0;touchReads=0;fingersReads=0;get padsOs(){return this.hostTouchpad&&this.padMode===0}padPalm=0;padSetting=0;padTuning={deadZone:gn[0],tapMs:fn[0],scroll:0};padPlayers=null;touchSpeed=1;customWrites=[];opticalDebounceOn=!0;debounceWrites=[];pressed=new Set;latchPressed=new Uint8Array(d);latchReleased=new Uint8Array(d);changes=new Uint8Array(d*v);latchReads=0;pauseRequests=[];pauseOwner=0;pauseOwnerSeen=0;pauseEndedAt=null;pausePaused=!1;pauseLastEnd=0;currentClient=0;layerState=0;dropKeymapWrites=0;idCounter;now;onChange;factoryKeymap;serial;stagedName=new Uint8Array(J);unread;migrateTiming(){const n=this.state.custom,e=s=>n[s*2]|n[s*2+1]<<8,o=(s,a)=>{n[s*2]=a&255,n[s*2+1]=a>>8&255};let t=!1;const r=n[L*2]<w.length?n[L*2]:0;for(const s of[13,14])e(s)===0&&(o(s,w[r]),t=!0);if(n[L*2]!==0&&(n[L*2]=0,t=!0),e(y)===0){const s=n[I*2];o(y,s<F?en[s]:500),t=!0}t&&this.changed()}timingPreset(){const n=this.state.custom,e=n[26]|n[27]<<8,o=n[28]|n[29]<<8,t=w.indexOf(e);return e===o&&t>=0?t:255}timingValue(n,e,o){const t=this.state.custom,r=(i,C)=>{t[i*2]=C&255,t[i*2+1]=C>>8&255},s=i=>t[i*2]|t[i*2+1]<<8;if(n===8){if(e===L)o[0]=this.timingPreset();else if(e===y)o[0]=t[y*2],o[1]=t[y*2+1];else if(e===Sn)o[0]=t[I*2]===F?1:0;else return!1;return!0}if(n!==7)return!1;const a=o[0]|o[1]<<8;if(e===L)o[0]<w.length&&(r(13,w[o[0]]),r(14,w[o[0]]));else if(e===13||e===14)r(e,a||w[0]);else if(e===I){if(o[0]>F)return!0;t[I*2]=o[0],o[0]<F&&r(y,en[o[0]])}else if(e===y){const i=Math.round(Math.min(2e3,Math.max(100,a))/10)*10;r(y,i),t[I*2]!==F&&(t[I*2]=Pn(i))}else if(e===Sn)t[I*2]=o[0]?F:Pn(s(y)||500);else return!1;return this.changed(),!0}get macroBufferSize(){return this.comboLabels?ae:dn}get featureFlags3(){return(this.typingPause?Fe:0)|(this.flickerLatch?De:0)|(this.padGestures?ve:0)|(this.padGestures&&this.touchpad?Pe|Ue|(this.multiFinger?Be:0):0)}count(n,e){const o=n*v+e;this.changes[o]<255&&this.changes[o]++}press(n,e){const o=`${n},${e}`;this.pressed.has(o)||(this.pressed.add(o),this.latchPressed[n]|=1<<e,this.count(n,e))}release(n,e){const o=`${n},${e}`;this.pressed.has(o)&&(this.pressed.delete(o),this.latchReleased[n]|=1<<e,this.count(n,e))}flicker(n,e){this.press(n,e),this.release(n,e)}rawRow(n){let e=0;for(let o=0;o<8;o++)this.pressed.has(`${n},${o}`)&&(e|=1<<o);return e}flickerCommand(n,e){if(e<4+3*d||e<4+Q*v){e>1&&(n[1]=3);return}const o=n[0],t=n[1];if(n.fill(0,1,e),o===0){this.latchReads++,n[2]=3,n[3]=d;for(let r=0;r<d;r++)n[4+r]=this.rawRow(r),n[4+d+r]=this.latchPressed[r],n[4+2*d+r]=this.latchReleased[r];this.latchPressed.fill(0),this.latchReleased.fill(0)}else if(o===1&&t<=1){n[2]=1,n[3]=t;const r=t*Q*v;n.set(this.changes.subarray(r,r+Q*v),4),this.changes.fill(0,r,r+Q*v)}else n[1]=1}typingPauseState(){const n=this.timer();return this.pausePaused&&n-this.pauseOwnerSeen>=Cn&&(this.pausePaused=!1,this.pauseEndedAt=this.pauseOwnerSeen+Cn,this.pauseLastEnd=2),this.pausePaused?"paused":this.pauseEndedAt!==null&&n-this.pauseEndedAt<Je?"ending":(this.pauseEndedAt=null,"off")}typingPauseCommand(n,e){if(e<16){e>1&&(n[1]=3);return}const o=n[0];this.pauseRequests.push({op:o,client:this.currentClient,at:this.timer()}),this.pauseRequests.length>2e3&&this.pauseRequests.splice(0,this.pauseRequests.length-2e3),n.fill(0,1,e);let t=0;const r=this.typingPauseState();o===1?(this.pausePaused=!0,this.pauseEndedAt=null,this.pauseOwner=this.currentClient,this.pauseOwnerSeen=this.timer()):o===0?r==="paused"&&(this.pausePaused=!1,this.pauseEndedAt=this.timer(),this.pauseLastEnd=1):o!==2&&(t=1);const s=this.typingPauseState();n[1]=t,n[2]=s==="paused"?1:s==="ending"?2:0,n[3]=this.pauseLastEnd,n[4]=s!=="off"&&this.pauseOwner===this.currentClient?1:0,N(n,5,s==="paused"?Math.max(0,Cn-(this.timer()-this.pauseOwnerSeen)):0)}get featureFlags2(){return Me|(this.comboLabels?Ie:0)}changed(){this.onChange?.(this.state)}receive(n){const e=n.length,o=new Uint8Array(n);return o[0]===rn?this.clientWrapperReceive(o,e):o[0]===an?null:(this.viaReceive(o,e,!1),o)}timer(){return Math.floor(this.now())>>>0}allocateId(){const n=(this.timer()&4294901760|this.idCounter&65535)>>>0;return this.idCounter=this.idCounter+1&65535,n}validId(n){if(n===0||n===be)return!1;const e=(n&4294901760)>>>0;return((this.timer()&4294901760)>>>0)-e>>>0<An*1e3}sendError(n,e,o){return o.fill(0),o[0]=rn,O(o,1,n),o[5]=255,o[6]=e,o}clientWrapperReceive(n,e){const o=D(n,1);if(o===0)return e<31?null:(O(n,25,this.allocateId()),N(n,29,An),n);if(!this.validId(o))return this.sendError(o,ke,n);this.currentClient=o,this.typingPauseState()==="paused"&&o===this.pauseOwner&&(this.pauseOwnerSeen=this.timer());const t=n[5];return t===an&&this.unread?.qmkSettings&&(n[6]===16||n[6]===17)||t===xn&&n[6]===8&&n[7]===0&&this.unread?.customIds?.includes(n[8])?null:t===an?(this.svalCommand(n.subarray(5),e-5),n):t===xn?(n.copyWithin(0,6),this.viaReceive(n,e,!0),n.copyWithin(6,0,e-6),n[0]=rn,O(n,1,o),n[5]=t,n):this.sendError(o,we,n)}viaBufferSize(n,e,o){const t=o&&e>6?e-6:e,r=t>4?t-4:0;return n>r?r:n}viaReceive(n,e,o){const t=n.subarray(1),r=this.state;switch(n[0]){case 1:t[0]=Mn>>8,t[1]=Mn&255;break;case 2:switch(t[0]){case 1:{const s=this.timer();t[1]=s>>>24&255,t[2]=s>>>16&255,t[3]=s>>>8&255,t[4]=s&255;break}case 2:case 4:t[1]=t[2]=t[3]=t[4]=0;break;case 3:{const s=t[1];let a=2;for(let i=0;i<28&&i+s<d;i++){let C=0;for(let K=0;K<8;K++)this.pressed.has(`${i+s},${K}`)&&(C|=1<<K);t[a++]=C}break}case 6:t[1]=0,t[2]=0,t[3]=0,t[4]=z[2];break;default:n[0]=P}break;case 3:t[0]!==2&&t[0]!==5&&(n[0]=P);break;case 4:{const s=this.keycodeAt(t[0],t[1],t[2]);t[3]=s>>8,t[4]=s&255;break}case 5:{const[s,a,i]=[t[0],t[1],t[2]];if(this.dropKeymapWrites>0){this.dropKeymapWrites--;break}if(s<E&&a<d&&i<x){const C=((s*d+a)*x+i)*2;r.keymap[C]=t[3],r.keymap[C+1]=t[4],this.changed()}break}case 6:if(!this.factoryKeymap){n[0]=P;break}r.keymap.set(this.factoryKeymap),this.changed();break;case 7:case 8:case 9:this.customValueCommand(n,e,o);break;case 12:t[0]=un&255,t[1]=un>>8;break;case 13:{const s=Math.min(this.macroBufferSize,65535);t[0]=s>>8,t[1]=s&255;break}case 14:case 15:{const s=t[0]<<8|t[1],a=this.viaBufferSize(t[2],e,o);n[0]===14?this.macroRead(s,a,t.subarray(3)):(this.macroWrite(s,t.subarray(3,3+a)),this.changed());break}case 16:r.macros.fill(0),this.changed();break;case 17:t[0]=E;break;case 18:case 19:{const s=t[0]<<8|t[1],a=this.viaBufferSize(t[2],e,o),i=t.subarray(3);if(n[0]===19&&this.dropKeymapWrites>0){this.dropKeymapWrites--;break}for(let C=0;C<a;C++){const K=s+C;n[0]===18?i[C]=K<r.keymap.length?r.keymap[K]:0:K<r.keymap.length&&(r.keymap[K]=i[C])}n[0]===19&&this.changed();break}default:n[0]=P}}keycodeAt(n,e,o){if(n>=E||e>=d||o>=x)return 0;const t=((n*d+e)*x+o)*2;return this.state.keymap[t]<<8|this.state.keymap[t+1]}macroRead(n,e,o){const t=this.macroBufferSize;for(let r=0;r<e;r++)o[r]=n<t&&r<t-n?this.state.macros[n+r]:0}macroWrite(n,e){const o=this.macroBufferSize;for(let t=0;t<e.length;t++)n<o&&t<o-n&&(this.state.macros[n+t]=e[t])}customValueCommand(n,e,o){const[t,r,s]=[n[0],n[1],n[2]],a=n.subarray(3);if(r===$e){this.rgblightCommand(n);return}if(r===ot){n[0]=P;return}if(r===et){this.scanlabCommand(n,e);return}if(r===nt){this.identityCommand(n,e,o);return}const i=this.state.custom;if(s===tt&&this.debounceSwitch){t===7?(this.opticalDebounceOn=a[0]!==0,this.debounceWrites.push({value:a[0],saved:!1})):t===8&&(a[0]=this.opticalDebounceOn?1:0);return}if(this.autoMouseLayers&&(s===63||s===64)){t===7?(this.customWrites.push({id:s,value:Array.from(a.subarray(0,2))}),s===63?this.autoMouseLayersMode=a[0]?1:0:this.autoMouseLayerMask=a[0]|a[1]<<8,this.changed()):t===8&&(s===63?a[0]=this.autoMouseLayersMode:(a[0]=this.autoMouseLayerMask&255,a[1]=this.autoMouseLayerMask>>8));return}if(this.scrollSpeed&&(s===61||s===62)){const C=s===61?0:1;t===7?(this.customWrites.push({id:s,value:Array.from(a.subarray(0,2))}),this.scrollSpeedPct[C]=Math.max(20,Math.min(1e3,a[0]|a[1]<<8)),this.changed()):t===8&&(a[0]=this.scrollSpeedPct[C]&255,a[1]=this.scrollSpeedPct[C]>>8);return}if(this.padGestures&&this.touchpad&&this.multiFinger&&s===59){t===7?(this.customWrites.push({id:s,value:Array.from(a.subarray(0,2))}),this.padMode=a[0]===1?1:0):t===8&&(a[0]=this.padMode);return}if(this.padGestures&&this.touchpad&&this.multiFinger&&s===58){t===7?(this.customWrites.push({id:s,value:Array.from(a.subarray(0,2))}),this.padPalm=Math.min(56,a[0]|a[1]<<8)):t===8&&(a[0]=this.padPalm,a[1]=0);return}if(this.padGestures&&this.touchpad&&s>=55&&s<=57){this.padTuningValue(t,s,a);return}if(this.padGestures&&s>=51&&s<=54){this.padValue(t,s,a);return}if(t===9&&this.debounceWrites.length&&(this.debounceWrites[this.debounceWrites.length-1].saved=!0),t===7&&this.customWrites.push({id:s,value:Array.from(a.subarray(0,2))}),!(this.timingUsOnly&&this.timingValue(t,s,a))&&!(!this.timingUsOnly&&it.has(s))){if(t===7){if(s>=pn||!at(s))return;let C=a[0];if((s===0||s===2)&&C>=11||s===5&&C>=6||s===9&&C>=7)return;s===30&&C>2&&(C=2),s>=25&&s<=29&&(C=C?1:0),i[s*2]=C,(vn.has(s)||s>=32)&&(i[s*2+1]=a[1]),this.changed()}else if(t===8){if(s>=pn||!rt(s))return;a[0]=i[s*2],(vn.has(s)||s===31||s>=32)&&(a[1]=i[s*2+1])}}}padTuningValue(n,e,o){const t=this.padTuning;if(n===7){this.customWrites.push({id:e,value:Array.from(o.subarray(0,2))});const r=o[0]|o[1]<<8;e===55?t.deadZone=on(gn,r):e===56?t.tapMs=on(fn,r):t.scroll=r===0||r===j?0:on($n.slice(1),r)}else if(n===8){const r=e===55?t.deadZone:e===56?t.tapMs:t.scroll||j;o[0]=r&255,o[1]=r>>8}}chipSettings(){const n=this.padSetting;return{deadZone:this.padTuning.deadZone,tapMs:this.padTuning.tapMs,holdMs:q[n>>3&15],tapOn:(n&1)===0,twoFingerOn:(n&2)===0,holdOn:(n&4)===0,scrollStart:this.padTuning.scroll||j}}padModels(n){return this.padPlayers||(this.padPlayers=[0,sn/2].map(e=>({model:new jn(()=>this.chipSettings()),fedTo:n,offset:e}))),this.padPlayers.map(e=>{for(let o=Math.max(e.fedTo,n-sn);o<=n;o+=10){const t=(o+e.offset)%sn;e.model.sample({...Te(t),t:o})}return e.fedTo=Math.max(e.fedTo,n+10),e.model})}fingersPage(n){const e=this.now()*this.touchSpeed,[o,t]=this.padModels(e).map((r,s)=>({...r.readFingers(e),os:this.padsOs,...this.leftMissing&&s===0?{valid:!1}:{}}));n.set(Qn({palm:this.padPalm,left:o,right:t}))}touchPage(n){const e=this.now()*this.touchSpeed;this.touchReads++;const o=this.invalidFrameEvery>0&&this.touchReads%this.invalidFrameEvery===0,t=this.leftOsDropEvery>0&&this.touchReads%this.leftOsDropEvery===1,r=this.padModels(e).map((a,i)=>({...a.read(e),os:this.padsOs&&!(i===0&&t),...o||this.leftMissing&&i===0?{valid:!1}:{}})),s=this.chipSettings();n.set(Jn({tapOn:s.tapOn,twoFingerOn:s.twoFingerOn,holdOn:s.holdOn,elapsedMs:0,deadZone:s.deadZone,tapMs:s.tapMs,holdMs:s.holdMs,width:ne,height:ee,channelsX:8,channelsY:7,scrollStart:this.padTuning.scroll||j,left:r[0],right:r[1]}))}padValue(n,e,o){const t=e===51?1:e===52?2:4;if(n===7)if(this.customWrites.push({id:e,value:Array.from(o.subarray(0,2))}),e===54){const r=o[0]|o[1]<<8,s=q.reduce((a,i,C)=>{const K=Math.abs(i-r),l=Math.abs(q[a]-r);return K<l||K===l&&i<q[a]?C:a},0);this.padSetting=this.padSetting&-121|s<<3}else this.padSetting=o[0]?this.padSetting&~t:this.padSetting|t;else if(n===8)if(e===54){const r=q[this.padSetting>>3&15];o[0]=r&255,o[1]=r>>8}else o[0]=this.padSetting&t?0:1}scanlabCommand(n,e){const[o,,t]=[n[0],n[1],n[2]],r=n.subarray(3);if(o!==7&&o!==8)return;const s=o===8?t&-9:t,a=o===8?t>>3&1:r[0]&1,i=new Uint8Array(Kn),C=this.state.custom,K=g=>C[g*2]|C[g*2+1]<<8,l=C[L*2]<w.length?C[L*2]:0,c=K(13)||w[l],u=K(14)||w[l],M=[25,26,27,28,29].reduce((g,A,k)=>g|(C[A*2]?1:0)<<k,0);s===16?(i[0]=1,N(i,8,c),N(i,10,u),i[12]=a===0?1:0,i[13]=4,N(i,17,K(13)),N(i,19,K(14)),i[21]=this.timingUsOnly?this.timingPreset():C[L*2],i[22]=a===1?1:0,this.debounceSwitch&&(i[23]=1|(this.opticalDebounceOn?2:0))):s===17?(N(i,0,K(20)),N(i,2,K(21)),N(i,4,K(22)),N(i,6,1e3),N(i,8,In*(c+13)),N(i,11,K(20)),N(i,13,c),N(i,15,u),i[17]=In,N(i,18,K(23)),N(i,20,K(24)),i[22]=(M&31)<<2):s===18&&(i[0]=M,i[5]=this.state.rgb[0],i[4]=this.state.rgb[0],i[7]=1,i[21]=125,i[22]=[48,24,12][Math.min(2,C[60])]);const b=Math.min(Math.max(0,e-3),this.debounceSwitch?Kn:Kn-1);r.set(i.subarray(0,b))}rgblightCommand(n){const[e,,o]=[n[0],n[1],n[2]],t=n.subarray(3),r=this.state.rgb;if(e===9)return;const a={1:[0],2:[1],3:[2],4:[3,4]}[o];if(!a){n[0]=P;return}e===7?(a.forEach((i,C)=>{r[i]=t[C]}),this.changed()):a.forEach((i,C)=>{t[C]=r[i]})}identityCommand(n,e,o){const[t,,r]=[n[0],n[1],n[2]],s=n.subarray(3);if(e<16)return;const a=e-5-(o?Ee:0),i=new TextEncoder().encode(this.state.identityName);if(t===8&&r===0)s[0]=1,s[1]=1,s[2]=i.length,s[3]=J,s[4]=2,s.set(this.serial,5);else if(t===8&&r===1){const C=s[0],K=C<i.length?Math.min(a,i.length-C):0;s[0]=0,s[1]=K,s.set(i.subarray(C,C+K),2)}else if(t===7&&r===1){const[C,K]=[s[0],s[1]];if(K>a||C+K>J){s[0]=1;return}this.stagedName.set(s.subarray(2,2+K),C),s[0]=0}else if(t===7&&r===2){const C=s[0];if(C>J){s[0]=1;return}this.state.identityName=new TextDecoder().decode(this.stagedName.subarray(0,C)),this.changed(),s[0]=0}else t===7&&r===3?s[0]=0:s[0]=1}static STATUS_BUILD="svalboard/either:sval @ x4.6.8";statusCommand(n,e){const o=n[0],t=n[1];this.statusRequests.push([o,t]);const r=this.state.custom,s=c=>r[c*2]|r[c*2+1]<<8,a=(c,u)=>{n[c]=u&255,n[c+1]=u>>8&255};if(n.fill(0,0,e),n[0]=o,o===1){const c=new TextEncoder().encode(hn.STATUS_BUILD),u=t<c.length?Math.min(c.length-t,e-5):0;n[1]=1,n[2]=c.length,n[3]=t,n[4]=u,n.set(c.subarray(t,t+u),5);return}if(o!==0||e<40)return;const i=[200,400,600,800,1200,1600,2400,3200,4800,6400,12e3],C=(c,u)=>r[c*2]?u:0,K=this.hostOs===3||this.hostOs===4,l=r[I*2]===F;n[1]=1,n[2]=C(1,1)|C(3,2)|C(8,4)|C(7,8)|C(4,16)|C(11,32)|C(12,64)|(K?128:0),n[3]=(r[30]?1:0)|(this.opticalDebounceOn?2:0)|(this.state.storageFlags&1?4:0)|(l?16:0),n[4]=this.hostOs,a(5,i[r[0]]??800),a(7,i[r[4]]??800),a(9,l?0:s(y)),n[15]=1,a(16,s(13)),a(18,s(14)),a(20,s(20)),a(22,s(21)),a(24,s(22)),a(26,s(24)),a(28,s(23)),a(30,s(20)||2960),a(34,524),n[37]=C(25,1)|C(26,2)|C(27,4)|C(28,8)|C(29,16),n[38]=[48,24,12][r[60]]??48,n[39]=125}svalCommand(n,e){const o=n[1],t=this.state,r=_t[o];if(r){this.tableCommand(n,e,r.table,r.set,r.minLength);return}switch(o){case 0:{O(n,2,xe),n.set(Ae,6),n[14]=Le,n[15]=z[0],n[16]=z[1],n[17]=z[2],n[18]=t.storageFlags&5,n[19]=this.featureFlags2,e>20&&(n[20]=this.featureFlags3),e>21&&(n[21]=(this.padGestures&&this.touchpad&&this.multiFinger?qe|Ge:0)|(this.debugConsole?ze:0)|We|(this.scrollSpeed?Ve:0)|(this.modules.left==="trackpoint"||this.modules.right==="trackpoint"?He:0)|(this.autoMouseLayers?Ze:0)),e>22&&(n[22]=(this.appRules?Ye:0)|(this.statusReport?Xe:0)|(this.leaderFallback?je:0));break}case 42:t.storageFlags&&(t.storageFlags=0,this.changed());break;case 9:{n[2]=t.qmkSettings[2],n[3]=t.qmkSettings[3],n[4]=t.qmkSettings[28];break}case 10:t.qmkSettings[2]=n[2],t.qmkSettings[3]=n[3],t.qmkSettings[28]=n[4],this.changed();break;case 11:break;case 12:this.reset();break;case 13:O(n,2,G.length);break;case 14:{const s=p(n,2);let a=n[4];if((a===0||a>Ln)&&(a=Ln),s>=G.length){n[4]=0;break}const i=Math.min(a,G.length-s);n.set(G.subarray(s,s+i),5),n[4]=i;break}case 16:{const s=p(n,2),a=n.subarray(2,e);a.fill(255);let i=0;for(const C of ln)if(C.qsid>s){if(i+4>a.length)break;N(a,i,C.qsid),i+=2}break}case 17:n[2]=this.qmkSettingsGet(p(n,2),n.subarray(3,e));break;case 18:n[2]=this.qmkSettingsSet(p(n,2),n.subarray(4,e));break;case 19:{const s=V();t.qmkSettings=s.qmkSettings,t.magic=s.magic,this.changed();break}case 22:{if(e<10){n[1]=h;break}O(n,2,this.layerState),O(n,6,1<<t.defaultLayer>>>0),e>=12&&(n[10]=0,n[11]=0);break}case 23:this.layerState=D(n,2);break;case 43:{if(e<3){n[1]=h;break}const s=n[2];if(s>=E){n[2]=1;break}t.defaultLayer=s,this.changed(),n[2]=0;break}case 44:if(e>2){const s=n.subarray(2,e);if(s.fill(0),s.length>=11){s[0]=1;const a=this.padsOs?16:0,i=(C,K)=>{const l=Qe[C];return[9|(K?2:0)|(C==="none"?0:4)|(C==="azoteq"?a:0),l.built,l.detected,l.id0,l.id1]};s.set(i(this.modules.right,!1),1),s.set(i(this.modules.left,!0),6)}}break;case 45:{const s=e>3?n[3]:0;e>2&&n.subarray(2,e).fill(0),s===1&&this.padGestures&&this.touchpad&&e>=58&&this.touchPage(n.subarray(2,e)),s===2&&this.padGestures&&this.touchpad&&this.multiFinger&&e>=58&&(this.fingersReads++,this.fingersPage(n.subarray(2,e)));break}case 57:{const s=n[2],a=n[3]&1,i=p(n,4);if(e>2&&n.subarray(2,e).fill(0),s!==0||e<27)break;if((a?this.modules.right:this.modules.left)!=="pmw3389"){n[2]=1,n[3]=a?16:0;break}const K=Math.floor(this.now()/50)&65535,l=K-i&65535,c=l>256||l===0&&i!==K,u=c?K-256&65535:i,M=K-u&65535,b=Math.min(2,M);n[2]=1,n[3]=3|(c?4:0)|(M>b?8:0)|(a?16:0),N(n,4,u),n[6]=b,N(n,7,K);for(let g=0;g<b;g++){const A=u+g&65535,k=9+g*9,X=Math.sin(A/9+a*2),On=A%80<14,tn=Math.round((a?62:31)+6*X+(On?14:0));n[k]=tn,n[k+1]=Math.max(0,tn-5-A%3),n[k+2]=Math.min(255,tn+6+A%4),n[k+3]=Math.round((a?78:40)+8*X),n[k+4]=Math.round((a?190:140)+10*X),n[k+5]=a?12:6,N(n,k+6,Math.round((a?3200:4500)+300*X)),n[k+8]=On?40+A%20:0}break}case 47:e>2&&n.subarray(2,e).fill(0);break;case 24:{n[2]=U;for(let s=0;s<$;s++)n[3+s]=Hn.includes(s)?ge[this.modules[ye[s]]]:255;break}case 25:n[2]=U;for(let s=0;s<$;s++)n[3+s]=s<U?t.fragments[s]:255;break;case 26:{if(e<24){n[2]=1;break}let s=n[2];if(s>$){n[2]=2;break}s>U&&(s=U);for(let a=0;a<s;a++)t.fragments[a]=n[3+a];this.changed(),n[2]=0;break}case 33:this.tableScan(n);break;case 30:O(n,2,this.macroBufferSize);break;case 31:case 32:{if(e<7){n[1]=h;break}const s=D(n,2),a=n[6],i=this.macroBufferSize;if(a>e-7||s>i||a>i-s){o===31?n[6]=0:n[2]=1;break}o===31?this.macroRead(s,a,n.subarray(7)):(this.macroWrite(s,n.subarray(7,7+a)),this.changed(),n[2]=0);break}case 27:this.labelGet(n,e);break;case 28:this.labelSet(n,e);break;case 29:this.labelClear(n,e);break;case 61:if(!this.flickerLatch){n[1]=h;break}e>3&&this.flickerCommand(n.subarray(2),e-2);break;case 63:if(!this.statusReport||this.statusFails){n[1]=h;break}e>3&&this.statusCommand(n.subarray(2),e-2);break;case 62:if(!this.debugConsole){n[1]=h;break}if(e>4){const s=n[2];this.debugRequests.push(s),(s===0||s===1)&&(this.debugEnable=s===1),n[3]=s<=2?0:1,n[4]=this.debugEnable?1:0}break;case 64:case 65:if(!this.appRules){n[1]=h;break}e>3&&(o===64?this.appForegroundCommand(n.subarray(2),e-2):this.appRulesCommand(n.subarray(2),e-2));break;case 60:if(!this.typingPause){n[1]=h;break}e>3&&this.typingPauseCommand(n.subarray(2),e-2);break;default:n[1]=h}}appRuleOffsets(n){if(n[0]===1&&this.appRulesFormat===1)return Array.from({length:Math.min(n[1],64)},(t,r)=>4+r*24);if(n[0]===1&&this.upgradeAppRules(n),n[0]!==2||n[1]>64)return[];const e=[];let o=4;for(let t=0;t<n[1];t++){if(o+12>n.length||n[o+11]>64||o+12+n[o+11]>n.length)return[];e.push(o),o+=12+n[o+11]}return e}appRulesUsed(n){const e=this.appRuleOffsets(n);if(!e.length)return n[0]===2?4:0;const o=e[e.length-1];return o+12+n[o+11]}upgradeAppRules(n){const e=n.slice(),o=Math.min(e[1],64),t=new Uint8Array(n.length);t[0]=2,t[1]=o;let r=4;const s=a=>{let i=2166136261;for(const C of a)i=Math.imul(i^(C>=65&&C<=90?C+32:C),16777619)>>>0;return i||1};for(let a=0;a<o;a++){const i=4+a*24,C=e.subarray(i+11,i+24),K=C.indexOf(0),l=K<0?C:C.subarray(0,K),c=new Uint8Array([...new TextEncoder().encode("site:"),...l]),u=l[0]===226&&l[1]===128&&l[2]===166;t.set(e.subarray(i,i+10),r),t[r+10]=e[i+10]&1|(l.length&&(s(c)===D(e,i)||u)?2:0),t[r+11]=l.length,t.set(l,r+12),r+=12+l.length}n.set(t)}appRuleFor(n){if(!n)return-1;const e=this.state.appRules;if(e[2]&1)return-1;const o=this.appRuleOffsets(e);for(let t=0;t<o.length;t++)if(!(e[o[t]+10]&1)&&D(e,o[t])===n>>>0)return t;return-1}appFlagsOff(){return this.state.appRules[0]===2&&this.state.appRules[2]&1?8:0}appForegroundLive(){return this.appForeground&&this.timer()<this.appForegroundUntil?this.appForeground:0}appForegroundCommand(n,e){const o=n[0];if(o===1){if(e<6){n[1]=3;return}const t=D(n,1),r=n[5]===0?15:Math.min(n[5],60);this.appForeground=t,this.appForegroundUntil=this.timer()+r*1e3,n.fill(0,1,e);const s=this.appRuleFor(t);n[2]=s<0?255:s,n[3]=(s<0?0:1)|this.appFlagsOff();return}if(o===2){this.appForeground=0,n.fill(0,1,e);return}if(o===0){if(e<31){n[1]=3;return}n.fill(0,1,e);const t=this.appForegroundLive(),r=this.appRuleFor(t),s=this.state.appRules,a=r<0?0:this.appRuleOffsets(s)[r];O(n,2,t),N(n,6,t?Math.min(65535,this.appForegroundUntil-this.timer()):0),n[8]=r<0?255:r;const i=32767,C=r>=0?(s[a+6]|s[a+7]<<8)&i:0,K=r>=0?(s[a+8]|s[a+9]<<8)&i:0;N(n,10,C),N(n,12,K);const l=1<<this.state.defaultLayer>>>0,c=r>=0&&s[a+4]!==255?1<<s[a+4]>>>0:l,u=r>=0&&s[a+5]!==255&&!(K>>s[a+5]&1)?s[a+5]:255;n[9]=u,O(n,14,l),O(n,18,c),O(n,22,this.layerState),O(n,26,((this.layerState|C)&~K|(u===255?0:1<<u))>>>0),n[30]=(r<0?0:1|(c!==l?2:0))|this.appFlagsOff();return}n.fill(0,1,e),n[1]=1}appRulesCommand(n,e){const o=n[0];this.appRulesOps.push(o);const t=this.state.appRules;switch(o){case 0:if(this.appRulesFormat===1){if(e<10){n[1]=3;return}n.fill(0,1,e),n[2]=1,n[3]=64,n[4]=24,n[5]=t[0]===1?Math.min(t[1],64):0,N(n,6,1540),n[8]=48,n[9]=E;return}if(e<14){n[1]=3;return}n.fill(0,1,e),n[2]=2,n[3]=64,n[4]=12,n[5]=this.appRuleOffsets(t).length,N(n,6,nn),n[8]=48,n[9]=E,N(n,10,this.appRulesUsed(t)),n[12]=64,n[13]=t[0]===2?t[2]&1:0;return;case 1:case 2:{if(e<4){n[1]=3;return}const r=p(n,1),s=n[3];if(s>48||r+s>nn){n[1]=1;return}if(o===2){if(e<4+s){n[1]=3;return}this.appRulesStaging.set(n.subarray(4,4+s),r),n[1]=0;return}if(e<5+s){n[1]=3;return}n[4]=s,n[3]=r>>8,n[2]=r&255,n[1]=0,n.set(t.subarray(r,r+s),5);return}case 3:this.appRuleOffsets(t),this.appRulesStaging.set(t),n[1]=0;return;case 4:{if(e<3){n[1]=3;return}const r=this.appRulesStaging,s=r[0]===0&&r[1]===0;if(!s&&(r[0]!==2||r[1]>64||this.appRuleOffsets(r).length!==r[1])){n[1]=4;return}s?r.fill(0):(r[2]&=1,r[3]=0,r.fill(0,this.appRulesUsed(r))),t.set(r),this.changed(),n[1]=0,n[2]=r[1];return}default:n[1]=1}}tableCommand(n,e,o,t,r){const s=Fn[o],a=s.bytes(this.state),i=p(n,2);if(!t){const C=n.subarray(4,4+s.size);C.fill(0),i<f&&C.set(a.subarray(i*s.size,(i+1)*s.size));return}if(e<r){n[1]=h;return}if(i>=f){n[2]=1;return}a.set(n.subarray(4,4+s.size),i*s.size),this.changed(),n[2]=0}tableScan(n){const e=n[2],o=Fn[e];let t=p(n,3),r=!1;const s=new Uint8Array(Z);for(;s.fill(0),!(!o||t>=f);t++)if(s.set(o.bytes(this.state).subarray(t*o.size,(t+1)*o.size)),o.used(s)){r=!0;break}n[3]=r?1:0,n[4]=t&255,n[5]=t>>8&255,r&&n.set(s,6)}labelArray(n){return n===zn&&!this.comboLabels?null:this.state.labels[n]??null}labelGet(n,e){if(e<6+T){n[1]=h;return}const o=this.labelArray(n[2]);if(!o){n[1]=h;return}const t=o.length/T;let r=p(n,3);const s=a=>o.subarray(a*T,(a+1)*T).every(i=>i===0);for(;r<t&&s(r);)r++;n[3]=r<t?1:0,n[4]=r&255,n[5]=r>>8&255,n.subarray(6,6+T).fill(0),r<t&&n.set(o.subarray(r*T,(r+1)*T),6)}labelStatus(n,e){const o=this.labelArray(n);return o?e>=o.length/T?2:0:1}labelSet(n,e){if(e<5+T){n[1]=h;return}const o=n[2],t=p(n,3),r=n.slice(5,5+T);if(!Ct(r)){n[2]=3;return}const s=this.labelStatus(o,t);s===0&&(this.labelArray(o).set(r,t*T),this.changed()),n[2]=s}labelClear(n,e){if(e<5){n[1]=h;return}const o=n[2],t=p(n,3),r=this.labelStatus(o,t);r===0&&(this.labelArray(o).fill(0,t*T,(t+1)*T),this.changed()),n[2]=r}qmkSettingsGet(n,e){const o=this.state;if(n===21)return e.length<4?255:(O(e,0,o.magic),0);const t=ln.find(r=>r.qsid===n);return t?Dn(n)?(e[0]=o.qmkSettings[t.offset]>>t.bit&1,0):t.size>e.length?255:(e.set(o.qmkSettings.subarray(t.offset,t.offset+t.size)),0):255}qmkSettingsSet(n,e){const o=this.state;if(n===21)return e.length<4?255:(o.magic=D(e,0)&1023,this.changed(),0);const t=ln.find(r=>r.qsid===n);return t?Dn(n)?(e[0]?o.qmkSettings[t.offset]|=1<<t.bit:o.qmkSettings[t.offset]&=~(1<<t.bit),this.changed(),0):t.size>e.length?255:(o.qmkSettings.set(e.subarray(0,t.size),t.offset),this.changed(),0):255}firstBootReset(n=4){const e=V();this.factoryKeymap&&e.keymap.set(this.factoryKeymap),e.storageFlags=n,Object.assign(this.state,e),this.changed()}reset(){const n=V(),e=this.state;e.tapDance=n.tapDance,e.combo=n.combo,e.keyOverride=n.keyOverride,e.altRepeatKey=n.altRepeatKey,e.leader=n.leader,e.labels=n.labels,e.fragments=n.fragments,e.macros.fill(0),this.factoryKeymap&&e.keymap.set(this.factoryKeymap),this.changed()}}function Ct(_){let n=!1,e=0;for(;e<T;){const o=_[e];if(o===0){n=!0,e++;continue}if(n||o>=1&&o<=31&&o!==9||o===127)return!1;if(o<=127){e++;continue}let t;if(o>=194&&o<=223)t=1;else if(o>=224&&o<=239)t=2;else if(o>=240&&o<=244)t=3;else return!1;if(e+t>=T)return!1;for(let r=1;r<=t;r++){const s=_[e+r];if(s<128||s>191)return!1}if(o===224&&_[e+1]<160||o===237&&_[e+1]>159||o===240&&_[e+1]<144||o===244&&_[e+1]>143)return!1;e+=1+t}return!0}const Kt=`{
  "version": 1,
  "uid": 5199957870438586395,
  "layout": [
    [
      [
        "KC_LCTRL",
        "LGUI_T(KC_TAB)",
        "KC_LSHIFT",
        "LT1(KC_ENTER)",
        "KC_NO",
        "KC_CAPSLOCK"
      ],
      [
        "KC_V",
        "KC_G",
        "KC_F",
        "KC_R",
        "KC_DQUO",
        "KC_NO"
      ],
      [
        "KC_C",
        "KC_T",
        "KC_D",
        "KC_E",
        "KC_GRAVE",
        "KC_NO"
      ],
      [
        "KC_X",
        "KC_B",
        "KC_S",
        "KC_W",
        "KC_ESCAPE",
        "KC_NO"
      ],
      [
        "KC_Z",
        "KC_LBRACKET",
        "KC_A",
        "KC_Q",
        "KC_DELETE",
        "KC_NO"
      ],
      [
        "KC_LALT",
        "KC_BSPACE",
        "MO(1)",
        "KC_SPACE",
        "KC_NO",
        "MO(2)"
      ],
      [
        "KC_M",
        "KC_QUOTE",
        "KC_J",
        "KC_U",
        "KC_H",
        "KC_NO"
      ],
      [
        "KC_COMMA",
        "KC_COLN",
        "KC_K",
        "KC_I",
        "KC_Y",
        "KC_NO"
      ],
      [
        "KC_DOT",
        "LT14(KC_NO)",
        "KC_L",
        "KC_O",
        "KC_N",
        "KC_NO"
      ],
      [
        "KC_SLASH",
        "KC_BSLASH",
        "KC_SCOLON",
        "KC_P",
        "KC_RBRACKET",
        "KC_NO"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_END",
        "KC_5",
        "KC_4",
        "KC_DLR",
        "KC_PERC",
        "KC_NO"
      ],
      [
        "KC_PGDOWN",
        "KC_MINUS",
        "KC_3",
        "KC_HASH",
        "KC_PLUS",
        "KC_NO"
      ],
      [
        "KC_PGUP",
        "KC_DOT",
        "KC_2",
        "KC_AT",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_HOME",
        "KC_EQUAL",
        "KC_1",
        "KC_EXLM",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_LEFT",
        "KC_CIRC",
        "KC_7",
        "KC_AMPR",
        "KC_6",
        "KC_NO"
      ],
      [
        "KC_UP",
        "KC_NO",
        "KC_8",
        "KC_ASTR",
        "KC_UNDS",
        "KC_NO"
      ],
      [
        "KC_DOWN",
        "KC_NO",
        "KC_9",
        "KC_LPRN",
        "KC_INSERT",
        "KC_NO"
      ],
      [
        "KC_RIGHT",
        "KC_NO",
        "KC_0",
        "KC_RPRN",
        "KC_TILD",
        "KC_NO"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_F14",
        "KC_F5",
        "KC_F4",
        "KC_F24",
        "KC_F15",
        "KC_NO"
      ],
      [
        "KC_F13",
        "KC_F10",
        "KC_F3",
        "KC_F23",
        "KC_NO",
        "KC_NO"
      ],
      [
        "KC_F12",
        "KC_NO",
        "KC_F2",
        "KC_F22",
        "KC_NO",
        "KC_NO"
      ],
      [
        "KC_F11",
        "KC_NO",
        "KC_F1",
        "KC_F21",
        "KC_NO",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_F17",
        "KC_F16",
        "KC_F7",
        "KC_NO",
        "KC_F6",
        "KC_NO"
      ],
      [
        "KC_F18",
        "KC_NO",
        "KC_F8",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      [
        "KC_F19",
        "KC_NO",
        "KC_F9",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      [
        "KC_F20",
        "KC_NO",
        "KC_F10",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ]
    ],
    [
      [
        "KC_TRNS",
        "KC_BTN2",
        "KC_TRNS",
        "KC_BTN1",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_BTN1",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_BTN3",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_BTN2",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "SV_SNIPER_3",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ],
      [
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_TRNS",
        "KC_NO"
      ]
    ]
  ],
  "encoder_layout": [],
  "layout_options": -1,
  "macro": [
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [],
    [
      [
        "text",
        ","
      ]
    ],
    []
  ],
  "svil_protocol": 1,
  "via_protocol": 12,
  "tap_dance": [
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    },
    {
      "on": true,
      "on_tap": "KC_NO",
      "on_hold": "KC_NO",
      "on_double_tap": "KC_NO",
      "on_tap_hold": "KC_NO",
      "tapping_term": 200
    }
  ],
  "combo": [
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    },
    {
      "on": true,
      "keys": [
        "KC_NO",
        "KC_NO",
        "KC_NO",
        "KC_NO"
      ],
      "output": "KC_NO",
      "combo_term": 0
    }
  ],
  "key_override": [
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "trigger": "KC_NO",
      "replacement": "KC_NO",
      "layers": 65535,
      "trigger_mods": 0,
      "negative_mod_mask": 0,
      "suppressed_mods": 0,
      "options": 0
    }
  ],
  "alt_repeat_key": [
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    },
    {
      "on": true,
      "keycode": "KC_NO",
      "alt_keycode": "KC_NO",
      "allowed_mods": 0,
      "options": 0
    }
  ],
  "leader": [
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    },
    {
      "on": true,
      "sequence": [],
      "output": "KC_NO",
      "options": 0
    }
  ],
  "settings": {
    "1": 0,
    "2": 50,
    "3": 0,
    "4": 175,
    "5": 5,
    "6": 5000,
    "7": 200,
    "9": 30,
    "10": 20,
    "11": 1,
    "12": 15,
    "13": 40,
    "14": 10,
    "15": 80,
    "16": 8,
    "17": 40,
    "18": 0,
    "19": 80,
    "20": 5,
    "21": 128,
    "22": 1,
    "23": 0,
    "24": 0,
    "25": 200,
    "26": 1,
    "27": 0,
    "28": 300,
    "29": 1
  },
  "fragment_selections": {
  "left_pinky": "finger_5",
  "left_ring": "finger_5",
  "left_middle": "finger_5",
  "left_index": "finger_5",
  "right_index": "finger_5",
  "right_middle": "finger_5",
  "right_ring": "finger_5",
  "right_pinky": "finger_5",
    "left_thumb": "thumb_left",
    "right_thumb": "thumb_right"
  },
  "fragments": {
    "finger_5": {
      "id": 0,
      "description": "5-key finger cluster (no 2S)",
      "kle": [
        [
          {
            "x": 1
          },
          "N"
        ],
        [
          "W",
          "C",
          "E"
        ],
        [
          {
            "x": 1
          },
          "S"
        ]
      ]
    },
    "finger_6": {
      "id": 1,
      "description": "6-key finger cluster (with 2S)",
      "kle": [
        [
          {
            "x": 1
          },
          "N"
        ],
        [
          "W",
          "C",
          "E"
        ],
        [
          {
            "x": 1
          },
          "S"
        ],
        [
          {
            "x": 1
          },
          "2S"
        ]
      ]
    },
    "thumb_left": {
      "id": 2,
      "description": "Left thumb cluster (6 keys)",
      "kle": [
        [
          {
            "w": 1.5
          },
          "T1",
          "T2",
          {
            "w": 1.5
          },
          "T3"
        ],
        [
          {
            "x": -0.5,
            "w": 2
          },
          "T4",
          "T5",
          {
            "w": 1.5
          },
          "T6"
        ]
      ]
    },
    "thumb_right": {
      "id": 3,
      "description": "Right thumb cluster (6 keys)",
      "kle": [
        [
          {
            "w": 1.5
          },
          "T1",
          "T2",
          {
            "w": 1.5
          },
          "T3"
        ],
        [
          {
            "w": 1.5
          },
          "T4",
          "T5",
          {
            "w": 2
          },
          "T6"
        ]
      ]
    }
  },
  "composition": {
    "instances": [
      {
        "id": "left_pinky",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 0,
              "y": 1.5
            },
            "matrix_map": [
              [
                4,
                3
              ],
              [
                4,
                4
              ],
              [
                4,
                2
              ],
              [
                4,
                1
              ],
              [
                4,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 0,
              "y": 1.5
            },
            "matrix_map": [
              [
                4,
                3
              ],
              [
                4,
                4
              ],
              [
                4,
                2
              ],
              [
                4,
                1
              ],
              [
                4,
                0
              ],
              [
                4,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "left_ring",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 2.5,
              "y": 0
            },
            "matrix_map": [
              [
                3,
                3
              ],
              [
                3,
                4
              ],
              [
                3,
                2
              ],
              [
                3,
                1
              ],
              [
                3,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 2.5,
              "y": 0
            },
            "matrix_map": [
              [
                3,
                3
              ],
              [
                3,
                4
              ],
              [
                3,
                2
              ],
              [
                3,
                1
              ],
              [
                3,
                0
              ],
              [
                3,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "left_middle",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 6,
              "y": 0
            },
            "matrix_map": [
              [
                2,
                3
              ],
              [
                2,
                4
              ],
              [
                2,
                2
              ],
              [
                2,
                1
              ],
              [
                2,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 6,
              "y": 0
            },
            "matrix_map": [
              [
                2,
                3
              ],
              [
                2,
                4
              ],
              [
                2,
                2
              ],
              [
                2,
                1
              ],
              [
                2,
                0
              ],
              [
                2,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "left_index",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 8.5,
              "y": 1.5
            },
            "matrix_map": [
              [
                1,
                3
              ],
              [
                1,
                4
              ],
              [
                1,
                2
              ],
              [
                1,
                1
              ],
              [
                1,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 8.5,
              "y": 1.5
            },
            "matrix_map": [
              [
                1,
                3
              ],
              [
                1,
                4
              ],
              [
                1,
                2
              ],
              [
                1,
                1
              ],
              [
                1,
                0
              ],
              [
                1,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "right_index",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 13.5,
              "y": 1.5
            },
            "matrix_map": [
              [
                6,
                3
              ],
              [
                6,
                4
              ],
              [
                6,
                2
              ],
              [
                6,
                1
              ],
              [
                6,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 13.5,
              "y": 1.5
            },
            "matrix_map": [
              [
                6,
                3
              ],
              [
                6,
                4
              ],
              [
                6,
                2
              ],
              [
                6,
                1
              ],
              [
                6,
                0
              ],
              [
                6,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "right_middle",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 16,
              "y": 0
            },
            "matrix_map": [
              [
                7,
                3
              ],
              [
                7,
                4
              ],
              [
                7,
                2
              ],
              [
                7,
                1
              ],
              [
                7,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 16,
              "y": 0
            },
            "matrix_map": [
              [
                7,
                3
              ],
              [
                7,
                4
              ],
              [
                7,
                2
              ],
              [
                7,
                1
              ],
              [
                7,
                0
              ],
              [
                7,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "right_ring",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 19.5,
              "y": 0
            },
            "matrix_map": [
              [
                8,
                3
              ],
              [
                8,
                4
              ],
              [
                8,
                2
              ],
              [
                8,
                1
              ],
              [
                8,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 19.5,
              "y": 0
            },
            "matrix_map": [
              [
                8,
                3
              ],
              [
                8,
                4
              ],
              [
                8,
                2
              ],
              [
                8,
                1
              ],
              [
                8,
                0
              ],
              [
                8,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "right_pinky",
        "fragment_options": [
          {
            "fragment": "finger_5",
            "placement": {
              "x": 22,
              "y": 1.5
            },
            "matrix_map": [
              [
                9,
                3
              ],
              [
                9,
                4
              ],
              [
                9,
                2
              ],
              [
                9,
                1
              ],
              [
                9,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 22,
              "y": 1.5
            },
            "matrix_map": [
              [
                9,
                3
              ],
              [
                9,
                4
              ],
              [
                9,
                2
              ],
              [
                9,
                1
              ],
              [
                9,
                0
              ],
              [
                9,
                5
              ]
            ],
            "default": true
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "left_thumb",
        "fragment_options": [
          {
            "fragment": "thumb_left",
            "placement": {
              "x": 8,
              "y": 7
            },
            "matrix_map": [
              [
                0,
                3
              ],
              [
                0,
                5
              ],
              [
                0,
                1
              ],
              [
                0,
                4
              ],
              [
                0,
                2
              ],
              [
                0,
                0
              ]
            ]
          },
          {
            "fragment": "finger_5",
            "placement": {
              "x": 8.5,
              "y": 7
            },
            "matrix_map": [
              [
                0,
                3
              ],
              [
                0,
                4
              ],
              [
                0,
                2
              ],
              [
                0,
                1
              ],
              [
                0,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 8.5,
              "y": 7
            },
            "matrix_map": [
              [
                0,
                3
              ],
              [
                0,
                4
              ],
              [
                0,
                2
              ],
              [
                0,
                1
              ],
              [
                0,
                0
              ],
              [
                0,
                5
              ]
            ]
          }
        ],
        "hardware_detect": false
      },
      {
        "id": "right_thumb",
        "fragment_options": [
          {
            "fragment": "thumb_right",
            "placement": {
              "x": 13,
              "y": 7
            },
            "matrix_map": [
              [
                5,
                1
              ],
              [
                5,
                5
              ],
              [
                5,
                3
              ],
              [
                5,
                0
              ],
              [
                5,
                2
              ],
              [
                5,
                4
              ]
            ]
          },
          {
            "fragment": "finger_5",
            "placement": {
              "x": 13.5,
              "y": 7
            },
            "matrix_map": [
              [
                5,
                3
              ],
              [
                5,
                4
              ],
              [
                5,
                2
              ],
              [
                5,
                1
              ],
              [
                5,
                0
              ]
            ]
          },
          {
            "fragment": "finger_6",
            "placement": {
              "x": 13.5,
              "y": 7
            },
            "matrix_map": [
              [
                5,
                3
              ],
              [
                5,
                4
              ],
              [
                5,
                2
              ],
              [
                5,
                1
              ],
              [
                5,
                0
              ],
              [
                5,
                5
              ]
            ]
          }
        ],
        "hardware_detect": false
      }
    ]
  },
  "keylayout": {
    "0": {
      "x": 10.8,
      "y": 6.5,
      "w": 1.5,
      "h": 1,
      "row": 0,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T6"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "1": {
      "x": 10.8,
      "y": 5.5,
      "w": 1.5,
      "h": 1,
      "row": 0,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T3"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "2": {
      "x": 9.8,
      "y": 6.5,
      "w": 1,
      "h": 1,
      "row": 0,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T5"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "3": {
      "x": 8.3,
      "y": 5.5,
      "w": 1.5,
      "h": 1,
      "row": 0,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T1"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "4": {
      "x": 7.800000000000001,
      "y": 6.5,
      "w": 2,
      "h": 1,
      "row": 0,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T4"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "5": {
      "x": 9.8,
      "y": 5.5,
      "w": 1,
      "h": 1,
      "row": 0,
      "col": 5,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T2"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "6": {
      "x": 9.5,
      "y": 3.5,
      "w": 1,
      "h": 1,
      "row": 1,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "7": {
      "x": 10.5,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 1,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "8": {
      "x": 9.5,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 1,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "9": {
      "x": 9.5,
      "y": 1.5,
      "w": 1,
      "h": 1,
      "row": 1,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "10": {
      "x": 8.5,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 1,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "12": {
      "x": 7,
      "y": 2,
      "w": 1,
      "h": 1,
      "row": 2,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "13": {
      "x": 8,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 2,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "14": {
      "x": 7,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 2,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "15": {
      "x": 7,
      "y": 0,
      "w": 1,
      "h": 1,
      "row": 2,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "16": {
      "x": 6,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 2,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "18": {
      "x": 3.5,
      "y": 2,
      "w": 1,
      "h": 1,
      "row": 3,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "19": {
      "x": 4.5,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 3,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "20": {
      "x": 3.5,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 3,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "21": {
      "x": 3.5,
      "y": 0,
      "w": 1,
      "h": 1,
      "row": 3,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "22": {
      "x": 2.5,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 3,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "24": {
      "x": 1,
      "y": 3.5,
      "w": 1,
      "h": 1,
      "row": 4,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "25": {
      "x": 2,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 4,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "26": {
      "x": 1,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 4,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "27": {
      "x": 1,
      "y": 1.5,
      "w": 1,
      "h": 1,
      "row": 4,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "28": {
      "x": 0,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 4,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "30": {
      "x": 12.7,
      "y": 6.5,
      "w": 1.5,
      "h": 1,
      "row": 5,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T4"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "31": {
      "x": 12.7,
      "y": 5.5,
      "w": 1.5,
      "h": 1,
      "row": 5,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T1"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "32": {
      "x": 14.2,
      "y": 6.5,
      "w": 1,
      "h": 1,
      "row": 5,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T5"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "33": {
      "x": 15.2,
      "y": 5.5,
      "w": 1.5,
      "h": 1,
      "row": 5,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T3"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "34": {
      "x": 15.2,
      "y": 6.5,
      "w": 2,
      "h": 1,
      "row": 5,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T6"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "35": {
      "x": 14.2,
      "y": 5.5,
      "w": 1,
      "h": 1,
      "row": 5,
      "col": 5,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "T2"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "36": {
      "x": 14.5,
      "y": 3.5,
      "w": 1,
      "h": 1,
      "row": 6,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "37": {
      "x": 15.5,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 6,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "38": {
      "x": 14.5,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 6,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "39": {
      "x": 14.5,
      "y": 1.5,
      "w": 1,
      "h": 1,
      "row": 6,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "40": {
      "x": 13.5,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 6,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "42": {
      "x": 17,
      "y": 2,
      "w": 1,
      "h": 1,
      "row": 7,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "43": {
      "x": 18,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 7,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "44": {
      "x": 17,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 7,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "45": {
      "x": 17,
      "y": 0,
      "w": 1,
      "h": 1,
      "row": 7,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "46": {
      "x": 16,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 7,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "48": {
      "x": 20.5,
      "y": 2,
      "w": 1,
      "h": 1,
      "row": 8,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "49": {
      "x": 21.5,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 8,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "50": {
      "x": 20.5,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 8,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "51": {
      "x": 20.5,
      "y": 0,
      "w": 1,
      "h": 1,
      "row": 8,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "52": {
      "x": 19.5,
      "y": 1,
      "w": 1,
      "h": 1,
      "row": 8,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "54": {
      "x": 23,
      "y": 3.5,
      "w": 1,
      "h": 1,
      "row": 9,
      "col": 0,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "S"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "55": {
      "x": 24,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 9,
      "col": 1,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "E"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "56": {
      "x": 23,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 9,
      "col": 2,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "C"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "57": {
      "x": 23,
      "y": 1.5,
      "w": 1,
      "h": 1,
      "row": 9,
      "col": 3,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "N"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    },
    "58": {
      "x": 22,
      "y": 2.5,
      "w": 1,
      "h": 1,
      "row": 9,
      "col": 4,
      "color": "#cccccc",
      "textColor": [],
      "labels": [
        "W"
      ],
      "rotation_angle": 0,
      "rotation_x": 0,
      "rotation_y": 0
    }
  },
  "cosmetic": {
    "layer": {},
    "layer_colors": {
      "0": "green",
      "1": "orange",
      "2": "blue",
      "3": "orange",
      "4": "yellow",
      "5": "blue",
      "6": "red",
      "7": "red",
      "8": "magenta",
      "9": "purple",
      "10": "orange",
      "11": "green",
      "12": "blue",
      "13": "blue",
      "14": "yellow",
      "15": "magenta"
    }
  },
  "custom_values": [
    {
      "key": "id_layer0_color",
      "channel": 0,
      "valueId": 0,
      "data": [
        85,
        255
      ]
    },
    {
      "key": "id_layer1_color",
      "channel": 0,
      "valueId": 1,
      "data": [
        21,
        255
      ]
    },
    {
      "key": "id_layer2_color",
      "channel": 0,
      "valueId": 2,
      "data": [
        149,
        255
      ]
    },
    {
      "key": "id_layer3_color",
      "channel": 0,
      "valueId": 3,
      "data": [
        11,
        176
      ]
    },
    {
      "key": "id_layer4_color",
      "channel": 0,
      "valueId": 4,
      "data": [
        43,
        255
      ]
    },
    {
      "key": "id_layer5_color",
      "channel": 0,
      "valueId": 5,
      "data": [
        128,
        255
      ]
    },
    {
      "key": "id_layer6_color",
      "channel": 0,
      "valueId": 6,
      "data": [
        0,
        255
      ]
    },
    {
      "key": "id_layer7_color",
      "channel": 0,
      "valueId": 7,
      "data": [
        0,
        255
      ]
    },
    {
      "key": "id_layer8_color",
      "channel": 0,
      "valueId": 8,
      "data": [
        234,
        255
      ]
    },
    {
      "key": "id_layer9_color",
      "channel": 0,
      "valueId": 9,
      "data": [
        191,
        255
      ]
    },
    {
      "key": "id_layer10_color",
      "channel": 0,
      "valueId": 10,
      "data": [
        11,
        176
      ]
    },
    {
      "key": "id_layer11_color",
      "channel": 0,
      "valueId": 11,
      "data": [
        106,
        255
      ]
    },
    {
      "key": "id_layer12_color",
      "channel": 0,
      "valueId": 12,
      "data": [
        128,
        255
      ]
    },
    {
      "key": "id_layer13_color",
      "channel": 0,
      "valueId": 13,
      "data": [
        128,
        255
      ]
    },
    {
      "key": "id_layer14_color",
      "channel": 0,
      "valueId": 14,
      "data": [
        43,
        255
      ]
    },
    {
      "key": "id_layer15_color",
      "channel": 0,
      "valueId": 15,
      "data": [
        213,
        255
      ]
    }
  ]
}
`,lt={[ie]:{0:"Base",1:"Numbers"},[Ce]:{0:"A or Ctrl"},[Ke]:{1:"Greeting"},[zn]:te},Zn=32768,ct=32768,Nt=128,cn=32768;function m(_,n,e){_[n]=e&255,_[n+1]=e>>8&255}function ut(_,n,e){const o=new TextEncoder().encode(e).subarray(0,T);_.set(o,n*T)}function Y(){const _=z.join(".");return oe()!==_&&se(_),yn.registerKnownCustomKeycodes(B.customKeycodes??[]),n=>{const e=yn.parse(n);return Number.isFinite(e)&&e>=0&&e<=65535?e:0}}function Yn(_=Y()){const n=JSON.parse(Kt).layout??[],e=new Uint8Array(E*d*x*2);for(let o=0;o<E;o++)for(let t=0;t<d;t++)for(let r=0;r<x;r++){const s=n[o]?.[t]?.[r],a=s?_(s):0,i=((o*d+t)*x+r)*2;e[i]=a>>8,e[i+1]=a&255}return e}const pt={KC_Z:"LCTL(KC_1)",KC_X:"LCTL_T(KC_2)",KC_C:"LT1(KC_3)",KC_V:"LSFT(KC_4)",KC_B:"LALT(KC_SLASH)",KC_M:"LGUI(KC_1)",KC_N:"RALT(KC_7)",KC_G:"KC_2",KC_H:"KC_8"},St=[{keys:["KC_COMMA","KC_DOT"],output:"KC_ENTER"},{keys:["LCTL(KC_1)","LCTL_T(KC_2)"],output:"KC_TAB"},{keys:["LT1(KC_3)","LALT(KC_SLASH)","KC_SLASH"],output:"KC_ESCAPE"},{keys:["KC_SLASH","KC_QUOTE"],output:"KC_BSPACE"},{keys:["KC_8","KC_I"],output:"KC_DELETE"}];function dt(_){const n=Y(),e=new Map(Object.entries(pt).map(([o,t])=>[n(o),n(t)]));for(let o=0;o<d*x*2;o+=2){const t=_.keymap[o]<<8|_.keymap[o+1],r=e.get(t);r!==void 0&&(_.keymap[o]=r>>8,_.keymap[o+1]=r&255)}St.forEach((o,t)=>{const r=(Nn.combo.length+t)*H;_.combo.fill(0,r,r+H),o.keys.forEach((s,a)=>m(_.combo,r+a*2,n(s))),m(_.combo,r+8,n(o.output)),m(_.combo,r+10,Zn)})}function Tt(_){const n=Y();m(_.altRepeatKey,0,n("KC_A")),m(_.altRepeatKey,2,n("KC_S")),_.altRepeatKey[4]=0,_.altRepeatKey[5]=0}function Rt(_){const n=Y(),e=n("KC_COMMA"),o=n("QK_LEADER");for(let r=0;r<d*x*2;r+=2)(_.keymap[r]<<8|_.keymap[r+1])===e&&(_.keymap[r]=o>>8,_.keymap[r+1]=o&255);const t=(r,s,a,i)=>{const C=r*Z;_.leader.fill(0,C,C+Z),s.forEach((K,l)=>m(_.leader,C+l*2,n(K))),m(_.leader,C+10,n(a)),m(_.leader,C+12,i)};t(0,["KC_E","KC_M"],"M0",cn),t(1,["KC_T","KC_Y"],"KC_PSCR",cn),t(f-1,[],"KC_COMMA",cn),m(_.qmkSettings,40,1e3)}function Un(_,n){const e=[];for(const[o,...t]of _)if(o==="text"&&e.push(...new TextEncoder().encode(String(t[0]))),o==="tap")for(const r of t){const s=n(String(r));s>0&&s<256?e.push(1,1,s):s>=256&&e.push(1,5,s&255,s>>8)}return e}function mt(){const _=Y(),n=V();n.keymap=Yn(_),Nn.combo.forEach((t,r)=>{const s=r*H;t.keys.forEach((a,i)=>m(n.combo,s+i*2,_(a))),m(n.combo,s+8,_(t.output)),m(n.combo,s+10,(t.on?Zn:0)|t.combo_term&32767)}),Nn.tap_dance.forEach((t,r)=>{const s=r*W;[t.on_tap,t.on_hold,t.on_double_tap,t.on_tap_hold].forEach((a,i)=>m(n.tapDance,s+i*2,_(a))),m(n.tapDance,s+8,(t.on?ct:0)|t.tapping_term&32767)});const e=[Un([["tap","KC_A"]],_),Un([["text","hello world"]],_)];let o=0;for(const t of e)n.macros.set(t,o),o+=t.length+1;m(n.keyOverride,0,_("KC_BSPACE")),m(n.keyOverride,2,_("KC_DELETE")),n.keyOverride.set([255,255,0,0,34,0,34,Nt|7],4);for(const[t,r]of Object.entries(lt))for(const[s,a]of Object.entries(r))ut(n.labels[Number(t)],Number(s),a);return n.fragments.fill(0,0,U),n}const S="Simulated Svalboard",ht=12346,Ot=16452,ft=32;function gt(_){const n={reportId:0,items:[{reportSize:8,reportCount:_,usagePage:65376}]};return{usagePage:65376,usage:97,type:1,children:[],inputReports:[n],outputReports:[n],featureReports:[]}}function yt(){if(typeof MessageChannel<"u"&&typeof window<"u"&&!/jsdom/i.test(navigator.userAgent)){const _=new MessageChannel,n=[];return _.port1.onmessage=()=>n.shift()?.(),e=>{n.push(e),_.port2.postMessage(0)}}return _=>setTimeout(_,0)}function bt(){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;try{const _="onmessage = (e) => { const [id, due] = e.data; while (performance.timeOrigin + performance.now() < due) {} postMessage(id); };",n=new Worker(URL.createObjectURL(new Blob([_],{type:"text/javascript"}))),e=new Map;let o=0,t=!1;return n.onerror=()=>{t=!0;for(const r of e.values())setTimeout(r,0);e.clear()},n.onmessage=r=>{const s=e.get(r.data);e.delete(r.data),s?.()},(r,s)=>{if(t){setTimeout(r,s);return}const a=o++;e.set(a,r),n.postMessage([a,performance.timeOrigin+performance.now()+s])}}catch{return null}}class Bn extends EventTarget{oninputreport=null;vendorId=ht;productId=Ot;productName=S;reportLength;collections;firmware;sent=[];replyDelayMs=0;isOpen=!1;persisting;schedule;linkClock;constructor(n={}){super(),this.reportLength=n.reportLength??ft,this.collections=[gt(this.reportLength)];const e=n.persist??(!n.state&&n.seedTurbo===void 0&&!n.seedLeaderZero&&!n.seedUnread&&!n.seedLegends&&!n.seedAltRepeat&&!n.seedLeader);this.persisting=e;let o=n.state??(e?Se():null);if(!o){if(o=mt(),n.seedTurbo!==void 0){const t=o.custom;t[18]=n.seedTurbo,t[26]=t[27]=t[28]=t[29]=0}n.seedLeaderZero&&(o.qmkSettings[40]=o.qmkSettings[41]=0,o.qmkSettings[42]=0),n.seedLegends&&dt(o),n.seedAltRepeat&&Tt(o),n.seedLeader&&Rt(o),n.seedUnread&&(o.tapDance[18]=0,o.tapDance[19]=0,o.tapDance[10]=5,o.tapDance[11]=0),e&&En(o)}this.firmware=new hn(o,{comboLabels:n.comboLabels??!0,typingPause:n.typingPause??!0,flickerLatch:n.flickerLatch??!0,debugConsole:n.debugConsole??!0,statusReport:n.statusReport??!0,debounceSwitch:n.debounceSwitch??!0,timingUsOnly:n.timingUsOnly??!0,padGestures:n.padGestures??!0,scrollSpeed:n.scrollSpeed??!0,autoMouseLayers:n.autoMouseLayers??!0,appRules:n.appRules??!0,leaderFallback:n.leaderFallback??!0,leftTrackball:n.leftTrackball??!1,touchpad:n.touchpad??!1,modules:n.modules,hostTouchpad:n.hostTouchpad??!1,multiFinger:n.multiFinger??!0,onChange:t=>{this.persisting&&En(t)},factoryKeymap:Yn(),serial:n.serial,unread:n.seedUnread?{qmkSettings:!0,customIds:[0,7]}:void 0}),this.schedule=n.schedule??yt()}forgetSettings(){this.persisting=!1,de()}present=!0;async simulateFirmwareUpdate(n={}){const e=typeof navigator<"u"?navigator.hid:void 0,o=t=>{const r=new Event(t);Object.defineProperty(r,"device",{value:this}),e?.dispatchEvent(r)};this.present=!1,this.isOpen=!1,o("disconnect"),await new Promise(t=>setTimeout(t,n.goneMs??1500)),this.firmware.firstBootReset(n.flags??4),this.present=!0,o("connect")}asHIDDevice(){return this}get opened(){return this.isOpen}get state(){return this.firmware.state}async open(){this.isOpen=!0}async close(){this.isOpen=!1}async forget(){this.isOpen=!1}async sendReport(n,e){if(!this.isOpen)throw new DOMException("The device must be opened first.","InvalidStateError");const o=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength),t=new Uint8Array(this.reportLength);if(t.set(o.subarray(0,this.reportLength)),this.sent.push(t),this.sent.length>2e3&&this.sent.splice(0,this.sent.length-2e3),n!==0)return;let r;try{r=this.firmware.receive(t)}catch(s){console.error("[fake board] The simulated firmware failed on a report:",s),r=null}if(r)if(this.replyDelayMs>0){this.linkClock===void 0&&(this.linkClock=bt());const s=this.linkClock;s?s(()=>this.deliver(r),this.replyDelayMs):setTimeout(()=>this.deliver(r),this.replyDelayMs)}else this.schedule(()=>this.deliver(r))}async sendFeatureReport(){throw new DOMException("The simulated board has no feature reports.","NotSupportedError")}async receiveFeatureReport(){throw new DOMException("The simulated board has no feature reports.","NotSupportedError")}deliver(n){if(!this.isOpen)return;const e=new ArrayBuffer(this.reportLength);new Uint8Array(e).set(n);const o=new Event("inputreport");Object.defineProperties(o,{device:{value:this},reportId:{value:0},data:{value:new DataView(e)}}),this.oninputreport?.(o),this.dispatchEvent(o)}}function kt(_,n){const e=document.createElement("div");e.setAttribute("role","status"),e.dataset.fakeBoardBadge=_,e.className="fixed bottom-2 right-2 z-[1000] flex items-center gap-2 rounded-full border border-kb-gray-border bg-kb-warn-bg px-3 py-1 text-xs font-medium text-kb-warn-ink shadow-sm";const o=document.createElement("span");o.textContent=_==="old"?`${S}, firmware without combo names`:_==="no-pause"?`${S}, firmware that can't pause typing`:_==="turbo6"?`${S}, updated from turbo 6`:_==="leader0"?`${S}, leader timeout stored as 0`:_==="touchpad"?`${S}, touchpads`:_==="touchpad-gestures"?`${S}, touchpads on built-in gestures`:_==="pointing"?`${S}, left trackball and right touchpad`:_==="pointing-os"?`${S}, left trackball and right touchpad, driven by the computer`:_==="two-balls"?`${S}, a trackball on each half`:_==="ball-trackpoint"?`${S}, left trackball and right TrackPoint`:_==="no-module"?`${S}, no pointing module`:_==="touchpad-434"?`${S}, touchpads, v4.3.4 firmware`:_==="altrepeat"?`${S}, one Alt-Repeat entry`:_==="leader"?`${S}, Leader with a fallback`:_==="legends"?`${S}, legend samples`:_==="unread"?`${S}, some reads unanswered`:S;const t=document.createElement("button");t.type="button",t.textContent="Reset",t.title="Put the simulated board back to its starting settings",t.className="cursor-pointer underline underline-offset-2 text-kb-warn-ink",t.addEventListener("click",()=>{window.confirm("Put the simulated board back to its starting settings? Its changes are lost.")&&n()}),e.append(o,t);const r=()=>document.body.appendChild(e);document.body?r():document.addEventListener("DOMContentLoaded",r,{once:!0})}function Et(_){const n=_==="pointing"||_==="pointing-os",e=_==="touchpad"||_==="touchpad-gestures"||_==="touchpad-434"||n,o=_==="combo-names"||_==="turbo6"||_==="leader0"||_==="unread"||_==="legends"||_==="altrepeat"||_==="leader"||_==="two-balls"||_==="ball-trackpoint"||_==="no-module"||e,t=_==="two-balls"?{left:"pmw3389",right:"pmw3389"}:_==="ball-trackpoint"?{left:"pmw3389",right:"trackpoint"}:void 0,r=new Bn({comboLabels:_!=="old",typingPause:o,flickerLatch:o,debugConsole:o&&_!=="touchpad-434",statusReport:o&&_!=="touchpad-434",debounceSwitch:o,timingUsOnly:o,seedTurbo:_==="turbo6"?6:void 0,seedLeaderZero:_==="leader0",seedUnread:_==="unread",seedLegends:_==="legends",seedAltRepeat:_==="altrepeat",seedLeader:_==="leader",reportLength:o?64:32,padGestures:o,scrollSpeed:o&&_!=="touchpad-434",autoMouseLayers:o&&_!=="touchpad-434",appRules:o&&_!=="touchpad-434",leaderFallback:o&&_!=="touchpad-434",leftTrackball:n,touchpad:e,modules:t,hostTouchpad:_==="touchpad"||_==="touchpad-434"||_==="pointing-os",multiFinger:_!=="touchpad-434"}),s=()=>{r.forgetSettings(),window.location.reload()},a=()=>{const i=new Bn({persist:!1,serial:[14,126,18,52,86,120,154,188],reportLength:o?64:32});return navigator.hid?.others?.unshift(i.asHIDDevice()),i};return window.keybardFakeBoard={device:r,wipe:s,addOtherBoard:a},kt(_,s),console.info(`[fake board] ${S} (${_==="old"?"firmware without combo names":_==="no-pause"?"firmware that can't pause typing":"combo names on the board"}) in place of WebHID.`),r.asHIDDevice()}export{Et as installFakeBoard};
