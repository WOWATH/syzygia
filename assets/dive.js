/*! Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var vi=["bubble","star","roll","love","nap"].map(i=>[i,window.blueText("pal."+i)]),{sin:pt,cos:On,PI:Zn,min:xu,max:vu,abs:_u}=Math,En=2*Zn,Gl=i=>xu(1,vu(0,i));function Jn(i,e=0,t=1){return i=Gl((i-e)/(t-e)),i*i*(3-2*i)}var ms=(i,e,t,n=.1)=>Jn(i,e,e+n)*(1-Jn(i,t-n,t)),Bl=new Path2D("M0 .91 C-.26 .59-1 .19-1-.34 C-1-1.02-.24-1.05 0-.55 C.24-1.05 1-1.02 1-.34 C1 .19.26 .59 0 .91Z"),Hl=new Path2D("M-.21-.74 Q0-1.24.21-.74 L.38-.41 L.76-.34 Q1.24-.29.88.08 L.59.35 L.65.73 Q.71 1.16.32.94 L0 .76 L-.32 .94 Q-.71 1.16-.65.73 L-.59.35 L-.88.08 Q-1.24-.29-.76-.34 L-.38-.41Z"),nr=new Path2D("M0-1Q.08-.12.75 0Q.08.05 0 1Q-.08.05-.75 0Q-.08-.12 0-1");function Jr(i,e,t,n,s,r=0){if(n<1e-4)return;if(i.save(),i.translate(e,t),i.rotate(r),i.scale(n,n),s===nr){i.fillStyle="#fffbd9",i.fill(s),i.restore();return}let o=s===Hl,a=i.createLinearGradient(0,-1,0,1);a.addColorStop(0,o?"#fff9a3":"#ffe0eb"),a.addColorStop(.58,o?"#ffcf5c":"#ff85b4"),a.addColorStop(1,o?"#ff9940":"#f04b8c"),i.fillStyle=a,i.fill(s),i.lineWidth=.09,i.strokeStyle="#fffbdc",i.stroke(s),i.fillStyle="white",i.beginPath(),i.ellipse(-.48,-.34,.18,.105,-.72,0,En),i.fill(),i.restore()}function xa(i,e,t,n){if(n<.001)return;i.save(),i.translate(e,t),i.scale(n,n);let s=i.createRadialGradient(0,0,.2,0,0,1);s.addColorStop(0,"#85d7ff15"),s.addColorStop(.6,"#84eaff32"),s.addColorStop(.93,"#83f9ff86"),s.addColorStop(1,"#fffddbba"),i.fillStyle=s,i.strokeStyle="#bfffff",i.lineWidth=.055,i.beginPath(),i.arc(0,0,1,0,En),i.fill(),i.stroke();for(let[r,o,a,l]of[[3.84,4.57,"white",.14],[.51,1.44,"#ffcbec",.13],[2,2.45,"#fff0b2",.075]])i.beginPath(),i.arc(0,0,.817,r,o),i.strokeStyle=a,i.lineWidth=l,i.lineCap="round",i.stroke();i.fillStyle="#fff",i.beginPath(),i.arc(-.73,-.26,.09,0,En),i.fill(),i.restore()}function zl(i,e,t,n,s,r=nr){if(n<=0||n>=1)return;let o=s*(.19+.81*(1-(1-n)**2));for(let a=0;a<9;a++){let l=a*En/9+n*.28,c=o*(a%2?.78:1);Jr(i,e+c*On(l),t+c*pt(l)+.08*n*n,(a%2?.043:.027)*pt(Zn*n)**.61,a%3?nr:r,l*.23)}}function Bm(i,e,t,n,s){let r=i.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,s),r.addColorStop(1,"#fff1c000"),i.fillStyle=r,i.fillRect(e-n,t-n,n*2,n*2)}function yu(i,e,t){let n=ms(e,0,1,.14),s=En*e,r=0,o=0,a=0,l=1,c="open",h=0,f=0,u=1;switch(i){case"bubble":{let g=Gl((e-.16)/.6)*3,b=_u(On(Zn*g))**10*ms(e,.1,.83,.06);r=-.094+.022*pt(s*3),o=.037-.086*b,a=-.07-.33*b,l=.83-.05*b,f=-1,h=.77,u=1+b,e>.76&&e<.9&&(c="smile");break}case"star":r=-.065+.156*pt(s*1.57-1.03),o=.005+.112*On(s*1.83-.49),a=-.36*pt(s*1.83-.49),u=2.1,l=.77+.086*pt(s*2),h=1,f=-.82*On(s*1.67),e>.73&&e<.87&&(c="smile");break;case"roll":{let g=Jn(e,.16,.83)*En;r=.151*pt(g)-.044,o=.103*On(g)-.045,a=-g+.08*pt(s*2),l=.74+.14*On(g),e>.24&&e<.8&&(c="smile"),u=2;break}case"love":case"pat":{let g=i==="pat";a=-.2+.185*pt(s*2.6),l=(g?.959:.85)+.048*pt(s*3),o=(g?-.062:0)+.037*pt(s*3),r=g?-.01:-.107,c=g||e>.21&&e<.78?"smile":"open",u=g?3.2:1.81;break}case"nap":r=-.052,o=.042+.016*pt(s*2)-.097*pt(Zn*Jn(e,.76,.93)),a=.328+.036*pt(s*2)-.52*pt(Zn*Jn(e,.76,.93)),l=.84+.018*On(s*2),e>.13&&e<.79&&(c="sleep"),u=.13}n<.16&&(c="open");let d=t?1:.84;return{dx:d*n*r,dy:d*n*o,turn:i==="roll"?a:a*n,size:1+n*(l-1),mood:c,lookX:h,lookY:f,vigor:u,weight:n}}function Mu(i,e,t,n){let{x:s,y:r}=n;if(i.save(),i.lineCap="round",e==="bubble"){let o=Gl((t-.16)/.6)*3,a=_u(pt(Zn*o))**.87,l=(.085+.025*a)*ms(t,.03,.79,.083),c=s+.016+.042*pt(Zn*o),h=r-l-.25*a;xa(i,c,h,l),Jr(i,c,h,.48*l,Bl,.22*pt(t*16));for(let f=0;f<2;f++){let u=(t*2.6+f*.4)%1;xa(i,s-.06-.116*u,r-.23*u,.033*pt(Zn*u)*ms(t,0,.79))}zl(i,.275,-.331,(t-.745)/.225,.234,Bl)}else if(e==="star"){let o=ms(t,.012,.81,.08);for(let a=7;a>=0;a--){let l=vu(0,t-a*.013),c=1-Jn(t,.653,.78),h=s+c*(.074-.121*On(l*En*1.6)),f=r-c*(.23+.117*pt(2.17*En*l));a===0&&Bm(i,h,f,.157,"#ffd157ac"),Jr(i,h,f,o*(a?.029*(1-a/8):.088),a?nr:Hl,l*En*1.62)}zl(i,s,r,(t-.765)/.221,.27,Hl)}else if(e==="roll"){let o=ms(t,.02,.958,.18);for(let a=0;a<18;a++){let l=a*En/18+En*.24*t,c=.442+.018*pt(l*4+t*7),h=-.04+On(l)*c,f=-.056+pt(l)*.85*c;a%3?xa(i,h,f,(.019+.011*(a%2))*o):Jr(i,h,f,.043*o,nr,.16)}}else if(e==="love"||e==="pat"){let o=e==="pat";for(let a=0;a<7;a++){let l=(t-(a*.075+.018))/.45;if(l<0||l>=1)continue;let c=(o?.14:s)+(.22*On(a*2.4)-.06)*l,h=(o?-.252:r)-l*.45;Jr(i,c,h,(a%3?.054:.092)*pt(Zn*l)**.71,a%3===1?nr:Bl,.31*pt(l*En+a))}}else if(e==="nap"){let o=ms(t,.02,.93,.16);for(let a=0;a<6;a++)xa(i,-.35+a*.112,.202+.031*pt(a*2.7+t*5),(.101+.012*On(a*3))*o);for(let a=0;a<3;a++){let l=(t*1.61+a/3)%1;i.save(),i.translate(.26+.17*l+.031*pt(7*l),-.085-.388*l);let c=(.033+.045*l)*o*xu(1,pt(l*Zn)*3);c>.002&&(i.scale(c,c),i.rotate(.3*pt(5*l)),i.beginPath(),i.moveTo(-.75,-.69),i.lineTo(.75,-.69),i.lineTo(-.75,.69),i.lineTo(.75,.69),i.lineJoin="round",i.strokeStyle="#145180",i.lineWidth=.55,i.stroke(),i.strokeStyle="#fffbd3",i.lineWidth=.349,i.stroke()),i.restore()}zl(i,.2,-.17,(t-.79)/.21,.168)}i.restore()}var zm=[["\u8DC3\u8FC7\u7AD9\u949F",[[.09,-.03,.024,15,1.06],[.21,.065,-.086,-17,.8],[.38,.218,-.214,-8,.63],[.53,.318,-.135,22,.51],[.69,.225,.007,18,.57],[.85,.053,-.045,-13,.86]]],["\u8FFD\u661F\u7FFB\u8EAB",[[.14,.074,.035,19,.85],[.29,.226,.025,-12,.61],[.385,.32,-.064,-58,.52],[.5,.232,-.193,-139,.53],[.61,.077,-.159,-222,.57],[.72,.035,-.036,-318,.65],[.82,.108,-.008,-367,.81],[.93,.036,-.02,-354,.95]]],["\u6DF1\u6F5C\u56DE\u8DC3",[[.11,.015,-.08,-21,.89],[.23,.109,-.021,44,.685],[.39,.191,.093,50,.53],[.535,.28,.12,-8,.47],[.68,.309,-.026,-58,.61],[.81,.146,-.142,-17,.76],[.92,.018,-.052,15,.92]]],["\u9A91\u58EB\u51B2\u523A",[[.13,-.013,.043,19,.94],[.23,-.044,.041,-9,.79],[.34,.065,.007,-17,.83],[.48,.399,-.117,-15,.68],[.615,.384,-.163,6,.44],[.762,.135,-.091,24,.61],[.883,.052,.002,21,.82]]],["\u53CC\u91CD\u6D9F\u6F2A",[[.125,.028,-.048,-32,.81],[.245,.144,-.168,0,.6],[.355,.284,-.034,47,.56],[.46,.343,.029,-11,.58],[.58,.202,-.109,-43,.51],[.691,.064,-.16,14,.58],[.796,.136,-.049,40,.68],[.906,.069,-.004,-7,.895]]],["\u96EA\u5730\u6ED1\u7FD4",[[.13,-.008,-.056,-24,.91],[.28,.11,-.201,-21,.71],[.406,.266,-.194,17,.5],[.543,.315,-.112,24,.52],[.675,.079,-.016,13,.63],[.787,.166,.028,-12,.77],[.895,.031,-.012,-8,.9]]],["\u56DB\u53F6\u8349\u7ED5\u6E38",[[.115,.023,.002,13,.89],[.225,.141,-.038,-21,.62],[.317,.118,-.166,-41,.49],[.41,.244,-.12,34,.51],[.515,.358,-.145,-28,.53],[.6,.302,-.016,41,.49],[.695,.192,.032,-10,.55],[.78,.139,-.079,-34,.69],[.893,.013,-.049,6,.84]]],["\u6469\u5929\u8F6E\u56DE\u65CB",[[.11,.022,-.041,-13,.92],[.25,.125,-.139,-17,.64],[.373,.27,-.176,12,.54],[.47,.374,-.072,83,.48],[.566,.301,.046,158,.51],[.663,.127,.045,218,.62],[.759,.064,-.058,303,.688],[.864,.092,-.098,358,.797]]],["\u7A7F\u82B1\u6298\u8FD4",[[.127,.063,-.019,-7,.82],[.255,.241,.051,27,.645],[.372,.372,-.029,-25,.56],[.49,.213,-.115,-30,.56],[.594,.085,-.165,4,.46],[.707,.248,-.125,19,.583],[.811,.157,-.044,18,.72],[.931,.012,-.003,0,.95]]],["\u6458\u661F\u4FEF\u51B2",[[.109,.011,-.015,-13,.95],[.259,.063,-.146,-54,.65],[.367,.128,-.232,-25,.47],[.485,.205,-.171,42,.5],[.594,.307,-.031,52,.59],[.706,.253,.071,7,.68],[.84,.079,-.018,-14,.83]]],["\u7231\u5FC3\u5DE1\u6E38",[[.13,.06,-.002,6,.78],[.258,.211,.073,43,.51],[.37,.382,-.096,-27,.46],[.455,.323,-.193,-113,.444],[.535,.207,-.133,-206,.456],[.626,.09,-.191,-160,.5],[.72,.006,-.105,-270,.54],[.825,.13,.002,-324,.64],[.919,.059,-.018,-372,.89]]]].map(([i,e])=>{let t=360*Math.round(e[e.length-1][3]/360);return{name:i,frames:[[0,0,0,0,1],...e,[1,0,0,t,1]]}});function Hm(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let n=i[t],s=i[t+1],r=s[0]-n[0],o=(e-n[0])/r,a=1-o;function l(c,h){if(!c||c===i.length-1)return 0;let[f,u,d]=[i[c-1],i[c],i[c+1]];return(u[h]-f[h])*(d[h]-u[h])<=0?0:(d[h]-f[h])/(d[0]-f[0])}return[1,2,3,4].map(c=>n[c]+(s[c]-n[c])*o*o*(3-2*o)+o*a*r*(a*l(t,c)-o*l(t+1,c)))}function Su(i,e,t,n,s,r,o){let a=Math.floor(i),l=i-a,c=zm[a],h=.5-Math.sin(Math.asin(1-2*l)/3),[f,u,d,g]=l>0&&c?Hm(c.frames,h):[0,0,0,1],b=(s?.248:.289)+.009*Math.sin(i*3.6)+f,m=(s?.414:.514)+u,p=5.35/g+4.7*r,M=p+o*.32,y=Math.min(t*(s?.394:.254),n*(s?.186:.352)),x=y*5.35/M,T=-.038+.045*Math.sin(e*1.73)+d*Math.PI/180;return{x:(b+(.5-b)*r)*t,y:(m+(.46-m)*r)*n,angle:T,w:x,hit:y*5.35/p,depth:M,progress:h,stroke:l>0&&c?c.name:null}}var wu=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 180" width="220" height="180" stroke-linejoin="round" stroke-linecap="round">
<title>\u6234\u7740\u661F\u661F\u7684\u5C0F\u6D77\u8C5A</title>
<defs>
 <radialGradient id="finBlue" cx=".34" cy=".15" r=".82"><stop stop-color="#8dfaff"/><stop offset=".58" stop-color="#3ec4fa"/><stop offset="1" stop-color="#347ddd"/></radialGradient>
 <radialGradient id="lagoon" cx=".60" cy=".12" r=".83"><stop stop-color="#d4fffc"/><stop offset=".32" stop-color="#79efff"/><stop offset=".66" stop-color="#4dc5fb"/><stop offset="1" stop-color="#4780e9"/></radialGradient>
 <linearGradient id="milk" x2=".3" y2="1"><stop stop-color="#fffdf0"/><stop offset=".5" stop-color="#f6ffff"/><stop offset=".95" stop-color="#b2e8ff"/></linearGradient>
 <linearGradient id="sunny" x2=".2" y2="1"><stop stop-color="#fff9b0"/><stop offset=".52" stop-color="#ffde75"/><stop offset="1" stop-color="#ffae51"/></linearGradient>
 <linearGradient id="iris" x2="0" y2="1"><stop stop-color="#071942"/><stop offset=".62" stop-color="#0f3771"/><stop offset="1" stop-color="#2f83b6"/></linearGradient>
 <radialGradient id="blush"><stop stop-color="#fc809f"/><stop offset=".68" stop-color="#ff9ba9"/><stop offset="1" stop-color="#ffa6b6" stop-opacity="0"/></radialGradient>
</defs>
<style>
.d-eye{transform-origin:151px 69px;animation:blinkBlue 5.8s infinite}
.d-wave{transform-origin:108px 95px;animation:finWave 3s infinite ease-in-out}
.d-tail{transform-origin:43px 126px;animation:tailBlue 2.3s infinite ease-in-out}
.d-charm{transform-origin:107px 43px;animation:charmBlue 4.4s infinite ease-in-out}
@keyframes blinkBlue{0%,54%,58%,62%,66%,100%{transform:scaleY(1)}56%,64%{transform:scaleY(.05)}}
@keyframes finWave{0%,50%,100%{transform:rotate(0)}18%,35%{transform:rotate(16deg)}27%{transform:rotate(-5deg)}}
@keyframes tailBlue{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(9deg)}}
@keyframes charmBlue{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<g stroke="#195f9e" stroke-width="3.5">
 <path d="M115 106 Q139 110 141 132 C143 144 164 129 157 104 L149 91" fill="url(#finBlue)"/>
 <path d="M70 64 Q75 51 59 36 C56 31 59 28 67 29 Q95 31 105 47" fill="url(#finBlue)"/>
 <path d="M66 33Q79 35 86 41" stroke="#bdfffd" fill="none" stroke-width="3"/>
 <g class="d-tail">
  <path d="M50 132 C52 114 24 96 11 111 C24 114 20 134 38 138 C42 156 65 151 71 166 C82 152 71 131 50 132Z" fill="url(#finBlue)"/>
  <path d="M18 110Q30 107 38 119M57 136Q67 139 70 148" stroke="#d0ffff" stroke-width="3" fill="none"/>
 </g>
 <path d="M39 132 C38 100 48 77 69 60 C83 49 95 42 107 35 C140 15 179 28 185 61 C202 54 220 62 203 80 C186 98 166 109 134 112 C103 115 64 105 50 135" fill="url(#lagoon)"/>
 <path d="M46 133 C75 77 123 97 166 81 C178 76 196 69 205 70 C198 87 169 105 133 110 C96 114 67 101 48 135Z" stroke="none" fill="url(#milk)"/>
 <path d="M127 34 C144 28 162 32 170 45 M190 66Q197 63 202 65" stroke-width="4.2" stroke="#fcffff" fill="none"/>
 <path d="M51 100Q58 78 80 63" stroke-width="4" stroke="#bbffff" fill="none"/>
 <path d="M39 131Q42 134 41 137" stroke-width="3.4" stroke="#2464ac" fill="none"/>
 <path d="M203 74 Q187 90 165 80 Q170 95 183 88 Q191 84 196 79" fill="#ff91a0" stroke="#143463" stroke-width="2.7"/>
 <path d="M162 81 Q165 77 168 79" stroke="#173565" stroke-width="2.7" fill="none"/>
 <ellipse cx="135" cy="84" rx="18" ry="9.8" fill="url(#blush)" stroke="none" transform="rotate(-10 135 84)"/>
 <path d="M129 84L131 81M135 84L137 81M141 83L143 80" stroke="#fff4e9" stroke-width="1.9" opacity=".83"/>
 <g class="d-eye" stroke="none">
  <ellipse cx="151" cy="67" rx="11.6" ry="13" fill="url(#iris)" stroke="#0c3362" stroke-width="1.9"/>
  <circle cx="147" cy="62.5" r="4.45" fill="white"/>
  <circle cx="156.6" cy="69" r="2.4" fill="#fffbed"/>
  <path d="M147 75Q151 78 155 74" stroke="#6cdeff" stroke-width="2.1" fill="none"/>
 </g>
 <path d="M138 49Q144 44 151 47" stroke-width="2.5" fill="none" opacity=".72"/>
 <g class="d-wave">
  <path d="M119 97 C114 113 82 130 75 124 C71 119 88 93 102 89" fill="url(#finBlue)" stroke-width="3.1"/>
  <path d="M82 116 Q88 103 101 96" fill="none" stroke-width="3.1" stroke="#c6ffff"/>
 </g>
 <g class="d-charm">
 <path d="M103 27 Q109 10 116 29 Q136 29 121 43 Q126 65 107 52 Q90 62 94 44 Q78 29 99 30Z" fill="url(#sunny)" stroke="#e78938" stroke-width="2.5" transform="rotate(16 107 39)"/>
 <path d="M106 31L110 27M97 32l-3 1" stroke="#fffdeb" stroke-width="3"/>
 </g>
 <g fill="#fff" stroke="none">
 <path d="M79 68Q80 77 88 77Q80 78 79 86Q78 78 70 77Q78 76 79 68"/>
 <circle cx="90" cy="69" r="2.7"/><circle cx="65" cy="89" r="2.2"/><circle cx="121" cy="70" r="2.25"/><circle cx="175" cy="50" r="2"/>
 </g>
</g>
</svg>
`;function Tu(i){let e=new DOMParser().parseFromString(wu,"image/svg+xml").documentElement;e.removeAttribute("width"),e.removeAttribute("height"),e.setAttribute("class","palRig"),e.setAttribute("aria-hidden","true"),e.querySelector("style")?.remove();for(let c of e.querySelectorAll("[id]"))c.id="guide-"+c.id;for(let c of e.querySelectorAll('[fill^="url("]'))c.setAttribute("fill",c.getAttribute("fill").replace("#","#guide-"));let t=e.querySelector(".d-eye"),n=document.createElementNS(e.namespaceURI,"path");n.setAttribute("stroke","#0c3362"),n.setAttribute("stroke-width","4"),n.setAttribute("fill","none"),t.after(n);let s=e.querySelector(".d-tail"),r=e.querySelector(".d-wave"),o=e.querySelector(".d-charm"),a=(c,h,f,u)=>c.setAttribute("transform","rotate("+h.toFixed(2)+" "+f+" "+u+")");i.append(e);let l="off";return(c,h,f,u,d,g)=>{let b=!!(h||f);if(!b&&l==="off")return;if(i.classList.toggle("acting",b),!b){l="off";return}let m=h?.mood||"open",p=m==="sleep",M=m==="smile";l!==m&&(l=m,t.style.display=M||p?"none":"",n.style.display=M||p?"":"none",n.setAttribute("d",p?"M141 68 Q150 77 161 67":"M141 70 Q149 53 161 68"));let y=Math.sin(f?u*8*Math.PI:u*6*Math.PI),x=f?1+d:h.vigor,T=p?.7:Math.min(2.4,x);if(a(s,1+Math.sin(c*3.18)*4+T*y*7,43,126),a(r,6+(p?-6:5*Math.sin(c*5.7))+T*12*Math.sin(u*6*Math.PI-1.3),108,95),a(o,4*Math.sin(c*2.2)-T*y*3.52-g*8,107,43),!M&&!p){let E=h?.lookX??1;t.setAttribute("transform","translate("+(E*1.95).toFixed(2)+" "+(2.6*(h?.lookY??-g)).toFixed(2)+")")}}}var Au=[["#70eaf5","#beeefe","#fffbdc","bubble"],["#ffa486","#ffe9c0","#ff9664","maple"],["#aa94ff","#9beaff","#fff4cc","star"],["#45ebe6","#bdefff","#cdfdf9","bubble"],["#bfa3f8","#cee7ff","#fff5d9","feather"],["#56cfff","#b0ffef","#a3e2ff","blossom"],["#91d8ff","#f6edff","#fbffff","snow"],["#66e0b2","#ecffc2","#bdfb85","leaf"],["#fc84bf","#ffd1d2","#ff98bf","heart"],["#aa7cf3","#ffd5fa","#e8acff","petal"],["#fb8e91","#ffe3db","#ffdfaf","snow"],["#ff97ab","#ffe3e9","#ff8592","berry"]],{sin:zn,cos:gs,PI:bs,sqrt:Vm,min:$n,max:Bn}=Math,ji=bs*2,Vl=i=>$n(1,Bn(0,i));function ir(i){return i=Vl(i),i*i*(3-2*i)}var Cn=()=>new Float32Array(49),$t=Cn(),en=Cn(),$r=Cn(),Rn=Cn(),xs=Cn(),vs=Cn(),_s=Cn(),ys=Cn(),sr=Cn(),_a=Cn(),ya=Cn(),Wl=Cn();function Wm(i){let e=$n(i.length,49),t=-1;for(let r=0;r<e;r++){let o=i[Math.round(r*(i.length-1)/(e-1))];!o||!Number.isFinite(o.x+o.y+o.w)||!(o.w>0)||t>=0&&($t[t]-o.x)**2+(en[t]-o.y)**2<.36||(t++,$t[t]=o.x,en[t]=o.y,$r[t]=o.w)}if(t<2)return 0;let n=$t[0],s=en[0];Rn[0]=0;for(let r=1;r<=t;r++){let o=$t[r],a=en[r];r<t&&($t[r]=(n+2*o+$t[r+1])*.25,en[r]=(s+2*a+en[r+1])*.25),n=o,s=a,Rn[r]=Rn[r-1]+Math.hypot($t[r]-$t[r-1],en[r]-en[r-1])}return t}function qm(i,e,t){let n=1;for(let s=0;s<=t;s++){let r=e*s/t;for(;n<i&&Rn[n]<r;)n++;let o=Rn[n]-Rn[n-1],a=(r-Rn[n-1])/Bn(.001,o),l=Bn(0,n-2),c=$n(i,n+1),h=a*(1-a)*(1-a)*o/Bn(.001,Rn[n]-Rn[l]),f=a*a*(a-1)*o/Bn(.001,Rn[c]-Rn[n-1]),u=a*a*(3-2*a);xs[s]=$t[n-1]+($t[n]-$t[n-1])*u+($t[n]-$t[l])*h+($t[c]-$t[n-1])*f,vs[s]=en[n-1]+(en[n]-en[n-1])*u+(en[n]-en[l])*h+(en[c]-en[n-1])*f,sr[s]=$n(e*.93,245,$r[n-1]+($r[n]-$r[n-1])*a)}for(let s=0;s<=t;s++){let r=Bn(0,s-2),o=$n(t,s+2),a=xs[o]-xs[r],l=vs[o]-vs[r],c=1/Bn(Math.hypot(a,l),.76*e*(o-r)/t);_s[s]=-l*c,ys[s]=a*c}}function va(i,e,t){i.beginPath();let n=_a[0],s=ya[0];i.moveTo(n,s);for(let r=1;r<=e;r++){let o=Wl[r]*t,a=_a[r]+_s[r]*o,l=ya[r]+ys[r]*o;i.quadraticCurveTo(n,s,(n+a)/2,(s+l)/2),n=a,s=l}i.lineTo(n,s);for(let r=e-1;r>=0;r--){let o=Wl[r]*t,a=_a[r]-_s[r]*o,l=ya[r]-ys[r]*o;i.quadraticCurveTo(n,s,(n+a)/2,(s+l)/2),n=a,s=l}i.closePath(),i.fill()}function Xm(i,e){i.beginPath(),i.moveTo(0,-e);for(let t=0;t<4;t++){let n=(t-1)*bs*.5;i.quadraticCurveTo(.13*e*(gs(n)-zn(n)),.13*e*(zn(n)+gs(n)),-e*zn(n),e*gs(n))}i.fill()}function Ym(i,e,t){let n=i.createRadialGradient(0,0,0,0,0,e);n.addColorStop(0,"#ffffffbd"),n.addColorStop(.29,t+"57"),n.addColorStop(1,t+"00"),i.fillStyle=n,i.fillRect(-e,-e,e*2,e*2)}function jm(i,e,t){switch(i.fillStyle=t,i.strokeStyle="#fffef1",i.lineWidth=.14,i.beginPath(),e){case"bubble":i.arc(0,0,.94,0,ji),i.fillStyle="#a1faff33",i.fill(),i.stroke(),i.beginPath(),i.arc(0,0,.66,-2.8,-1.96),i.lineWidth=.25,i.stroke(),i.beginPath(),i.arc(.29,.41,.15,0,ji),i.fillStyle="#fff",i.fill();return;case"star":for(let n=0;n<10;n++){let s=n%2?.42:1;i.lineTo(s*zn(bs*n/5),-s*gs(bs*n/5))}break;case"heart":i.moveTo(0,.96),i.bezierCurveTo(-1.94,-.41,-.61,-1.43,0,-.44),i.bezierCurveTo(.61,-1.43,1.94,-.41,0,.96);break;case"berry":i.moveTo(0,1.06),i.bezierCurveTo(-.36,.99,-1.47,-.62,-.32,-.76),i.bezierCurveTo(1.46,-1.08,.59,.95,0,1.06),i.fill(),i.stroke(),i.beginPath(),i.arc(-.21,-.14,.11,0,ji),i.arc(.23,.19,.1,0,ji),i.fillStyle="#fffef1",i.fill(),i.beginPath(),i.moveTo(-.91,-.84),i.lineTo(-.16,-.72),i.lineTo(0,-1.14),i.lineTo(.27,-.74),i.lineTo(.81,-.85),i.lineTo(0,-.41),i.fillStyle="#bbffd1",i.fill();return;case"blossom":for(let n=0;n<5;n++){let s=n*ji/5-bs/2;i.moveTo(.6*gs(s)+.41,.6*zn(s)),i.arc(.6*gs(s),.6*zn(s),.41,0,ji)}i.fill(),i.stroke(),i.beginPath(),i.arc(0,0,.29,0,ji),i.fillStyle="#fff1aa",i.fill();return;case"snow":for(let n=0;n<6;n++){let s=n*bs/3,r=gs(s),o=zn(s);i.moveTo(0,0),i.lineTo(r,o),i.moveTo(r*.71-o*.23,o*.71+r*.23),i.lineTo(r*.48,o*.48),i.lineTo(r*.71+o*.23,o*.71-r*.23)}i.stroke();return;case"feather":i.moveTo(-.42,.85),i.quadraticCurveTo(-.92,-.36,.65,-1.2),i.lineTo(.49,-.37),i.lineTo(.18,-.13),i.lineTo(.48,-.24),i.quadraticCurveTo(.35,.57,-.42,.85);break;case"maple":i.moveTo(0,-1),i.lineTo(.2,-.26),i.lineTo(.78,-.56),i.lineTo(.56,.02),i.lineTo(1,.13),i.lineTo(.61,.48),i.lineTo(.02,.66),i.lineTo(-.61,.48),i.lineTo(-1,.13),i.lineTo(-.56,.02),i.lineTo(-.78,-.56),i.lineTo(-.2,-.26);break;case"petal":i.moveTo(0,1.05),i.bezierCurveTo(-1.31,-.01,-.72,-1.34,0,-.7),i.bezierCurveTo(.72,-1.34,1.31,-.01,0,1.05);break;case"leaf":i.moveTo(-.56,.86),i.quadraticCurveTo(-.89,-.35,.65,-1.09),i.quadraticCurveTo(1.07,.54,-.56,.86);break}i.closePath(),i.fill(),i.stroke(),(e==="leaf"||e==="maple"||e==="feather")&&(i.beginPath(),e==="maple"?(i.moveTo(0,1.03),i.lineTo(0,-.35)):(i.moveTo(-.61,1.04),i.quadraticCurveTo(-.36,.28,.26,-.49)),i.lineWidth=.105,i.stroke())}function Eu(i,e,t,n,s){if(!e||e.length<3||!(n>.001))return;let r=Wm(e);if(!r)return;let o=Rn[r],a=$n(250,Bn(55,$r[r])),l=i.globalAlpha*Vl(n)*ir((o/a-.065)/.68)*ir((r-1)/6);if(!(l>.004))return;let c=$n(48,Bn(14,Math.ceil(o/8)));qm(r,o,c);let[h,f,u,d]=Au[t]||Au[0],g=1.72*s+.71*t;i.save();try{i.lineCap="round",i.lineJoin="round";for(let M=0;M<2;M++){for(let y=0;y<=c;y++){let x=y/c,T=zn(g+x*7.8+M*2.85),E=(1-x)*sr[y]*(.085*T+.018*zn(g*.73+x*15.3)+.028*(M?1:-1)),A=Vm(Bn(0,zn(bs*x)))*ir(x*3.2);_a[y]=xs[y]+_s[y]*E,ya[y]=vs[y]+ys[y]*E,Wl[y]=sr[y]*A*(M?.015:.024)*(1+.28*T)}i.fillStyle=M?f:h,i.globalAlpha=l*.065,va(i,c,2.9),i.globalAlpha=l*.135,va(i,c,1.45),i.globalAlpha=l*.25,va(i,c,.64),i.fillStyle=M?"#fffef7":f,i.globalAlpha=l*.48,va(i,c,.2)}let b=Vl(o/(a*2.6)),m=1+b*3.3,p=11+b*14;for(let M=0;M<p;M++){let y=M<4,x=!y&&M%4===0,T=M*.618034+.237+s*(y?.68:1.14),E=T-Math.floor(T),A=1-E,S=ir(A*4)*ir(E*5)*ir((y?m:p)-M);if(S<.035)continue;let _=A*c,v=$n(c-1,Math.floor(_)),R=_-v,I=zn(M*17.34+t+s*1.48),U=sr[v]+R*(sr[v+1]-sr[v]),G=(M%2?1:-1)*U*(.037+.108*E)*(.94+.42*I),V=xs[v]+R*(xs[v+1]-xs[v])+G*(_s[v]+R*(_s[v+1]-_s[v])),k=vs[v]+R*(vs[v+1]-vs[v])+G*(ys[v]+R*(ys[v+1]-ys[v]))-U*.049*E,K=l*S;if(i.globalAlpha=K*(y?.8:.63+.28*I),!y&&!x){i.fillStyle=M%3?"#fffeee":f,i.beginPath(),i.arc(V,k,.46+$n(1.38,U*.0056)*(.81+.42*I),0,ji),i.fill();continue}i.save(),i.translate(V,k);let z=$n(7.4,Bn(2.2,U*.034))*(.88+.15*I);Ym(i,z*(y?2.36:1.94),y?u:f),i.rotate(.41*I+(y&&M%2?-.27:.16)),y?(i.scale(z,z),jm(i,d,u)):(i.fillStyle="#fffde7",Xm(i,z*.73)),i.restore()}}finally{i.restore()}}var{sin:Ms,cos:ql,min:Ru,max:Km,abs:Qm}=Math,Ss=()=>performance.now()/1e3,Cu=i=>document.getElementById(i),Ki=(i,e,t)=>{t?i.dataset[e]!==t&&(i.dataset[e]=t):i.hasAttribute("data-"+e)&&delete i.dataset[e]};function Ma(i=!1){let e=Cu("swim"),t=Cu("ocean"),n=e.querySelector("img"),s=Tu(e),r=document.createElement("canvas");r.className="foamTrail",r.setAttribute("aria-hidden","true"),e.before(r);let o=r.getContext("2d"),a=0,l=0,c=1,h=[],f=!1,u=Ss()+10,d=null,g=null,b=0,m,p=!1,M=-10,y=!1,x=null,T="",E=-1;function A(k){let K=k?.kind||"",z=k?.p||0;if((K!==T||z<E)&&(E=-1),K&&!k.level){let B=(j,O,W,Z)=>{E<j&&z>=j&&z-j<.18&&window.blueSound?.(O,{rate:W,gain:Z*(i||K==="pat"?1:.46),group:"toy"})};K==="pat"&&B(0,"chirp",1,.35),K==="bubble"&&(B(.15,"drop",.88,.26),B(.36,"drop",1.07,.28),B(.55,"drop",1.23,.26),B(.74,"bubbles",1.25,.26)),K==="star"&&(B(.15,"swim",1.16,.24),B(.74,"pearl",1.15,.29)),K==="roll"&&(B(.2,"swim",.87,.31),B(.51,"bubbles",.91,.31)),K==="love"&&(B(.09,"squeak",1.06,.22),B(.46,"drop",1.26,.24)),K==="nap"&&B(.17,"bubbles",.76,.15)}T=K,E=z}function S(k,K){a=k,l=K,c=Ru(2,devicePixelRatio||1,Math.sqrt(18e5/(a*l))),r.width=Math.round(a*c),r.height=Math.round(l*c),o.setTransform(c,0,0,c,0,0),h.length=0}function _(){clearTimeout(m?.id),m=null}function v(){f&&(o.clearRect(0,0,a,l),f=!1)}function R(){_(),d=g=null,u=Ss()+10,y=p=!1,h.length=0,Ki(e,"play"),Ki(e,"stroke"),s(0,null,null),n.style.removeProperty("scale"),e.style.removeProperty("--glide"),v()}function I(){let k=Ss();u=k+10,d&&d.kind!=="pat"&&(g={...d,at:k},Ki(e,"play"),d=null)}function U(){!y||document.hidden||document.querySelector("dialog[open]")||(d={kind:"pat",at:Ss(),duration:2.1},g=null,u=d.at+12.1)}if(!i){e.title="\u8F7B\u70B9\u524D\u8FDB \xB7 \u957F\u6309\u6478\u6478\u5C0F\u6D77\u8C5A",e.setAttribute("aria-description","\u957F\u6309\u6216\u6309 P \u952E\u53EF\u4EE5\u6478\u6478\u5C0F\u6D77\u8C5A"),e.setAttribute("aria-keyshortcuts","P");let k=(K,z)=>document.addEventListener(K,z,{passive:!0,capture:!0});k("pointerdown",K=>{t.classList.contains("immersive")&&(I(),_(),p=!0,M=-10,!(!K.isPrimary||K.button!==0||!y||!e.contains(K.target))&&(m={x:K.clientX,y:K.clientY,id:setTimeout(()=>{y&&(M=Ss(),U(),m.petted=!0)},520)}))}),k("pointermove",K=>{t.classList.contains("immersive")&&(m&&Math.hypot(K.clientX-m.x,K.clientY-m.y)>10&&_(),K.pointerType==="mouse"&&(!x||Math.hypot(K.clientX-x.x,K.clientY-x.y)>3)&&(x={x:K.clientX,y:K.clientY},I()))});for(let K of["pointerup","pointercancel"])k(K,()=>{m?.petted&&(M=Ss()),p=!1,_()});k("keydown",K=>{I(),K.code==="KeyP"&&!K.repeat&&!K.altKey&&!K.metaKey&&!K.ctrlKey&&U()}),k("wheel",I),e.addEventListener("contextmenu",K=>{y&&K.preventDefault()}),e.addEventListener("click",K=>{K.detail&&Ss()-M<.65&&(K.preventDefault(),K.stopImmediatePropagation(),M=-10)},!0),window.addEventListener("blur",()=>{_(),p=!1,I()})}function G(k,K,z){if(y=z,!z)return d=g=null,u=k+10,_(),Ki(e,"play"),null;if(!p&&k>=u&&!d){let B=vi[(K+b)%vi.length][0];d={kind:B,at:k,duration:B==="nap"?6.1:4.85},b++}if(d){let B=Km(0,(k-d.at)/d.duration);if(B<1)return d.p=B,Ki(e,"play",d.kind),d;Ki(e,"play"),d=null,u=k+[10,7.5,11,9,13][b%5]}if(g){let B=1-Jn(k-g.at,0,.29);if(B>0)return{...g,level:B};g=null}return null}function V(k,K,z,B,j,O,W){let Z=i?{x:a*.467,y:l*.477,w:Ru(a*.575,l*.434),angle:-.04,depth:5.35}:Su(k,K,a,l,z,B,j),{x:F,y:ee,w:fe,angle:he,stroke:be,progress:oe}=Z,ie=i?W:G(K,Math.round(k),O&&!be);A(ie),Ki(e,"stroke",be),i&&Ki(e,"play",ie?.kind);let ge=.013*Ms(K*1.43),ye=.029*Ms(K*1.85),me=he,C=1,ae=null,X=ie?.level??1;ie&&(ae=yu(ie.kind,ie.p||0,i),ge+=X*ae.dx,ye+=X*ae.dy,me+=X*Math.atan2(Ms(ae.turn),ql(ae.turn)),C+=X*(ae.size-1));let D=fe*C,Y=F+fe*ge,N=ee+fe*ye,q=Z.hit||fe,P=(D/q).toFixed(5),w="translate("+(ge*fe).toFixed(2)+"px,"+(ye*fe).toFixed(2)+"px) rotate("+me.toFixed(4)+"rad)";n.style.scale=P,e.style.setProperty("--glide",w),e.style.setProperty("--pal-size",P);let Q=be?Ms(Math.PI*oe):0;s(K,ae,be,ie?.p??oe,Q,Ms(me));let $=(J,se)=>({x:Y+D*(J*ql(me)-se*Ms(me))/220,y:N+D*(J*Ms(me)+se*ql(me))/220}),te=$(101,-25);if(v(),be){let J=$(-73,46),se=Math.floor(k)+1,re=h[h.length-1];for(re&&(re.n!==se||K-re.t>.2||Qm(re.s-k)>.23)&&(h.length=0),h.push({...J,w:D,t:K,s:k,n:se});h.length>1&&h[0].t<K-.5;)h.shift();let ve=Jn(oe,0,.13)*(1-Jn(oe,.8,1));Eu(o,h,se,ve,K),f=!0}else h.length=0;return ie&&(o.save(),o.translate(F,ee),o.scale(fe,fe),o.globalAlpha=X,Mu(o,ie.kind,ie.p||0,{x:(te.x-F)/fe,y:(te.y-ee)/fe}),o.restore(),f=!0),{x:F,y:ee,hit:q,depth:Z.depth,nose:te}}return{fit:S,draw:V,reset:R}}var Zm=['<g fill="#65e0fb55" stroke="#caffff"><circle cx="12" cy="19" r="8"/><circle cx="23" cy="9" r="5"/><circle cx="24" cy="24" r="2.6"/></g><path d="M7 18q1-3 4-4M21 8l1-1" stroke="#fff"/>','<path d="M14 5q2-5 4 0l3 6 6 1q4 1 1 4l-5 4 1 7q0 4-4 1l-4-3-5 3q-4 2-3-2l1-6-5-5q-3-3 1-3l6-1Z" stroke="#fff4c0" fill="#ffcd5a"/><path d="m13 13 2-4" stroke="#fff"/>','<g stroke="#92f7fe"><path d="M9 24C-3 11 19 0 22 14S3 28 9 13C15 1 34 13 25 24" fill="none"/><path d="m20 24 6 1 2-6" fill="none"/></g><circle cx="16" cy="17" r="2" fill="#fff2ac"/>','<path d="M16 28C10 23 1 17 4 9q4-8 12-1 8-7 12 1c3 8-6 14-12 19Z" stroke="#ffe0e8" fill="#ff91b6"/><path d="M8 13q0-3 3-3" stroke="#fff"/>','<path d="M17 4C-1 3-1 28 16 28q10-1 11-10Q12 21 17 4Z" fill="#ffdc77" stroke="#fff0b6"/><path d="M24 4v8m-4-4h8" stroke="#fffde0"/>'],Xl=i=>'<svg viewBox="0 0 32 32" aria-hidden="true" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+i+"</svg>",Jm=Xl('<path stroke="currentColor" stroke-width="4" d="M11 7v18M21 7v18"/>'),$m=Xl('<path fill="currentColor" d="M9 6 26 16 9 26Z"/>');window.openPetRoom=()=>{let i=document.getElementById("ocean"),e=document.getElementById("swim"),t=matchMedia("(prefers-reduced-motion: reduce)");document.title=window.blueText("pal.title")+" \xB7 "+window.blueText("global.name"),i.classList.add("immersive","palRoom");for(let T of i.children)T.id!=="field"&&(T.hidden=!0);for(let T of document.getElementById("field").children)T!==e&&(T.hidden=!0);e.setAttribute("aria-label","\u6478\u6478\u5C0F\u6D77\u8C5A");let n=document.createElement("section");n.className="petRoomPanel",n.innerHTML=`
 <div class="petTop">
  <a href="route.html?trip#gift">\u2190\u3000${window.blueText.html("pal.home")}</a>
  <button class="petToggle" type="button"></button>
 </div>
 <div class="petTitle"><small></small><h1>${window.blueText.html("pal.title")}</h1></div>
 <div class="petToys">
   <h2></h2>
   <div class="petChoices" role="group" aria-label="\u9009\u4E00\u4E2A\u52A8\u4F5C"></div>
   <p>${window.blueText.html("pal.hint")}</p>
 </div>`,n.querySelector(".petTitle small").textContent=Array.from(window.blueText("global.series")).join(" "),i.append(n);let s=document.createElement("div");s.className="petDust",s.setAttribute("aria-hidden","true");for(let T=0;T<38;T++){let E=document.createElement("i");E.style.cssText="left:"+T*37%101+"%;width:"+(T%5?2+T%4:9+T%10)+"px;animation-delay:-"+T*2.67%16+"s;animation-duration:"+(10+T%9)+"s",s.append(E)}i.prepend(s);let r=Ma(!0),o=n.querySelector("h2"),a=n.querySelector(".petToggle"),l=vi.map(([T,E],A)=>{let S=document.createElement("button");return S.type="button",S.innerHTML=Xl(Zm[A]),S.setAttribute("aria-label",E),S.title=E,S.onclick=()=>b(A),n.querySelector(".petChoices").append(S),S}),c=!t.matches,h=c?-.4:1.3,f=performance.now(),u=-1,d=0,g=null;function b(T){h=T*5+.015,g=null,c||(h+=1.28),p()}function m(){a.innerHTML=c?Jm+window.blueText.html("pal.pause"):$m+window.blueText.html("pal.start"),i.classList.toggle("still",!c)}function p(){let T=Math.floor(Math.max(0,h)/5)%vi.length;u!==T&&(u=T,l.forEach((R,I)=>R.setAttribute("aria-pressed",String(I===T))),o.textContent=vi[T][1]);let E=Math.max(0,h),A=g!==null&&E-g<2,S=A?{kind:"pat",p:(E-g)/2}:{kind:vi[T][0],p:E%5/5},_=A?window.blueText("pal.pat"):vi[T][1];o.textContent!==_&&(o.textContent=_);let v=r.draw(0,E,!0,0,0,!1,h<0?null:S);i.style.setProperty("--dx",v.x+"px"),i.style.setProperty("--dy",v.y+"px"),i.style.setProperty("--dw",v.hit+"px"),i.style.setProperty("--sway",(2.3*Math.sin(.26*E)).toFixed(3)+"%"),i.style.setProperty("--heave",(1.41*Math.cos(.46*E)).toFixed(3)+"%")}function M(T){d=0,!(!c||document.hidden)&&(T-f>=1e3/35&&(h+=(T-f)/1e3,f=T,p()),d=requestAnimationFrame(M))}function y(){cancelAnimationFrame(d),f=performance.now(),c&&!document.hidden&&(d=requestAnimationFrame(M))}a.onclick=()=>{c=!c,c||window.blueSound?.stop("toy"),m(),y()},e.onclick=()=>{h=Math.max(0,h),g=h-(c?0:.77),p()},document.addEventListener("visibilitychange",y),t.addEventListener("change",()=>{c=!t.matches,m(),y()});let x=()=>{r.fit(i.clientWidth,i.clientHeight),p()};new ResizeObserver(x).observe(i),m(),x(),y()};var Tc="175";var xd=0,Nh=1,vd=2;var kh=1,_d=2,fi=3,qn=0,on=1,vt=2,ki=0,Ci=1,yn=2,Oh=3,Bh=4,yd=5,ns=100,Md=101,Sd=102,wd=103,Td=104,Ad=200,Ed=201,Rd=202,Cd=203,ec=204,tc=205,Pd=206,Id=207,Ld=208,Dd=209,Ud=210,Fd=211,Nd=212,kd=213,Od=214,Ac=0,Ec=1,Rc=2,Cs=3,Cc=4,Pc=5,Ic=6,Lc=7,Dc=0,Bd=1,zd=2,Oi=0,Hd=1,Gd=2,Vd=3,Wd=4,qd=5,Xd=6,Yd=7,Mh="attached",jd="detached",zh=300,Hs=301,Gs=302,Uc=303,Fc=304,Jo=306,is=1e3,ti=1001,wr=1002,Vt=1003,Nc=1004;var Vs=1005;var nn=1006,Nr=1007;var Mn=1008;var ui=1009,Hh=1010,Gh=1011,cs=1012,kc=1013,ls=1014,Un=1015,kr=1016,Oc=1017,Bc=1018,Or=1020,Vh=35902,Wh=1021,qh=1022,Sn=1023,Xh=1024,Yh=1025,Tr=1026,Br=1027,zc=1028,Hc=1029,jh=1030,Gc=1031;var Vc=1033,$o=33776,ea=33777,ta=33778,na=33779,Wc=35840,qc=35841,Xc=35842,Yc=35843,jc=36196,Kc=37492,Qc=37496,Zc=37808,Jc=37809,$c=37810,el=37811,tl=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,cl=37819,ll=37820,hl=37821,ia=36492,fl=36494,ul=36495,Kh=36283,dl=36284,pl=36285,ml=36286;var Ps=2300,Is=2301,$a=2302,Sh=2400,wh=2401,Th=2402,Kd=2500;var Qh=0,sa=1,zr=2,Qd=3200,Zd=3201;var gl=0,Jd=1,Bi="",Ct="srgb",Wt="srgb-linear",bo="linear",ut="srgb";var Rs=7680;var Ah=519,$d=512,ep=513,tp=514,Zh=515,np=516,ip=517,sp=518,rp=519,nc=35044,Jh=35048;var $h="300 es",ni=2e3,xo=2001;var Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,uo=Math.PI/180,Ls=180/Math.PI;function In(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function e0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function t0(i,e,t){return i!==e?(t-i)/(e-i):0}function po(i,e,t){return(1-t)*i+t*e}function n0(i,e,t,n){return po(i,e,1-Math.exp(-t*n))}function i0(i,e=1){return e-Math.abs(ef(i,e*2)-e)}function s0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function o0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function a0(i,e){return i+Math.random()*(e-i)}function c0(i){return i*(.5-Math.random())}function l0(i){i!==void 0&&(Pu=i);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function h0(i){return i*uo}function f0(i){return i*Ls}function u0(i){return(i&i-1)===0&&i!==0}function d0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function p0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Et={DEG2RAD:uo,RAD2DEG:Ls,generateUUID:In,clamp:Je,euclideanModulo:ef,mapLinear:e0,inverseLerp:t0,lerp:po,damp:n0,pingpong:i0,smoothstep:s0,smootherstep:r0,randInt:o0,randFloat:a0,randFloatSpread:c0,seededRandom:l0,degToRad:h0,radToDeg:f0,isPowerOfTwo:u0,ceilPowerOfTwo:d0,floorPowerOfTwo:p0,setQuaternionFromProperEuler:m0,normalize:ft,denormalize:Wn},Me=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],M=s[1],y=s[4],x=s[7],T=s[2],E=s[5],A=s[8];return r[0]=o*b+a*M+l*T,r[3]=o*m+a*y+l*E,r[6]=o*p+a*x+l*A,r[1]=c*b+h*M+f*T,r[4]=c*m+h*y+f*E,r[7]=c*p+h*x+f*A,r[2]=u*b+d*M+g*T,r[5]=u*m+d*y+g*E,r[8]=u*p+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=f*b,e[1]=(s*c-h*n)*b,e[2]=(a*n-s*o)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Ye;function tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){let i=Ar("canvas");return i.style.display="block",i}var Iu={};function ra(i){i in Iu||(Iu[i]=!0,console.warn(i))}function ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function cp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Lu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let i={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wt]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var et=g0();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Ar("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x0=0,Pt=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=nn,o=Mn,a=Sn,l=ui,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=In(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=zh;Pt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(d+1)/2,T=(p+1)/2,E=(h+u)/4,A=(f+b)/4,S=(g+m)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=A/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-b)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Pt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vo=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends Pt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],b=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(f!==b||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*b,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,p*M);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let x=a*M;if(l=l*m+u*x,c=c*m+d*x,h=h*m+g*x,f=f*m+b*x,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-a*d,e[t+2]=c*g+h*d+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new H,Uu=new Bt,sn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),wa.subVectors(this.max,eo),or.subVectors(e.a,eo),ar.subVectors(e.b,eo),cr.subVectors(e.c,eo),Qi.subVectors(ar,or),Zi.subVectors(cr,ar),ws.subVectors(or,cr);let t=[0,-Qi.z,Qi.y,0,-Zi.z,Zi.y,0,-ws.z,ws.y,Qi.z,0,-Qi.x,Zi.z,0,-Zi.x,ws.z,0,-ws.x,-Qi.y,Qi.x,0,-Zi.y,Zi.x,0,-ws.y,ws.x,0];return!Ql(t,or,ar,cr,wa)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,or,ar,cr,wa))?!1:(Ta.crossVectors(Qi,Zi),t=[Ta.x,Ta.y,Ta.z],Ql(t,or,ar,cr,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new H,new H,new H,new H,new H,new H,new H,new H],Hn=new H,Sa=new sn,or=new H,ar=new H,cr=new H,Qi=new H,Zi=new H,ws=new H,eo=new H,wa=new H,Ta=new H,Ts=new H;function Ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var v0=new sn,to=new H,Zl=new H,Dt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):v0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Zl)),this.expandByPoint(to.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new H,Jl=new H,Aa=new H,Ji=new H,$l=new H,Ea=new H,eh=new H,Ds=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jl.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ji.copy(this.origin).sub(Jl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Ji.dot(this.direction),l=-Ji.dot(Aa),c=Ji.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let b=1/h;f*=b,u*=b,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jl).addScaledVector(Aa,u),d}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){$l.subVectors(t,e),Ea.subVectors(n,e),eh.crossVectors($l,Ea);let o=this.direction.dot(eh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,e);let l=a*this.direction.dot(Ea.crossVectors(Ji,Ea));if(l<0)return null;let c=a*this.direction.dot($l.cross(Ji));if(c<0||l+c>o)return null;let h=-a*Ji.dot(eh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,g,b,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,b,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/lr.setFromMatrixColumn(e,0).length(),r=1/lr.setFromMatrixColumn(e,1).length(),o=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,g=a*h,b=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-b*c,t[9]=-a*l,t[2]=b-u*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,b=c*f;t[0]=u+b*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=b+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,b=c*f;t[0]=u-b*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=b-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,g=a*h,b=a*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+b,t[1]=l*f,t[5]=b*c+u,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=b-u*f,t[8]=g*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-b*f}else if(e.order==="XZY"){let u=o*l,d=o*c,g=a*l,b=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+b,t[5]=o*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,y0)}lookAt(e,t,n){let s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),$i.crossVectors(n,xn),$i.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),$i.crossVectors(n,xn)),$i.normalize(),Ra.crossVectors(xn,$i),s[0]=$i.x,s[4]=Ra.x,s[8]=xn.x,s[1]=$i.y,s[5]=Ra.y,s[9]=xn.y,s[2]=$i.z,s[6]=Ra.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],M=n[3],y=n[7],x=n[11],T=n[15],E=s[0],A=s[4],S=s[8],_=s[12],v=s[1],R=s[5],I=s[9],U=s[13],G=s[2],V=s[6],k=s[10],K=s[14],z=s[3],B=s[7],j=s[11],O=s[15];return r[0]=o*E+a*v+l*G+c*z,r[4]=o*A+a*R+l*V+c*B,r[8]=o*S+a*I+l*k+c*j,r[12]=o*_+a*U+l*K+c*O,r[1]=h*E+f*v+u*G+d*z,r[5]=h*A+f*R+u*V+d*B,r[9]=h*S+f*I+u*k+d*j,r[13]=h*_+f*U+u*K+d*O,r[2]=g*E+b*v+m*G+p*z,r[6]=g*A+b*R+m*V+p*B,r[10]=g*S+b*I+m*k+p*j,r[14]=g*_+b*U+m*K+p*O,r[3]=M*E+y*v+x*G+T*z,r[7]=M*A+y*R+x*V+T*B,r[11]=M*S+y*I+x*k+T*j,r[15]=M*_+y*U+x*K+T*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+b*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*f+t*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],M=f*m*c-b*u*c+b*l*d-a*m*d-f*l*p+a*u*p,y=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,x=h*b*c-g*f*c+g*a*d-o*b*d-h*a*p+o*f*p,T=g*f*l-h*b*l-g*a*u+o*b*u+h*a*m-o*f*m,E=t*M+n*y+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=M*A,e[1]=(b*u*r-f*m*r-b*s*d+n*m*d+f*s*p-n*u*p)*A,e[2]=(a*m*r-b*l*r+b*s*c-n*m*c-a*s*p+n*l*p)*A,e[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*A,e[4]=y*A,e[5]=(h*m*r-g*u*r+g*s*d-t*m*d-h*s*p+t*u*p)*A,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*A,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*d+t*l*d)*A,e[8]=x*A,e[9]=(g*f*r-h*b*r-g*n*d+t*b*d+h*n*p-t*f*p)*A,e[10]=(o*b*r-g*a*r+g*n*c-t*b*c-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*b*s-g*f*s+g*n*u-t*b*u-h*n*m+t*f*m)*A,e[14]=(g*a*s-o*b*s-g*n*l+t*b*l+o*n*m-t*a*m)*A,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*u+t*a*u)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,b=o*h,m=o*f,p=a*f,M=l*c,y=l*h,x=l*f,T=n.x,E=n.y,A=n.z;return s[0]=(1-(b+p))*T,s[1]=(d+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-x)*E,s[5]=(1-(u+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+y)*A,s[9]=(m-M)*A,s[10]=(1-(u+b))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);let c=1/r,h=1/o,f=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,t.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ni){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,g;if(a===ni)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(o-r),u=(t+e)*c,d=(n+s)*h,g,b;if(a===ni)g=(o+r)*f,b=-2*f;else if(a===xo)g=r*f,b=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new H,Gn=new Ve,_0=new H(0,0,0),y0=new H(1,1,1),$i=new H,Ra=new H,xn=new H,Fu=new Ve,Nu=new Bt,zt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,ku=new H,hr=new Bt,Mi=new Ve,Ca=new H,no=new H,S0=new H,w0=new Bt,Ou=new H(1,0,0),Bu=new H(0,1,0),zu=new H(0,0,1),Hu={type:"added"},T0={type:"removed"},fr={type:"childadded",child:null},th={type:"childremoved",child:null},dt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new zt,n=new Bt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Ye}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(no,Ca,this.up):Mi.lookAt(Ca,no,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Mi),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),fr.child=e,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T0),th.child=e,this.dispatchEvent(th),th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,S0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};dt.DEFAULT_UP=new H(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new H,Si=new H,nh=new H,wi=new H,ur=new H,dr=new H,Gu=new H,ih=new H,sh=new H,rh=new H,oh=new ot,ah=new ot,ch=new ot,Ai=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),Si.subVectors(n,t),nh.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(Si),l=Vn.dot(nh),c=Si.dot(Si),h=Si.dot(nh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return oh.setScalar(0),ah.setScalar(0),ch.setScalar(0),oh.fromBufferAttribute(e,t),ah.fromBufferAttribute(e,n),ch.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oh,r.x),o.addScaledVector(ah,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),Si.subVectors(e,t),Vn.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Vn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),dr.subVectors(r,n),ih.subVectors(e,n);let l=ur.dot(ih),c=dr.dot(ih);if(l<=0&&c<=0)return t.copy(n);sh.subVectors(e,s);let h=ur.dot(sh),f=dr.dot(sh);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ur,o);rh.subVectors(e,r);let d=ur.dot(rh),g=dr.dot(rh);if(g>=0&&d<=g)return t.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(dr,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Gu.subVectors(r,s),a=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Gu,a);let p=1/(m+b+u);return o=b*p,a=u*p,t.copy(n).addScaledVector(ur,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=ef(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lh(o,r,e+1/3),this.g=lh(o,r,e),this.b=lh(o,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return et.fromWorkingColorSpace(jt.copy(this),e),Math.round(Je(jt.r*255,0,255))*65536+Math.round(Je(jt.g*255,0,255))*256+Math.round(Je(jt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Ct){et.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(es),this.setHSL(es.h+e,es.s+t,es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(es),e.getHSL(Pa);let n=po(es.h,Pa.h,t),s=po(es.s,Pa.s,t),r=po(es.l,Pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Se;Se.NAMES=hp;var A0=0,Kt=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=In(),this.name="",this.type="Material",this.blending=Ci,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ut=class extends Kt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new H,Ia=new Me,E0=0,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var yo=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Mo=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Oe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=0,Pn=new Ve,hh=new dt,pr=new H,vn=new sn,io=new sn,Ot=new H,Ze=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?Mo:yo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return hh.lookAt(e),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(vn.min,io.min),vn.expandByPoint(Ot),Ot.addVectors(vn.max,io.max),vn.expandByPoint(Ot)):(vn.expandByPoint(io.min),vn.expandByPoint(io.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ot.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),Ot.add(pr)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new H,l[S]=new H;let c=new H,h=new H,f=new H,u=new Me,d=new Me,g=new Me,b=new H,m=new H;function p(S,_,v){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,v),u.fromBufferAttribute(r,S),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,v),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[S].add(b),a[_].add(b),a[v].add(b),l[S].add(m),l[_].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,_=M.length;S<_;++S){let v=M[S],R=v.start,I=v.count;for(let U=R,G=R+I;U<G;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new H,x=new H,T=new H,E=new H;function A(S){T.fromBufferAttribute(s,S),E.copy(T);let _=a[S];y.copy(_),y.sub(T.multiplyScalar(T.dot(_))).normalize(),x.crossVectors(E,_);let R=x.dot(l[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,R)}for(let S=0,_=M.length;S<_;++S){let v=M[S],R=v.start,I=v.count;for(let U=R,G=R+I;U<G;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,f=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new At(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new Ve,As=new Ds,La=new Dt,Wu=new H,Da=new H,Ua=new H,Fa=new H,fh=new H,Na=new H,qu=new H,ka=new H,Xe=class extends dt{constructor(e=new Ze,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(fh.fromBufferAttribute(f,e),o?Na.addScaledVector(fh,h):Na.addScaledVector(fh.sub(t),h))}t.add(Na)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(La.containsPoint(As.origin)===!1&&(As.intersectSphere(La,Wu)===null||As.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Vu.copy(r).invert(),As.copy(e.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,T=y;x<T;x+=3){let E=a.getX(x),A=a.getX(x+1),S=a.getX(x+2);s=Oa(this,p,e,n,c,h,f,E,A,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=Oa(this,o,e,n,c,h,f,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,b=u.length;g<b;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,T=y;x<T;x+=3){let E=x,A=x+1,S=x+2;s=Oa(this,p,e,n,c,h,f,E,A,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let M=m,y=m+1,x=m+2;s=Oa(this,o,e,n,c,h,f,M,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function C0(i,e,t,n,s,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===qn,a),l===null)return null;ka.copy(a),ka.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ka);return c<t.near||c>t.far?null:{distance:c,point:ka.clone(),object:i}}function Oa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Da),i.getVertexPosition(l,Ua),i.getVertexPosition(c,Fa);let h=C0(i,e,t,n,Da,Ua,Fa,qu);if(h){let f=new H;Ai.getBarycoord(qu,Da,Ua,Fa,f),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,f,new Me)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,f,new Me)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new H,materialIndex:0};Ai.getNormal(Da,Ua,Fa,u.normal),h.face=u,h.barycoord=f}return h}var ii=class i extends Ze{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2));function g(b,m,p,M,y,x,T,E,A,S,_){let v=x/A,R=T/S,I=x/2,U=T/2,G=E/2,V=A+1,k=S+1,K=0,z=0,B=new H;for(let j=0;j<k;j++){let O=j*R-U;for(let W=0;W<V;W++){let Z=W*v-I;B[b]=Z*M,B[m]=O*y,B[p]=G,c.push(B.x,B.y,B.z),B[b]=0,B[m]=0,B[p]=E>0?1:-1,h.push(B.x,B.y,B.z),f.push(W/A),f.push(1-j/S),K+=1}}for(let j=0;j<S;j++)for(let O=0;O<A;O++){let W=u+O+V*j,Z=u+O+V*(j+1),F=u+(O+1)+V*(j+1),ee=u+(O+1)+V*j;l.push(W,Z,ee),l.push(Z,F,ee),z+=6}a.addGroup(d,z,_),d+=z,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function P0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var bl={clone:Ws,merge:Zt},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Kt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=P0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},So=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ts=new H,Xu=new Me,Yu=new Me,Tt=class extends So{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Xu,Yu),t.subVectors(Yu,Xu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,oc=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tt(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Tt(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Tt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Tt(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new Tt(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new Tt(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wo=class extends Pt{constructor(e=[],t=Hs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ii(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ki});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===Mn&&(t.minFilter=nn),new oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},To=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xn=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new H,ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Cr=class extends Kt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},br,so=new H,xr=new H,vr=new H,_r=new Me,ro=new Me,fp=new Ve,Ba=new H,oo=new H,za=new H,ju=new Me,uh=new Me,Ku=new Me,Ao=class extends dt{constructor(e=new Cr){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new Ze;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Us(t,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new ss(n,3,0,!1)),br.setAttribute("uv",new ss(n,2,3,!1))}this.geometry=br,this.material=e,this.center=new Me(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xr.setFromMatrixScale(this.matrixWorld),fp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xr.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ha(Ba.set(-.5,-.5,0),vr,o,xr,s,r),Ha(oo.set(.5,-.5,0),vr,o,xr,s,r),Ha(za.set(.5,.5,0),vr,o,xr,s,r),ju.set(0,0),uh.set(1,0),Ku.set(1,1);let a=e.ray.intersectTriangle(Ba,oo,za,!1,so);if(a===null&&(Ha(oo.set(-.5,.5,0),vr,o,xr,s,r),uh.set(0,1),a=e.ray.intersectTriangle(Ba,za,oo,!1,so),a===null))return;let l=e.ray.origin.distanceTo(so);l<e.near||l>e.far||t.push({distance:l,point:so.clone(),uv:Ai.getInterpolation(so,Ba,oo,za,ju,uh,Ku,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ha(i,e,t,n,s,r){_r.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ro.x=r*_r.x-s*_r.y,ro.y=s*_r.x+r*_r.y):ro.copy(_r),i.copy(e),i.x+=ro.x,i.y+=ro.y,i.applyMatrix4(fp)}var Qu=new H,Zu=new ot,Ju=new ot,U0=new H,$u=new Ve,Ga=new H,dh=new Dt,ed=new Ve,ph=new Ds,Eo=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingBox.expandByPoint(Ga)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ga),this.boundingSphere.expandByPoint(Ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(s),e.ray.intersectsSphere(dh)!==!1&&(ed.copy(s).invert(),ph.copy(e.ray).applyMatrix4(ed),!(this.boundingBox!==null&&ph.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ph)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zu.fromBufferAttribute(s.attributes.skinIndex,e),Ju.fromBufferAttribute(s.attributes.skinWeight,e),Qu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ju.getComponent(r);if(o!==0){let a=Zu.getComponent(r);$u.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(U0.copy(Qu).applyMatrix4($u),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Pr=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ro=class extends Pt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Vt,h=Vt,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},td=new Ve,F0=new Ve,Co=class i{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:F0;td.multiplyMatrices(a,t[r]),td.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ro(t,e,e,Sn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pr),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},si=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new Ve,nd=new Ve,Va=[],id=new sn,N0=new Ve,ao=new Xe,co=new Dt,ri=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),id.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),co.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),nd.multiplyMatrices(n,yr),ao.matrixWorld=nd,ao.raycast(e,Va);for(let o=0,a=Va.length;o<a;o++){let l=Va[o];l.instanceId=r,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(s*this.count),s,this.count,zc,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mh=new H,k0=new H,O0=new Ye,ei=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mh.subVectors(n,t).cross(k0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O0.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Dt,Wa=new H,Ir=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],b=s[10],m=s[11],p=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,m-d,x-p).normalize(),n[1].setComponents(l+r,u+c,m+d,x+p).normalize(),n[2].setComponents(l+o,u+h,m+g,x+M).normalize(),n[3].setComponents(l-o,u-h,m-g,x-M).normalize(),n[4].setComponents(l-a,u-f,m-b,x-y).normalize(),t===ni)n[5].setComponents(l+a,u+f,m+b,x+y).normalize();else if(t===xo)n[5].setComponents(a,f,b,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wa.x=s.normal.x>0?e.max.x:e.min.x,Wa.y=s.normal.y>0?e.max.y:e.min.y,Wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Lr=class extends Kt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new H,lc=new H,sd=new Ve,lo=new Ds,qa=new Dt,gh=new H,rd=new H,Fs=class extends dt{constructor(e=new Ze,t=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cc.fromBufferAttribute(t,s-1),lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cc.distanceTo(lc);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;sd.copy(s).invert(),lo.copy(e.ray).applyMatrix4(sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=c){let p=h.getX(b),M=h.getX(b+1),y=Xa(this,e,lo,l,p,M,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=Xa(this,e,lo,l,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=d,m=g-1;b<m;b+=c){let p=Xa(this,e,lo,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Xa(this,e,lo,l,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),lc.fromBufferAttribute(a,r),t.distanceSqToSegment(cc,lc,gh,rd)>n)return;gh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gh);if(!(c<e.near||c>e.far))return{distance:c,point:rd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var od=new H,ad=new H,Po=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)od.fromBufferAttribute(t,s),ad.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+od.distanceTo(ad);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Io=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rs=class extends Kt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cd=new Ve,Eh=new Ds,Ya=new Dt,ja=new H,Yn=class extends dt{constructor(e=new Ze,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;cd.copy(s).invert(),Eh.copy(e.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,b=d;g<b;g++){let m=c.getX(g);ja.fromBufferAttribute(f,m),ld(ja,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,b=d;g<b;g++)ja.fromBufferAttribute(f,g),ld(ja,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ld(i,e,t,n,s,r,o){let a=Eh.distanceSqToPoint(i);if(a<t){let l=new H;Eh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Lo=class extends Pt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ns=class extends Pt{constructor(e,t,n=ls,s,r,o,a=Vt,l=Vt,c,h=Tr){if(h!==Tr&&h!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new Ve;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends Dr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ka=new H,bh=new sf,xh=new sf,vh=new sf,Dn=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ka.subVectors(s[0],s[1]).add(s[0]),c=Ka);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ka),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),bh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,b,m),xh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,b,m),vh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),xh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),vh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(bh.calc(l),xh.calc(l),vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function B0(i,e){let t=1-i;return t*t*e}function z0(i,e){return 2*(1-i)*i*e}function H0(i,e){return i*i*e}function mo(i,e,t,n){return B0(i,e)+z0(i,t)+H0(i,n)}function G0(i,e){let t=1-i;return t*t*t*e}function V0(i,e){let t=1-i;return 3*t*t*i*e}function W0(i,e){return 3*(1-i)*i*i*e}function q0(i,e){return i*i*i*e}function go(i,e,t,n,s){return G0(i,e)+V0(i,t)+W0(i,n)+q0(i,s)}var Do=class extends _n{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends _n{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(go(e,s.x,r.x,o.x,a.x),go(e,s.y,r.y,o.y,a.y),go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends _n{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends _n{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends _n{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends _n{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(mo(e,s.x,r.x,o.x),mo(e,s.y,r.y,o.y),mo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(hd(a,l.x,c.x,h.x,f.x),hd(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:Dn,CubicBezierCurve:Do,CubicBezierCurve3:fc,EllipseCurve:Dr,LineCurve:Uo,LineCurve3:uc,QuadraticBezierCurve:Fo,QuadraticBezierCurve3:No,SplineCurve:ko}),pc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new dc[s.type]().fromJSON(s))}return this}},Oo=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fo(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Do(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Dr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var os=class i extends Ze{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,b=[],m=n/2,p=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function M(){let x=new H,T=new H,E=0,A=(t-e)/n;for(let S=0;S<=r;S++){let _=[],v=S/r,R=v*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,G=U*l+a,V=Math.sin(G),k=Math.cos(G);T.x=R*V,T.y=-v*n+m,T.z=R*k,f.push(T.x,T.y,T.z),x.set(V,A,k).normalize(),u.push(x.x,x.y,x.z),d.push(U,1-v),_.push(g++)}b.push(_)}for(let S=0;S<s;S++)for(let _=0;_<r;_++){let v=b[_][S],R=b[_+1][S],I=b[_+1][S+1],U=b[_][S+1];(e>0||_!==0)&&(h.push(v,R,U),E+=3),(t>0||_!==r-1)&&(h.push(R,I,U),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){let T=g,E=new Me,A=new H,S=0,_=x===!0?e:t,v=x===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*v,0),u.push(0,v,0),d.push(.5,.5),g++;let R=g;for(let I=0;I<=s;I++){let G=I/s*l+a,V=Math.cos(G),k=Math.sin(G);A.x=_*k,A.y=m*v,A.z=_*V,f.push(A.x,A.y,A.z),u.push(0,v,0),E.x=V*.5+.5,E.y=k*.5*v+.5,d.push(E.x,E.y),g++}for(let I=0;I<s;I++){let U=T+I,G=R+I;x===!0?h.push(G,G+1,U):h.push(G+1,G,U),S+=3}c.addGroup(p,S,x===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mc=class i extends Ze{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new H,x=new H,T=new H;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],x),d(t[E+2],T),l(y,x,T,M)}function l(M,y,x,T){let E=T+1,A=[];for(let S=0;S<=E;S++){A[S]=[];let _=M.clone().lerp(x,S/E),v=y.clone().lerp(x,S/E),R=E-S;for(let I=0;I<=R;I++)I===0&&S===E?A[S][I]=_:A[S][I]=_.clone().lerp(v,I/R)}for(let S=0;S<E;S++)for(let _=0;_<2*(E-S)-1;_++){let v=Math.floor(_/2);_%2===0?(u(A[S][v+1]),u(A[S+1][v]),u(A[S][v])):(u(A[S][v+1]),u(A[S+1][v+1]),u(A[S+1][v]))}}function c(M){let y=new H;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let M=new H;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(x,1-T)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let y=o[M+0],x=o[M+2],T=o[M+4],E=Math.max(y,x,T),A=Math.min(y,x,T);E>.9&&A<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,y){let x=M*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let M=new H,y=new H,x=new H,T=new H,E=new Me,A=new Me,S=new Me;for(let _=0,v=0;_<r.length;_+=9,v+=6){M.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),E.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),S.set(o[v+4],o[v+5]),T.copy(M).add(y).add(x).divideScalar(3);let R=m(T);b(E,v+0,M,R),b(A,v+2,y,R),b(S,v+4,x,R)}}function b(M,y,x,T){T<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var as=class extends Oo{constructor(e){super(e),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oo().fromJSON(s))}return this}};function X0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=up(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Z0(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Bo(r,o,t,a,l,c,0),o}function up(i,e,t,n,s){let r;if(s===cg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=fd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=fd(o/n|0,i[o],i[o+1],r);return r&&Ur(r,r.next)&&(Ho(r),r=r.next),r}function ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ng(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?j0(i,n,s,r):Y0(i)){e.push(l.i,i.i,c.i),Ho(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=K0(ks(i),e),Bo(i,e,t,n,s,r,2)):o===2&&Q0(i,e,t,n,s,r):Bo(ks(i),e,t,n,s,r,1);break}}}function Y0(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&fo(s,a,r,l,o,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function j0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Mt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),b=Math.max(a,l,c),m=Math.max(h,f,u),p=Rh(d,g,e,t,n),M=Rh(b,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=M;){if(y.x>=d&&y.x<=b&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&fo(a,h,l,f,c,u,y.x,y.y)&&Mt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&fo(a,h,l,f,c,u,x.x,x.y)&&Mt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=b&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&fo(a,h,l,f,c,u,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&fo(a,h,l,f,c,u,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function K0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ur(n,s)&&pp(n,t,t.next,s)&&zo(n,s)&&zo(s,n)&&(e.push(n.i,t.i,s.i),Ho(t),Ho(t.next),t=i=s),t=t.next}while(t!==i);return ks(t)}function Q0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rg(o,a)){let l=mp(o,a);o=ks(o,o.next),l=ks(l,l.next),Bo(o,e,t,n,s,r,0),Bo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Z0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=up(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sg(c))}s.sort(J0);for(let r=0;r<s.length;r++)t=$0(s[r],t);return t}function J0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $0(i,e){let t=eg(i,e);if(!t)return e;let n=mp(t,i);return ks(n,n.next),ks(t,t.next)}function eg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ur(i,t))return t;do{if(Ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);zo(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&tg(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function tg(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function ng(i,e,t,n){let s=i;do s.z===0&&(s.z=Rh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ig(s)}function ig(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Rh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function fo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&dp(i,e,t,n,s,r,o,a)}function rg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!og(i,e)&&(zo(i,e)&&zo(e,i)&&ag(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||Ur(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ur(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let s=Za(Mt(i,e,t)),r=Za(Mt(i,e,n)),o=Za(Mt(t,n,i)),a=Za(Mt(t,n,e));return!!(s!==r&&o!==a||s===0&&Qa(i,t,e)||r===0&&Qa(i,n,e)||o===0&&Qa(t,i,n)||a===0&&Qa(t,e,n))}function Qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function og(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zo(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function ag(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=Ch(i.i,i.x,i.y),n=Ch(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fd(i,e,t,n){let s=Ch(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ch(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ph=class{static triangulate(e,t,n=2){return X0(e,t,n)}},Sr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ud(e),dd(n,e);let o=e.length;t.forEach(ud);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,dd(n,t[l]);let a=Ph.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ud(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Go=class i extends Ze{constructor(e=new as([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:lg,y,x=!1,T,E,A,S;p&&(y=p.getSpacedPoints(h),x=!0,u=!1,T=p.computeFrenetFrames(h,!1),E=new H,A=new H,S=new H),u||(m=0,d=0,g=0,b=0);let _=a.extractPoints(c),v=_.shape,R=_.holes;if(!Sr.isClockWise(v)){v=v.reverse();for(let X=0,D=R.length;X<D;X++){let Y=R[X];Sr.isClockWise(Y)&&(R[X]=Y.reverse())}}function U(X){let Y=10000000000000001e-36,N=X[0];for(let q=1;q<=X.length;q++){let P=q%X.length,w=X[P],Q=w.x-N.x,$=w.y-N.y,te=Q*Q+$*$,J=Math.max(Math.abs(w.x),Math.abs(w.y),Math.abs(N.x),Math.abs(N.y)),se=Y*J*J;if(te<=se){X.splice(P,1),q--;continue}N=w}}U(v),R.forEach(U);let G=R.length,V=v;for(let X=0;X<G;X++){let D=R[X];v=v.concat(D)}function k(X,D,Y){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(D,Y)}let K=v.length;function z(X,D,Y){let N,q,P,w=X.x-D.x,Q=X.y-D.y,$=Y.x-X.x,te=Y.y-X.y,J=w*w+Q*Q,se=w*te-Q*$;if(Math.abs(se)>Number.EPSILON){let re=Math.sqrt(J),ve=Math.sqrt($*$+te*te),Be=D.x-Q/re,_e=D.y+w/re,Ee=Y.x-te/ve,De=Y.y+$/ve,ke=((Ee-Be)*te-(De-_e)*$)/(w*te-Q*$);N=Be+w*ke-X.x,q=_e+Q*ke-X.y;let Te=N*N+q*q;if(Te<=2)return new Me(N,q);P=Math.sqrt(Te/2)}else{let re=!1;w>Number.EPSILON?$>Number.EPSILON&&(re=!0):w<-Number.EPSILON?$<-Number.EPSILON&&(re=!0):Math.sign(Q)===Math.sign(te)&&(re=!0),re?(N=-Q,q=w,P=Math.sqrt(J)):(N=w,q=Q,P=Math.sqrt(J/2))}return new Me(N/P,q/P)}let B=[];for(let X=0,D=V.length,Y=D-1,N=X+1;X<D;X++,Y++,N++)Y===D&&(Y=0),N===D&&(N=0),B[X]=z(V[X],V[Y],V[N]);let j=[],O,W=B.concat();for(let X=0,D=G;X<D;X++){let Y=R[X];O=[];for(let N=0,q=Y.length,P=q-1,w=N+1;N<q;N++,P++,w++)P===q&&(P=0),w===q&&(w=0),O[N]=z(Y[N],Y[P],Y[w]);j.push(O),W=W.concat(O)}let Z=[],F=[];for(let X=0;X<m;X++){let D=X/m,Y=d*Math.cos(D*Math.PI/2),N=g*Math.sin(D*Math.PI/2)+b;for(let q=0,P=V.length;q<P;q++){let w=k(V[q],B[q],N);ge(w.x,w.y,-Y),D==0&&Z.push(w)}for(let q=0,P=G;q<P;q++){let w=R[q];O=j[q];let Q=[];for(let $=0,te=w.length;$<te;$++){let J=k(w[$],O[$],N);ge(J.x,J.y,-Y),D==0&&Q.push(J)}D==0&&F.push(Q)}}let ee=Sr.triangulateShape(Z,F),fe=ee.length,he=g+b;for(let X=0;X<K;X++){let D=u?k(v[X],W[X],he):v[X];x?(A.copy(T.normals[0]).multiplyScalar(D.x),E.copy(T.binormals[0]).multiplyScalar(D.y),S.copy(y[0]).add(A).add(E),ge(S.x,S.y,S.z)):ge(D.x,D.y,0)}for(let X=1;X<=h;X++)for(let D=0;D<K;D++){let Y=u?k(v[D],W[D],he):v[D];x?(A.copy(T.normals[X]).multiplyScalar(Y.x),E.copy(T.binormals[X]).multiplyScalar(Y.y),S.copy(y[X]).add(A).add(E),ge(S.x,S.y,S.z)):ge(Y.x,Y.y,f/h*X)}for(let X=m-1;X>=0;X--){let D=X/m,Y=d*Math.cos(D*Math.PI/2),N=g*Math.sin(D*Math.PI/2)+b;for(let q=0,P=V.length;q<P;q++){let w=k(V[q],B[q],N);ge(w.x,w.y,f+Y)}for(let q=0,P=R.length;q<P;q++){let w=R[q];O=j[q];for(let Q=0,$=w.length;Q<$;Q++){let te=k(w[Q],O[Q],N);x?ge(te.x,te.y+y[h-1].y,y[h-1].x+Y):ge(te.x,te.y,f+Y)}}}be(),oe();function be(){let X=s.length/3;if(u){let D=0,Y=K*D;for(let N=0;N<fe;N++){let q=ee[N];ye(q[2]+Y,q[1]+Y,q[0]+Y)}D=h+m*2,Y=K*D;for(let N=0;N<fe;N++){let q=ee[N];ye(q[0]+Y,q[1]+Y,q[2]+Y)}}else{for(let D=0;D<fe;D++){let Y=ee[D];ye(Y[2],Y[1],Y[0])}for(let D=0;D<fe;D++){let Y=ee[D];ye(Y[0]+K*h,Y[1]+K*h,Y[2]+K*h)}}n.addGroup(X,s.length/3-X,0)}function oe(){let X=s.length/3,D=0;ie(V,D),D+=V.length;for(let Y=0,N=R.length;Y<N;Y++){let q=R[Y];ie(q,D),D+=q.length}n.addGroup(X,s.length/3-X,1)}function ie(X,D){let Y=X.length;for(;--Y>=0;){let N=Y,q=Y-1;q<0&&(q=X.length-1);for(let P=0,w=h+m*2;P<w;P++){let Q=K*P,$=K*(P+1),te=D+N+Q,J=D+q+Q,se=D+q+$,re=D+N+$;me(te,J,se,re)}}}function ge(X,D,Y){l.push(X),l.push(D),l.push(Y)}function ye(X,D,Y){C(X),C(D),C(Y);let N=s.length/3,q=M.generateTopUV(n,s,N-3,N-2,N-1);ae(q[0]),ae(q[1]),ae(q[2])}function me(X,D,Y,N){C(X),C(D),C(N),C(D),C(Y),C(N);let q=s.length/3,P=M.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);ae(P[0]),ae(P[1]),ae(P[3]),ae(P[1]),ae(P[2]),ae(P[3])}function C(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function ae(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dc[s.type]().fromJSON(s)),new i(n,e.options)}},lg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-f),new Me(u,1-g),new Me(b,1-p)]:[new Me(a,1-l),new Me(h,1-f),new Me(d,1-g),new Me(m,1-p)]}};function hg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vo=class i extends mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var rn=class i extends Ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let y=0;y<c;y++){let x=y*f-r;g.push(x,-M,0),b.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let y=M+c*p,x=M+c*(p+1),T=M+1+c*(p+1),E=M+1+c*p;d.push(y,x,E),d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(b,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var oi=class i extends Ze{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new H,u=new H,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let E=T/t;f.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(E+x,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let y=h[p][M+1],x=h[p][M],T=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&d.push(y,x,E),(p!==n-1||l<Math.PI)&&d.push(x,T,E)}this.setIndex(d),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(b,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Wo=class i extends Ze{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new H,f=new H,u=new H;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let b=g/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let b=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(b,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ii=class i extends Ze{constructor(e=new No(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Me,h=new H,f=[],u=[],d=[],g=[];b(),this.setIndex(g),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function b(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),M(),p()}function m(y){h=e.getPointAt(y/t,h);let x=o.normals[y],T=o.binormals[y];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,S=Math.sin(A),_=-Math.cos(A);l.x=_*x.x+S*T.x,l.y=_*x.y+S*T.y,l.z=_*x.z+S*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let T=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),A=(s+1)*y+x,S=(s+1)*(y-1)+x;g.push(T,E,S),g.push(E,A,S)}}function M(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new dc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Li=class extends Kt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends Li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Qt=class extends Kt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Se(16777215),this.specular=new Se(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gc=class extends Kt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends Kt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ug(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:r=e,a=2*t-n;break;case Th:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:o=e,l=2*n-t;break;case Th:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-u*m+2*u*b-u*g,M=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,y=(-1-d)*m+(1.5+d)*b+.5*g,x=d*m-d*b;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+M*o[c+T]+y*o[l+T]+x*o[f+T];return r}},vc=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},_c=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&fg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let b=t[f+g];if(b!==t[u+g]||b!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Is;var Ui=class extends hn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ps;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="color";var ai=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};ai.prototype.ValueTypeName="number";var yc=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bt.slerpFlat(r,0,o,c-a,o,c,l);return r}},ci=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends hn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Ps;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};li.prototype.ValueTypeName="vector";var Xo=class{constructor(e="",t=-1,n=[],s=Kd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=In(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(pg(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=ug(l);l=pd(l,1,h),c=pd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ai(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,g,b){if(d.length!==0){let m=[],p=[];gp(d,m,p,g),m.length!==0&&b.push(new f(u,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let b=0;b<u[g].morphTargets.length;b++)d[u[g].morphTargets[b]]=-1;for(let b in d){let m=[],p=[];for(let M=0;M!==u[g].morphTargets.length;++M){let y=u[g];m.push(y.time),p.push(y.morphTarget===b?1:0)}s.push(new ai(".morphTargetInfluence["+b+"]",m,p))}l=d.length*o}else{let d=".bones["+t[f].name+"]";n(li,d+".position",u,"pos",s),n(ci,d+".quaternion",u,"rot",s),n(li,d+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function dg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ai;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return qo;case"quaternion":return ci;case"bool":case"boolean":return Ui;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function pg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dg(i.type);if(i.times===void 0){let t=[],n=[];gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ei={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Mc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},bp=new Mc,hi=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},Ih=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends hi{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ei.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ti[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,b=0,m=new ReadableStream({start(p){M();function M(){f.read().then(({done:y,value:x})=>{if(y)p.close();else{b+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let E=0,A=h.length;E<A;E++){let S=h[E];S.onProgress&&S.onProgress(T)}p.enqueue(x),M()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Ih(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Ei.add(e,c);let h=Ti[e];delete Ti[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Sc=class extends hi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ar("img");function l(){h(),Ei.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Yo=class extends hi{constructor(e){super(e)}load(e,t,n,s){let r=new Pt,o=new Sc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Os=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bs=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_h=new Ve,md=new H,gd=new H,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;md.setFromMatrixPosition(e.matrixWorld),t.position.copy(md),gd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gd),t.updateMatrixWorld(),_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lh=class extends jo{constructor(){super(new Tt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ls*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ko=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bd=new Ve,ho=new H,yh=new H,Dh=class extends jo{constructor(){super(new Tt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ho.setFromMatrixPosition(e.matrixWorld),n.position.copy(ho),yh.copy(n.position),yh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yh),n.updateMatrixWorld(),s.makeTranslation(-ho.x,-ho.y,-ho.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}},Qo=class extends Os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zs=class extends So{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends jo{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ni=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zo=class extends hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ei.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ei.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(e,l),r.manager.itemStart(e)}};var wc=class extends Tt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var rf="\\[\\]\\.:\\/",mg=new RegExp("["+rf+"]","g"),of="[^"+rf+"]",gg="[^"+rf.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",of),xg=/(WCOD+)?/.source.replace("WCOD",gg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),yg=new RegExp("^"+bg+xg+vg+_g+"$"),Mg=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(e){let t=yg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Fh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);function af(i,e,t,n){let s=Sg(n);switch(t){case Wh:return i*e;case Xh:return i*e;case Yh:return i*e*2;case zc:return i*e/s.components*s.byteLength;case Hc:return i*e/s.components*s.byteLength;case jh:return i*e*2/s.components*s.byteLength;case Gc:return i*e*2/s.components*s.byteLength;case qh:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Vc:return i*e*4/s.components*s.byteLength;case $o:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case Yc:return Math.max(i,16)*Math.max(e,8)/4;case Wc:case Xc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ia:case fl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sg(i){switch(i){case ui:case Hh:return{byteLength:1,components:1};case cs:case Gh:case kr:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case ls:case kc:case Un:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tc);function Hp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let b=f[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ig=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Og=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",nb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ib=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ob=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ub=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,db=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_b=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ub=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ob=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$b=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,e1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,a1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,c1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,l1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,h1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,u1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,p1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,x1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,v1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,M1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,I1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,L1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,D1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,B1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,V1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,q1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,K1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Eg,alphamap_pars_fragment:Rg,alphatest_fragment:Cg,alphatest_pars_fragment:Pg,aomap_fragment:Ig,aomap_pars_fragment:Lg,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:Ng,bsdfs:kg,iridescence_fragment:Og,bumpmap_pars_fragment:Bg,clipping_planes_fragment:zg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Vg,color_fragment:Wg,color_pars_fragment:qg,color_pars_vertex:Xg,color_vertex:Yg,common:jg,cube_uv_reflection_fragment:Kg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:$g,emissivemap_pars_fragment:eb,colorspace_fragment:tb,colorspace_pars_fragment:nb,envmap_fragment:ib,envmap_common_pars_fragment:sb,envmap_pars_fragment:rb,envmap_pars_vertex:ob,envmap_physical_pars_fragment:bb,envmap_vertex:ab,fog_vertex:cb,fog_pars_vertex:lb,fog_fragment:hb,fog_pars_fragment:fb,gradientmap_pars_fragment:ub,lightmap_pars_fragment:db,lights_lambert_fragment:pb,lights_lambert_pars_fragment:mb,lights_pars_begin:gb,lights_toon_fragment:xb,lights_toon_pars_fragment:vb,lights_phong_fragment:_b,lights_phong_pars_fragment:yb,lights_physical_fragment:Mb,lights_physical_pars_fragment:Sb,lights_fragment_begin:wb,lights_fragment_maps:Tb,lights_fragment_end:Ab,logdepthbuf_fragment:Eb,logdepthbuf_pars_fragment:Rb,logdepthbuf_pars_vertex:Cb,logdepthbuf_vertex:Pb,map_fragment:Ib,map_pars_fragment:Lb,map_particle_fragment:Db,map_particle_pars_fragment:Ub,metalnessmap_fragment:Fb,metalnessmap_pars_fragment:Nb,morphinstance_vertex:kb,morphcolor_vertex:Ob,morphnormal_vertex:Bb,morphtarget_pars_vertex:zb,morphtarget_vertex:Hb,normal_fragment_begin:Gb,normal_fragment_maps:Vb,normal_pars_fragment:Wb,normal_pars_vertex:qb,normal_vertex:Xb,normalmap_pars_fragment:Yb,clearcoat_normal_fragment_begin:jb,clearcoat_normal_fragment_maps:Kb,clearcoat_pars_fragment:Qb,iridescence_pars_fragment:Zb,opaque_fragment:Jb,packing:$b,premultiplied_alpha_fragment:e1,project_vertex:t1,dithering_fragment:n1,dithering_pars_fragment:i1,roughnessmap_fragment:s1,roughnessmap_pars_fragment:r1,shadowmap_pars_fragment:o1,shadowmap_pars_vertex:a1,shadowmap_vertex:c1,shadowmask_pars_fragment:l1,skinbase_vertex:h1,skinning_pars_vertex:f1,skinning_vertex:u1,skinnormal_vertex:d1,specularmap_fragment:p1,specularmap_pars_fragment:m1,tonemapping_fragment:g1,tonemapping_pars_fragment:b1,transmission_fragment:x1,transmission_pars_fragment:v1,uv_pars_fragment:_1,uv_pars_vertex:y1,uv_vertex:M1,worldpos_vertex:S1,background_vert:w1,background_frag:T1,backgroundCube_vert:A1,backgroundCube_frag:E1,cube_vert:R1,cube_frag:C1,depth_vert:P1,depth_frag:I1,distanceRGBA_vert:L1,distanceRGBA_frag:D1,equirect_vert:U1,equirect_frag:F1,linedashed_vert:N1,linedashed_frag:k1,meshbasic_vert:O1,meshbasic_frag:B1,meshlambert_vert:z1,meshlambert_frag:H1,meshmatcap_vert:G1,meshmatcap_frag:V1,meshnormal_vert:W1,meshnormal_frag:q1,meshphong_vert:X1,meshphong_frag:Y1,meshphysical_vert:j1,meshphysical_frag:K1,meshtoon_vert:Q1,meshtoon_frag:Z1,points_vert:J1,points_frag:$1,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},Re={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},di={basic:{uniforms:Zt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Zt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Se(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Zt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Zt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Zt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Se(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Zt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Zt([Re.points,Re.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Zt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Zt([Re.common,Re.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Zt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Zt([Re.sprite,Re.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Zt([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Zt([Re.lights,Re.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};di.physical={uniforms:Zt([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var xl={r:0,b:0,g:0},qs=new zt,sx=new Ve;function rx(i,e,t,n,s,r,o){let a=new Se(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function b(y){let x=!1,T=g(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===Jo)?(h===void 0&&(h=new Xe(new ii(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Ws(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(x.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(qs)),h.material.toneMapped=et.getTransfer(T.colorSpace)!==ut,(f!==T||u!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Xe(new rn(2,2),new gt({name:"BackgroundMaterial",uniforms:Ws(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=et.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(xl,nf(i)),n.buffers.color.setClear(xl.r,xl.g,xl.b,x,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:b,addToRenderList:m,dispose:M}}function ox(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,R,I,U,G){let V=!1,k=f(U,I,R);r!==k&&(r=k,c(r.object)),V=d(v,U,I,G),V&&g(v,U,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(v,R,I,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,R,I){let U=I.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let V=G[R.id];V===void 0&&(V={},G[R.id]=V);let k=V[U];return k===void 0&&(k=u(l()),V[U]=k),k}function u(v){let R=[],I=[],U=[];for(let G=0;G<t;G++)R[G]=0,I[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,R,I,U){let G=r.attributes,V=R.attributes,k=0,K=I.getAttributes();for(let z in K)if(K[z].location>=0){let j=G[z],O=V[z];if(O===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),j===void 0||j.attribute!==O||O&&j.data!==O.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(v,R,I,U){let G={},V=R.attributes,k=0,K=I.getAttributes();for(let z in K)if(K[z].location>=0){let j=V[z];j===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(j=v.instanceColor));let O={};O.attribute=j,j&&j.data&&(O.data=j.data),G[z]=O,k++}r.attributes=G,r.attributesNum=k,r.index=U}function b(){let v=r.newAttributes;for(let R=0,I=v.length;R<I;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let I=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;I[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),G[v]!==R&&(i.vertexAttribDivisor(v,R),G[v]=R)}function M(){let v=r.newAttributes,R=r.enabledAttributes;for(let I=0,U=R.length;I<U;I++)R[I]!==v[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function y(v,R,I,U,G,V,k){k===!0?i.vertexAttribIPointer(v,R,I,G,V):i.vertexAttribPointer(v,R,I,U,G,V)}function x(v,R,I,U){b();let G=U.attributes,V=I.getAttributes(),k=R.defaultAttributeValues;for(let K in V){let z=V[K];if(z.location>=0){let B=G[K];if(B===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(B=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(B=v.instanceColor)),B!==void 0){let j=B.normalized,O=B.itemSize,W=e.get(B);if(W===void 0)continue;let Z=W.buffer,F=W.type,ee=W.bytesPerElement,fe=F===i.INT||F===i.UNSIGNED_INT||B.gpuType===kc;if(B.isInterleavedBufferAttribute){let he=B.data,be=he.stride,oe=B.offset;if(he.isInstancedInterleavedBuffer){for(let ie=0;ie<z.locationSize;ie++)p(z.location+ie,he.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ie=0;ie<z.locationSize;ie++)m(z.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ie=0;ie<z.locationSize;ie++)y(z.location+ie,O/z.locationSize,F,j,be*ee,(oe+O/z.locationSize*ie)*ee,fe)}else{if(B.isInstancedBufferAttribute){for(let he=0;he<z.locationSize;he++)p(z.location+he,B.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let he=0;he<z.locationSize;he++)m(z.location+he);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let he=0;he<z.locationSize;he++)y(z.location+he,O/z.locationSize,F,j,O*ee,O/z.locationSize*he*ee,fe)}}else if(k!==void 0){let j=k[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(z.location,j);break;case 3:i.vertexAttrib3fv(z.location,j);break;case 4:i.vertexAttrib4fv(z.location,j);break;default:i.vertexAttrib1fv(z.location,j)}}}}M()}function T(){S();for(let v in n){let R=n[v];for(let I in R){let U=R[I];for(let G in U)h(U[G].object),delete U[G];delete R[I]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let I in R){let U=R[I];for(let G in U)h(U[G].object),delete U[G];delete R[I]}delete n[v.id]}function A(v){for(let R in n){let I=n[R];if(I[v.id]===void 0)continue;let U=I[v.id];for(let G in U)h(U[G].object),delete U[G];delete I[v.id]}}function S(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:m,disableUnusedAttributes:M}}function ax(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let b=0;b<f;b++)g+=h[b]*u[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function cx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!S)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function lx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ei,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,y=M*4,x=p.clippingState||null;l.value=x,x=h(g,u,y,d);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=d+b*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==b;++y,x+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function hx(i){let e=new WeakMap;function t(o,a){return a===Uc?o.mapping=Hs:a===Fc&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uc||a===Fc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ac(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gr=4,xp=[.125,.215,.35,.446,.526,.582],js=20,cf=new zs,vp=new Se,lf=null,hf=0,ff=0,uf=!1,Ys=(1+Math.sqrt(5))/2,Hr=1/Ys,_p=[new H(-Ys,Hr,0),new H(Ys,Hr,0),new H(-Hr,0,Ys),new H(Hr,0,Ys),new H(0,Ys,-Hr),new H(0,Ys,Hr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],fx=new H,yl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=fx}=r;lf=this._renderer.getRenderTarget(),hf=this._renderer.getActiveCubeFace(),ff=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lf,hf,ff),this._renderer.xr.enabled=uf,e.scissorTest=!1,vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lf=this._renderer.getRenderTarget(),hf=this._renderer.getActiveCubeFace(),ff=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:kr,format:Sn,colorSpace:Wt,depthBuffer:!1},s=yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ux(r)),this._blurMaterial=dx(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,cf)}_sceneToCubeUV(e,t,n,s,r){let l=new Tt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(vp),f.toneMapping=Oi,f.autoClear=!1;let g=new Ut({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),b=new Xe(new ii,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(vp),m=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let x=this._cubeSize;vl(s,y*x,M>2?x:0,x,x),f.setRenderTarget(s),m&&f.render(b,l),f.render(e,l)}b.geometry.dispose(),b.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hs||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;vl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_p[(s-r-1)%_p.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Xe(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*js-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):js;m>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${js}`);let p=[],M=0;for(let A=0;A<js;++A){let S=A/b,_=Math.exp(-S*S/2);p.push(_),A===0?M+=_:A<m&&(M+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let x=this._sizeLods[s],T=3*x*(s>y-Gr?s-y+Gr:0),E=4*(this._cubeSize-x);vl(t,T,E,3*x,2*x),l.setRenderTarget(t),l.render(f,cf)}};function ux(i){let e=[],t=[],n=[],s=i,r=i-Gr+1+xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Gr?l=xp[o-i+Gr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,b=3,m=2,p=1,M=new Float32Array(b*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,S=E>2?0:-1,_=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];M.set(_,b*g*E),y.set(u,m*g*E);let v=[E,E,E,E,E,E];x.set(v,p*g*E)}let T=new Ze;T.setAttribute("position",new At(M,b)),T.setAttribute("uv",new At(y,m)),T.setAttribute("faceIndex",new At(x,p)),e.push(T),s>Gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yp(i,e,t){let n=new Ln(i,e,t);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dx(i,e,t){let n=new Float32Array(js),s=new H(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Mp(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Sp(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Mf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function px(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uc||l===Fc,h=l===Hs||l===Gs;if(c||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new yl(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new yl(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ra("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,b=0;if(d!==null){let M=d.array;b=d.version;for(let y=0,x=M.length;y<x;y+=3){let T=M[y+0],E=M[y+1],A=M[y+2];u.push(T,E,E,A,A,T)}}else if(g!==void 0){let M=g.array;b=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){let T=y+0,E=y+1,A=y+2;u.push(T,E,E,A,A,T)}}else return;let m=new(tf(u)?Mo:yo)(u,1);m.version=b;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function bx(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),t.update(d,n,g))}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(u,d,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,b,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*b[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function xx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vx(i,e,t){let n=new WeakMap,s=new ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),b===!0&&(y=3);let x=a.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*T*4*f),A=new vo(E,x,T,f);A.type=Un,A.needsUpdate=!0;let S=y*4;for(let v=0;v<f;v++){let R=m[v],I=p[v],U=M[v],G=x*T*4*v;for(let V=0;V<R.count;V++){let k=V*S;d===!0&&(s.fromBufferAttribute(R,V),E[G+k+0]=s.x,E[G+k+1]=s.y,E[G+k+2]=s.z,E[G+k+3]=0),g===!0&&(s.fromBufferAttribute(I,V),E[G+k+4]=s.x,E[G+k+5]=s.y,E[G+k+6]=s.z,E[G+k+7]=0),b===!0&&(s.fromBufferAttribute(U,V),E[G+k+8]=s.x,E[G+k+9]=s.y,E[G+k+10]=s.z,E[G+k+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Me(x,T)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function _x(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Gp=new Pt,wp=new Ns(1,1),Vp=new vo,Wp=new rc,qp=new wo,Tp=[],Ap=[],Ep=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tp[s];if(r===void 0&&(r=new Float32Array(s),Tp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ml(i,e){let t=Ap[e];t===void 0&&(t=new Int32Array(e),Ap[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),kt(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),kt(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;Ep.set(n),i.uniformMatrix4fv(this.addr,!1,Ep),kt(t,n)}}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wp.compareFunction=Zh,r=wp):r=Gp,t.setTexture2D(e||r,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wp,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qp,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vp,s)}function zx(i){switch(i){case 5126:return yx;case 35664:return Mx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function Hx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vx(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function qx(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xx(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yx(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jx(i,e){i.uniform1iv(this.addr,e)}function Kx(i,e){i.uniform2iv(this.addr,e)}function Qx(i,e){i.uniform3iv(this.addr,e)}function Zx(i,e){i.uniform4iv(this.addr,e)}function Jx(i,e){i.uniform1uiv(this.addr,e)}function $x(i,e){i.uniform2uiv(this.addr,e)}function ev(i,e){i.uniform3uiv(this.addr,e)}function tv(i,e){i.uniform4uiv(this.addr,e)}function nv(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gp,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wp,r[o])}function sv(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qp,r[o])}function rv(i,e,t){let n=this.cache,s=e.length,r=Ml(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vp,r[o])}function ov(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return qx;case 35675:return Xx;case 35676:return Yx;case 5124:case 35670:return jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Qx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zx(t.type)}},mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ov(t.type)}},gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},df=/(\w+)(\])?(\[|\.)?/g;function Pp(i,e){i.seq.push(e),i.map[e.id]=e}function av(i,e,t){let n=i.name,s=n.length;for(df.lastIndex=0;;){let r=df.exec(n),o=df.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pp(t,c===void 0?new pf(a,i,e):new mf(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new gf(a),Pp(t,f)),t=f}}}var Vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);av(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var cv=37297,lv=0;function hv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lp=new Ye;function fv(i){et._getMatrix(Lp,et.workingColorSpace,i);let e=`mat3( ${Lp.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case bo:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+hv(i.getShaderSource(e),o)}else return s}function uv(i,e){let t=fv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dv(i,e){let t;switch(e){case Hd:t="Linear";break;case Gd:t="Reinhard";break;case Vd:t="Cineon";break;case Wd:t="ACESFilmic";break;case Xd:t="AgX";break;case Yd:t="Neutral";break;case qd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new H;function pv(){et.getLuminanceCoefficients(_l);let i=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function gv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function oa(i){return i!==""}function Up(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(i){return i.replace(xv,_v)}var vv=new Map;function _v(i,e){let t=je[e];if(t===void 0){let n=vv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bf(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Np(i){return i.replace(yv,Mv)}function Mv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function wv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Gs:e="ENVMAP_TYPE_CUBE";break;case Jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gs:e="ENVMAP_MODE_REFRACTION";break}return e}function Av(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:e="ENVMAP_BLENDING_MULTIPLY";break;case Bd:e="ENVMAP_BLENDING_MIX";break;case zd:e="ENVMAP_BLENDING_ADD";break}return e}function Ev(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Rv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Sv(t),c=wv(t),h=Tv(t),f=Av(t),u=Ev(t),d=mv(t),g=gv(r),b=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(m=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?je.tonemapping_pars_fragment:"",t.toneMapping!==Oi?dv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,uv("linearToOutputTexel",t.outputColorSpace),pv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=bf(o),o=Up(o,t),o=Fp(o,t),a=bf(a),a=Up(a,t),a=Fp(a,t),o=Np(o),a=Np(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+o,x=M+p+a,T=Ip(s,s.VERTEX_SHADER,y),E=Ip(s,s.FRAGMENT_SHADER,x);s.attachShader(b,T),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(b).trim(),U=s.getShaderInfoLog(T).trim(),G=s.getShaderInfoLog(E).trim(),V=!0,k=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,T,E);else{let K=Dp(s,T,"vertex"),z=Dp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+K+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||G==="")&&(k=!1);k&&(R.diagnostics={runnable:V,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(T),s.deleteShader(E),S=new Vr(s,b),_=bv(s,b)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(b,cv)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=E,this}var Cv=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vf(e),t.set(e,n)),n}},vf=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};function Pv(i,e,t,n,s,r,o){let a=new _o,l=new xf,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,v,R,I,U){let G=I.fog,V=U.geometry,k=_.isMeshStandardMaterial?I.environment:null,K=(_.isMeshStandardMaterial?t:e).get(_.envMap||k),z=K&&K.mapping===Jo?K.image.height:null,B=g[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let j=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,O=j!==void 0?j.length:0,W=0;V.morphAttributes.position!==void 0&&(W=1),V.morphAttributes.normal!==void 0&&(W=2),V.morphAttributes.color!==void 0&&(W=3);let Z,F,ee,fe;if(B){let it=di[B];Z=it.vertexShader,F=it.fragmentShader}else Z=_.vertexShader,F=_.fragmentShader,l.update(_),ee=l.getVertexShaderID(_),fe=l.getFragmentShaderID(_);let he=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),oe=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,ge=!!_.map,ye=!!_.matcap,me=!!K,C=!!_.aoMap,ae=!!_.lightMap,X=!!_.bumpMap,D=!!_.normalMap,Y=!!_.displacementMap,N=!!_.emissiveMap,q=!!_.metalnessMap,P=!!_.roughnessMap,w=_.anisotropy>0,Q=_.clearcoat>0,$=_.dispersion>0,te=_.iridescence>0,J=_.sheen>0,se=_.transmission>0,re=w&&!!_.anisotropyMap,ve=Q&&!!_.clearcoatMap,Be=Q&&!!_.clearcoatNormalMap,_e=Q&&!!_.clearcoatRoughnessMap,Ee=te&&!!_.iridescenceMap,De=te&&!!_.iridescenceThicknessMap,ke=J&&!!_.sheenColorMap,Te=J&&!!_.sheenRoughnessMap,Ge=!!_.specularMap,Ne=!!_.specularColorMap,tt=!!_.specularIntensityMap,ne=se&&!!_.transmissionMap,Ce=se&&!!_.thicknessMap,pe=!!_.gradientMap,xe=!!_.alphaMap,Pe=_.alphaTest>0,Ae=!!_.alphaHash,Fe=!!_.extensions,nt=Oi;_.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(nt=i.toneMapping);let _t={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:F,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:ie,batchingColor:ie&&U._colorsTexture!==null,instancing:oe,instancingColor:oe&&U.instanceColor!==null,instancingMorph:oe&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Wt,alphaToCoverage:!!_.alphaToCoverage,map:ge,matcap:ye,envMap:me,envMapMode:me&&K.mapping,envMapCubeUVHeight:z,aoMap:C,lightMap:ae,bumpMap:X,normalMap:D,displacementMap:u&&Y,emissiveMap:N,normalMapObjectSpace:D&&_.normalMapType===Jd,normalMapTangentSpace:D&&_.normalMapType===gl,metalnessMap:q,roughnessMap:P,anisotropy:w,anisotropyMap:re,clearcoat:Q,clearcoatMap:ve,clearcoatNormalMap:Be,clearcoatRoughnessMap:_e,dispersion:$,iridescence:te,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:J,sheenColorMap:ke,sheenRoughnessMap:Te,specularMap:Ge,specularColorMap:Ne,specularIntensityMap:tt,transmission:se,transmissionMap:ne,thicknessMap:Ce,gradientMap:pe,opaque:_.transparent===!1&&_.blending===Ci&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:Pe,alphaHash:Ae,combine:_.combine,mapUv:ge&&b(_.map.channel),aoMapUv:C&&b(_.aoMap.channel),lightMapUv:ae&&b(_.lightMap.channel),bumpMapUv:X&&b(_.bumpMap.channel),normalMapUv:D&&b(_.normalMap.channel),displacementMapUv:Y&&b(_.displacementMap.channel),emissiveMapUv:N&&b(_.emissiveMap.channel),metalnessMapUv:q&&b(_.metalnessMap.channel),roughnessMapUv:P&&b(_.roughnessMap.channel),anisotropyMapUv:re&&b(_.anisotropyMap.channel),clearcoatMapUv:ve&&b(_.clearcoatMap.channel),clearcoatNormalMapUv:Be&&b(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&b(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&b(_.iridescenceMap.channel),iridescenceThicknessMapUv:De&&b(_.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&b(_.sheenColorMap.channel),sheenRoughnessMapUv:Te&&b(_.sheenRoughnessMap.channel),specularMapUv:Ge&&b(_.specularMap.channel),specularColorMapUv:Ne&&b(_.specularColorMap.channel),specularIntensityMapUv:tt&&b(_.specularIntensityMap.channel),transmissionMapUv:ne&&b(_.transmissionMap.channel),thicknessMapUv:Ce&&b(_.thicknessMap.channel),alphaMapUv:xe&&b(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(D||w),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(ge||xe),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:be,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:W,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:ge&&_.map.isVideoTexture===!0&&et.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:N&&_.emissiveMap.isVideoTexture===!0&&et.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===vt,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Fe&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&_.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)v.push(R),v.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(M(v,_),y(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function M(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function y(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let v=g[_.type],R;if(v){let I=di[v];R=bl.clone(I.uniforms)}else R=_.uniforms;return R}function T(_,v){let R;for(let I=0,U=h.length;I<U;I++){let G=h[I];if(G.cacheKey===v){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Rv(i,v,_,r),h.push(R)),R}function E(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function A(_){l.remove(_)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:S}}function Iv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Op(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,g,b,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=b,p.group=m),e++,p}function a(f,u,d,g,b,m){let p=o(f,u,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,g,b,m){let p=o(f,u,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||Lv),n.length>1&&n.sort(u||Op),s.length>1&&s.sort(u||Op)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Dv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Bp,i.set(n,[o])):s>=r.length?(o=new Bp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Se};break;case"SpotLight":t={position:new H,direction:new H,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Nv=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ov(i){let e=new Uv,t=Fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Ve,o=new Ve;function a(c){let h=0,f=0,u=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,M=0,y=0,x=0,T=0,E=0,A=0;c.sort(kv);for(let _=0,v=c.length;_<v;_++){let R=c[_],I=R.color,U=R.intensity,G=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*U,f+=I.g*U,u+=I.b*U;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],U);A++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,z=t.get(R);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(I).multiplyScalar(U),k.distance=G,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[b]=k;let K=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,K.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[b]=K.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,n.spotShadow[b]=z,n.spotShadowMap[b]=V,x++}b++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(I).multiplyScalar(U),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let K=R.shadow,z=t.get(R);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(U),k.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==d||S.pointLength!==g||S.spotLength!==b||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==M||S.numPointShadows!==y||S.numSpotShadows!==x||S.numSpotMaps!==T||S.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,S.directionalLength=d,S.pointLength=g,S.spotLength=b,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=M,S.numPointShadows=y,S.numSpotShadows=x,S.numSpotMaps=T,S.numLightProbes=A,n.version=Nv++)}function l(c,h){let f=0,u=0,d=0,g=0,b=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:a,setupView:l,state:n}}function zp(i){let e=new Ov(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Bv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zp(i),e.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gv(i,e,t){let n=new Ir,s=new Me,r=new Me,o=new ot,a=new gc({depthPacking:Zd}),l=new bc,c={},h=t.maxTextureSize,f={[qn]:on,[on]:qn,[vt]:vt},u=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:zv,fragmentShader:Hv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Xe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(E,A,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ki),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==fi&&this.type===fi,G=p===fi&&this.type!==fi;for(let V=0,k=E.length;V<k;V++){let K=E[V],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let B=z.getFrameExtents();if(s.multiply(B),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,z.mapSize.y=r.y)),z.map===null||U===!0||G===!0){let O=this.type!==fi?{minFilter:Vt,magFilter:Vt}:{};z.map!==null&&z.map.dispose(),z.map=new Ln(s.x,s.y,O),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let j=z.getViewportCount();for(let O=0;O<j;O++){let W=z.getViewport(O);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(o),z.updateMatrices(K,O),n=z.getFrustum(),x(A,S,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===fi&&M(z,S),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,v,R)};function M(E,A){let S=e.update(b);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ln(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,S,u,b,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,S,d,b,null)}function y(E,A,S,_){let v=null,R=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)v=R;else if(v=S.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let I=v.uuid,U=A.uuid,G=c[I];G===void 0&&(G={},c[I]=G);let V=G[U];V===void 0&&(V=v.clone(),G[U]=V,A.addEventListener("dispose",T)),v=V}if(v.visible=A.visible,v.wireframe=A.wireframe,_===fi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:f[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,S.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=S}return v}function x(E,A,S,_,v){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===fi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let U=e.update(E),G=E.material;if(Array.isArray(G)){let V=U.groups;for(let k=0,K=V.length;k<K;k++){let z=V[k],B=G[z.materialIndex];if(B&&B.visible){let j=y(E,B,_,v);E.onBeforeShadow(i,E,A,S,U,j,z),i.renderBufferDirect(S,null,U,j,E,z),E.onAfterShadow(i,E,A,S,U,j,z)}}}else if(G.visible){let V=y(E,G,_,v);E.onBeforeShadow(i,E,A,S,U,V,null),i.renderBufferDirect(S,null,U,V,E,null),E.onAfterShadow(i,E,A,S,U,V,null)}}let I=E.children;for(let U=0,G=I.length;U<G;U++)x(I[U],A,S,_,v)}function T(E){E.target.removeEventListener("dispose",T);for(let S in c){let _=c[S],v=E.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var Vv={[Ac]:Ec,[Rc]:Ic,[Cc]:Lc,[Cs]:Pc,[Ec]:Ac,[Ic]:Rc,[Lc]:Cc,[Pc]:Cs};function Wv(i,e){function t(){let ne=!1,Ce=new ot,pe=null,xe=new ot(0,0,0,0);return{setMask:function(Pe){pe!==Pe&&!ne&&(i.colorMask(Pe,Pe,Pe,Pe),pe=Pe)},setLocked:function(Pe){ne=Pe},setClear:function(Pe,Ae,Fe,nt,_t){_t===!0&&(Pe*=nt,Ae*=nt,Fe*=nt),Ce.set(Pe,Ae,Fe,nt),xe.equals(Ce)===!1&&(i.clearColor(Pe,Ae,Fe,nt),xe.copy(Ce))},reset:function(){ne=!1,pe=null,xe.set(-1,0,0,0)}}}function n(){let ne=!1,Ce=!1,pe=null,xe=null,Pe=null;return{setReversed:function(Ae){if(Ce!==Ae){let Fe=e.get("EXT_clip_control");Ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Ce=Ae;let nt=Pe;Pe=null,this.setClear(nt)}},getReversed:function(){return Ce},setTest:function(Ae){Ae?he(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Ae){pe!==Ae&&!ne&&(i.depthMask(Ae),pe=Ae)},setFunc:function(Ae){if(Ce&&(Ae=Vv[Ae]),xe!==Ae){switch(Ae){case Ac:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Pc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=Ae}},setLocked:function(Ae){ne=Ae},setClear:function(Ae){Pe!==Ae&&(Ce&&(Ae=1-Ae),i.clearDepth(Ae),Pe=Ae)},reset:function(){ne=!1,pe=null,xe=null,Pe=null,Ce=!1}}}function s(){let ne=!1,Ce=null,pe=null,xe=null,Pe=null,Ae=null,Fe=null,nt=null,_t=null;return{setTest:function(it){ne||(it?he(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(it){Ce!==it&&!ne&&(i.stencilMask(it),Ce=it)},setFunc:function(it,an,xi){(pe!==it||xe!==an||Pe!==xi)&&(i.stencilFunc(it,an,xi),pe=it,xe=an,Pe=xi)},setOp:function(it,an,xi){(Ae!==it||Fe!==an||nt!==xi)&&(i.stencilOp(it,an,xi),Ae=it,Fe=an,nt=xi)},setLocked:function(it){ne=it},setClear:function(it){_t!==it&&(i.clearStencil(it),_t=it)},reset:function(){ne=!1,Ce=null,pe=null,xe=null,Pe=null,Ae=null,Fe=null,nt=null,_t=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,b=!1,m=null,p=null,M=null,y=null,x=null,T=null,E=null,A=new Se(0,0,0),S=0,_=!1,v=null,R=null,I=null,U=null,G=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=K>=2);let B=null,j={},O=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),Z=new ot().fromArray(O),F=new ot().fromArray(W);function ee(ne,Ce,pe,xe){let Pe=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(ne,Ae),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<pe;Fe++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Ce+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ae}let fe={};fe[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Cs),X(!1),D(Nh),he(i.CULL_FACE),C(ki);function he(ne){h[ne]!==!0&&(i.enable(ne),h[ne]=!0)}function be(ne){h[ne]!==!1&&(i.disable(ne),h[ne]=!1)}function oe(ne,Ce){return f[ne]!==Ce?(i.bindFramebuffer(ne,Ce),f[ne]=Ce,ne===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ce),ne===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function ie(ne,Ce){let pe=d,xe=!1;if(ne){pe=u.get(Ce),pe===void 0&&(pe=[],u.set(Ce,pe));let Pe=ne.textures;if(pe.length!==Pe.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Fe=Pe.length;Ae<Fe;Ae++)pe[Ae]=i.COLOR_ATTACHMENT0+Ae;pe.length=Pe.length,xe=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,xe=!0);xe&&i.drawBuffers(pe)}function ge(ne){return g!==ne?(i.useProgram(ne),g=ne,!0):!1}let ye={[ns]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};ye[wd]=i.MIN,ye[Td]=i.MAX;let me={[Ad]:i.ZERO,[Ed]:i.ONE,[Rd]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[Ud]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Nd]:i.ONE_MINUS_CONSTANT_COLOR,[kd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function C(ne,Ce,pe,xe,Pe,Ae,Fe,nt,_t,it){if(ne===ki){b===!0&&(be(i.BLEND),b=!1);return}if(b===!1&&(he(i.BLEND),b=!0),ne!==yd){if(ne!==m||it!==_){if((p!==ns||x!==ns)&&(i.blendEquation(i.FUNC_ADD),p=ns,x=ns),it)switch(ne){case Ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case Ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}M=null,y=null,T=null,E=null,A.set(0,0,0),S=0,m=ne,_=it}return}Pe=Pe||Ce,Ae=Ae||pe,Fe=Fe||xe,(Ce!==p||Pe!==x)&&(i.blendEquationSeparate(ye[Ce],ye[Pe]),p=Ce,x=Pe),(pe!==M||xe!==y||Ae!==T||Fe!==E)&&(i.blendFuncSeparate(me[pe],me[xe],me[Ae],me[Fe]),M=pe,y=xe,T=Ae,E=Fe),(nt.equals(A)===!1||_t!==S)&&(i.blendColor(nt.r,nt.g,nt.b,_t),A.copy(nt),S=_t),m=ne,_=!1}function ae(ne,Ce){ne.side===vt?be(i.CULL_FACE):he(i.CULL_FACE);let pe=ne.side===on;Ce&&(pe=!pe),X(pe),ne.blending===Ci&&ne.transparent===!1?C(ki):C(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),o.setFunc(ne.depthFunc),o.setTest(ne.depthTest),o.setMask(ne.depthWrite),r.setMask(ne.colorWrite);let xe=ne.stencilWrite;a.setTest(xe),xe&&(a.setMask(ne.stencilWriteMask),a.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),a.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),N(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function X(ne){v!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),v=ne)}function D(ne){ne!==xd?(he(i.CULL_FACE),ne!==R&&(ne===Nh?i.cullFace(i.BACK):ne===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),R=ne}function Y(ne){ne!==I&&(k&&i.lineWidth(ne),I=ne)}function N(ne,Ce,pe){ne?(he(i.POLYGON_OFFSET_FILL),(U!==Ce||G!==pe)&&(i.polygonOffset(Ce,pe),U=Ce,G=pe)):be(i.POLYGON_OFFSET_FILL)}function q(ne){ne?he(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function P(ne){ne===void 0&&(ne=i.TEXTURE0+V-1),B!==ne&&(i.activeTexture(ne),B=ne)}function w(ne,Ce,pe){pe===void 0&&(B===null?pe=i.TEXTURE0+V-1:pe=B);let xe=j[pe];xe===void 0&&(xe={type:void 0,texture:void 0},j[pe]=xe),(xe.type!==ne||xe.texture!==Ce)&&(B!==pe&&(i.activeTexture(pe),B=pe),i.bindTexture(ne,Ce||fe[ne]),xe.type=ne,xe.texture=Ce)}function Q(){let ne=j[B];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function J(){try{i.texSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function se(){try{i.texSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Be(){try{i.texStorage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function _e(){try{i.texStorage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ee(){try{i.texImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function De(){try{i.texImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ke(ne){Z.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),Z.copy(ne))}function Te(ne){F.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),F.copy(ne))}function Ge(ne,Ce){let pe=c.get(Ce);pe===void 0&&(pe=new WeakMap,c.set(Ce,pe));let xe=pe.get(ne);xe===void 0&&(xe=i.getUniformBlockIndex(Ce,ne.name),pe.set(ne,xe))}function Ne(ne,Ce){let xe=c.get(Ce).get(ne);l.get(Ce)!==xe&&(i.uniformBlockBinding(Ce,xe,ne.__bindingPointIndex),l.set(Ce,xe))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},B=null,j={},f={},u=new WeakMap,d=[],g=null,b=!1,m=null,p=null,M=null,y=null,x=null,T=null,E=null,A=new Se(0,0,0),S=0,_=!1,v=null,R=null,I=null,U=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:be,bindFramebuffer:oe,drawBuffers:ie,useProgram:ge,setBlending:C,setMaterial:ae,setFlipSided:X,setCullFace:D,setLineWidth:Y,setPolygonOffset:N,setScissorTest:q,activeTexture:P,bindTexture:w,unbindTexture:Q,compressedTexImage2D:$,compressedTexImage3D:te,texImage2D:Ee,texImage3D:De,updateUBOMapping:Ge,uniformBlockBinding:Ne,texStorage2D:Be,texStorage3D:_e,texSubImage2D:J,texSubImage3D:se,compressedTexSubImage2D:re,compressedTexSubImage3D:ve,scissor:ke,viewport:Te,reset:tt}}function qv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):Ar("canvas")}function b(P,w,Q){let $=1,te=q(P);if((te.width>Q||te.height>Q)&&($=Q/Math.max(te.width,te.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor($*te.width),se=Math.floor($*te.height);f===void 0&&(f=g(J,se));let re=w?g(J,se):f;return re.width=J,re.height=se,re.getContext("2d").drawImage(P,0,0,J,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+se+")."),re}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,Q,$,te=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===i.RED&&(Q===i.FLOAT&&(J=i.R32F),Q===i.HALF_FLOAT&&(J=i.R16F),Q===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.R8UI),Q===i.UNSIGNED_SHORT&&(J=i.R16UI),Q===i.UNSIGNED_INT&&(J=i.R32UI),Q===i.BYTE&&(J=i.R8I),Q===i.SHORT&&(J=i.R16I),Q===i.INT&&(J=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(J=i.RG32F),Q===i.HALF_FLOAT&&(J=i.RG16F),Q===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RG8UI),Q===i.UNSIGNED_SHORT&&(J=i.RG16UI),Q===i.UNSIGNED_INT&&(J=i.RG32UI),Q===i.BYTE&&(J=i.RG8I),Q===i.SHORT&&(J=i.RG16I),Q===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(J=i.RGB16UI),Q===i.UNSIGNED_INT&&(J=i.RGB32UI),Q===i.BYTE&&(J=i.RGB8I),Q===i.SHORT&&(J=i.RGB16I),Q===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),Q===i.UNSIGNED_INT&&(J=i.RGBA32UI),Q===i.BYTE&&(J=i.RGBA8I),Q===i.SHORT&&(J=i.RGBA16I),Q===i.INT&&(J=i.RGBA32I)),w===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){let se=te?bo:et.getTransfer($);Q===i.FLOAT&&(J=i.RGBA32F),Q===i.HALF_FLOAT&&(J=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(J=se===ut?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(P,w){let Q;return P?w===null||w===ls||w===Or?Q=i.DEPTH24_STENCIL8:w===Un?Q=i.DEPTH32F_STENCIL8:w===cs&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ls||w===Or?Q=i.DEPTH_COMPONENT24:w===Un?Q=i.DEPTH_COMPONENT32F:w===cs&&(Q=i.DEPTH_COMPONENT16),Q}function T(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Vt&&P.minFilter!==nn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){let w=P.target;w.removeEventListener("dispose",E),S(w),w.isVideoTexture&&h.delete(w)}function A(P){let w=P.target;w.removeEventListener("dispose",A),v(w)}function S(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Q=P.source,$=u.get(Q);if($){let te=$[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(P),Object.keys($).length===0&&u.delete(Q)}n.remove(P)}function _(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Q=P.source,$=u.get(Q);delete $[w.__cacheKey],o.memory.textures--}function v(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let te=0;te<w.__webglFramebuffer[$].length;te++)i.deleteFramebuffer(w.__webglFramebuffer[$][te]);else i.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)i.deleteFramebuffer(w.__webglFramebuffer[$]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=P.textures;for(let $=0,te=Q.length;$<te;$++){let J=n.get(Q[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(Q[$])}n.remove(P)}let R=0;function I(){R=0}function U(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function G(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){let Q=n.get(P);if(P.isVideoTexture&&Y(P),P.isRenderTargetTexture===!1&&P.version>0&&Q.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(Q,P,w);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function k(P,w){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){F(Q,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function K(P,w){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){F(Q,P,w);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function z(P,w){let Q=n.get(P);if(P.version>0&&Q.__version!==P.version){ee(Q,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let B={[is]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},j={[Vt]:i.NEAREST,[Nc]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},O={[$d]:i.NEVER,[rp]:i.ALWAYS,[ep]:i.LESS,[Zh]:i.LEQUAL,[tp]:i.EQUAL,[sp]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function W(P,w){if(w.type===Un&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===nn||w.magFilter===Nr||w.magFilter===Vs||w.magFilter===Mn||w.minFilter===nn||w.minFilter===Nr||w.minFilter===Vs||w.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,B[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,B[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,B[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,j[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,O[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vt||w.minFilter!==Vs&&w.minFilter!==Mn||w.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Z(P,w){let Q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));let $=w.source,te=u.get($);te===void 0&&(te={},u.set($,te));let J=G(w);if(J!==P.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),te[J].usedTimes++;let se=te[P.__cacheKey];se!==void 0&&(te[P.__cacheKey].usedTimes--,se.usedTimes===0&&_(w)),P.__cacheKey=J,P.__webglTexture=te[J].texture}return Q}function F(P,w,Q){let $=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=i.TEXTURE_3D);let te=Z(P,w),J=w.source;t.bindTexture($,P.__webglTexture,i.TEXTURE0+Q);let se=n.get(J);if(J.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+Q);let re=et.getPrimaries(et.workingColorSpace),ve=w.colorSpace===Bi?null:et.getPrimaries(w.colorSpace),Be=w.colorSpace===Bi||re===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let _e=b(w.image,!1,s.maxTextureSize);_e=N(w,_e);let Ee=r.convert(w.format,w.colorSpace),De=r.convert(w.type),ke=y(w.internalFormat,Ee,De,w.colorSpace,w.isVideoTexture);W($,w);let Te,Ge=w.mipmaps,Ne=w.isVideoTexture!==!0,tt=se.__version===void 0||te===!0,ne=J.dataReady,Ce=T(w,_e);if(w.isDepthTexture)ke=x(w.format===Br,w.type),tt&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,ke,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ke,_e.width,_e.height,0,Ee,De,null));else if(w.isDataTexture)if(Ge.length>0){Ne&&tt&&t.texStorage2D(i.TEXTURE_2D,Ce,ke,Ge[0].width,Ge[0].height);for(let pe=0,xe=Ge.length;pe<xe;pe++)Te=Ge[pe],Ne?ne&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,Ee,De,Te.data):t.texImage2D(i.TEXTURE_2D,pe,ke,Te.width,Te.height,0,Ee,De,Te.data);w.generateMipmaps=!1}else Ne?(tt&&t.texStorage2D(i.TEXTURE_2D,Ce,ke,_e.width,_e.height),ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,Ee,De,_e.data)):t.texImage2D(i.TEXTURE_2D,0,ke,_e.width,_e.height,0,Ee,De,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ne&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ke,Ge[0].width,Ge[0].height,_e.depth);for(let pe=0,xe=Ge.length;pe<xe;pe++)if(Te=Ge[pe],w.format!==Sn)if(Ee!==null)if(Ne){if(ne)if(w.layerUpdates.size>0){let Pe=af(Te.width,Te.height,w.format,w.type);for(let Ae of w.layerUpdates){let Fe=Te.data.subarray(Ae*Pe/Te.data.BYTES_PER_ELEMENT,(Ae+1)*Pe/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ae,Te.width,Te.height,1,Ee,Fe)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,_e.depth,Ee,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ke,Te.width,Te.height,_e.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Te.width,Te.height,_e.depth,Ee,De,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ke,Te.width,Te.height,_e.depth,0,Ee,De,Te.data)}else{Ne&&tt&&t.texStorage2D(i.TEXTURE_2D,Ce,ke,Ge[0].width,Ge[0].height);for(let pe=0,xe=Ge.length;pe<xe;pe++)Te=Ge[pe],w.format!==Sn?Ee!==null?Ne?ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?ne&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te.width,Te.height,Ee,De,Te.data):t.texImage2D(i.TEXTURE_2D,pe,ke,Te.width,Te.height,0,Ee,De,Te.data)}else if(w.isDataArrayTexture)if(Ne){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,ke,_e.width,_e.height,_e.depth),ne)if(w.layerUpdates.size>0){let pe=af(_e.width,_e.height,w.format,w.type);for(let xe of w.layerUpdates){let Pe=_e.data.subarray(xe*pe/_e.data.BYTES_PER_ELEMENT,(xe+1)*pe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,_e.width,_e.height,1,Ee,De,Pe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ee,De,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,_e.width,_e.height,_e.depth,0,Ee,De,_e.data);else if(w.isData3DTexture)Ne?(tt&&t.texStorage3D(i.TEXTURE_3D,Ce,ke,_e.width,_e.height,_e.depth),ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ee,De,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ke,_e.width,_e.height,_e.depth,0,Ee,De,_e.data);else if(w.isFramebufferTexture){if(tt)if(Ne)t.texStorage2D(i.TEXTURE_2D,Ce,ke,_e.width,_e.height);else{let pe=_e.width,xe=_e.height;for(let Pe=0;Pe<Ce;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,ke,pe,xe,0,Ee,De,null),pe>>=1,xe>>=1}}else if(Ge.length>0){if(Ne&&tt){let pe=q(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ce,ke,pe.width,pe.height)}for(let pe=0,xe=Ge.length;pe<xe;pe++)Te=Ge[pe],Ne?ne&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ee,De,Te):t.texImage2D(i.TEXTURE_2D,pe,ke,Ee,De,Te);w.generateMipmaps=!1}else if(Ne){if(tt){let pe=q(_e);t.texStorage2D(i.TEXTURE_2D,Ce,ke,pe.width,pe.height)}ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,De,_e)}else t.texImage2D(i.TEXTURE_2D,0,ke,Ee,De,_e);m(w)&&p($),se.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ee(P,w,Q){if(w.image.length!==6)return;let $=Z(P,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Q);let J=n.get(te);if(te.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+Q);let se=et.getPrimaries(et.workingColorSpace),re=w.colorSpace===Bi?null:et.getPrimaries(w.colorSpace),ve=w.colorSpace===Bi||se===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Be=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,Ee=[];for(let xe=0;xe<6;xe++)!Be&&!_e?Ee[xe]=b(w.image[xe],!0,s.maxCubemapSize):Ee[xe]=_e?w.image[xe].image:w.image[xe],Ee[xe]=N(w,Ee[xe]);let De=Ee[0],ke=r.convert(w.format,w.colorSpace),Te=r.convert(w.type),Ge=y(w.internalFormat,ke,Te,w.colorSpace),Ne=w.isVideoTexture!==!0,tt=J.__version===void 0||$===!0,ne=te.dataReady,Ce=T(w,De);W(i.TEXTURE_CUBE_MAP,w);let pe;if(Be){Ne&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ge,De.width,De.height);for(let xe=0;xe<6;xe++){pe=Ee[xe].mipmaps;for(let Pe=0;Pe<pe.length;Pe++){let Ae=pe[Pe];w.format!==Sn?ke!==null?Ne?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,Ae.width,Ae.height,ke,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,Ge,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,0,0,Ae.width,Ae.height,ke,Te,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe,Ge,Ae.width,Ae.height,0,ke,Te,Ae.data)}}}else{if(pe=w.mipmaps,Ne&&tt){pe.length>0&&Ce++;let xe=q(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Ge,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(_e){Ne?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ee[xe].width,Ee[xe].height,ke,Te,Ee[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ge,Ee[xe].width,Ee[xe].height,0,ke,Te,Ee[xe].data);for(let Pe=0;Pe<pe.length;Pe++){let Fe=pe[Pe].image[xe].image;Ne?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,Fe.width,Fe.height,ke,Te,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,Ge,Fe.width,Fe.height,0,ke,Te,Fe.data)}}else{Ne?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ke,Te,Ee[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Ge,ke,Te,Ee[xe]);for(let Pe=0;Pe<pe.length;Pe++){let Ae=pe[Pe];Ne?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,0,0,ke,Te,Ae.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Pe+1,Ge,ke,Te,Ae.image[xe])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function fe(P,w,Q,$,te,J){let se=r.convert(Q.format,Q.colorSpace),re=r.convert(Q.type),ve=y(Q.internalFormat,se,re,Q.colorSpace),Be=n.get(w),_e=n.get(Q);if(_e.__renderTarget=w,!Be.__hasExternalTextures){let Ee=Math.max(1,w.width>>J),De=Math.max(1,w.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,ve,Ee,De,w.depth,0,se,re,null):t.texImage2D(te,J,ve,Ee,De,0,se,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),D(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,te,_e.__webglTexture,0,X(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,te,_e.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(P,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let $=w.depthTexture,te=$&&$.isDepthTexture?$.type:null,J=x(w.stencilBuffer,te),se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=X(w);D(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,J,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,P)}else{let $=w.textures;for(let te=0;te<$.length;te++){let J=$[te],se=r.convert(J.format,J.colorSpace),re=r.convert(J.type),ve=y(J.internalFormat,se,re,J.colorSpace),Be=X(w);Q&&D(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,ve,w.width,w.height):D(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,ve,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ve,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let te=$.__webglTexture,J=X(w);if(w.depthTexture.format===Tr)D(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(w.depthTexture.format===Br)D(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function oe(P){let w=n.get(P),Q=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",te)};$.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=$}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");be(w.__webglFramebuffer,P)}else if(Q){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=i.createRenderbuffer(),he(w.__webglDepthbuffer[$],P,!1);else{let te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),he(w.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(P,w,Q){let $=n.get(P);w!==void 0&&fe($.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&oe(P)}function ge(P){let w=P.texture,Q=n.get(P),$=n.get(w);P.addEventListener("dispose",A);let te=P.textures,J=P.isWebGLCubeRenderTarget===!0,se=te.length>1;if(se||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=w.version,o.memory.textures++),J){Q.__webglFramebuffer=[];for(let re=0;re<6;re++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[re]=[];for(let ve=0;ve<w.mipmaps.length;ve++)Q.__webglFramebuffer[re][ve]=i.createFramebuffer()}else Q.__webglFramebuffer[re]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let re=0;re<w.mipmaps.length;re++)Q.__webglFramebuffer[re]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(se)for(let re=0,ve=te.length;re<ve;re++){let Be=n.get(te[re]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&D(P)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let re=0;re<te.length;re++){let ve=te[re];Q.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[re]);let Be=r.convert(ve.format,ve.colorSpace),_e=r.convert(ve.type),Ee=y(ve.internalFormat,Be,_e,ve.colorSpace,P.isXRRenderTarget===!0),De=X(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Q.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),he(Q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),W(i.TEXTURE_CUBE_MAP,w);for(let re=0;re<6;re++)if(w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)fe(Q.__webglFramebuffer[re][ve],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve);else fe(Q.__webglFramebuffer[re],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){for(let re=0,ve=te.length;re<ve;re++){let Be=te[re],_e=n.get(Be);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),W(i.TEXTURE_2D,Be),fe(Q.__webglFramebuffer,P,Be,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),m(Be)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,$.__webglTexture),W(re,w),w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)fe(Q.__webglFramebuffer[ve],P,w,i.COLOR_ATTACHMENT0,re,ve);else fe(Q.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,re,0);m(w)&&p(re),t.unbindTexture()}P.depthBuffer&&oe(P)}function ye(P){let w=P.textures;for(let Q=0,$=w.length;Q<$;Q++){let te=w[Q];if(m(te)){let J=M(P),se=n.get(te).__webglTexture;t.bindTexture(J,se),p(J),t.unbindTexture()}}}let me=[],C=[];function ae(P){if(P.samples>0){if(D(P)===!1){let w=P.textures,Q=P.width,$=P.height,te=i.COLOR_BUFFER_BIT,J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(P),re=w.length>1;if(re)for(let ve=0;ve<w.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[ve]);let Be=n.get(w[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,Q,$,0,0,Q,$,te,i.NEAREST),l===!0&&(me.length=0,C.length=0,me.push(i.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(me.push(J),C.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ve=0;ve<w.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,se.__webglColorRenderbuffer[ve]);let Be=n.get(w[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function X(P){return Math.min(s.maxSamples,P.samples)}function D(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Y(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function N(P,w){let Q=P.colorSpace,$=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Q!==Wt&&Q!==Bi&&(et.getTransfer(Q)===ut?($!==Sn||te!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function q(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=z,this.rebindTextures=ie,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=D}function Xv(i,e){function t(n,s=Bi){let r,o=et.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===Oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===kr)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===qh)return i.RGB;if(n===Sn)return i.RGBA;if(n===Xh)return i.LUMINANCE;if(n===Yh)return i.LUMINANCE_ALPHA;if(n===Tr)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===jh)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===$o||n===ea||n===ta||n===na)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===qc||n===Xc||n===Yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Kc||n===Qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Kc)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Jc||n===$c||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===fl||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===dl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Pt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:Yv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,b=new _f,m=t.getContextAttributes(),p=null,M=null,y=[],x=[],T=new Me,E=null,A=new Tt;A.viewport=new ot;let S=new Tt;S.viewport=new ot;let _=[A,S],v=new wc,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let ee=y[F];return ee===void 0&&(ee=new Rr,y[F]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(F){let ee=y[F];return ee===void 0&&(ee=new Rr,y[F]=ee),ee.getGripSpace()},this.getHand=function(F){let ee=y[F];return ee===void 0&&(ee=new Rr,y[F]=ee),ee.getHandSpace()};function U(F){let ee=x.indexOf(F.inputSource);if(ee===-1)return;let fe=y[ee];fe!==void 0&&(fe.update(F.inputSource,F.frame,c||o),fe.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let F=0;F<y.length;F++){let ee=x[F];ee!==null&&(x[F]=null,y[F].disconnect(ee))}R=null,I=null,b.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,M=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,he=null,be=null;m.depth&&(be=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?Br:Tr,he=m.stencil?Or:ls);let oe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Ln(u.textureWidth,u.textureHeight,{format:Sn,type:ui,depthTexture:new Ns(u.textureWidth,u.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ln(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function V(F){for(let ee=0;ee<F.removed.length;ee++){let fe=F.removed[ee],he=x.indexOf(fe);he>=0&&(x[he]=null,y[he].disconnect(fe))}for(let ee=0;ee<F.added.length;ee++){let fe=F.added[ee],he=x.indexOf(fe);if(he===-1){for(let oe=0;oe<y.length;oe++)if(oe>=x.length){x.push(fe),he=oe;break}else if(x[oe]===null){x[oe]=fe,he=oe;break}if(he===-1)break}let be=y[he];be&&be.connect(fe)}}let k=new H,K=new H;function z(F,ee,fe){k.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(fe.matrixWorld);let he=k.distanceTo(K),be=ee.projectionMatrix.elements,oe=fe.projectionMatrix.elements,ie=be[14]/(be[10]-1),ge=be[14]/(be[10]+1),ye=(be[9]+1)/be[5],me=(be[9]-1)/be[5],C=(be[8]-1)/be[0],ae=(oe[8]+1)/oe[0],X=ie*C,D=ie*ae,Y=he/(-C+ae),N=Y*-C;if(ee.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(N),F.translateZ(Y),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),be[10]===-1)F.projectionMatrix.copy(ee.projectionMatrix),F.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let q=ie+Y,P=ge+Y,w=X-N,Q=D+(he-N),$=ye*ge/P*q,te=me*ge/P*q;F.projectionMatrix.makePerspective(w,Q,$,te,q,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function B(F,ee){ee===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(ee.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let ee=F.near,fe=F.far;b.texture!==null&&(b.depthNear>0&&(ee=b.depthNear),b.depthFar>0&&(fe=b.depthFar)),v.near=S.near=A.near=ee,v.far=S.far=A.far=fe,(R!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,I=v.far),A.layers.mask=F.layers.mask|2,S.layers.mask=F.layers.mask|4,v.layers.mask=A.layers.mask|S.layers.mask;let he=F.parent,be=v.cameras;B(v,he);for(let oe=0;oe<be.length;oe++)B(be[oe],he);be.length===2?z(v,A,S):v.projectionMatrix.copy(A.projectionMatrix),j(F,v,he)};function j(F,ee,fe){fe===null?F.matrix.copy(ee.matrixWorld):(F.matrix.copy(fe.matrixWorld),F.matrix.invert(),F.matrix.multiply(ee.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(ee.projectionMatrix),F.projectionMatrixInverse.copy(ee.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Ls*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(v)};let O=null;function W(F,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let fe=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let he=!1;fe.length!==v.cameras.length&&(v.cameras.length=0,he=!0);for(let ie=0;ie<fe.length;ie++){let ge=fe[ie],ye=null;if(d!==null)ye=d.getViewport(ge);else{let C=f.getViewSubImage(u,ge);ye=C.viewport,ie===0&&(e.setRenderTargetTextures(M,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(M))}let me=_[ie];me===void 0&&(me=new Tt,me.layers.enable(ie),me.viewport=new ot,_[ie]=me),me.matrix.fromArray(ge.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(ge.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ye.x,ye.y,ye.width,ye.height),ie===0&&(v.matrix.copy(me.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),he===!0&&v.cameras.push(me)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let ie=f.getDepthInformation(fe[0]);ie&&ie.isValid&&ie.texture&&b.init(e,ie,s.renderState)}}for(let fe=0;fe<y.length;fe++){let he=x[fe],be=y[fe];he!==null&&be!==void 0&&be.update(he,ee,c||o)}O&&O(F,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let Z=new Hp;Z.setAnimationLoop(W),this.setAnimationLoop=function(F){O=F},this.dispose=function(){}}},Xs=new zt,Kv=new Ve;function Qv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,nf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),y=M.envMap,x=M.envMapRotation;y&&(m.envMap.value=y,Xs.copy(x),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(Xs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(M,T);let E=e.render.frame;r[M.id]!==E&&(u(M),r[M.id]=E)}function h(M){let y=f();M.__bindingPointIndex=y;let x=i.createBuffer(),T=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let y=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=x.length;E<A;E++){let S=Array.isArray(x[E])?x[E]:[x[E]];for(let _=0,v=S.length;_<v;_++){let R=S[_];if(d(R,E,_,T)===!0){let I=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],G=0;for(let V=0;V<U.length;V++){let k=U[V],K=b(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,I+G,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,x,T){let E=M.value,A=y+"_"+x;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let S=T[A];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return T[A]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function g(M){let y=M.uniforms,x=0,T=16;for(let A=0,S=y.length;A<S;A++){let _=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,R=_.length;v<R;v++){let I=_[v],U=Array.isArray(I.value)?I.value:[I.value];for(let G=0,V=U.length;G<V;G++){let k=U[G],K=b(k),z=x%T,B=z%K.boundary,j=z+B;x+=B,j!==0&&T-j<K.storage&&(x+=T-j),I.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=K.storage}}}let E=x%T;return E>0&&(x+=T-E),M.__size=x,M.__cache={},this}function b(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wr=class{constructor(e={}){let{canvas:t=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Ct;let E=0,A=0,S=null,_=-1,v=null,R=new ot,I=new ot,U=null,G=new Se(0),V=0,k=t.width,K=t.height,z=1,B=null,j=null,O=new ot(0,0,k,K),W=new ot(0,0,k,K),Z=!1,F=new Ir,ee=!1,fe=!1,he=new Ve,be=new Ve,oe=new H,ie=new ot,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function me(){return S===null?z:1}let C=n;function ae(L,ce){return t.getContext(L,ce)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tc}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),C===null){let ce="webgl2";if(C=ae(ce,L),C===null)throw ae(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let X,D,Y,N,q,P,w,Q,$,te,J,se,re,ve,Be,_e,Ee,De,ke,Te,Ge,Ne,tt,ne;function Ce(){X=new mx(C),X.init(),Ne=new Xv(C,X),D=new cx(C,X,e,Ne),Y=new Wv(C,X),D.reverseDepthBuffer&&u&&Y.buffers.depth.setReversed(!0),N=new xx(C),q=new Iv,P=new qv(C,X,Y,q,D,Ne,N),w=new hx(x),Q=new px(x),$=new wg(C),tt=new ox(C,$),te=new gx(C,$,N,tt),J=new _x(C,te,$,N),ke=new vx(C,D,P),_e=new lx(q),se=new Pv(x,w,Q,X,D,tt,_e),re=new Qv(x,q),ve=new Dv,Be=new Bv(X),De=new rx(x,w,Q,Y,J,d,l),Ee=new Gv(x,J,D),ne=new Zv(C,N,D,Y),Te=new ax(C,X,N),Ge=new bx(C,X,N),N.programs=se.programs,x.capabilities=D,x.extensions=X,x.properties=q,x.renderLists=ve,x.shadowMap=Ee,x.state=Y,x.info=N}Ce();let pe=new yf(x,C);this.xr=pe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let L=X.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=X.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(k,K,!1))},this.getSize=function(L){return L.set(k,K)},this.setSize=function(L,ce,ue=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=L,K=ce,t.width=Math.floor(L*z),t.height=Math.floor(ce*z),ue===!0&&(t.style.width=L+"px",t.style.height=ce+"px"),this.setViewport(0,0,L,ce)},this.getDrawingBufferSize=function(L){return L.set(k*z,K*z).floor()},this.setDrawingBufferSize=function(L,ce,ue){k=L,K=ce,z=ue,t.width=Math.floor(L*ue),t.height=Math.floor(ce*ue),this.setViewport(0,0,L,ce)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(O)},this.setViewport=function(L,ce,ue,de){L.isVector4?O.set(L.x,L.y,L.z,L.w):O.set(L,ce,ue,de),Y.viewport(R.copy(O).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(W)},this.setScissor=function(L,ce,ue,de){L.isVector4?W.set(L.x,L.y,L.z,L.w):W.set(L,ce,ue,de),Y.scissor(I.copy(W).multiplyScalar(z).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(L){Y.setScissorTest(Z=L)},this.setOpaqueSort=function(L){B=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,ce=!0,ue=!0){let de=0;if(L){let le=!1;if(S!==null){let we=S.texture.format;le=we===Vc||we===Gc||we===Hc}if(le){let we=S.texture.type,Ie=we===ui||we===ls||we===cs||we===Or||we===Oc||we===Bc,Le=De.getClearColor(),Ue=De.getClearAlpha(),qe=Le.r,We=Le.g,ze=Le.b;Ie?(g[0]=qe,g[1]=We,g[2]=ze,g[3]=Ue,C.clearBufferuiv(C.COLOR,0,g)):(b[0]=qe,b[1]=We,b[2]=ze,b[3]=Ue,C.clearBufferiv(C.COLOR,0,b))}else de|=C.COLOR_BUFFER_BIT}ce&&(de|=C.DEPTH_BUFFER_BIT),ue&&(de|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),De.dispose(),ve.dispose(),Be.dispose(),q.dispose(),w.dispose(),Q.dispose(),J.dispose(),tt.dispose(),ne.dispose(),se.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",fu),pe.removeEventListener("sessionend",uu),ds.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=N.autoReset,ce=Ee.enabled,ue=Ee.autoUpdate,de=Ee.needsUpdate,le=Ee.type;Ce(),N.autoReset=L,Ee.enabled=ce,Ee.autoUpdate=ue,Ee.needsUpdate=de,Ee.type=le}function Ae(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Fe(L){let ce=L.target;ce.removeEventListener("dispose",Fe),nt(ce)}function nt(L){_t(L),q.remove(L)}function _t(L){let ce=q.get(L).programs;ce!==void 0&&(ce.forEach(function(ue){se.releaseProgram(ue)}),L.isShaderMaterial&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,ce,ue,de,le,we){ce===null&&(ce=ge);let Ie=le.isMesh&&le.matrixWorld.determinant()<0,Le=Dm(L,ce,ue,de,le);Y.setMaterial(de,Ie);let Ue=ue.index,qe=1;if(de.wireframe===!0){if(Ue=te.getWireframeAttribute(ue),Ue===void 0)return;qe=2}let We=ue.drawRange,ze=ue.attributes.position,st=We.start*qe,ct=(We.start+We.count)*qe;we!==null&&(st=Math.max(st,we.start*qe),ct=Math.min(ct,(we.start+we.count)*qe)),Ue!==null?(st=Math.max(st,0),ct=Math.min(ct,Ue.count)):ze!=null&&(st=Math.max(st,0),ct=Math.min(ct,ze.count));let It=ct-st;if(It<0||It===1/0)return;tt.setup(le,de,Le,ue,Ue);let wt,rt=Te;if(Ue!==null&&(wt=$.get(Ue),rt=Ge,rt.setIndex(wt)),le.isMesh)de.wireframe===!0?(Y.setLineWidth(de.wireframeLinewidth*me()),rt.setMode(C.LINES)):rt.setMode(C.TRIANGLES);else if(le.isLine){let He=de.linewidth;He===void 0&&(He=1),Y.setLineWidth(He*me()),le.isLineSegments?rt.setMode(C.LINES):le.isLineLoop?rt.setMode(C.LINE_LOOP):rt.setMode(C.LINE_STRIP)}else le.isPoints?rt.setMode(C.POINTS):le.isSprite&&rt.setMode(C.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),rt.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))rt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let He=le._multiDrawStarts,Gt=le._multiDrawCounts,lt=le._multiDrawCount,kn=Ue?$.get(Ue).bytesPerElement:1,tr=q.get(de).currentProgram.getUniforms();for(let bn=0;bn<lt;bn++)tr.setValue(C,"_gl_DrawID",bn),rt.render(He[bn]/kn,Gt[bn])}else if(le.isInstancedMesh)rt.renderInstances(st,It,le.count);else if(ue.isInstancedBufferGeometry){let He=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Gt=Math.min(ue.instanceCount,He);rt.renderInstances(st,It,Gt)}else rt.render(st,It)};function it(L,ce,ue){L.transparent===!0&&L.side===vt&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,ba(L,ce,ue),L.side=qn,L.needsUpdate=!0,ba(L,ce,ue),L.side=vt):ba(L,ce,ue)}this.compile=function(L,ce,ue=null){ue===null&&(ue=L),p=Be.get(ue),p.init(ce),y.push(p),ue.traverseVisible(function(le){le.isLight&&le.layers.test(ce.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),L!==ue&&L.traverseVisible(function(le){le.isLight&&le.layers.test(ce.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights();let de=new Set;return L.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let we=le.material;if(we)if(Array.isArray(we))for(let Ie=0;Ie<we.length;Ie++){let Le=we[Ie];it(Le,ue,le),de.add(Le)}else it(we,ue,le),de.add(we)}),p=y.pop(),de},this.compileAsync=function(L,ce,ue=null){let de=this.compile(L,ce,ue);return new Promise(le=>{function we(){if(de.forEach(function(Ie){q.get(Ie).currentProgram.isReady()&&de.delete(Ie)}),de.size===0){le(L);return}setTimeout(we,10)}X.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let an=null;function xi(L){an&&an(L)}function fu(){ds.stop()}function uu(){ds.start()}let ds=new Hp;ds.setAnimationLoop(xi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(L){an=L,pe.setAnimationLoop(L),L===null?ds.stop():ds.start()},pe.addEventListener("sessionstart",fu),pe.addEventListener("sessionend",uu),this.render=function(L,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(ce),ce=pe.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,ce,S),p=Be.get(L,y.length),p.init(ce),y.push(p),be.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),F.setFromProjectionMatrix(be),fe=this.localClippingEnabled,ee=_e.init(this.clippingPlanes,fe),m=ve.get(L,M.length),m.init(),M.push(m),pe.enabled===!0&&pe.isPresenting===!0){let we=x.xr.getDepthSensingMesh();we!==null&&kl(we,ce,-1/0,x.sortObjects)}kl(L,ce,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(B,j),ye=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ye&&De.addToRenderList(m,L),this.info.render.frame++,ee===!0&&_e.beginShadows();let ue=p.state.shadowsArray;Ee.render(ue,L,ce),ee===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=m.opaque,le=m.transmissive;if(p.setupLights(),ce.isArrayCamera){let we=ce.cameras;if(le.length>0)for(let Ie=0,Le=we.length;Ie<Le;Ie++){let Ue=we[Ie];pu(de,le,L,Ue)}ye&&De.render(L);for(let Ie=0,Le=we.length;Ie<Le;Ie++){let Ue=we[Ie];du(m,L,Ue,Ue.viewport)}}else le.length>0&&pu(de,le,L,ce),ye&&De.render(L),du(m,L,ce);S!==null&&A===0&&(P.updateMultisampleRenderTarget(S),P.updateRenderTargetMipmap(S)),L.isScene===!0&&L.onAfterRender(x,L,ce),tt.resetDefaultState(),_=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],ee===!0&&_e.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function kl(L,ce,ue,de){if(L.visible===!1)return;if(L.layers.test(ce.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ce);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||F.intersectsSprite(L)){de&&ie.setFromMatrixPosition(L.matrixWorld).applyMatrix4(be);let Ie=J.update(L),Le=L.material;Le.visible&&m.push(L,Ie,Le,ue,ie.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||F.intersectsObject(L))){let Ie=J.update(L),Le=L.material;if(de&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ie.copy(L.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ie.copy(Ie.boundingSphere.center)),ie.applyMatrix4(L.matrixWorld).applyMatrix4(be)),Array.isArray(Le)){let Ue=Ie.groups;for(let qe=0,We=Ue.length;qe<We;qe++){let ze=Ue[qe],st=Le[ze.materialIndex];st&&st.visible&&m.push(L,Ie,st,ue,ie.z,ze)}}else Le.visible&&m.push(L,Ie,Le,ue,ie.z,null)}}let we=L.children;for(let Ie=0,Le=we.length;Ie<Le;Ie++)kl(we[Ie],ce,ue,de)}function du(L,ce,ue,de){let le=L.opaque,we=L.transmissive,Ie=L.transparent;p.setupLightsView(ue),ee===!0&&_e.setGlobalState(x.clippingPlanes,ue),de&&Y.viewport(R.copy(de)),le.length>0&&ga(le,ce,ue),we.length>0&&ga(we,ce,ue),Ie.length>0&&ga(Ie,ce,ue),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function pu(L,ce,ue,de){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new Ln(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?kr:ui,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let we=p.state.transmissionRenderTarget[de.id],Ie=de.viewport||R;we.setSize(Ie.z*x.transmissionResolutionScale,Ie.w*x.transmissionResolutionScale);let Le=x.getRenderTarget();x.setRenderTarget(we),x.getClearColor(G),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),ye&&De.render(ue);let Ue=x.toneMapping;x.toneMapping=Oi;let qe=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),ee===!0&&_e.setGlobalState(x.clippingPlanes,de),ga(L,ue,de),P.updateMultisampleRenderTarget(we),P.updateRenderTargetMipmap(we),X.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ze=0,st=ce.length;ze<st;ze++){let ct=ce[ze],It=ct.object,wt=ct.geometry,rt=ct.material,He=ct.group;if(rt.side===vt&&It.layers.test(de.layers)){let Gt=rt.side;rt.side=on,rt.needsUpdate=!0,mu(It,ue,de,wt,rt,He),rt.side=Gt,rt.needsUpdate=!0,We=!0}}We===!0&&(P.updateMultisampleRenderTarget(we),P.updateRenderTargetMipmap(we))}x.setRenderTarget(Le),x.setClearColor(G,V),qe!==void 0&&(de.viewport=qe),x.toneMapping=Ue}function ga(L,ce,ue){let de=ce.isScene===!0?ce.overrideMaterial:null;for(let le=0,we=L.length;le<we;le++){let Ie=L[le],Le=Ie.object,Ue=Ie.geometry,qe=Ie.group,We=Ie.material;We.allowOverride===!0&&de!==null&&(We=de),Le.layers.test(ue.layers)&&mu(Le,ce,ue,Ue,We,qe)}}function mu(L,ce,ue,de,le,we){L.onBeforeRender(x,ce,ue,de,le,we),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(x,ce,ue,de,L,we),le.transparent===!0&&le.side===vt&&le.forceSinglePass===!1?(le.side=on,le.needsUpdate=!0,x.renderBufferDirect(ue,ce,de,le,L,we),le.side=qn,le.needsUpdate=!0,x.renderBufferDirect(ue,ce,de,le,L,we),le.side=vt):x.renderBufferDirect(ue,ce,de,le,L,we),L.onAfterRender(x,ce,ue,de,le,we)}function ba(L,ce,ue){ce.isScene!==!0&&(ce=ge);let de=q.get(L),le=p.state.lights,we=p.state.shadowsArray,Ie=le.state.version,Le=se.getParameters(L,le.state,we,ce,ue),Ue=se.getProgramCacheKey(Le),qe=de.programs;de.environment=L.isMeshStandardMaterial?ce.environment:null,de.fog=ce.fog,de.envMap=(L.isMeshStandardMaterial?Q:w).get(L.envMap||de.environment),de.envMapRotation=de.environment!==null&&L.envMap===null?ce.environmentRotation:L.envMapRotation,qe===void 0&&(L.addEventListener("dispose",Fe),qe=new Map,de.programs=qe);let We=qe.get(Ue);if(We!==void 0){if(de.currentProgram===We&&de.lightsStateVersion===Ie)return bu(L,Le),We}else Le.uniforms=se.getUniforms(L),L.onBeforeCompile(Le,x),We=se.acquireProgram(Le,Ue),qe.set(Ue,We),de.uniforms=Le.uniforms;let ze=de.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ze.clippingPlanes=_e.uniform),bu(L,Le),de.needsLights=Fm(L),de.lightsStateVersion=Ie,de.needsLights&&(ze.ambientLightColor.value=le.state.ambient,ze.lightProbe.value=le.state.probe,ze.directionalLights.value=le.state.directional,ze.directionalLightShadows.value=le.state.directionalShadow,ze.spotLights.value=le.state.spot,ze.spotLightShadows.value=le.state.spotShadow,ze.rectAreaLights.value=le.state.rectArea,ze.ltc_1.value=le.state.rectAreaLTC1,ze.ltc_2.value=le.state.rectAreaLTC2,ze.pointLights.value=le.state.point,ze.pointLightShadows.value=le.state.pointShadow,ze.hemisphereLights.value=le.state.hemi,ze.directionalShadowMap.value=le.state.directionalShadowMap,ze.directionalShadowMatrix.value=le.state.directionalShadowMatrix,ze.spotShadowMap.value=le.state.spotShadowMap,ze.spotLightMatrix.value=le.state.spotLightMatrix,ze.spotLightMap.value=le.state.spotLightMap,ze.pointShadowMap.value=le.state.pointShadowMap,ze.pointShadowMatrix.value=le.state.pointShadowMatrix),de.currentProgram=We,de.uniformsList=null,We}function gu(L){if(L.uniformsList===null){let ce=L.currentProgram.getUniforms();L.uniformsList=Vr.seqWithValue(ce.seq,L.uniforms)}return L.uniformsList}function bu(L,ce){let ue=q.get(L);ue.outputColorSpace=ce.outputColorSpace,ue.batching=ce.batching,ue.batchingColor=ce.batchingColor,ue.instancing=ce.instancing,ue.instancingColor=ce.instancingColor,ue.instancingMorph=ce.instancingMorph,ue.skinning=ce.skinning,ue.morphTargets=ce.morphTargets,ue.morphNormals=ce.morphNormals,ue.morphColors=ce.morphColors,ue.morphTargetsCount=ce.morphTargetsCount,ue.numClippingPlanes=ce.numClippingPlanes,ue.numIntersection=ce.numClipIntersection,ue.vertexAlphas=ce.vertexAlphas,ue.vertexTangents=ce.vertexTangents,ue.toneMapping=ce.toneMapping}function Dm(L,ce,ue,de,le){ce.isScene!==!0&&(ce=ge),P.resetTextureUnits();let we=ce.fog,Ie=de.isMeshStandardMaterial?ce.environment:null,Le=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Wt,Ue=(de.isMeshStandardMaterial?Q:w).get(de.envMap||Ie),qe=de.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,We=!!ue.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),ze=!!ue.morphAttributes.position,st=!!ue.morphAttributes.normal,ct=!!ue.morphAttributes.color,It=Oi;de.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(It=x.toneMapping);let wt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,rt=wt!==void 0?wt.length:0,He=q.get(de),Gt=p.state.lights;if(ee===!0&&(fe===!0||L!==v)){let Jt=L===v&&de.id===_;_e.setState(de,L,Jt)}let lt=!1;de.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Gt.state.version||He.outputColorSpace!==Le||le.isBatchedMesh&&He.batching===!1||!le.isBatchedMesh&&He.batching===!0||le.isBatchedMesh&&He.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&He.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&He.instancing===!1||!le.isInstancedMesh&&He.instancing===!0||le.isSkinnedMesh&&He.skinning===!1||!le.isSkinnedMesh&&He.skinning===!0||le.isInstancedMesh&&He.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&He.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&He.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&He.instancingMorph===!1&&le.morphTexture!==null||He.envMap!==Ue||de.fog===!0&&He.fog!==we||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==_e.numPlanes||He.numIntersection!==_e.numIntersection)||He.vertexAlphas!==qe||He.vertexTangents!==We||He.morphTargets!==ze||He.morphNormals!==st||He.morphColors!==ct||He.toneMapping!==It||He.morphTargetsCount!==rt)&&(lt=!0):(lt=!0,He.__version=de.version);let kn=He.currentProgram;lt===!0&&(kn=ba(de,ce,le));let tr=!1,bn=!1,Zr=!1,yt=kn.getUniforms(),Tn=He.uniforms;if(Y.useProgram(kn.program)&&(tr=!0,bn=!0,Zr=!0),de.id!==_&&(_=de.id,bn=!0),tr||v!==L){Y.buffers.depth.getReversed()?(he.copy(L.projectionMatrix),cp(he),lp(he),yt.setValue(C,"projectionMatrix",he)):yt.setValue(C,"projectionMatrix",L.projectionMatrix),yt.setValue(C,"viewMatrix",L.matrixWorldInverse);let cn=yt.map.cameraPosition;cn!==void 0&&cn.setValue(C,oe.setFromMatrixPosition(L.matrixWorld)),D.logarithmicDepthBuffer&&yt.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&yt.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,bn=!0,Zr=!0)}if(le.isSkinnedMesh){yt.setOptional(C,le,"bindMatrix"),yt.setOptional(C,le,"bindMatrixInverse");let Jt=le.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),yt.setValue(C,"boneTexture",Jt.boneTexture,P))}le.isBatchedMesh&&(yt.setOptional(C,le,"batchingTexture"),yt.setValue(C,"batchingTexture",le._matricesTexture,P),yt.setOptional(C,le,"batchingIdTexture"),yt.setValue(C,"batchingIdTexture",le._indirectTexture,P),yt.setOptional(C,le,"batchingColorTexture"),le._colorsTexture!==null&&yt.setValue(C,"batchingColorTexture",le._colorsTexture,P));let An=ue.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&ke.update(le,ue,kn),(bn||He.receiveShadow!==le.receiveShadow)&&(He.receiveShadow=le.receiveShadow,yt.setValue(C,"receiveShadow",le.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Tn.envMap.value=Ue,Tn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&ce.environment!==null&&(Tn.envMapIntensity.value=ce.environmentIntensity),bn&&(yt.setValue(C,"toneMappingExposure",x.toneMappingExposure),He.needsLights&&Um(Tn,Zr),we&&de.fog===!0&&re.refreshFogUniforms(Tn,we),re.refreshMaterialUniforms(Tn,de,z,K,p.state.transmissionRenderTarget[L.id]),Vr.upload(C,gu(He),Tn,P)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Vr.upload(C,gu(He),Tn,P),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&yt.setValue(C,"center",le.center),yt.setValue(C,"modelViewMatrix",le.modelViewMatrix),yt.setValue(C,"normalMatrix",le.normalMatrix),yt.setValue(C,"modelMatrix",le.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let Jt=de.uniformsGroups;for(let cn=0,Ol=Jt.length;cn<Ol;cn++){let ps=Jt[cn];ne.update(ps,kn),ne.bind(ps,kn)}}return kn}function Um(L,ce){L.ambientLightColor.needsUpdate=ce,L.lightProbe.needsUpdate=ce,L.directionalLights.needsUpdate=ce,L.directionalLightShadows.needsUpdate=ce,L.pointLights.needsUpdate=ce,L.pointLightShadows.needsUpdate=ce,L.spotLights.needsUpdate=ce,L.spotLightShadows.needsUpdate=ce,L.rectAreaLights.needsUpdate=ce,L.hemisphereLights.needsUpdate=ce}function Fm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(L,ce,ue){let de=q.get(L);de.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),q.get(L.texture).__webglTexture=ce,q.get(L.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:ue,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ce){let ue=q.get(L);ue.__webglFramebuffer=ce,ue.__useDefaultFramebuffer=ce===void 0};let Nm=C.createFramebuffer();this.setRenderTarget=function(L,ce=0,ue=0){S=L,E=ce,A=ue;let de=!0,le=null,we=!1,Ie=!1;if(L){let Ue=q.get(L);if(Ue.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(C.FRAMEBUFFER,null),de=!1;else if(Ue.__webglFramebuffer===void 0)P.setupRenderTarget(L);else if(Ue.__hasExternalTextures)P.rebindTextures(L,q.get(L.texture).__webglTexture,q.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ze=L.depthTexture;if(Ue.__boundDepthTexture!==ze){if(ze!==null&&q.has(ze)&&(L.width!==ze.image.width||L.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(L)}}let qe=L.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ie=!0);let We=q.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(We[ce])?le=We[ce][ue]:le=We[ce],we=!0):L.samples>0&&P.useMultisampledRTT(L)===!1?le=q.get(L).__webglMultisampledFramebuffer:Array.isArray(We)?le=We[ue]:le=We,R.copy(L.viewport),I.copy(L.scissor),U=L.scissorTest}else R.copy(O).multiplyScalar(z).floor(),I.copy(W).multiplyScalar(z).floor(),U=Z;if(ue!==0&&(le=Nm),Y.bindFramebuffer(C.FRAMEBUFFER,le)&&de&&Y.drawBuffers(L,le),Y.viewport(R),Y.scissor(I),Y.setScissorTest(U),we){let Ue=q.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue.__webglTexture,ue)}else if(Ie){let Ue=q.get(L.texture),qe=ce;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.__webglTexture,ue,qe)}else if(L!==null&&ue!==0){let Ue=q.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ue.__webglTexture,ue)}_=-1},this.readRenderTargetPixels=function(L,ce,ue,de,le,we,Ie){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Le){Y.bindFramebuffer(C.FRAMEBUFFER,Le);try{let Ue=L.texture,qe=Ue.format,We=Ue.type;if(!D.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=L.width-de&&ue>=0&&ue<=L.height-le&&C.readPixels(ce,ue,de,le,Ne.convert(qe),Ne.convert(We),we)}finally{let Ue=S!==null?q.get(S).__webglFramebuffer:null;Y.bindFramebuffer(C.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(L,ce,ue,de,le,we,Ie){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ie!==void 0&&(Le=Le[Ie]),Le)if(ce>=0&&ce<=L.width-de&&ue>=0&&ue<=L.height-le){Y.bindFramebuffer(C.FRAMEBUFFER,Le);let Ue=L.texture,qe=Ue.format,We=Ue.type;if(!D.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.bufferData(C.PIXEL_PACK_BUFFER,we.byteLength,C.STREAM_READ),C.readPixels(ce,ue,de,le,Ne.convert(qe),Ne.convert(We),0);let st=S!==null?q.get(S).__webglFramebuffer:null;Y.bindFramebuffer(C.FRAMEBUFFER,st);let ct=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await ap(C,ct,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,we),C.deleteBuffer(ze),C.deleteSync(ct),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,ce=null,ue=0){let de=Math.pow(2,-ue),le=Math.floor(L.image.width*de),we=Math.floor(L.image.height*de),Ie=ce!==null?ce.x:0,Le=ce!==null?ce.y:0;P.setTexture2D(L,0),C.copyTexSubImage2D(C.TEXTURE_2D,ue,0,0,Ie,Le,le,we),Y.unbindTexture()};let km=C.createFramebuffer(),Om=C.createFramebuffer();this.copyTextureToTexture=function(L,ce,ue=null,de=null,le=0,we=null){we===null&&(le!==0?(ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=le,le=0):we=0);let Ie,Le,Ue,qe,We,ze,st,ct,It,wt=L.isCompressedTexture?L.mipmaps[we]:L.image;if(ue!==null)Ie=ue.max.x-ue.min.x,Le=ue.max.y-ue.min.y,Ue=ue.isBox3?ue.max.z-ue.min.z:1,qe=ue.min.x,We=ue.min.y,ze=ue.isBox3?ue.min.z:0;else{let An=Math.pow(2,-le);Ie=Math.floor(wt.width*An),Le=Math.floor(wt.height*An),L.isDataArrayTexture?Ue=wt.depth:L.isData3DTexture?Ue=Math.floor(wt.depth*An):Ue=1,qe=0,We=0,ze=0}de!==null?(st=de.x,ct=de.y,It=de.z):(st=0,ct=0,It=0);let rt=Ne.convert(ce.format),He=Ne.convert(ce.type),Gt;ce.isData3DTexture?(P.setTexture3D(ce,0),Gt=C.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(P.setTexture2DArray(ce,0),Gt=C.TEXTURE_2D_ARRAY):(P.setTexture2D(ce,0),Gt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,ce.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,ce.unpackAlignment);let lt=C.getParameter(C.UNPACK_ROW_LENGTH),kn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),tr=C.getParameter(C.UNPACK_SKIP_PIXELS),bn=C.getParameter(C.UNPACK_SKIP_ROWS),Zr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,wt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qe),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);let yt=L.isDataArrayTexture||L.isData3DTexture,Tn=ce.isDataArrayTexture||ce.isData3DTexture;if(L.isDepthTexture){let An=q.get(L),Jt=q.get(ce),cn=q.get(An.__renderTarget),Ol=q.get(Jt.__renderTarget);Y.bindFramebuffer(C.READ_FRAMEBUFFER,cn.__webglFramebuffer),Y.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ol.__webglFramebuffer);for(let ps=0;ps<Ue;ps++)yt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(L).__webglTexture,le,ze+ps),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(ce).__webglTexture,we,It+ps)),C.blitFramebuffer(qe,We,Ie,Le,st,ct,Ie,Le,C.DEPTH_BUFFER_BIT,C.NEAREST);Y.bindFramebuffer(C.READ_FRAMEBUFFER,null),Y.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(le!==0||L.isRenderTargetTexture||q.has(L)){let An=q.get(L),Jt=q.get(ce);Y.bindFramebuffer(C.READ_FRAMEBUFFER,km),Y.bindFramebuffer(C.DRAW_FRAMEBUFFER,Om);for(let cn=0;cn<Ue;cn++)yt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,An.__webglTexture,le,ze+cn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,An.__webglTexture,le),Tn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Jt.__webglTexture,we,It+cn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Jt.__webglTexture,we),le!==0?C.blitFramebuffer(qe,We,Ie,Le,st,ct,Ie,Le,C.COLOR_BUFFER_BIT,C.NEAREST):Tn?C.copyTexSubImage3D(Gt,we,st,ct,It+cn,qe,We,Ie,Le):C.copyTexSubImage2D(Gt,we,st,ct,qe,We,Ie,Le);Y.bindFramebuffer(C.READ_FRAMEBUFFER,null),Y.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Tn?L.isDataTexture||L.isData3DTexture?C.texSubImage3D(Gt,we,st,ct,It,Ie,Le,Ue,rt,He,wt.data):ce.isCompressedArrayTexture?C.compressedTexSubImage3D(Gt,we,st,ct,It,Ie,Le,Ue,rt,wt.data):C.texSubImage3D(Gt,we,st,ct,It,Ie,Le,Ue,rt,He,wt):L.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,we,st,ct,Ie,Le,rt,He,wt.data):L.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,we,st,ct,wt.width,wt.height,rt,wt.data):C.texSubImage2D(C.TEXTURE_2D,we,st,ct,Ie,Le,rt,He,wt);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,kn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,tr),C.pixelStorei(C.UNPACK_SKIP_ROWS,bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Zr),we===0&&ce.generateMipmaps&&C.generateMipmap(Gt),Y.unbindTexture()},this.copyTextureToTexture3D=function(L,ce,ue=null,de=null,le=0){return ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,ce,ue,de,le)},this.initRenderTarget=function(L){q.get(L).__webglFramebuffer===void 0&&P.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),Y.unbindTexture()},this.resetState=function(){E=0,A=0,S=null,Y.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};function Xp(i,e,t){let n={value:0},s={value:1},r={value:8.5},o={time:n,intensity:s,focus:r,px:{value:1}},a=new mt;i.add(a);let l=new gt({transparent:!0,side:vt,forceSinglePass:!0,depthWrite:!1,uniforms:o,vertexShader:`
   varying vec2 lane;
   varying float z;
   attribute vec3 tint; varying vec3 hue;
   void main(){
    lane=uv;hue=tint;
    vec4 p=modelViewMatrix*vec4(position,1.);
    z=-p.z;gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   uniform float time,intensity;
   varying vec2 lane;
   varying vec3 hue;
   varying float z;
   void main(){
    float x=abs(lane.x);
    float rim=1.-smoothstep(.003,.008+fwidth(x),abs(x-.965));
    float dist=abs(fract(lane.y)-.5);
    float seam=1.-smoothstep(.001,.016+fwidth(lane.y),dist);
    float glaze=pow(.5+.5*cos(lane.y*.83+lane.x*2.7-time*1.23),3.);
    float edge=pow(x,6.);
    float path=smoothstep(1.45,4.25,z)*(1.-smoothstep(6.5,18.,z));
    float alpha=.086+.091*glaze+.13*edge+.14*seam+.49*rim;
    vec3 base=mix(vec3(.011,.022,.06),hue,.13+.31*glaze);
    gl_FragColor=vec4(mix(base,mix(hue,vec3(1.,.76,.31),.74),.72*seam+.9*rim),
     intensity*alpha*path);
    #include <colorspace_fragment>
   }`}),c=new gt({uniforms:o,transparent:!0,depthWrite:!1,blending:yn,vertexShader:`
   attribute vec3 tint;
   attribute vec2 lamp;
   varying vec3 hue;
   varying float z,blur,light;
   uniform float time,px,focus;
   void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    z=-eye.z;
    float size=lamp.x;
    float twinkle=.63+.37*sin(lamp.y+time*1.9);
    eye.y+=size*.14*sin(lamp.y*.6+time);
    blur=min(1.,2.8*abs(1./max(z,.4)-1./focus));
    light=twinkle*smoothstep(.68,2.75,z)*(1.-smoothstep(7.,20.,z));
    gl_PointSize=clamp(px*(size/max(z,.4)+.052*blur),1.,180.);
    gl_Position=projectionMatrix*eye;
    hue=tint;
   }`,fragmentShader:`
   varying vec3 hue;
   varying float z,blur,light;
   uniform float intensity;
   void main(){
    float r=length(2.*gl_PointCoord-1.);
    float core=1.-smoothstep(.08+.31*blur,.155+.46*blur,r);
    float glow=pow(max(0.,1.-r),3.);
    float a=(.87*core+.81*glow)*light*(1.-blur*.54);
    gl_FragColor=vec4(mix(hue,vec3(1.,.96,.74),core*.7),a*intensity);
    #include <colorspace_fragment>
   }`}),h=new Xe(new Ze,l),f=new Yn(new Ze,c);h.renderOrder=-18,f.renderOrder=-17,a.add(h,f);function u(g,b,m){let p=[],M=[],y=[],x=[],T=[],E=[],A=[],S=new H,_=new H(0,1,0),v=13*24,R=0,I=null,U=2.18*b*Math.min(1.78,g);for(let V=0;V<=v;V++){let k=V/24,K=e(k);I&&(R+=K.distanceTo(I)),I=K,S.crossVectors(e(k+.02).sub(e(k-.02)),_).normalize();let z=Math.sin(k*2.15)*.1,B=Math.min(t.length-1,k),j=t[Math.floor(B)].clone().lerp(t[Math.ceil(B)],B%1),O=j.clone().lerp(new Se(16760150),.76),W=K.clone();W.y-=2.28*b;for(let Z of[-1,1]){let F=W.clone().addScaledVector(S,Z*U);F.y+=Z*z,p.push(...F.toArray()),M.push(Z,R/.86),y.push(...j.toArray());let ee=V%6===0;if(F.y+=ee?.46:.08,T.push(...F.toArray()),E.push(...O.toArray()),A.push(ee?.43:.106,R*1.02+Z),ee)for(let fe=1;fe<7;fe++)F.y-=.063,T.push(...F.toArray()),E.push(...O.toArray()),A.push(.053,Z+V*.17)}V&&x.push(2*V-2,2*V-1,2*V,2*V,2*V-1,2*V+1)}for(let V of[h,f])V.geometry.dispose(),V.geometry=new Ze;let G=(V,k=3)=>new Oe(V,k);h.geometry.setAttribute("position",G(p)),h.geometry.setAttribute("tint",G(y)),h.geometry.setAttribute("uv",G(M,2)),h.geometry.setIndex(x),f.geometry.setAttribute("position",G(T)),f.geometry.setAttribute("tint",G(E)),f.geometry.setAttribute("lamp",G(A,2)),o.px.value=m/b}function d(g,b,m,p){r.value=p.focus,n.value=g,s.value=(.69+.49*b)*(1-Et.smoothstep(m,0,.25)),a.visible=s.value>.002}return{fit:u,tick:d}}var{sin:Ft,cos:un,PI:Ks,abs:wl,min:jp,max:Sl,pow:Jv}=Math,zi=Ks*2,$v=new H(0,1,0),wn=[-1,1],e_=[[1589335,927032,14853194,16760929,4427150],[2570103,1514064,16759120,16772012,9599213],[1410988,1390434,7658462,8912895,3389404],[6578576,3421788,15576919,16756556,5402570],[2450522,1326915,15839570,16768915,4426980],[9780273,5318199,15245912,16760155,11983103],[6243131,3157300,14393666,15138667,6205011],[11290464,3747158,16761449,16771727,4559779],[7817058,4011095,14261603,16768187,11499247],[9713966,4860198,16299089,16756821,12984888],[15042443,9516361,16434024,16772267,15880292]];function aa(){let i=[],e=[],t=[],n=[],s=new H,r=new Ve,o=new Ye,a=new Se;function l(u,d,g,b,m,p,M,y,x){let T=i.length/3,E=u.attributes.position,A=u.attributes.normal;r.makeRotationFromQuaternion(x),r.scale(s.set(m,p,M)),r.setPosition(d,g,b),o.getNormalMatrix(r),a.set(y);for(let _=0;_<E.count;_++)s.fromBufferAttribute(E,_).applyMatrix4(r),i.push(s.x,s.y,s.z),s.fromBufferAttribute(A,_).applyNormalMatrix(o),e.push(s.x,s.y,s.z),t.push(a.r,a.g,a.b);let S=u.index?u.index.count:E.count;for(let _=0;_<S;_++)n.push(T+(u.index?u.index.getX(_):_))}function c(u,d,g,b,m){let p=i.length/3,M=new H().fromArray(d).sub(s.fromArray(u));M.cross(s.fromArray(b).sub(new H().fromArray(u))).normalize(),a.set(m);for(let y of[u,d,g,b])i.push(...y),e.push(M.x,M.y,M.z),t.push(a.r,a.g,a.b);n.push(p,p+1,p+2,p,p+2,p+3)}function h(u,d,g,b,m,p,M,y=!1){let x=i.length/3;a.set(M);for(let T=0;T<=b;T++){let E=d+(g-d)*T/b,[A,S,_]=u(E),v=u(Sl(0,E-4e-4)),R=u(jp(1,E+4e-4)),I=R[0]-v[0],U=R[1]-v[1],G=1/(Math.hypot(I,U)||1);for(let V=0;V<8;V++){let k=(V+(y?0:.5))*Ks/4,K=Ft(k),z=un(k),B=y?K:Math.sign(K)*(wl(K)>.7?1:.77),j=y?z:Math.sign(z)*(wl(z)>.7?1:.77);if(i.push(A-U*G*B*m,S+I*G*B*m,_+j*p),s.set(-U*G*K,I*G*K,z).normalize(),e.push(s.x,s.y,s.z),t.push(a.r,a.g,a.b),T===b)continue;let O=x+8*T+V,W=x+8*T+(V+1)%8;n.push(O,O+8,W,W,O+8,W+8)}}for(let T=1;T<7;T++){let E=x+b*8;n.push(x,x+T,x+T+1,E,E+T+1,E+T)}}function f(u,d){if(!n.length)return;let g=new Ze;for(let[b,m]of[["position",i],["normal",e],["color",t]])g.setAttribute(b,new Oe(m,3));g.setIndex(n),u.add(new Xe(g,d))}return{part:l,pane:c,sweep:h,finish:f}}function Yp(i,e,t){if(!e.length)return;let n=new Ze,s=[],r=[],o=[],a=[],l=new Se;for(let[h,f,u,d,g]of e){let b=s.length/3;l.set(g);for(let[m,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(h,f,u),r.push(m*d,p*d,d),o.push(l.r,l.g,l.b);a.push(b,b+1,b+2,b,b+2,b+3)}n.setAttribute("position",new Oe(s,3)),n.setAttribute("corner",new Oe(r,3)),n.setAttribute("tint",new Oe(o,3)),n.setIndex(a);let c=new gt({uniforms:{uTime:t},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 corner,tint;
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vPulse;
      uniform float uTime;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        vUv=corner.xy/corner.z;
        vTint=tint;
        vPulse=.92+.08*sin(uTime*2.75+position.x*42.+position.y*39.);
        p.xy+=corner.xy*length(modelViewMatrix[0].xyz)*vPulse;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vTint;
      varying float vPulse;
      void main(){
        float d=dot(vUv,vUv);
        float a=(.43*exp(-6.*d)+.46*exp(-30.*d))*vPulse;
        gl_FragColor=vec4(vTint,a);
        #include <colorspace_fragment>
      }`});i.add(new Xe(n,c))}function Sf(i,e){let t=new mt;t.name="arch-"+i;let[n,s,r,o,a]=e_[i-1],l=e,c=jp(1.05,l),h=14938623,f=16771778,u={value:0},d=[],g=aa(),b=271*i+51,m=()=>((b=Math.imul(b,1664525)+1013904223|0)>>>0)/4294967296,p=new ii,M=new oi(1,8,5),y=new oi(1,6,3),x=new os(1,1,1,8),T=new os(.36,1,1,8),E=new Vo(1,0),A=new Bt,S=new H,_=new zt,v=new Qt({vertexColors:!0,shininess:30,specular:4274732}),R=new Ut({vertexColors:!0}),I=aa(),U=aa(),G=[];function V(C,ae,X,D,Y,N,q,P,w=0,Q=0,$=0,te=!1){A.setFromEuler(_.set(Q,$,w)),(te?U:I).part(C,ae,X,D,Y,N,q,P,A)}function k(C,ae,X,D,Y=!1,N=!1){let[q,P,w]=C;S.set(ae[0]-q,ae[1]-P,ae[2]-w);let Q=S.length();Q<1e-5||(A.setFromUnitVectors($v,S.normalize()),(N?U:I).part(Y?p:x,(q+ae[0])/2,(P+ae[1])/2,(w+ae[2])/2,Y?X*2:X,Q,Y?X*2:X,D,A))}let K=(C,ae,X,D,Y,N=!1)=>V(M,C,ae,X,D,D,D,Y,0,0,0,N);function z(C,ae,X,D,Y=o,N=4.6){K(C,ae,X,D,16773829,!0),G.push([C,ae,X+D*1.03,D*N,Y])}function B(C,ae,X,D,Y=.095){let N=[I,U,G],q=new mt;q.position.set(C,ae,X),t.add(q),I=aa(),U=aa(),G=[],D(),I.finish(q,v),U.finish(q,R),Yp(q,G,u),d.push({g:q,phase:m()*zi,rate:1.1+.58*m(),amplitude:Y}),[I,U,G]=N}function j(C,ae,X,D){V(T,C,ae+D*.8,X,D*.59,D*.38,D*.59,r),V(x,C,ae,X,D*.45,D*1.17,D*.45,16771233,0,0,0,!0);for(let Y of wn)V(x,C+Y*D*.425,ae,X,D*.04,D*1.22,D*.04,s);for(let Y of wn)V(x,C,ae+Y*D*.59,X,D*.51,D*.1,D*.51,s);K(C,ae-.8*D,X,.135*D,r),G.push([C,ae,X+D*.48,D*1.85,o])}function O(C,ae,X,D){for(let Y=0;Y<5;Y++){let N=zi*Y/5;V(T,C-D*.56*Ft(N),ae+D*.56*un(N),X,.32*D,.9*D,.14*D,r,N)}z(C,ae,X,.39*D,o,6.5)}function W(C,ae,X,D,Y,N){V(y,C,ae,X,D*.39,D,D*.21,N,Y,m()*.74-.28,m()*.8-.4)}function Z(C,ae,X,D,Y=i){let N=Y===7?[2319432,5613392,7912013]:[2447181,1800029,5150825];for(let q=0;q<8;q++){let P=zi*(q+m()*.3)/8;W(C-Ft(P)*D*.66,ae+un(P)*D*.63,X+m()*.012*D/.025,(.59+.47*m())*D,P,N[q%3])}if(Y===5)for(let q=0;q<13;q++){let P=q*2.4,w=D*.155*Math.sqrt(q);V(E,C+un(P)*w,ae+Ft(P)*w,X+D*(.98-.028*q),D*.27,D*.28,D*.22,[2654924,7378669,9556222][q%3])}else if(Y===10||Y===11)for(let q=0;q<3;q++)K(C+D*.38*un(zi*q/3),ae+D*.32*Ft(zi*q/3),X+D*.56,D*.31,14823991);else if(Y===7){for(let q=0;q<4;q++){let P=zi*q/4+.44;for(let w of wn){let Q=P+w*.24;V(y,C-Ft(Q)*D*.51,ae+un(Q)*D*.51,X+D*.55,D*.25,D*.47,D*.09,q%2?9162313:5356392,Q)}}K(C,ae,X+D*.58,D*.12,o,!0)}}let F=i===7||i===9,ee=i===6||i===8||i===10||i===11,fe=i===4,he=i===2||i===3;function be(C,ae){let X=1+Sl(0,-C)*.63,D=.426*l*X,Y=i===6?.416:i===10||i===11?.369:i===9?.375:i===4?.267:i===3?.224:i===7?.26:.245,N=i===4?.437:i===10?.445:i===6?.37:i===9?.393:i===11?.381:.391;function q(w,Q=0,$=0){let te=w*2-1,J=i===6||i>=9?te:Ft(te*Ks/2),se=i===6||i===11?1-J*J:i===10?1-wl(J):Jv(Sl(0,1-J*J),.255);return fe&&(se*=1-.27*wl(J)),F&&(se+=.032*Ft(w*Ks*6+ae)),[D*J,X*(Y+(N-Y)*se)+Q,C+$]}let P=c*(fe?.039:F?.031:he?.019:.025)*(ae?.7:1);return{z:C,w:D,scale:X,r:P,point:q,foot:-1.15*X,top:q(0)[1]}}let oe=[be(.054,0),be(-.153,1),be(-.357,2)],ie=oe[0];for(let C=0;C<oe.length;C++){let{point:ae,w:X,z:D,foot:Y,top:N,r:q}=oe[C],P=C?28:48,w=C?.018:.031,Q=($,te,J,se,re=!0,ve=!1)=>{(ve?U:I).sweep(Be=>ae(Be,$,te),0,1,P,J,J,se,re)};if(fe){let $=C?17:25;I.sweep(ae,0,1,P,q*.91,w*.95,s);for(let te=0;te<$;te++){let J=te===($-1)/2;I.sweep(ae,(te+.024)/$,(te+.976)/$,3,q*(J?1.32:1),w+(J?.014:.002),J?r:[6908318,8485279,6448784][te%3])}}else i===6?(Q(0,0,.0045*c,s),Q(.03,-.006,.002*c,r)):I.sweep(ae,0,1,P,q,w,n,F||he);i===6||F||(Q(-q*.78,w,.0028*c,r),C||(Q(q*.78,w,.0028*c,r),Q(-q*.66,w+.002,.00135*c,o,!0,!0)));for(let $ of wn){let te=$*X;if(fe){let J=C?13:18,se=(N-Y)/J;V(p,te,(N+Y)*.5,D,1.96*q,N-Y,w*1.86,s);for(let re=0;re<J;re++)V(p,te,Y+(re+.5)*se,D,q*(2+m()*.22),se-.003,2*w+.012,[5855366,7302289,7365778][(C+re)%3])}else if(F){let J=[te,Y,D];for(let se=1;se<=13;se++){let re=[te+Ft(se*.9+C)*.012*c,Y+(N-Y)*se/13,D+un(se)*.009];k(J,re,q*(1.19-.016*se),n),V(y,...re,q*1.06,q*1.2,q*1.05,n),J=re}}else{let J=i===6||i===8||i===10||i===11;k([te,Y,D],[te,N+.008,D],q,n,J);for(let se of wn){let re=te+se*q*.72,ve=D+q*(J?1.02:.74);k([re,Y,ve],[re,N,ve],.0024*c,i===3?o:r,!1,i===3)}}if(!F)for(let J of[N-.01,-.31,-.41,-.71]){let se=fe||ee?p:x,re=q*(se===p?2.55:1.35);V(se,te,J,D,re,q*1.21,se===p?w*2.42:w*1.2,s),V(se,te,J+q*.49,D,re*1.04,.008*c,se===p?w*2.52:w*1.26,r)}if(!C&&[1,4,5,6,10,11].includes(i)){let J=i===4?.096:.151,se=.047*c;k([te,J+se,D],[te,J+se,.108],.005*c,r),B(te,J+se,.108,()=>{k([0,0,0],[0,-se,0],.0023*c,r),j(0,-se,0,.034*c)},.075)}if(i===6&&(V(M,te,N+.014*c,D,.04*c,.013*c,.033*c,h),V(M,te,-.294,D,.037*c,.012*c,.031*c,h),!C))for(let J=0;J<12;J++){let se=J*1.7;W(te+.025*c*Ft(se),-.25+.021*J,D+.03*c,.025*c,Ft(se),J%2?2516311:5083756),J%3===0&&z(te+.025*c*Ft(se),-.249+.021*J,D+.045*c,.005*c)}if(i===3||i===2||i===8){let J=C?4:10;for(let se=0;se<J;se++){let re=N-.056-se*(N+.385)/J;z(te,re,D+q,.0051*c,i===8&&se%2?16742250:o)}}}if(C){let $=oe[C-1],te=F?4:i===3?6:8;if(i===3||i===5){for(let J=0;J<24;J++){let se=J/24,re=(J+1)/24;g.pane($.point(se),$.point(re),ae(re),ae(se),J%3?4499391:9697279)}for(let J of wn)if(g.pane([J*$.w,-.38,$.z],[J*X,-.4,D],[J*X,N,D],[J*$.w,$.top,$.z],i===3?7396345:9366734),i===5)for(let se=1;se<3;se++){let re=-.37+se*.21;k([J*$.w,re,$.z],[J*X,re,D],.0045*c,n)}}if(i!==6)for(let J=0;J<=te;J++)k($.point(J/te,.013),ae(J/te,.013),c*(F?.011:.007),F?s:n,!he);for(let J of wn){for(let se of[-.38,-.302])k([J*$.w,se,$.z],[J*X,se-.02,D],.009*c,n,!0);!F&&i!==6&&k([J*$.w,$.top-.11*c,$.z],[J*(X+$.w)*.5,N,($.z+D)*.5],.006*c,r)}}if(i===1||i===5||i===8||i===2){let $=c*(i===2?.077:.063);Q($,-.008,.009*c,i===2?r:n);let te=C?16:28;for(let J=0;J<te;J++){let se=J/te;k(ae(se,.005,0),ae(i===2?se:(J+1)/te,$,-.008),.0037*c,i===8?f:r),!C&&i!==2&&k(ae(se,$,-.008),ae((J+1)/te,.005),.0025*c,s),(!C||J%2===0)&&z(...ae(se,0,w+.003),.0057*c)}}if(i===6||i===10){let $=C?12:20;for(let te=1;te<$;te++){let J=ae(te/$,-(i===6?.012:.028)*c,w*.57);k(ae(te/$),J,.0018*c,s),z(...J,(te%2?.006:.009)*c,o,5.4)}i===10&&Q(q,.004,.008*c,h)}if(i===3){Q(-.012*c,w,.0035*c,7995390,!0,!0),Q(.035*c,0,.006*c,a);for(let $=0;$<=12;$++)z(...ae($/12,0,w),.005*c)}if(F||i===5||i===10){let $=C?5:12;for(let te=0;te<=$;te++){if(C&&te>1&&te<$-1)continue;let J=ae((te+m()*.17)/($+.17),.019*c,.018);Z(...J,c*(.021+m()*.015),C?0:i)}}}let{w:ge,point:ye,z:me}=ie;if(i===1){for(let D of wn)for(let Y=0;Y<5;Y++){let N=.045+Y*.036;k([ge*D,.185,me],ye(D<0?N:1-N),.004*c,n)}let C=-.338*l,ae=.371,X=.043*c;k([C,.329,.04],[C,ae,.11],.008*c,n),k([-ge,.264,me],[C,ae,.11],.005*c,r),V(x,C,ae,.113,X,.016,X,r,0,Ks/2),V(x,C,ae,.123,X*.86,.006,X*.86,f,0,Ks/2,0,!0);for(let D=0;D<12;D++){let Y=zi*D/12;V(p,C+Ft(Y)*X*.72,ae+un(Y)*X*.72,.128,X*.048,X*.16,.002,s,-Y)}for(let[D,Y]of[[1.1,.56],[-.6,.4]])k([C,ae,.131],[C+X*Y*Ft(D),ae+X*Y*un(D),.131],X*.045,s);K(C,ae,.132,X*.085,s)}if(i===2){for(let C of wn){let ae=C*ge,X=C<0?.065:.219;K(ae,X,.098,.031*c,C<0?a:r);for(let D=0;D<22;D++){let Y=N=>[ae+.05*c*un(N),X+.019*c*un(N)+.009*c*Ft(N),.098+.042*c*Ft(N)];k(Y(D*zi/22),Y((D+1)*zi/22),.0022*c,f)}}O(0,.389,.109,.045*c)}if(i===3)for(let C of wn)for(let ae=0;ae<25;ae++){let X=C*(ge+(m()-.5)*.085*c),D=-.37+m()*.67,Y=(.002+m()*.006)*c;K(X,D,.085,Y,6805734),K(X-Y*.26,D+Y*.42,.085+Y*.8,Y*.31,14548991,!0)}if(i===4)for(let C of wn){let ae=C*ge;V(p,ae,.288,me,.095*c,.121*c,.082,n);for(let X of[-1,0,1])V(p,ae+X*.033*c,.359,me,.022*c,.036,.083,n);V(p,ae,.246,.103,.067*c,.097*c,.008,a),V(p,ae,.198,.103,.047*c,.047*c,.007,a,Ks/4),O(ae,.252,.113,.021*c)}if(i===5||F||i===10)for(let C of wn){let ae=[C*ge,-.42,me];for(let X=0;X<=34;X++){let D=.53*X+C,Y=[C*ge+.029*c*un(D),-.42+X*.021,me+.031*Ft(D)];k(ae,Y,.0034*c,4682051),X%2===0&&W(...Y,c*(.018+.012*m()),un(D)*1.05,X%4?3568979:7711043),X%9===7&&Z(...Y,.022*c),X%5===1&&z(Y[0],Y[1],Y[2]+.037,.004*c),ae=Y}}if(i===6||i===8||i===9||i===10){let C=i===9?15:i===6?7:5,ae=(X,D,Y,N)=>{let q=c*(i===9?.03+m()*.036:i===10?.043:i===8?.039:.031);if(k([D,Y,N],[D,Y-q,N],.0016*c,r),i===9)for(let P=0;P<7;P++){let w=P/7,Q=c*(.0095-.006*w),$=D+Ft(P*2.1)*Q*.7,te=Y-q*w;V(y,$,te,N,Q,Q*1.6,Q*.85,[8669897,11697893,13678847][P%3],Ft(P)*.45)}else i===6?O(D,Y-q,N,.02*c):i===10?(V(x,D,Y-q+.018*c,N,.006*c,.011*c,.006*c,r),K(D,Y-q,N,.017*c,X%2?a:r),K(D-.006*c,Y-q+.006*c,N+.014*c,.003*c,f,!0)):(V(p,D,Y-q,N,.041*c,.032*c,.024*c,X%2?a:n),V(p,D,Y-q+.004*c,N+.013*c,.033*c,.014*c,.002*c,16772004,0,0,0,!0),V(p,D,Y-q+.018*c,N,.05*c,.006*c,.032*c,r),V(p,D,Y-q+.004*c,N+.015*c,.003*c,.015*c,.003*c,n))};for(let X=0;X<C;X++){let[D,Y]=ye((X+.5)/C,.006*c);X%2===0&&X<7?B(D,Y,.102,()=>ae(X,0,0,0)):ae(X,D,Y,.102)}}if(i===11){let C=Sl(9,Math.round(10*l)|1);for(let ae=0;ae<C;ae++){let X=(ae+.5)/C,[D,Y]=ye(X),N=2*ge/C,q=ae%2?f:n;V(p,D,Y+.031,.026,N+5e-4,.016,.191,q,0,.48),V(p,D,Y-.002,.111,N,.028*c,.013,q),V(M,D,Y-.014*c,.111,.5*N,.019*c,.008,q),(!ae||ae===C-1)&&Z(D,Y,.118,.024*c)}for(let ae of wn)for(let X=0;X<8;X++)V(p,ae*ge,-.32+X*.079,me+.029*c,.047*c,.021*c,.008,f,ae*.42)}I.finish(t,v),U.finish(t,R),Yp(t,G,u),(i===3||i===5)&&g.finish(t,new Qt({vertexColors:!0,transparent:!0,opacity:i===3?.24:.19,depthWrite:!1,side:vt,forceSinglePass:!0,specular:13430783,shininess:62}));for(let C of[M,p,x,T,E,y])C.dispose();return{root:t,animate(C){u.value=C;for(let{g:ae,phase:X,rate:D,amplitude:Y}of d)ae.rotation.z=Ft(C*D+X)*Y,ae.rotation.x=.063*un(C*D*.72+X)}}}var{PI:Fn,sin:St,cos:dn,min:Kp,max:Qp,pow:ca}=Math,Hi=2*Fn,la=(...i)=>new H(...i),Al=i=>new Se(i),hs=(i,e,t)=>Al(i).lerp(Al(e),Kp(1,Qp(0,t))),Tl=(i,e,t,n)=>n<.5?hs(i,e,n*2):hs(e,t,n*2-1),qt=(i,e,t,n=0)=>la(i.x+e,i.y+t,i.z+n),Gi=(i,e,t,n=0)=>qt(i,St(e)*t,dn(e)*t,n),t_=[[271195,466256,552068,6674116,15683670,16758648],[4330802,9313573,14829848,16760630,16742193,16763482],[2627401,1053763,2118289,8567246,2696077,10398463],[143186,207181,160372,9099442,16739927,16760483],[2495024,1710151,5256565,11702465,4201871,13535737],[1521708,337976,1273932,11720299,1458856,10610431],[4136756,1056582,2117989,10276051,12785470,16744546],[2699031,338734,2715939,12905283,16764740,16777149],[6296372,3477810,10169952,15824004,14093140,16757435],[4005191,2432328,3693376,14072664,5841046,15707390],[4658977,336674,480066,8760657,13503780,16760654],[5779751,1650712,5601065,15325785,13968962,16756884]];function Zp(i,e){let t=new mt,n=t_[i],[s,r,o,a,l,c]=n,h=i===0||i===3,f=i===6||i===10,u=Kp(1.25,e*(1+.35*Et.smoothstep(1-e,.08,.5))),d=2*Math.tan(Fn*(e<1?56:49)/360),g=(i+15)*2932,b=(W=0,Z=1)=>(g=g*16807%2147483647,W+(Z-W)*g/2147483647),m=[],p=[],M=[],y=[],x=0,T=0;function E(W,Z,F,ee){let fe=m.length/3,he=F?W:W+1;for(let be=0;be<=Z;be++)for(let oe=0;oe<he;oe++){let[ie,ge,ye=0]=ee(oe/W,be/Z,oe,be),me=ge.isColor?ge:Al(ge);if(m.push(ie.x,ie.y,ie.z),p.push(me.r,me.g,me.b),M.push(x,T,ye),oe===W||be===Z)continue;let C=fe+be*he+oe,ae=F&&oe===W-1?C+1-W:C+1;y.push(C,ae,C+he,ae,ae+he,C+he)}}function A(W,Z,F,ee){return la(W*(.5-Z)*e*(1-ee*d),F*(1-ee*d),ee)}function S(W,Z,F=s,ee=F,fe=7){let he=new Dn(W),be,oe,ie;return E(5,fe,!0,(ge,ye,me)=>{if(!me){be=he.getPoint(ye);let ae=he.getTangent(ye);oe=ae.clone().cross(la(0,0,1)).normalize(),ie=ae.cross(oe)}let C=Z*(1-.81*ye);return[be.clone().addScaledVector(oe,C*dn(ge*Hi)).addScaledVector(ie,C*St(ge*Hi)),hs(F,ee,ye)]}),he}function _(W,Z,F,ee,fe=1){E(8,5,!0,(he,be)=>{let oe=Z*St(Fn*be);return[qt(W,oe*dn(he*Hi),-fe*Z*dn(Fn*be),-oe*St(he*Hi)),hs(F,ee,be*be)]})}function v(W,Z,F,ee,fe=r,he=o,be=a,oe=.21,ie=!0){let ge=b(-.61,.61),ye=b(-.9,.9),me=b(-.4,.18),C=St(Z),ae=dn(Z);E(ie?4:2,ie?8:5,!1,(X,D,Y,N)=>{let q=2*X-1,P=St(Fn*D),w=ca(Qp(0,P),.86)*(1.2-.46*D)*(1+.06*(N%2)),Q=q*ee*w,$=ye+ge*D,te=Q*dn($)+oe*F*D*D,J=F*D-.13*ee*Math.abs(q)*P,se=Q*St($)+.34*ee*(1-q*q)*w+F*(.11*P+me*D*D),re=Tl(fe,he,be,D*.9+.08*q);return X===.5?re.lerp(Al(be),.2):Y||re.multiplyScalar(.62),[qt(W,C*J+ae*te,ae*J-C*te,se),re,D*D*F]})}function R(W,Z,F){let ee=[[0,1.12],[.14,.76],[.26,.83],[.19,.27],[.48,.57],[.45,.36],[.84,.62],[.68,.21],[.84,.25],[.51,-.03],[.97,.02],[.85,-.14],[1,-.27],[.49,-.29],[.65,-.52],[0,-.45]];ee.push(...ee.slice(1,-1).reverse().map(([oe,ie])=>[-oe,ie]));let fe=b(-.48,.5),he=b(.45,1),be=(oe,ie,ge)=>qt(W,F*(oe*dn(Z)+ie*St(Z)),F*(ie*dn(Z)-oe*St(Z)),F*(ge+fe*oe));E(ee.length,3,!0,(oe,ie,ge)=>{let ye=ee[ge][0]*ie,me=.14+(ee[ge][1]+.23)*ie,C=Tl(r,o,a,.1+.32*ie+he*(.22+.37*me+.11*ye));return[be(ye,me,.22*(1-ie*ie)+.085*ie*St(2*ge)),C,ie*F]});for(let oe of[-1,0,1])S([W,be(.3*oe,.53,.215),be(.72*oe,oe?.77:1.27,.06)],F*.023,14978345,16768353,3)}function I(W,Z,F=!1){let ee=b(-.5,.5),fe=b(.22,.72),he=la(ee,fe,1).normalize(),be=la(0,1,0).cross(he).normalize(),oe=he.clone().cross(be),ie=hs(l,c,b(0,.18)),ge=F?[7,5,4,3]:[i===5?5:6];for(let me=0;me<ge.length;me++){let C=1-me*.205,ae=ge[me];for(let X=0;X<ae;X++){let D=X*Hi/ae+me*1.31+ee,Y=Z*C*b(.91,1.13),N=be.clone().multiplyScalar(dn(D)).addScaledVector(oe,St(D)),q=he.clone().cross(N);E(4,4,!1,(P,w)=>{let Q=2*P-1,$=ca(St(2.56*w),.72),te=Y*(F?.53:.51)*Q*$,J=Y*(.095+w*(1-.16*Q*Q))*(F?1-.25*me/3:1),se=Z*(.13*me+.32*w+.09*Q*Q*w+.1*St(D)*w)+(F?Z*(.18*St(Fn*w)+.19*w*Q):.16*Z*ca(w,3)),re=W.clone().addScaledVector(N,J).addScaledVector(q,te).addScaledVector(he,se),ve=hs(ie,c,Math.pow(w,1.7)*(.88-.1*me)+Q*.08);return[re,ve,w*Z*.42]})}}let ye=W.clone().addScaledVector(he,Z*(F?.62:.37));if(_(ye,Z*(F?.18:.22),F?l:16292403,F?c:16774306),!F)for(let me=0;me<5;me++){let C=ye.clone().addScaledVector(be,.23*Z*St(me*Hi/5)).addScaledVector(oe,.23*Z*dn(me*Hi/5));_(C,Z*.062,15045685,16772496)}}function U(W,Z,F,ee){let fe=Gi(W,Z,F,b(-.22,.22)*F),he=Gi(W,Z+b(-.33,.33),F*.5);S([W,he,fe],F*.069,ee>1?l:16750426,c,4),ee&&(U(he,Z*.6+b(.36,.91),F*b(.54,.72),ee-1),U(fe,Z*.69-b(.29,.78),F*b(.53,.74),ee-1),ee>1&&U(fe,Z*.85+b(.1,.51),F*.65,ee-1))}function G(W,Z,F,ee,fe){let he=A(W,Z,-.59,F),be=b(.021,.045)*u,oe=b(-.082,.094)*u,ie=b(0,Hi),ge=u*b(.009,.024)*(fe?1:.62);E(4,19,!1,(ye,me,C)=>{let ae=ge*(2*ye-1)*ca(St(Fn*me),.73),X=1.2*St(me*8+ie);return[qt(he,oe*me+be*me*St(me*8+ie)+ae*dn(X),me*ee-.13*ae*St(me*11),.041*St(me*5+ie)+ae*St(X)),Tl(r,o,a,.77*me+(C===2?.19:.02)),me*me*.15]})}function V(W,Z,F,ee){let fe=Gi(W,Z,F,.019),he=Gi(W,Z-.16,F*.49,.006),be=S([W,he,fe],F*.026,s,o,6);for(let oe=0;oe<17;oe++){let ie=oe/17,ge=be.getPoint(ie);for(let ye of[-1,1]){let me=F*(.31-.21*ie)*b(.73,1.17),C=Z+ye*b(.42,1.35),ae=b(-.02,.02),X=ee&&dn(C)>.03&&b()>.25,D=me*b(.099,.166)*(X?1.4:1);E(2,2,!1,(Y,N)=>{let q=(Y*2-1)*D*(1-N*N),P=Gi(ge,C,me*N,ae*N),w=X?hs(9151176,15530239,N):Tl(r,o,a,.3*N+.52*ie);return[qt(P,q*dn(C),-q*St(C),Y===.5?D*.7:0),w,me*N*.45]})}}}function k(W,Z){let F=qt(W,.12*Z,-Z,-.031),ee=S([W,qt(W,-.032*Z,-.44*Z),F],.011*Z,s,o);for(let fe=0;fe<13;fe++){let he=(fe+1)/14,be=ee.getPoint(he),oe=Z*(.17-.098*he),ie=fe%2?1:-1,ge=hs(l,c,he*.71);v(be,Fn+.94*ie,oe*1.23,oe*.51,l,ge,c,.05),v(qt(be,0,0,.007),Fn+.3*ie,oe,oe*.57,ge,c,16767739,.14)}}function K(W,Z,F){let ee=S([W,Gi(W,Z-.37,F*.56),Gi(W,Z,F,.023)],F*.012,o,a,12);for(let fe=1;fe<12;fe++){let he=fe/12,be=ee.getPoint(he);for(let oe of[-1,1]){let ie=F*.26*ca(1-he,.59);v(be,Z-.55+.92*he+oe*1.22,ie,ie*.21,r,o,a,-oe*.15,!1)}}}function z(W,Z,F,ee,fe){let he=Z,be=b(-.033,.033),oe=F?-1:1,ie=(C,ae,X)=>A(W,ee*C,oe*(-.57+ae*fe),he+X),ge=S([ie(-.32,0,0),ie(.15,.38,-.017),ie(.45,.68,be),ie(1,1,.008)],.009*u,s,i===1?12214827:o),ye=-W*oe,me=ge.getPoint(1);for(let C=0;C<7;C++){let ae=.21+.112*C,X=C%2===0?1:-1,D=ge.getPoint(ae),Y=(F?Fn:0)+ye*(.23+.94*X+b(-.27,.26)),N=u*(.109-.055*ae)*b(.89,1.13);if(f){if(V(D,Y,N*1.29,i===6),C===2||C===5)for(let q=0;q<3;q++)_(qt(D,.013*u*St(q*2.1),.013*u*dn(q*2.1),.017),.0105*u,7868197,16726320)}else if(i===1){let q=Gi(D,Y,N*.47,.012);S([D,Gi(D,Y+.14,N*.22),q],.0025*u,s,l,3),R(q,Y,N*b(.42,.63))}else i===7&&C%3===0?K(D,Y*.66,N*1.78):(v(D,Y,N,N*(i===4?.19:.32),r,o,a,b(-.39,.26)),v(qt(D,0,0,-.007),Y+.47,N*.78,N*.18,r,o,a,-.23))}if(f){if(V(me,(F?Fn:0)+ye*.77,.11*u,i===6),i===10){let C=ge.getPoint(.67),ae=qt(C,0,-u*.058,.032);S([C,ae],u*.0017,16100935,16764272,2),_(ae,.03*u,8717844,16662309),_(qt(ae,-.008*u,.015*u,.024*u),.006*u,16750610,16777151)}}else if(i===9&&F)k(ge.getPoint(.55),.159*u),k(ge.getPoint(.85),.189*u),k(me,.122*u);else if(i!==1&&(v(me,(F?Fn:0)+ye*.73,u*.058,u*.015),!F&&[2,4,5,8,11].includes(i))){let C=ge.getPoint(.67),ae=u*(i===11?.046:.035);I(qt(C,0,0,.022),ae,i===11),I(qt(ge.getPoint(.49),-W*ae*.59,-ae*.06,.03),ae*.73,i===11),I(qt(ge.getPoint(.87),0,-ae*.06,.017),ae*.64,i===11)}}for(let W of[-1,1]){let Z=W<0==(i%2===1),F=Z?.423:.332,ee=Z!==!!(i%3);if(x=b(0,Hi),T=.007*u,h){for(let he=0;he<9;he++){x+=1.49;let be=he%2?.118:-.154,oe=(Z?.53:.45)*b(.68,1.14)*(1-he*.036)*(1-d*be);G(W,.004+he*.0105,be,oe,he%2)}x+=.79,T*=.35;let fe=A(W,.022,-.508,.055);for(let he=0;he<4;he++)U(qt(fe,-W*.014*u*he,0,.012*he),-W*(he*.26-.34),.083*u,2);continue}z(W,-.174,!1,.063,F+.057),x+=2.2,T*=1.4,z(W,.098,!1,.086,F-.076),(ee||i===9)&&(x+=1.84,T*=.58,z(W,-.041,!0,i===9?.117:.063,i===9?.151:.139))}for(let W=0;W<m.length;W+=3){let Z=e*(1-d*m[W+2]),F=.5-Math.abs(m[W])/Z;if(F>.055){let ee=.055+.106*Math.tanh((F-.055)/.106);m[W]=Math.sign(m[W])*Z*(.5-ee)}}let B=new Ze;B.setAttribute("position",new Oe(m,3)),B.setAttribute("color",new Oe(p,3)),B.setAttribute("sprig",new Oe(M,3)),B.setIndex(y),B.computeVertexNormals();let j={value:0},O=new Qt({vertexColors:!0,side:vt,shininess:22,specular:2107450,fog:!1});return O.onBeforeCompile=W=>{W.uniforms.breeze=j,W.vertexShader=`attribute vec3 sprig; uniform float breeze;
`+W.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float t=breeze+sprig.x+6.7*position.y+2.8*position.x;
      float sweep=sin(t)*sprig.y;
      float tip=sin(t*2.17-1.2)*sprig.z;
      transformed.x+=sweep+.067*tip;
      transformed.y+=.39*sweep+.042*tip;
      transformed.z+=.8*sweep+.042*tip;
    `),W.fragmentShader=W.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.115*diffuseColor.rgb;`)},t.add(new Xe(B,O)),{root:t,animate(W){j.value=W*(h?.82:1.13)}}}var ha=H,Tf=Bt,{smoothstep:Kn,lerp:n_}=Et,{min:El,max:Rl,abs:i_,sin:Xr,cos:wf,PI:Jp}=Math,$p=new ha(0,1,0),s_=(i,e,t)=>new Tf().setFromEuler(new zt(i,e,t,"YXZ"));function em(i,e,t){let n=new Xn,s=new jn(16774366,2.1),r=new jn(12315391,1.8);s.position.set(4,7,4),r.position.set(-3,3,-4),n.add(s,r,new Bs(16775148,6452385,1.65));let o=t===Sf,a=new Ln(2,2,{samples:o?El(4,i.capabilities.maxSamples):0,minFilter:Mn,generateMipmaps:!0,depthTexture:new Ns(2,2,cs)}),l={frame:{value:a.texture},depthMap:{value:a.depthTexture},size:{value:new Me},planes:{value:new Me(e.near,e.far)},focus:{value:8.5},base:{value:2.5},weight:{value:0}},c=new gt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:l,vertexShader:"varying vec2 screen; void main(){screen=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 screen;
uniform sampler2D frame,depthMap; uniform vec2 size,planes; uniform float focus,base,weight;
void main(){
 float depth=texture2D(depthMap,screen).r;
 float inverseD=mix(1.0/planes.x,1.0/planes.y,depth);
 float z=depth<.99999?inverseD:1.0/base;
 float r=clamp(abs(z-1.0/focus)*size.y*.015,.62,12.);
 float l=max(0.,log2(r*1.16)); vec2 d=r/size;
 vec4 c=textureLod(frame,screen,l)*.32;
 vec2 a=d*vec2(.81,.39), b=d*vec2(-.39,.81);
 c+=.17*(textureLod(frame,screen+a,l)+textureLod(frame,screen-a,l)+textureLod(frame,screen+b,l)+textureLod(frame,screen-b,l));
 if(c.a<.002) discard;
 gl_FragColor=vec4(c.rgb/max(.001,c.a),c.a*weight);
 #include <colorspace_fragment>
}`}),h=new Xe(new rn(2,2),c);h.frustumCulled=!1;let f=new Map,u,d;function g(x){if(!f.has(x)){let T=t(x,u);f.set(x,T)}return f.get(x)}function b(){d&&n.remove(d.root);for(let{root:x}of f.values())x.traverse(T=>{if(T.geometry?.dispose(),T.isInstancedMesh&&T.dispose(),T.material)for(let E of[T.material].flat())E.dispose()});f.clear(),d=null}function m(x,T,E){let A=o?El(1.35,Math.sqrt(795e3/(T*E))):El(.79,Math.sqrt(446e3/(T*E)));T=Rl(1,Math.round(T*A)),E=Rl(1,Math.round(E*A)),a.setSize(T,E),l.size.value.set(T,E),u!==x&&(b(),u=x)}function p(x,T,E,A,S,_,v,R,I){if(l.weight.value=E,E<=.002)return;let U=g(x);U!==d&&(d&&n.remove(d.root),d=U,n.add(d.root));let G=d.root;G.position.copy(A),G.quaternion.copy(S),G.scale.setScalar(_),d.animate(T),r.color.copy(I).lerp(new Se(16774873),.37),l.base.value=Rl(.65,v),l.focus.value=R,i.setRenderTarget(a),i.clear(),i.render(n,e)}function M(){l.weight.value>.002&&i.render(h,e)}function y(){b(),a.dispose(),h.geometry.dispose(),c.dispose()}return{fit:m,expose:p,composite:M,dispose:y}}function tm(i,e,t,n,s){let r=em(i,e,Sf),o=em(i,e,Zp),a=s.length-1,l,c,h,f=[];i.autoClear=!1;function u(M){let y=Math.floor(M),x=M-y,T=y%2?-1:1,E=Xr(Jp*x)**2,A=.83+.23*wf(y*1.9);return t(M).add(new ha(T*(h?.47:1.21)*E*A,.51*E*wf(M*2.3),0).applyQuaternion(n(M)))}function d(M,y){l=M,c=y,h=l<1.1;let{width:x,height:T}=i.domElement;o.fit(l,x,T),r.fit(l,x,T);for(let E=1;E<=a;E++){let A=E-1+.787,S=u(A),_=u(A-.18).sub(S).normalize(),v=new Tf().setFromRotationMatrix(new Ve().lookAt(_,new ha,$p)),R=u(E-1+.425).distanceTo(S)*c;f[E]={center:S,rotation:v,size:R}}}let g;function b(M,y,x,T){g??(g=y);let E=Math.floor(M),A=M-E,S=Xr(Jp*A)**2,_=E%2?-1:1,v=(1-Kn(y-g,0,1.9))*(1-Kn(M,0,.25)),R=1-.94*S,U=El(1.38,l*1.45)*(.195*Xr(.75*y)+.48*x.x-.45*v)*R,G=(.086*wf(.93*y)+.3*x.y+.21*v)*R,V=R*(.235*Xr(.64*y+.9)+1.43*v),k=n(M),K=u(M),z=k.clone(),B=f[E+1];if(B&&A>0&&A<.787){let oe=new Tf().setFromRotationMatrix(new Ve().lookAt(K,B.center,$p));z.slerp(oe,Kn(A,.015,.35)*(1-Kn(A,.53,.782))*.91)}e.position.copy(K).add(new ha(U,G,V+T*14).applyQuaternion(k)),e.quaternion.copy(z).multiply(s_(-G/8.4,U/8.4,-_*.096*S+.009*Xr(y*.67)+T*.17-.043*v)),e.updateMatrixWorld();let j=n_(8.45,4.52,Kn(A,.08,.36)*(1-Kn(A,.46,.84))),O=null;if(B&&A>.035&&A<.812){let{center:oe,rotation:ie,size:ge}=B,ye=-oe.clone().applyMatrix4(e.matrixWorldInverse).z,me=oe.clone().project(e);O={x:(1+me.x)*50,y:(1-me.y)*50,span:ge/(c*Rl(1.25,ye))};let C=.99*Kn(A,.092,.265)*(1-Kn(A,.625,.79));r.expose(E+1,y,C,oe,ie,ge,ye,j,s[E+1])}else r.expose(0,y,0);let W=Math.round(M),Z=M-W,F=n(W),ee=2.65,fe=t(W).add(new ha(0,0,-ee).applyQuaternion(F)),he=-fe.clone().applyMatrix4(e.matrixWorldInverse).z,be=(1-Kn(i_(Z),.045,Z>0?.204:.485))*Kn(he,.47,1.7)*(1-Kn(T,0,.21));return o.expose(W,y,be,fe,F,c*ee,he,j,s[W]),i.setRenderTarget(null),{portal:O,pan:U/(l*c*8.4)*100,tilt:-G/(c*8.4)*100,zoom:V,focus:j,roll:_*S*3.2-.43*Xr(y*.67),entrance:v}}function m(M,y){i.clear(),y?.children.length&&(i.render(y,e),i.clearDepth()),i.render(M,e),r.composite(),o.composite()}function p(){r.dispose(),o.dispose()}return{fit:d,aim:b,paint:m,dispose:p}}function nm(i){let e={time:{value:0},aspect:{value:1},sun:{value:.64},tint:{value:new Se}},t=new gt({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:yn,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.9999,1.);}",fragmentShader:`varying vec2 st;
   uniform float aspect,time,sun;
   uniform vec3 tint;
   void main(){
    float depth=1.62-st.y;
    float a=atan((st.x-sun)*aspect,depth);
    float t=time*.29;
    float wave=a+sin(5.*a-t)*.018+sin(11.*a+.37*t)*.012;
    float beam=.5+.5*sin(wave*19.+2.*sin(wave*6.7+t));
    float glints=.5+.5*sin(wave*56.+t*1.4+sin(130.*a-t)*.31);
    float scatter=.14+.54*pow(beam,3.)+.31*pow(glints,4.)+.12*sin(wave*212.-.6*t);
    float falloff=smoothstep(.05,1.,st.y)*(1.-smoothstep(.25,.99,abs(a+.18)));
    gl_FragColor=vec4(tint,scatter*falloff*.33);
   }`}),n=new Xe(new rn(2,2),t);return n.frustumCulled=!1,n.renderOrder=-20,i.add(n),(s,r,o,a,l)=>{e.aspect.value=o,e.sun.value=.66+.22*Math.sin(.85*r)+l*.63,e.time.value=s,e.tint.value.copy(a).lerp(new Se(11337727),.45)}}function Cl(i,e,t){let n=i.onBeforeCompile;i.onBeforeCompile=function(s,r){n.call(this,s,r),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>","diffuseColor.a *= smoothstep("+e.toFixed(2)+","+t.toFixed(2)+`, 1.0 / gl_FragCoord.w);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>String(e)+"-"+t}var r_=[[2376101,4569855,16774335,16757579],[10699621,16749149,16773048,16764516],[5255327,12097535,16772837,16756140],[1399442,3465157,14417901,16767846]],Pl=Math.PI*2;function o_(i){let[e,t,n,s]=r_[(i-1)%4].map(g=>new Se(g)),r=new Se(529976),o=new Se(16776946),a=[],l=[],c=[];function h(g,b,m,p){a.push(g,b,m),l.push(p.r,p.g,p.b)}function f(g,b,m,p){let M=a.length/3,y=m?g:g+1;for(let x=0;x<=b;x++)for(let T=0;T<y;T++)if(p(T/g,x/b,T,x),x<b&&T<g){let E=M+y*x+T,A=E+((T+1)%y-T);c.push(E,A,E+y,A,A+y,E+y)}}let u=[[-.305,.026],[-.246,.044],[-.158,.082],[-.035,.132],[.095,.162],[.196,.158],[.285,.135],[.37,.099],[.448,.052],[.5,.002]];f(14,u.length-1,!0,(g,b,m,p)=>{let[M,y]=u[p],x=g*Pl,T=Math.cos(x),E=y*T+.018*Math.sin(b*Math.PI),A=t.clone().lerp(T<0?n:e,Math.pow(Math.abs(T),1.3));(m===3||m===11)&&A.lerp(s,.85),p<2&&A.lerp(s,.6),p===6&&A.lerp(o,.23),h(M,E,y*.55*Math.sin(x),A)}),f(8,3,!1,(g,b)=>{let m=g*2-1,p=Math.abs(m),M=-.275-b*(.108+.117*p*p*p),y=t.clone().lerp(s,.24+b*.76).lerp(o,Math.pow(b,5)*.45);h(M,m*(.026+.16*Math.pow(b,.78)),.022*b*m*m,y)});for(let g of[-1,1]){f(6,2,!1,(b,m)=>{let p=Math.sin(Math.PI*b),M=e.clone().lerp(s,m*.86);h(-.19+.45*b-m*.061,g*(.025+.082*b+.123*p*m)+.018,.008*p,M)}),f(5,2,!1,(b,m)=>{let p=Math.sin(Math.PI*m),M=s.clone().lerp(n,m*.84);h(.181-.23*m,.014-.086*m+.079*(b-.5)*(.33+p),g*(.079+.1*m),M)});for(let[b,m,p,M,y]of[[.294,.051,.076,.041,s],[.294,.051,.081,.032,r],[.302,.062,.085,.01,o]])f(9,1,!0,(x,T)=>{h(b+M*Math.cos(Pl*x)*T,m+M*Math.sin(Pl*x)*T,g*p,y)})}let d=new Ze;return d.setIndex(c),d.setAttribute("position",new Oe(a,3)),d.setAttribute("color",new Oe(l,3)),d.computeVertexNormals(),d}function im(i){let e=new mt,t=o_(i),n={value:0},s=[],r=new Qt({vertexColors:!0,side:vt,shininess:24,specular:10205645});r.onBeforeCompile=f=>{f.uniforms.swimTime=n,f.vertexShader=`uniform float swimTime; attribute vec3 swim; varying float sparkle;
`+f.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float slow=swim.x+swimTime*swim.z;
        float beat=swimTime*swim.y+swim.x;
        float flex=sin(beat+4.3*position.x);
        float tail=1.-smoothstep(-.5,.23,position.x);
        transformed.z+=tail*tail*.19*flex+.078*cos(slow);
        transformed.y+=.102*sin(slow)+.041*position.x*cos(slow)+.048*tail*flex;
        transformed.x+=.088*sin(.76*slow)+.066*tail*tail*flex*flex;
        float glint=max(0.,sin(1.72*slow+4.*position.x));
        sparkle=pow(glint,12.)*smoothstep(.0,.094,position.y);
      `),f.fragmentShader=`varying float sparkle;
`+f.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*(.27+1.9*sparkle);`)};let o=[[-1.33,.07,.19],[-1.11,-.37,-.31],[-.96,.4,-.12],[-.71,-.02,.52],[-.52,-.5,.01],[-.29,.5,.33],[-.09,.16,-.52],[.21,-.26,.24],[.39,.36,-.16],[.72,-.39,-.38],[.83,.19,.51],[1.29,-.03,-.14]],a=new ri(t,r,o.length),l=Math.imul(i+83,2654435761)>>>0,c=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296,h=new dt;for(let f=0;f<o.length;f++){let[u,d,g]=o[f];h.position.set(u,(i%2?d:-d)+.09*(c()-.5),g+.066*(c()-.5)),h.rotation.set(.17*(c()-.5),.48*(c()-.5),.32*(c()-.5));let b=f===o.length-1?.426:.22+c()*.206;h.scale.set(b,b*(.84+.32*c()),b),h.updateMatrix(),a.setMatrixAt(f,h.matrix),s.push(Pl*c(),8.2+c()*3.2,1.35+c()*.63)}return t.setAttribute("swim",new si(new Float32Array(s),3)),a.computeBoundingSphere(),a.boundingSphere.radius+=.15,e.add(a),{root:e,animate(f){n.value=f}}}var pn=Math.PI*2,{sin:bt,cos:Ht,pow:Yr}=Math,Rt=(i,e,t)=>new H(i,e,t),pi=i=>new Se(i),fs=(i,e,t)=>i.clone().lerp(e,t);function sm(i){let e=Math.imul(i+37,1597334677)>>>0;return(t=0,n=1)=>(e=Math.imul(1664525,e)+1013904223>>>0,t+(n-t)*(e/4294967296))}function Il(){let i=[],e=[],t=[],n=[];function s(a,l,c=0,h=0,f=0){i.push(a.x,a.y,a.z),e.push(l.r,l.g,l.b),t.push(c,h,f)}function r(a,l,c,h){let f=i.length/3,u=c?a:a+1;for(let d=0;d<=l;d++)for(let g=0;g<u;g++)if(h(g/a,d/l,g,d),g<a&&d<l){let b=f+d*u+g,m=b+(c&&g===a-1?1-a:1);n.push(b,m,b+u,m,m+u,b+u)}}function o(a=!0){let l=new Ze;return l.setAttribute("position",new Oe(i,3)),l.setAttribute("color",new Oe(e,3)),l.setAttribute("detail",new Oe(t,3)),l.setIndex(n),a&&l.computeVertexNormals(),l}return{point:s,grid:r,finish:o}}function Af(i,e,t={},n=!1){let s=new gt({fog:!0,transparent:!0,depthWrite:!1,side:vt,blending:n?yn:Ci,uniforms:{...bl.clone(Re.fog),...t},vertexShader:`#include <fog_pars_vertex>
attribute vec3 color; attribute vec3 detail;
`+i,fragmentShader:`#include <fog_pars_fragment>
`+e});return s.forceSinglePass=!0,s}function rm(i){let e=Il(),t=0;for(let[s,r,o,a]of i)t=Math.max(t,o),e.grid(1,1,!1,(l,c)=>e.point(s,r,(2*l-1)*o,(2*c-1)*o,a));let n=e.finish(!1);return n.computeBoundingSphere(),n.boundingSphere.radius+=t,new Xe(n,Af(`
    varying vec4 tint;
    varying vec2 coord;
    void main() {
      tint=vec4(color,detail.z);
      coord=sign(detail.xy);
      vec4 mvPosition=modelViewMatrix*vec4(position,1.);
      mvPosition.xy+=detail.xy*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`,`
    varying vec4 tint;
    varying vec2 coord;
    void main(){
      float r2=dot(coord,coord);
      float a=tint.a*max(0.,1.-r2)*exp(-3.8*r2);
      #ifdef USE_FOG
        #ifdef FOG_EXP2
          a*=exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
        #else
          a*=1.-smoothstep(fogNear,fogFar,vFogDepth);
        #endif
      #endif
      gl_FragColor=vec4(tint.rgb,a);
      #include <colorspace_fragment>
    }`,{},!0))}var a_=`
  uniform float clock;
  varying vec3 coords;
  varying vec3 eye, n;
  void main(){
    coords=detail;
    float t=detail.y;
    float breath=sin(clock-.8*t);
    float radial=1.+breath*(.025+.064*t*t);
    vec3 p=position;
    p.xz*=radial;
    p.y*=1.-.095*breath;
    p.y+=.023*sin(clock-2.*t)*t;
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);
    n=normalMatrix*vec3(normal.x,normal.y*(1.+.18*breath),normal.z);
    eye=-mvPosition.xyz;
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }`,c_=`
  uniform vec3 crown, lace, core;
  varying vec3 coords, eye, n;
  float line(float d,float w){
    return 1.-smoothstep(0.,w,abs(d));
  }
  void main(){
    vec3 N=normalize(n), V=normalize(eye);
    float t=coords.y;
    float facing=abs(dot(N,V));
    float edge=pow(1.-facing,2.4);
    float a=coords.x*6.2831853;
    float lobe=cos(a*12.);
    float petal=.77+.105*cos(a*8.+.45*sin(t*7.));
    float curl=abs(fract(coords.x*12.+.5)-.5);
    float vein=line(curl,.043)*smoothstep(.06,.35,t);
    float rim=line(t-.967,.048)+.5*line(t-.915,.016);
    float thread=line(t-petal,.016)*smoothstep(.23,.5,t);
    float dots=line(length(vec2((curl-.21)*.47,t-.894)),.017);
    float fleck=line(length(vec2((curl-.30)*.35,t-.26-.04*sin(a*6.))),.015);
    vec3 h=normalize(V+normalize(vec3(-.65,.87,.46)));
    float shine=pow(abs(dot(h,N)),36.);
    float flare=pow(abs(dot(h,N)),160.);
    vec3 base=mix(crown,lace,.24+.55*edge+.10*lobe);
    base=mix(base,core,smoothstep(.6,1.,t)*(.67+.24*lobe));
    float gold=.68*thread+rim+.24*vein;
    vec3 c=base+lace*(.77*edge+.58*shine+.18*vein)
           +vec3(1.,.95,.77)*(flare+dots+fleck)+gold*core;
    float density=.25+.45*edge+.1*t+.06*lobe+.26*shine+.36*flare
                  +.38*gold+.24*vein+.47*dots+.50*fleck;
    if(!gl_FrontFacing) density*=.56;
    gl_FragColor=vec4(c,clamp(density,0.,1.));
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`,l_=`
  uniform float clock;
  varying vec3 tint, params;
  void main(){
    float t=detail.y, side=detail.x, a=position.x, r=position.z;
    float phase=clock-3.4*t;
    float arm=step(.025,detail.z);
    float q=a+.29*sin(phase+a+t*8.)*t+.72*t*arm;
    float wave=sin(q*2.+phase-6.3*t);
    float breath=sin(phase-.8);
    float dist=r*(1.+.086*breath) + .067*t*wave;
    float len=max(0.,-position.y);
    vec3 p=vec3(cos(q)*dist,position.y,sin(q)*dist);
    p.y+=.025*breath+.043*t*cos(phase+a);
    p.x+=len*(.144*sin(.52*clock-2.3*t)+.069*wave);
    p.z+=len*.063*sin(a*3.+.62*clock-10.*t);
    float twist=phase*.54+q+8.3*t;
    float fold=sin(34.*t-1.4*clock+q);
    float w=detail.z*(1.-.87*t*t)*mix(.17,1.,smoothstep(0.,.15,t));
    float frill=.21*arm*fold*side*side;
    p.y+=w*frill;
    p.z+=w*side*sin(twist)*arm;
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);
    float apparentWidth=1.-arm*.68*abs(sin(twist));
    mvPosition.x+=w*side*(apparentWidth+frill)*length(modelViewMatrix[0].xyz);
    mvPosition.y+=w*side*.29*wave*length(modelViewMatrix[0].xyz);
    tint=color*(1.+arm*(.14*fold+.2*cos(twist)));
    params=vec3(side,t,arm);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }`,h_=`
  varying vec3 tint, params;
  void main(){
    float t=params.y, arm=params.z;
    float hem=smoothstep(.67,.99,abs(params.x));
    float center=1.-smoothstep(0.,.65,abs(params.x));
    vec3 c=tint+vec3(.33,.19,.095)*(hem*arm+center*.36);
    float a=mix(.78-.32*hem,.4+.3*hem+.13*center,arm)*(1.-smoothstep(.63,1.06,t))*smoothstep(0.,.095,t);
    gl_FragColor=vec4(c,a);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }`;function om(i){let e=sm(i),t=new mt,n=new mt;t.add(n);let[s,r,o]=[[8100602,11991807,16757635],[8489966,14219007,16760208],[4620265,9043954,16767651],[10520301,16771327,16747928]][i%4].map(pi),a={value:0},l=Il(),c=Il(),h=e(.54,.63),f=e(0,pn),u=e(2.05,2.7);l.grid(96,16,!1,(x,T)=>{let E=x*pn,A=Ht(12*E),S=T*1.74,_=.747*bt(S)*(.986+.018*A*T+.01*bt(E*4)*T),v=h*Ht(S)-.071+.039*Yr(T,4)*A;l.point(Rt(_*Ht(E),v,_*bt(E)),s,x,T,0)});let d=l.finish(),g=d.getAttribute("normal");for(let x=0;x<=16;x++){let T=x*97,E=Rt().fromBufferAttribute(g,T).add(Rt().fromBufferAttribute(g,T+96)).normalize();g.setXYZ(T,E.x,E.y,E.z),g.setXYZ(T+96,E.x,E.y,E.z)}for(let x=0;x<=96;x++)g.setXYZ(x,0,1,0);for(let x=0;x<18;x++){let T=x<5,E=pn*(T?x/5:(x-5)/13)+e(-.1,.1),A=T?e(.085,.2):e(.46,.68),S=T?e(1.4,1.85):e(1.55,2.42),_=T?e(.085,.148):e(.006,.011),v=T?.2:.1;c.grid(T?4:1,T?43:29,!1,(R,I)=>{let U=fs(x%3?o:r,x%2?r:s,Math.min(1,1.43*I));c.point(Rt(E,v-I*S,A),U,R*2-1,I,_)})}let b=c.finish(!1);b.boundingBox=new sn(Rt(-1.15,-2.5,-1),Rt(1.15,.2,1)),b.boundingSphere=new Dt(Rt(0,0,0),2.79),d.boundingSphere=new Dt(Rt(0,0,0),.91);let m=new Xe(b,Af(l_,h_,{clock:a})),p=new Xe(d,Af(a_,c_,{clock:a,crown:{value:s},lace:{value:r},core:{value:o}})),M=rm([[Rt(0,.08,0),s,1.14,.16],[Rt(0,-.11,.04),o,.59,.21]]);M.geometry.boundingSphere=new Dt(Rt(0,0,0),1.25),n.add(m,p,M);function y(x){let T=a.value=x*u+f;n.rotation.z=.09*bt(.48*T)+.048*bt(.29*T),n.rotation.y=.12*bt(.35*T),n.position.y=.042*Ht(T-.54)}return y(0),{root:t,animate:y}}function f_(i){let e=new Qt({vertexColors:!0,side:vt,specular:2307161,shininess:28});return e.onBeforeCompile=t=>{t.uniforms.tide=i,t.vertexShader=`uniform float tide; attribute vec3 detail; varying float lightness;
`+t.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=tide-1.84*position.y+detail.y;
        transformed.xz+=detail.x*vec2(sin(phase),.45*cos(phase*1.24));
        lightness=detail.z+.085*max(0.,sin(9.*position.x+2.*position.z+1.4*tide)
                     +sin(13.*position.z+3.*position.y-tide)-1.25);
      `),t.fragmentShader=`varying float lightness;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=lightness*diffuseColor.rgb;`)},e}function Ef(i){let e=new mt,t=sm(i),n=Il(),s=[],r=t(0,pn),o=i%2?1:-1,a=[13449813,16744790,16755826,16770484].map(pi),l=[9315434,16012428,16750755,16769217].map(pi),c=[3545736,8534712,14849535,16770303].map(pi),h=[536676,555401,4380064,16056224].map(pi),f=pi(16758600),u=(S,_,v)=>Rt(o*S,_,v);function d(S,_,v){n.grid(4,2,!0,(R,I)=>{let U=pn*R,G=_*bt(Math.PI*I),V=S.clone().add(Rt(Ht(U)*G,-1.32*_*Ht(Math.PI*I),-bt(U)*G));n.point(V,fs(v[1],v[3],I),0,0,.74*I)})}function g(S,_,v,R){let U=t(0,1),G=[],V=pi(1056841),k=pi(3309722),K=pi(5260676);for(let z=0;z<8;z++){let B=(z+t(-.17,.17))*pn/8+U,j=_*Ht(B)*t(.83,1.13),O=R*bt(B)*t(.83,1.13);G.push([Rt(S.x+j,S.y,S.z+O),Rt(S.x+j*t(.76,1.02),S.y+v*t(.36,.68),S.z+O),Rt(S.x+j*t(.46,.74),S.y+v*t(.76,.98),S.z+O*.64),Rt(S.x+_*.08,S.y+v,S.z)])}for(let z=0;z<8;z++){let B=fs(k,K,t(.12,.92)).multiplyScalar(t(.6,1.17)),j=G[z],O=G[(z+1)%8];for(let W=0;W<3;W++)n.grid(1,1,!1,(Z,F)=>n.point((Z?j:O)[W+F],fs(V,B,Yr((W+F)/3,2.25)),0,0,.05));n.grid(1,1,!1,(W,Z)=>n.point(Z?S:(W?O:j)[0],V))}}g(u(-.13,0,-.09),1.32,.55,.81),g(u(.55,.05,-.26),.71,.65,.52),g(u(-.68,.03,-.08),.62,.58,.59);for(let S=0;S<9;S++){let _=(S-4)*.316;g(u(_,0,.66-.32*_*_),t(.23,.4),t(.16,.35),t(.26,.43))}function b(S,_,v,R,I){let U=S.length-1,G,V;n.grid(R,U,!0,(k,K,z,B)=>{if(!z){let Z=S[Math.min(B+1,U)].clone().sub(S[Math.max(0,B-1)]).normalize();G=Z.clone().cross(Rt(0,0,1)).normalize(),V=Z.cross(G)}let j=_[B],O=S[B].clone().addScaledVector(G,Ht(pn*k)*j).addScaledVector(V,bt(pn*k)*j),W=v[B].clone().multiplyScalar(z%2?.94:1.055);n.point(O,W,0,0,I*K*K)})}function m(S,_,v,R){let I=R?7:4;function U(G,V,k,K,z,B){let j=B===0?10:B===1?5:3,O=[G],W=[z],Z=[v[B?1:0]],F=t(0,pn);for(let fe=1;fe<=j;fe++){let he=fe/j,be=V*(1.2-.67*he)+.28*bt(6*he+F)+t(-.17,.17),oe=O[fe-1].clone().addScaledVector(Rt(o*bt(be),Ht(be),k+t(-.16,.16)),K/j);O.push(oe),W.push(z*(1-.84*he)*t(.84,1.13)+_*.0058);let ie=fs(v[0],v[1],Math.min(1,B+1.55*he));Z.push(ie.lerp(v[2],.1+.52*he*he+.15*B))}if(O.push(O[j].clone().addScaledVector(Rt(.13*bt(V),1,0),.013*_)),W.push(.001),Z.push(v[3]),b(O,W,Z,B?4:6,.51),(B===0||B===1||bt(24*G.y+3*V)>0)&&d(O[j],_*(B?.014:.019),v),B===2||!R&&B===1)return;let ee=t()>.5?1:-1;for(let fe=B?2:3;fe<j;fe+=2)ee=-ee,U(O[fe],V*.67+ee*t(.56,1.12),k+t(-.34,.34),K*(1-fe/j)*t(.63,.95)+_*.09,W[fe]*.67,B+1),B===1&&fe===2&&t()<.76&&U(O[fe+1],V*.56-ee*t(.45,.9),k+t(-.3,.3),_*t(.105,.24),W[fe]*.5,2)}for(let G=0;G<I;G++){let V=G/(I-1)*2-1;U(S.clone().add(u(.067*V,0,t(-.085,.085))),V*1.03+t(-.115,.115),t(-.13,.14),_*(1.82-.56*Math.abs(V))*t(.94,1.09),.049*_,0)}}m(u(-.25,.36,.16),t(.96,1.04),i%3===0?l:a,!0),m(u(.78,.26,.36),.5,i%3===0?a:l,!1),s.push([u(-.28,.62,.43),a[1],.63,.27]);function p(S,_,v,R,I){let U=t(0,pn),G=t(-.58,.58),V=Math.min(_*.23,t(.18,.28)),k=t(5.3,8.7);n.grid(4,_>.65?17:7,!1,(K,z)=>{let B=2*K-1,j=G+bt(z*6+U)*1.14,O=R*Yr(Math.max(0,bt(z*Math.PI)),.59)*(1+.13*Ht(z*17+U)),W=S.clone().add(u(v*z+V*z*bt(k*z+U)+O*B*Ht(j),_*z-.022*_*B*B*bt(16*z+U),O*(B*bt(j)+B*B*.42)+.055*bt(4*z+U))),Z=fs(I[0],I[1],Math.min(1,1.55*z));Z.lerp(I[2],.54*z*z+.27*(B===0?1:0)).lerp(I[3],.41*Yr(z,6)+.13*z*(B===1?1:0)),B<0&&Z.multiplyScalar(.76),_>.65&&B===0&&Z.lerp(I[3],.18*z),n.point(W,Z,.097*z*z*_,U*.21,.17*z)})}for(let S=0;S<9;S++){let _=(S-4)/4;p(u(.63+_*.24,.31,-.32+t(-.13,.12)),2.06-.75*Math.abs(_)+t(-.12,.1),.57*_+t(-.16,.14),t(.072,.138),h)}for(let S=0;S<7;S++){let _=(S-3)/3;p(u(-.97+_*.13,.22,-.12),t(.7,1.35),.32*_-.06,t(.061,.11),h)}function M(S,_,v,R,I){let U=u(v,1,.22).normalize(),G=[0,.43,.76,.95,1,1.013,.99,.93,.81,.67],V=[.59,.68,.8,.97,1,.92,.81,.72,.64,.48].map(z=>z*R),k=G.map(z=>S.clone().addScaledVector(U,z*_)),K=[0,1,1,2,3,3,2,1,0,0].map(z=>I[z]);n.grid(12,G.length-1,!0,(z,B,j,O)=>{let W=U.clone().cross(Rt(0,0,1)).normalize(),Z=U.clone().cross(W),F=pn*z,ee=V[O]*(1+.047*Ht(F*3)),fe=k[O].clone().addScaledVector(W,Ht(F)*ee).addScaledVector(Z,bt(F)*ee);fe.y+=bt(4*F+O*.13)*.012,n.point(fe,K[O].clone().multiplyScalar(j%2?.89:1),0,0,O===4||O===5?.61:.12)})}let y=i%3===2?c:h;M(u(.25,.25,.5),.66,.18,.148,y),M(u(.25,.26,.54),.53,-.31,.11,y),M(u(.57,.28,.57),.4,.38,.117,y),M(u(.45,.19,.65),.38,.13,.089,y);function x(S,_,v){let R=u(t(-.35,.35),.72,1).normalize(),I=Rt(0,1,0).cross(R).normalize(),U=R.clone().cross(I);for(let V=0;V<2;V++){let k=V?7:11;for(let K=0;K<k;K++){let z=pn*((K+.43*V)/k)+t(-.085,.085),B=_*t(.91,1.12),j=I.clone().multiplyScalar(Ht(z)).addScaledVector(U,bt(z)),O=R.clone().cross(j);n.grid(4,5,!1,(W,Z)=>{let F=2*W-1,ee=B*(V?.205:.23)*Yr(Math.max(0,bt(Z*2.48)),.59),fe=S.clone().addScaledVector(j,B*(.085+(Z-.06*F*F)*(V?.49:.92))).addScaledVector(O,ee*F).addScaledVector(R,_*(Z*(V?.83:.48)+.16*Z*Z+.042*F*F)),he=fs(v[0],v[2],Z*.61+.09*O.y).lerp(v[3],.36*Yr(Z,4));n.point(fe,he,.024*Z*Z,z,.22*Z)})}}let G=S.clone().addScaledVector(R,_*.47);n.grid(10,5,!0,(V,k)=>{let K=pn*V,z=G.clone().addScaledVector(R,-_*.24*Ht(Math.PI*k)).addScaledVector(I,_*.23*bt(Math.PI*k)*Ht(K)).addScaledVector(U,_*.23*bt(Math.PI*k)*bt(K));n.point(z,fs(pi(14636288),f,k),0,0,.45)}),s.push([G.clone().addScaledVector(R,_*.44),f,_*1.57,.31])}x(u(-.5,.44,.71),.296,c),x(u(-.96,.28,.55),.172,i%2?l:c),x(u(.93,.22,.59),.211,c);for(let S=0;S<15;S++){let _=S/14,v=pn*_;p(u(-.12+.12*Ht(v),.17,.78+.1*bt(v)),t(.16,.44),.23*Ht(v),.058,c)}let T={value:r},E=new Xe(n.finish(),f_(T)),A=rm(s);return E.scale.x=A.scale.x=.935,e.add(E,A),{root:e,animate(S){T.value=r+S*1.38}}}var{sin:Qe,cos:Ke,PI:Xt,sqrt:lm,max:hm,min:am}=Math,Vi=2*Xt,fa=16774845,Rf=16759864,ua=16777206,mn=(i,e,t)=>new Se(i).lerp(new Se(e),Math.max(0,Math.min(1,t))),Qs=(i,e)=>Array.from({length:i},(t,n)=>e(n*Vi/i,n)),fm=(...i)=>new H(...i);function cm(i){let e=[],t=[],n=[];function s(A,S,_,v){let R=e.length/3,I=_?A:A+1;for(let U=0;U<=S;U++)for(let G=0;G<I;G++){let[V,k,K,z]=v(G/A,U/S,G,U),B=z.isColor?z:new Se(z);if(e.push(V,k,K),t.push(B.r,B.g,B.b),U===S||G===A)continue;let j=R+U*I+G,O=_&&G===A-1?j+1-A:j+1;n.push(j,O,j+I,O,O+I,j+I)}}function r(A,S,_,v,R,I,U,G=8,V=5){s(G,V,!0,(k,K)=>{let z=Vi*k,B=Qe(Xt*K);return[A+v*B*Ke(z),S-R*Ke(Xt*K),_-I*B*Qe(z),U]})}function o(A,S,_,v=8){let R=new Dn(A.map(G=>fm(...G))),I=new Ii(R,v,S,5,!1),U=I.attributes.position;s(5,v,!0,(G,V,k,K)=>{let z=K*6+k;return[U.getX(z),U.getY(z),U.getZ(z),_]}),I.dispose()}function a(A,S,_,v=3){s(A.length,v,!0,(R,I,U)=>{let[G,V]=A[U];return _(S[0]+I*(G-S[0]),S[1]+I*(V-S[1]),I,U)})}function l(A,S,_,v,R=0,I=ua){let U=Qs(8,(G,V)=>{let k=V%2?.23:1;return[.74*k*v*Ke(G+R),k*v*Qe(G+R)]});a(U,[0,0],(G,V,k)=>[A+G,S+V,_+.018*(1-k),I],1)}function c(A){return[Qe(A)**3,(13*Ke(A)-5*Ke(2*A)-2*Ke(3*A)-Ke(4*A))/16+.12]}function h(A,S,_,v,R,I,U,G){let V=Qs(12,k=>[R*Qe(k),I*(1-Ke(k))*.5]);a(V,[0,I*.44],(k,K,z)=>[A+k*Ke(v)-K*Qe(v),S+K*Ke(v)+k*Qe(v),_+.1*I*(1-z*z),mn(U,G,K/I*.88+.12*k/R)],2)}function f(){let A=[[0,1.04],[.17,.7],[.28,.76],[.23,.29],[.44,.47],[.47,.35],[.82,.55],[.73,.23],[.9,.23],[.62,-.01],[.96,-.045],[.86,-.17],[1,-.24],[.52,-.4],[.64,-.57],[.15,-.5],[0,-.58]];A.push(...A.slice(1,-1).reverse().map(([S,_])=>[-S,_])),a(A,[0,-.31],(S,_,v,R)=>{let I=mn(11673127,16735507,.5+.58*_+.17*S);return I.lerp(new Se(16764725),v*v*(.48+.26*_+.18*Qe(R*2))),[S,_,.095*(1-v*v)+.12*S*S+.025*v*Ke(3*R),I]}),o([[-.19,-1,.04],[0,-.49,.104],[.015,.21,.135],[0,.91,.06]],.021,16760912);for(let S of[-1,1])o([[0,-.34,.13],[S*.35,.015,.134],[S*.76,.48,.121]],.016,16761687),o([[0,-.34,.127],[S*.39,-.23,.14],[S*.87,-.21,.127]],.014,16759117)}function u(){let A=Qs(10,(S,_)=>{let v=_%2?.53:1;return[v*Qe(S),v*Ke(S)]});for(let S of[-1,1])a(A,[0,0],(_,v,R,I)=>{let U=mn(16746772,16775329,.65+.47*v-.21*_);return[_,v,S*(.34*(1-R)+.08*Qe(Xt*R)*(I%2?-.26:1)),U.multiplyScalar(I%2?.77:1.12)]},3);l(-.25,.3,.275,.19,-.12),r(-.1,.49,.23,.042,.042,.038,ua)}function d(){let A=_=>-.285+.54*_*_+.09*_,S=[[.26,.58],[.44,.72],[.62,.34],[.85,.61]];for(let _ of[-1,1]){let v=S.map(([I,U])=>[I+.05*_,U]),R=[0,.1,.3,.5,.7,.89,1];for(let[I]of v)R.push(I-.019,I,I+.025);R.sort((I,U)=>I-U),s(3,R.length-1,!1,(I,U,G,V)=>{let k=R[V],K=v.find(W=>W[0]===k),z=I*(K?K[1]:1)*Math.pow(Qe(Xt*k),.6),B=A(k)+z*_*(_>0?.35:.49),j=-.71+k*1.77+z*(.22+.24*k),O=mn(_>0?7445986:13549567,ua,.34+.57*I+.11*k);return[B,j,.065*z*z-.04*k*k,O]})}o([[-.28,-1.09,0],[-.285,-.71,.012],[-.21,-.16,.03],[.017,.47,.023],[.339,1.06,-.02]],.026,16768133,15)}function g(){let A=Qs(24,S=>[.62*Qe(S)*(1+.3*Ke(S)),.9*Ke(S)-.16*Math.pow(hm(0,Ke(S)),14)]);a(A,[0,-.55],(S,_,v)=>{let R=mn(1260733,4249343,.62+.54*_);return R.lerp(new Se(14809087),v*v*v*.51),[S,_,.71*S*S+.18*_*_+.055*Qe(6*S),R]},5),o([[0,-.78,.14],[.01,-.13,.03],[.09,.43,.074]],.022,10280959),r(-.28,.39,.095,.084,.084,.079,12385023),r(-.3,.41,.178,.032,.032,.024,ua)}function b(){for(let A=0;A<6;A++){let S=A*Xt/3,_=(I,U)=>[I*Ke(S)-U*Qe(S),I*Qe(S)+U*Ke(S),0];o([_(0,0),_(0,.99)],.044,14876671,2);for(let I of[-1,1])o([_(0,.49),_(.235*I,.744)],.037,12122879,2),o([_(0,.27),_(.16*I,.36)],.032,ua,2);let[v,R]=_(0,.98);r(v,R,0,.074,.074,.074,13302271,6,3),o([_(0,.35),_(.303,.175)],.021,9034751,2)}r(0,0,0,.209,.209,.122,7522815,6,3),l(0,0,.135,.174)}function m(){o([[.018,-.012,-.06],[.14,-.68,-.134],[.35,-1,-.13],[.44,-.98,-.12]],.033,5484629);for(let A=0;A<4;A++){let S=(A+.5)*Xt/2,_=Qs(24,c);a(_,[0,.23],(v,R,I)=>{let U=.43*v,G=.48+.459*R,V=A===0?mn(13662999,16769104,G):mn(358215,11069764,G+.15*v);return[U*Ke(S)-G*Qe(S),.1+U*Qe(S)+G*Ke(S),.18*(1-I*I)+.1*U*U,V]},4),o([[0,.1,.039],[-.38*Qe(S),.1+.38*Ke(S),.191],[-.688*Qe(S),.1+.688*Ke(S),.169]],.018,16774310)}r(0,.1,.1,.104,.104,.074,16768359),l(-.51,.64,.18,.117)}function p(){let A=Qs(36,c);for(let S of[1,-1])s(36,7,!0,(_,v,R)=>{let I=Qe(v*Xt/2),U=A[R][0]*I,G=A[R][1]*I,V=mn(14093921,16746682,.52+.4*G-.26*U);return[U,.21+.914*G,S*.503*Ke(v*Xt/2),V]});l(-.53,.547,.416,.147,-.32),o([[-.72,.56,.306],[-.65,.7,.318],[-.5,.78,.325]],.037,16772572),o([[0,-.63,0],[.085,-.94,0],[-.035,-1.27,.042],[.061,-1.57,0]],.014,fa,12),a([[0,-.57],[.117,-.85],[-.13,-.82]],[0,-.76],(S,_)=>[S,_,.042,16459894],1),r(0,-.676,.016,.081,.053,.044,Rf)}function M(){o([[.04,1,0],[-.09,.46,0],[.035,.02,0],[-.045,-.51,0],[.021,-.94,0]],.017,5412461),h(0,.77,0,1.34,.124,.55,1143127,10088877),h(.016,.81,0,-1.68,.13,.44,3633256,9825670);for(let A=0;A<10;A++){let S=A%2?1:-1,_=.985-A*.054,v=S*(.24-.022*A),R=.65-.168*A,I=.028*A,U=mn(13470463,5712832,A/11);o([[0,R+.094,I-.02],[v,R,I]],.012,12095714,2),h(v,R,I,2.42,.145*_,.52*_,U,15382015),h(v,R,I,-2.42,.145*_,.52*_,U,12358911),h(v,R-.046,I+.069,Xt,.16*_,.39*_,7422155,14862591),r(v,R-.068,I+.095,.079*_,.052*_,.037,fa,6,3)}}function y(){s(20,14,!0,(S,_)=>{let v=S*Vi,R=Qe(Xt*_),I=-Ke(Xt*_),U=mn(9768999,16726571,.38+.47*I+.19*Qe(v*6));return[.788*R*Ke(v),.788*I-.17,-.788*R*Qe(v),U]});for(let S of[-1,1])s(32,2,!0,(_,v)=>{let R=_*Vi,I=S*(.17+.068*Ke(8*R)+.078*v),U=lm(.807**2-I*I);return[Ke(R)*U,I-.17,-Qe(R)*U,mn(Rf,fa,v)]});for(let S of[0,.82,-.82])l(.805*Qe(S),-.17,.818*Ke(S),.132,0,fa);s(16,1,!0,(S,_)=>[.185*Ke(S*Vi),.567+.16*_,-.185*Qe(S*Vi),mn(10511895,16772230,_)]),o(Qs(13,S=>[.126*Ke(S),.861+.154*Qe(S),0]).concat([[.126,.861,0]]),.027,Rf,16),l(-.427,.261,.523,.124,.34)}function x(){let A=S=>.71*Qe(S*Xt)*(.61+.78*S);s(20,14,!0,(S,_)=>{let v=S*Vi,R=A(_),I=-Ke(_*Xt),U=mn(13174321,16734033,_*.73-.16*Ke(v));return[R*Ke(v),.85*I-.11,-R*Qe(v),U]});for(let S=0;S<5;S++){let _=.23+.126*S,v=-.11-.85*Ke(_*Xt),R=A(_),I=[6,8,10,11,10][S];for(let U=0;U<I;U++){let G=(U+.5*(S%2))*Vi/I;r(R*Ke(G),v,-R*Qe(G),.036,.063,.036,16767605,5,3)}}o([[0,.6,0],[.032,.884,0],[.18,1,0]],.054,5541425);for(let S=0;S<7;S++){let _=Vi*S/7;s(2,5,!1,(v,R)=>{let I=(2*v-1)*.193*Qe(Xt*R),U=.736*R;return[I*Ke(_)+U*Qe(_),.807-.375*R*R+.055*Qe(Xt*R),U*Ke(_)-I*Qe(_),mn(2651676,11527754,R)]})}l(-.43,.294,.575,.142,.29)}let T=[null,f,u,null,d,g,b,m,p,M,y,x][i];T?T():l(0,0,0,1,0,fa);let E=new Ze;return E.setAttribute("position",new Oe(e,3)),E.setAttribute("color",new Oe(t,3)),E.setIndex(n),E.computeVertexNormals(),E}function um(i){let e=new mt;if(i===0||i===3)return{root:e,animate(){}};let t=[0,7,8,0,6,9,10,6,5,5,5,6][i],n=[0,.101,.093,0,.12,.101,.081,.096,.104,.133,.103,.096][i],s=[1,4,5,6].includes(i),r=i===8,o=[2,8,10,11].includes(i)?39:22,a=new ri(cm(i),new Qt({vertexColors:!0,side:vt,transparent:!0,opacity:.98,alphaTest:.001,specular:o===39?11833440:3164266,shininess:o,fog:!1}),t);a.material.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.26*diffuseColor.rgb;`)};let l=new ri(cm(-1),new Ut({vertexColors:!0,side:vt,transparent:!0,opacity:.84,depthWrite:!1,fog:!1}),9);for(let d of[a,l])d.material.forceSinglePass=!0,d.material.depthWrite=!1,d.instanceMatrix.setUsage(Jh),d.boundingSphere=new Dt(fm(0,0,0),1.56),e.add(d);let c=[0,[16764524,16751749],[16764806,16775898],0,[11852799,15325946],[7532031,12430335],[11594751,15265278],[11467519,16052126],[16768238,16756211],[15977215,11327231],[16767129,16759244],[16758741,16771492]][i],h=[];for(let d of[a,l]){let g=d===l;for(let b=0;b<d.count;b++){let m=(b+i)%2?1:-1,p=2.39996*b+.823*i+(g?3.46:0),M=(Math.floor(b/2)+(b%2?.36:.62))/Math.ceil((d.count-b%2)/2),y=g?.65:.605,x=.345*Qe(p*1.82);h.push({mesh:d,i:b,phase:p,light:g,sign:m,lane:M,x:m*(.795+.112*Ke(p*1.43)-.29*x+(g?.042*Qe(p):0)),y:y*(1-2*M),z:x,size:g?.024+.008*Ke(p):n*(.72+.15*Ke(b*2.09+.34*i)),speed:.74+.16*Ke(p*1.66)}),d.setColorAt(b,new Se(b%3===0?16777215:c[b%2]).multiplyScalar(g?1.25:1.14))}}let f=new dt;function u(d){let g=d,b=Math.abs(e.scale.x)||1,m=Math.abs(e.scale.y)||1,p=Math.abs(e.scale.z)||1,M=m*am(1,lm(b/m));for(let y of h){let{mesh:x,i:T,phase:E,light:A,lane:S,size:_,speed:v,sign:R}=y,I=g*v+E,U=y.y+.072*Qe(I*.74),G=_;if(!A&&(s||r)){let B=(S+g*(r?.083:i===6?.108:.094))%1;U=(1-2*B)*.69*(r?-1:1);let j=am(1,B*10,(1-B)*10);G*=hm(.001,j*j*(3-2*j))}A&&(G*=.63+.37*Qe(2.25*I)),i===2&&!A&&(G*=.96+.085*Qe(2.06*I));let V=A?.17:i===9?.24:i===8||i===10?.2:.48,k=A?.18:s?.55:i===7?.47:.17,K=V*Qe(I+.35)+R*.16;!A&&(i===6||i===2)&&(K+=R*I*(i===6?.61:.29)),!A&&(i===1||i===5||i===7)&&(K+=E),f.rotation.set(.38*k*Ke(I*1.34),k*Qe(I*1.26),K),f.position.set(y.x+.044*Qe(I*1.21),U,y.z+.061*Ke(.67*I)),f.scale.setScalar(G),f.updateMatrix();let z=f.matrix.elements;for(let B=0;B<12;B+=4)z[B]*=M/b,z[B+1]*=M/m,z[B+2]*=M/p;x.setMatrixAt(T,f.matrix)}a.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0}return u(0),{root:e,animate:u}}var mi=16760922,jr=16770980,Wi=16776170,dm=11009023,da=Math.PI*2,pm=["shell","cocoa-paw","star","flukes","sword","heart","snowflake","clover","rose-paw","violet","gingerbread","strawberry"];function gn(...i){let e=new as;e.moveTo(...i[0]);for(let t of i.slice(1))t.length===6?e.bezierCurveTo(...t):t.length===4?e.quadraticCurveTo(...t):e.lineTo(...t);return e.closePath(),e}function u_(i){return gn([0,.62*i],[-.48*i,1.32*i,-1.22*i,.73*i,-.89*i,0],[-.74*i,-.33*i,-.24*i,-.73*i,0,-.9*i],[.24*i,-.73*i,.74*i,-.33*i,.89*i,0],[1.22*i,.73*i,.48*i,1.32*i,0,.62*i])}function mm(i){(!Number.isInteger(i)||!pm[i])&&(i=0);let e=[],t=[],n=[],s=[],r=new H,o=new H,a=new Se,l=new Se(16774606);function c(B,j,O=0,W=0,Z=0,F=0){F&&B.rotateZ(F);let{position:ee,normal:fe}=B.attributes,he=e.length/3,be=j===mi||j===jr,oe=Array.isArray(j),ie=new Se(oe?j[0]:j),ge=oe?new Se(j[1]):null;B.computeBoundingBox();let ye=B.boundingBox,me=Math.max(.01,ye.max.y-ye.min.y),C=Math.max(.01,ye.max.x-ye.min.x),ae=oe&&B.type==="ExtrudeGeometry";for(let D=0;D<ee.count;D++){r.fromBufferAttribute(ee,D),o.fromBufferAttribute(fe,D);let Y=(r.y-ye.min.y)/me;if(a.copy(ie),oe){if(a.lerp(ge,1-Y).multiplyScalar(1.34),ae&&o.z>0){let N=(r.x-ye.min.x)/C;o.x+=(N-.5)*.59*o.z,o.y+=(Y-.5)*.68*o.z,o.normalize()}}else be||a.multiplyScalar(1.44);if(be){let N=.5+.5*Math.cos(o.x*5.3+o.y*4.2+(r.x+O)*.047);a.lerp(l,.47*N**5),a.multiplyScalar(1.34+.21*Y+.14*o.z)}e.push(r.x+O,r.y+W,r.z+Z),t.push(o.x,o.y,o.z),n.push(a.r,a.g,a.b)}let X=B.getIndex();if(X)for(let D of X.array)s.push(he+D);else for(let D=0;D<ee.count;D++)s.push(he+D);B.dispose()}function h(B,j,O,W,Z,F,ee=0,fe=0,he=0){let be=Z<.4,oe=be?4:Math.min(11,Math.max(5,Math.round(78/B.curves.length))),ie=new Go(B,{steps:1,depth:W,curveSegments:oe,bevelEnabled:!0,bevelSize:Z,bevelThickness:F,bevelSegments:be?1:3});c(ie,j,ee,fe,O,he)}function f(B,j,O=0,W=0,Z=0,F=4,ee=0){h(B,mi,ee-4,6,F,2.6,O,W,Z),h(B,j,ee+3,.9,F*.34,2.75,O,W,Z)}function u(B,j,O,W,Z,F,ee,fe=0){let he=Math.max(W,Z)>7?18:10;c(new oi(1,he,he/2+1).scale(W,Z,F),ee,B,j,O,fe)}function d(B,j,O,W,Z,F,ee,fe=0){u(B,j,O,W+1.6,Z+1.6,F*.68,mi,fe),u(B,j,O+1.7,W,Z,F,ee,fe)}function g(B,j,O,W){let Z=new Dn(B.map(([F,ee])=>new H(F,ee,j)));c(new Ii(Z,B.length*3,O,6,!1),W)}function b(B,j,O,W){let Z=W,F=Z*.18,ee=gn([0,Z],[F,F,.81*Z,0],[F,-F,0,-Z],[-F,-F,-.81*Z,0],[-F,F,0,Z]);h(ee,Wi,O,.4,.2,.4,B,j)}function m(B,j,O,W=4,Z=-.5){u(B,j,O,W*.42,W,.68,Wi,Z)}function p(B,j){u(B,j-1,.4,5,4,4,mi),c(new Wo(6.4,2.25,8,24),mi,B,j+6.4,.2)}function M(){let B=gn([0,35],[8,41,15,39,19,33],[30,35,35,30,36,23],[45,23,50,14,47,6],[55,-1,48,-11,43,-14],[31,-22,21,-25,12,-34],[8,-40,-8,-40,-12,-34],[-21,-25,-31,-22,-43,-14],[-48,-11,-55,-1,-47,6],[-50,14,-45,23,-36,23],[-35,30,-30,35,-19,33],[-15,39,-8,41,0,35]);f(B,[16767935,15813749]);for(let j=-3;j<=3;j++){let O=j*.31,W=31-Math.abs(j)*2.1,Z=32*Math.sin(O),F=32*Math.cos(O)-24;u(Z,F,6.2,7.9,W,3.8,[j%2===0?16759742:16772823,15557002],-O)}for(let j of[-1,1])for(let O=0;O<3;O++){let W=j*(O+.5)*.332;g([[j*2,-26],[24*Math.sin(W),24*Math.cos(W)-26],[58*Math.sin(W),58*Math.cos(W)-26]],8.8,.85,jr),u(58*Math.sin(W),58*Math.cos(W)-26,8.8,1.35,1.35,1.4,jr)}d(0,-19,8,11,11,9,[16777203,16760202]),m(-4,-15,17.4,2.7),p(0,36)}function y(B){let j=gn([0,28],[-7,42,-26,40,-27,21],[-47,29,-55,-3,-35,-10],[-47,-34,-27,-43,-13,-40],[0,-35,0,-35,13,-40],[27,-43,47,-34,35,-10],[55,-3,47,29,27,21],[26,40,7,42,0,28]);f(j,[16775649,16768954]);let O=B?[16752319,15411825]:[13138498,7747112];for(let Z of[-1,1])d(Z*33,5,7.4,8.7,12,4.6,O,-Z*.45),d(Z*12,19,7.4,10.3,13.6,5,O,-Z*.17),m(Z*12-2.5,24,13.7,2.35);let W=gn([0,3],[-11,3,-14,-7,-22,-13],[-35,-25,-22,-37,-9,-32],[-2,-29,2,-29,9,-32],[22,-37,35,-25,22,-13],[14,-7,11,3,0,3]);h(W,mi,6,2,2,1.3),h(W,O,8,1.3,.6,2.7),m(-10,-9,12.1,3.3),b(14,-20,12.1,4.2),p(0,30)}function x(){let B=[];for(let Z=0;Z<10;Z++){let F=Z*da/10,ee=Z%2===0?51:23.8;B.push(new Me(ee*Math.sin(F),ee*Math.cos(F)))}let j=new as,O=(Z,F)=>B[Z].clone().lerp(B[(Z+F+10)%10],Z%2===0?.28:.13),W=O(0,-1);j.moveTo(W.x,W.y);for(let Z=0;Z<B.length;Z++){let F=O(Z,1),ee=O((Z+1)%10,-1);j.quadraticCurveTo(B[Z].x,B[Z].y,F.x,F.y),j.lineTo(ee.x,ee.y)}f(j,[16775307,16747779],0,0,0,4.8),b(-9,7,6.9,10),m(2,19,7.3,3),u(16,-12,6.9,3.2,3.2,1.6,16772742),p(0,45)}function T(){let B=gn([0,3],[-14,26,-36,26,-51,29],[-47,7,-31,-8,-12,-11],[-7,-22,-11,-33,-14,-39],[0,-46,14,-41,18,-32],[11,-24,8,-18,11,-10],[34,-7,47,8,51,29],[33,25,15,27,0,3]);f(B,[7602167,34526]);for(let j of[-1,1])g([[j*4,-5],[j*18,6],[j*37,15]],6.9,1.6,dm),u(j*31,6,7,5,1.7,1.1,Wi,j*.58);g([[-10,-33],[0,-34],[13,-29]],7.1,1.6,jr),b(1,-19,6.8,6.8),p(0,4)}function E(){let j=(F,ee)=>[F*Math.cos(-.37)-ee*Math.sin(-.37),F*Math.sin(-.37)+ee*Math.cos(-.37)],O=gn([-6,-11],[6,-11],[6,-46],[-6,-46]);f(O,[8801960,4535180],0,0,-.37,3);for(let F of[-25,-33,-41])g([j(-7,F-1),j(7,F+1)],7,1.3,jr);let W=gn([0,54],[13,37],[11,-13],[-11,-13],[-13,37]);f(W,[15204351,6930423],0,0,-.37,3.7),h(gn([0,53],[12,37],[10,-13],[0,-13]),[8314111,3370186],6.65,.4,.1,.15,0,0,-.37),g([j(0,51),j(0,-8)],7.3,.85,Wi);let Z=gn([-29,-8],[-16,-13,-8,-8,0,-8],[8,-8,16,-13,29,-8],[34,-16,23,-23,0,-20],[-23,-23,-34,-16,-29,-8]);h(Z,mi,5,2.8,3.5,3,0,0,-.37),d(...j(0,-13),10,9,9,5,[16747923,14293338]),d(...j(0,-50),3.3,8,8,5,[16767117,15619922]),m(...j(-3,-10),16.3,2),p(...j(0,54))}function A(){f(u_(47),[5629695,1528036],0,0,0,4.6),g([[-32,17],[-26,26],[-18,28]],6.8,2,dm),m(-32,17,7.5,4,-.37),m(-18,28,7.5,3.3,-1.32),b(19,6,6.8,9),b(28,16,6.8,3.6),u(12,-6,7,1.6,1.6,1,Wi),p(0,32)}function S(){let B=new as;for(let j=0;j<6;j++){let O=j*da/6;[[-4,8],[-4,22],[-13,30],[-10,34],[-4,30],[-4,39],[-6,43],[0,50],[6,43],[4,39],[4,30],[10,34],[13,30],[4,22],[4,8]].forEach(([Z,F],ee)=>{let fe=[Z*Math.cos(O)+F*Math.sin(O),-Z*Math.sin(O)+F*Math.cos(O)];!ee&&!j?B.moveTo(...fe):B.lineTo(...fe)})}B.closePath(),f(B,[15269887,6873087],0,0,0,2.5);for(let j=0;j<6;j++){let O=j*da/6;u(43*Math.sin(O),43*Math.cos(O),7,2.55,3,1.35,Wi,O)}d(0,0,7,11,11,4.8,[9170943,1216479]),b(0,0,13.4,6.5),p(0,50)}function _(){g([[0,4],[2,-19],[6,-40],[13,-51]],-1,5.3,mi),g([[0,4],[2,-19],[6,-40],[13,-51]],2,3.1,2534759),u(13,-51,-1,5.3,5.3,5.3,mi);for(let B=0;B<4;B++){let j=(B+.5)*da/4,O=Math.cos(j),W=Math.sin(j),Z=gn([0,-21],[-18,-9,-23,8,-17,16],[-11,23,-3,18,0,13],[3,18,11,23,17,16],[23,8,18,-9,0,-21]);f(Z,[9828243,438141],-W*23,O*23,j,3.2,B%2*.15),u(-W*20,O*20,6.9,1.2,8,.9,13696916,j),m(-W*37-9*O,O*37-9*W,6.9,3.6,j-.63)}d(0,0,7,6,6,4,[16775103,15182402]),p(0,36)}function v(){for(let B=0;B<5;B++){let j=B*da/5,O=Math.sin(j),W=Math.cos(j);d(25*O,25*W,0,19.3,24.1,9.6,[15316479,8798437],-j);let Z=32*O-6*W,F=32*W+6*O;m(Z,F,10.65,3.5,-j-.5)}d(0,0,8,14,14,6,[16775313,16747037]),m(-4,6,14.8,3.5,-.5),p(0,49)}function R(){let B=gn([0,47],[-21,48,-28,26,-16,14],[-22,14,-28,18,-36,15],[-47,9,-43,-4,-34,-7],[-25,-10,-20,-6,-17,-10],[-17,-16,-30,-25,-28,-35],[-27,-47,-15,-49,-8,-42],[-4,-38,-3,-32,0,-29],[3,-32,4,-38,8,-42],[15,-49,27,-47,28,-35],[30,-25,17,-16,17,-10],[20,-6,25,-10,34,-7],[43,-4,47,9,36,15],[28,18,22,14,16,14],[28,26,21,48,0,47]);f(B,[14914374,11821096]);for(let j of[-1,1])u(j*8,30,7,2.65,3.35,1.8,4727070),u(j*13,24,7,3.45,2.15,1.1,16742546),g([[j*29,15],[j*32,10],[j*28,4],[j*32,-1],[j*29,-7]],7,1.9,Wi),g([[j*6,-37],[j*12,-34],[j*15,-30],[j*21,-30],[j*26,-27]],7,2,Wi);g([[-6,24],[0,21],[6,24]],7,1.55,Wi),g([[-14,11],[0,8],[14,11]],7,2.8,14890320),u(9,4,7.6,3.6,7.1,1.75,14890320,.4),d(0,-3,7,3.75,3.75,2.3,43397),d(0,-15,7,3.75,3.75,2.3,15216983),p(0,47)}function I(){let B=gn([0,27],[-23,34,-44,26,-40,1],[-36,-24,-12,-46,0,-46],[12,-46,36,-24,40,1],[44,26,23,34,0,27]);f(B,[16742528,15405639]);let j=gn([0,38],[-5,45,-12,46,-19,44],[-20,38,-16,32,-14,30],[-23,33,-34,27,-36,20],[-30,16,-16,16,-10,20],[-11,14,-6,10,0,7],[6,10,11,14,10,20],[16,16,30,16,36,20],[34,27,23,33,14,30],[16,32,20,38,19,44],[12,46,5,45,0,38]);h(j,mi,4.5,2.5,2.7,2),h(j,[9562723,897909],7.1,1.4,.65,2);let O=[[0,-33],[-10,-21],[10,-21],[-22,-8],[0,-8],[22,-8],[-29,6],[-12,3],[12,3],[29,6]];for(let[W,Z]of O)u(W,Z,7,2.15,3.45,1.7,jr,W*.014);m(-23,10,7.1,4.2,-.65),b(21,8,7.3,4.1),p(0,39)}[M,()=>y(!1),x,T,E,A,S,_,()=>y(!0),v,R,I][i]();let U=new Ze;U.setAttribute("position",new Oe(e,3)),U.setAttribute("normal",new Oe(t,3)),U.setAttribute("color",new Oe(n,3)),U.setIndex(s),U.center();let G=U.boundingBox.getSize(new H),V=1/Math.max(G.x,G.y);U.scale(V,V,V),U.computeBoundingSphere();let k=new Qt({vertexColors:!0,specular:13548185,shininess:52}),K=new mt;K.name="charm-"+pm[i];let z=new Xe(U,k);return z.name=K.name+"-enamel",K.add(z),K}var gm=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 880" width="600" height="880" stroke-linejoin="round" stroke-linecap="round">
<title>\u84DD\u6D77\u56DE\u6E38 \xB7 BLUE TIDE</title>
<defs>
 <linearGradient id="bt-deep" x1=".08" x2=".92" y2="1">
  <stop stop-color="#234f8b"/><stop offset=".18" stop-color="#102e66"/>
  <stop offset=".39" stop-color="#045c8b"/><stop offset=".68" stop-color="#0c477f"/>
  <stop offset=".91" stop-color="#102358"/><stop offset="1" stop-color="#045776"/>
 </linearGradient>
 <radialGradient id="bt-water" cx=".5" cy=".515" r=".5">
  <stop stop-color="#8dfade"/><stop offset=".23" stop-color="#49e3d9"/>
  <stop offset=".50" stop-color="#20aeca"/><stop offset=".67" stop-color="#0a76ab"/>
  <stop offset=".9" stop-color="#125597" stop-opacity=".5"/><stop offset="1" stop-color="#131c60" stop-opacity="0"/>
 </radialGradient>
 <linearGradient id="bt-gold" x1="0" y1=".3" x2="1" y2=".43">
  <stop stop-color="#be8140"/><stop offset=".09" stop-color="#ffe695"/><stop offset=".18" stop-color="#fffdea"/>
  <stop offset=".27" stop-color="#ffc965"/><stop offset=".4" stop-color="#c08532"/><stop offset=".46" stop-color="#ffe29c"/>
  <stop offset=".61" stop-color="#fffce8"/><stop offset=".68" stop-color="#ffd877"/><stop offset=".81" stop-color="#c88b38"/>
  <stop offset=".92" stop-color="#fffad3"/><stop offset="1" stop-color="#edb565"/>
 </linearGradient>
 <linearGradient id="bt-letter" x1=".22" x2=".26" y2="1">
  <stop stop-color="#ffc474"/><stop offset=".2" stop-color="#fff2b0"/><stop offset=".41" stop-color="#fffeed"/>
  <stop offset=".62" stop-color="#fff9d7"/><stop offset=".72" stop-color="#ffe192"/><stop offset=".9" stop-color="#fff6ca"/><stop offset="1" stop-color="#ffd67f"/>
 </linearGradient>
 <linearGradient id="bt-crest" x1="0" x2=".93" y1=".65" y2=".33">
  <stop stop-color="#bde0fc"/><stop offset=".14" stop-color="#f1d2f5"/><stop offset=".25" stop-color="#ffffe1"/>
  <stop offset=".39" stop-color="#91f4e8"/><stop offset=".53" stop-color="#46ccde"/>
  <stop offset=".72" stop-color="#9ee9eb"/><stop offset=".84" stop-color="#ffedb1"/><stop offset="1" stop-color="#a4ecf4"/>
 </linearGradient>
 <linearGradient id="bt-swell" x1=".7" x2=".35" y1=".05" y2="1">
  <stop stop-color="#b2fff0"/><stop offset=".13" stop-color="#42cbca"/><stop offset=".32" stop-color="#1888ae"/>
  <stop offset=".59" stop-color="#075490"/><stop offset="1" stop-color="#132957"/>
 </linearGradient>
 <linearGradient id="bt-shadow" x1="0" y1="0" x2="0" y2="1">
  <stop stop-color="#144a89" stop-opacity="0"/><stop offset=".48" stop-color="#062758" stop-opacity=".93"/>
  <stop offset="1" stop-color="#081f53"/>
 </linearGradient>
 <linearGradient id="bt-seal" x1="0" x2="0" y2="1">
  <stop stop-color="#8bcde1"/><stop offset=".13" stop-color="#197b97"/>
  <stop offset=".36" stop-color="#1d6991"/><stop offset=".67" stop-color="#124578"/>
  <stop offset=".77" stop-color="#255f8b"/><stop offset=".82" stop-color="#78d8ed"/>
  <stop offset=".89" stop-color="#246186"/><stop offset="1" stop-color="#062353"/>
 </linearGradient>
 <linearGradient id="bt-fold" x1="0" x2="1" y2="0">
  <stop stop-color="#071739" stop-opacity=".66"/><stop offset=".008" stop-color="#e0ffff" stop-opacity=".49"/>
  <stop offset=".017" stop-color="#c7f5ff" stop-opacity=".19"/><stop offset=".028" stop-color="#0b1c45" stop-opacity=".42"/>
  <stop offset=".046" stop-color="#fff" stop-opacity=".13"/><stop offset=".081" stop-color="#0a2443" stop-opacity=".17"/>
  <stop offset=".116" stop-color="#fff" stop-opacity=".21"/><stop offset=".15" stop-color="#fff" stop-opacity=".025"/>
  <stop offset=".237" stop-color="#d7f9ff" stop-opacity=".09"/><stop offset=".28" stop-color="#d7f9ff" stop-opacity="0"/>
  <stop offset=".33" stop-color="#06213f" stop-opacity=".08"/><stop offset=".5" stop-color="#203887" stop-opacity="0"/>
  <stop offset=".66" stop-color="#fff1eb" stop-opacity=".08"/><stop offset=".741" stop-color="#eafffa" stop-opacity="0"/>
  <stop offset=".836" stop-color="#081131" stop-opacity=".17"/><stop offset=".884" stop-color="#fff" stop-opacity=".23"/>
  <stop offset=".915" stop-color="#fff" stop-opacity=".02"/><stop offset=".939" stop-color="#081530" stop-opacity=".25"/>
  <stop offset=".966" stop-color="#cafcfd" stop-opacity=".29"/><stop offset=".977" stop-color="#0b2c45" stop-opacity=".43"/>
  <stop offset=".99" stop-color="#fff" stop-opacity=".56"/><stop offset="1" stop-color="#0b1037" stop-opacity=".45"/>
 </linearGradient>
 <linearGradient id="bt-glaze" x1="0" x2=".85" y1=".16" y2=".8">
  <stop stop-color="#fff" stop-opacity=".02"/><stop offset=".19" stop-color="#90e9ff" stop-opacity=".01"/>
  <stop offset=".29" stop-color="#fff7b2" stop-opacity=".07"/><stop offset=".37" stop-color="#a2ffea" stop-opacity=".15"/>
  <stop offset=".40" stop-color="#fff" stop-opacity=".035"/><stop offset=".44" stop-color="#80ffff" stop-opacity=".09"/>
  <stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".73" stop-color="#fff" stop-opacity=".03"/>
  <stop offset=".91" stop-color="#f4b9f5" stop-opacity=".11"/><stop offset="1" stop-color="#85ffe9" stop-opacity=".05"/>
 </linearGradient>
 <radialGradient id="bt-pearl" cx=".32" cy=".24" r=".86">
  <stop stop-color="white"/><stop offset=".27" stop-color="#fffeeb"/><stop offset=".50" stop-color="#c8f5f6"/>
  <stop offset=".75" stop-color="#b594dc"/><stop offset=".94" stop-color="#efbffd"/><stop offset="1" stop-color="#ebfff8"/>
 </radialGradient>
 <radialGradient id="bt-orb" cx=".59" cy=".63" r=".67">
  <stop stop-color="#66eafe" stop-opacity=".04"/><stop offset=".47" stop-color="#81ecff" stop-opacity=".14"/>
  <stop offset=".66" stop-color="#c2bff8" stop-opacity=".46"/><stop offset=".78" stop-color="#fcf4cf" stop-opacity=".79"/>
  <stop offset=".89" stop-color="#b5fdeb" stop-opacity=".55"/><stop offset="1" stop-color="white"/>
 </radialGradient>
 <radialGradient id="bt-flash">
  <stop stop-color="#fff"/><stop offset=".24" stop-color="#fff5b8" stop-opacity=".44"/><stop offset=".6" stop-color="#95fff6" stop-opacity=".16"/>
  <stop offset="1" stop-color="#bbfaff" stop-opacity="0"/>
 </radialGradient>
 <pattern id="bt-crimp" patternUnits="userSpaceOnUse" width="7.5" height="8">
  <path d="M1 0V8" stroke="#001830" stroke-opacity=".45" stroke-width="2.4"/>
  <path d="M3 0V8" stroke="#f5feff" stroke-opacity=".54" stroke-width="1.4"/>
  <path d="M5 0V8" stroke="#9ee2f8" stroke-opacity=".21" stroke-width="1.4"/>
  <path d="M0 4H7.5" stroke="#070b31" stroke-opacity=".18"/>
  <path d="M0 5H7.5" stroke="#dcf9ff" stroke-opacity=".24"/>
 </pattern>
 <pattern id="bt-metal" patternUnits="userSpaceOnUse" width="7.5" height="4.5">
  <path d="M0 0H7.5" stroke="#fff" stroke-opacity=".27"/>
  <path d="M0 1.5H7.5" stroke="#0b1e3c" stroke-opacity=".29"/>
  <path d="M3 2.7H6" stroke="#baf8ff" stroke-opacity=".14"/>
 </pattern>
 <pattern id="bt-stars" width="164" height="132" patternUnits="userSpaceOnUse">
  <g fill="#ffffe5">
   <circle cx="12" cy="9" r="1.2"/><circle cx="87" cy="32" r="1.6"/><circle cx="123" cy="102" r=".9"/>
   <circle cx="40" cy="104" r="1.4"/><circle cx="75" cy="117" r=".8"/><circle cx="139" cy="62" r="1.35"/>
   <circle cx="55" cy="16" r=".85"/><circle cx="25" cy="81" r=".7"/><circle cx="52" cy="67" r="1.1"/>
   <circle cx="31" cy="33" r=".91"/><circle cx="115" cy="15" r=".74"/><circle cx="118" cy="88" r="1.05"/>
  </g>
 </pattern>
 <g id="bt-star">
  <circle fill="url(#bt-flash)" r="29"/>
  <path d="M0-24C2-6 3-3 17 0C3 3 2 6 0 24C-2 6-3 3-17 0C-3-3-2-6 0-24Z" fill="url(#bt-letter)"/>
  <path d="M-8-8L8 8M-8 8L8-8" stroke="#fff5cb" stroke-width="1.6"/>
  <circle fill="white" r="2.8"/>
 </g>
 <g id="bt-bubble">
  <circle r="18" fill="url(#bt-orb)" stroke="#e4fffb" stroke-width="1.4"/>
  <path d="M-13-4Q-10-13-3-13" fill="none" stroke="#fff" stroke-width="3"/>
  <circle cx="2" cy="-13" r="1.8" fill="#fff"/>
  <path d="M5 14Q12 11 14 5" fill="none" stroke="#fff1c8" stroke-width="1.6"/>
 </g>
 <g id="bt-shell">
  <path d="M-4 25Q-49 4-42-13Q-41-19-34-19Q-37-33-23-33Q-20-44-8-39Q0-48 8-39Q20-44 23-33Q37-33 34-19Q41-19 42-13Q49 4 4 25L13 31H-13Z" fill="url(#bt-gold)" stroke="#ffe690" stroke-width="1.8"/>
  <g stroke="#9e6239" stroke-width="1.8" fill="none">
   <path d="M-34-19Q-25 7-3 21M-23-33Q-17-4-2 21M-8-39Q-9-16 0 22"/>
   <path d="M34-19Q25 7 3 21M23-33Q17-4 2 21M8-39Q9-16 0 22"/>
  </g>
  <path fill="none" stroke="#fffae4" stroke-width="2.1" d="M-30-17Q-24 2-4 19M-19-31Q-13-7-2 20M-5-37Q-6-19 0 20M30-17Q24 2 4 19M19-31Q13-7 2 20M5-37Q6-19 0 20"/>
  <circle cy="20" r="9" fill="url(#bt-pearl)" stroke="#fff4bb" stroke-width="1.2"/>
 </g>
 <g id="bt-band">
  <path fill="url(#bt-seal)" d="M0 0H600V52H0Z"/>
  <path fill="url(#bt-crimp)" d="M0 0H600V41H0Z"/>
  <path d="M0 9H600M0 33H600M0 41H600M0 46H600" stroke="#041338" stroke-opacity=".38" stroke-width="1.5"/>
  <path d="M0 10H600M0 35H600M0 42H600M0 48H600" stroke="#ddfcff" stroke-opacity=".56"/>
 </g>
 <text id="bt-name" x="300" y="231" text-anchor="middle" font-family="STKaiti,Kaiti SC,KaiTi,Songti SC,SimSun,serif" font-weight="bold" font-size="90" letter-spacing="6" dx="3">\u84DD\u6D77\u56DE\u6E38</text>
 
 <radialGradient id="bt-finBlue" cx=".34" cy=".15" r=".82"><stop stop-color="#8dfaff"/><stop offset=".58" stop-color="#3ec4fa"/><stop offset="1" stop-color="#347ddd"/></radialGradient>
 <radialGradient id="bt-lagoon" cx=".60" cy=".12" r=".83"><stop stop-color="#d4fffc"/><stop offset=".32" stop-color="#79efff"/><stop offset=".66" stop-color="#4dc5fb"/><stop offset="1" stop-color="#4780e9"/></radialGradient>
 <linearGradient id="bt-milk" x2=".3" y2="1"><stop stop-color="#fffdf0"/><stop offset=".5" stop-color="#f6ffff"/><stop offset=".95" stop-color="#b2e8ff"/></linearGradient>
 <linearGradient id="bt-sunny" x2=".2" y2="1"><stop stop-color="#fff9b0"/><stop offset=".52" stop-color="#ffde75"/><stop offset="1" stop-color="#ffae51"/></linearGradient>
 <linearGradient id="bt-iris" x2="0" y2="1"><stop stop-color="#071942"/><stop offset=".62" stop-color="#0f3771"/><stop offset="1" stop-color="#2f83b6"/></linearGradient>
 <radialGradient id="bt-blush"><stop stop-color="#fc809f"/><stop offset=".68" stop-color="#ff9ba9"/><stop offset="1" stop-color="#ffa6b6" stop-opacity="0"/></radialGradient>
 <g id="bt-dolphin">
<g stroke="#195f9e" stroke-width="3.5">
 <path d="M115 106 Q139 110 141 132 C143 144 164 129 157 104 L149 91" fill="url(#bt-finBlue)"/>
 <path d="M70 64 Q75 51 59 36 C56 31 59 28 67 29 Q95 31 105 47" fill="url(#bt-finBlue)"/>
 <path d="M66 33Q79 35 86 41" stroke="#bdfffd" fill="none" stroke-width="3"/>
 <g>
  <path d="M50 132 C52 114 24 96 11 111 C24 114 20 134 38 138 C42 156 65 151 71 166 C82 152 71 131 50 132Z" fill="url(#bt-finBlue)"/>
  <path d="M18 110Q30 107 38 119M57 136Q67 139 70 148" stroke="#d0ffff" stroke-width="3" fill="none"/>
 </g>
 <path d="M39 132 C38 100 48 77 69 60 C83 49 95 42 107 35 C140 15 179 28 185 61 C202 54 220 62 203 80 C186 98 166 109 134 112 C103 115 64 105 50 135" fill="url(#bt-lagoon)"/>
 <path d="M46 133 C75 77 123 97 166 81 C178 76 196 69 205 70 C198 87 169 105 133 110 C96 114 67 101 48 135Z" stroke="none" fill="url(#bt-milk)"/>
 <path d="M127 34 C144 28 162 32 170 45 M190 66Q197 63 202 65" stroke-width="4.2" stroke="#fcffff" fill="none"/>
 <path d="M51 100Q58 78 80 63" stroke-width="4" stroke="#bbffff" fill="none"/>
 <path d="M39 131Q42 134 41 137" stroke-width="3.4" stroke="#2464ac" fill="none"/>
 <path d="M203 74 Q187 90 165 80 Q170 95 183 88 Q191 84 196 79" fill="#ff91a0" stroke="#143463" stroke-width="2.7"/>
 <path d="M162 81 Q165 77 168 79" stroke="#173565" stroke-width="2.7" fill="none"/>
 <ellipse cx="135" cy="84" rx="18" ry="9.8" fill="url(#bt-blush)" stroke="none" transform="rotate(-10 135 84)"/>
 <path d="M129 84L131 81M135 84L137 81M141 83L143 80" stroke="#fff4e9" stroke-width="1.9" opacity=".83"/>
 <g stroke="none">
  <ellipse cx="151" cy="67" rx="11.6" ry="13" fill="url(#bt-iris)" stroke="#0c3362" stroke-width="1.9"/>
  <circle cx="147" cy="62.5" r="4.45" fill="white"/>
  <circle cx="156.6" cy="69" r="2.4" fill="#fffbed"/>
  <path d="M147 75Q151 78 155 74" stroke="#6cdeff" stroke-width="2.1" fill="none"/>
 </g>
 <path d="M138 49Q144 44 151 47" stroke-width="2.5" fill="none" opacity=".72"/>
 <g>
  <path d="M119 97 C114 113 82 130 75 124 C71 119 88 93 102 89" fill="url(#bt-finBlue)" stroke-width="3.1"/>
  <path d="M82 116 Q88 103 101 96" fill="none" stroke-width="3.1" stroke="#c6ffff"/>
 </g>
 <g>
 <path d="M103 27 Q109 10 116 29 Q136 29 121 43 Q126 65 107 52 Q90 62 94 44 Q78 29 99 30Z" fill="url(#bt-sunny)" stroke="#e78938" stroke-width="2.5" transform="rotate(16 107 39)"/>
 <path d="M106 31L110 27M97 32l-3 1" stroke="#fffdeb" stroke-width="3"/>
 </g>
 <g fill="#fff" stroke="none">
 <path d="M79 68Q80 77 88 77Q80 78 79 86Q78 78 70 77Q78 76 79 68"/>
 <circle cx="90" cy="69" r="2.7"/><circle cx="65" cy="89" r="2.2"/><circle cx="121" cy="70" r="2.25"/><circle cx="175" cy="50" r="2"/>
 </g>
</g>
 </g>
</defs>
<path fill="url(#bt-deep)" d="M0 0H600V880H0Z"/>
<path fill="url(#bt-water)" d="M0 0H600V880H0Z"/>
<path fill="url(#bt-stars)" opacity=".6" d="M0 112H600V830H0Z"/>
<g transform="translate(300 489) rotate(-25)">
 <circle r="203" fill="none" stroke="url(#bt-gold)" stroke-width="2.1"/>
 <circle r="197" fill="none" stroke="#fff4cf" stroke-width="1.7" stroke-dasharray=".3 8"/>
 <circle r="185" fill="none" stroke="#8bfced" stroke-opacity=".56" stroke-width="1.1"/>
</g>
<g transform="translate(300 461) rotate(-25)">
 <ellipse rx="267" ry="117" fill="none" stroke="#694416" stroke-opacity=".44" stroke-width="4"/>
 <ellipse rx="267" ry="117" fill="none" stroke="url(#bt-gold)" stroke-width="2.6"/>
 <ellipse rx="279" ry="111" fill="none" stroke="#f8ffdb" stroke-width="1.3"/>
 <ellipse rx="287" ry="109" fill="none" stroke="#ffdf88" stroke-dasharray="1.3 14" stroke-width="2"/>
 <circle cx="267" r="10.2" fill="url(#bt-pearl)" stroke="#ffe491" stroke-width="2"/>
 <circle cx="-267" r="8.2" fill="url(#bt-pearl)" stroke="#ffe491" stroke-width="2"/>
</g>
<g>
<use href="#bt-star" transform="translate(513 467) scale(0.55)" opacity=".71"/>
<use href="#bt-star" transform="translate(132 340) scale(0.34)" opacity=".71"/>
<use href="#bt-star" transform="translate(354 668) scale(0.50)" opacity=".71"/>
<use href="#bt-star" transform="translate(384 304) scale(0.48)" opacity=".71"/>
<use href="#bt-star" transform="translate(114 568) scale(0.37)" opacity=".71"/>
<use href="#bt-star" transform="translate(511 498) scale(0.55)" opacity=".71"/>
<use href="#bt-star" transform="translate(153 317) scale(0.30)" opacity=".71"/>
<use href="#bt-star" transform="translate(322 674) scale(0.52)" opacity=".71"/>
<use href="#bt-star" transform="translate(412 290) scale(0.45)" opacity=".71"/>
<use href="#bt-star" transform="translate(100 540) scale(0.41)" opacity=".71"/>
<use href="#bt-star" transform="translate(503 529) scale(0.54)" opacity=".71"/>
<use href="#bt-star" transform="translate(178 297) scale(0.26)" opacity=".71"/>
<use href="#bt-star" transform="translate(290 675) scale(0.54)" opacity=".71"/>
<use href="#bt-star" transform="translate(438 309) scale(0.42)" opacity=".71"/>
<use href="#bt-star" transform="translate(92 510) scale(0.44)" opacity=".71"/>
<use href="#bt-star" transform="translate(492 558) scale(0.53)" opacity=".71"/>
<use href="#bt-star" transform="translate(205 281) scale(0.28)" opacity=".71"/>
<use href="#bt-star" transform="translate(258 671) scale(0.55)" opacity=".71"/>
<use href="#bt-star" transform="translate(461 331) scale(0.38)" opacity=".71"/>
<use href="#bt-star" transform="translate(87 479) scale(0.47)" opacity=".71"/>
<use href="#bt-star" transform="translate(476 585) scale(0.51)" opacity=".71"/>
<use href="#bt-star" transform="translate(235 297) scale(0.32)" opacity=".71"/>
<use href="#bt-star" transform="translate(227 663) scale(0.55)" opacity=".71"/>
<use href="#bt-star" transform="translate(480 356) scale(0.35)" opacity=".71"/>
<use href="#bt-star" transform="translate(88 448) scale(0.49)" opacity=".71"/>
<use href="#bt-star" transform="translate(456 609) scale(0.49)" opacity=".71"/>
</g>
<path fill="url(#bt-swell)" d="M-5 476Q61 423 101 472C41 438 56 545 229 560C350 571 499 553 601 421L601 830H-5Z"/>
<g fill="none" stroke="url(#bt-crest)" opacity=".57">
 <path d="M-5 477 Q42 455 79 499 C197 597 447 589 610 414" stroke-width="2.8"/>
 <path d="M-5 482 Q45 461 81 505 C197 602 447 593 610 423" stroke-width="1"/>
 <path d="M-5 487 Q48 467 83 511 C197 607 447 597 610 432" stroke-width="1"/>
 <path d="M-5 492 Q51 473 85 517 C197 612 447 601 610 441" stroke-width="1"/>
 <path d="M-5 497 Q54 479 87 523 C197 617 447 605 610 450" stroke-width="2.8"/>
 <path d="M-5 502 Q57 485 89 529 C197 622 447 609 610 459" stroke-width="1"/>
 <path d="M-5 507 Q60 491 91 535 C197 627 447 613 610 468" stroke-width="1"/>
 <path d="M-5 512 Q63 497 93 541 C197 632 447 617 610 477" stroke-width="1"/>
 <path d="M-5 517 Q66 503 95 547 C197 637 447 621 610 486" stroke-width="2.8"/>
 <path d="M-5 522 Q69 509 97 553 C197 642 447 625 610 495" stroke-width="1"/>
 <path d="M-5 527 Q72 515 99 559 C197 647 447 629 610 504" stroke-width="1"/>
 <path d="M-5 532 Q75 521 101 565 C197 652 447 633 610 513" stroke-width="1"/>
 <path d="M-5 537 Q78 527 103 571 C197 657 447 637 610 522" stroke-width="2.8"/>
 <path d="M-5 542 Q81 533 105 577 C197 662 447 641 610 531" stroke-width="1"/>
 <path d="M-5 547 Q84 539 107 583 C197 667 447 645 610 540" stroke-width="1"/>
 <path d="M-5 552 Q87 545 109 589 C197 672 447 649 610 549" stroke-width="1"/>
</g>
<path fill="url(#bt-swell)" d="M-4 552C85 659 238 609 368 561C531 498 520 454 481 468C529 414 590 451 604 523L604 831H-4Z"/>
<path d="M-4 550C85 655 238 609 368 561C531 498 520 454 481 468C529 414 590 451 604 523" fill="none" stroke="url(#bt-gold)" stroke-width="4"/>
<g fill="none" opacity=".86">
 <path d="M-6 559 C125 675 419 561 493 502 Q561 394 609 547" stroke="url(#bt-gold)" stroke-width="2.6"/>
 <path d="M-6 563 C125 679 421 571 496 507 Q561 400 609 552" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 567 C125 683 423 581 499 512 Q561 406 609 557" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 571 C125 687 425 591 502 517 Q561 412 609 562" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 575 C125 691 427 601 505 522 Q561 418 609 567" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 579 C125 695 429 611 508 527 Q561 424 609 572" stroke="url(#bt-crest)" stroke-width="2.6"/>
 <path d="M-6 583 C125 699 431 621 511 532 Q561 430 609 577" stroke="url(#bt-gold)" stroke-width="0.85"/>
 <path d="M-6 587 C125 703 433 631 514 537 Q561 436 609 582" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 591 C125 707 435 641 517 542 Q561 442 609 587" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 595 C125 711 437 651 520 547 Q561 448 609 592" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 599 C125 715 439 661 523 552 Q561 454 609 597" stroke="url(#bt-crest)" stroke-width="2.6"/>
 <path d="M-6 603 C125 719 441 671 526 557 Q561 460 609 602" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 607 C125 723 443 681 529 562 Q561 466 609 607" stroke="url(#bt-gold)" stroke-width="0.85"/>
 <path d="M-6 611 C125 727 445 691 532 567 Q561 472 609 612" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 615 C125 731 447 701 535 572 Q561 478 609 617" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 619 C125 735 449 711 538 577 Q561 484 609 622" stroke="url(#bt-crest)" stroke-width="2.6"/>
 <path d="M-6 623 C125 739 451 721 541 582 Q561 490 609 627" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 627 C125 743 453 731 544 587 Q561 496 609 632" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 631 C125 747 455 741 547 592 Q561 502 609 637" stroke="url(#bt-gold)" stroke-width="0.85"/>
 <path d="M-6 635 C125 751 457 751 550 597 Q561 508 609 642" stroke="url(#bt-crest)" stroke-width="0.85"/>
 <path d="M-6 639 C125 755 459 761 553 602 Q561 514 609 647" stroke="url(#bt-crest)" stroke-width="2.6"/>
 <path d="M-6 643 C125 759 461 771 556 607 Q561 520 609 652" stroke="url(#bt-crest)" stroke-width="0.85"/>
</g>
<path fill="url(#bt-shadow)" d="M0 563H600V830H0Z"/>
<g transform="translate(300 443) rotate(-8) scale(1.93) translate(-110 -90)">
 <use href="#bt-dolphin" transform="translate(0 2)"/>
</g>
<g fill="none">
 <path d="M53 543C81 678 357 550 506 404" stroke="#8d632c" stroke-width="4" opacity=".68"/>
 <path d="M53 541C81 676 357 548 506 402" stroke="url(#bt-gold)" stroke-width="3.4"/>
 <path d="M56 550C85 686 381 535 474 447" stroke="#ffffd6" stroke-width="1.5"/>
 <path d="M73 582C156 649 388 522 465 466" stroke="#fff5af" stroke-width="2" stroke-dasharray=".6 9"/>
</g>
<g>
 <use href="#bt-star" transform="translate(99 326) scale(1.27)"/>
 <use href="#bt-star" transform="translate(74 357) scale(.55)"/>
 <use href="#bt-star" transform="translate(462 293) scale(.86)"/>
 <use href="#bt-star" transform="translate(548 338) scale(.9)"/>
 <use href="#bt-star" transform="translate(366 504) scale(1.35)"/>
 <use href="#bt-star" transform="translate(397 515) scale(.56)"/>
 <use href="#bt-star" transform="translate(491 539) scale(1.19)"/>
 <use href="#bt-star" transform="translate(73 609) scale(.68)"/>
 <use href="#bt-star" transform="translate(223 578) scale(.81)"/>
 <use href="#bt-bubble" transform="translate(76 404) scale(1.14)"/>
 <use href="#bt-bubble" transform="translate(113 381) scale(.55)"/>
 <use href="#bt-bubble" transform="translate(97 435) scale(.38)"/>
 <use href="#bt-bubble" transform="translate(528 403) scale(.66)"/>
 <use href="#bt-bubble" transform="translate(506 429) scale(.36)"/>
 <use href="#bt-bubble" transform="translate(442 551) scale(.84)"/>
 <use href="#bt-bubble" transform="translate(473 559) scale(.46)"/>
 <use href="#bt-bubble" transform="translate(155 326) scale(.6)"/>
</g>
<g fill="none" stroke="url(#bt-gold)">
 <path stroke-width="2.6" d="M329 128H519Q521 158 553 158V771Q521 771 519 802H332M268 802H81Q79 771 47 771V158Q79 158 81 128H271"/>
 <path stroke-width="1.2" d="M243 120H526Q528 151 561 151V777Q528 777 526 810H354M246 810H74Q72 777 39 777V151Q72 151 74 120H246"/>
</g>
<g>
 <use href="#bt-star" transform="translate(300 131) scale(.76)"/>
 <circle cx="274" cy="128" r="3" fill="#ffe492"/><circle cx="326" cy="128" r="3" fill="#ffe492"/>
 <use href="#bt-name" fill="#061d45" transform="translate(0 5)" stroke="#072e58" stroke-width="6"/>
 <use href="#bt-name" fill="#dea657" transform="translate(0 2)" stroke="#ae642d" stroke-width="2"/>
 <use href="#bt-name" fill="url(#bt-letter)" stroke="url(#bt-letter)" stroke-width="1.7"/>
 <path d="M180 265H95M420 265H505" stroke="#f6da89" stroke-width="1.8"/>
 <path d="M96 261L100 265 96 269 92 265ZM504 261L508 265 504 269 500 265Z" fill="#ffe799"/>
 <text x="300" y="273" dx="3" text-anchor="middle" font-family="Georgia,Times New Roman,serif" font-size="24" font-weight="bold" letter-spacing="6" fill="#fff5c6" stroke="#0d5281" paint-order="stroke" stroke-width="3">BLUE TIDE</text>
</g>
<g id="bt-trim" fill="none" stroke-linecap="round">
 <path d="M46 653Q113 760 269 770M45 667Q98 760 263 774M46 684Q104 776 242 779M47 713Q118 786 216 783" stroke="url(#bt-gold)" stroke-width="1.7"/>
 <path d="M45 641C105 746 177 758 261 763" stroke="#a3ebe8" stroke-dasharray=".6 8" stroke-width="2.4"/>
 <path d="M80 682Q175 660 264 672" stroke="url(#bt-gold)" stroke-width="1.5"/>
 <path d="M89 672Q170 652 227 662" stroke="#a3ebe8"/>
 <path d="M173 720H138" stroke="#ffd67f" stroke-width="1.4"/>
 <use href="#bt-star" transform="translate(173 720) scale(.6)"/>
 <use href="#bt-star" transform="translate(85 638) scale(.57)"/>
 <use href="#bt-shell" transform="translate(103 682) rotate(-32) scale(.9)"/>
 <use href="#bt-bubble" transform="translate(143 640) scale(.42)"/>
 <circle cx="264" cy="672" r="3" fill="#ffe295"/>
 <circle cx="269" cy="770" r="3" fill="#ffe295"/>
</g>
<use href="#bt-trim" transform="translate(600 0) scale(-1 1)"/>
<use href="#bt-star" transform="translate(300 669) scale(.85)"/>
<circle cx="300" cy="770" r="12" stroke="url(#bt-gold)" stroke-width="1.7" fill="url(#bt-pearl)"/>
<use href="#bt-star" transform="translate(292 764) scale(.44)"/>
<path d="M265 802Q274 796 283 802T301 802T319 802T337 802" stroke="#fff3bd" stroke-width="2" fill="none"/>
<use href="#bt-band"/>
<use href="#bt-band" transform="translate(600 880) rotate(180)"/>
<path d="M0 52H600V105H0Z" fill="#14839c"/>
<path d="M0 52H600V105H0Z" fill="url(#bt-metal)"/>
<g fill="none" stroke="url(#bt-gold)" stroke-width="2">
 <path d="M0 58H600M0 96H600"/>
 <path d="M93 78H221M379 78H507" stroke="#ffe69a"/>
 <path d="M228 74Q238 69 248 74T268 74T288 74M312 74Q322 69 332 74T352 74T372 74" stroke="#ffecb2"/>
 <path d="M228 81Q238 76 248 81T268 81T288 81M312 81Q322 76 332 81T352 81T372 81" stroke="#ffecb2"/>
</g>
<use href="#bt-star" transform="translate(300 77) scale(.73)"/>
<use href="#bt-star" transform="translate(91 77) scale(.48)"/>
<use href="#bt-star" transform="translate(509 77) scale(.48)"/>
<path d="M0 106H600" stroke="#001337" stroke-width="5"/>
<path d="M0 105H600" stroke="#e8fff8" stroke-width="2" stroke-dasharray="8 5"/>
<path d="M600 88L570 105 600 122Z" fill="#ffeca0" stroke="#fff9cb" stroke-width="2.4"/>
<path d="M570 95L559 105 570 115M556 95L545 105 556 115" stroke="#ffeca0" fill="none" stroke-width="4.4"/>
<path fill="url(#bt-glaze)" d="M0 0H600V880H0Z"/>
<path fill="url(#bt-fold)" d="M0 0H600V880H0Z"/>
</svg>
`;function p_(){let i=document.createElement("canvas");i.width=240,i.height=320;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,15,320);t.addColorStop(0,"#60c4c9"),t.addColorStop(1,"#153468"),e.fillStyle=t,e.fillRect(0,0,240,320),e.strokeStyle="#fff1cb",e.lineWidth=2,e.strokeRect(10,10,220,300);for(let n=0;n<4;n++)e.beginPath(),e.ellipse(120,160,49,30,n*Math.PI/4,0,Math.PI*2),e.stroke();return e.fillStyle="#ffedb5",e.beginPath(),e.arc(120,160,10,0,Math.PI*2),e.fill(),bm(i)}function bm(i){let e=new Pt(i);return e.colorSpace=Ct,e.anisotropy=4,e.needsUpdate=!0,e}function xm(i){let e=p_(),t=i.map(([f],u)=>({url:window.diveImages?.[f]||"assets/"+f+(u?".webp":".svg")})),n={url:window.diveImages?.wrapper||"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(gm)},s=!1;function r(f){f.attempt=0,f.retryAt=0}function o(){t.forEach(r)}window.addEventListener("online",o);function a(f,u){if(s||f.map||f.image||f.retryAt>performance.now())return;let d=new Image;f.image=d;let g=f.attempt||0;d.decoding="async",d.fetchPriority=u?"high":"low";function b(m){s||f.image!==d||(clearTimeout(f.timer),f.image=null,d.onload=d.onerror=null,m&&d.naturalWidth&&d.naturalHeight?f.map=bm(d):(f.attempt=g+1,f.retryAt=performance.now()+([350,1750,8e3][g]??6e4)))}d.onload=()=>b(!0),d.onerror=()=>b(!1),f.timer=setTimeout(()=>{b(!1),d.removeAttribute("src")},18e3),d.src=g&&!f.url.startsWith("data:")?f.url+"?dive-retry="+g:f.url}function l(f,u=!1){if(u&&a(n,!0),a(t[f],!0),!u&&f===t.length-1)for(let d of t.slice(1))a(d,!1)}function c(f,u){let d=u?n:t[f];return d.map||a(d,!0),d.map||e}function h(){s=!0,window.removeEventListener("online",o);for(let f of[...t,n])clearTimeout(f.timer),f.map?.dispose(),f.image&&(f.image.onload=f.image.onerror=null,f.image.removeAttribute("src"));e.dispose()}return{prepare:l,face:c,dispose:h,back:e}}function Cf(i,e){if(e===Qh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zr||e===sa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===zr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ll=class extends hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Qf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ni.extractUrlBase(e);o=Ni.resolveURL(c,this.path)}else o=Ni.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sm){try{o[$e.KHR_BINARY_GLTF]=new Zf(e)}catch(f){s&&s(f);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new su(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case $e.KHR_MATERIALS_UNLIT:o[f]=new Uf;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[f]=new Jf(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[f]=new $f;break;case $e.KHR_MESH_QUANTIZATION:o[f]=new eu;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function m_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Df=class{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Wt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new jn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Qo(h),c.distance=f;break;case"spot":c=new Ko(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),qi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Uf=class{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let s=[];e.color=new Se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}},kf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(a[0],a[1],a[2],Wt),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yf=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},jf=class{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Kf=class{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Qf=class{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Nn.TRIANGLES&&c.mode!==Nn.TRIANGLE_STRIP&&c.mode!==Nn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let g of f){let b=new Ve,m=new H,p=new Bt,M=new H(1,1,1),y=new ri(g.geometry,g.material,u);for(let x=0;x<u;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&M.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,b.compose(m,p,M));for(let x in l)if(x==="_COLOR_0"){let T=l[x];y.instanceColor=new si(T.array,T.itemSize,T.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);dt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Sm="glTF",pa=12,vm={JSON:1313821514,BIN:5130562},Zf=class{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-pa,r=new DataView(e,pa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===vm.JSON){let c=new Uint8Array(e,pa+o,a);this.content=n.decode(c)}else if(l===vm.BIN){let c=pa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=nu[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=nu[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=Kr[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let b=d.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}f(d)},a,c,Wt,u)})})}},$f=class{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},eu=class{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}},Dl=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,g=e*c,b=g-c,m=-2*d+3*u,p=d-u,M=1-m,y=p-u+f;for(let x=0;x!==a;x++){let T=o[b+x+a],E=o[b+x+l]*h,A=o[g+x+a],S=o[g+x]*h;r[x]=M*T+y*E+m*A+p*S}return r}},g_=new Bt,tu=class extends Dl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return g_.fromArray(r).normalize().toArray(r),r}},Nn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_m={9728:Vt,9729:nn,9984:Nc,9985:Nr,9986:Vs,9987:Mn},ym={33071:ti,33648:wr,10497:is},Pf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},us={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},b_={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ps},If={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Li({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function Zs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function v_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function __(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function y_(i){let e,t=i.extensions&&i.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lf(t.attributes):e=i.indices+":"+Lf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Lf(i.targets[n]);return e}function Lf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function iu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function M_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var S_=new Ve,su=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Yo(this.options.manager):this.textureLoader=new Zo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Zs(r,a,s),qi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ni.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Pf[s.type],a=Kr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new At(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Pf[s.type],c=Kr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(d&&d!==f){let p=Math.floor(u/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(M);y||(b=new c(a,p*d,s.count*d/h),y=new Us(b,d/h),t.cache.add(M,y)),m=new ss(y,l,u%d/h,g)}else a===null?b=new c(s.count*l):b=new c(a,u,s.count*l),m=new At(b,l,g);if(s.sparse!==void 0){let p=Pf.SCALAR,M=Kr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,T=new M(o[1],y,s.sparse.count*p),E=new c(o[2],x,s.sparse.count*l);a!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,S=T.length;A<S;A++){let _=T[A];if(m.setX(_,E[A*l]),l>=2&&m.setY(_,E[A*l+1]),l>=3&&m.setZ(_,E[A*l+2]),l>=4&&m.setW(_,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=_m[u.magFilter]||nn,h.minFilter=_m[u.minFilter]||Mn,h.wrapS=ym[u.wrapS]||is,h.wrapT=ym[u.wrapT]||is,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Vt&&h.minFilter!==nn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(u,d){let g=u;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Pt(b);m.needsUpdate=!0,u(m)}),t.load(Ni.resolveURL(f,r.path),g,void 0,d)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),qi(f,o),f.userData.mimeType=o.mimeType||M_(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new rs,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Lr,Kt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Li}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[$e.KHR_MATERIALS_UNLIT]){let f=s[$e.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Se(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Wt),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Ct)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vt);let h=r.alphaMode||If.OPAQUE;if(h===If.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===If.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ut&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Ut&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ut){let f=r.emissiveFactor;a.emissive=new Se().setRGB(f[0],f[1],f[2],Wt)}return r.emissiveTexture!==void 0&&o!==Ut&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),qi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Zs(s,f,r),f})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Mm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=y_(c),f=s[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=Mm(new Ze,c,t),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?x_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,g=h.length;d<g;d++){let b=h[d],m=o[d],p,M=c[d];if(m.mode===Nn.TRIANGLES||m.mode===Nn.TRIANGLE_STRIP||m.mode===Nn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Eo(b,M):new Xe(b,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Nn.TRIANGLE_STRIP?p.geometry=Cf(p.geometry,sa):m.mode===Nn.TRIANGLE_FAN&&(p.geometry=Cf(p.geometry,zr));else if(m.mode===Nn.LINES)p=new Po(b,M);else if(m.mode===Nn.LINE_STRIP)p=new Fs(b,M);else if(m.mode===Nn.LINE_LOOP)p=new Io(b,M);else if(m.mode===Nn.POINTS)p=new Yn(b,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&__(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),qi(p,r),m.extensions&&Zs(s,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Zs(s,f[0],r),f[0];let u=new mt;r.extensions&&Zs(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Tt(Et.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new Ve;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Co(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(b))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],g=f[2],b=f[3],m=f[4],p=[];for(let M=0,y=u.length;M<y;M++){let x=u[M],T=d[M],E=g[M],A=b[M],S=m[M];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let _=n._createAnimationTracks(x,T,E,A,S);if(_)for(let v=0;v<_.length;v++)p.push(_[v])}return new Xo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,S_)});for(let d=0,g=f.length;d<g;d++)h.add(f[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Pr:c.length>1?h=new mt:c.length===1?h=c[0]:h=new dt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),qi(h,r),r.extensions&&Zs(n,h,r),r.matrix!==void 0){let f=new Ve;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new mt;n.name&&(r.name=s.createUniqueName(n.name)),qi(r,n),n.extensions&&Zs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)r.add(l[h]);let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof Kt||u instanceof Pt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];us[r.path]===us.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(us[r.path]){case us.weights:c=ai;break;case us.rotation:c=ci;break;case us.translation:case us.scale:c=li;break;default:switch(n.itemSize){case 1:c=ai;break;case 2:case 3:default:c=li;break}break}let h=s.interpolation!==void 0?b_[s.interpolation]:Is,f=this._getArrayFromAccessor(n);for(let u=0,d=l.length;u<d;u++){let g=new c(l[u]+"."+us[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=iu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ci?tu:Dl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function w_(i,e,t){let n=e.attributes,s=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new H(l[0],l[1],l[2]),new H(c[0],c[1],c[2])),a.normalized){let h=iu(Kr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new H,l=new H;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,g=u.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),u.normalized){let b=iu(Kr[u.componentType]);l.multiplyScalar(b)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Dt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Mm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=nu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return et.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),qi(i,e),w_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?v_(i,e.targets,t):i})}var wm=function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,o=WebAssembly.instantiate(a(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function a(p){for(var M=new Uint8Array(p.length),y=0;y<p.length;++y){var x=p.charCodeAt(y);M[y]=x>96?x-97:x>64?x-39:x+4}for(var T=0,y=0;y<p.length;++y)M[T++]=M[y]<60?n[M[y]]:(M[y]-60)*64+M[++y];return M.buffer.slice(0,T)}function l(p,M,y,x,T,E){var A=r.exports.sbrk,S=y+3&-4,_=A(S*x),v=A(T.length),R=new Uint8Array(r.exports.memory.buffer);R.set(T,v);var I=p(_,y,x,v,T.length);if(I==0&&E&&E(_,S,x),M.set(R.subarray(_,_+y*x)),A(_-A(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(p){var M={object:new Worker(p),pending:0,requests:{}};return M.object.onmessage=function(y){var x=y.data;M.pending-=x.count,M.requests[x.id][x.action](x.value),delete M.requests[x.id]},M}function g(p){for(var M="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),y=new Blob([M],{type:"text/javascript"}),x=URL.createObjectURL(y),T=0;T<p;++T)f[T]=d(x);URL.revokeObjectURL(x)}function b(p,M,y,x,T){for(var E=f[0],A=1;A<f.length;++A)f[A].pending<E.pending&&(E=f[A]);return new Promise(function(S,_){var v=new Uint8Array(y),R=u++;E.pending+=p,E.requests[R]={resolve:S,reject:_},E.object.postMessage({id:R,count:p,size:M,source:v,mode:x,filter:T},[v.buffer])})}function m(p){o.then(function(){var M=p.data;try{var y=new Uint8Array(M.count*M.size);l(r.exports[M.mode],y,M.count,M.size,M.source,r.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:y},[y.buffer])}catch(x){self.postMessage({id:M.id,count:M.count,action:"reject",value:x})}})}return{ready:o,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,M,y,x,T){l(r.exports.meshopt_decodeVertexBuffer,p,M,y,x,r.exports[c[T]])},decodeIndexBuffer:function(p,M,y,x){l(r.exports.meshopt_decodeIndexBuffer,p,M,y,x)},decodeIndexSequence:function(p,M,y,x){l(r.exports.meshopt_decodeIndexSequence,p,M,y,x)},decodeGltfBuffer:function(p,M,y,x,T,E){l(r.exports[h[T]],p,M,y,x,r.exports[c[E]])},decodeGltfBufferAsync:function(p,M,y,x,T){return f.length>0?b(p,M,y,h[x],c[T]):o.then(function(){var E=new Uint8Array(p*M);return l(r.exports[h[x]],E,p,M,y,r.exports[c[T]]),E})}}}();var ru;async function Tm(i,e,t){ru||(ru=T_()),await ru.show(i,e,t)}function T_(){let i=O=>window.blueText("museum."+O),e=document.createElement("dialog");e.id="cabinet",e.setAttribute("aria-labelledby","modelPlace");let t='<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>';e.innerHTML=`
 <div class="mnSky"></div>
 <div class="mnDial" aria-hidden="true"><i></i><b>\u2726</b><b>\u2726</b></div>
 <div class="mnName"><div class="mnEdition"><i></i><span></span><i></i></div><h2 id="modelPlace"></h2></div>
 <div class="mnBase" aria-hidden="true"></div>
 <canvas tabindex="0"></canvas>
 <button class="mnExit" aria-label="\u5173\u95ED\u5FAE\u666F\u9986" autofocus>\xD7</button>
 <button class="mnBack" aria-label="\u4E0A\u4E00\u666F">${t}</button>
 <button class="mnNext" aria-label="\u4E0B\u4E00\u666F">${t}</button>
 <div class="mnFoot"><div class="mnPair"><button></button><span>\u2727</span><button></button></div>
 <div class="mnHow"></div></div><button class="mnStatus" role="status"></button>`,document.body.append(e);let n=O=>e.querySelector(O),s=n("canvas"),r=n(".mnStatus"),o=[...e.querySelectorAll(".mnPair button")],a=matchMedia("(prefers-reduced-motion:reduce)"),l=new Xn,c=new Tt(32,1,.12,11),h=new Map,f,u,d,g=0,b=0,m,p=0,M=0,y=0,x=0,T,E=0,A=!0,S=0,_=0,v=0,R=1,I=()=>{let O=s.clientWidth,W=s.clientHeight;!O||!W||(f.setDrawingBufferSize(O,W,Math.min(devicePixelRatio||1,2.2,Math.sqrt(188e4/(O*W)))),c.aspect=O/W,c.updateProjectionMatrix(),A=!1)};new ResizeObserver(()=>{A=!0}).observe(s);function U(O){if(!e.open||!d||(m=requestAnimationFrame(U),document.hidden))return;let W=Math.min(.064,(O-y)/1e3);y=O,A&&I();let Z=(O-x)*.001;!T&&!a.matches&&O>v&&(p+=.14*W);let F=a.matches?1:1-Math.exp(-W*16);S+=(p-S)*F,_+=(M-_)*F;let ee=a.matches?1:Et.smoothstep(Z,0,.56);d.root.rotation.set(_+.075,S-.16*(1-ee),0,"XYZ");let fe=Math.max(d.width,.74),he=Math.min(1.19,1.22*c.aspect/fe);d.root.scale.setScalar(he*R*(.86+.14*ee)),d.root.position.y=.014*Math.sin(a.matches?0:O*.0019),d.animate(a.matches?0:Z,ee),c.position.set(0,.07,3.42),c.lookAt(0,0,0),f.render(l,c)}function G(){h.clear(),T=null,d&&(l.remove(d.root),d.material.dispose(),d=null)}function V(){n(".mnEdition span").textContent=i("title")+"   \xB7   "+String(g+1).padStart(2,"0")+" / 12",n("#modelPlace").textContent=window.places[g].name,o.forEach((O,W)=>{O.textContent=i(g+"."+W),O.setAttribute("aria-pressed",String(b===W))}),s.setAttribute("aria-label",o[b].textContent+"\uFF0C\u62D6\u52A8\u6216\u7528\u65B9\u5411\u952E\u65CB\u8F6C"),n(".mnHow").textContent=i("hint"),window.journey.dress(e,g),e.style.setProperty("--mnColor",window.places[g].color)}function k(O,W){g=(O+12)%12,b=W,G(),V(),u&&(cancelAnimationFrame(m),d=u(g,b),l.add(d.root),p=S=.08,M=_=0,R=1,T=null,x=y=performance.now(),v=x+1200,r.hidden=!0,e.dataset.model=d.key,A=!0,U(x))}let K=O=>{window.blueSound?.("paper",{gain:.29}),k(g+O,0)};n(".mnBack").onclick=()=>K(-1),n(".mnNext").onclick=()=>K(1),o.forEach((O,W)=>O.onclick=()=>{W!==b&&(window.blueSound?.("drop",{gain:.23}),k(g,W))}),n(".mnExit").onclick=()=>e.close(),e.onclose=()=>{E++,cancelAnimationFrame(m),G(),T=null,f?.clear()};function z(){let[O,W]=h.values();return Math.max(1,Math.hypot(O.x-W.x,O.y-W.y))}function B(){h.size===2?T={gap:z(),zoom:R}:h.size?T={...h.values().next().value,turn:p,pitch:M}:(T=null,v=performance.now()+3600)}s.onpointerdown=O=>{O.button||h.size===2||(h.set(O.pointerId,{x:O.clientX,y:O.clientY}),s.setPointerCapture(O.pointerId),B())},s.onpointermove=O=>{if(!h.has(O.pointerId))return;if(h.set(O.pointerId,{x:O.clientX,y:O.clientY}),T.gap){R=Et.clamp(T.zoom*z()/T.gap,.74,1.19);return}let W=Math.min(s.clientWidth,s.clientHeight);p=T.turn+(O.clientX-T.x)*6.3/W,M=Et.clamp(T.pitch+(O.clientY-T.y)*4/W,-1.12,1.12)},s.onpointerup=s.onlostpointercapture=s.onpointercancel=O=>{h.delete(O.pointerId)&&B()},s.ondblclick=()=>{p=M=0,R=1,v=performance.now()+2400},s.onwheel=O=>{O.ctrlKey||(O.preventDefault(),R=Et.clamp(R-O.deltaY*.001,.74,1.19))},e.onkeydown=O=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(O.key))return;O.stopPropagation(),O.preventDefault();let W=["ArrowLeft","ArrowUp"].includes(O.key)?-1:1;if(O.target!==s){O.repeat||K(W);return}O.key==="ArrowLeft"||O.key==="ArrowRight"?p+=W*.26:M=Et.clamp(M+W*.15,-1.12,1.12),v=performance.now()+3600};async function j(O,W,Z){let F=++E;e.open||e.showModal(),u=null,k(O,W),r.textContent=i("loading"),r.hidden=!1,r.disabled=!0;try{let ee=await Z();if(F!==E||!e.open)return;f||(f=new Wr({canvas:s,antialias:!0,alpha:!0})),u=ee,k(g,b)}catch(ee){if(F!==E)return;console.warn("Museum could not open",ee),r.textContent=i("retry"),r.disabled=!1,r.hidden=!1,r.onclick=()=>j(g,b,Z)}}return{show:j}}var A_=`
 varying vec3 N,eye;
 uniform float time,heat,alpha;
 uniform vec3 tint;
 float soft(float x,float w){return exp(-x*x/(w*w));}
 float fleck(vec2 q,vec2 size){
  vec2 p=q/size;
  return 1.-smoothstep(.68,1.2,length(p));
 }
 void main(){
  vec3 n=normalize(N),v=normalize(eye);
  vec3 u=normalize(cross(vec3(0.,1.,0.),v));
  vec2 p=vec2(dot(n,u),dot(n,cross(v,u)));
  float r=length(p),f=max(0.,dot(v,n));
  vec2 q=vec2(.8*p.x+.6*p.y,.8*p.y-.6*p.x);
  float drift=sin(.91*time)*.06;
  // Thin layers of nacre refract pink and cyan in different directions.
  float phase=10.6*f+2.1*q.x+sin(3.*q.y+time*.57)*1.1;
  float wing=.5+.5*sin(phase);
  vec3 opal=.79+.21*cos(phase+vec3(0.,2.2,4.2));
  vec3 ivory=mix(vec3(.98,.76,.76),vec3(1.,.995,.88),smoothstep(-.72,.6,q.y));
  vec3 base=mix(ivory,vec3(1.,.98,.9),.65*(1.-smoothstep(.15,.67,r)));
  vec3 pool=mix(vec3(.54,.64,.88),vec3(.46,.94,1.),wing);
  pool=mix(pool,tint,.16);
  base=mix(base,pool,.8*smoothstep(.42,.86,r)*(1.-smoothstep(-.68,.25,q.y)));
  base=mix(base,opal,.52*smoothstep(.40,.89,r));
  base+=.10*soft(r-.77-.05*q.x,.042)*opal;
  base+=.029*vec3(1.,.88,.64)*sin(phase*4.+q.y*5.)*smoothstep(.58,.95,r);
  // Soft studio reflection, a crisp catch light and a refracted crescent.
  base=mix(base,vec3(.51,.74,.96),.35*soft(q.y-.6,.19));
  base=mix(base,vec3(1.),.95*fleck(q-vec2(-.02+drift,.685),vec2(.405,.166)));
  base+=.62*fleck(q-vec2(.448+drift,.457),vec2(.098,.086));
  base+=.73*fleck(q-vec2(-.53+drift,.44),vec2(.075,.065));
  base+=.46*vec3(.78,1.,.99)*soft(length(q-vec2(.07,.018))-.826,.053)*smoothstep(.38,.84,-q.y);
  base+=.56*vec3(1.,.93,.8)*soft(r-.879,.022)*smoothstep(.22,.82,abs(q.x));
  // Hairline gold bezel with alternating shadow and mirror highlights.
  vec3 metal=mix(vec3(.67,.39,.19),vec3(1.,.93,.65),.5+.5*cos(7.*q.x+3.*q.y));
  base=mix(base,metal,smoothstep(.913,.967,r));
  base+=vec3(.67,.61,.45)*(soft(r-.936,.016)+soft(r-.994,.023));
  base+=heat*vec3(.13,.16,.18)*smoothstep(.5,.96,r);
  gl_FragColor=vec4(base,alpha);
 }`,E_=`
 varying vec2 p;
 uniform float time,heat,alpha,fold,unfold;
 const float PI=3.14159265;
 float stroke(float d,float w,float aa){
  return 1.-smoothstep(max(0.,w-aa*.54),w+aa*.57,abs(d));
 }
 mat2 spin(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
 float star(vec2 z,float w){
  vec2 t=abs(z)/w;
  float h=length(t);
  float d=t.x*t.y*26.+h;
  return 1.-smoothstep(.35,1.38,d)+.36*exp(-h*h*4.);
 }
 void main(){
  float r=length(p),aa=max(fwidth(p.x),.008);
  float a=atan(p.y,p.x),m=time*.31;
  float open=1.+.12*heat;
  float rail=1.25+.075*heat;
  float arc=pow(.5+.5*cos(a*2.-m),.73);
  float ring=stroke(r-1.066,.015,aa)*.86
    +stroke(r-rail,.017,aa)*(.12+.77*arc);
  float ticks=stroke(r-rail-.075,.049,aa)*smoothstep(.76,.97,cos((a-m*.23)*40.));
  ring+=ticks*.62;
  // The second orbit tilts slowly across the first. Only the external parts
  // of the trails show, keeping the number and the centre of the gem clear.
  vec2 z=spin(-.37-.21*sin(time*.45))*p/open;
  float orbit=length(z*vec2(.55,1.04));
  float blue=stroke(orbit-1.,.013,aa)*(.49+.24*cos(atan(z.y,z.x)-time*1.3));
  vec2 k=vec2(cos(m*2.7),sin(m*2.7))*vec2(1.82,.96);
  blue+=star(z-k,.236)*1.32;
  vec2 dial=spin(m+.10*sin(time))*p;
  vec2 d=abs(dial)-vec2(rail,0.);
  float jewels=star(d,.22+.07*heat);
  vec2 h=abs(dial.yx)-vec2(rail,0.);
  jewels+=star(h,.147);
  float diamond=stroke(abs(d.x)+abs(d.y)-.145,.022,aa);
  float glow=exp(-3.7*abs(r-1.1));
  vec3 gold=vec3(1.,.839,.47);
  vec3 color=mix(gold,vec3(.4,1.,1.),clamp(blue,0.,1.));
  color=mix(color,vec3(1.,1.,.92),clamp(jewels+blue*.65+ring*.28,0.,1.));
  float power=max(ring,blue)+jewels+diamond*.89+glow*(.21+.19*heat);
  power=clamp(power,0.,1.)*(1.-fold)*smoothstep(.975,1.02,r);
  if(unfold>0.){
   // Let a six-petalled seal unfold once, then dissolve edge first. Progress
   // comes from the camera rail so a cancelled drag rewinds the whole effect.
   float turn=a+unfold*1.82;
   float wave=pow(max(0.,sin(PI*unfold)),.72);
   float crest=1.04+2.14*unfold;
   float petal=.68+.32*cos(6.*turn);
   float filigree=stroke(r-crest*petal,.016,aa);
   float lace=stroke(r-crest*(1.04-.18*petal),.018,aa);
   float seal=stroke(r-crest,.028,aa)+stroke(r-crest-.126,.015,aa)*smoothstep(.28,.87,cos(60.*turn));
   float section=mod(turn+PI/6.,PI/3.)-PI/6.;
   float gems=star(vec2(r*cos(section)-crest,r*sin(section)),.34);
   float halo=exp(-abs(r-crest)*6.);
   float shine=(seal*.7+.76*filigree+.43*lace+gems+halo*.51)*wave;
   vec3 icy=mix(vec3(.36,1.,1.),vec3(1.,.79,.34),petal);
   vec3 rays=mix(icy,vec3(1.,1.,.93),min(1.,gems+seal*.62));
   color=mix(color,rays,smoothstep(.0,.4,shine));
   power=max(power,shine);
  }
  gl_FragColor=vec4(color,min(1.,power)*alpha);
 }`,R_=`
 attribute vec4 seed;
 uniform float time,heat,fold,bloom,alpha,pixels;
 varying vec3 color;
 varying float strength,angle,sharp;
 void main(){
  float k=seed.x,side=seed.y<.5?-1.:1.;
  float ring=step(k,.295);
  float scatter=1.-ring;
  float phase=seed.z*6.28318;
  float life=fract(time*(.22+.17*k)+seed.w);
  float pulse=pow(sin(life*3.14159),2.);
  float a=phase+side*(time*(.33+.14*k)+heat*.42+fold*1.85);
  float r=(1.31+.72*seed.w+.24*life+.22*heat)*(1.-fold*.59);
  float outwards=1.-pow(1.-bloom,3.);
  float b=phase+side*(outwards*.95-1.);
  vec3 cloud=vec3(cos(b),sin(b),seed.w-.5)*(1.35+2.74*k)*outwards;
  vec3 start=vec3(r*cos(a),r*sin(a)*.94,.75*sin(a*1.97+phase));
  vec3 point=mix(start,cloud,smoothstep(.0,.21,bloom));
  vec4 view=modelViewMatrix*vec4(point,1.);
  gl_Position=projectionMatrix*view;
  sharp=step(.68,seed.w);
  strength=alpha*mix(ring*pulse*(.78+heat*.35),pow(max(0.,sin(3.14159*pow(bloom,.69))),.88)*(.52+.48*seed.y),smoothstep(.0,.15,bloom));
  float size=(.135+.68*sharp+.13*seed.y)*(.54+.55*pulse+.22*heat+.26*sin(bloom*3.14));
  gl_PointSize=max(1.2,pixels*size*mix(1.,1.21- .59*bloom,scatter)*max(.16,strength));
  angle=side*.22*sin(time*2.+phase)+.54*bloom;
  color=seed.y<.33?vec3(.37,.99,1.):seed.y<.76?vec3(1.,.73,.29):vec3(1.,.67,.93);
 }`,C_=`
 varying vec3 color;
 varying float strength,angle,sharp;
 void main(){
  vec2 v=gl_PointCoord*2.-1.;
  float c=cos(angle),s=sin(angle);
  vec2 q=abs(mat2(c,s,-s,c)*v);
  float l=length(q);
  float ray=1.-smoothstep(.1,1.,l+q.x*q.y*31.);
  float core=max(sharp*ray,exp(-l*l*mix(5.,26.,sharp)));
  gl_FragColor=vec4(mix(color,vec3(1.,1.,.93),core),strength*(core+.29*exp(-l*l*4.)));
 }`;function ou(i){return new gt({transparent:!0,depthWrite:!0,uniforms:i,vertexShader:`
   varying vec3 N,eye;
   void main(){
    vec4 v=modelViewMatrix*vec4(position,1.);
    N=normalMatrix*normal;eye=-v.xyz;
    gl_Position=projectionMatrix*v;
   }`,fragmentShader:A_})}function Am(i,e,t){let n={time:{value:0},heat:{value:0},alpha:{value:0},fold:{value:0},bloom:{value:0},unfold:{value:0},pixels:{value:0},tint:{value:e.clone().convertLinearToSRGB()}};function s(f,u){return new gt({vertexShader:f,fragmentShader:u,uniforms:n,transparent:!0,depthWrite:!1})}let r=new Xe(new oi(1,48,32),ou(n)),o=new Xe(new rn(4.65,4.65),s(`
  varying vec2 p;
  uniform float unfold;
  void main(){p=position.xy*(1.+unfold*.64);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);}
 `,E_)),a=new Ze,l=[];for(let f=0;f<84;f++)l.push(f/84,f*.31373%1,f*.618033989%1,f*.42991%1);a.setAttribute("seed",new Oe(l,4)),a.setAttribute("position",new At(new Float32Array(84*3),3));let c=new Yn(a,s(R_,C_));c.frustumCulled=!1,i.add(o,r,c);let h=Et.smoothstep;return{pearl:r,halo:o,fireflies:c,tick(f,u,d,g,b,m,p,M,y){if(n.time.value=f+t*1.7,n.alpha.value=g,n.heat.value=p,n.fold.value=h(b,.05,.94),n.bloom.value=m,n.unfold.value=Math.min(1,Math.sqrt(y/.429)),n.pixels.value=M,o.visible=g>.01&&y<.429,c.visible=g>.01,!!c.visible)for(let x of[o,c])x.position.copy(r.position),x.quaternion.copy(u.quaternion),x.scale.setScalar(d)}}}var lu=[["reef","medusa"],["station","signal"],["orrery","pendant"],["bathysphere","ray"],["keep","crest"],["pharmacy","elixir"],["cottage","lantern"],["glade","sprite"],["wheel","balloon"],["arbour","chime"],["tree","ginger"],["bakery","patisserie"]],{smoothstep:au}=Et,{min:P_,sin:Fl,cos:I_,abs:cu,PI:L_}=Math,D_={reef:.54,wheel:-.13,orrery:.28,bathysphere:3.3,station:-2*L_/60},U_={crest:-.21,medusa:-.1,elixir:.13,ray:-.13,pendant:.06},F_=new Set(["medusa","ray","bathysphere","balloon","crest","elixir","sprite","ginger","chime","pendant"]),N_=new Set(["signal","pendant","crest","chime","ginger"]),Ul;async function k_(){if(window.miniatureData)return Uint8Array.from(atob(window.miniatureData),e=>e.charCodeAt(0)).buffer;for(let i=0;i<2;i++){let e=new AbortController,t=setTimeout(()=>e.abort(),14e3);try{let n=await fetch("assets/miniatures.glb"+(i?"?retry=1":""),{signal:e.signal});if(!n.ok)throw Error("Model HTTP "+n.status);return await n.arrayBuffer()}catch(n){if(i)throw n;await new Promise(s=>setTimeout(s,630))}finally{clearTimeout(t)}}}async function O_(){let i=await k_(),e=await new Ll().setMeshoptDecoder(wm).parseAsync(i,""),t=new Map(e.scene.children.map(n=>[n.name,n]));for(let n of lu.flat())if(!t.has(n))throw Error("Missing miniature "+n);return t}function Em(){return Ul||(Ul=O_().catch(i=>{throw Ul=null,i})),Ul}function B_(i){return new gt({transparent:!0,vertexColors:!0,depthWrite:!0,uniforms:{clock:{value:0},amount:{value:1},rim:{value:new Se(i)}},vertexShader:`
   varying vec4 ink;
   varying vec3 N,V,local;
   void main(){
    ink=color;
    N=normalize(normalMatrix*normal);
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    local=position;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   varying vec4 ink;
   varying vec3 N,V,local;
   uniform float clock,amount;
   uniform vec3 rim;
   void main(){
    vec3 n=normalize(N),v=normalize(V);
    vec3 key=normalize(vec3(-.48+.15*sin(clock*.44),.74,.58));
    float sun=max(.0,dot(n,key));
    float sky=smoothstep(-.9,.94,n.y);
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    float highlight=pow(max(0.,dot(n,normalize(key+v))),36.);
    float leaf=pow(max(.0,dot(n,normalize(vec3(.8,.42,-.5)))),3.);
    vec3 c=ink.rgb*(vec3(.28,.31,.49)+sky*vec3(.28,.34,.34)+vec3(1.04,.86,.63)*sun);
    c+=mix(rim,vec3(1.,.89,.65),.42)*(leaf*.33+edge*.16);
    c+=highlight*(.12+.39*ink.r)*vec3(1.,.93,.73);
    float paint=sin(local.y*184.+sin(local.x*43.+local.z*56.)*2.1)*sin(44.*local.z+12.*local.y);
    c*=1.+paint*.028;
    c+=ink.rgb*ink.a*(.86+.15*sin(clock*2.+local.y*2.));
    c=min(c,vec3(.71))+.29*(1.-exp(-max(c-.71,vec3(0.))/.29));
    gl_FragColor=vec4(c,amount);
    #include <colorspace_fragment>
   }`})}function Rm(i,e,t){let n=i.get(e).clone(),s=B_(t);n.traverse(c=>{c.isMesh&&(c.material=s)});let r=n.children.find(c=>c.userData.motion==="nacre");if(r){let c=ou({time:s.uniforms.clock,alpha:s.uniforms.amount,heat:{value:.08},tint:{value:new Se(t).convertLinearToSRGB()}});r.traverse(h=>{h.isMesh&&(h.material=c)}),s.addEventListener("dispose",()=>c.dispose())}let o=n.children.filter(c=>c.userData.motion!=="fixed").map(c=>({obj:c,kind:c.userData.motion,pivot:c.position.clone(),axis:new H(...c.userData.axis).normalize()})),a=o.find(c=>c.kind==="spin");function l(c,h=1){s.uniforms.clock.value=c,s.uniforms.amount.value=h;let f=(D_[e]||0)*c;for(let{obj:u,kind:d,pivot:g,axis:b}of o)d==="spin"&&u.quaternion.setFromAxisAngle(b,f),d==="sway"&&(e==="arbour"?u.rotation.x=Fl(c*1.35)*.17:u.rotation.z=Fl(c*1.35)*.085),d==="bob"&&(u.position.y=g.y+.024*Fl(c*1.39)),d.startsWith("cabin")&&u.position.copy(g).sub(a.pivot).applyAxisAngle(a.axis,f).add(a.pivot)}return{root:n,key:e,material:s,animate:l,width:n.userData.width}}function Cm(i,e){let t=new Xn,n=new Map,s=new Xe(new rn,new gt({transparent:!0,depthWrite:!1,uniforms:{alpha:{value:0},time:{value:0}},vertexShader:`varying vec2 v;
    void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float alpha,time;
    void main(){
      float r=length(v);
      float outer=1.-smoothstep(.45,1.,r);
      float edge=1.-smoothstep(.005,.038,abs(r-.735));
      float sparkle=pow(max(0.,dot(v,vec2(cos(time),sin(time)))/max(.01,r)),18.);
      float gold=edge*(.37+sparkle*.63)+.17*outer;
      vec3 color=mix(vec3(.012,.023,.084),vec3(1.,.76,.32),gold);
      gl_FragColor=vec4(color,alpha*(.48*outer+gold*.65));
      #include <colorspace_fragment>
    }`}));s.renderOrder=-1,s.visible=!1,t.add(s);let r,o,a=!1,l=new H,c=[];function h(){r||a||Em().then(b=>{a||(r=b,o=performance.now()*.001)}).catch(b=>console.warn("Miniatures unavailable. Continuing with painted scenery.",b))}h(),window.addEventListener("online",h),window.addEventListener("miniaturesloaded",h);function f(b,m){let p=lu[b][m];if(!n.has(p)){let M=Rm(r,p,window.places[b].color);if(N_.has(p)){let y=new Xe(new os(.003,.004,6,5),new Ut({color:16765584,transparent:!0}));M.cord=y,t.add(y)}n.set(p,M),t.add(M.root)}return n.get(p)}function u(b,m,p,M,y,x){if(c.length=0,s.visible=!1,!r)return;for(let{root:A,cord:S}of n.values())A.visible=!1,S&&(S.visible=!1);let T=M>=1.1,E=au(performance.now()*.001-o,0,.63);for(let A=Math.floor(b);A<=Math.ceil(b);A++){let S=b-A,_=E*(1-au(y,0,.15))*(1-au(cu(S),.065,S<0?.51:.29));if(_<.002)continue;let v=e(A);for(let R=0;R<2;R++){let I=f(A,R),{key:U,root:G,width:V}=I,k=F_.has(U),K=Fl(m*.83+A*.79),z=R?5.62:6.54,O=P_(T?R?.212:.361:R?.088:.108,(T?R?.114:.146:R?.123:.202)*M/V),W=O*V/(2*M),Z=T?R?.946-W:.046+W:R?.897:.158,ee=T?R?U==="lantern"||U==="patisserie"?.573:.356:.536:R?M>.57?.14:.18:.536,fe=p*z*O;if(k&&(ee+=(T?.014:.006)*K),G.position.set((Z-.5)*M*p*z,(.5-ee)*p*z,-z).applyQuaternion(v).add(i(A)),G.quaternion.copy(v),G.rotateX(.09),G.rotateY(Math.atan((.5-Z)*p*M)+(R?1:-1)*(.1-.079*I_(.62*m+A))),G.rotateZ((U_[U]||0)+(k?.043*K:0)),G.scale.setScalar(fe),G.visible=!0,!R&&!k&&(s.visible=!0,s.position.set(0,-.481*fe,0).applyQuaternion(v).add(G.position),s.quaternion.copy(v),s.scale.set(1.65*V*fe,.24*fe,1),s.material.uniforms.alpha.value=_,s.material.uniforms.time.value=m*1.6),I.cord){let he=I.cord;he.visible=!0,he.position.set(0,.47*fe,0).applyQuaternion(G.quaternion).add(G.position).add(new H(0,3*fe,0).applyQuaternion(v)),he.scale.setScalar(fe),he.quaternion.copy(v),he.material.opacity=_*.75}I.animate(m,_*(T?.985:.94)),_>.8&&(l.copy(G.position).project(x),c.push({x:.5+.5*l.x,y:.5-.5*l.y,w:O*V/M,h:O,n:A,i:R}))}}}function d(b,m){return c.find(p=>cu(b-p.x)<p.w*.5&&cu(m-p.y)<p.h*.5)}function g(){a=!0,window.removeEventListener("online",h),window.removeEventListener("miniaturesloaded",h);for(let b of n.values())b.material.dispose(),b.cord?.geometry.dispose(),b.cord?.material.dispose();s.material.dispose(),s.geometry.dispose(),n.clear(),t.clear()}return{tick:u,pick:d,room:t,dispose:g,get ready(){return!!r}}}async function hu(i,e=0){window.pauseVoyage?.(),await Tm(i,e,async()=>{let t=await Em();return window.dispatchEvent(new Event("miniaturesloaded")),(n,s)=>Rm(t,lu[n][s],window.places[n].color)})}var gi=H,z_=Bt,{sin:at,cos:Xi,PI:bi,min:Qn,max:Js}=Math,ht=Et.smoothstep,lS=Et.lerp,$s=window.places.map(i=>new Se(i.color)),ma=(i,e,t)=>new z_().setFromEuler(new zt(i,e,t,"YXZ")),Qr=(i,e)=>Array.from({length:i},(t,n)=>e(n));function H_(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.12,.86],[.24,.48],[.48,.14],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Lo(i)}function Nl(i,e,t,n,s,r){let o=new Yn(new Ze().setFromPoints(t),new rs({map:e,size:n,color:s,opacity:r,blending:yn,transparent:!0,depthWrite:!1}));return i.add(o),o}function G_(i,e,t){let n=new Ut({map:t,transparent:!0,fog:!1,depthWrite:!1}),s={value:0};n.onBeforeCompile=h=>{h.uniforms.blurBias=s,h.fragmentShader=`uniform float blurBias;
`+h.fragmentShader.replace("#include <map_fragment>",je.map_fragment.replace("texture2D( map, vMapUv )","texture2D( map, vMapUv, blurBias )"))};let r=new Xe(new rn,n),o=new Xe(new ii(1.025,1.018,.014),new Li({color:16773845,roughness:.55,transparent:!0,depthWrite:!1}));o.position.z=-.008,o.renderOrder=1,r.add(o),r.renderOrder=2;let a=mm(e),l=new Set;a.traverse(h=>{if(h.material)for(let f of[h.material].flat())f.transparent=!0,l.add(f),h.renderOrder=3});let c=e?i==="ginger"?54/43:[7,9].includes(e)?43/27:27/43:.8;return{card:r,charm:a,defocus:s,aspect:c,fade(h,f){n.opacity=o.material.opacity=h;for(let u of l)u.opacity=f}}}function Pm(i,e,t){let n=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!n)throw new Error("WebGL2 unavailable");let s=new Wr({canvas:i,context:n,alpha:!0,antialias:!0});s.debug.onShaderError=()=>{throw new Error("WebGL shader unavailable")},s.setClearColor(0,0);let r=new Xn,o=new Tt(49,1,.14,51);r.fog=new To(471653,.045);let a=new jn(16777215,2.15),l=new jn(7728895,2);a.position.set(4,8,5),l.position.set(-4,3,-5),r.add(new Bs(14547711,4747455,1.6),a,l);let c=nm(r),h=xm(e),f=H_(),u=e.length-1;function d(oe,ie,ge){let ye=new Ao(new Cr({map:f,color:oe,transparent:!0,blending:yn,depthWrite:!1,opacity:ge,fog:!1}));return ye.scale.setScalar(ie),r.add(ye),ye}let g=e.map(([oe],ie)=>{let ge=G_(oe,ie,h.back);return r.add(ge.card,ge.charm),ge.aura=d($s[ie],6,.63),ge.light=d(16768940,2.6,.8),ge.nacre=Am(r,$s[Qn(ie+1,u)],ie),ge.bead=ge.nacre.pearl,ge}),b=9001,m=()=>(b=b*16807%2147483647)/2147483647,p=Qr(4,oe=>[Ef(oe),Ef(11+oe),om(oe),im(oe+1)]);for(let oe of p)for(let{root:ie}of oe)r.add(ie),ie.traverse(ge=>{ge.material&&(ge.userData.initialAlpha=ge.material.opacity,ge.material.transparent=!0,ge.material.isShaderMaterial&&(ge.material.uniforms.visibility={value:1},ge.material.fragmentShader=`uniform float visibility;
`+ge.material.fragmentShader.replace(/}\s*$/,`gl_FragColor.a *= visibility;
}`)))});let M=g.map((oe,ie)=>{if(ie===0||ie===3)return null;let ge=um(ie),ye=[];return ge.root.traverse(me=>{me.material&&ye.push([me.material,me.material.opacity])}),r.add(ge.root),{...ge,materials:ye}}),y=Qr(4,oe=>{let ie=Nl(r,f,Qr(130,()=>new gi((m()-.5)*1.4,m()-.5,(m()-.5)*1.55)),.115,16773822,.8),ge=oe%2?.125:.19;return ie.material.size=ge,Cl(ie.material,1.8,3.8),ie}),x=Nl(r,f,Qr(2400,()=>new gi(m()*34-17,m()*24-12,-m()*156)),.16,9039103,.9),T=Nl(r,f,Qr(450,()=>new gi(m()*23-11,m()*20-10,-m()*156)),.19,16767602,.95),E,A,S,_,v,R,I,U,G,V=12,k=Xp(r,B,$s),K=tm(s,o,B,j,$s),z=Cm(B,j);function B(oe){return new gi((3.25*at(oe*1.31)+1.4*at(oe*.5))*(_?.59:1),1.28*at(oe*1.61)-oe*.84,-V*oe)}function j(oe){let ie=B(oe+.45).sub(B(oe));return ma(.53*Math.atan2(ie.y,-ie.z),-.68*Math.atan2(ie.x,-ie.z),.025*at(oe*1.4))}function O(oe,ie,ge){return new gi((oe-.5)*S*ge*v,(.5-ie)*ge*v,-ge)}function W(oe,ie,ge,ye){return O(ie,ge,ye).applyQuaternion(j(oe)).add(B(oe))}function Z(){let oe=i.clientWidth,ie=i.clientHeight;if(!oe||!ie)return!1;let ge=Qn(window.devicePixelRatio||1,2,Math.sqrt(137e4/(oe*ie)));if(E===oe&&A===ie&&ge===s.getPixelRatio())return!0;E=oe,A=ie,S=E/A,_=S<1.1,s.setDrawingBufferSize(E,A,ge),o.aspect=S,o.fov=_?56:49,o.updateProjectionMatrix(),v=2*Math.tan(o.fov*bi/360),K.fit(S,v),t.fit(E,A),k.fit(S,v,i.height),M.forEach((me,C)=>{if(!me)return;let ae=6.1;me.root.position.copy(W(C,.5,.454,ae)),me.root.quaternion.copy(j(C)),me.root.scale.set(S*v*ae*.5,v*ae*.5,v*ae*.5)});let ye=[W(0,-.14,.71,2.8),W(0,.13,.71,4.5)];if(U=[],g.forEach((me,C)=>{let ae=me.aspect>1,X=8.5,D=_?Qn(.366,(ae?.339:.574)*S):ae?Qn(S*.23,.304):.393,Y=Qn(D,(_?(ae?.48:.405)*S:Qn(S*.325,.43))/me.aspect);me.size=new gi(Y*me.aspect*v*X,Y*v*X,Y*v*X),me.origin=W(C,.69,_?.37:.395,X),me.home=j(C);let N=W(C,_?.264:.394,(_?.28:.346)+.025*at(C*1.7),6.35);me.radius=Js(19,Qn(_?29:36,A*(_?.034:.041)))*v*6.35/A,U.push(N),me.bead.position.copy(N),me.light.position.copy(N),ye.push(N,W(C,.49,.4+.085*at(C+.6),9.7)),C!==u&&ye.push(W(C+1,.053,.737,4.9))}),R=new Dn(ye,!1,"centripetal"),G)for(let me of[G,I])r.remove(me),me.geometry.dispose(),me.material.dispose();return G=new Xe(new Ii(R,620,.01,5,!1),new Ut({color:16772013,opacity:.64,transparent:!0,depthWrite:!1,blending:yn})),r.add(G),Cl(G.material,3.65,6.35),I=Nl(r,f,R.getSpacedPoints(660),.125,16768388,.87),Cl(I.material,3.65,6.35),!0}let F=oe=>{let ie=oe.clone().project(o);return[(ie.x+1)*E/2,(1-ie.y)*A/2]},ee=oe=>oe.clone().applyQuaternion(o.quaternion).add(o.position),fe=Qr(10,()=>d(16763512,.23,.89));function he(oe,ie,ge,ye,me,C,ae){if(n.isContextLost())throw new Error("WebGL context unavailable");let X=Math.floor(oe),D=oe-X,Y=at(bi*D)**2,N=$s[X].clone().lerp($s[Qn(u,X+1)],ht(D,0,1));i.parentNode.style.setProperty("--tint","#"+N.getHexString()+(oe<.1?"40":"23")),l.color.copy(N).lerp(new Se(9433087),.66);let q=j(oe),P=K.aim(oe,ie,ge,ye);c(ie,oe,S,N,o.rotation.y);let w=i.parentNode.parentNode;w.style.setProperty("--sway",(P.pan*.62).toFixed(2)+"%"),w.style.setProperty("--heave",(P.tilt*.62-Y*1.45).toFixed(2)+"%"),w.style.setProperty("--roll",P.roll.toFixed(2)+"deg"),w.style.setProperty("--zoom",(1.101+.065*Y-.035*P.zoom).toFixed(3)),window.journey.render(oe,ye,P);let Q=Math.round(oe),$={},te=t.draw(oe,ie,_,ht(ye,0,.56),P.zoom,C);$.dx=te.x,$.dy=te.y,$.dw=te.hit;let J=ee(O(te.nose.x/E,te.nose.y/A,te.depth));for(let se=0;se<g.length;se++){let re=g[se],{card:ve,charm:Be,bead:_e,aura:Ee,light:De}=re,ke=se-oe,Te=Js(0,-ke),Ge=Js(0,ke),Ne=ye>0&&se>0;ve.visible=Ne||ke>-.33&&ke<.795,Ee.visible=ve.visible&&!Ne,Be.visible=ke>-.96&&ke<.84&&ye<.35;let tt=1-ht(Te,.142,.24),ne=se<u&&Te<.52&&Ge<.83&&ye===0;if(_e.visible=De.visible=ne&&tt>0,ne){let Fe=ht(Te,.014,.195),nt=Js(ae*(1-Fe),at(bi*ht(Te,0,.14))),_t=1-ht(Ge,.19,.83),it=re.radius*(1+.015*at(2.38*ie+se)+.098*nt),an=it*(1-.91*(1-tt));_e.position.copy(U[se]).lerp(J,Fe),De.position.copy(_e.position),_e.scale.setScalar(an),re.nacre.tick(ie,o,it,_t,Fe,ht(Te,.108,.52),nt,it*i.height/(v*6.35),Te),De.scale.setScalar(it*(6.9+.41*at(ie*2.4)+3*Fe)),De.material.opacity=(.55+.45*nt+.37*Fe)*_t*tt,se===Q&&_e.visible&&([$.px,$.py]=F(_e.position),$.ps=2*an*A/(v*-_e.position.clone().applyMatrix4(o.matrixWorldInverse).z))}else re.nacre.halo.visible=re.nacre.fireflies.visible=!1;if(!ve.visible&&!Be.visible)continue;let Ce=(1-ht(Te,.106,.312))*(1-ht(Ge,.03,.78)),pe=re.size.y,xe=ht(Te,0,.36);ve.position.copy(re.origin),ve.position.y+=.054*at(ie*1.27+se);let Pe=new gi(xe*v*Qn(6.6,S*4.95),xe*.45,xe*.35).applyQuaternion(re.home);Ne||ve.position.add(Pe),ve.quaternion.copy(re.home).multiply(ma(.05+.024*Xi(ie*.8),-.18+.075*at(ie*.88+se)+ge.x*.1-1.16*xe,.079*Xi(se*2.38)+.024*at(ie*.78+se)-.19*Te)),ve.scale.copy(re.size),ve.visible&&(ve.material.map=h.face(se,se===me));let Ae=-ve.position.clone().applyMatrix4(o.matrixWorldInverse).z;if(re.defocus.value=Ne?0:2.1*ht(Math.abs(1/Js(Ae,.5)-1/P.focus),.018,.175),se===me&&(ve.scale.x=pe*600/880,Be.visible=!1),Ne){let Fe=(se-1)*bi*2/u+1.14*ye,_t=O(.5+(_?.394:.329)*Xi(Fe),.471+.312*at(Fe),11.5+1.25*at(2*Fe)).applyQuaternion(j(u)).add(B(u));se===u?ve.position.lerp(_t,ht(ye,0,.5)):ve.position.copy(_t),ve.scale.multiplyScalar((se===u?1-ht(ye,0,.39)*.29:.71)*(1-.24*ye)),ve.quaternion.copy(j(u)).multiply(ma(0,-.18*Xi(Fe),.14*at(Fe)))}if(re.fade(Ne?(se===u?1:ht(ye,.015,.28))*(1-ht(ye,.76,1)):Ce,(1-ht(Te,.63,.94))*(1-ht(Ge,.12,.84))*(1-ht(ye,0,.32))),Ee.visible&&(Ee.position.copy(ve.position).addScaledVector(new gi(0,0,-1).applyQuaternion(re.home),.33),Ee.material.opacity=.53*Ce,Ee.scale.setScalar(2.45*pe)),Be.visible){let Fe=new gi(-re.size.x*.48,-pe*.36,.19).applyQuaternion(ve.quaternion).add(ve.position);Ne||Fe.sub(Pe);let nt=ht(Te,0,.87);if(nt>0&&se!==u){let _t=U[se+1].clone().add(new gi(0,.29,0));Fe.lerp(_t,nt),Fe.y+=1.1*at(nt*bi),Fe.x-=at(nt*bi)*.41}Be.position.copy(Fe),Be.quaternion.copy(q).multiply(ma(.14*at(ie),.27*at(ie*1.51+se)+nt*bi*.52,.22*at(ie*1.36+se))),Be.scale.setScalar(Js(pe*.206,.43)*(1-.63*nt))}se===Q&&([$.sx,$.sy]=F(ve.position),$.sh=pe*A/(v*Js(Ae,1.5)),$.sw=$.sh*ve.scale.x/pe)}M.forEach((se,re)=>{if(!se)return;let ve=oe-re,Be=(1-ht(Math.abs(ve),.12,ve>0?.51:.82))*(1-ht(ye,.01,.42));if(se.root.visible=Be>.004,!!se.root.visible){for(let[_e,Ee]of se.materials)_e.opacity=Be*Ee;se.animate(ie)}});for(let se=0;se<4;se++){let re=X-1+se,ve=p[(re+4)%4],Be=re%2?1:-1,_e=y[(re+4)%4],Ee=re===6||re===10;_e.position.copy(W(re,.5,.5+(Ee?.2:-.16)*at(.34*ie),7.6)),_e.scale.set(9,6,6),_e.rotation.y=ie*.098+re,_e.material.color.copy(Ee?new Se(14286079):$s[Math.abs(re)%12]).lerp(new Se(16774081),.39),_e.material.size=Ee?.28:.13,_e.material.opacity=(Ee?.94:.67)*(1-ht(Math.abs(re-oe),.45,1))*(1-ye),_e.visible=_e.material.opacity>.02,ve.forEach(({root:De,animate:ke},Te)=>{if(re!==0&&re!==3){De.visible=!1;return}let Ge=Te===2,Ne=Te===3,tt=Te===0?Be:-Be;if(re===0&&Ge&&z.ready){De.visible=!1;return}let ne=Ne?10.6:Ge?8.2:Te?12.7:4.2,Ce=Ne?.5+Be*(.264-.11*at(.49*ie+re)-.25*ht(oe-re,.01,.7)):Ge?.5+tt*(.367+.077*Xi(re*1.82)):.5+tt*(Te?.494:.514),pe=Ne?.459+.143*Xi(re*1.47)+.035*at(.76*ie):Ge?.255+.07*at(re*3.88)+.023*at(ie*.85+re):Te?1.11:1.045+.049*Xi(re*2);De.position.copy(W(re,Ce,pe,ne));let xe=-De.position.clone().applyMatrix4(o.matrixWorldInverse).z,Pe=(1-ht(Math.abs(re-oe),.19,.72))*ht(xe,Ne?2.5:1.25,Ne?5:3.5)*(1-ht(xe,Ge?13:ne*1.03,Ge?22:ne*1.56))*(1-ht(ye,0,.23))*(Ne?.49+.5*Y:Ge?.73:1);De.visible=Pe>.003,De.visible&&(De.traverse(Ae=>{Ae.material?.isShaderMaterial?Ae.material.uniforms.visibility.value=Pe:Ae.material&&(Ae.material.opacity=Pe*Ae.userData.initialAlpha)}),De.scale.setScalar(v*ne*(Ne?.108:Ge?_?.079:.114:Te?.162:.185)*Qn(1,S*1.6)),De.quaternion.copy(j(re)).multiply(ma(0,Ne?(Be<0?0:bi)+.21*at(ie*.52):re*.81,Ne?.3*Xi(re+ie*.32):Ge?.23*at(re+ie*.43):.1*tt)),ke(ie))})}return x.material.color.copy(N).lerp(new Se(16771796),.54),x.material.opacity=.52+.24*Y,x.position.y=-oe*.84+at(ie*.39)*.49,T.position.y=-oe*.84+Xi(ie*.6)*.36,G.material.opacity=.51*(1-ht(ye,.015,.18)),I.material.opacity=.85*(1-ht(ye,.015,.18)),fe.forEach((se,re)=>{let ve=(ie*.42+re*.105)%1;se.visible=ye<.18,se.position.copy(R.getPoint(Qn(1,(X*3+1.06+ve*3)/(u*3+3)))),se.scale.setScalar(.14+.24*at(ve*bi)),se.material.opacity=at(ve*bi)*ht(se.position.distanceTo(o.position),3,5)}),k.tick(ie,Y,ye,P),z.tick(oe,ie,v,S,ye,o),K.paint(r,z.room),$}function be(){z.dispose(),h.dispose(),n.isContextLost()||(K.dispose(),r.traverse(oe=>{if(oe.geometry?.dispose(),oe.isInstancedMesh&&oe.dispose(),oe.material)for(let ie of[oe.material].flat())ie.dispose()}),f.dispose()),s.dispose()}return{rebuild:Z,render:he,prepare:h.prepare,dispose:be,pick:z.pick}}var er=i=>document.getElementById(i),Im=i=>Math.min(1,Math.max(0,i)),Lm=i=>i*i*(3-2*i),Yi=()=>performance.now();window.inspectMiniature=hu;window.createDive=({stories:i,turn:e,pause:t,inspecting:n,refresh:s,complete:r})=>{let o=er("ocean"),a=er("depth")?.querySelector("canvas"),l=er("mapMode"),c=i.length-1,h=matchMedia("(prefers-reduced-motion:reduce)");if(!a||!l||h.matches||location.protocol==="file:"&&!window.diveImages)return;let f;try{f=Ma()}catch(N){console.warn("Guide unavailable, using pearl map",N);return}let u=[...document.querySelectorAll(".pearl")],d=0,g=["#growth","#map"].includes(location.hash),b,m=!1,p=!1,M=!1,y=0,x=0,T=0,E=0,A=0,S=0,_=0,v=-1/0,R=0,I=null,U=0,G=0,V=!1,k=0,K=0,z=0,B={},j,O,W;function Z(){if(!O?.arrived)return;let N=O.arrived;return clearTimeout(O.timer),O.arrived=null,N}function F(){if(!O?.arrived)return;let N=O;clearTimeout(N.timer),!document.hidden&&(N.timer=setTimeout(()=>{N===O&&N.arrived&&!document.hidden&&oe()},S+2200))}function ee(N,q,P=!1){if(!p||O||typeof q!="function"||!i[N])return!1;I=null,O={n:N,arrived:q};try{ie(N,P),F()}catch(w){console.warn("Pack flight unavailable",w),oe()}return!0}function fe(){clearTimeout(O?.timer),O=null,R=0}let he={x:0,y:0},be={x:0,y:0};function oe(){if(m)return;m=!0,p=!1,l.hidden=!0,I=null,cancelAnimationFrame(_),W?.disconnect(),o.classList.remove("immersive","inFlight","pulling","returning","revealing");try{f.reset(),b?.dispose()}catch(q){console.warn("Renderer cleanup",q)}b=null;let N=Z();fe();try{s()}finally{N?.()}}function ie(N,q=!1){if(b.prepare(N,O?.n===N),!q&&N!==y){let P=window.blueSound;P?.stop("route"),P?.("swim",{gain:.41,rate:.92+.04*(N%5),group:"route"}),O||(P?.("pearl",{gain:.29,rate:.88+.06*(N%5),delay:.63,group:"route"}),N&&P?.("snap",{gain:.26,rate:.98+.03*(N%3),delay:1.84,group:"route"}))}E=T,y=N,A=Yi(),S=q?0:Math.min(3100,2190*Math.sqrt(Math.abs(N-T))),S||(T=N),o.classList.remove("pulling","returning","revealing"),o.classList.toggle("inFlight",!!S),R=0}let ge=()=>!!document.querySelector("dialog[open]");function ye(N){if(!p)return;if(_=requestAnimationFrame(ye),document.hidden||ge()){j==null&&(f.reset(),j=N);return}if(j!=null&&(S&&(A+=N-Math.max(j,A)),R&&(R+=N-j),j=null,f.reset()),!S&&!I&&!R&&N-v<1e3/30&&!V)return;let q=Math.min(180,Math.max(0,N-v));v=N;try{let P=V;if(V){if(!b.rebuild())return;V=!1}if(S){let re=Im((N-A)/S);T=E+(y-E)*Lm(re),re>.76&&o.classList.remove("inFlight"),re===1&&(S=0,T=y)}!n()&&!O&&y===c&&!S&&!R&&(R=N);let w=R?Lm(Im((N-R-1630)/2220)):0;if(w>0&&o.classList.add("returning"),w>.79&&o.classList.add("pulling"),w>=1){o.classList.add("revealing"),r();return}let Q=1-Math.pow(1-.072,q*30/1e3);for(let re of["x","y"])he[re]+=(be[re]-he[re])*Q;let $=!S&&!I?.held&&!O&&!R&&!M&&er("auto").getAttribute("aria-pressed")!=="true",te=O?.n??(!n()&&x<c?x+1:null),J=!S&&!I?.held&&u[y]?.matches(":focus-visible,:hover,:active");d+=((J?1:0)-d)*(1-Math.exp(-q/131));let se=b.render(T,N/1e3,he,w,te,$,d);se.ps>0&&(se.bx=se.px,se.by=se.py);for(let re in se){let ve=re.startsWith("p")?1.45:re.startsWith("d")?.01:re.startsWith("b")?8:6;!P&&!S&&!I&&!w&&Math.abs(se[re]-B[re])<ve||(B[re]=se[re],o.style.setProperty("--"+re,se[re].toFixed(2)+"px"))}O?.arrived&&!S&&Z()?.({left:se.sx-se.sw/2,top:se.sy-se.sh/2,width:se.sw,height:se.sh})}catch(P){console.warn("Switching to the pearl map",P),oe()}}function me(N,q,P){if(m)return;let w=x<c&&q===c&&N===c;x=q,M=P,l.hidden=P||q===c,l.querySelector("span").textContent=g?window.blueText("route.follow"):window.blueText("route.map");let Q=!p&&!P&&!g;if(p=!P&&!g,o.classList.toggle("immersive",p),!p){window.blueSound?.stop("route"),f.reset(),I=null,R=0,j=null,cancelAnimationFrame(_),o.classList.remove("inFlight","pulling","returning"),Z()?.();return}if(!O){if(Q){try{b||(b=Pm(a,i,f)),V=!0,ie(N,!0),ye(Yi())}catch($){console.warn("Map view only",$.message),oe()}if(!p)return}else N!==y?(N===1&&y===c&&!n()&&(T=0),Math.abs(N-T)>1.65&&(T=N?N-.667:.665),ie(N)):w&&b.prepare(N);u.forEach(($,te)=>$.classList.toggle("diveTarget",te===N)),er("help").textContent=N===c?window.blueText("hint.last"):er("auto").getAttribute("aria-pressed")==="true"?window.blueText("hint.auto"):matchMedia("(pointer:coarse)").matches?window.blueText("hint.touch"):window.blueText("hint.wheel"),N<q&&q<c&&(er("jump").textContent=window.blueText("route.back",{n:q}))}}l.onclick=()=>{O||(g=!g,t())},a.addEventListener("webglcontextlost",N=>{N.preventDefault(),oe()}),document.addEventListener("visibilitychange",()=>{p&&(document.hidden?(f.reset(),j??(j=Yi())):V=!0,F())}),h.addEventListener?.("change",()=>{h.matches&&oe()});function C(){V=!0}window.ResizeObserver&&(W=new ResizeObserver(C),W.observe(a)),window.addEventListener("resize",C),window.addEventListener("pageshow",C);let ae=()=>p&&!O&&!M&&(x<c||n())&&!ge(),X=N=>y+N>=0&&y+N<=c;function D(N){X(N)&&e(N)}o.addEventListener("wheel",N=>{if(!ae()||N.ctrlKey||Math.abs(N.deltaX)>Math.abs(N.deltaY))return;N.preventDefault();let q=Yi(),P=Math.sign(N.deltaY);(q-z>190||k!==P)&&(K=0),z=q,!(I||q<G&&k===P)&&(k=P,K+=Math.abs(N.deltaY)*(N.deltaMode?32:1),!(K<30)&&(K=0,G=q+1440,D(P)))},{passive:!1}),window.addEventListener("keydown",N=>{!ae()||N.ctrlKey||N.metaKey||N.altKey||!["ArrowUp","ArrowDown"].includes(N.key)||(N.preventDefault(),N.repeat||D(N.key==="ArrowDown"?1:-1))}),o.addEventListener("pointerdown",N=>{if(!(!ae()||S||N.button!==0||N.target.closest("a,nav,.turn,#atlasBtn,#stampStrip,#actions,#openPhoto"))){if(!N.isPrimary){Y();return}I={id:N.pointerId,y:N.clientY,x:N.clientX,shift:0,time:Yi(),held:!1}}}),o.addEventListener("pointermove",N=>{if(!p||((N.pointerType==="mouse"||N.isPrimary&&I&&!I.held)&&(be.x=2*N.clientX/innerWidth-1,be.y=1-2*N.clientY/innerHeight),!I||I.id!==N.pointerId))return;let q=I.y-N.clientY,P=I.x-N.clientX;if(!I.held){if(Math.abs(q)<9||Math.abs(P)>Math.abs(q)||!X(Math.sign(q)))return;I.held=!0,t(),o.setPointerCapture(N.pointerId)}I.shift=Math.min(1,Math.max(-1,q/(o.clientHeight*.53))),X(Math.sign(I.shift))||(I.shift=0),T=y+I.shift,o.classList.toggle("inFlight",Math.abs(I.shift)>.05)});function Y(){be.x=be.y=0,I?.held&&(U=Yi()+360,ie(y)),I=null}return o.addEventListener("pointercancel",Y),o.addEventListener("lostpointercapture",N=>{N.target===o&&I?.id===N.pointerId&&Y()}),o.addEventListener("pointerleave",()=>{be.x=be.y=0,I?.held||(I=null)}),o.addEventListener("pointerup",N=>{if(!I||I.id!==N.pointerId)return;let{held:q,shift:P,time:w}=I;I=null,N.pointerType!=="mouse"&&(be.x=be.y=0),q&&(U=Yi()+360,Math.abs(P)>(Yi()-w<480?.09:.26)?D(Math.sign(P)):ie(y))}),o.addEventListener("click",N=>{if(Yi()<U)N.preventDefault(),N.stopPropagation();else if(ae()&&!S&&!N.target.closest("button,a,nav,#words,#actions,header")){let q=a.getBoundingClientRect(),P=b?.pick((N.clientX-q.x)/q.width,(N.clientY-q.y)/q.height);P&&(N.stopPropagation(),hu(P.n,P.i))}},!0),{view:me,active:()=>p,collectAt:ee,release:fe}};})();
