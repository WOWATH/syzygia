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
(()=>{var ri=["bubble","star","roll","love","nap"].map(n=>[n,window.blueText("pal."+n)]),{sin:ue,cos:En,PI:kn,min:Gh,max:Wh,abs:Xh}=Math,pn=2*kn,ic=n=>Gh(1,Wh(0,n));function Vn(n,t=0,e=1){return n=ic((n-t)/(e-t)),n*n*(3-2*n)}var Yi=(n,t,e,i=.1)=>Vn(n,t,t+i)*(1-Vn(n,e-i,e)),tc=new Path2D("M0 .91 C-.26 .59-1 .19-1-.34 C-1-1.02-.24-1.05 0-.55 C.24-1.05 1-1.02 1-.34 C1 .19.26 .59 0 .91Z"),nc=new Path2D("M-.21-.74 Q0-1.24.21-.74 L.38-.41 L.76-.34 Q1.24-.29.88.08 L.59.35 L.65.73 Q.71 1.16.32.94 L0 .76 L-.32 .94 Q-.71 1.16-.65.73 L-.59.35 L-.88.08 Q-1.24-.29-.76-.34 L-.38-.41Z"),Cs=new Path2D("M0-1Q.08-.12.75 0Q.08.05 0 1Q-.08.05-.75 0Q-.08-.12 0-1");function br(n,t,e,i,s,r=0){if(i<1e-4)return;if(n.save(),n.translate(t,e),n.rotate(r),n.scale(i,i),s===Cs){n.fillStyle="#fffbd9",n.fill(s),n.restore();return}let o=s===nc,a=n.createLinearGradient(0,-1,0,1);a.addColorStop(0,o?"#fff9a3":"#ffe0eb"),a.addColorStop(.58,o?"#ffcf5c":"#ff85b4"),a.addColorStop(1,o?"#ff9940":"#f04b8c"),n.fillStyle=a,n.fill(s),n.lineWidth=.09,n.strokeStyle="#fffbdc",n.stroke(s),n.fillStyle="white",n.beginPath(),n.ellipse(-.48,-.34,.18,.105,-.72,0,pn),n.fill(),n.restore()}function No(n,t,e,i){if(i<.001)return;n.save(),n.translate(t,e),n.scale(i,i);let s=n.createRadialGradient(0,0,.2,0,0,1);s.addColorStop(0,"#85d7ff15"),s.addColorStop(.6,"#84eaff32"),s.addColorStop(.93,"#83f9ff86"),s.addColorStop(1,"#fffddbba"),n.fillStyle=s,n.strokeStyle="#bfffff",n.lineWidth=.055,n.beginPath(),n.arc(0,0,1,0,pn),n.fill(),n.stroke();for(let[r,o,a,c]of[[3.84,4.57,"white",.14],[.51,1.44,"#ffcbec",.13],[2,2.45,"#fff0b2",.075]])n.beginPath(),n.arc(0,0,.817,r,o),n.strokeStyle=a,n.lineWidth=c,n.lineCap="round",n.stroke();n.fillStyle="#fff",n.beginPath(),n.arc(-.73,-.26,.09,0,pn),n.fill(),n.restore()}function ec(n,t,e,i,s,r=Cs){if(i<=0||i>=1)return;let o=s*(.19+.81*(1-(1-i)**2));for(let a=0;a<9;a++){let c=a*pn/9+i*.28,l=o*(a%2?.78:1);br(n,t+l*En(c),e+l*ue(c)+.08*i*i,(a%2?.043:.027)*ue(kn*i)**.61,a%3?Cs:r,c*.23)}}function Od(n,t,e,i,s){let r=n.createRadialGradient(t,e,0,t,e,i);r.addColorStop(0,s),r.addColorStop(1,"#fff1c000"),n.fillStyle=r,n.fillRect(t-i,e-i,i*2,i*2)}function qh(n,t,e){let i=Yi(t,0,1,.14),s=pn*t,r=0,o=0,a=0,c=1,l="open",h=0,f=0,u=1;switch(n){case"bubble":{let g=ic((t-.16)/.6)*3,v=Xh(En(kn*g))**10*Yi(t,.1,.83,.06);r=-.094+.022*ue(s*3),o=.037-.086*v,a=-.07-.33*v,c=.83-.05*v,f=-1,h=.77,u=1+v,t>.76&&t<.9&&(l="smile");break}case"star":r=-.065+.156*ue(s*1.57-1.03),o=.005+.112*En(s*1.83-.49),a=-.36*ue(s*1.83-.49),u=2.1,c=.77+.086*ue(s*2),h=1,f=-.82*En(s*1.67),t>.73&&t<.87&&(l="smile");break;case"roll":{let g=Vn(t,.16,.83)*pn;r=.151*ue(g)-.044,o=.103*En(g)-.045,a=-g+.08*ue(s*2),c=.74+.14*En(g),t>.24&&t<.8&&(l="smile"),u=2;break}case"love":case"pat":{let g=n==="pat";a=-.2+.185*ue(s*2.6),c=(g?.959:.85)+.048*ue(s*3),o=(g?-.062:0)+.037*ue(s*3),r=g?-.01:-.107,l=g||t>.21&&t<.78?"smile":"open",u=g?3.2:1.81;break}case"nap":r=-.052,o=.042+.016*ue(s*2)-.097*ue(kn*Vn(t,.76,.93)),a=.328+.036*ue(s*2)-.52*ue(kn*Vn(t,.76,.93)),c=.84+.018*En(s*2),t>.13&&t<.79&&(l="sleep"),u=.13}i<.16&&(l="open");let p=e?1:.84;return{dx:p*i*r,dy:p*i*o,turn:n==="roll"?a:a*i,size:1+i*(c-1),mood:l,lookX:h,lookY:f,vigor:u,weight:i}}function Yh(n,t,e,i){let{x:s,y:r}=i;if(n.save(),n.lineCap="round",t==="bubble"){let o=ic((e-.16)/.6)*3,a=Xh(ue(kn*o))**.87,c=(.085+.025*a)*Yi(e,.03,.79,.083),l=s+.016+.042*ue(kn*o),h=r-c-.25*a;No(n,l,h,c),br(n,l,h,.48*c,tc,.22*ue(e*16));for(let f=0;f<2;f++){let u=(e*2.6+f*.4)%1;No(n,s-.06-.116*u,r-.23*u,.033*ue(kn*u)*Yi(e,0,.79))}ec(n,.275,-.331,(e-.745)/.225,.234,tc)}else if(t==="star"){let o=Yi(e,.012,.81,.08);for(let a=7;a>=0;a--){let c=Wh(0,e-a*.013),l=1-Vn(e,.653,.78),h=s+l*(.074-.121*En(c*pn*1.6)),f=r-l*(.23+.117*ue(2.17*pn*c));a===0&&Od(n,h,f,.157,"#ffd157ac"),br(n,h,f,o*(a?.029*(1-a/8):.088),a?Cs:nc,c*pn*1.62)}ec(n,s,r,(e-.765)/.221,.27,nc)}else if(t==="roll"){let o=Yi(e,.02,.958,.18);for(let a=0;a<18;a++){let c=a*pn/18+pn*.24*e,l=.442+.018*ue(c*4+e*7),h=-.04+En(c)*l,f=-.056+ue(c)*.85*l;a%3?No(n,h,f,(.019+.011*(a%2))*o):br(n,h,f,.043*o,Cs,.16)}}else if(t==="love"||t==="pat"){let o=t==="pat";for(let a=0;a<7;a++){let c=(e-(a*.075+.018))/.45;if(c<0||c>=1)continue;let l=(o?.14:s)+(.22*En(a*2.4)-.06)*c,h=(o?-.252:r)-c*.45;br(n,l,h,(a%3?.054:.092)*ue(kn*c)**.71,a%3===1?Cs:tc,.31*ue(c*pn+a))}}else if(t==="nap"){let o=Yi(e,.02,.93,.16);for(let a=0;a<6;a++)No(n,-.35+a*.112,.202+.031*ue(a*2.7+e*5),(.101+.012*En(a*3))*o);for(let a=0;a<3;a++){let c=(e*1.61+a/3)%1;n.save(),n.translate(.26+.17*c+.031*ue(7*c),-.085-.388*c);let l=(.033+.045*c)*o*Gh(1,ue(c*kn)*3);l>.002&&(n.scale(l,l),n.rotate(.3*ue(5*c)),n.beginPath(),n.moveTo(-.75,-.69),n.lineTo(.75,-.69),n.lineTo(-.75,.69),n.lineTo(.75,.69),n.lineJoin="round",n.strokeStyle="#145180",n.lineWidth=.55,n.stroke(),n.strokeStyle="#fffbd3",n.lineWidth=.349,n.stroke()),n.restore()}ec(n,.2,-.17,(e-.79)/.21,.168)}n.restore()}var zd=[["\u8DC3\u8FC7\u7AD9\u949F",[[.09,-.03,.024,15,1.06],[.21,.065,-.086,-17,.8],[.38,.218,-.214,-8,.63],[.53,.318,-.135,22,.51],[.69,.225,.007,18,.57],[.85,.053,-.045,-13,.86]]],["\u8FFD\u661F\u7FFB\u8EAB",[[.14,.074,.035,19,.85],[.29,.226,.025,-12,.61],[.385,.32,-.064,-58,.52],[.5,.232,-.193,-139,.53],[.61,.077,-.159,-222,.57],[.72,.035,-.036,-318,.65],[.82,.108,-.008,-367,.81],[.93,.036,-.02,-354,.95]]],["\u6DF1\u6F5C\u56DE\u8DC3",[[.11,.015,-.08,-21,.89],[.23,.109,-.021,44,.685],[.39,.191,.093,50,.53],[.535,.28,.12,-8,.47],[.68,.309,-.026,-58,.61],[.81,.146,-.142,-17,.76],[.92,.018,-.052,15,.92]]],["\u9A91\u58EB\u51B2\u523A",[[.13,-.013,.043,19,.94],[.23,-.044,.041,-9,.79],[.34,.065,.007,-17,.83],[.48,.399,-.117,-15,.68],[.615,.384,-.163,6,.44],[.762,.135,-.091,24,.61],[.883,.052,.002,21,.82]]],["\u53CC\u91CD\u6D9F\u6F2A",[[.125,.028,-.048,-32,.81],[.245,.144,-.168,0,.6],[.355,.284,-.034,47,.56],[.46,.343,.029,-11,.58],[.58,.202,-.109,-43,.51],[.691,.064,-.16,14,.58],[.796,.136,-.049,40,.68],[.906,.069,-.004,-7,.895]]],["\u96EA\u5730\u6ED1\u7FD4",[[.13,-.008,-.056,-24,.91],[.28,.11,-.201,-21,.71],[.406,.266,-.194,17,.5],[.543,.315,-.112,24,.52],[.675,.079,-.016,13,.63],[.787,.166,.028,-12,.77],[.895,.031,-.012,-8,.9]]],["\u56DB\u53F6\u8349\u7ED5\u6E38",[[.115,.023,.002,13,.89],[.225,.141,-.038,-21,.62],[.317,.118,-.166,-41,.49],[.41,.244,-.12,34,.51],[.515,.358,-.145,-28,.53],[.6,.302,-.016,41,.49],[.695,.192,.032,-10,.55],[.78,.139,-.079,-34,.69],[.893,.013,-.049,6,.84]]],["\u6469\u5929\u8F6E\u56DE\u65CB",[[.11,.022,-.041,-13,.92],[.25,.125,-.139,-17,.64],[.373,.27,-.176,12,.54],[.47,.374,-.072,83,.48],[.566,.301,.046,158,.51],[.663,.127,.045,218,.62],[.759,.064,-.058,303,.688],[.864,.092,-.098,358,.797]]],["\u7A7F\u82B1\u6298\u8FD4",[[.127,.063,-.019,-7,.82],[.255,.241,.051,27,.645],[.372,.372,-.029,-25,.56],[.49,.213,-.115,-30,.56],[.594,.085,-.165,4,.46],[.707,.248,-.125,19,.583],[.811,.157,-.044,18,.72],[.931,.012,-.003,0,.95]]],["\u6458\u661F\u4FEF\u51B2",[[.109,.011,-.015,-13,.95],[.259,.063,-.146,-54,.65],[.367,.128,-.232,-25,.47],[.485,.205,-.171,42,.5],[.594,.307,-.031,52,.59],[.706,.253,.071,7,.68],[.84,.079,-.018,-14,.83]]],["\u7231\u5FC3\u5DE1\u6E38",[[.13,.06,-.002,6,.78],[.258,.211,.073,43,.51],[.37,.382,-.096,-27,.46],[.455,.323,-.193,-113,.444],[.535,.207,-.133,-206,.456],[.626,.09,-.191,-160,.5],[.72,.006,-.105,-270,.54],[.825,.13,.002,-324,.64],[.919,.059,-.018,-372,.89]]]].map(([n,t])=>{let e=360*Math.round(t[t.length-1][3]/360);return{name:n,frames:[[0,0,0,0,1],...t,[1,0,0,e,1]]}});function kd(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=n[e],s=n[e+1],r=s[0]-i[0],o=(t-i[0])/r,a=1-o;function c(l,h){if(!l||l===n.length-1)return 0;let[f,u,p]=[n[l-1],n[l],n[l+1]];return(u[h]-f[h])*(p[h]-u[h])<=0?0:(p[h]-f[h])/(p[0]-f[0])}return[1,2,3,4].map(l=>i[l]+(s[l]-i[l])*o*o*(3-2*o)+o*a*r*(a*c(e,l)-o*c(e+1,l)))}function Zh(n,t,e,i,s,r,o){let a=Math.floor(n),c=n-a,l=zd[a],h=.5-Math.sin(Math.asin(1-2*c)/3),[f,u,p,g]=c>0&&l?kd(l.frames,h):[0,0,0,1],v=(s?.248:.264)+.009*Math.sin(n*3.6)+f,m=(s?.484:.514)+u,d=5.35/g+4.7*r,T=d+o*.32,b=Math.min(e*(s?.403:.286),i*(s?.325:.368)),y=b*5.35/T,C=-.038+.045*Math.sin(t*1.73)+p*Math.PI/180;return{x:(v+(.5-v)*r)*e,y:(m+(.46-m)*r)*i,angle:C,w:y,hit:b*5.35/d,depth:T,progress:h,stroke:c>0&&l?l.name:null}}var Jh=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 180" width="220" height="180" stroke-linejoin="round" stroke-linecap="round">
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
`;function $h(n){let t=new DOMParser().parseFromString(Jh,"image/svg+xml").documentElement;t.removeAttribute("width"),t.removeAttribute("height"),t.setAttribute("class","palRig"),t.setAttribute("aria-hidden","true"),t.querySelector("style")?.remove();for(let l of t.querySelectorAll("[id]"))l.id="guide-"+l.id;for(let l of t.querySelectorAll('[fill^="url("]'))l.setAttribute("fill",l.getAttribute("fill").replace("#","#guide-"));let e=t.querySelector(".d-eye"),i=document.createElementNS(t.namespaceURI,"path");i.setAttribute("stroke","#0c3362"),i.setAttribute("stroke-width","4"),i.setAttribute("fill","none"),e.after(i);let s=t.querySelector(".d-tail"),r=t.querySelector(".d-wave"),o=t.querySelector(".d-charm"),a=(l,h,f,u)=>l.setAttribute("transform","rotate("+h.toFixed(2)+" "+f+" "+u+")");n.append(t);let c="off";return(l,h,f,u,p,g)=>{let v=!!(h||f);if(!v&&c==="off")return;if(n.classList.toggle("acting",v),!v){c="off";return}let m=h?.mood||"open",d=m==="sleep",T=m==="smile";c!==m&&(c=m,e.style.display=T||d?"none":"",i.style.display=T||d?"":"none",i.setAttribute("d",d?"M141 68 Q150 77 161 67":"M141 70 Q149 53 161 68"));let b=Math.sin(f?u*8*Math.PI:u*6*Math.PI),y=f?1+p:h.vigor,C=d?.7:Math.min(2.4,y);if(a(s,1+Math.sin(l*3.18)*4+C*b*7,43,126),a(r,6+(d?-6:5*Math.sin(l*5.7))+C*12*Math.sin(u*6*Math.PI-1.3),108,95),a(o,4*Math.sin(l*2.2)-C*b*3.52-g*8,107,43),!T&&!d){let R=h?.lookX??1;e.setAttribute("transform","translate("+(R*1.95).toFixed(2)+" "+(2.6*(h?.lookY??-g)).toFixed(2)+")")}}}var Kh=[["#70eaf5","#beeefe","#fffbdc","bubble"],["#ffa486","#ffe9c0","#ff9664","maple"],["#aa94ff","#9beaff","#fff4cc","star"],["#45ebe6","#bdefff","#cdfdf9","bubble"],["#bfa3f8","#cee7ff","#fff5d9","feather"],["#56cfff","#b0ffef","#a3e2ff","blossom"],["#91d8ff","#f6edff","#fbffff","snow"],["#66e0b2","#ecffc2","#bdfb85","leaf"],["#fc84bf","#ffd1d2","#ff98bf","heart"],["#aa7cf3","#ffd5fa","#e8acff","petal"],["#fb8e91","#ffe3db","#ffdfaf","snow"],["#ff97ab","#ffe3e9","#ff8592","berry"]],{sin:Cn,cos:Zi,PI:Ji,sqrt:Hd,min:Hn,max:An}=Math,Ai=Ji*2,sc=n=>Hn(1,An(0,n));function Rs(n){return n=sc(n),n*n*(3-2*n)}var gn=()=>new Float32Array(49),We=gn(),Xe=gn(),Sr=gn(),mn=gn(),$i=gn(),Ki=gn(),Qi=gn(),ji=gn(),Ps=gn(),Bo=gn(),Oo=gn(),rc=gn();function Gd(n){let t=Hn(n.length,49),e=-1;for(let r=0;r<t;r++){let o=n[Math.round(r*(n.length-1)/(t-1))];!o||!Number.isFinite(o.x+o.y+o.w)||!(o.w>0)||e>=0&&(We[e]-o.x)**2+(Xe[e]-o.y)**2<.36||(e++,We[e]=o.x,Xe[e]=o.y,Sr[e]=o.w)}if(e<2)return 0;let i=We[0],s=Xe[0];mn[0]=0;for(let r=1;r<=e;r++){let o=We[r],a=Xe[r];r<e&&(We[r]=(i+2*o+We[r+1])*.25,Xe[r]=(s+2*a+Xe[r+1])*.25),i=o,s=a,mn[r]=mn[r-1]+Math.hypot(We[r]-We[r-1],Xe[r]-Xe[r-1])}return e}function Wd(n,t,e){let i=1;for(let s=0;s<=e;s++){let r=t*s/e;for(;i<n&&mn[i]<r;)i++;let o=mn[i]-mn[i-1],a=(r-mn[i-1])/An(.001,o),c=An(0,i-2),l=Hn(n,i+1),h=a*(1-a)*(1-a)*o/An(.001,mn[i]-mn[c]),f=a*a*(a-1)*o/An(.001,mn[l]-mn[i-1]),u=a*a*(3-2*a);$i[s]=We[i-1]+(We[i]-We[i-1])*u+(We[i]-We[c])*h+(We[l]-We[i-1])*f,Ki[s]=Xe[i-1]+(Xe[i]-Xe[i-1])*u+(Xe[i]-Xe[c])*h+(Xe[l]-Xe[i-1])*f,Ps[s]=Hn(t*.93,245,Sr[i-1]+(Sr[i]-Sr[i-1])*a)}for(let s=0;s<=e;s++){let r=An(0,s-2),o=Hn(e,s+2),a=$i[o]-$i[r],c=Ki[o]-Ki[r],l=1/An(Math.hypot(a,c),.76*t*(o-r)/e);Qi[s]=-c*l,ji[s]=a*l}}function Fo(n,t,e){n.beginPath();let i=Bo[0],s=Oo[0];n.moveTo(i,s);for(let r=1;r<=t;r++){let o=rc[r]*e,a=Bo[r]+Qi[r]*o,c=Oo[r]+ji[r]*o;n.quadraticCurveTo(i,s,(i+a)/2,(s+c)/2),i=a,s=c}n.lineTo(i,s);for(let r=t-1;r>=0;r--){let o=rc[r]*e,a=Bo[r]-Qi[r]*o,c=Oo[r]-ji[r]*o;n.quadraticCurveTo(i,s,(i+a)/2,(s+c)/2),i=a,s=c}n.closePath(),n.fill()}function Xd(n,t){n.beginPath(),n.moveTo(0,-t);for(let e=0;e<4;e++){let i=(e-1)*Ji*.5;n.quadraticCurveTo(.13*t*(Zi(i)-Cn(i)),.13*t*(Cn(i)+Zi(i)),-t*Cn(i),t*Zi(i))}n.fill()}function qd(n,t,e){let i=n.createRadialGradient(0,0,0,0,0,t);i.addColorStop(0,"#ffffffbd"),i.addColorStop(.29,e+"57"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(-t,-t,t*2,t*2)}function Yd(n,t,e){switch(n.fillStyle=e,n.strokeStyle="#fffef1",n.lineWidth=.14,n.beginPath(),t){case"bubble":n.arc(0,0,.94,0,Ai),n.fillStyle="#a1faff33",n.fill(),n.stroke(),n.beginPath(),n.arc(0,0,.66,-2.8,-1.96),n.lineWidth=.25,n.stroke(),n.beginPath(),n.arc(.29,.41,.15,0,Ai),n.fillStyle="#fff",n.fill();return;case"star":for(let i=0;i<10;i++){let s=i%2?.42:1;n.lineTo(s*Cn(Ji*i/5),-s*Zi(Ji*i/5))}break;case"heart":n.moveTo(0,.96),n.bezierCurveTo(-1.94,-.41,-.61,-1.43,0,-.44),n.bezierCurveTo(.61,-1.43,1.94,-.41,0,.96);break;case"berry":n.moveTo(0,1.06),n.bezierCurveTo(-.36,.99,-1.47,-.62,-.32,-.76),n.bezierCurveTo(1.46,-1.08,.59,.95,0,1.06),n.fill(),n.stroke(),n.beginPath(),n.arc(-.21,-.14,.11,0,Ai),n.arc(.23,.19,.1,0,Ai),n.fillStyle="#fffef1",n.fill(),n.beginPath(),n.moveTo(-.91,-.84),n.lineTo(-.16,-.72),n.lineTo(0,-1.14),n.lineTo(.27,-.74),n.lineTo(.81,-.85),n.lineTo(0,-.41),n.fillStyle="#bbffd1",n.fill();return;case"blossom":for(let i=0;i<5;i++){let s=i*Ai/5-Ji/2;n.moveTo(.6*Zi(s)+.41,.6*Cn(s)),n.arc(.6*Zi(s),.6*Cn(s),.41,0,Ai)}n.fill(),n.stroke(),n.beginPath(),n.arc(0,0,.29,0,Ai),n.fillStyle="#fff1aa",n.fill();return;case"snow":for(let i=0;i<6;i++){let s=i*Ji/3,r=Zi(s),o=Cn(s);n.moveTo(0,0),n.lineTo(r,o),n.moveTo(r*.71-o*.23,o*.71+r*.23),n.lineTo(r*.48,o*.48),n.lineTo(r*.71+o*.23,o*.71-r*.23)}n.stroke();return;case"feather":n.moveTo(-.42,.85),n.quadraticCurveTo(-.92,-.36,.65,-1.2),n.lineTo(.49,-.37),n.lineTo(.18,-.13),n.lineTo(.48,-.24),n.quadraticCurveTo(.35,.57,-.42,.85);break;case"maple":n.moveTo(0,-1),n.lineTo(.2,-.26),n.lineTo(.78,-.56),n.lineTo(.56,.02),n.lineTo(1,.13),n.lineTo(.61,.48),n.lineTo(.02,.66),n.lineTo(-.61,.48),n.lineTo(-1,.13),n.lineTo(-.56,.02),n.lineTo(-.78,-.56),n.lineTo(-.2,-.26);break;case"petal":n.moveTo(0,1.05),n.bezierCurveTo(-1.31,-.01,-.72,-1.34,0,-.7),n.bezierCurveTo(.72,-1.34,1.31,-.01,0,1.05);break;case"leaf":n.moveTo(-.56,.86),n.quadraticCurveTo(-.89,-.35,.65,-1.09),n.quadraticCurveTo(1.07,.54,-.56,.86);break}n.closePath(),n.fill(),n.stroke(),(t==="leaf"||t==="maple"||t==="feather")&&(n.beginPath(),t==="maple"?(n.moveTo(0,1.03),n.lineTo(0,-.35)):(n.moveTo(-.61,1.04),n.quadraticCurveTo(-.36,.28,.26,-.49)),n.lineWidth=.105,n.stroke())}function Qh(n,t,e,i,s){if(!t||t.length<3||!(i>.001))return;let r=Gd(t);if(!r)return;let o=mn[r],a=Hn(250,An(55,Sr[r])),c=n.globalAlpha*sc(i)*Rs((o/a-.065)/.68)*Rs((r-1)/6);if(!(c>.004))return;let l=Hn(48,An(14,Math.ceil(o/8)));Wd(r,o,l);let[h,f,u,p]=Kh[e]||Kh[0],g=1.72*s+.71*e;n.save();try{n.lineCap="round",n.lineJoin="round";for(let T=0;T<2;T++){for(let b=0;b<=l;b++){let y=b/l,C=Cn(g+y*7.8+T*2.85),R=(1-y)*Ps[b]*(.085*C+.018*Cn(g*.73+y*15.3)+.028*(T?1:-1)),A=Hd(An(0,Cn(Ji*y)))*Rs(y*3.2);Bo[b]=$i[b]+Qi[b]*R,Oo[b]=Ki[b]+ji[b]*R,rc[b]=Ps[b]*A*(T?.015:.024)*(1+.28*C)}n.fillStyle=T?f:h,n.globalAlpha=c*.065,Fo(n,l,2.9),n.globalAlpha=c*.135,Fo(n,l,1.45),n.globalAlpha=c*.25,Fo(n,l,.64),n.fillStyle=T?"#fffef7":f,n.globalAlpha=c*.48,Fo(n,l,.2)}let v=sc(o/(a*2.6)),m=1+v*3.3,d=11+v*14;for(let T=0;T<d;T++){let b=T<4,y=!b&&T%4===0,C=T*.618034+.237+s*(b?.68:1.14),R=C-Math.floor(C),A=1-R,w=Rs(A*4)*Rs(R*5)*Rs((b?m:d)-T);if(w<.035)continue;let _=A*l,x=Hn(l-1,Math.floor(_)),E=_-x,L=Cn(T*17.34+e+s*1.48),N=Ps[x]+E*(Ps[x+1]-Ps[x]),G=(T%2?1:-1)*N*(.037+.108*R)*(.94+.42*L),V=$i[x]+E*($i[x+1]-$i[x])+G*(Qi[x]+E*(Qi[x+1]-Qi[x])),O=Ki[x]+E*(Ki[x+1]-Ki[x])+G*(ji[x]+E*(ji[x+1]-ji[x]))-N*.049*R,W=c*w;if(n.globalAlpha=W*(b?.8:.63+.28*L),!b&&!y){n.fillStyle=T%3?"#fffeee":f,n.beginPath(),n.arc(V,O,.46+Hn(1.38,N*.0056)*(.81+.42*L),0,Ai),n.fill();continue}n.save(),n.translate(V,O);let k=Hn(7.4,An(2.2,N*.034))*(.88+.15*L);qd(n,k*(b?2.36:1.94),b?u:f),n.rotate(.41*L+(b&&T%2?-.27:.16)),b?(n.scale(k,k),Yd(n,p,u)):(n.fillStyle="#fffde7",Xd(n,k*.73)),n.restore()}}finally{n.restore()}}var{sin:ts,cos:oc,min:jh,max:Zd,abs:Jd}=Math,es=()=>performance.now()/1e3,tu=n=>document.getElementById(n),Ci=(n,t,e)=>{e?n.dataset[t]!==e&&(n.dataset[t]=e):n.hasAttribute("data-"+t)&&delete n.dataset[t]};function zo(n=!1){let t=tu("swim"),e=tu("ocean"),i=t.querySelector("img"),s=$h(t),r=document.createElement("canvas");r.className="foamTrail",r.setAttribute("aria-hidden","true"),t.before(r);let o=r.getContext("2d"),a=0,c=0,l=1,h=[],f=!1,u=es()+10,p=null,g=null,v=0,m,d=!1,T=-10,b=!1,y=null,C="",R=-1;function A(O){let W=O?.kind||"",k=O?.p||0;if((W!==C||k<R)&&(R=-1),W&&!O.level){let z=(H,j,$,q)=>{R<H&&k>=H&&k-H<.18&&window.blueSound?.(j,{rate:$,gain:q*(n||W==="pat"?1:.46),group:"toy"})};W==="pat"&&z(0,"chirp",1,.35),W==="bubble"&&(z(.15,"drop",.88,.26),z(.36,"drop",1.07,.28),z(.55,"drop",1.23,.26),z(.74,"bubbles",1.25,.26)),W==="star"&&(z(.15,"swim",1.16,.24),z(.74,"pearl",1.15,.29)),W==="roll"&&(z(.2,"swim",.87,.31),z(.51,"bubbles",.91,.31)),W==="love"&&(z(.09,"squeak",1.06,.22),z(.46,"drop",1.26,.24)),W==="nap"&&z(.17,"bubbles",.76,.15)}C=W,R=k}function w(O,W){a=O,c=W,l=jh(2,devicePixelRatio||1,Math.sqrt(18e5/(a*c))),r.width=Math.round(a*l),r.height=Math.round(c*l),o.setTransform(l,0,0,l,0,0),h.length=0}function _(){clearTimeout(m?.id),m=null}function x(){f&&(o.clearRect(0,0,a,c),f=!1)}function E(){_(),p=g=null,u=es()+10,b=d=!1,h.length=0,Ci(t,"play"),Ci(t,"stroke"),s(0,null,null),i.style.removeProperty("scale"),t.style.removeProperty("--glide"),x()}function L(){let O=es();u=O+10,p&&p.kind!=="pat"&&(g={...p,at:O},Ci(t,"play"),p=null)}function N(){!b||document.hidden||document.querySelector("dialog[open]")||(p={kind:"pat",at:es(),duration:2.1},g=null,u=p.at+12.1)}if(!n){t.title="\u8F7B\u70B9\u524D\u8FDB \xB7 \u957F\u6309\u6478\u6478\u5C0F\u6D77\u8C5A",t.setAttribute("aria-description","\u957F\u6309\u6216\u6309 P \u952E\u53EF\u4EE5\u6478\u6478\u5C0F\u6D77\u8C5A"),t.setAttribute("aria-keyshortcuts","P");let O=(W,k)=>document.addEventListener(W,k,{passive:!0,capture:!0});O("pointerdown",W=>{e.classList.contains("immersive")&&(L(),_(),d=!0,T=-10,!(!W.isPrimary||W.button!==0||!b||!t.contains(W.target))&&(m={x:W.clientX,y:W.clientY,id:setTimeout(()=>{b&&(T=es(),N(),m.petted=!0)},520)}))}),O("pointermove",W=>{e.classList.contains("immersive")&&(m&&Math.hypot(W.clientX-m.x,W.clientY-m.y)>10&&_(),W.pointerType==="mouse"&&(!y||Math.hypot(W.clientX-y.x,W.clientY-y.y)>3)&&(y={x:W.clientX,y:W.clientY},L()))});for(let W of["pointerup","pointercancel"])O(W,()=>{m?.petted&&(T=es()),d=!1,_()});O("keydown",W=>{L(),W.code==="KeyP"&&!W.repeat&&!W.altKey&&!W.metaKey&&!W.ctrlKey&&N()}),O("wheel",L),t.addEventListener("contextmenu",W=>{b&&W.preventDefault()}),t.addEventListener("click",W=>{W.detail&&es()-T<.65&&(W.preventDefault(),W.stopImmediatePropagation(),T=-10)},!0),window.addEventListener("blur",()=>{_(),d=!1,L()})}function G(O,W,k){if(b=k,!k)return p=g=null,u=O+10,_(),Ci(t,"play"),null;if(!d&&O>=u&&!p){let z=ri[(W+v)%ri.length][0];p={kind:z,at:O,duration:z==="nap"?6.1:4.85},v++}if(p){let z=Zd(0,(O-p.at)/p.duration);if(z<1)return p.p=z,Ci(t,"play",p.kind),p;Ci(t,"play"),p=null,u=O+[10,7.5,11,9,13][v%5]}if(g){let z=1-Vn(O-g.at,0,.29);if(z>0)return{...g,level:z};g=null}return null}function V(O,W,k,z,H,j,$){let q=n?{x:a*.467,y:c*.477,w:jh(a*.575,c*.434),angle:-.04,depth:5.35}:Zh(O,W,a,c,k,z,H),{x:U,y:tt,w:lt,angle:at,stroke:xt,progress:yt}=q,it=n?$:G(W,Math.round(O),j&&!xt);A(it),Ci(t,"stroke",xt),n&&Ci(t,"play",it?.kind);let ht=.013*ts(W*1.43),gt=.029*ts(W*1.85),ut=at,M=1,K=null,B=it?.level??1;it&&(K=qh(it.kind,it.p||0,n),ht+=B*K.dx,gt+=B*K.dy,ut+=B*Math.atan2(ts(K.turn),oc(K.turn)),M+=B*(K.size-1));let D=lt*M,F=U+lt*ht,rt=tt+lt*gt,J=q.hit||lt,P=(D/J).toFixed(5),S="translate("+(ht*lt).toFixed(2)+"px,"+(gt*lt).toFixed(2)+"px) rotate("+ut.toFixed(4)+"rad)";i.style.scale=P,t.style.setProperty("--glide",S),t.style.setProperty("--pal-size",P);let Y=xt?ts(Math.PI*yt):0;s(W,K,xt,it?.p??yt,Y,ts(ut));let Q=(Z,mt)=>({x:F+D*(Z*oc(ut)-mt*ts(ut))/220,y:rt+D*(Z*ts(ut)+mt*oc(ut))/220}),nt=Q(101,-25);if(x(),xt){let Z=Q(-73,46),mt=Math.floor(O)+1,ct=h[h.length-1];for(ct&&(ct.n!==mt||W-ct.t>.2||Jd(ct.s-O)>.23)&&(h.length=0),h.push({...Z,w:D,t:W,s:O,n:mt});h.length>1&&h[0].t<W-.5;)h.shift();let _t=Vn(yt,0,.13)*(1-Vn(yt,.8,1));Qh(o,h,mt,_t,W),f=!0}else h.length=0;return it&&(o.save(),o.translate(U,tt),o.scale(lt,lt),o.globalAlpha=B,Yh(o,it.kind,it.p||0,{x:(nt.x-U)/lt,y:(nt.y-tt)/lt}),o.restore(),f=!0),{x:U,y:tt,hit:J,depth:q.depth,nose:nt}}return{fit:w,draw:V,reset:E}}var $d=['<g fill="#65e0fb55" stroke="#caffff"><circle cx="12" cy="19" r="8"/><circle cx="23" cy="9" r="5"/><circle cx="24" cy="24" r="2.6"/></g><path d="M7 18q1-3 4-4M21 8l1-1" stroke="#fff"/>','<path d="M14 5q2-5 4 0l3 6 6 1q4 1 1 4l-5 4 1 7q0 4-4 1l-4-3-5 3q-4 2-3-2l1-6-5-5q-3-3 1-3l6-1Z" stroke="#fff4c0" fill="#ffcd5a"/><path d="m13 13 2-4" stroke="#fff"/>','<g stroke="#92f7fe"><path d="M9 24C-3 11 19 0 22 14S3 28 9 13C15 1 34 13 25 24" fill="none"/><path d="m20 24 6 1 2-6" fill="none"/></g><circle cx="16" cy="17" r="2" fill="#fff2ac"/>','<path d="M16 28C10 23 1 17 4 9q4-8 12-1 8-7 12 1c3 8-6 14-12 19Z" stroke="#ffe0e8" fill="#ff91b6"/><path d="M8 13q0-3 3-3" stroke="#fff"/>','<path d="M17 4C-1 3-1 28 16 28q10-1 11-10Q12 21 17 4Z" fill="#ffdc77" stroke="#fff0b6"/><path d="M24 4v8m-4-4h8" stroke="#fffde0"/>'],ac=n=>'<svg viewBox="0 0 32 32" aria-hidden="true" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+n+"</svg>",Kd=ac('<path stroke="currentColor" stroke-width="4" d="M11 7v18M21 7v18"/>'),Qd=ac('<path fill="currentColor" d="M9 6 26 16 9 26Z"/>');window.openPetRoom=()=>{let n=document.getElementById("ocean"),t=document.getElementById("swim"),e=matchMedia("(prefers-reduced-motion: reduce)");document.title=window.blueText("pal.title")+" \xB7 "+window.blueText("global.name"),n.classList.add("immersive","palRoom");for(let C of n.children)C.id!=="field"&&(C.hidden=!0);for(let C of document.getElementById("field").children)C!==t&&(C.hidden=!0);t.setAttribute("aria-label","\u6478\u6478\u5C0F\u6D77\u8C5A");let i=document.createElement("section");i.className="petRoomPanel",i.innerHTML=`
 <div class="petTop">
  <a href="route.html?trip#gift">\u2190\u3000${window.blueText.html("pal.home")}</a>
  <button class="petToggle" type="button"></button>
 </div>
 <div class="petTitle"><small></small><h1>${window.blueText.html("pal.title")}</h1></div>
 <div class="petToys">
   <h2></h2>
   <div class="petChoices" role="group" aria-label="\u9009\u4E00\u4E2A\u52A8\u4F5C"></div>
   <p>${window.blueText.html("pal.hint")}</p>
 </div>`,i.querySelector(".petTitle small").textContent=Array.from(window.blueText("global.series")).join(" "),n.append(i);let s=document.createElement("div");s.className="petDust",s.setAttribute("aria-hidden","true");for(let C=0;C<38;C++){let R=document.createElement("i");R.style.cssText="left:"+C*37%101+"%;width:"+(C%5?2+C%4:9+C%10)+"px;animation-delay:-"+C*2.67%16+"s;animation-duration:"+(10+C%9)+"s",s.append(R)}n.prepend(s);let r=zo(!0),o=i.querySelector("h2"),a=i.querySelector(".petToggle"),c=ri.map(([C,R],A)=>{let w=document.createElement("button");return w.type="button",w.innerHTML=ac($d[A]),w.setAttribute("aria-label",R),w.title=R,w.onclick=()=>v(A),i.querySelector(".petChoices").append(w),w}),l=!e.matches,h=l?-.4:1.3,f=performance.now(),u=-1,p=0,g=null;function v(C){h=C*5+.015,g=null,l||(h+=1.28),d()}function m(){a.innerHTML=l?Kd+window.blueText.html("pal.pause"):Qd+window.blueText.html("pal.start"),n.classList.toggle("still",!l)}function d(){let C=Math.floor(Math.max(0,h)/5)%ri.length;u!==C&&(u=C,c.forEach((E,L)=>E.setAttribute("aria-pressed",String(L===C))),o.textContent=ri[C][1]);let R=Math.max(0,h),A=g!==null&&R-g<2,w=A?{kind:"pat",p:(R-g)/2}:{kind:ri[C][0],p:R%5/5},_=A?window.blueText("pal.pat"):ri[C][1];o.textContent!==_&&(o.textContent=_);let x=r.draw(0,R,!0,0,0,!1,h<0?null:w);n.style.setProperty("--dx",x.x+"px"),n.style.setProperty("--dy",x.y+"px"),n.style.setProperty("--dw",x.hit+"px"),n.style.setProperty("--sway",(2.3*Math.sin(.26*R)).toFixed(3)+"%"),n.style.setProperty("--heave",(1.41*Math.cos(.46*R)).toFixed(3)+"%")}function T(C){p=0,!(!l||document.hidden)&&(C-f>=1e3/35&&(h+=(C-f)/1e3,f=C,d()),p=requestAnimationFrame(T))}function b(){cancelAnimationFrame(p),f=performance.now(),l&&!document.hidden&&(p=requestAnimationFrame(T))}a.onclick=()=>{l=!l,l||window.blueSound?.stop("toy"),m(),b()},t.onclick=()=>{h=Math.max(0,h),g=h-(l?0:.77),d()},document.addEventListener("visibilitychange",b),e.addEventListener("change",()=>{l=!e.matches,m(),b()});let y=()=>{r.fit(n.clientWidth,n.clientHeight),d()};new ResizeObserver(y).observe(n),m(),y(),b()};var Xa="175";var Iu=0,Xc=1,Lu=2;var qc=1,Du=2,Zn=3,di=0,$e=1,ge=2,_i=0,pi=1,hn=2,Yc=3,Zc=4,Uu=5,Fi=100,Nu=101,Fu=102,Bu=103,Ou=104,zu=200,ku=201,Vu=202,Hu=203,pa=204,ma=205,Gu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,Ju=212,$u=213,Ku=214,qa=0,Ya=1,Za=2,as=3,Ja=4,$a=5,Ka=6,Qa=7,ja=0,Qu=1,ju=2,vi=0,tf=1,ef=2,nf=3,sf=4,rf=5,of=6,af=7;var Jc=300,gs=301,xs=302,tl=303,el=304,mo=306,ga=1e3,Ni=1001,xa=1002,Qe=1003,lf=1004;var go=1005;var Dn=1006,nl=1007;var Jn=1008;var $n=1009,$c=1010,Kc=1011,Vi=1012,il=1013,Hi=1014,Fn=1015,cr=1016,sl=1017,rl=1018,hr=1020,Qc=35902,jc=1021,th=1022,bn=1023,eh=1024,nh=1025,$s=1026,ur=1027,ol=1028,al=1029,ih=1030,ll=1031;var cl=1033,xo=33776,_o=33777,vo=33778,yo=33779,hl=35840,ul=35841,fl=35842,dl=35843,pl=36196,ml=37492,gl=37496,xl=37808,_l=37809,vl=37810,yl=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,Tl=37816,El=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,Mo=36492,Il=36494,Ll=36495,sh=36283,Dl=36284,Ul=36285,Nl=36286;var Or=2300,_a=2301,da=2302,Dc=2400,Uc=2401,Nc=2402;var cf=3200,hf=3201;var Fl=0,uf=1,yi="",Oe="srgb",ls="srgb-linear",zr="linear",ce="srgb";var os=7680;var Fc=519,ff=512,df=513,pf=514,rh=515,mf=516,gf=517,xf=518,_f=519,va=35044,oh=35048;var ah="300 es",Wn=2e3,kr=2001;var mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Ur=Math.PI/180,Ks=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function lh(n,t){return(n%t+t)%t}function jd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function tp(n,t,e){return n!==t?(e-n)/(t-n):0}function Nr(n,t,e){return(1-e)*n+e*t}function ep(n,t,e,i){return Nr(n,t,1-Math.exp(-e*i))}function np(n,t=1){return t-Math.abs(lh(n,t*2)-t)}function ip(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function sp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function rp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function op(n,t){return n+Math.random()*(t-n)}function ap(n){return n*(.5-Math.random())}function lp(n){n!==void 0&&(eu=n);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cp(n){return n*Ur}function hp(n){return n*Ks}function up(n){return(n&n-1)===0&&n!==0}function fp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Kn={DEG2RAD:Ur,RAD2DEG:Ks,generateUUID:Xn,clamp:$t,euclideanModulo:lh,mapLinear:jd,inverseLerp:tp,lerp:Nr,damp:ep,pingpong:np,smoothstep:ip,smootherstep:sp,randInt:rp,randFloat:op,randFloatSpread:ap,seededRandom:lp,degToRad:cp,radToDeg:hp,isPowerOfTwo:up,ceilPowerOfTwo:fp,floorPowerOfTwo:dp,setQuaternionFromProperEuler:pp,normalize:le,denormalize:Ln},St=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],p=i[5],g=i[8],v=s[0],m=s[3],d=s[6],T=s[1],b=s[4],y=s[7],C=s[2],R=s[5],A=s[8];return r[0]=o*v+a*T+c*C,r[3]=o*m+a*b+c*R,r[6]=o*d+a*y+c*A,r[1]=l*v+h*T+f*C,r[4]=l*m+h*b+f*R,r[7]=l*d+h*y+f*A,r[2]=u*v+p*T+g*C,r[5]=u*m+p*b+g*R,r[8]=u*d+p*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,p=l*r-o*c,g=e*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lc.makeScale(t,e)),this}rotate(t){return this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new qt;function ch(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vf(){let n=Qs("canvas");return n.style.display="block",n}var nu={};function bo(n){n in nu||(nu[n]=!0,console.warn(n))}function yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Mf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var iu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?zr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:t,whitePoint:i,transfer:zr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),n}var ee=mp();function fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Is===void 0&&(Is=Qs("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Is}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fi(e[i]/255)*255):e[i]=fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xp=0,ke=class n extends mi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=Dn,o=Jn,a=bn,c=$n,l=n.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Xn(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ga:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ga:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Jc;ke.DEFAULT_ANISOTROPY=1;var _e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(p+1)/2,C=(d+1)/2,R=(h+u)/4,A=(f+v)/4,w=(g+m)/4;return b>y&&b>C?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=R/i,r=A/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=w/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=A/r,s=w/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(f-v)/T,this.z=(u-h)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends mi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ke(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new js(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ma{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vr=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ze=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==u||l!==p||h!==g){let m=1-a,d=c*u+l*p+h*g+f*v,T=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let C=Math.sqrt(b),R=Math.atan2(C,d*T);m=Math.sin(m*R)/C,a=Math.sin(a*R)/C}let y=a*T;if(c=c*m+u*y,l=l*m+p*y,h=h*m+g*y,f=f*m+v*y,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*p-l*u,t[e+1]=c*g+h*u+l*f-a*p,t[e+2]=l*g+h*p+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),u=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new X,ru=new Ze,vn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),Vo.subVectors(this.max,wr),Ls.subVectors(t.a,wr),Ds.subVectors(t.b,wr),Us.subVectors(t.c,wr),Ri.subVectors(Ds,Ls),Pi.subVectors(Us,Ds),ns.subVectors(Ls,Us);let e=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-ns.z,ns.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,ns.z,0,-ns.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-ns.y,ns.x,0];return!uc(e,Ls,Ds,Us,Vo)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,Ls,Ds,Us,Vo))?!1:(Ho.crossVectors(Ri,Pi),e=[Ho.x,Ho.y,Ho.z],uc(e,Ls,Ds,Us,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new X,new X,new X,new X,new X,new X,new X,new X],Rn=new X,ko=new vn,Ls=new X,Ds=new X,Us=new X,Ri=new X,Pi=new X,ns=new X,wr=new X,Vo=new X,Ho=new X,is=new X;function uc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){is.fromArray(n,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),l=e.dot(is),h=i.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var _p=new vn,Tr=new X,fc=new X,Je=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(fc)),this.expandByPoint(Tr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new X,dc=new X,Go=new X,Ii=new X,pc=new X,Wo=new X,mc=new X,Hr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){dc.copy(t).add(e).multiplyScalar(.5),Go.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(dc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Go),a=Ii.dot(this.direction),c=-Ii.dot(Go),l=Ii.lengthSq(),h=Math.abs(1-o*o),f,u,p,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(dc).addScaledVector(Go,u),p}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){pc.subVectors(e,t),Wo.subVectors(i,t),mc.crossVectors(pc,Wo);let o=this.direction.dot(mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let c=a*this.direction.dot(Wo.crossVectors(Ii,Wo));if(c<0)return null;let l=a*this.direction.dot(pc.cross(Ii));if(l<0||c+l>o)return null;let h=-a*Ii.dot(mc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,u,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,u,p,g,v,m)}set(t,e,i,s,r,o,a,c,l,h,f,u,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,g=l*h,v=l*f;e[0]=u+v*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,g=l*h,v=l*f;e[0]=u-v*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,p=o*f,g=a*h,v=a*f;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vp,t,yp)}lookAt(t,e,i){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Li.crossVectors(i,on),Li.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Li.crossVectors(i,on)),Li.normalize(),Xo.crossVectors(on,Li),s[0]=Li.x,s[4]=Xo.x,s[8]=on.x,s[1]=Li.y,s[5]=Xo.y,s[9]=on.y,s[2]=Li.z,s[6]=Xo.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],T=i[3],b=i[7],y=i[11],C=i[15],R=s[0],A=s[4],w=s[8],_=s[12],x=s[1],E=s[5],L=s[9],N=s[13],G=s[2],V=s[6],O=s[10],W=s[14],k=s[3],z=s[7],H=s[11],j=s[15];return r[0]=o*R+a*x+c*G+l*k,r[4]=o*A+a*E+c*V+l*z,r[8]=o*w+a*L+c*O+l*H,r[12]=o*_+a*N+c*W+l*j,r[1]=h*R+f*x+u*G+p*k,r[5]=h*A+f*E+u*V+p*z,r[9]=h*w+f*L+u*O+p*H,r[13]=h*_+f*N+u*W+p*j,r[2]=g*R+v*x+m*G+d*k,r[6]=g*A+v*E+m*V+d*z,r[10]=g*w+v*L+m*O+d*H,r[14]=g*_+v*N+m*W+d*j,r[3]=T*R+b*x+y*G+C*k,r[7]=T*A+b*E+y*V+C*z,r[11]=T*w+b*L+y*O+C*H,r[15]=T*_+b*N+y*W+C*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*a*u+i*l*u+s*a*p-i*c*p)+v*(+e*c*p-e*l*u+r*o*u-s*o*p+s*l*h-r*c*h)+m*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*h-i*l*h)+d*(-s*a*h-e*c*f+e*a*u+s*o*f-i*o*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],T=f*m*l-v*u*l+v*c*p-a*m*p-f*c*d+a*u*d,b=g*u*l-h*m*l-g*c*p+o*m*p+h*c*d-o*u*d,y=h*v*l-g*f*l+g*a*p-o*v*p-h*a*d+o*f*d,C=g*f*c-h*v*c-g*a*u+o*v*u+h*a*m-o*f*m,R=e*T+i*b+s*y+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return t[0]=T*A,t[1]=(v*u*r-f*m*r-v*s*p+i*m*p+f*s*d-i*u*d)*A,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*d+i*c*d)*A,t[3]=(f*c*r-a*u*r-f*s*l+i*u*l+a*s*p-i*c*p)*A,t[4]=b*A,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*d+e*u*d)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*A,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*p+e*c*p)*A,t[8]=y*A,t[9]=(g*f*r-h*v*r-g*i*p+e*v*p+h*i*d-e*f*d)*A,t[10]=(o*v*r-g*a*r+g*i*l-e*v*l-o*i*d+e*a*d)*A,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*p-e*a*p)*A,t[12]=C*A,t[13]=(h*v*s-g*f*s+g*i*u-e*v*u-h*i*m+e*f*m)*A,t[14]=(g*a*s-o*v*s-g*i*c+e*v*c+o*i*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,p=r*h,g=r*f,v=o*h,m=o*f,d=a*f,T=c*l,b=c*h,y=c*f,C=i.x,R=i.y,A=i.z;return s[0]=(1-(v+d))*C,s[1]=(p+y)*C,s[2]=(g-b)*C,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(u+d))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(g+b)*A,s[9]=(m-T)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let l=1/r,h=1/o,f=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=f,Pn.elements[9]*=f,Pn.elements[10]*=f,e.setFromRotationMatrix(Pn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Wn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),p,g;if(a===Wn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wn){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),u=(e+t)*l,p=(i+s)*h,g,v;if(a===Wn)g=(o+r)*f,v=-2*f;else if(a===kr)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new X,Pn=new ne,vp=new X(0,0,0),yp=new X(1,1,1),Li=new X,Xo=new X,on=new X,ou=new ne,au=new Ze,Ie=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ie.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mp=0,lu=new X,Fs=new Ze,li=new ne,qo=new X,Er=new X,bp=new X,Sp=new Ze,cu=new X(1,0,0),hu=new X(0,1,0),uu=new X(0,0,1),fu={type:"added"},wp={type:"removed"},Bs={type:"childadded",child:null},gc={type:"childremoved",child:null},Me=class n extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Ie,i=new Ze,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new qt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Er,qo,this.up):li.lookAt(qo,Er,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(li),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wp),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Me.DEFAULT_UP=new X(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new X,ci=new X,xc=new X,hi=new X,Os=new X,zs=new X,du=new X,_c=new X,vc=new X,yc=new X,Mc=new _e,bc=new _e,Sc=new _e,ui=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){In.subVectors(s,e),ci.subVectors(i,e),xc.subVectors(t,e);let o=In.dot(In),a=In.dot(ci),c=In.dot(xc),l=ci.dot(ci),h=ci.dot(xc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,i),Sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(t,e,i,s){return In.subVectors(i,e),ci.subVectors(t,e),In.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),In.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,i),zs.subVectors(r,i),_c.subVectors(t,i);let c=Os.dot(_c),l=zs.dot(_c);if(c<=0&&l<=0)return e.copy(i);vc.subVectors(t,s);let h=Os.dot(vc),f=zs.dot(vc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Os,o);yc.subVectors(t,r);let p=Os.dot(yc),g=zs.dot(yc);if(g>=0&&p<=g)return e.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(zs,a);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return du.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(du,a);let d=1/(m+v+u);return o=v*d,a=u*d,e.copy(i).addScaledVector(Os,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var At=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=lh(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=wc(o,r,t+1/3),this.g=wc(o,r,t),this.b=wc(o,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let i=Sf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ee.fromWorkingColorSpace(Be.copy(this),t),Math.round($t(Be.r*255,0,255))*65536+Math.round($t(Be.g*255,0,255))*256+Math.round($t(Be.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Be.copy(this),e);let i=Be.r,s=Be.g,r=Be.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Oe){ee.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,i=Be.g,s=Be.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Yo);let i=Nr(Di.h,Yo.h,e),s=Nr(Di.s,Yo.s,e),r=Nr(Di.l,Yo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new At;At.NAMES=Sf;var Tp=0,Un=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=pi,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pa&&(i.blendSrc=this.blendSrc),this.blendDst!==ma&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yn=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new X,Zo=new St,Ep=0,Ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=va,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==va&&(t.usage=this.usage),t}};var Wr=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xr=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ap=0,xn=new ne,Tc=new Me,ks=new X,an=new vn,Ar=new vn,Pe=new X,Qt=class n extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?Xr:Wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(an.min,Ar.min),an.expandByPoint(Pe),Pe.addVectors(an.max,Ar.max),an.expandByPoint(Pe)):(an.expandByPoint(Ar.min),an.expandByPoint(Ar.max))}an.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(ks.fromBufferAttribute(t,l),Pe.add(ks)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<i.count;w++)a[w]=new X,c[w]=new X;let l=new X,h=new X,f=new X,u=new St,p=new St,g=new St,v=new X,m=new X;function d(w,_,x){l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,x),u.fromBufferAttribute(r,w),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(l),f.sub(l),p.sub(u),g.sub(u);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(E),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(E),a[w].add(v),a[_].add(v),a[x].add(v),c[w].add(m),c[_].add(m),c[x].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let w=0,_=T.length;w<_;++w){let x=T[w],E=x.start,L=x.count;for(let N=E,G=E+L;N<G;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let b=new X,y=new X,C=new X,R=new X;function A(w){C.fromBufferAttribute(s,w),R.copy(C);let _=a[w];b.copy(_),b.sub(C.multiplyScalar(C.dot(_))).normalize(),y.crossVectors(R,_);let E=y.dot(c[w])<0?-1:1;o.setXYZW(w,b.x,b.y,b.z,E)}for(let w=0,_=T.length;w<_;++w){let x=T[w],E=x.start,L=x.count;for(let N=E,G=E+L;N<G;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,f=new X;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new Ye(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=new ne,ss=new Hr,Jo=new Je,mu=new X,$o=new X,Ko=new X,Qo=new X,Ec=new X,jo=new X,gu=new X,ta=new X,Kt=class extends Me{constructor(t=new Qt,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Ec.fromBufferAttribute(f,t),o?jo.addScaledVector(Ec,h):jo.addScaledVector(Ec.sub(e),h))}e.add(jo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Jo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Jo,mu)===null||ss.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),ss.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,C=b;y<C;y+=3){let R=a.getX(y),A=a.getX(y+1),w=a.getX(y+2);s=ea(this,d,t,i,l,h,f,R,A,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=ea(this,o,t,i,l,h,f,T,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,C=b;y<C;y+=3){let R=y,A=y+1,w=y+2;s=ea(this,d,t,i,l,h,f,R,A,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=m,b=m+1,y=m+2;s=ea(this,o,t,i,l,h,f,T,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cp(n,t,e,i,s,r,o,a){let c;if(t.side===$e?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===di,a),c===null)return null;ta.copy(a),ta.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ta);return l<e.near||l>e.far?null:{distance:l,point:ta.clone(),object:n}}function ea(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,$o),n.getVertexPosition(c,Ko),n.getVertexPosition(l,Qo);let h=Cp(n,t,e,i,$o,Ko,Qo,gu);if(h){let f=new X;ui.getBarycoord(gu,$o,Ko,Qo,f),s&&(h.uv=ui.getInterpolatedAttribute(s,a,c,l,f,new St)),r&&(h.uv1=ui.getInterpolatedAttribute(r,a,c,l,f,new St)),o&&(h.normal=ui.getInterpolatedAttribute(o,a,c,l,f,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new X,materialIndex:0};ui.getNormal($o,Ko,Qo,u.normal),h.face=u,h.barycoord=f}return h}var qn=class n extends Qt{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(f,2));function g(v,m,d,T,b,y,C,R,A,w,_){let x=y/A,E=C/w,L=y/2,N=C/2,G=R/2,V=A+1,O=w+1,W=0,k=0,z=new X;for(let H=0;H<O;H++){let j=H*E-N;for(let $=0;$<V;$++){let q=$*x-L;z[v]=q*T,z[m]=j*b,z[d]=G,l.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[d]=R>0?1:-1,h.push(z.x,z.y,z.z),f.push($/A),f.push(1-H/w),W+=1}}for(let H=0;H<w;H++)for(let j=0;j<A;j++){let $=u+j+V*H,q=u+j+V*(H+1),U=u+(j+1)+V*(H+1),tt=u+(j+1)+V*H;c.push($,q,tt),c.push(q,U,tt),k+=6}a.addGroup(p,k,_),p+=k,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function Rp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Bl={clone:_s,merge:He},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qr=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new X,xu=new St,_u=new St,ze=class extends qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vs=-90,Hs=1,Sa=class extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new ze(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new ze(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new ze(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let c=new ze(Vs,Hs,t,e);c.layers=this.layers,this.add(c);let l=new ze(Vs,Hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yr=class extends ke{constructor(t=[],e=gs,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:_i});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Jn&&(e.minFilter=Dn),new Sa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},me=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new me;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var cs=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ie,this.environmentIntensity=1,this.environmentRotation=new Ie,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ta=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=va,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new X,Jr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ln(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ln(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},er=class extends Un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gs,Cr=new X,Ws=new X,Xs=new X,qs=new St,Rr=new St,wf=new ne,na=new X,Pr=new X,ia=new X,vu=new St,Ac=new St,yu=new St,$r=class extends Me{constructor(t=new er){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new Qt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ta(e,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new Jr(i,3,0,!1)),Gs.setAttribute("uv",new Jr(i,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;sa(na.set(-.5,-.5,0),Xs,o,Ws,s,r),sa(Pr.set(.5,-.5,0),Xs,o,Ws,s,r),sa(ia.set(.5,.5,0),Xs,o,Ws,s,r),vu.set(0,0),Ac.set(1,0),yu.set(1,1);let a=t.ray.intersectTriangle(na,Pr,ia,!1,Cr);if(a===null&&(sa(Pr.set(-.5,.5,0),Xs,o,Ws,s,r),Ac.set(0,1),a=t.ray.intersectTriangle(na,ia,Pr,!1,Cr),a===null))return;let c=t.ray.origin.distanceTo(Cr);c<t.near||c>t.far||e.push({distance:c,point:Cr.clone(),uv:ui.getInterpolation(Cr,na,Pr,ia,vu,Ac,yu,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function sa(n,t,e,i,s,r){qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Rr.x=r*qs.x-s*qs.y,Rr.y=s*qs.x+r*qs.y):Rr.copy(qs),n.copy(t),n.x+=Rr.x,n.y+=Rr.y,n.applyMatrix4(wf)}var Ea=class extends ke{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Qe,h=Qe,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new ne,Mu=new ne,ra=[],bu=new vn,Dp=new ne,Ir=new Kt,Lr=new Je,Bi=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),bu.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Je),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ys),Lr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Mu.multiplyMatrices(i,Ys),Ir.matrixWorld=Mu,Ir.raycast(t,ra);for(let o=0,a=ra.length;o<a;o++){let c=ra[o];c.instanceId=r,c.object=this,e.push(c)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,ol,Fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cc=new X,Up=new X,Np=new qt,Gn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Cc.subVectors(i,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Cc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Np.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Je,oa=new X,nr=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],T=s[13],b=s[14],y=s[15];if(i[0].setComponents(c-r,u-l,m-p,y-d).normalize(),i[1].setComponents(c+r,u+l,m+p,y+d).normalize(),i[2].setComponents(c+o,u+h,m+g,y+T).normalize(),i[3].setComponents(c-o,u-h,m-g,y-T).normalize(),i[4].setComponents(c-a,u-f,m-v,y-b).normalize(),e===Wn)i[5].setComponents(c+a,u+f,m+v,y+b).normalize();else if(e===kr)i[5].setComponents(a,f,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Su=new ne,Bc=new Hr,aa=new Je,la=new X,us=class extends Me{constructor(t=new Qt,e=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Su.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(Su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=u,v=p;g<v;g++){let m=l.getX(g);la.fromBufferAttribute(f,m),wu(la,m,c,s,t,e,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=u,v=p;g<v;g++)la.fromBufferAttribute(f,g),wu(la,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wu(n,t,e,i,s,r,o){let a=Bc.distanceSqToPoint(n);if(a<e){let c=new X;Bc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends ke{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fs=class extends ke{constructor(t,e,i=Hi,s,r,o,a=Qe,c=Qe,l,h=$s){if(h!==$s&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new St:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,c=new ne;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos($t(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos($t(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sr=class extends ln{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new St){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends sr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ca=new X,Rc=new uh,Pc=new uh,Ic=new uh,Mn=class extends ln{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ca.subVectors(s[0],s[1]).add(s[0]),l=ca);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Rc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,v,m),Pc.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,v,m),Ic.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Pc.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Ic.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(Rc.calc(c),Pc.calc(c),Ic.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Fp(n,t){let e=1-n;return e*e*t}function Bp(n,t){return 2*(1-n)*n*t}function Op(n,t){return n*n*t}function Fr(n,t,e,i){return Fp(n,t)+Bp(n,e)+Op(n,i)}function zp(n,t){let e=1-n;return e*e*e*t}function kp(n,t){let e=1-n;return 3*e*e*n*t}function Vp(n,t){return 3*(1-n)*n*n*t}function Hp(n,t){return n*n*n*t}function Br(n,t,e,i,s){return zp(n,t)+kp(n,e)+Vp(n,i)+Hp(n,s)}var Qr=class extends ln{constructor(t=new St,e=new St,i=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends ln{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jr=class extends ln{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ln{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends ln{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends ln{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Tu(a,c.x,l.x,h.x,f.x),Tu(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new St().fromArray(s))}return this}},Pa=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Mn,CubicBezierCurve:Qr,CubicBezierCurve3:Ca,EllipseCurve:sr,LineCurve:jr,LineCurve3:Ra,QuadraticBezierCurve:to,QuadraticBezierCurve3:eo,SplineCurve:no}),Ia=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Pa[s.type]().fromJSON(s))}return this}},io=class extends Ia{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new jr(this.currentPoint.clone(),new St(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new to(this.currentPoint.clone(),new St(t,e),new St(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Qr(this.currentPoint.clone(),new St(t,e),new St(i,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new no(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new sr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var rr=class n extends Qt{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,v=[],m=i/2,d=0;T(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new kt(f,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(p,2));function T(){let y=new X,C=new X,R=0,A=(e-t)/i;for(let w=0;w<=r;w++){let _=[],x=w/r,E=x*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,G=N*c+a,V=Math.sin(G),O=Math.cos(G);C.x=E*V,C.y=-x*i+m,C.z=E*O,f.push(C.x,C.y,C.z),y.set(V,A,O).normalize(),u.push(y.x,y.y,y.z),p.push(N,1-x),_.push(g++)}v.push(_)}for(let w=0;w<s;w++)for(let _=0;_<r;_++){let x=v[_][w],E=v[_+1][w],L=v[_+1][w+1],N=v[_][w+1];(t>0||_!==0)&&(h.push(x,E,N),R+=3),(e>0||_!==r-1)&&(h.push(E,L,N),R+=3)}l.addGroup(d,R,0),d+=R}function b(y){let C=g,R=new St,A=new X,w=0,_=y===!0?t:e,x=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*x,0),u.push(0,x,0),p.push(.5,.5),g++;let E=g;for(let L=0;L<=s;L++){let G=L/s*c+a,V=Math.cos(G),O=Math.sin(G);A.x=_*O,A.y=m*x,A.z=_*V,f.push(A.x,A.y,A.z),u.push(0,x,0),R.x=V*.5+.5,R.y=O*.5*x+.5,p.push(R.x,R.y),g++}for(let L=0;L<s;L++){let N=C+L,G=E+L;y===!0?h.push(G,G+1,N):h.push(G+1,G,N),w+=3}l.addGroup(d,w,y===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var La=class n extends Qt{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let b=new X,y=new X,C=new X;for(let R=0;R<e.length;R+=3)p(e[R+0],b),p(e[R+1],y),p(e[R+2],C),c(b,y,C,T)}function c(T,b,y,C){let R=C+1,A=[];for(let w=0;w<=R;w++){A[w]=[];let _=T.clone().lerp(y,w/R),x=b.clone().lerp(y,w/R),E=R-w;for(let L=0;L<=E;L++)L===0&&w===R?A[w][L]=_:A[w][L]=_.clone().lerp(x,L/E)}for(let w=0;w<R;w++)for(let _=0;_<2*(R-w)-1;_++){let x=Math.floor(_/2);_%2===0?(u(A[w][x+1]),u(A[w+1][x]),u(A[w][x])):(u(A[w][x+1]),u(A[w+1][x+1]),u(A[w+1][x]))}}function l(T){let b=new X;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(T),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let T=new X;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];let y=m(T)/2/Math.PI+.5,C=d(T)/Math.PI+.5;o.push(y,1-C)}g(),f()}function f(){for(let T=0;T<o.length;T+=6){let b=o[T+0],y=o[T+2],C=o[T+4],R=Math.max(b,y,C),A=Math.min(b,y,C);R>.9&&A<.1&&(b<.2&&(o[T+0]+=1),y<.2&&(o[T+2]+=1),C<.2&&(o[T+4]+=1))}}function u(T){r.push(T.x,T.y,T.z)}function p(T,b){let y=T*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){let T=new X,b=new X,y=new X,C=new X,R=new St,A=new St,w=new St;for(let _=0,x=0;_<r.length;_+=9,x+=6){T.set(r[_+0],r[_+1],r[_+2]),b.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),R.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),w.set(o[x+4],o[x+5]),C.copy(T).add(b).add(y).divideScalar(3);let E=m(C);v(R,x+0,T,E),v(A,x+2,b,E),v(w,x+4,y,E)}}function v(T,b,y,C){C<0&&T.x===1&&(o[b]=T.x-1),y.x===0&&y.z===0&&(o[b]=C/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Oi=class extends io{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new io().fromJSON(s))}return this}};function Gp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Tf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Zp(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let p=n[u],g=n[u+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return so(r,o,e,a,c,l,0),o}function Tf(n,t,e,i,s){let r;if(s===rm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Eu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Eu(o/i|0,n[o],n[o+1],r);return r&&or(r,r.next)&&(oo(r),r=r.next),r}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(or(e,e.next)||xe(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function so(n,t,e,i,s,r,o){if(!n)return;!o&&r&&jp(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Xp(n,i,s,r):Wp(n)){t.push(c.i,n.i,l.i),oo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=qp(ds(n),t),so(n,t,e,i,s,r,2)):o===2&&Yp(n,t,e,i,s,r):so(ds(n),t,e,i,s,r,1);break}}}function Wp(n){let t=n.prev,e=n,i=n.next;if(xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),u=Math.max(s,r,o),p=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Dr(s,a,r,c,o,l,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Xp(n,t,e,i){let s=n.prev,r=n,o=n.next;if(xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,c,l),g=Math.min(h,f,u),v=Math.max(a,c,l),m=Math.max(h,f,u),d=Oc(p,g,t,e,i),T=Oc(v,m,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=d&&y&&y.z<=T;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Dr(a,h,c,f,l,u,b.x,b.y)&&xe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Dr(a,h,c,f,l,u,y.x,y.y)&&xe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Dr(a,h,c,f,l,u,b.x,b.y)&&xe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=T;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Dr(a,h,c,f,l,u,y.x,y.y)&&xe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!or(i,s)&&Af(i,e,e.next,s)&&ro(i,s)&&ro(s,i)&&(t.push(i.i,e.i,s.i),oo(e),oo(e.next),e=n=s),e=e.next}while(e!==n);return ds(e)}function Yp(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nm(o,a)){let c=Cf(o,a);o=ds(o,o.next),c=ds(c,c.next),so(o,t,e,i,s,r,0),so(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Zp(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Tf(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(em(l))}s.sort(Jp);for(let r=0;r<s.length;r++)e=$p(s[r],e);return e}function Jp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function $p(n,t){let e=Kp(n,t);if(!e)return t;let i=Cf(e,n);return ds(i,i.next),ds(e,e.next)}function Kp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(or(n,e))return e;do{if(or(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Ef(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ro(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Qp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Qp(n,t){return xe(n.prev,n,t.prev)<0&&xe(t.next,n,n.next)<0}function jp(n,t,e,i){let s=n;do s.z===0&&(s.z=Oc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Oc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function em(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ef(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Dr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Ef(n,t,e,i,s,r,o,a)}function nm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!im(n,t)&&(ro(n,t)&&ro(t,n)&&sm(n,t)&&(xe(n.prev,n,t.prev)||xe(n,t.prev,t))||or(n,t)&&xe(n.prev,n,n.next)>0&&xe(t.prev,t,t.next)>0)}function xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function or(n,t){return n.x===t.x&&n.y===t.y}function Af(n,t,e,i){let s=ua(xe(n,t,e)),r=ua(xe(n,t,i)),o=ua(xe(e,i,n)),a=ua(xe(e,i,t));return!!(s!==r&&o!==a||s===0&&ha(n,e,t)||r===0&&ha(n,i,t)||o===0&&ha(e,n,i)||a===0&&ha(e,t,i))}function ha(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ua(n){return n>0?1:n<0?-1:0}function im(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Af(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ro(n,t){return xe(n.prev,n,n.next)<0?xe(n,t,n.next)>=0&&xe(n,n.prev,t)>=0:xe(n,t,n.prev)<0||xe(n,n.next,t)<0}function sm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Cf(n,t){let e=zc(n.i,n.x,n.y),i=zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Eu(n,t,e,i){let s=zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var kc=class{static triangulate(t,e,i=2){return Gp(t,e,i)}},Js=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Au(t),Cu(i,t);let o=t.length;e.forEach(Au);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Cu(i,e[c]);let a=kc.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Au(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ao=class n extends Qt{constructor(t=new Oi([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:om,b,y=!1,C,R,A,w;d&&(b=d.getSpacedPoints(h),y=!0,u=!1,C=d.computeFrenetFrames(h,!1),R=new X,A=new X,w=new X),u||(m=0,p=0,g=0,v=0);let _=a.extractPoints(l),x=_.shape,E=_.holes;if(!Js.isClockWise(x)){x=x.reverse();for(let B=0,D=E.length;B<D;B++){let F=E[B];Js.isClockWise(F)&&(E[B]=F.reverse())}}function N(B){let F=10000000000000001e-36,rt=B[0];for(let J=1;J<=B.length;J++){let P=J%B.length,S=B[P],Y=S.x-rt.x,Q=S.y-rt.y,nt=Y*Y+Q*Q,Z=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(rt.x),Math.abs(rt.y)),mt=F*Z*Z;if(nt<=mt){B.splice(P,1),J--;continue}rt=S}}N(x),E.forEach(N);let G=E.length,V=x;for(let B=0;B<G;B++){let D=E[B];x=x.concat(D)}function O(B,D,F){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(D,F)}let W=x.length;function k(B,D,F){let rt,J,P,S=B.x-D.x,Y=B.y-D.y,Q=F.x-B.x,nt=F.y-B.y,Z=S*S+Y*Y,mt=S*nt-Y*Q;if(Math.abs(mt)>Number.EPSILON){let ct=Math.sqrt(Z),_t=Math.sqrt(Q*Q+nt*nt),Lt=D.x-Y/ct,Mt=D.y+S/ct,wt=F.x-nt/_t,Ft=F.y+Q/_t,Bt=((wt-Lt)*nt-(Ft-Mt)*Q)/(S*nt-Y*Q);rt=Lt+S*Bt-B.x,J=Mt+Y*Bt-B.y;let Rt=rt*rt+J*J;if(Rt<=2)return new St(rt,J);P=Math.sqrt(Rt/2)}else{let ct=!1;S>Number.EPSILON?Q>Number.EPSILON&&(ct=!0):S<-Number.EPSILON?Q<-Number.EPSILON&&(ct=!0):Math.sign(Y)===Math.sign(nt)&&(ct=!0),ct?(rt=-Y,J=S,P=Math.sqrt(Z)):(rt=S,J=Y,P=Math.sqrt(Z/2))}return new St(rt/P,J/P)}let z=[];for(let B=0,D=V.length,F=D-1,rt=B+1;B<D;B++,F++,rt++)F===D&&(F=0),rt===D&&(rt=0),z[B]=k(V[B],V[F],V[rt]);let H=[],j,$=z.concat();for(let B=0,D=G;B<D;B++){let F=E[B];j=[];for(let rt=0,J=F.length,P=J-1,S=rt+1;rt<J;rt++,P++,S++)P===J&&(P=0),S===J&&(S=0),j[rt]=k(F[rt],F[P],F[S]);H.push(j),$=$.concat(j)}let q=[],U=[];for(let B=0;B<m;B++){let D=B/m,F=p*Math.cos(D*Math.PI/2),rt=g*Math.sin(D*Math.PI/2)+v;for(let J=0,P=V.length;J<P;J++){let S=O(V[J],z[J],rt);ht(S.x,S.y,-F),D==0&&q.push(S)}for(let J=0,P=G;J<P;J++){let S=E[J];j=H[J];let Y=[];for(let Q=0,nt=S.length;Q<nt;Q++){let Z=O(S[Q],j[Q],rt);ht(Z.x,Z.y,-F),D==0&&Y.push(Z)}D==0&&U.push(Y)}}let tt=Js.triangulateShape(q,U),lt=tt.length,at=g+v;for(let B=0;B<W;B++){let D=u?O(x[B],$[B],at):x[B];y?(A.copy(C.normals[0]).multiplyScalar(D.x),R.copy(C.binormals[0]).multiplyScalar(D.y),w.copy(b[0]).add(A).add(R),ht(w.x,w.y,w.z)):ht(D.x,D.y,0)}for(let B=1;B<=h;B++)for(let D=0;D<W;D++){let F=u?O(x[D],$[D],at):x[D];y?(A.copy(C.normals[B]).multiplyScalar(F.x),R.copy(C.binormals[B]).multiplyScalar(F.y),w.copy(b[B]).add(A).add(R),ht(w.x,w.y,w.z)):ht(F.x,F.y,f/h*B)}for(let B=m-1;B>=0;B--){let D=B/m,F=p*Math.cos(D*Math.PI/2),rt=g*Math.sin(D*Math.PI/2)+v;for(let J=0,P=V.length;J<P;J++){let S=O(V[J],z[J],rt);ht(S.x,S.y,f+F)}for(let J=0,P=E.length;J<P;J++){let S=E[J];j=H[J];for(let Y=0,Q=S.length;Y<Q;Y++){let nt=O(S[Y],j[Y],rt);y?ht(nt.x,nt.y+b[h-1].y,b[h-1].x+F):ht(nt.x,nt.y,f+F)}}}xt(),yt();function xt(){let B=s.length/3;if(u){let D=0,F=W*D;for(let rt=0;rt<lt;rt++){let J=tt[rt];gt(J[2]+F,J[1]+F,J[0]+F)}D=h+m*2,F=W*D;for(let rt=0;rt<lt;rt++){let J=tt[rt];gt(J[0]+F,J[1]+F,J[2]+F)}}else{for(let D=0;D<lt;D++){let F=tt[D];gt(F[2],F[1],F[0])}for(let D=0;D<lt;D++){let F=tt[D];gt(F[0]+W*h,F[1]+W*h,F[2]+W*h)}}i.addGroup(B,s.length/3-B,0)}function yt(){let B=s.length/3,D=0;it(V,D),D+=V.length;for(let F=0,rt=E.length;F<rt;F++){let J=E[F];it(J,D),D+=J.length}i.addGroup(B,s.length/3-B,1)}function it(B,D){let F=B.length;for(;--F>=0;){let rt=F,J=F-1;J<0&&(J=B.length-1);for(let P=0,S=h+m*2;P<S;P++){let Y=W*P,Q=W*(P+1),nt=D+rt+Y,Z=D+J+Y,mt=D+J+Q,ct=D+rt+Q;ut(nt,Z,mt,ct)}}}function ht(B,D,F){c.push(B),c.push(D),c.push(F)}function gt(B,D,F){M(B),M(D),M(F);let rt=s.length/3,J=T.generateTopUV(i,s,rt-3,rt-2,rt-1);K(J[0]),K(J[1]),K(J[2])}function ut(B,D,F,rt){M(B),M(D),M(rt),M(D),M(F),M(rt);let J=s.length/3,P=T.generateSideWallUV(i,s,J-6,J-3,J-2,J-1);K(P[0]),K(P[1]),K(P[3]),K(P[1]),K(P[2]),K(P[3])}function M(B){s.push(c[B*3+0]),s.push(c[B*3+1]),s.push(c[B*3+2])}function K(B){r.push(B.x),r.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return am(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pa[s.type]().fromJSON(s)),new n(i,t.options)}},om={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,c),new St(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new St(o,1-c),new St(l,1-f),new St(u,1-g),new St(v,1-d)]:[new St(a,1-c),new St(h,1-f),new St(p,1-g),new St(m,1-d)]}};function am(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var lo=class n extends La{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Nn=class n extends Qt{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let T=d*u-o;for(let b=0;b<l;b++){let y=b*f-r;g.push(y,-T,0),v.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<a;T++){let b=T+l*d,y=T+l*(d+1),C=T+1+l*(d+1),R=T+1+l*d;p.push(b,y,R),p.push(y,C,R)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yn=class n extends Qt{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new X,u=new X,p=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){let T=[],b=d/i,y=0;d===0&&o===0?y=.5/e:d===i&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let R=C/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+b*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+y,1-b),T.push(l++)}h.push(T)}for(let d=0;d<i;d++)for(let T=0;T<e;T++){let b=h[d][T+1],y=h[d][T],C=h[d+1][T],R=h[d+1][T+1];(d!==0||o>0)&&p.push(b,y,R),(d!==i-1||c<Math.PI)&&p.push(y,C,R)}this.setIndex(p),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(v,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var co=class n extends Qt{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new X,f=new X,u=new X;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,T=(s+1)*p+g;o.push(v,m,T),o.push(m,d,T)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var gi=class n extends Qt{constructor(t=new eo(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,l=new St,h=new X,f=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new kt(f,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(p,2));function v(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),T(),d()}function m(b){h=t.getPointAt(b/e,h);let y=o.normals[b],C=o.binormals[b];for(let R=0;R<=s;R++){let A=R/s*Math.PI*2,w=Math.sin(A),_=-Math.cos(A);c.x=_*y.x+w*C.x,c.y=_*y.y+w*C.y,c.z=_*y.z+w*C.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let C=(s+1)*(b-1)+(y-1),R=(s+1)*b+(y-1),A=(s+1)*b+y,w=(s+1)*(b-1)+y;g.push(C,R,w),g.push(R,A,w)}}function T(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)l.x=b/e,l.y=y/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ar=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ve=class extends Un{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new At(16777215),this.specular=new At(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Da=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function lm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Na=class extends ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-i;break;case Nc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,c=2*i-e;break;case Nc:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,d=-u*m+2*u*v-u*g,T=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let C=0;C!==a;++C)r[C]=d*o[h+C]+T*o[l+C]+b*o[c+C]+y*o[f+C];return r}},Fa=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Ba=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(e,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&lm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,u=f-i,p=f+i;for(let g=0;g!==i;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=_a;var zi=class extends cn{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Or;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};Oa.prototype.ValueTypeName="color";var za=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};za.prototype.ValueTypeName="number";var ka=class extends ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ze.slerpFlat(r,0,o,l-a,o,l,c);return r}},ho=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends cn{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Or;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends cn{constructor(t,e,i,s){super(t,e,i,s)}};Va.prototype.ValueTypeName="vector";var Vc={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ha=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Rf=new Ha,lr=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=class extends lr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Vc.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Qs("img");function c(){h(),Vc.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var uo=class extends lr{constructor(t){super(t)}load(t,e,i,s){let r=new ke,o=new Ga(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},fo=class extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ms=class extends fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lc=new ne,Ru=new X,Pu=new X,Hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),Lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var po=class extends qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gc=class extends Hc{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Gc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wa=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var fh="\\[\\]\\.:\\/",cm=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",hm="[^"+fh.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",dh),fm=/(WCOD+)?/.source.replace("WCOD",hm),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),mm=new RegExp("^"+um+fm+dm+pm+"$"),gm=["material","materials","bones","map"],Wc=class{constructor(t,e,i){let s=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(t){let e=mm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);gm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Wc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S1=new Float32Array(1);function ph(n,t,e,i){let s=xm(i);switch(e){case jc:return n*t;case eh:return n*t;case nh:return n*t*2;case ol:return n*t/s.components*s.byteLength;case al:return n*t/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case ll:return n*t*2/s.components*s.byteLength;case th:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case cl:return n*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:case dl:return Math.max(n,16)*Math.max(t,8)/4;case hl:case fl:return Math.max(n,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mo:case Il:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ul:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xm(n){switch(n){case $n:case $c:return{byteLength:1,components:1};case Vi:case Kc:case cr:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Hi:case il:case Fn:return{byteLength:4,components:1};case Qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);function jf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _m(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){let g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){let v=f[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,x0=`struct PhysicalMaterial {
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
}`,_0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:vm,alphahash_pars_fragment:ym,alphamap_fragment:Mm,alphamap_pars_fragment:bm,alphatest_fragment:Sm,alphatest_pars_fragment:wm,aomap_fragment:Tm,aomap_pars_fragment:Em,batching_pars_vertex:Am,batching_vertex:Cm,begin_vertex:Rm,beginnormal_vertex:Pm,bsdfs:Im,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Bm,color_fragment:Om,color_pars_fragment:zm,color_pars_vertex:km,color_vertex:Vm,common:Hm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:Ym,emissivemap_pars_fragment:Zm,colorspace_fragment:Jm,colorspace_pars_fragment:$m,envmap_fragment:Km,envmap_common_pars_fragment:Qm,envmap_pars_fragment:jm,envmap_pars_vertex:t0,envmap_physical_pars_fragment:u0,envmap_vertex:e0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:a0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:f0,lights_toon_pars_fragment:d0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:_0,lights_fragment_maps:v0,lights_fragment_end:y0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:E0,map_particle_fragment:A0,map_particle_pars_fragment:C0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:P0,morphinstance_vertex:I0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:U0,morphtarget_vertex:N0,normal_fragment_begin:F0,normal_fragment_maps:B0,normal_pars_fragment:O0,normal_pars_vertex:z0,normal_vertex:k0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:$0,dithering_pars_fragment:K0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:og,skinnormal_vertex:ag,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:xg,background_vert:_g,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:Mg,cube_vert:bg,cube_frag:Sg,depth_vert:wg,depth_frag:Tg,distanceRGBA_vert:Eg,distanceRGBA_frag:Ag,equirect_vert:Cg,equirect_frag:Rg,linedashed_vert:Pg,linedashed_frag:Ig,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ug,meshlambert_frag:Ng,meshmatcap_vert:Fg,meshmatcap_frag:Bg,meshnormal_vert:Og,meshnormal_frag:zg,meshphong_vert:kg,meshphong_frag:Vg,meshphysical_vert:Hg,meshphysical_frag:Gg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:$g,sprite_frag:Kg},Ct={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Qn={basic:{uniforms:He([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:He([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:He([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:He([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:He([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new At(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:He([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:He([Ct.points,Ct.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:He([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:He([Ct.common,Ct.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:He([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:He([Ct.sprite,Ct.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:He([Ct.common,Ct.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:He([Ct.lights,Ct.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Qn.physical={uniforms:He([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ol={r:0,b:0,g:0},vs=new Ie,Qg=new ne;function jg(n,t,e,i,s,r,o){let a=new At(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function v(b){let y=!1,C=g(b);C===null?d(a,c):C&&C.isColor&&(d(C,1),y=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===mo)?(h===void 0&&(h=new Kt(new qn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:_s(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(y.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(vs)),h.material.toneMapped=ee.getTransfer(C.colorSpace)!==ce,(f!==C||u!==C.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=C,u=C.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Kt(new Nn(2,2),new be({name:"BackgroundMaterial",uniforms:_s(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ee.getTransfer(C.colorSpace)!==ce,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||u!==C.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=C,u=C.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,y){b.getRGB(Ol,hh(n)),i.buffers.color.setClear(Ol.r,Ol.g,Ol.b,y,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:v,addToRenderList:m,dispose:T}}function tx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(x,E,L,N,G){let V=!1,O=f(N,L,E);r!==O&&(r=O,l(r.object)),V=p(x,N,L,G),V&&g(x,N,L,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(x,E,L,N),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function f(x,E,L){let N=L.wireframe===!0,G=i[x.id];G===void 0&&(G={},i[x.id]=G);let V=G[E.id];V===void 0&&(V={},G[E.id]=V);let O=V[N];return O===void 0&&(O=u(c()),V[N]=O),O}function u(x){let E=[],L=[],N=[];for(let G=0;G<e;G++)E[G]=0,L[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:N,object:x,attributes:{},index:null}}function p(x,E,L,N){let G=r.attributes,V=E.attributes,O=0,W=L.getAttributes();for(let k in W)if(W[k].location>=0){let H=G[k],j=V[k];if(j===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),H===void 0||H.attribute!==j||j&&H.data!==j.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function g(x,E,L,N){let G={},V=E.attributes,O=0,W=L.getAttributes();for(let k in W)if(W[k].location>=0){let H=V[k];H===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(H=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(H=x.instanceColor));let j={};j.attribute=H,H&&H.data&&(j.data=H.data),G[k]=j,O++}r.attributes=G,r.attributesNum=O,r.index=N}function v(){let x=r.newAttributes;for(let E=0,L=x.length;E<L;E++)x[E]=0}function m(x){d(x,0)}function d(x,E){let L=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;L[x]=1,N[x]===0&&(n.enableVertexAttribArray(x),N[x]=1),G[x]!==E&&(n.vertexAttribDivisor(x,E),G[x]=E)}function T(){let x=r.newAttributes,E=r.enabledAttributes;for(let L=0,N=E.length;L<N;L++)E[L]!==x[L]&&(n.disableVertexAttribArray(L),E[L]=0)}function b(x,E,L,N,G,V,O){O===!0?n.vertexAttribIPointer(x,E,L,G,V):n.vertexAttribPointer(x,E,L,N,G,V)}function y(x,E,L,N){v();let G=N.attributes,V=L.getAttributes(),O=E.defaultAttributeValues;for(let W in V){let k=V[W];if(k.location>=0){let z=G[W];if(z===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(z=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(z=x.instanceColor)),z!==void 0){let H=z.normalized,j=z.itemSize,$=t.get(z);if($===void 0)continue;let q=$.buffer,U=$.type,tt=$.bytesPerElement,lt=U===n.INT||U===n.UNSIGNED_INT||z.gpuType===il;if(z.isInterleavedBufferAttribute){let at=z.data,xt=at.stride,yt=z.offset;if(at.isInstancedInterleavedBuffer){for(let it=0;it<k.locationSize;it++)d(k.location+it,at.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let it=0;it<k.locationSize;it++)m(k.location+it);n.bindBuffer(n.ARRAY_BUFFER,q);for(let it=0;it<k.locationSize;it++)b(k.location+it,j/k.locationSize,U,H,xt*tt,(yt+j/k.locationSize*it)*tt,lt)}else{if(z.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)d(k.location+at,z.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let at=0;at<k.locationSize;at++)m(k.location+at);n.bindBuffer(n.ARRAY_BUFFER,q);for(let at=0;at<k.locationSize;at++)b(k.location+at,j/k.locationSize,U,H,j*tt,j/k.locationSize*at*tt,lt)}}else if(O!==void 0){let H=O[W];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(k.location,H);break;case 3:n.vertexAttrib3fv(k.location,H);break;case 4:n.vertexAttrib4fv(k.location,H);break;default:n.vertexAttrib1fv(k.location,H)}}}}T()}function C(){w();for(let x in i){let E=i[x];for(let L in E){let N=E[L];for(let G in N)h(N[G].object),delete N[G];delete E[L]}delete i[x]}}function R(x){if(i[x.id]===void 0)return;let E=i[x.id];for(let L in E){let N=E[L];for(let G in N)h(N[G].object),delete N[G];delete E[L]}delete i[x.id]}function A(x){for(let E in i){let L=i[E];if(L[x.id]===void 0)continue;let N=L[x.id];for(let G in N)h(N[G].object),delete N[G];delete L[x.id]}}function w(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function ex(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,i,1)}function c(l,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==bn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let w=A===cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$n&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!w)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:R}}function ix(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Gn,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let T=r?0:i,b=T*4,y=d.clippingState||null;c.value=y,y=h(g,u,b,p);for(let C=0;C!==b;++C)y[C]=e[C];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,y=p;b!==v;++b,y+=4)o.copy(f[b]).applyMatrix4(T,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function sx(n){let t=new WeakMap;function e(o,a){return a===tl?o.mapping=gs:a===el&&(o.mapping=xs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tl||a===el)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new wa(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var dr=4,Pf=[.125,.215,.35,.446,.526,.582],bs=20,mh=new po,If=new At,gh=null,xh=0,_h=0,vh=!1,Ms=(1+Math.sqrt(5))/2,fr=1/Ms,Lf=[new X(-Ms,fr,0),new X(Ms,fr,0),new X(-fr,0,Ms),new X(fr,0,Ms),new X(0,Ms,-fr),new X(0,Ms,fr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],rx=new X,Vl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=rx}=r;gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gh,xh,_h),this._renderer.xr.enabled=vh,t.scissorTest=!1,zl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:cr,format:bn,colorSpace:ls,depthBuffer:!1},s=Df(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(r)),this._blurMaterial=ax(r,t,e)}return s}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,mh)}_sceneToCubeUV(t,e,i,s,r){let c=new ze(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(If),f.toneMapping=vi,f.autoClear=!1;let g=new yn({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),v=new Kt(new qn,g),m=!1,d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,m=!0):(g.color.copy(If),m=!0);for(let T=0;T<6;T++){let b=T%3;b===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):b===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let y=this._cubeSize;zl(s,b*y,T>2?y:0,y,y),f.setRenderTarget(s),m&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===gs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;zl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,mh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lf[(s-r-1)%Lf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Kt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*bs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let d=[],T=0;for(let A=0;A<bs;++A){let w=A/v,_=Math.exp(-w*w/2);d.push(_),A===0?T+=_:A<m&&(T+=2*_)}for(let A=0;A<d.length;A++)d[A]=d[A]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-i;let y=this._sizeLods[s],C=3*y*(s>b-dr?s-b+dr:0),R=4*(this._cubeSize-y);zl(e,C,R,3*y,2*y),c.setRenderTarget(e),c.render(f,mh)}};function ox(n){let t=[],e=[],i=[],s=n,r=n-dr+1+Pf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-dr?c=Pf[o-n+dr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,v=3,m=2,d=1,T=new Float32Array(v*g*p),b=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let R=0;R<p;R++){let A=R%3*2/3-1,w=R>2?0:-1,_=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];T.set(_,v*g*R),b.set(u,m*g*R);let x=[R,R,R,R,R,R];y.set(x,d*g*R)}let C=new Qt;C.setAttribute("position",new Ye(T,v)),C.setAttribute("uv",new Ye(b,m)),C.setAttribute("faceIndex",new Ye(y,d)),t.push(C),s>dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Df(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ax(n,t,e){let i=new Float32Array(bs),s=new X(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Uf(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Nf(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function lx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===tl||c===el,h=c===gs||c===xs;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Vl(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Vl(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function cx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hx(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER)}function l(f){let u=[],p=f.index,g=f.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let b=0,y=T.length;b<y;b+=3){let C=T[b+0],R=T[b+1],A=T[b+2];u.push(C,R,R,A,A,C)}}else if(g!==void 0){let T=g.array;v=g.version;for(let b=0,y=T.length/3-1;b<y;b+=3){let C=b+0,R=b+1,A=b+2;u.push(C,R,R,A,A,C)}}else return;let m=new(ch(u)?Xr:Wr)(u,1);m.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function ux(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){n.drawElements(i,p,r,u*o),e.update(p,i,1)}function l(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*o,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function f(u,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,v,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*v[T];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function fx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dx(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let _=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*C*4*f),A=new Vr(R,y,C,f);A.type=Fn,A.needsUpdate=!0;let w=b*4;for(let x=0;x<f;x++){let E=m[x],L=d[x],N=T[x],G=y*C*4*x;for(let V=0;V<E.count;V++){let O=V*w;p===!0&&(s.fromBufferAttribute(E,V),R[G+O+0]=s.x,R[G+O+1]=s.y,R[G+O+2]=s.z,R[G+O+3]=0),g===!0&&(s.fromBufferAttribute(L,V),R[G+O+4]=s.x,R[G+O+5]=s.y,R[G+O+6]=s.z,R[G+O+7]=0),v===!0&&(s.fromBufferAttribute(N,V),R[G+O+8]=s.x,R[G+O+9]=s.y,R[G+O+10]=s.z,R[G+O+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new St(y,C)},i.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function px(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var td=new ke,Ff=new fs(1,1),ed=new Vr,nd=new ba,id=new Yr,Bf=[],Of=[],zf=new Float32Array(16),kf=new Float32Array(9),Vf=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Re(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Gl(n,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Re(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Re(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Re(e,t)}}function vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,!1,Vf),Re(e,i)}}function yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;kf.set(i),n.uniformMatrix3fv(this.addr,!1,kf),Re(e,i)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,i))return;zf.set(i),n.uniformMatrix4fv(this.addr,!1,zf),Re(e,i)}}function bx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Re(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Re(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Re(e,t)}}function Ex(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Re(e,t)}}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Re(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Re(e,t)}}function Px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ff.compareFunction=rh,r=Ff):r=td,e.setTexture2D(t||r,s)}function Ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||nd,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||id,s)}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ed,s)}function Ux(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return _x;case 35674:return vx;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return bx;case 35667:case 35671:return Sx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ex;case 36294:return Ax;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Nx(n,t){n.uniform1fv(this.addr,t)}function Fx(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function Bx(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ox(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function zx(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kx(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vx(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hx(n,t){n.uniform1iv(this.addr,t)}function Gx(n,t){n.uniform2iv(this.addr,t)}function Wx(n,t){n.uniform3iv(this.addr,t)}function Xx(n,t){n.uniform4iv(this.addr,t)}function qx(n,t){n.uniform1uiv(this.addr,t)}function Yx(n,t){n.uniform2uiv(this.addr,t)}function Zx(n,t){n.uniform3uiv(this.addr,t)}function Jx(n,t){n.uniform4uiv(this.addr,t)}function $x(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||td,r[o])}function Kx(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nd,r[o])}function Qx(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||id,r[o])}function jx(n,t,e){let i=this.cache,s=t.length,r=Gl(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ed,r[o])}function t_(n){switch(n){case 5126:return Nx;case 35664:return Fx;case 35665:return Bx;case 35666:return Ox;case 35674:return zx;case 35675:return kx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}var Mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ux(e.type)}},bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t_(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Hf(n,t){n.seq.push(t),n.map[t.id]=t}function e_(n,t,e){let i=n.name,s=i.length;for(yh.lastIndex=0;;){let r=yh.exec(i),o=yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hf(e,l===void 0?new Mh(a,n,t):new bh(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Sh(a),Hf(e,f)),e=f}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);e_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Gf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var n_=37297,i_=0;function s_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Wf=new qt;function r_(n){ee._getMatrix(Wf,ee.workingColorSpace,n);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case zr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s_(n.getShaderSource(t),o)}else return s}function o_(n,t){let e=r_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a_(n,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="Cineon";break;case sf:e="ACESFilmic";break;case of:e="AgX";break;case af:e="Neutral";break;case rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new X;function l_(){ee.getLuminanceCoefficients(kl);let n=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function h_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function u_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function So(n){return n!==""}function qf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(n){return n.replace(f_,p_)}var d_=new Map;function p_(n,t){let e=Yt[t];if(e===void 0){let i=d_.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wh(e)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(m_,g_)}function g_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function __(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function y_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ja:t="ENVMAP_BLENDING_MULTIPLY";break;case Qu:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function M_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function b_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=x_(e),l=__(e),h=v_(e),f=y_(e),u=M_(e),p=c_(e),g=h_(r),v=s.createProgram(),m,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(So).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(So).join(`
`),d.length>0&&(d+=`
`)):(m=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),d=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==vi?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,o_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),o=wh(o),o=qf(o,e),o=Yf(o,e),a=wh(a),a=qf(a,e),a=Yf(a,e),o=Zf(o),a=Zf(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=T+m+o,y=T+d+a,C=Gf(s,s.VERTEX_SHADER,b),R=Gf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,C),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(R).trim(),V=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,R);else{let W=Xf(s,C,"vertex"),k=Xf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+W+`
`+k)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||G==="")&&(O=!1);O&&(E.diagnostics={runnable:V,programLog:L,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:d}})}s.deleteShader(C),s.deleteShader(R),w=new pr(s,v),_=u_(s,v)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,n_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=R,this}var S_=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eh(t),e.set(t,i)),i}},Eh=class{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}};function w_(n,t,e,i,s,r,o){let a=new Gr,c=new Th,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,E,L,N){let G=L.fog,V=N.geometry,O=_.isMeshStandardMaterial?L.environment:null,W=(_.isMeshStandardMaterial?e:t).get(_.envMap||O),k=W&&W.mapping===mo?W.image.height:null,z=g[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let H=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,j=H!==void 0?H.length:0,$=0;V.morphAttributes.position!==void 0&&($=1),V.morphAttributes.normal!==void 0&&($=2),V.morphAttributes.color!==void 0&&($=3);let q,U,tt,lt;if(z){let ae=Qn[z];q=ae.vertexShader,U=ae.fragmentShader}else q=_.vertexShader,U=_.fragmentShader,c.update(_),tt=c.getVertexShaderID(_),lt=c.getFragmentShaderID(_);let at=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),yt=N.isInstancedMesh===!0,it=N.isBatchedMesh===!0,ht=!!_.map,gt=!!_.matcap,ut=!!W,M=!!_.aoMap,K=!!_.lightMap,B=!!_.bumpMap,D=!!_.normalMap,F=!!_.displacementMap,rt=!!_.emissiveMap,J=!!_.metalnessMap,P=!!_.roughnessMap,S=_.anisotropy>0,Y=_.clearcoat>0,Q=_.dispersion>0,nt=_.iridescence>0,Z=_.sheen>0,mt=_.transmission>0,ct=S&&!!_.anisotropyMap,_t=Y&&!!_.clearcoatMap,Lt=Y&&!!_.clearcoatNormalMap,Mt=Y&&!!_.clearcoatRoughnessMap,wt=nt&&!!_.iridescenceMap,Ft=nt&&!!_.iridescenceThicknessMap,Bt=Z&&!!_.sheenColorMap,Rt=Z&&!!_.sheenRoughnessMap,Ht=!!_.specularMap,Ot=!!_.specularColorMap,Xt=!!_.specularIntensityMap,et=mt&&!!_.transmissionMap,Tt=mt&&!!_.thicknessMap,pt=!!_.gradientMap,vt=!!_.alphaMap,Pt=_.alphaTest>0,Et=!!_.alphaHash,Ut=!!_.extensions,jt=vi;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(jt=n.toneMapping);let we={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:q,fragmentShader:U,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:lt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:it,batchingColor:it&&N._colorsTexture!==null,instancing:yt,instancingColor:yt&&N.instanceColor!==null,instancingMorph:yt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ls,alphaToCoverage:!!_.alphaToCoverage,map:ht,matcap:gt,envMap:ut,envMapMode:ut&&W.mapping,envMapCubeUVHeight:k,aoMap:M,lightMap:K,bumpMap:B,normalMap:D,displacementMap:u&&F,emissiveMap:rt,normalMapObjectSpace:D&&_.normalMapType===uf,normalMapTangentSpace:D&&_.normalMapType===Fl,metalnessMap:J,roughnessMap:P,anisotropy:S,anisotropyMap:ct,clearcoat:Y,clearcoatMap:_t,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Mt,dispersion:Q,iridescence:nt,iridescenceMap:wt,iridescenceThicknessMap:Ft,sheen:Z,sheenColorMap:Bt,sheenRoughnessMap:Rt,specularMap:Ht,specularColorMap:Ot,specularIntensityMap:Xt,transmission:mt,transmissionMap:et,thicknessMap:Tt,gradientMap:pt,opaque:_.transparent===!1&&_.blending===pi&&_.alphaToCoverage===!1,alphaMap:vt,alphaTest:Pt,alphaHash:Et,combine:_.combine,mapUv:ht&&v(_.map.channel),aoMapUv:M&&v(_.aoMap.channel),lightMapUv:K&&v(_.lightMap.channel),bumpMapUv:B&&v(_.bumpMap.channel),normalMapUv:D&&v(_.normalMap.channel),displacementMapUv:F&&v(_.displacementMap.channel),emissiveMapUv:rt&&v(_.emissiveMap.channel),metalnessMapUv:J&&v(_.metalnessMap.channel),roughnessMapUv:P&&v(_.roughnessMap.channel),anisotropyMapUv:ct&&v(_.anisotropyMap.channel),clearcoatMapUv:_t&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(_.sheenRoughnessMap.channel),specularMapUv:Ht&&v(_.specularMap.channel),specularColorMapUv:Ot&&v(_.specularColorMap.channel),specularIntensityMapUv:Xt&&v(_.specularIntensityMap.channel),transmissionMapUv:et&&v(_.transmissionMap.channel),thicknessMapUv:Tt&&v(_.thicknessMap.channel),alphaMapUv:vt&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(D||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(ht||vt),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:$,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:ht&&_.map.isVideoTexture===!0&&ee.getTransfer(_.map.colorSpace)===ce,decodeVideoTextureEmissive:rt&&_.emissiveMap.isVideoTexture===!0&&ee.getTransfer(_.emissiveMap.colorSpace)===ce,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ge,flipSided:_.side===$e,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function d(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)x.push(E),x.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(T(x,_),b(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function T(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function b(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let x=g[_.type],E;if(x){let L=Qn[x];E=Bl.clone(L.uniforms)}else E=_.uniforms;return E}function C(_,x){let E;for(let L=0,N=h.length;L<N;L++){let G=h[L];if(G.cacheKey===x){E=G,++E.usedTimes;break}}return E===void 0&&(E=new b_(n,x,_,r),h.push(E)),E}function R(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function A(_){c.remove(_)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:w}}function T_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function E_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $f(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,p,g,v,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function a(f,u,p,g,v,m){let d=o(f,u,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,u,p,g,v,m){let d=o(f,u,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||E_),i.length>1&&i.sort(u||$f),s.length>1&&s.sort(u||$f)}function h(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function A_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Kf,n.set(i,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function C_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new At};break;case"SpotLight":e={position:new X,direction:new X,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function R_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var P_=0;function I_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function L_(n){let t=new C_,e=R_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let s=new X,r=new ne,o=new ne;function a(l){let h=0,f=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,T=0,b=0,y=0,C=0,R=0,A=0;l.sort(I_);for(let _=0,x=l.length;_<x;_++){let E=l[_],L=E.color,N=E.intensity,G=E.distance,V=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=L.r*N,f+=L.g*N,u+=L.b*N;else if(E.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(E.sh.coefficients[O],N);A++}else if(E.isDirectionalLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,k=e.get(E);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=E.shadow.matrix,T++}i.directional[p]=O,p++}else if(E.isSpotLight){let O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(L).multiplyScalar(N),O.distance=G,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,i.spot[v]=O;let W=E.shadow;if(E.map&&(i.spotLightMap[C]=E.map,C++,W.updateMatrices(E),E.castShadow&&R++),i.spotLightMatrix[v]=W.matrix,E.castShadow){let k=e.get(E);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,i.spotShadow[v]=k,i.spotShadowMap[v]=V,y++}v++}else if(E.isRectAreaLight){let O=t.get(E);O.color.copy(L).multiplyScalar(N),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=O,m++}else if(E.isPointLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let W=E.shadow,k=e.get(E);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=E.shadow.matrix,b++}i.point[g]=O,g++}else if(E.isHemisphereLight){let O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(N),O.groundColor.copy(E.groundColor).multiplyScalar(N),i.hemi[d]=O,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let w=i.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==d||w.numDirectionalShadows!==T||w.numPointShadows!==b||w.numSpotShadows!==y||w.numSpotMaps!==C||w.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,w.directionalLength=p,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=d,w.numDirectionalShadows=T,w.numPointShadows=b,w.numSpotShadows=y,w.numSpotMaps=C,w.numLightProbes=A,i.version=P_++)}function c(l,h){let f=0,u=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let b=l[d];if(b.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Qf(n){let t=new L_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function D_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qf(n),t.set(s,[a])):r>=o.length?(a=new Qf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`;function F_(n,t,e){let i=new nr,s=new St,r=new St,o=new _e,a=new Da({depthPacking:hf}),c=new Ua,l={},h=e.maxTextureSize,f={[di]:$e,[$e]:di,[ge]:ge},u=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:U_,fragmentShader:N_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qc;let d=this.type;this.render=function(R,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let _=n.getRenderTarget(),x=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(_i),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=d!==Zn&&this.type===Zn,G=d===Zn&&this.type!==Zn;for(let V=0,O=R.length;V<O;V++){let W=R[V],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();if(s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y)),k.map===null||N===!0||G===!0){let j=this.type!==Zn?{minFilter:Qe,magFilter:Qe}:{};k.map!==null&&k.map.dispose(),k.map=new _n(s.x,s.y,j),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let H=k.getViewportCount();for(let j=0;j<H;j++){let $=k.getViewport(j);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(o),k.updateMatrices(W,j),i=k.getFrustum(),y(A,w,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Zn&&T(k,w),k.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(_,x,E)};function T(R,A){let w=t.update(v);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new _n(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,w,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,w,p,v,null)}function b(R,A,w,_){let x=null,E=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)x=E;else if(x=w.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=x.uuid,N=A.uuid,G=l[L];G===void 0&&(G={},l[L]=G);let V=G[N];V===void 0&&(V=x.clone(),G[N]=V,A.addEventListener("dispose",C)),x=V}if(x.visible=A.visible,x.wireframe=A.wireframe,_===Zn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:f[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=n.properties.get(x);L.light=w}return x}function y(R,A,w,_,x){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Zn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let N=t.update(R),G=R.material;if(Array.isArray(G)){let V=N.groups;for(let O=0,W=V.length;O<W;O++){let k=V[O],z=G[k.materialIndex];if(z&&z.visible){let H=b(R,z,_,x);R.onBeforeShadow(n,R,A,w,N,H,k),n.renderBufferDirect(w,null,N,H,R,k),R.onAfterShadow(n,R,A,w,N,H,k)}}}else if(G.visible){let V=b(R,G,_,x);R.onBeforeShadow(n,R,A,w,N,V,null),n.renderBufferDirect(w,null,N,V,R,null),R.onAfterShadow(n,R,A,w,N,V,null)}}let L=R.children;for(let N=0,G=L.length;N<G;N++)y(L[N],A,w,_,x)}function C(R){R.target.removeEventListener("dispose",C);for(let w in l){let _=l[w],x=R.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var B_={[qa]:Ya,[Za]:Ka,[Ja]:Qa,[as]:$a,[Ya]:qa,[Ka]:Za,[Qa]:Ja,[$a]:as};function O_(n,t){function e(){let et=!1,Tt=new _e,pt=null,vt=new _e(0,0,0,0);return{setMask:function(Pt){pt!==Pt&&!et&&(n.colorMask(Pt,Pt,Pt,Pt),pt=Pt)},setLocked:function(Pt){et=Pt},setClear:function(Pt,Et,Ut,jt,we){we===!0&&(Pt*=jt,Et*=jt,Ut*=jt),Tt.set(Pt,Et,Ut,jt),vt.equals(Tt)===!1&&(n.clearColor(Pt,Et,Ut,jt),vt.copy(Tt))},reset:function(){et=!1,pt=null,vt.set(-1,0,0,0)}}}function i(){let et=!1,Tt=!1,pt=null,vt=null,Pt=null;return{setReversed:function(Et){if(Tt!==Et){let Ut=t.get("EXT_clip_control");Et?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Tt=Et;let jt=Pt;Pt=null,this.setClear(jt)}},getReversed:function(){return Tt},setTest:function(Et){Et?at(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(Et){pt!==Et&&!et&&(n.depthMask(Et),pt=Et)},setFunc:function(Et){if(Tt&&(Et=B_[Et]),vt!==Et){switch(Et){case qa:n.depthFunc(n.NEVER);break;case Ya:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=Et}},setLocked:function(Et){et=Et},setClear:function(Et){Pt!==Et&&(Tt&&(Et=1-Et),n.clearDepth(Et),Pt=Et)},reset:function(){et=!1,pt=null,vt=null,Pt=null,Tt=!1}}}function s(){let et=!1,Tt=null,pt=null,vt=null,Pt=null,Et=null,Ut=null,jt=null,we=null;return{setTest:function(ae){et||(ae?at(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(ae){Tt!==ae&&!et&&(n.stencilMask(ae),Tt=ae)},setFunc:function(ae,wn,si){(pt!==ae||vt!==wn||Pt!==si)&&(n.stencilFunc(ae,wn,si),pt=ae,vt=wn,Pt=si)},setOp:function(ae,wn,si){(Et!==ae||Ut!==wn||jt!==si)&&(n.stencilOp(ae,wn,si),Et=ae,Ut=wn,jt=si)},setLocked:function(ae){et=ae},setClear:function(ae){we!==ae&&(n.clearStencil(ae),we=ae)},reset:function(){et=!1,Tt=null,pt=null,vt=null,Pt=null,Et=null,Ut=null,jt=null,we=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,b=null,y=null,C=null,R=null,A=new At(0,0,0),w=0,_=!1,x=null,E=null,L=null,N=null,G=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=W>=2);let z=null,H={},j=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),q=new _e().fromArray(j),U=new _e().fromArray($);function tt(et,Tt,pt,vt){let Pt=new Uint8Array(4),Et=n.createTexture();n.bindTexture(et,Et),n.texParameteri(et,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(et,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<pt;Ut++)et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(Tt+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return Et}let lt={};lt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),lt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),lt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(as),B(!1),D(Xc),at(n.CULL_FACE),M(_i);function at(et){h[et]!==!0&&(n.enable(et),h[et]=!0)}function xt(et){h[et]!==!1&&(n.disable(et),h[et]=!1)}function yt(et,Tt){return f[et]!==Tt?(n.bindFramebuffer(et,Tt),f[et]=Tt,et===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Tt),et===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function it(et,Tt){let pt=p,vt=!1;if(et){pt=u.get(Tt),pt===void 0&&(pt=[],u.set(Tt,pt));let Pt=et.textures;if(pt.length!==Pt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,Ut=Pt.length;Et<Ut;Et++)pt[Et]=n.COLOR_ATTACHMENT0+Et;pt.length=Pt.length,vt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,vt=!0);vt&&n.drawBuffers(pt)}function ht(et){return g!==et?(n.useProgram(et),g=et,!0):!1}let gt={[Fi]:n.FUNC_ADD,[Nu]:n.FUNC_SUBTRACT,[Fu]:n.FUNC_REVERSE_SUBTRACT};gt[Bu]=n.MIN,gt[Ou]=n.MAX;let ut={[zu]:n.ZERO,[ku]:n.ONE,[Vu]:n.SRC_COLOR,[pa]:n.SRC_ALPHA,[Yu]:n.SRC_ALPHA_SATURATE,[Xu]:n.DST_COLOR,[Gu]:n.DST_ALPHA,[Hu]:n.ONE_MINUS_SRC_COLOR,[ma]:n.ONE_MINUS_SRC_ALPHA,[qu]:n.ONE_MINUS_DST_COLOR,[Wu]:n.ONE_MINUS_DST_ALPHA,[Zu]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[$u]:n.CONSTANT_ALPHA,[Ku]:n.ONE_MINUS_CONSTANT_ALPHA};function M(et,Tt,pt,vt,Pt,Et,Ut,jt,we,ae){if(et===_i){v===!0&&(xt(n.BLEND),v=!1);return}if(v===!1&&(at(n.BLEND),v=!0),et!==Uu){if(et!==m||ae!==_){if((d!==Fi||y!==Fi)&&(n.blendEquation(n.FUNC_ADD),d=Fi,y=Fi),ae)switch(et){case pi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFunc(n.ONE,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case pi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}T=null,b=null,C=null,R=null,A.set(0,0,0),w=0,m=et,_=ae}return}Pt=Pt||Tt,Et=Et||pt,Ut=Ut||vt,(Tt!==d||Pt!==y)&&(n.blendEquationSeparate(gt[Tt],gt[Pt]),d=Tt,y=Pt),(pt!==T||vt!==b||Et!==C||Ut!==R)&&(n.blendFuncSeparate(ut[pt],ut[vt],ut[Et],ut[Ut]),T=pt,b=vt,C=Et,R=Ut),(jt.equals(A)===!1||we!==w)&&(n.blendColor(jt.r,jt.g,jt.b,we),A.copy(jt),w=we),m=et,_=!1}function K(et,Tt){et.side===ge?xt(n.CULL_FACE):at(n.CULL_FACE);let pt=et.side===$e;Tt&&(pt=!pt),B(pt),et.blending===pi&&et.transparent===!1?M(_i):M(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let vt=et.stencilWrite;a.setTest(vt),vt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),rt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function B(et){x!==et&&(et?n.frontFace(n.CW):n.frontFace(n.CCW),x=et)}function D(et){et!==Iu?(at(n.CULL_FACE),et!==E&&(et===Xc?n.cullFace(n.BACK):et===Lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),E=et}function F(et){et!==L&&(O&&n.lineWidth(et),L=et)}function rt(et,Tt,pt){et?(at(n.POLYGON_OFFSET_FILL),(N!==Tt||G!==pt)&&(n.polygonOffset(Tt,pt),N=Tt,G=pt)):xt(n.POLYGON_OFFSET_FILL)}function J(et){et?at(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function P(et){et===void 0&&(et=n.TEXTURE0+V-1),z!==et&&(n.activeTexture(et),z=et)}function S(et,Tt,pt){pt===void 0&&(z===null?pt=n.TEXTURE0+V-1:pt=z);let vt=H[pt];vt===void 0&&(vt={type:void 0,texture:void 0},H[pt]=vt),(vt.type!==et||vt.texture!==Tt)&&(z!==pt&&(n.activeTexture(pt),z=pt),n.bindTexture(et,Tt||lt[et]),vt.type=et,vt.texture=Tt)}function Y(){let et=H[z];et!==void 0&&et.type!==void 0&&(n.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function Q(){try{n.compressedTexImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function nt(){try{n.compressedTexImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Z(){try{n.texSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function mt(){try{n.texSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function _t(){try{n.compressedTexSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Lt(){try{n.texStorage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Mt(){try{n.texStorage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function wt(){try{n.texImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ft(){try{n.texImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Bt(et){q.equals(et)===!1&&(n.scissor(et.x,et.y,et.z,et.w),q.copy(et))}function Rt(et){U.equals(et)===!1&&(n.viewport(et.x,et.y,et.z,et.w),U.copy(et))}function Ht(et,Tt){let pt=l.get(Tt);pt===void 0&&(pt=new WeakMap,l.set(Tt,pt));let vt=pt.get(et);vt===void 0&&(vt=n.getUniformBlockIndex(Tt,et.name),pt.set(et,vt))}function Ot(et,Tt){let vt=l.get(Tt).get(et);c.get(Tt)!==vt&&(n.uniformBlockBinding(Tt,vt,et.__bindingPointIndex),c.set(Tt,vt))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,H={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,b=null,y=null,C=null,R=null,A=new At(0,0,0),w=0,_=!1,x=null,E=null,L=null,N=null,G=null,q.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:xt,bindFramebuffer:yt,drawBuffers:it,useProgram:ht,setBlending:M,setMaterial:K,setFlipSided:B,setCullFace:D,setLineWidth:F,setPolygonOffset:rt,setScissorTest:J,activeTexture:P,bindTexture:S,unbindTexture:Y,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:wt,texImage3D:Ft,updateUBOMapping:Ht,uniformBlockBinding:Ot,texStorage2D:Lt,texStorage3D:Mt,texSubImage2D:Z,texSubImage3D:mt,compressedTexSubImage2D:ct,compressedTexSubImage3D:_t,scissor:Bt,viewport:Rt,reset:Xt}}function z_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):Qs("canvas")}function v(P,S,Y){let Q=1,nt=J(P);if((nt.width>Y||nt.height>Y)&&(Q=Y/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(Q*nt.width),mt=Math.floor(Q*nt.height);f===void 0&&(f=g(Z,mt));let ct=S?g(Z,mt):f;return ct.width=Z,ct.height=mt,ct.getContext("2d").drawImage(P,0,0,Z,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+mt+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,S,Y,Q,nt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===n.RED&&(Y===n.FLOAT&&(Z=n.R32F),Y===n.HALF_FLOAT&&(Z=n.R16F),Y===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.R8UI),Y===n.UNSIGNED_SHORT&&(Z=n.R16UI),Y===n.UNSIGNED_INT&&(Z=n.R32UI),Y===n.BYTE&&(Z=n.R8I),Y===n.SHORT&&(Z=n.R16I),Y===n.INT&&(Z=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(Z=n.RG32F),Y===n.HALF_FLOAT&&(Z=n.RG16F),Y===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.RG8UI),Y===n.UNSIGNED_SHORT&&(Z=n.RG16UI),Y===n.UNSIGNED_INT&&(Z=n.RG32UI),Y===n.BYTE&&(Z=n.RG8I),Y===n.SHORT&&(Z=n.RG16I),Y===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),Y===n.UNSIGNED_INT&&(Z=n.RGB32UI),Y===n.BYTE&&(Z=n.RGB8I),Y===n.SHORT&&(Z=n.RGB16I),Y===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),Y===n.UNSIGNED_INT&&(Z=n.RGBA32UI),Y===n.BYTE&&(Z=n.RGBA8I),Y===n.SHORT&&(Z=n.RGBA16I),Y===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),S===n.RGBA){let mt=nt?zr:ee.getTransfer(Q);Y===n.FLOAT&&(Z=n.RGBA32F),Y===n.HALF_FLOAT&&(Z=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(Z=mt===ce?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(P,S){let Y;return P?S===null||S===Hi||S===hr?Y=n.DEPTH24_STENCIL8:S===Fn?Y=n.DEPTH32F_STENCIL8:S===Vi&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===hr?Y=n.DEPTH_COMPONENT24:S===Fn?Y=n.DEPTH_COMPONENT32F:S===Vi&&(Y=n.DEPTH_COMPONENT16),Y}function C(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function R(P){let S=P.target;S.removeEventListener("dispose",R),w(S),S.isVideoTexture&&h.delete(S)}function A(P){let S=P.target;S.removeEventListener("dispose",A),x(S)}function w(P){let S=i.get(P);if(S.__webglInit===void 0)return;let Y=P.source,Q=u.get(Y);if(Q){let nt=Q[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&_(P),Object.keys(Q).length===0&&u.delete(Y)}i.remove(P)}function _(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let Y=P.source,Q=u.get(Y);delete Q[S.__cacheKey],o.memory.textures--}function x(P){let S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let nt=0;nt<S.__webglFramebuffer[Q].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[Q][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Y=P.textures;for(let Q=0,nt=Y.length;Q<nt;Q++){let Z=i.get(Y[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(Y[Q])}i.remove(P)}let E=0;function L(){E=0}function N(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function G(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function V(P,S){let Y=i.get(P);if(P.isVideoTexture&&F(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(Y,P,S);return}}e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function O(P,S){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){U(Y,P,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function W(P,S){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){U(Y,P,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function k(P,S){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){tt(Y,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let z={[ga]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[xa]:n.MIRRORED_REPEAT},H={[Qe]:n.NEAREST,[lf]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[nl]:n.LINEAR_MIPMAP_NEAREST,[Jn]:n.LINEAR_MIPMAP_LINEAR},j={[ff]:n.NEVER,[_f]:n.ALWAYS,[df]:n.LESS,[rh]:n.LEQUAL,[pf]:n.EQUAL,[xf]:n.GEQUAL,[mf]:n.GREATER,[gf]:n.NOTEQUAL};function $(P,S){if(S.type===Fn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===nl||S.magFilter===go||S.magFilter===Jn||S.minFilter===Dn||S.minFilter===nl||S.minFilter===go||S.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,z[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,z[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,z[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,H[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,H[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qe||S.minFilter!==go&&S.minFilter!==Jn||S.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function q(P,S){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",R));let Q=S.source,nt=u.get(Q);nt===void 0&&(nt={},u.set(Q,nt));let Z=G(S);if(Z!==P.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),nt[Z].usedTimes++;let mt=nt[P.__cacheKey];mt!==void 0&&(nt[P.__cacheKey].usedTimes--,mt.usedTimes===0&&_(S)),P.__cacheKey=Z,P.__webglTexture=nt[Z].texture}return Y}function U(P,S,Y){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let nt=q(P,S),Z=S.source;e.bindTexture(Q,P.__webglTexture,n.TEXTURE0+Y);let mt=i.get(Z);if(Z.version!==mt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Y);let ct=ee.getPrimaries(ee.workingColorSpace),_t=S.colorSpace===yi?null:ee.getPrimaries(S.colorSpace),Lt=S.colorSpace===yi||ct===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Mt=v(S.image,!1,s.maxTextureSize);Mt=rt(S,Mt);let wt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),Bt=b(S.internalFormat,wt,Ft,S.colorSpace,S.isVideoTexture);$(Q,S);let Rt,Ht=S.mipmaps,Ot=S.isVideoTexture!==!0,Xt=mt.__version===void 0||nt===!0,et=Z.dataReady,Tt=C(S,Mt);if(S.isDepthTexture)Bt=y(S.format===ur,S.type),Xt&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,Bt,Mt.width,Mt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,Mt.width,Mt.height,0,wt,Ft,null));else if(S.isDataTexture)if(Ht.length>0){Ot&&Xt&&e.texStorage2D(n.TEXTURE_2D,Tt,Bt,Ht[0].width,Ht[0].height);for(let pt=0,vt=Ht.length;pt<vt;pt++)Rt=Ht[pt],Ot?et&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,wt,Ft,Rt.data):e.texImage2D(n.TEXTURE_2D,pt,Bt,Rt.width,Rt.height,0,wt,Ft,Rt.data);S.generateMipmaps=!1}else Ot?(Xt&&e.texStorage2D(n.TEXTURE_2D,Tt,Bt,Mt.width,Mt.height),et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt.width,Mt.height,wt,Ft,Mt.data)):e.texImage2D(n.TEXTURE_2D,0,Bt,Mt.width,Mt.height,0,wt,Ft,Mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ot&&Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Bt,Ht[0].width,Ht[0].height,Mt.depth);for(let pt=0,vt=Ht.length;pt<vt;pt++)if(Rt=Ht[pt],S.format!==bn)if(wt!==null)if(Ot){if(et)if(S.layerUpdates.size>0){let Pt=ph(Rt.width,Rt.height,S.format,S.type);for(let Et of S.layerUpdates){let Ut=Rt.data.subarray(Et*Pt/Rt.data.BYTES_PER_ELEMENT,(Et+1)*Pt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Et,Rt.width,Rt.height,1,wt,Ut)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,Mt.depth,wt,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Bt,Rt.width,Rt.height,Mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Rt.width,Rt.height,Mt.depth,wt,Ft,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Bt,Rt.width,Rt.height,Mt.depth,0,wt,Ft,Rt.data)}else{Ot&&Xt&&e.texStorage2D(n.TEXTURE_2D,Tt,Bt,Ht[0].width,Ht[0].height);for(let pt=0,vt=Ht.length;pt<vt;pt++)Rt=Ht[pt],S.format!==bn?wt!==null?Ot?et&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,wt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?et&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Rt.width,Rt.height,wt,Ft,Rt.data):e.texImage2D(n.TEXTURE_2D,pt,Bt,Rt.width,Rt.height,0,wt,Ft,Rt.data)}else if(S.isDataArrayTexture)if(Ot){if(Xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Bt,Mt.width,Mt.height,Mt.depth),et)if(S.layerUpdates.size>0){let pt=ph(Mt.width,Mt.height,S.format,S.type);for(let vt of S.layerUpdates){let Pt=Mt.data.subarray(vt*pt/Mt.data.BYTES_PER_ELEMENT,(vt+1)*pt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,Mt.width,Mt.height,1,wt,Ft,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,wt,Ft,Mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,Mt.width,Mt.height,Mt.depth,0,wt,Ft,Mt.data);else if(S.isData3DTexture)Ot?(Xt&&e.texStorage3D(n.TEXTURE_3D,Tt,Bt,Mt.width,Mt.height,Mt.depth),et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,wt,Ft,Mt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,Mt.width,Mt.height,Mt.depth,0,wt,Ft,Mt.data);else if(S.isFramebufferTexture){if(Xt)if(Ot)e.texStorage2D(n.TEXTURE_2D,Tt,Bt,Mt.width,Mt.height);else{let pt=Mt.width,vt=Mt.height;for(let Pt=0;Pt<Tt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,Bt,pt,vt,0,wt,Ft,null),pt>>=1,vt>>=1}}else if(Ht.length>0){if(Ot&&Xt){let pt=J(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Bt,pt.width,pt.height)}for(let pt=0,vt=Ht.length;pt<vt;pt++)Rt=Ht[pt],Ot?et&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,wt,Ft,Rt):e.texImage2D(n.TEXTURE_2D,pt,Bt,wt,Ft,Rt);S.generateMipmaps=!1}else if(Ot){if(Xt){let pt=J(Mt);e.texStorage2D(n.TEXTURE_2D,Tt,Bt,pt.width,pt.height)}et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Ft,Mt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,wt,Ft,Mt);m(S)&&d(Q),mt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function tt(P,S,Y){if(S.image.length!==6)return;let Q=q(P,S),nt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let Z=i.get(nt);if(nt.version!==Z.__version||Q===!0){e.activeTexture(n.TEXTURE0+Y);let mt=ee.getPrimaries(ee.workingColorSpace),ct=S.colorSpace===yi?null:ee.getPrimaries(S.colorSpace),_t=S.colorSpace===yi||mt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,Mt=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let vt=0;vt<6;vt++)!Lt&&!Mt?wt[vt]=v(S.image[vt],!0,s.maxCubemapSize):wt[vt]=Mt?S.image[vt].image:S.image[vt],wt[vt]=rt(S,wt[vt]);let Ft=wt[0],Bt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),Ht=b(S.internalFormat,Bt,Rt,S.colorSpace),Ot=S.isVideoTexture!==!0,Xt=Z.__version===void 0||Q===!0,et=nt.dataReady,Tt=C(S,Ft);$(n.TEXTURE_CUBE_MAP,S);let pt;if(Lt){Ot&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Ht,Ft.width,Ft.height);for(let vt=0;vt<6;vt++){pt=wt[vt].mipmaps;for(let Pt=0;Pt<pt.length;Pt++){let Et=pt[Pt];S.format!==bn?Bt!==null?Ot?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,0,0,Et.width,Et.height,Bt,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,0,0,Et.width,Et.height,Bt,Rt,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt,Ht,Et.width,Et.height,0,Bt,Rt,Et.data)}}}else{if(pt=S.mipmaps,Ot&&Xt){pt.length>0&&Tt++;let vt=J(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Ht,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){Ot?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,wt[vt].width,wt[vt].height,Bt,Rt,wt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Ht,wt[vt].width,wt[vt].height,0,Bt,Rt,wt[vt].data);for(let Pt=0;Pt<pt.length;Pt++){let Ut=pt[Pt].image[vt].image;Ot?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,0,0,Ut.width,Ut.height,Bt,Rt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,Ht,Ut.width,Ut.height,0,Bt,Rt,Ut.data)}}else{Ot?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Bt,Rt,wt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Ht,Bt,Rt,wt[vt]);for(let Pt=0;Pt<pt.length;Pt++){let Et=pt[Pt];Ot?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,0,0,Bt,Rt,Et.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Pt+1,Ht,Bt,Rt,Et.image[vt])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),Z.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function lt(P,S,Y,Q,nt,Z){let mt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),_t=b(Y.internalFormat,mt,ct,Y.colorSpace),Lt=i.get(S),Mt=i.get(Y);if(Mt.__renderTarget=S,!Lt.__hasExternalTextures){let wt=Math.max(1,S.width>>Z),Ft=Math.max(1,S.height>>Z);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,_t,wt,Ft,S.depth,0,mt,ct,null):e.texImage2D(nt,Z,_t,wt,Ft,0,mt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),D(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,nt,Mt.__webglTexture,0,B(S)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,nt,Mt.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(P,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let Q=S.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,Z=y(S.stencilBuffer,nt),mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=B(S);D(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Z,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,P)}else{let Q=S.textures;for(let nt=0;nt<Q.length;nt++){let Z=Q[nt],mt=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),_t=b(Z.internalFormat,mt,ct,Z.colorSpace),Lt=B(S);Y&&D(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,_t,S.width,S.height):D(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,_t,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_t,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let nt=Q.__webglTexture,Z=B(S);if(S.depthTexture.format===$s)D(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===ur)D(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function yt(P){let S=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let Q=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=Q}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");xt(S.__webglFramebuffer,P)}else if(Y){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),at(S.__webglDepthbuffer[Q],P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),at(S.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function it(P,S,Y){let Q=i.get(P);S!==void 0&&lt(Q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&yt(P)}function ht(P){let S=P.texture,Y=i.get(P),Q=i.get(S);P.addEventListener("dispose",A);let nt=P.textures,Z=P.isWebGLCubeRenderTarget===!0,mt=nt.length>1;if(mt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,o.memory.textures++),Z){Y.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[ct]=[];for(let _t=0;_t<S.mipmaps.length;_t++)Y.__webglFramebuffer[ct][_t]=n.createFramebuffer()}else Y.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)Y.__webglFramebuffer[ct]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(mt)for(let ct=0,_t=nt.length;ct<_t;ct++){let Lt=i.get(nt[ct]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&D(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){let _t=nt[ct];Y.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ct]);let Lt=r.convert(_t.format,_t.colorSpace),Mt=r.convert(_t.type),wt=b(_t.internalFormat,Lt,Mt,_t.colorSpace,P.isXRRenderTarget===!0),Ft=B(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,wt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),at(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),$(n.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)lt(Y.__webglFramebuffer[ct][_t],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t);else lt(Y.__webglFramebuffer[ct],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let ct=0,_t=nt.length;ct<_t;ct++){let Lt=nt[ct],Mt=i.get(Lt);e.bindTexture(n.TEXTURE_2D,Mt.__webglTexture),$(n.TEXTURE_2D,Lt),lt(Y.__webglFramebuffer,P,Lt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),m(Lt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),$(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)lt(Y.__webglFramebuffer[_t],P,S,n.COLOR_ATTACHMENT0,ct,_t);else lt(Y.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,ct,0);m(S)&&d(ct),e.unbindTexture()}P.depthBuffer&&yt(P)}function gt(P){let S=P.textures;for(let Y=0,Q=S.length;Y<Q;Y++){let nt=S[Y];if(m(nt)){let Z=T(P),mt=i.get(nt).__webglTexture;e.bindTexture(Z,mt),d(Z),e.unbindTexture()}}}let ut=[],M=[];function K(P){if(P.samples>0){if(D(P)===!1){let S=P.textures,Y=P.width,Q=P.height,nt=n.COLOR_BUFFER_BIT,Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(P),ct=S.length>1;if(ct)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[_t]);let Lt=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,Y,Q,0,0,Y,Q,nt,n.NEAREST),c===!0&&(ut.length=0,M.length=0,ut.push(n.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ut.push(Z),M.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,M)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,mt.__webglColorRenderbuffer[_t]);let Lt=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function B(P){return Math.min(s.maxSamples,P.samples)}function D(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function F(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function rt(P,S){let Y=P.colorSpace,Q=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ls&&Y!==yi&&(ee.getTransfer(Y)===ce?(Q!==bn||nt!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function J(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=it,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=D}function k_(n,t){function e(i,s=yi){let r,o=ee.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$c)return n.BYTE;if(i===Kc)return n.SHORT;if(i===Vi)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===jc)return n.ALPHA;if(i===th)return n.RGB;if(i===bn)return n.RGBA;if(i===eh)return n.LUMINANCE;if(i===nh)return n.LUMINANCE_ALPHA;if(i===$s)return n.DEPTH_COMPONENT;if(i===ur)return n.DEPTH_STENCIL;if(i===ol)return n.RED;if(i===al)return n.RED_INTEGER;if(i===ih)return n.RG;if(i===ll)return n.RG_INTEGER;if(i===cl)return n.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===yo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===ul||i===fl||i===dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pl||i===ml)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xl||i===_l||i===vl||i===yl||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pl)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===Il||i===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===Dl||i===Ul||i===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends mi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null,v=new Ah,m=e.getContextAttributes(),d=null,T=null,b=[],y=[],C=new St,R=null,A=new ze;A.viewport=new _e;let w=new ze;w.viewport=new _e;let _=[A,w],x=new Wa,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let tt=b[U];return tt===void 0&&(tt=new tr,b[U]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(U){let tt=b[U];return tt===void 0&&(tt=new tr,b[U]=tt),tt.getGripSpace()},this.getHand=function(U){let tt=b[U];return tt===void 0&&(tt=new tr,b[U]=tt),tt.getHandSpace()};function N(U){let tt=y.indexOf(U.inputSource);if(tt===-1)return;let lt=b[tt];lt!==void 0&&(lt.update(U.inputSource,U.frame,l||o),lt.dispatchEvent({type:U.type,data:U.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",V);for(let U=0;U<b.length;U++){let tt=y[U];tt!==null&&(y[U]=null,b[U].disconnect(tt))}E=null,L=null,v.reset(),t.setRenderTarget(d),p=null,u=null,f=null,s=null,T=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,at=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?ur:$s,at=m.stencil?hr:Hi);let yt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new _n(u.textureWidth,u.textureHeight,{format:bn,type:$n,depthTexture:new fs(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new _n(p.framebufferWidth,p.framebufferHeight,{format:bn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(U){for(let tt=0;tt<U.removed.length;tt++){let lt=U.removed[tt],at=y.indexOf(lt);at>=0&&(y[at]=null,b[at].disconnect(lt))}for(let tt=0;tt<U.added.length;tt++){let lt=U.added[tt],at=y.indexOf(lt);if(at===-1){for(let yt=0;yt<b.length;yt++)if(yt>=y.length){y.push(lt),at=yt;break}else if(y[yt]===null){y[yt]=lt,at=yt;break}if(at===-1)break}let xt=b[at];xt&&xt.connect(lt)}}let O=new X,W=new X;function k(U,tt,lt){O.setFromMatrixPosition(tt.matrixWorld),W.setFromMatrixPosition(lt.matrixWorld);let at=O.distanceTo(W),xt=tt.projectionMatrix.elements,yt=lt.projectionMatrix.elements,it=xt[14]/(xt[10]-1),ht=xt[14]/(xt[10]+1),gt=(xt[9]+1)/xt[5],ut=(xt[9]-1)/xt[5],M=(xt[8]-1)/xt[0],K=(yt[8]+1)/yt[0],B=it*M,D=it*K,F=at/(-M+K),rt=F*-M;if(tt.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(rt),U.translateZ(F),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),xt[10]===-1)U.projectionMatrix.copy(tt.projectionMatrix),U.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let J=it+F,P=ht+F,S=B-rt,Y=D+(at-rt),Q=gt*ht/P*J,nt=ut*ht/P*J;U.projectionMatrix.makePerspective(S,Y,Q,nt,J,P),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function z(U,tt){tt===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(tt.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let tt=U.near,lt=U.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(lt=v.depthFar)),x.near=w.near=A.near=tt,x.far=w.far=A.far=lt,(E!==x.near||L!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,L=x.far),A.layers.mask=U.layers.mask|2,w.layers.mask=U.layers.mask|4,x.layers.mask=A.layers.mask|w.layers.mask;let at=U.parent,xt=x.cameras;z(x,at);for(let yt=0;yt<xt.length;yt++)z(xt[yt],at);xt.length===2?k(x,A,w):x.projectionMatrix.copy(A.projectionMatrix),H(U,x,at)};function H(U,tt,lt){lt===null?U.matrix.copy(tt.matrixWorld):(U.matrix.copy(lt.matrixWorld),U.matrix.invert(),U.matrix.multiply(tt.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(tt.projectionMatrix),U.projectionMatrixInverse.copy(tt.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ks*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(U){c=U,u!==null&&(u.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let j=null;function $(U,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){let lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let at=!1;lt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let it=0;it<lt.length;it++){let ht=lt[it],gt=null;if(p!==null)gt=p.getViewport(ht);else{let M=f.getViewSubImage(u,ht);gt=M.viewport,it===0&&(t.setRenderTargetTextures(T,M.colorTexture,M.depthStencilTexture),t.setRenderTarget(T))}let ut=_[it];ut===void 0&&(ut=new ze,ut.layers.enable(it),ut.viewport=new _e,_[it]=ut),ut.matrix.fromArray(ht.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ht.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(gt.x,gt.y,gt.width,gt.height),it===0&&(x.matrix.copy(ut.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(ut)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let it=f.getDepthInformation(lt[0]);it&&it.isValid&&it.texture&&v.init(t,it,s.renderState)}}for(let lt=0;lt<b.length;lt++){let at=y[lt],xt=b[lt];at!==null&&xt!==void 0&&xt.update(at,tt,l||o)}j&&j(U,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let q=new jf;q.setAnimationLoop($),this.setAnimationLoop=function(U){j=U},this.dispose=function(){}}},ys=new Ie,G_=new ne;function W_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,hh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,b,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,T,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$e&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$e&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=t.get(d),b=T.envMap,y=T.envMapRotation;b&&(m.envMap.value=b,ys.copy(y),ys.x*=-1,ys.y*=-1,ys.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(ys)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,T,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$e&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let T=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let y=b.program;i.uniformBlockBinding(T,y)}function l(T,b){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));let C=b.program;i.updateUBOMapping(T,C);let R=t.render.frame;r[T.id]!==R&&(u(T),r[T.id]=R)}function h(T){let b=f();T.__bindingPointIndex=b;let y=n.createBuffer(),C=T.__size,R=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){let b=s[T.id],y=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,A=y.length;R<A;R++){let w=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,x=w.length;_<x;_++){let E=w[_];if(p(E,R,_,C)===!0){let L=E.__offset,N=Array.isArray(E.value)?E.value:[E.value],G=0;for(let V=0;V<N.length;V++){let O=N[V],W=v(O);typeof O=="number"||typeof O=="boolean"?(E.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+G,E.__data)):O.isMatrix3?(E.__data[0]=O.elements[0],E.__data[1]=O.elements[1],E.__data[2]=O.elements[2],E.__data[3]=0,E.__data[4]=O.elements[3],E.__data[5]=O.elements[4],E.__data[6]=O.elements[5],E.__data[7]=0,E.__data[8]=O.elements[6],E.__data[9]=O.elements[7],E.__data[10]=O.elements[8],E.__data[11]=0):(O.toArray(E.__data,G),G+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,b,y,C){let R=T.value,A=b+"_"+y;if(C[A]===void 0)return typeof R=="number"||typeof R=="boolean"?C[A]=R:C[A]=R.clone(),!0;{let w=C[A];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return C[A]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function g(T){let b=T.uniforms,y=0,C=16;for(let A=0,w=b.length;A<w;A++){let _=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,E=_.length;x<E;x++){let L=_[x],N=Array.isArray(L.value)?L.value:[L.value];for(let G=0,V=N.length;G<V;G++){let O=N[G],W=v(O),k=y%C,z=k%W.boundary,H=k+z;y+=z,H!==0&&C-H<W.storage&&(y+=C-H),L.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=W.storage}}}let R=y%C;return R>0&&(y+=C-R),T.__size=y,T.__cache={},this}function v(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){let b=T.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Hl=class{constructor(t={}){let{canvas:e=vf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=Oe;let R=0,A=0,w=null,_=-1,x=null,E=new _e,L=new _e,N=null,G=new At(0),V=0,O=e.width,W=e.height,k=1,z=null,H=null,j=new _e(0,0,O,W),$=new _e(0,0,O,W),q=!1,U=new nr,tt=!1,lt=!1,at=new ne,xt=new ne,yt=new X,it=new _e,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function ut(){return w===null?k:1}let M=i;function K(I,st){return e.getContext(I,st)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xa}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),M===null){let st="webgl2";if(M=K(st,I),M===null)throw K(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let B,D,F,rt,J,P,S,Y,Q,nt,Z,mt,ct,_t,Lt,Mt,wt,Ft,Bt,Rt,Ht,Ot,Xt,et;function Tt(){B=new cx(M),B.init(),Ot=new k_(M,B),D=new nx(M,B,t,Ot),F=new O_(M,B),D.reverseDepthBuffer&&u&&F.buffers.depth.setReversed(!0),rt=new fx(M),J=new T_,P=new z_(M,B,F,J,D,Ot,rt),S=new sx(y),Y=new lx(y),Q=new _m(M),Xt=new tx(M,Q),nt=new hx(M,Q,rt,Xt),Z=new px(M,nt,Q,rt),Bt=new dx(M,D,P),Mt=new ix(J),mt=new w_(y,S,Y,B,D,Xt,Mt),ct=new W_(y,J),_t=new A_,Lt=new D_(B),Ft=new jg(y,S,Y,F,Z,p,c),wt=new F_(y,Z,D),et=new X_(M,rt,D,F),Rt=new ex(M,B,rt),Ht=new ux(M,B,rt),rt.programs=mt.programs,y.capabilities=D,y.extensions=B,y.properties=J,y.renderLists=_t,y.shadowMap=wt,y.state=F,y.info=rt}Tt();let pt=new Ch(y,M);this.xr=pt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let I=B.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=B.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(O,W,!1))},this.getSize=function(I){return I.set(O,W)},this.setSize=function(I,st,ft=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,W=st,e.width=Math.floor(I*k),e.height=Math.floor(st*k),ft===!0&&(e.style.width=I+"px",e.style.height=st+"px"),this.setViewport(0,0,I,st)},this.getDrawingBufferSize=function(I){return I.set(O*k,W*k).floor()},this.setDrawingBufferSize=function(I,st,ft){O=I,W=st,k=ft,e.width=Math.floor(I*ft),e.height=Math.floor(st*ft),this.setViewport(0,0,I,st)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(j)},this.setViewport=function(I,st,ft,dt){I.isVector4?j.set(I.x,I.y,I.z,I.w):j.set(I,st,ft,dt),F.viewport(E.copy(j).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy($)},this.setScissor=function(I,st,ft,dt){I.isVector4?$.set(I.x,I.y,I.z,I.w):$.set(I,st,ft,dt),F.scissor(L.copy($).multiplyScalar(k).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(I){F.setScissorTest(q=I)},this.setOpaqueSort=function(I){z=I},this.setTransparentSort=function(I){H=I},this.getClearColor=function(I){return I.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(I=!0,st=!0,ft=!0){let dt=0;if(I){let ot=!1;if(w!==null){let bt=w.texture.format;ot=bt===cl||bt===ll||bt===al}if(ot){let bt=w.texture.type,It=bt===$n||bt===Hi||bt===Vi||bt===hr||bt===sl||bt===rl,Dt=Ft.getClearColor(),Nt=Ft.getClearAlpha(),Wt=Dt.r,Gt=Dt.g,zt=Dt.b;It?(g[0]=Wt,g[1]=Gt,g[2]=zt,g[3]=Nt,M.clearBufferuiv(M.COLOR,0,g)):(v[0]=Wt,v[1]=Gt,v[2]=zt,v[3]=Nt,M.clearBufferiv(M.COLOR,0,v))}else dt|=M.COLOR_BUFFER_BIT}st&&(dt|=M.DEPTH_BUFFER_BIT),ft&&(dt|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ft.dispose(),_t.dispose(),Lt.dispose(),J.dispose(),S.dispose(),Y.dispose(),Z.dispose(),Xt.dispose(),et.dispose(),mt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Fh),pt.removeEventListener("sessionend",Bh),Xi.stop()};function vt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let I=rt.autoReset,st=wt.enabled,ft=wt.autoUpdate,dt=wt.needsUpdate,ot=wt.type;Tt(),rt.autoReset=I,wt.enabled=st,wt.autoUpdate=ft,wt.needsUpdate=dt,wt.type=ot}function Et(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ut(I){let st=I.target;st.removeEventListener("dispose",Ut),jt(st)}function jt(I){we(I),J.remove(I)}function we(I){let st=J.get(I).programs;st!==void 0&&(st.forEach(function(ft){mt.releaseProgram(ft)}),I.isShaderMaterial&&mt.releaseShaderCache(I))}this.renderBufferDirect=function(I,st,ft,dt,ot,bt){st===null&&(st=ht);let It=ot.isMesh&&ot.matrixWorld.determinant()<0,Dt=Ld(I,st,ft,dt,ot);F.setMaterial(dt,It);let Nt=ft.index,Wt=1;if(dt.wireframe===!0){if(Nt=nt.getWireframeAttribute(ft),Nt===void 0)return;Wt=2}let Gt=ft.drawRange,zt=ft.attributes.position,te=Gt.start*Wt,re=(Gt.start+Gt.count)*Wt;bt!==null&&(te=Math.max(te,bt.start*Wt),re=Math.min(re,(bt.start+bt.count)*Wt)),Nt!==null?(te=Math.max(te,0),re=Math.min(re,Nt.count)):zt!=null&&(te=Math.max(te,0),re=Math.min(re,zt.count));let Te=re-te;if(Te<0||Te===1/0)return;Xt.setup(ot,dt,Dt,ft,Nt);let ye,ie=Rt;if(Nt!==null&&(ye=Q.get(Nt),ie=Ht,ie.setIndex(ye)),ot.isMesh)dt.wireframe===!0?(F.setLineWidth(dt.wireframeLinewidth*ut()),ie.setMode(M.LINES)):ie.setMode(M.TRIANGLES);else if(ot.isLine){let Vt=dt.linewidth;Vt===void 0&&(Vt=1),F.setLineWidth(Vt*ut()),ot.isLineSegments?ie.setMode(M.LINES):ot.isLineLoop?ie.setMode(M.LINE_LOOP):ie.setMode(M.LINE_STRIP)}else ot.isPoints?ie.setMode(M.POINTS):ot.isSprite&&ie.setMode(M.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))ie.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Vt=ot._multiDrawStarts,De=ot._multiDrawCounts,oe=ot._multiDrawCount,Tn=Nt?Q.get(Nt).bytesPerElement:1,As=J.get(dt).currentProgram.getUniforms();for(let rn=0;rn<oe;rn++)As.setValue(M,"_gl_DrawID",rn),ie.render(Vt[rn]/Tn,De[rn])}else if(ot.isInstancedMesh)ie.renderInstances(te,Te,ot.count);else if(ft.isInstancedBufferGeometry){let Vt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,De=Math.min(ft.instanceCount,Vt);ie.renderInstances(te,Te,De)}else ie.render(te,Te)};function ae(I,st,ft){I.transparent===!0&&I.side===ge&&I.forceSinglePass===!1?(I.side=$e,I.needsUpdate=!0,Uo(I,st,ft),I.side=di,I.needsUpdate=!0,Uo(I,st,ft),I.side=ge):Uo(I,st,ft)}this.compile=function(I,st,ft=null){ft===null&&(ft=I),d=Lt.get(ft),d.init(st),b.push(d),ft.traverseVisible(function(ot){ot.isLight&&ot.layers.test(st.layers)&&(d.pushLight(ot),ot.castShadow&&d.pushShadow(ot))}),I!==ft&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(st.layers)&&(d.pushLight(ot),ot.castShadow&&d.pushShadow(ot))}),d.setupLights();let dt=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let bt=ot.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){let Dt=bt[It];ae(Dt,ft,ot),dt.add(Dt)}else ae(bt,ft,ot),dt.add(bt)}),d=b.pop(),dt},this.compileAsync=function(I,st,ft=null){let dt=this.compile(I,st,ft);return new Promise(ot=>{function bt(){if(dt.forEach(function(It){J.get(It).currentProgram.isReady()&&dt.delete(It)}),dt.size===0){ot(I);return}setTimeout(bt,10)}B.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let wn=null;function si(I){wn&&wn(I)}function Fh(){Xi.stop()}function Bh(){Xi.start()}let Xi=new jf;Xi.setAnimationLoop(si),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(I){wn=I,pt.setAnimationLoop(I),I===null?Xi.stop():Xi.start()},pt.addEventListener("sessionstart",Fh),pt.addEventListener("sessionend",Bh),this.render=function(I,st){if(st!==void 0&&st.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(st),st=pt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,st,w),d=Lt.get(I,b.length),d.init(st),b.push(d),xt.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),U.setFromProjectionMatrix(xt),lt=this.localClippingEnabled,tt=Mt.init(this.clippingPlanes,lt),m=_t.get(I,T.length),m.init(),T.push(m),pt.enabled===!0&&pt.isPresenting===!0){let bt=y.xr.getDepthSensingMesh();bt!==null&&Ql(bt,st,-1/0,y.sortObjects)}Ql(I,st,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(z,H),gt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,gt&&Ft.addToRenderList(m,I),this.info.render.frame++,tt===!0&&Mt.beginShadows();let ft=d.state.shadowsArray;wt.render(ft,I,st),tt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=m.opaque,ot=m.transmissive;if(d.setupLights(),st.isArrayCamera){let bt=st.cameras;if(ot.length>0)for(let It=0,Dt=bt.length;It<Dt;It++){let Nt=bt[It];zh(dt,ot,I,Nt)}gt&&Ft.render(I);for(let It=0,Dt=bt.length;It<Dt;It++){let Nt=bt[It];Oh(m,I,Nt,Nt.viewport)}}else ot.length>0&&zh(dt,ot,I,st),gt&&Ft.render(I),Oh(m,I,st);w!==null&&A===0&&(P.updateMultisampleRenderTarget(w),P.updateRenderTargetMipmap(w)),I.isScene===!0&&I.onAfterRender(y,I,st),Xt.resetDefaultState(),_=-1,x=null,b.pop(),b.length>0?(d=b[b.length-1],tt===!0&&Mt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ql(I,st,ft,dt){if(I.visible===!1)return;if(I.layers.test(st.layers)){if(I.isGroup)ft=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(st);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||U.intersectsSprite(I)){dt&&it.setFromMatrixPosition(I.matrixWorld).applyMatrix4(xt);let It=Z.update(I),Dt=I.material;Dt.visible&&m.push(I,It,Dt,ft,it.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||U.intersectsObject(I))){let It=Z.update(I),Dt=I.material;if(dt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),it.copy(I.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),it.copy(It.boundingSphere.center)),it.applyMatrix4(I.matrixWorld).applyMatrix4(xt)),Array.isArray(Dt)){let Nt=It.groups;for(let Wt=0,Gt=Nt.length;Wt<Gt;Wt++){let zt=Nt[Wt],te=Dt[zt.materialIndex];te&&te.visible&&m.push(I,It,te,ft,it.z,zt)}}else Dt.visible&&m.push(I,It,Dt,ft,it.z,null)}}let bt=I.children;for(let It=0,Dt=bt.length;It<Dt;It++)Ql(bt[It],st,ft,dt)}function Oh(I,st,ft,dt){let ot=I.opaque,bt=I.transmissive,It=I.transparent;d.setupLightsView(ft),tt===!0&&Mt.setGlobalState(y.clippingPlanes,ft),dt&&F.viewport(E.copy(dt)),ot.length>0&&Do(ot,st,ft),bt.length>0&&Do(bt,st,ft),It.length>0&&Do(It,st,ft),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function zh(I,st,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[dt.id]===void 0&&(d.state.transmissionRenderTarget[dt.id]=new _n(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?cr:$n,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let bt=d.state.transmissionRenderTarget[dt.id],It=dt.viewport||E;bt.setSize(It.z*y.transmissionResolutionScale,It.w*y.transmissionResolutionScale);let Dt=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(G),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),gt&&Ft.render(ft);let Nt=y.toneMapping;y.toneMapping=vi;let Wt=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),d.setupLightsView(dt),tt===!0&&Mt.setGlobalState(y.clippingPlanes,dt),Do(I,ft,dt),P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt),B.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let zt=0,te=st.length;zt<te;zt++){let re=st[zt],Te=re.object,ye=re.geometry,ie=re.material,Vt=re.group;if(ie.side===ge&&Te.layers.test(dt.layers)){let De=ie.side;ie.side=$e,ie.needsUpdate=!0,kh(Te,ft,dt,ye,ie,Vt),ie.side=De,ie.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt))}y.setRenderTarget(Dt),y.setClearColor(G,V),Wt!==void 0&&(dt.viewport=Wt),y.toneMapping=Nt}function Do(I,st,ft){let dt=st.isScene===!0?st.overrideMaterial:null;for(let ot=0,bt=I.length;ot<bt;ot++){let It=I[ot],Dt=It.object,Nt=It.geometry,Wt=It.group,Gt=It.material;Gt.allowOverride===!0&&dt!==null&&(Gt=dt),Dt.layers.test(ft.layers)&&kh(Dt,st,ft,Nt,Gt,Wt)}}function kh(I,st,ft,dt,ot,bt){I.onBeforeRender(y,st,ft,dt,ot,bt),I.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(y,st,ft,dt,I,bt),ot.transparent===!0&&ot.side===ge&&ot.forceSinglePass===!1?(ot.side=$e,ot.needsUpdate=!0,y.renderBufferDirect(ft,st,dt,ot,I,bt),ot.side=di,ot.needsUpdate=!0,y.renderBufferDirect(ft,st,dt,ot,I,bt),ot.side=ge):y.renderBufferDirect(ft,st,dt,ot,I,bt),I.onAfterRender(y,st,ft,dt,ot,bt)}function Uo(I,st,ft){st.isScene!==!0&&(st=ht);let dt=J.get(I),ot=d.state.lights,bt=d.state.shadowsArray,It=ot.state.version,Dt=mt.getParameters(I,ot.state,bt,st,ft),Nt=mt.getProgramCacheKey(Dt),Wt=dt.programs;dt.environment=I.isMeshStandardMaterial?st.environment:null,dt.fog=st.fog,dt.envMap=(I.isMeshStandardMaterial?Y:S).get(I.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&I.envMap===null?st.environmentRotation:I.envMapRotation,Wt===void 0&&(I.addEventListener("dispose",Ut),Wt=new Map,dt.programs=Wt);let Gt=Wt.get(Nt);if(Gt!==void 0){if(dt.currentProgram===Gt&&dt.lightsStateVersion===It)return Hh(I,Dt),Gt}else Dt.uniforms=mt.getUniforms(I),I.onBeforeCompile(Dt,y),Gt=mt.acquireProgram(Dt,Nt),Wt.set(Nt,Gt),dt.uniforms=Dt.uniforms;let zt=dt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=Mt.uniform),Hh(I,Dt),dt.needsLights=Ud(I),dt.lightsStateVersion=It,dt.needsLights&&(zt.ambientLightColor.value=ot.state.ambient,zt.lightProbe.value=ot.state.probe,zt.directionalLights.value=ot.state.directional,zt.directionalLightShadows.value=ot.state.directionalShadow,zt.spotLights.value=ot.state.spot,zt.spotLightShadows.value=ot.state.spotShadow,zt.rectAreaLights.value=ot.state.rectArea,zt.ltc_1.value=ot.state.rectAreaLTC1,zt.ltc_2.value=ot.state.rectAreaLTC2,zt.pointLights.value=ot.state.point,zt.pointLightShadows.value=ot.state.pointShadow,zt.hemisphereLights.value=ot.state.hemi,zt.directionalShadowMap.value=ot.state.directionalShadowMap,zt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,zt.spotShadowMap.value=ot.state.spotShadowMap,zt.spotLightMatrix.value=ot.state.spotLightMatrix,zt.spotLightMap.value=ot.state.spotLightMap,zt.pointShadowMap.value=ot.state.pointShadowMap,zt.pointShadowMatrix.value=ot.state.pointShadowMatrix),dt.currentProgram=Gt,dt.uniformsList=null,Gt}function Vh(I){if(I.uniformsList===null){let st=I.currentProgram.getUniforms();I.uniformsList=pr.seqWithValue(st.seq,I.uniforms)}return I.uniformsList}function Hh(I,st){let ft=J.get(I);ft.outputColorSpace=st.outputColorSpace,ft.batching=st.batching,ft.batchingColor=st.batchingColor,ft.instancing=st.instancing,ft.instancingColor=st.instancingColor,ft.instancingMorph=st.instancingMorph,ft.skinning=st.skinning,ft.morphTargets=st.morphTargets,ft.morphNormals=st.morphNormals,ft.morphColors=st.morphColors,ft.morphTargetsCount=st.morphTargetsCount,ft.numClippingPlanes=st.numClippingPlanes,ft.numIntersection=st.numClipIntersection,ft.vertexAlphas=st.vertexAlphas,ft.vertexTangents=st.vertexTangents,ft.toneMapping=st.toneMapping}function Ld(I,st,ft,dt,ot){st.isScene!==!0&&(st=ht),P.resetTextureUnits();let bt=st.fog,It=dt.isMeshStandardMaterial?st.environment:null,Dt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ls,Nt=(dt.isMeshStandardMaterial?Y:S).get(dt.envMap||It),Wt=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Gt=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),zt=!!ft.morphAttributes.position,te=!!ft.morphAttributes.normal,re=!!ft.morphAttributes.color,Te=vi;dt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Te=y.toneMapping);let ye=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,ie=ye!==void 0?ye.length:0,Vt=J.get(dt),De=d.state.lights;if(tt===!0&&(lt===!0||I!==x)){let Ge=I===x&&dt.id===_;Mt.setState(dt,I,Ge)}let oe=!1;dt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==De.state.version||Vt.outputColorSpace!==Dt||ot.isBatchedMesh&&Vt.batching===!1||!ot.isBatchedMesh&&Vt.batching===!0||ot.isBatchedMesh&&Vt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&Vt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&Vt.instancing===!1||!ot.isInstancedMesh&&Vt.instancing===!0||ot.isSkinnedMesh&&Vt.skinning===!1||!ot.isSkinnedMesh&&Vt.skinning===!0||ot.isInstancedMesh&&Vt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Vt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Vt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Vt.instancingMorph===!1&&ot.morphTexture!==null||Vt.envMap!==Nt||dt.fog===!0&&Vt.fog!==bt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Mt.numPlanes||Vt.numIntersection!==Mt.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==Gt||Vt.morphTargets!==zt||Vt.morphNormals!==te||Vt.morphColors!==re||Vt.toneMapping!==Te||Vt.morphTargetsCount!==ie)&&(oe=!0):(oe=!0,Vt.__version=dt.version);let Tn=Vt.currentProgram;oe===!0&&(Tn=Uo(dt,st,ot));let As=!1,rn=!1,Mr=!1,pe=Tn.getUniforms(),fn=Vt.uniforms;if(F.useProgram(Tn.program)&&(As=!0,rn=!0,Mr=!0),dt.id!==_&&(_=dt.id,rn=!0),As||x!==I){F.buffers.depth.getReversed()?(at.copy(I.projectionMatrix),Mf(at),bf(at),pe.setValue(M,"projectionMatrix",at)):pe.setValue(M,"projectionMatrix",I.projectionMatrix),pe.setValue(M,"viewMatrix",I.matrixWorldInverse);let Ke=pe.map.cameraPosition;Ke!==void 0&&Ke.setValue(M,yt.setFromMatrixPosition(I.matrixWorld)),D.logarithmicDepthBuffer&&pe.setValue(M,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&pe.setValue(M,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,rn=!0,Mr=!0)}if(ot.isSkinnedMesh){pe.setOptional(M,ot,"bindMatrix"),pe.setOptional(M,ot,"bindMatrixInverse");let Ge=ot.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),pe.setValue(M,"boneTexture",Ge.boneTexture,P))}ot.isBatchedMesh&&(pe.setOptional(M,ot,"batchingTexture"),pe.setValue(M,"batchingTexture",ot._matricesTexture,P),pe.setOptional(M,ot,"batchingIdTexture"),pe.setValue(M,"batchingIdTexture",ot._indirectTexture,P),pe.setOptional(M,ot,"batchingColorTexture"),ot._colorsTexture!==null&&pe.setValue(M,"batchingColorTexture",ot._colorsTexture,P));let dn=ft.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Bt.update(ot,ft,Tn),(rn||Vt.receiveShadow!==ot.receiveShadow)&&(Vt.receiveShadow=ot.receiveShadow,pe.setValue(M,"receiveShadow",ot.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(fn.envMap.value=Nt,fn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&st.environment!==null&&(fn.envMapIntensity.value=st.environmentIntensity),rn&&(pe.setValue(M,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&Dd(fn,Mr),bt&&dt.fog===!0&&ct.refreshFogUniforms(fn,bt),ct.refreshMaterialUniforms(fn,dt,k,W,d.state.transmissionRenderTarget[I.id]),pr.upload(M,Vh(Vt),fn,P)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(pr.upload(M,Vh(Vt),fn,P),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&pe.setValue(M,"center",ot.center),pe.setValue(M,"modelViewMatrix",ot.modelViewMatrix),pe.setValue(M,"normalMatrix",ot.normalMatrix),pe.setValue(M,"modelMatrix",ot.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let Ge=dt.uniformsGroups;for(let Ke=0,jl=Ge.length;Ke<jl;Ke++){let qi=Ge[Ke];et.update(qi,Tn),et.bind(qi,Tn)}}return Tn}function Dd(I,st){I.ambientLightColor.needsUpdate=st,I.lightProbe.needsUpdate=st,I.directionalLights.needsUpdate=st,I.directionalLightShadows.needsUpdate=st,I.pointLights.needsUpdate=st,I.pointLightShadows.needsUpdate=st,I.spotLights.needsUpdate=st,I.spotLightShadows.needsUpdate=st,I.rectAreaLights.needsUpdate=st,I.hemisphereLights.needsUpdate=st}function Ud(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(I,st,ft){let dt=J.get(I);dt.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),J.get(I.texture).__webglTexture=st,J.get(I.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ft,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,st){let ft=J.get(I);ft.__webglFramebuffer=st,ft.__useDefaultFramebuffer=st===void 0};let Nd=M.createFramebuffer();this.setRenderTarget=function(I,st=0,ft=0){w=I,R=st,A=ft;let dt=!0,ot=null,bt=!1,It=!1;if(I){let Nt=J.get(I);if(Nt.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(M.FRAMEBUFFER,null),dt=!1;else if(Nt.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Nt.__hasExternalTextures)P.rebindTextures(I,J.get(I.texture).__webglTexture,J.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let zt=I.depthTexture;if(Nt.__boundDepthTexture!==zt){if(zt!==null&&J.has(zt)&&(I.width!==zt.image.width||I.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let Wt=I.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(It=!0);let Gt=J.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Gt[st])?ot=Gt[st][ft]:ot=Gt[st],bt=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?ot=J.get(I).__webglMultisampledFramebuffer:Array.isArray(Gt)?ot=Gt[ft]:ot=Gt,E.copy(I.viewport),L.copy(I.scissor),N=I.scissorTest}else E.copy(j).multiplyScalar(k).floor(),L.copy($).multiplyScalar(k).floor(),N=q;if(ft!==0&&(ot=Nd),F.bindFramebuffer(M.FRAMEBUFFER,ot)&&dt&&F.drawBuffers(I,ot),F.viewport(E),F.scissor(L),F.setScissorTest(N),bt){let Nt=J.get(I.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+st,Nt.__webglTexture,ft)}else if(It){let Nt=J.get(I.texture),Wt=st;M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,Nt.__webglTexture,ft,Wt)}else if(I!==null&&ft!==0){let Nt=J.get(I.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Nt.__webglTexture,ft)}_=-1},this.readRenderTargetPixels=function(I,st,ft,dt,ot,bt,It){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=J.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt){F.bindFramebuffer(M.FRAMEBUFFER,Dt);try{let Nt=I.texture,Wt=Nt.format,Gt=Nt.type;if(!D.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!D.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=I.width-dt&&ft>=0&&ft<=I.height-ot&&M.readPixels(st,ft,dt,ot,Ot.convert(Wt),Ot.convert(Gt),bt)}finally{let Nt=w!==null?J.get(w).__webglFramebuffer:null;F.bindFramebuffer(M.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(I,st,ft,dt,ot,bt,It){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=J.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(Dt=Dt[It]),Dt)if(st>=0&&st<=I.width-dt&&ft>=0&&ft<=I.height-ot){F.bindFramebuffer(M.FRAMEBUFFER,Dt);let Nt=I.texture,Wt=Nt.format,Gt=Nt.type;if(!D.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!D.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,zt),M.bufferData(M.PIXEL_PACK_BUFFER,bt.byteLength,M.STREAM_READ),M.readPixels(st,ft,dt,ot,Ot.convert(Wt),Ot.convert(Gt),0);let te=w!==null?J.get(w).__webglFramebuffer:null;F.bindFramebuffer(M.FRAMEBUFFER,te);let re=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await yf(M,re,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,zt),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,bt),M.deleteBuffer(zt),M.deleteSync(re),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,st=null,ft=0){let dt=Math.pow(2,-ft),ot=Math.floor(I.image.width*dt),bt=Math.floor(I.image.height*dt),It=st!==null?st.x:0,Dt=st!==null?st.y:0;P.setTexture2D(I,0),M.copyTexSubImage2D(M.TEXTURE_2D,ft,0,0,It,Dt,ot,bt),F.unbindTexture()};let Fd=M.createFramebuffer(),Bd=M.createFramebuffer();this.copyTextureToTexture=function(I,st,ft=null,dt=null,ot=0,bt=null){bt===null&&(ot!==0?(bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=ot,ot=0):bt=0);let It,Dt,Nt,Wt,Gt,zt,te,re,Te,ye=I.isCompressedTexture?I.mipmaps[bt]:I.image;if(ft!==null)It=ft.max.x-ft.min.x,Dt=ft.max.y-ft.min.y,Nt=ft.isBox3?ft.max.z-ft.min.z:1,Wt=ft.min.x,Gt=ft.min.y,zt=ft.isBox3?ft.min.z:0;else{let dn=Math.pow(2,-ot);It=Math.floor(ye.width*dn),Dt=Math.floor(ye.height*dn),I.isDataArrayTexture?Nt=ye.depth:I.isData3DTexture?Nt=Math.floor(ye.depth*dn):Nt=1,Wt=0,Gt=0,zt=0}dt!==null?(te=dt.x,re=dt.y,Te=dt.z):(te=0,re=0,Te=0);let ie=Ot.convert(st.format),Vt=Ot.convert(st.type),De;st.isData3DTexture?(P.setTexture3D(st,0),De=M.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(P.setTexture2DArray(st,0),De=M.TEXTURE_2D_ARRAY):(P.setTexture2D(st,0),De=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,st.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,st.unpackAlignment);let oe=M.getParameter(M.UNPACK_ROW_LENGTH),Tn=M.getParameter(M.UNPACK_IMAGE_HEIGHT),As=M.getParameter(M.UNPACK_SKIP_PIXELS),rn=M.getParameter(M.UNPACK_SKIP_ROWS),Mr=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,ye.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ye.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,Wt),M.pixelStorei(M.UNPACK_SKIP_ROWS,Gt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,zt);let pe=I.isDataArrayTexture||I.isData3DTexture,fn=st.isDataArrayTexture||st.isData3DTexture;if(I.isDepthTexture){let dn=J.get(I),Ge=J.get(st),Ke=J.get(dn.__renderTarget),jl=J.get(Ge.__renderTarget);F.bindFramebuffer(M.READ_FRAMEBUFFER,Ke.__webglFramebuffer),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,jl.__webglFramebuffer);for(let qi=0;qi<Nt;qi++)pe&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,J.get(I).__webglTexture,ot,zt+qi),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,J.get(st).__webglTexture,bt,Te+qi)),M.blitFramebuffer(Wt,Gt,It,Dt,te,re,It,Dt,M.DEPTH_BUFFER_BIT,M.NEAREST);F.bindFramebuffer(M.READ_FRAMEBUFFER,null),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||J.has(I)){let dn=J.get(I),Ge=J.get(st);F.bindFramebuffer(M.READ_FRAMEBUFFER,Fd),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,Bd);for(let Ke=0;Ke<Nt;Ke++)pe?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,dn.__webglTexture,ot,zt+Ke):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,dn.__webglTexture,ot),fn?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ge.__webglTexture,bt,Te+Ke):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ge.__webglTexture,bt),ot!==0?M.blitFramebuffer(Wt,Gt,It,Dt,te,re,It,Dt,M.COLOR_BUFFER_BIT,M.NEAREST):fn?M.copyTexSubImage3D(De,bt,te,re,Te+Ke,Wt,Gt,It,Dt):M.copyTexSubImage2D(De,bt,te,re,Wt,Gt,It,Dt);F.bindFramebuffer(M.READ_FRAMEBUFFER,null),F.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else fn?I.isDataTexture||I.isData3DTexture?M.texSubImage3D(De,bt,te,re,Te,It,Dt,Nt,ie,Vt,ye.data):st.isCompressedArrayTexture?M.compressedTexSubImage3D(De,bt,te,re,Te,It,Dt,Nt,ie,ye.data):M.texSubImage3D(De,bt,te,re,Te,It,Dt,Nt,ie,Vt,ye):I.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,bt,te,re,It,Dt,ie,Vt,ye.data):I.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,bt,te,re,ye.width,ye.height,ie,ye.data):M.texSubImage2D(M.TEXTURE_2D,bt,te,re,It,Dt,ie,Vt,ye);M.pixelStorei(M.UNPACK_ROW_LENGTH,oe),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Tn),M.pixelStorei(M.UNPACK_SKIP_PIXELS,As),M.pixelStorei(M.UNPACK_SKIP_ROWS,rn),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Mr),bt===0&&st.generateMipmaps&&M.generateMipmap(De),F.unbindTexture()},this.copyTextureToTexture3D=function(I,st,ft=null,dt=null,ot=0){return bo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,st,ft,dt,ot)},this.initRenderTarget=function(I){J.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),F.unbindTexture()},this.resetState=function(){R=0,A=0,w=null,F.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};function sd(n,t,e){let i={value:0},s={value:1},r={value:8.5},o={time:i,intensity:s,focus:r,px:{value:1}},a=new me;n.add(a);let c=new be({transparent:!0,side:ge,forceSinglePass:!0,depthWrite:!1,uniforms:o,vertexShader:`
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
   }`}),l=new be({uniforms:o,transparent:!0,depthWrite:!1,blending:hn,vertexShader:`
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
   }`}),h=new Kt(new Qt,c),f=new us(new Qt,l);h.renderOrder=-18,f.renderOrder=-17,a.add(h,f);function u(g,v,m){let d=[],T=[],b=[],y=[],C=[],R=[],A=[],w=new X,_=new X(0,1,0),x=13*24,E=0,L=null,N=2.18*v*Math.min(1.78,g);for(let V=0;V<=x;V++){let O=V/24,W=t(O);L&&(E+=W.distanceTo(L)),L=W,w.crossVectors(t(O+.02).sub(t(O-.02)),_).normalize();let k=Math.sin(O*2.15)*.1,z=Math.min(e.length-1,O),H=e[Math.floor(z)].clone().lerp(e[Math.ceil(z)],z%1),j=H.clone().lerp(new At(16760150),.76),$=W.clone();$.y-=2.28*v;for(let q of[-1,1]){let U=$.clone().addScaledVector(w,q*N);U.y+=q*k,d.push(...U.toArray()),T.push(q,E/.86),b.push(...H.toArray());let tt=V%6===0;if(U.y+=tt?.46:.08,C.push(...U.toArray()),R.push(...j.toArray()),A.push(tt?.43:.106,E*1.02+q),tt)for(let lt=1;lt<7;lt++)U.y-=.063,C.push(...U.toArray()),R.push(...j.toArray()),A.push(.053,q+V*.17)}V&&y.push(2*V-2,2*V-1,2*V,2*V,2*V-1,2*V+1)}for(let V of[h,f])V.geometry.dispose(),V.geometry=new Qt;let G=(V,O=3)=>new kt(V,O);h.geometry.setAttribute("position",G(d)),h.geometry.setAttribute("tint",G(b)),h.geometry.setAttribute("uv",G(T,2)),h.geometry.setIndex(y),f.geometry.setAttribute("position",G(C)),f.geometry.setAttribute("tint",G(R)),f.geometry.setAttribute("lamp",G(A,2)),o.px.value=m/v}function p(g,v,m,d){r.value=d.focus,i.value=g,s.value=(.69+.49*v)*(1-Kn.smoothstep(m,0,.25)),a.visible=s.value>.002}return{fit:u,tick:p}}var{sin:Ae,cos:je,PI:Ss,abs:Xl,min:od,max:Wl,pow:q_}=Math,Mi=Ss*2,Y_=new X(0,1,0),un=[-1,1],Z_=[[1589335,927032,14853194,16760929,4427150],[2570103,1514064,16759120,16772012,9599213],[1410988,1390434,7658462,8912895,3389404],[6578576,3421788,15576919,16756556,5402570],[2450522,1326915,15839570,16768915,4426980],[9780273,5318199,15245912,16760155,11983103],[6243131,3157300,14393666,15138667,6205011],[11290464,3747158,16761449,16771727,4559779],[7817058,4011095,14261603,16768187,11499247],[9713966,4860198,16299089,16756821,12984888],[15042443,9516361,16434024,16772267,15880292]];function wo(){let n=[],t=[],e=[],i=[],s=new X,r=new ne,o=new qt,a=new At;function c(u,p,g,v,m,d,T,b,y){let C=n.length/3,R=u.attributes.position,A=u.attributes.normal;r.makeRotationFromQuaternion(y),r.scale(s.set(m,d,T)),r.setPosition(p,g,v),o.getNormalMatrix(r),a.set(b);for(let _=0;_<R.count;_++)s.fromBufferAttribute(R,_).applyMatrix4(r),n.push(s.x,s.y,s.z),s.fromBufferAttribute(A,_).applyNormalMatrix(o),t.push(s.x,s.y,s.z),e.push(a.r,a.g,a.b);let w=u.index?u.index.count:R.count;for(let _=0;_<w;_++)i.push(C+(u.index?u.index.getX(_):_))}function l(u,p,g,v,m){let d=n.length/3,T=new X().fromArray(p).sub(s.fromArray(u));T.cross(s.fromArray(v).sub(new X().fromArray(u))).normalize(),a.set(m);for(let b of[u,p,g,v])n.push(...b),t.push(T.x,T.y,T.z),e.push(a.r,a.g,a.b);i.push(d,d+1,d+2,d,d+2,d+3)}function h(u,p,g,v,m,d,T,b=!1){let y=n.length/3;a.set(T);for(let C=0;C<=v;C++){let R=p+(g-p)*C/v,[A,w,_]=u(R),x=u(Wl(0,R-4e-4)),E=u(od(1,R+4e-4)),L=E[0]-x[0],N=E[1]-x[1],G=1/(Math.hypot(L,N)||1);for(let V=0;V<8;V++){let O=(V+(b?0:.5))*Ss/4,W=Ae(O),k=je(O),z=b?W:Math.sign(W)*(Xl(W)>.7?1:.77),H=b?k:Math.sign(k)*(Xl(k)>.7?1:.77);if(n.push(A-N*G*z*m,w+L*G*z*m,_+H*d),s.set(-N*G*W,L*G*W,k).normalize(),t.push(s.x,s.y,s.z),e.push(a.r,a.g,a.b),C===v)continue;let j=y+8*C+V,$=y+8*C+(V+1)%8;i.push(j,j+8,$,$,j+8,$+8)}}for(let C=1;C<7;C++){let R=y+v*8;i.push(y,y+C,y+C+1,R,R+C+1,R+C)}}function f(u,p){if(!i.length)return;let g=new Qt;for(let[v,m]of[["position",n],["normal",t],["color",e]])g.setAttribute(v,new kt(m,3));g.setIndex(i),u.add(new Kt(g,p))}return{part:c,pane:l,sweep:h,finish:f}}function rd(n,t,e){if(!t.length)return;let i=new Qt,s=[],r=[],o=[],a=[],c=new At;for(let[h,f,u,p,g]of t){let v=s.length/3;c.set(g);for(let[m,d]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(h,f,u),r.push(m*p,d*p,p),o.push(c.r,c.g,c.b);a.push(v,v+1,v+2,v,v+2,v+3)}i.setAttribute("position",new kt(s,3)),i.setAttribute("corner",new kt(r,3)),i.setAttribute("tint",new kt(o,3)),i.setIndex(a);let l=new be({uniforms:{uTime:e},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`});n.add(new Kt(i,l))}function Ph(n,t){let e=new me;e.name="arch-"+n;let[i,s,r,o,a]=Z_[n-1],c=t,l=od(1.05,c),h=14938623,f=16771778,u={value:0},p=[],g=wo(),v=271*n+51,m=()=>((v=Math.imul(v,1664525)+1013904223|0)>>>0)/4294967296,d=new qn,T=new Yn(1,8,5),b=new Yn(1,6,3),y=new rr(1,1,1,8),C=new rr(.36,1,1,8),R=new lo(1,0),A=new Ze,w=new X,_=new Ie,x=new Ve({vertexColors:!0,shininess:30,specular:4274732}),E=new yn({vertexColors:!0}),L=wo(),N=wo(),G=[];function V(M,K,B,D,F,rt,J,P,S=0,Y=0,Q=0,nt=!1){A.setFromEuler(_.set(Y,Q,S)),(nt?N:L).part(M,K,B,D,F,rt,J,P,A)}function O(M,K,B,D,F=!1,rt=!1){let[J,P,S]=M;w.set(K[0]-J,K[1]-P,K[2]-S);let Y=w.length();Y<1e-5||(A.setFromUnitVectors(Y_,w.normalize()),(rt?N:L).part(F?d:y,(J+K[0])/2,(P+K[1])/2,(S+K[2])/2,F?B*2:B,Y,F?B*2:B,D,A))}let W=(M,K,B,D,F,rt=!1)=>V(T,M,K,B,D,D,D,F,0,0,0,rt);function k(M,K,B,D,F=o,rt=4.6){W(M,K,B,D,16773829,!0),G.push([M,K,B+D*1.03,D*rt,F])}function z(M,K,B,D,F=.095){let rt=[L,N,G],J=new me;J.position.set(M,K,B),e.add(J),L=wo(),N=wo(),G=[],D(),L.finish(J,x),N.finish(J,E),rd(J,G,u),p.push({g:J,phase:m()*Mi,rate:1.1+.58*m(),amplitude:F}),[L,N,G]=rt}function H(M,K,B,D){V(C,M,K+D*.8,B,D*.59,D*.38,D*.59,r),V(y,M,K,B,D*.45,D*1.17,D*.45,16771233,0,0,0,!0);for(let F of un)V(y,M+F*D*.425,K,B,D*.04,D*1.22,D*.04,s);for(let F of un)V(y,M,K+F*D*.59,B,D*.51,D*.1,D*.51,s);W(M,K-.8*D,B,.135*D,r),G.push([M,K,B+D*.48,D*1.85,o])}function j(M,K,B,D){for(let F=0;F<5;F++){let rt=Mi*F/5;V(C,M-D*.56*Ae(rt),K+D*.56*je(rt),B,.32*D,.9*D,.14*D,r,rt)}k(M,K,B,.39*D,o,6.5)}function $(M,K,B,D,F,rt){V(b,M,K,B,D*.39,D,D*.21,rt,F,m()*.74-.28,m()*.8-.4)}function q(M,K,B,D,F=n){let rt=F===7?[2319432,5613392,7912013]:[2447181,1800029,5150825];for(let J=0;J<8;J++){let P=Mi*(J+m()*.3)/8;$(M-Ae(P)*D*.66,K+je(P)*D*.63,B+m()*.012*D/.025,(.59+.47*m())*D,P,rt[J%3])}if(F===5)for(let J=0;J<13;J++){let P=J*2.4,S=D*.155*Math.sqrt(J);V(R,M+je(P)*S,K+Ae(P)*S,B+D*(.98-.028*J),D*.27,D*.28,D*.22,[2654924,7378669,9556222][J%3])}else if(F===10||F===11)for(let J=0;J<3;J++)W(M+D*.38*je(Mi*J/3),K+D*.32*Ae(Mi*J/3),B+D*.56,D*.31,14823991);else if(F===7){for(let J=0;J<4;J++){let P=Mi*J/4+.44;for(let S of un){let Y=P+S*.24;V(b,M-Ae(Y)*D*.51,K+je(Y)*D*.51,B+D*.55,D*.25,D*.47,D*.09,J%2?9162313:5356392,Y)}}W(M,K,B+D*.58,D*.12,o,!0)}}let U=n===7||n===9,tt=n===6||n===8||n===10||n===11,lt=n===4,at=n===2||n===3;function xt(M,K){let B=1+Wl(0,-M)*.63,D=.426*c*B,F=n===6?.416:n===10||n===11?.369:n===9?.375:n===4?.267:n===3?.224:n===7?.26:.245,rt=n===4?.437:n===10?.445:n===6?.37:n===9?.393:n===11?.381:.391;function J(S,Y=0,Q=0){let nt=S*2-1,Z=n===6||n>=9?nt:Ae(nt*Ss/2),mt=n===6||n===11?1-Z*Z:n===10?1-Xl(Z):q_(Wl(0,1-Z*Z),.255);return lt&&(mt*=1-.27*Xl(Z)),U&&(mt+=.032*Ae(S*Ss*6+K)),[D*Z,B*(F+(rt-F)*mt)+Y,M+Q]}let P=l*(lt?.039:U?.031:at?.019:.025)*(K?.7:1);return{z:M,w:D,scale:B,r:P,point:J,foot:-1.15*B,top:J(0)[1]}}let yt=[xt(.054,0),xt(-.153,1),xt(-.357,2)],it=yt[0];for(let M=0;M<yt.length;M++){let{point:K,w:B,z:D,foot:F,top:rt,r:J}=yt[M],P=M?28:48,S=M?.018:.031,Y=(Q,nt,Z,mt,ct=!0,_t=!1)=>{(_t?N:L).sweep(Lt=>K(Lt,Q,nt),0,1,P,Z,Z,mt,ct)};if(lt){let Q=M?17:25;L.sweep(K,0,1,P,J*.91,S*.95,s);for(let nt=0;nt<Q;nt++){let Z=nt===(Q-1)/2;L.sweep(K,(nt+.024)/Q,(nt+.976)/Q,3,J*(Z?1.32:1),S+(Z?.014:.002),Z?r:[6908318,8485279,6448784][nt%3])}}else n===6?(Y(0,0,.0045*l,s),Y(.03,-.006,.002*l,r)):L.sweep(K,0,1,P,J,S,i,U||at);n===6||U||(Y(-J*.78,S,.0028*l,r),M||(Y(J*.78,S,.0028*l,r),Y(-J*.66,S+.002,.00135*l,o,!0,!0)));for(let Q of un){let nt=Q*B;if(lt){let Z=M?13:18,mt=(rt-F)/Z;V(d,nt,(rt+F)*.5,D,1.96*J,rt-F,S*1.86,s);for(let ct=0;ct<Z;ct++)V(d,nt,F+(ct+.5)*mt,D,J*(2+m()*.22),mt-.003,2*S+.012,[5855366,7302289,7365778][(M+ct)%3])}else if(U){let Z=[nt,F,D];for(let mt=1;mt<=13;mt++){let ct=[nt+Ae(mt*.9+M)*.012*l,F+(rt-F)*mt/13,D+je(mt)*.009];O(Z,ct,J*(1.19-.016*mt),i),V(b,...ct,J*1.06,J*1.2,J*1.05,i),Z=ct}}else{let Z=n===6||n===8||n===10||n===11;O([nt,F,D],[nt,rt+.008,D],J,i,Z);for(let mt of un){let ct=nt+mt*J*.72,_t=D+J*(Z?1.02:.74);O([ct,F,_t],[ct,rt,_t],.0024*l,n===3?o:r,!1,n===3)}}if(!U)for(let Z of[rt-.01,-.31,-.41,-.71]){let mt=lt||tt?d:y,ct=J*(mt===d?2.55:1.35);V(mt,nt,Z,D,ct,J*1.21,mt===d?S*2.42:S*1.2,s),V(mt,nt,Z+J*.49,D,ct*1.04,.008*l,mt===d?S*2.52:S*1.26,r)}if(!M&&[1,4,5,6,10,11].includes(n)){let Z=n===4?.096:.151,mt=.047*l;O([nt,Z+mt,D],[nt,Z+mt,.108],.005*l,r),z(nt,Z+mt,.108,()=>{O([0,0,0],[0,-mt,0],.0023*l,r),H(0,-mt,0,.034*l)},.075)}if(n===6&&(V(T,nt,rt+.014*l,D,.04*l,.013*l,.033*l,h),V(T,nt,-.294,D,.037*l,.012*l,.031*l,h),!M))for(let Z=0;Z<12;Z++){let mt=Z*1.7;$(nt+.025*l*Ae(mt),-.25+.021*Z,D+.03*l,.025*l,Ae(mt),Z%2?2516311:5083756),Z%3===0&&k(nt+.025*l*Ae(mt),-.249+.021*Z,D+.045*l,.005*l)}if(n===3||n===2||n===8){let Z=M?4:10;for(let mt=0;mt<Z;mt++){let ct=rt-.056-mt*(rt+.385)/Z;k(nt,ct,D+J,.0051*l,n===8&&mt%2?16742250:o)}}}if(M){let Q=yt[M-1],nt=U?4:n===3?6:8;if(n===3||n===5){for(let Z=0;Z<24;Z++){let mt=Z/24,ct=(Z+1)/24;g.pane(Q.point(mt),Q.point(ct),K(ct),K(mt),Z%3?4499391:9697279)}for(let Z of un)if(g.pane([Z*Q.w,-.38,Q.z],[Z*B,-.4,D],[Z*B,rt,D],[Z*Q.w,Q.top,Q.z],n===3?7396345:9366734),n===5)for(let mt=1;mt<3;mt++){let ct=-.37+mt*.21;O([Z*Q.w,ct,Q.z],[Z*B,ct,D],.0045*l,i)}}if(n!==6)for(let Z=0;Z<=nt;Z++)O(Q.point(Z/nt,.013),K(Z/nt,.013),l*(U?.011:.007),U?s:i,!at);for(let Z of un){for(let mt of[-.38,-.302])O([Z*Q.w,mt,Q.z],[Z*B,mt-.02,D],.009*l,i,!0);!U&&n!==6&&O([Z*Q.w,Q.top-.11*l,Q.z],[Z*(B+Q.w)*.5,rt,(Q.z+D)*.5],.006*l,r)}}if(n===1||n===5||n===8||n===2){let Q=l*(n===2?.077:.063);Y(Q,-.008,.009*l,n===2?r:i);let nt=M?16:28;for(let Z=0;Z<nt;Z++){let mt=Z/nt;O(K(mt,.005,0),K(n===2?mt:(Z+1)/nt,Q,-.008),.0037*l,n===8?f:r),!M&&n!==2&&O(K(mt,Q,-.008),K((Z+1)/nt,.005),.0025*l,s),(!M||Z%2===0)&&k(...K(mt,0,S+.003),.0057*l)}}if(n===6||n===10){let Q=M?12:20;for(let nt=1;nt<Q;nt++){let Z=K(nt/Q,-(n===6?.012:.028)*l,S*.57);O(K(nt/Q),Z,.0018*l,s),k(...Z,(nt%2?.006:.009)*l,o,5.4)}n===10&&Y(J,.004,.008*l,h)}if(n===3){Y(-.012*l,S,.0035*l,7995390,!0,!0),Y(.035*l,0,.006*l,a);for(let Q=0;Q<=12;Q++)k(...K(Q/12,0,S),.005*l)}if(U||n===5||n===10){let Q=M?5:12;for(let nt=0;nt<=Q;nt++){if(M&&nt>1&&nt<Q-1)continue;let Z=K((nt+m()*.17)/(Q+.17),.019*l,.018);q(...Z,l*(.021+m()*.015),M?0:n)}}}let{w:ht,point:gt,z:ut}=it;if(n===1){for(let D of un)for(let F=0;F<5;F++){let rt=.045+F*.036;O([ht*D,.185,ut],gt(D<0?rt:1-rt),.004*l,i)}let M=-.338*c,K=.371,B=.043*l;O([M,.329,.04],[M,K,.11],.008*l,i),O([-ht,.264,ut],[M,K,.11],.005*l,r),V(y,M,K,.113,B,.016,B,r,0,Ss/2),V(y,M,K,.123,B*.86,.006,B*.86,f,0,Ss/2,0,!0);for(let D=0;D<12;D++){let F=Mi*D/12;V(d,M+Ae(F)*B*.72,K+je(F)*B*.72,.128,B*.048,B*.16,.002,s,-F)}for(let[D,F]of[[1.1,.56],[-.6,.4]])O([M,K,.131],[M+B*F*Ae(D),K+B*F*je(D),.131],B*.045,s);W(M,K,.132,B*.085,s)}if(n===2){for(let M of un){let K=M*ht,B=M<0?.065:.219;W(K,B,.098,.031*l,M<0?a:r);for(let D=0;D<22;D++){let F=rt=>[K+.05*l*je(rt),B+.019*l*je(rt)+.009*l*Ae(rt),.098+.042*l*Ae(rt)];O(F(D*Mi/22),F((D+1)*Mi/22),.0022*l,f)}}j(0,.389,.109,.045*l)}if(n===3)for(let M of un)for(let K=0;K<25;K++){let B=M*(ht+(m()-.5)*.085*l),D=-.37+m()*.67,F=(.002+m()*.006)*l;W(B,D,.085,F,6805734),W(B-F*.26,D+F*.42,.085+F*.8,F*.31,14548991,!0)}if(n===4)for(let M of un){let K=M*ht;V(d,K,.288,ut,.095*l,.121*l,.082,i);for(let B of[-1,0,1])V(d,K+B*.033*l,.359,ut,.022*l,.036,.083,i);V(d,K,.246,.103,.067*l,.097*l,.008,a),V(d,K,.198,.103,.047*l,.047*l,.007,a,Ss/4),j(K,.252,.113,.021*l)}if(n===5||U||n===10)for(let M of un){let K=[M*ht,-.42,ut];for(let B=0;B<=34;B++){let D=.53*B+M,F=[M*ht+.029*l*je(D),-.42+B*.021,ut+.031*Ae(D)];O(K,F,.0034*l,4682051),B%2===0&&$(...F,l*(.018+.012*m()),je(D)*1.05,B%4?3568979:7711043),B%9===7&&q(...F,.022*l),B%5===1&&k(F[0],F[1],F[2]+.037,.004*l),K=F}}if(n===6||n===8||n===9||n===10){let M=n===9?15:n===6?7:5,K=(B,D,F,rt)=>{let J=l*(n===9?.03+m()*.036:n===10?.043:n===8?.039:.031);if(O([D,F,rt],[D,F-J,rt],.0016*l,r),n===9)for(let P=0;P<7;P++){let S=P/7,Y=l*(.0095-.006*S),Q=D+Ae(P*2.1)*Y*.7,nt=F-J*S;V(b,Q,nt,rt,Y,Y*1.6,Y*.85,[8669897,11697893,13678847][P%3],Ae(P)*.45)}else n===6?j(D,F-J,rt,.02*l):n===10?(V(y,D,F-J+.018*l,rt,.006*l,.011*l,.006*l,r),W(D,F-J,rt,.017*l,B%2?a:r),W(D-.006*l,F-J+.006*l,rt+.014*l,.003*l,f,!0)):(V(d,D,F-J,rt,.041*l,.032*l,.024*l,B%2?a:i),V(d,D,F-J+.004*l,rt+.013*l,.033*l,.014*l,.002*l,16772004,0,0,0,!0),V(d,D,F-J+.018*l,rt,.05*l,.006*l,.032*l,r),V(d,D,F-J+.004*l,rt+.015*l,.003*l,.015*l,.003*l,i))};for(let B=0;B<M;B++){let[D,F]=gt((B+.5)/M,.006*l);B%2===0&&B<7?z(D,F,.102,()=>K(B,0,0,0)):K(B,D,F,.102)}}if(n===11){let M=Wl(9,Math.round(10*c)|1);for(let K=0;K<M;K++){let B=(K+.5)/M,[D,F]=gt(B),rt=2*ht/M,J=K%2?f:i;V(d,D,F+.031,.026,rt+5e-4,.016,.191,J,0,.48),V(d,D,F-.002,.111,rt,.028*l,.013,J),V(T,D,F-.014*l,.111,.5*rt,.019*l,.008,J),(!K||K===M-1)&&q(D,F,.118,.024*l)}for(let K of un)for(let B=0;B<8;B++)V(d,K*ht,-.32+B*.079,ut+.029*l,.047*l,.021*l,.008,f,K*.42)}L.finish(e,x),N.finish(e,E),rd(e,G,u),(n===3||n===5)&&g.finish(e,new Ve({vertexColors:!0,transparent:!0,opacity:n===3?.24:.19,depthWrite:!1,side:ge,forceSinglePass:!0,specular:13430783,shininess:62}));for(let M of[T,d,y,C,R,b])M.dispose();return{root:e,animate(M){u.value=M;for(let{g:K,phase:B,rate:D,amplitude:F}of p)K.rotation.z=Ae(M*D+B)*F,K.rotation.x=.063*je(M*D*.72+B)}}}var{PI:Sn,sin:ve,cos:tn,min:ad,max:ld,pow:To}=Math,bi=2*Sn,Eo=(...n)=>new X(...n),Yl=n=>new At(n),Gi=(n,t,e)=>Yl(n).lerp(Yl(t),ad(1,ld(0,e))),ql=(n,t,e,i)=>i<.5?Gi(n,t,i*2):Gi(t,e,i*2-1),Ue=(n,t,e,i=0)=>Eo(n.x+t,n.y+e,n.z+i),Si=(n,t,e,i=0)=>Ue(n,ve(t)*e,tn(t)*e,i),J_=[[271195,466256,552068,6674116,15683670,16758648],[4330802,9313573,14829848,16760630,16742193,16763482],[2627401,1053763,2118289,8567246,2696077,10398463],[143186,207181,160372,9099442,16739927,16760483],[2495024,1710151,5256565,11702465,4201871,13535737],[1521708,337976,1273932,11720299,1458856,10610431],[4136756,1056582,2117989,10276051,12785470,16744546],[2699031,338734,2715939,12905283,16764740,16777149],[6296372,3477810,10169952,15824004,14093140,16757435],[4005191,2432328,3693376,14072664,5841046,15707390],[4658977,336674,480066,8760657,13503780,16760654],[5779751,1650712,5601065,15325785,13968962,16756884]];function cd(n,t){let e=new me,i=J_[n],[s,r,o,a,c,l]=i,h=n===0||n===3,f=n===6||n===10,u=ad(1.25,t*(1+.35*Kn.smoothstep(1-t,.08,.5))),p=2*Math.tan(Sn*(t<1?56:49)/360),g=(n+15)*2932,v=($=0,q=1)=>(g=g*16807%2147483647,$+(q-$)*g/2147483647),m=[],d=[],T=[],b=[],y=0,C=0;function R($,q,U,tt){let lt=m.length/3,at=U?$:$+1;for(let xt=0;xt<=q;xt++)for(let yt=0;yt<at;yt++){let[it,ht,gt=0]=tt(yt/$,xt/q,yt,xt),ut=ht.isColor?ht:Yl(ht);if(m.push(it.x,it.y,it.z),d.push(ut.r,ut.g,ut.b),T.push(y,C,gt),yt===$||xt===q)continue;let M=lt+xt*at+yt,K=U&&yt===$-1?M+1-$:M+1;b.push(M,K,M+at,K,K+at,M+at)}}function A($,q,U,tt){return Eo($*(.5-q)*t*(1-tt*p),U*(1-tt*p),tt)}function w($,q,U=s,tt=U,lt=7){let at=new Mn($),xt,yt,it;return R(5,lt,!0,(ht,gt,ut)=>{if(!ut){xt=at.getPoint(gt);let K=at.getTangent(gt);yt=K.clone().cross(Eo(0,0,1)).normalize(),it=K.cross(yt)}let M=q*(1-.81*gt);return[xt.clone().addScaledVector(yt,M*tn(ht*bi)).addScaledVector(it,M*ve(ht*bi)),Gi(U,tt,gt)]}),at}function _($,q,U,tt,lt=1){R(8,5,!0,(at,xt)=>{let yt=q*ve(Sn*xt);return[Ue($,yt*tn(at*bi),-lt*q*tn(Sn*xt),-yt*ve(at*bi)),Gi(U,tt,xt*xt)]})}function x($,q,U,tt,lt=r,at=o,xt=a,yt=.21,it=!0){let ht=v(-.61,.61),gt=v(-.9,.9),ut=v(-.4,.18),M=ve(q),K=tn(q);R(it?4:2,it?8:5,!1,(B,D,F,rt)=>{let J=2*B-1,P=ve(Sn*D),S=To(ld(0,P),.86)*(1.2-.46*D)*(1+.06*(rt%2)),Y=J*tt*S,Q=gt+ht*D,nt=Y*tn(Q)+yt*U*D*D,Z=U*D-.13*tt*Math.abs(J)*P,mt=Y*ve(Q)+.34*tt*(1-J*J)*S+U*(.11*P+ut*D*D),ct=ql(lt,at,xt,D*.9+.08*J);return B===.5?ct.lerp(Yl(xt),.2):F||ct.multiplyScalar(.62),[Ue($,M*Z+K*nt,K*Z-M*nt,mt),ct,D*D*U]})}function E($,q,U){let tt=[[0,1.12],[.14,.76],[.26,.83],[.19,.27],[.48,.57],[.45,.36],[.84,.62],[.68,.21],[.84,.25],[.51,-.03],[.97,.02],[.85,-.14],[1,-.27],[.49,-.29],[.65,-.52],[0,-.45]];tt.push(...tt.slice(1,-1).reverse().map(([yt,it])=>[-yt,it]));let lt=v(-.48,.5),at=v(.45,1),xt=(yt,it,ht)=>Ue($,U*(yt*tn(q)+it*ve(q)),U*(it*tn(q)-yt*ve(q)),U*(ht+lt*yt));R(tt.length,3,!0,(yt,it,ht)=>{let gt=tt[ht][0]*it,ut=.14+(tt[ht][1]+.23)*it,M=ql(r,o,a,.1+.32*it+at*(.22+.37*ut+.11*gt));return[xt(gt,ut,.22*(1-it*it)+.085*it*ve(2*ht)),M,it*U]});for(let yt of[-1,0,1])w([$,xt(.3*yt,.53,.215),xt(.72*yt,yt?.77:1.27,.06)],U*.023,14978345,16768353,3)}function L($,q,U=!1){let tt=v(-.5,.5),lt=v(.22,.72),at=Eo(tt,lt,1).normalize(),xt=Eo(0,1,0).cross(at).normalize(),yt=at.clone().cross(xt),it=Gi(c,l,v(0,.18)),ht=U?[7,5,4,3]:[n===5?5:6];for(let ut=0;ut<ht.length;ut++){let M=1-ut*.205,K=ht[ut];for(let B=0;B<K;B++){let D=B*bi/K+ut*1.31+tt,F=q*M*v(.91,1.13),rt=xt.clone().multiplyScalar(tn(D)).addScaledVector(yt,ve(D)),J=at.clone().cross(rt);R(4,4,!1,(P,S)=>{let Y=2*P-1,Q=To(ve(2.56*S),.72),nt=F*(U?.53:.51)*Y*Q,Z=F*(.095+S*(1-.16*Y*Y))*(U?1-.25*ut/3:1),mt=q*(.13*ut+.32*S+.09*Y*Y*S+.1*ve(D)*S)+(U?q*(.18*ve(Sn*S)+.19*S*Y):.16*q*To(S,3)),ct=$.clone().addScaledVector(rt,Z).addScaledVector(J,nt).addScaledVector(at,mt),_t=Gi(it,l,Math.pow(S,1.7)*(.88-.1*ut)+Y*.08);return[ct,_t,S*q*.42]})}}let gt=$.clone().addScaledVector(at,q*(U?.62:.37));if(_(gt,q*(U?.18:.22),U?c:16292403,U?l:16774306),!U)for(let ut=0;ut<5;ut++){let M=gt.clone().addScaledVector(xt,.23*q*ve(ut*bi/5)).addScaledVector(yt,.23*q*tn(ut*bi/5));_(M,q*.062,15045685,16772496)}}function N($,q,U,tt){let lt=Si($,q,U,v(-.22,.22)*U),at=Si($,q+v(-.33,.33),U*.5);w([$,at,lt],U*.069,tt>1?c:16750426,l,4),tt&&(N(at,q*.6+v(.36,.91),U*v(.54,.72),tt-1),N(lt,q*.69-v(.29,.78),U*v(.53,.74),tt-1),tt>1&&N(lt,q*.85+v(.1,.51),U*.65,tt-1))}function G($,q,U,tt,lt){let at=A($,q,-.59,U),xt=v(.021,.045)*u,yt=v(-.082,.094)*u,it=v(0,bi),ht=u*v(.009,.024)*(lt?1:.62);R(4,19,!1,(gt,ut,M)=>{let K=ht*(2*gt-1)*To(ve(Sn*ut),.73),B=1.2*ve(ut*8+it);return[Ue(at,yt*ut+xt*ut*ve(ut*8+it)+K*tn(B),ut*tt-.13*K*ve(ut*11),.041*ve(ut*5+it)+K*ve(B)),ql(r,o,a,.77*ut+(M===2?.19:.02)),ut*ut*.15]})}function V($,q,U,tt){let lt=Si($,q,U,.019),at=Si($,q-.16,U*.49,.006),xt=w([$,at,lt],U*.026,s,o,6);for(let yt=0;yt<17;yt++){let it=yt/17,ht=xt.getPoint(it);for(let gt of[-1,1]){let ut=U*(.31-.21*it)*v(.73,1.17),M=q+gt*v(.42,1.35),K=v(-.02,.02),B=tt&&tn(M)>.03&&v()>.25,D=ut*v(.099,.166)*(B?1.4:1);R(2,2,!1,(F,rt)=>{let J=(F*2-1)*D*(1-rt*rt),P=Si(ht,M,ut*rt,K*rt),S=B?Gi(9151176,15530239,rt):ql(r,o,a,.3*rt+.52*it);return[Ue(P,J*tn(M),-J*ve(M),F===.5?D*.7:0),S,ut*rt*.45]})}}}function O($,q){let U=Ue($,.12*q,-q,-.031),tt=w([$,Ue($,-.032*q,-.44*q),U],.011*q,s,o);for(let lt=0;lt<13;lt++){let at=(lt+1)/14,xt=tt.getPoint(at),yt=q*(.17-.098*at),it=lt%2?1:-1,ht=Gi(c,l,at*.71);x(xt,Sn+.94*it,yt*1.23,yt*.51,c,ht,l,.05),x(Ue(xt,0,0,.007),Sn+.3*it,yt,yt*.57,ht,l,16767739,.14)}}function W($,q,U){let tt=w([$,Si($,q-.37,U*.56),Si($,q,U,.023)],U*.012,o,a,12);for(let lt=1;lt<12;lt++){let at=lt/12,xt=tt.getPoint(at);for(let yt of[-1,1]){let it=U*.26*To(1-at,.59);x(xt,q-.55+.92*at+yt*1.22,it,it*.21,r,o,a,-yt*.15,!1)}}}function k($,q,U,tt,lt){let at=q,xt=v(-.033,.033),yt=U?-1:1,it=(M,K,B)=>A($,tt*M,yt*(-.57+K*lt),at+B),ht=w([it(-.32,0,0),it(.15,.38,-.017),it(.45,.68,xt),it(1,1,.008)],.009*u,s,n===1?12214827:o),gt=-$*yt,ut=ht.getPoint(1);for(let M=0;M<7;M++){let K=.21+.112*M,B=M%2===0?1:-1,D=ht.getPoint(K),F=(U?Sn:0)+gt*(.23+.94*B+v(-.27,.26)),rt=u*(.109-.055*K)*v(.89,1.13);if(f){if(V(D,F,rt*1.29,n===6),M===2||M===5)for(let J=0;J<3;J++)_(Ue(D,.013*u*ve(J*2.1),.013*u*tn(J*2.1),.017),.0105*u,7868197,16726320)}else if(n===1){let J=Si(D,F,rt*.47,.012);w([D,Si(D,F+.14,rt*.22),J],.0025*u,s,c,3),E(J,F,rt*v(.42,.63))}else n===7&&M%3===0?W(D,F*.66,rt*1.78):(x(D,F,rt,rt*(n===4?.19:.32),r,o,a,v(-.39,.26)),x(Ue(D,0,0,-.007),F+.47,rt*.78,rt*.18,r,o,a,-.23))}if(f){if(V(ut,(U?Sn:0)+gt*.77,.11*u,n===6),n===10){let M=ht.getPoint(.67),K=Ue(M,0,-u*.058,.032);w([M,K],u*.0017,16100935,16764272,2),_(K,.03*u,8717844,16662309),_(Ue(K,-.008*u,.015*u,.024*u),.006*u,16750610,16777151)}}else if(n===9&&U)O(ht.getPoint(.55),.159*u),O(ht.getPoint(.85),.189*u),O(ut,.122*u);else if(n!==1&&(x(ut,(U?Sn:0)+gt*.73,u*.058,u*.015),!U&&[2,4,5,8,11].includes(n))){let M=ht.getPoint(.67),K=u*(n===11?.046:.035);L(Ue(M,0,0,.022),K,n===11),L(Ue(ht.getPoint(.49),-$*K*.59,-K*.06,.03),K*.73,n===11),L(Ue(ht.getPoint(.87),0,-K*.06,.017),K*.64,n===11)}}for(let $ of[-1,1]){let q=$<0==(n%2===1),U=q?.423:.332,tt=q!==!!(n%3);if(y=v(0,bi),C=.007*u,h){for(let at=0;at<9;at++){y+=1.49;let xt=at%2?.118:-.154,yt=(q?.53:.45)*v(.68,1.14)*(1-at*.036)*(1-p*xt);G($,.004+at*.0105,xt,yt,at%2)}y+=.79,C*=.35;let lt=A($,.022,-.508,.055);for(let at=0;at<4;at++)N(Ue(lt,-$*.014*u*at,0,.012*at),-$*(at*.26-.34),.083*u,2);continue}k($,-.174,!1,.063,U+.057),y+=2.2,C*=1.4,k($,.098,!1,.086,U-.076),(tt||n===9)&&(y+=1.84,C*=.58,k($,-.041,!0,n===9?.117:.063,n===9?.151:.139))}for(let $=0;$<m.length;$+=3){let q=t*(1-p*m[$+2]),U=.5-Math.abs(m[$])/q;if(U>.055){let tt=.055+.106*Math.tanh((U-.055)/.106);m[$]=Math.sign(m[$])*q*(.5-tt)}}let z=new Qt;z.setAttribute("position",new kt(m,3)),z.setAttribute("color",new kt(d,3)),z.setAttribute("sprig",new kt(T,3)),z.setIndex(b),z.computeVertexNormals();let H={value:0},j=new Ve({vertexColors:!0,side:ge,shininess:22,specular:2107450,fog:!1});return j.onBeforeCompile=$=>{$.uniforms.breeze=H,$.vertexShader=`attribute vec3 sprig; uniform float breeze;
`+$.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float t=breeze+sprig.x+6.7*position.y+2.8*position.x;
      float sweep=sin(t)*sprig.y;
      float tip=sin(t*2.17-1.2)*sprig.z;
      transformed.x+=sweep+.067*tip;
      transformed.y+=.39*sweep+.042*tip;
      transformed.z+=.8*sweep+.042*tip;
    `),$.fragmentShader=$.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.115*diffuseColor.rgb;`)},e.add(new Kt(z,j)),{root:e,animate($){H.value=$*(h?.82:1.13)}}}var Ao=X,Lh=Ze,{smoothstep:Bn,lerp:$_}=Kn,{min:Zl,max:dd,abs:K_,sin:gr,cos:Ih,PI:hd}=Math,ud=new Ao(0,1,0),Q_=(n,t,e)=>new Lh().setFromEuler(new Ie(n,t,e,"YXZ"));function fd(n,t,e){let i=new cs,s=new xi(16774366,2.1),r=new xi(12315391,1.8);s.position.set(4,7,4),r.position.set(-3,3,-4),i.add(s,r,new ms(16775148,6452385,1.65));let o=e===Ph,a=new _n(2,2,{samples:o?Zl(4,n.capabilities.maxSamples):0,minFilter:Jn,generateMipmaps:!0,depthTexture:new fs(2,2,Vi)}),c={frame:{value:a.texture},depthMap:{value:a.depthTexture},size:{value:new St},planes:{value:new St(t.near,t.far)},focus:{value:8.5},base:{value:2.5},weight:{value:0}},l=new be({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:c,vertexShader:"varying vec2 screen; void main(){screen=uv; gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 screen;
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
}`}),h=new Kt(new Nn(2,2),l);h.frustumCulled=!1;let f=new Map,u,p;function g(T){if(!f.has(T)){let b=e(T,u);f.set(T,b)}return f.get(T)}function v(T,b,y){let C=o?Zl(1.35,Math.sqrt(795e3/(b*y))):Zl(.79,Math.sqrt(446e3/(b*y)));if(b=Math.round(b*C),y=Math.round(y*C),a.setSize(b,y),c.size.value.set(b,y),u!==T){p&&i.remove(p.root);for(let{root:R}of f.values())R.traverse(A=>{if(A.geometry?.dispose(),A.isInstancedMesh&&A.dispose(),A.material)for(let w of[A.material].flat())w.dispose()});f.clear(),p=null,u=T}}function m(T,b,y,C,R,A,w,_,x){if(c.weight.value=y,y<=.002)return;let E=g(T);E!==p&&(p&&i.remove(p.root),p=E,i.add(p.root));let L=p.root;L.position.copy(C),L.quaternion.copy(R),L.scale.setScalar(A),p.animate(b),r.color.copy(x).lerp(new At(16774873),.37),c.base.value=dd(.65,w),c.focus.value=_,n.setRenderTarget(a),n.clear(),n.render(i,t)}function d(){c.weight.value>.002&&n.render(h,t)}return{fit:v,expose:m,composite:d}}function pd(n,t,e,i,s){let r=fd(n,t,Ph),o=fd(n,t,cd),a=s.length-1,c,l,h,f=[];n.autoClear=!1;function u(d){let T=Math.floor(d),b=d-T,y=T%2?-1:1,C=gr(hd*b)**2,R=.83+.23*Ih(T*1.9);return e(d).add(new Ao(y*(h?.47:1.21)*C*R,.51*C*Ih(d*2.3),0).applyQuaternion(i(d)))}function p(d,T){c=d,l=T,h=c<1.1;let{width:b,height:y}=n.domElement;o.fit(c,b,y),r.fit(c,b,y);for(let C=1;C<=a;C++){let R=C-1+.787,A=u(R),w=u(R-.18).sub(A).normalize(),_=new Lh().setFromRotationMatrix(new ne().lookAt(w,new Ao,ud)),x=u(C-1+.425).distanceTo(A)*l;f[C]={center:A,rotation:_,size:x}}}let g;function v(d,T,b,y){g??(g=T);let C=Math.floor(d),R=d-C,A=gr(hd*R)**2,w=C%2?-1:1,_=(1-Bn(T-g,0,1.9))*(1-Bn(d,0,.25)),x=1-.94*A,L=Zl(1.38,c*1.45)*(.195*gr(.75*T)+.48*b.x-.45*_)*x,N=(.086*Ih(.93*T)+.3*b.y+.21*_)*x,G=x*(.235*gr(.64*T+.9)+1.43*_),V=i(d),O=u(d),W=V.clone(),k=f[C+1];if(k&&R>0&&R<.787){let xt=new Lh().setFromRotationMatrix(new ne().lookAt(O,k.center,ud));W.slerp(xt,Bn(R,.015,.35)*(1-Bn(R,.53,.782))*.91)}t.position.copy(O).add(new Ao(L,N,G+y*14).applyQuaternion(V)),t.quaternion.copy(W).multiply(Q_(-N/8.4,L/8.4,-w*.096*A+.009*gr(T*.67)+y*.17-.043*_)),t.updateMatrixWorld();let z=$_(8.45,4.52,Bn(R,.08,.36)*(1-Bn(R,.46,.84))),H=null;if(k&&R>.035&&R<.812){let{center:xt,rotation:yt,size:it}=k,ht=-xt.clone().applyMatrix4(t.matrixWorldInverse).z,gt=xt.clone().project(t);H={x:(1+gt.x)*50,y:(1-gt.y)*50,span:it/(l*dd(1.25,ht))};let ut=.99*Bn(R,.092,.265)*(1-Bn(R,.625,.79));r.expose(C+1,T,ut,xt,yt,it,ht,z,s[C+1])}else r.expose(0,T,0);let j=Math.round(d),$=d-j,q=i(j),U=2.65,tt=e(j).add(new Ao(0,0,-U).applyQuaternion(q)),lt=-tt.clone().applyMatrix4(t.matrixWorldInverse).z,at=(1-Bn(K_($),.045,$>0?.204:.485))*Bn(lt,.47,1.7)*(1-Bn(y,0,.21));return o.expose(j,T,at,tt,q,l*U,lt,z,s[j]),n.setRenderTarget(null),{portal:H,pan:L/(c*l*8.4)*100,tilt:-N/(l*8.4)*100,zoom:G,focus:z,roll:w*A*3.2-.43*gr(T*.67),entrance:_}}function m(d){n.clear(),n.render(d,t),r.composite(),o.composite()}return{fit:p,aim:v,paint:m}}function md(n){let t={time:{value:0},aspect:{value:1},sun:{value:.64},tint:{value:new At}},e=new be({uniforms:t,transparent:!0,depthTest:!1,depthWrite:!1,blending:hn,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.9999,1.);}",fragmentShader:`varying vec2 st;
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
   }`}),i=new Kt(new Nn(2,2),e);return i.frustumCulled=!1,i.renderOrder=-20,n.add(i),(s,r,o,a,c)=>{t.aspect.value=o,t.sun.value=.66+.22*Math.sin(.85*r)+c*.63,t.time.value=s,t.tint.value.copy(a).lerp(new At(11337727),.45)}}function Jl(n,t,e){let i=n.onBeforeCompile;n.onBeforeCompile=function(s,r){i.call(this,s,r),s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>","diffuseColor.a *= smoothstep("+t.toFixed(2)+","+e.toFixed(2)+`, 1.0 / gl_FragCoord.w);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>String(t)+"-"+e}var j_=[[2376101,4569855,16774335,16757579],[10699621,16749149,16773048,16764516],[5255327,12097535,16772837,16756140],[1399442,3465157,14417901,16767846]],$l=Math.PI*2;function t1(n){let[t,e,i,s]=j_[(n-1)%4].map(g=>new At(g)),r=new At(529976),o=new At(16776946),a=[],c=[],l=[];function h(g,v,m,d){a.push(g,v,m),c.push(d.r,d.g,d.b)}function f(g,v,m,d){let T=a.length/3,b=m?g:g+1;for(let y=0;y<=v;y++)for(let C=0;C<b;C++)if(d(C/g,y/v,C,y),y<v&&C<g){let R=T+b*y+C,A=R+((C+1)%b-C);l.push(R,A,R+b,A,A+b,R+b)}}let u=[[-.305,.026],[-.246,.044],[-.158,.082],[-.035,.132],[.095,.162],[.196,.158],[.285,.135],[.37,.099],[.448,.052],[.5,.002]];f(14,u.length-1,!0,(g,v,m,d)=>{let[T,b]=u[d],y=g*$l,C=Math.cos(y),R=b*C+.018*Math.sin(v*Math.PI),A=e.clone().lerp(C<0?i:t,Math.pow(Math.abs(C),1.3));(m===3||m===11)&&A.lerp(s,.85),d<2&&A.lerp(s,.6),d===6&&A.lerp(o,.23),h(T,R,b*.55*Math.sin(y),A)}),f(8,3,!1,(g,v)=>{let m=g*2-1,d=Math.abs(m),T=-.275-v*(.108+.117*d*d*d),b=e.clone().lerp(s,.24+v*.76).lerp(o,Math.pow(v,5)*.45);h(T,m*(.026+.16*Math.pow(v,.78)),.022*v*m*m,b)});for(let g of[-1,1]){f(6,2,!1,(v,m)=>{let d=Math.sin(Math.PI*v),T=t.clone().lerp(s,m*.86);h(-.19+.45*v-m*.061,g*(.025+.082*v+.123*d*m)+.018,.008*d,T)}),f(5,2,!1,(v,m)=>{let d=Math.sin(Math.PI*m),T=s.clone().lerp(i,m*.84);h(.181-.23*m,.014-.086*m+.079*(v-.5)*(.33+d),g*(.079+.1*m),T)});for(let[v,m,d,T,b]of[[.294,.051,.076,.041,s],[.294,.051,.081,.032,r],[.302,.062,.085,.01,o]])f(9,1,!0,(y,C)=>{h(v+T*Math.cos($l*y)*C,m+T*Math.sin($l*y)*C,g*d,b)})}let p=new Qt;return p.setIndex(l),p.setAttribute("position",new kt(a,3)),p.setAttribute("color",new kt(c,3)),p.computeVertexNormals(),p}function gd(n){let t=new me,e=t1(n),i={value:0},s=[],r=new Ve({vertexColors:!0,side:ge,shininess:24,specular:10205645});r.onBeforeCompile=f=>{f.uniforms.swimTime=i,f.vertexShader=`uniform float swimTime; attribute vec3 swim; varying float sparkle;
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
totalEmissiveRadiance+=diffuseColor.rgb*(.27+1.9*sparkle);`)};let o=[[-1.33,.07,.19],[-1.11,-.37,-.31],[-.96,.4,-.12],[-.71,-.02,.52],[-.52,-.5,.01],[-.29,.5,.33],[-.09,.16,-.52],[.21,-.26,.24],[.39,.36,-.16],[.72,-.39,-.38],[.83,.19,.51],[1.29,-.03,-.14]],a=new Bi(e,r,o.length),c=Math.imul(n+83,2654435761)>>>0,l=()=>(c=Math.imul(1664525,c)+1013904223>>>0)/4294967296,h=new Me;for(let f=0;f<o.length;f++){let[u,p,g]=o[f];h.position.set(u,(n%2?p:-p)+.09*(l()-.5),g+.066*(l()-.5)),h.rotation.set(.17*(l()-.5),.48*(l()-.5),.32*(l()-.5));let v=f===o.length-1?.426:.22+l()*.206;h.scale.set(v,v*(.84+.32*l()),v),h.updateMatrix(),a.setMatrixAt(f,h.matrix),s.push($l*l(),8.2+l()*3.2,1.35+l()*.63)}return e.setAttribute("swim",new hs(new Float32Array(s),3)),a.computeBoundingSphere(),a.boundingSphere.radius+=.15,t.add(a),{root:t,animate(f){i.value=f}}}var en=Math.PI*2,{sin:fe,cos:Le,pow:xr}=Math,Se=(n,t,e)=>new X(n,t,e),ti=n=>new At(n),Wi=(n,t,e)=>n.clone().lerp(t,e);function xd(n){let t=Math.imul(n+37,1597334677)>>>0;return(e=0,i=1)=>(t=Math.imul(1664525,t)+1013904223>>>0,e+(i-e)*(t/4294967296))}function Kl(){let n=[],t=[],e=[],i=[];function s(a,c,l=0,h=0,f=0){n.push(a.x,a.y,a.z),t.push(c.r,c.g,c.b),e.push(l,h,f)}function r(a,c,l,h){let f=n.length/3,u=l?a:a+1;for(let p=0;p<=c;p++)for(let g=0;g<u;g++)if(h(g/a,p/c,g,p),g<a&&p<c){let v=f+p*u+g,m=v+(l&&g===a-1?1-a:1);i.push(v,m,v+u,m,m+u,v+u)}}function o(a=!0){let c=new Qt;return c.setAttribute("position",new kt(n,3)),c.setAttribute("color",new kt(t,3)),c.setAttribute("detail",new kt(e,3)),c.setIndex(i),a&&c.computeVertexNormals(),c}return{point:s,grid:r,finish:o}}function Dh(n,t,e={},i=!1){let s=new be({fog:!0,transparent:!0,depthWrite:!1,side:ge,blending:i?hn:pi,uniforms:{...Bl.clone(Ct.fog),...e},vertexShader:`#include <fog_pars_vertex>
attribute vec3 color; attribute vec3 detail;
`+n,fragmentShader:`#include <fog_pars_fragment>
`+t});return s.forceSinglePass=!0,s}function _d(n){let t=Kl(),e=0;for(let[s,r,o,a]of n)e=Math.max(e,o),t.grid(1,1,!1,(c,l)=>t.point(s,r,(2*c-1)*o,(2*l-1)*o,a));let i=t.finish(!1);return i.computeBoundingSphere(),i.boundingSphere.radius+=e,new Kt(i,Dh(`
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
    }`,{},!0))}var e1=`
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
  }`,n1=`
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
  }`,i1=`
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
  }`,s1=`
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
  }`;function vd(n){let t=xd(n),e=new me,i=new me;e.add(i);let[s,r,o]=[[8100602,11991807,16757635],[8489966,14219007,16760208],[4620265,9043954,16767651],[10520301,16771327,16747928]][n%4].map(ti),a={value:0},c=Kl(),l=Kl(),h=t(.54,.63),f=t(0,en),u=t(2.05,2.7);c.grid(96,16,!1,(y,C)=>{let R=y*en,A=Le(12*R),w=C*1.74,_=.747*fe(w)*(.986+.018*A*C+.01*fe(R*4)*C),x=h*Le(w)-.071+.039*xr(C,4)*A;c.point(Se(_*Le(R),x,_*fe(R)),s,y,C,0)});let p=c.finish(),g=p.getAttribute("normal");for(let y=0;y<=16;y++){let C=y*97,R=Se().fromBufferAttribute(g,C).add(Se().fromBufferAttribute(g,C+96)).normalize();g.setXYZ(C,R.x,R.y,R.z),g.setXYZ(C+96,R.x,R.y,R.z)}for(let y=0;y<=96;y++)g.setXYZ(y,0,1,0);for(let y=0;y<18;y++){let C=y<5,R=en*(C?y/5:(y-5)/13)+t(-.1,.1),A=C?t(.085,.2):t(.46,.68),w=C?t(1.4,1.85):t(1.55,2.42),_=C?t(.085,.148):t(.006,.011),x=C?.2:.1;l.grid(C?4:1,C?43:29,!1,(E,L)=>{let N=Wi(y%3?o:r,y%2?r:s,Math.min(1,1.43*L));l.point(Se(R,x-L*w,A),N,E*2-1,L,_)})}let v=l.finish(!1);v.boundingBox=new vn(Se(-1.15,-2.5,-1),Se(1.15,.2,1)),v.boundingSphere=new Je(Se(0,0,0),2.79),p.boundingSphere=new Je(Se(0,0,0),.91);let m=new Kt(v,Dh(i1,s1,{clock:a})),d=new Kt(p,Dh(e1,n1,{clock:a,crown:{value:s},lace:{value:r},core:{value:o}})),T=_d([[Se(0,.08,0),s,1.14,.16],[Se(0,-.11,.04),o,.59,.21]]);T.geometry.boundingSphere=new Je(Se(0,0,0),1.25),i.add(m,d,T);function b(y){let C=a.value=y*u+f;i.rotation.z=.09*fe(.48*C)+.048*fe(.29*C),i.rotation.y=.12*fe(.35*C),i.position.y=.042*Le(C-.54)}return b(0),{root:e,animate:b}}function r1(n){let t=new Ve({vertexColors:!0,side:ge,specular:2307161,shininess:28});return t.onBeforeCompile=e=>{e.uniforms.tide=n,e.vertexShader=`uniform float tide; attribute vec3 detail; varying float lightness;
`+e.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase=tide-1.84*position.y+detail.y;
        transformed.xz+=detail.x*vec2(sin(phase),.45*cos(phase*1.24));
        lightness=detail.z+.085*max(0.,sin(9.*position.x+2.*position.z+1.4*tide)
                     +sin(13.*position.z+3.*position.y-tide)-1.25);
      `),e.fragmentShader=`varying float lightness;
`+e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=lightness*diffuseColor.rgb;`)},t}function Uh(n){let t=new me,e=xd(n),i=Kl(),s=[],r=e(0,en),o=n%2?1:-1,a=[13449813,16744790,16755826,16770484].map(ti),c=[9315434,16012428,16750755,16769217].map(ti),l=[3545736,8534712,14849535,16770303].map(ti),h=[536676,555401,4380064,16056224].map(ti),f=ti(16758600),u=(w,_,x)=>Se(o*w,_,x);function p(w,_,x){i.grid(4,2,!0,(E,L)=>{let N=en*E,G=_*fe(Math.PI*L),V=w.clone().add(Se(Le(N)*G,-1.32*_*Le(Math.PI*L),-fe(N)*G));i.point(V,Wi(x[1],x[3],L),0,0,.74*L)})}function g(w,_,x,E){let N=e(0,1),G=[],V=ti(1056841),O=ti(3309722),W=ti(5260676);for(let k=0;k<8;k++){let z=(k+e(-.17,.17))*en/8+N,H=_*Le(z)*e(.83,1.13),j=E*fe(z)*e(.83,1.13);G.push([Se(w.x+H,w.y,w.z+j),Se(w.x+H*e(.76,1.02),w.y+x*e(.36,.68),w.z+j),Se(w.x+H*e(.46,.74),w.y+x*e(.76,.98),w.z+j*.64),Se(w.x+_*.08,w.y+x,w.z)])}for(let k=0;k<8;k++){let z=Wi(O,W,e(.12,.92)).multiplyScalar(e(.6,1.17)),H=G[k],j=G[(k+1)%8];for(let $=0;$<3;$++)i.grid(1,1,!1,(q,U)=>i.point((q?H:j)[$+U],Wi(V,z,xr(($+U)/3,2.25)),0,0,.05));i.grid(1,1,!1,($,q)=>i.point(q?w:($?j:H)[0],V))}}g(u(-.13,0,-.09),1.32,.55,.81),g(u(.55,.05,-.26),.71,.65,.52),g(u(-.68,.03,-.08),.62,.58,.59);for(let w=0;w<9;w++){let _=(w-4)*.316;g(u(_,0,.66-.32*_*_),e(.23,.4),e(.16,.35),e(.26,.43))}function v(w,_,x,E,L){let N=w.length-1,G,V;i.grid(E,N,!0,(O,W,k,z)=>{if(!k){let q=w[Math.min(z+1,N)].clone().sub(w[Math.max(0,z-1)]).normalize();G=q.clone().cross(Se(0,0,1)).normalize(),V=q.cross(G)}let H=_[z],j=w[z].clone().addScaledVector(G,Le(en*O)*H).addScaledVector(V,fe(en*O)*H),$=x[z].clone().multiplyScalar(k%2?.94:1.055);i.point(j,$,0,0,L*W*W)})}function m(w,_,x,E){let L=E?7:4;function N(G,V,O,W,k,z){let H=z===0?10:z===1?5:3,j=[G],$=[k],q=[x[z?1:0]],U=e(0,en);for(let lt=1;lt<=H;lt++){let at=lt/H,xt=V*(1.2-.67*at)+.28*fe(6*at+U)+e(-.17,.17),yt=j[lt-1].clone().addScaledVector(Se(o*fe(xt),Le(xt),O+e(-.16,.16)),W/H);j.push(yt),$.push(k*(1-.84*at)*e(.84,1.13)+_*.0058);let it=Wi(x[0],x[1],Math.min(1,z+1.55*at));q.push(it.lerp(x[2],.1+.52*at*at+.15*z))}if(j.push(j[H].clone().addScaledVector(Se(.13*fe(V),1,0),.013*_)),$.push(.001),q.push(x[3]),v(j,$,q,z?4:6,.51),(z===0||z===1||fe(24*G.y+3*V)>0)&&p(j[H],_*(z?.014:.019),x),z===2||!E&&z===1)return;let tt=e()>.5?1:-1;for(let lt=z?2:3;lt<H;lt+=2)tt=-tt,N(j[lt],V*.67+tt*e(.56,1.12),O+e(-.34,.34),W*(1-lt/H)*e(.63,.95)+_*.09,$[lt]*.67,z+1),z===1&&lt===2&&e()<.76&&N(j[lt+1],V*.56-tt*e(.45,.9),O+e(-.3,.3),_*e(.105,.24),$[lt]*.5,2)}for(let G=0;G<L;G++){let V=G/(L-1)*2-1;N(w.clone().add(u(.067*V,0,e(-.085,.085))),V*1.03+e(-.115,.115),e(-.13,.14),_*(1.82-.56*Math.abs(V))*e(.94,1.09),.049*_,0)}}m(u(-.25,.36,.16),e(.96,1.04),n%3===0?c:a,!0),m(u(.78,.26,.36),.5,n%3===0?a:c,!1),s.push([u(-.28,.62,.43),a[1],.63,.27]);function d(w,_,x,E,L){let N=e(0,en),G=e(-.58,.58),V=Math.min(_*.23,e(.18,.28)),O=e(5.3,8.7);i.grid(4,_>.65?17:7,!1,(W,k)=>{let z=2*W-1,H=G+fe(k*6+N)*1.14,j=E*xr(Math.max(0,fe(k*Math.PI)),.59)*(1+.13*Le(k*17+N)),$=w.clone().add(u(x*k+V*k*fe(O*k+N)+j*z*Le(H),_*k-.022*_*z*z*fe(16*k+N),j*(z*fe(H)+z*z*.42)+.055*fe(4*k+N))),q=Wi(L[0],L[1],Math.min(1,1.55*k));q.lerp(L[2],.54*k*k+.27*(z===0?1:0)).lerp(L[3],.41*xr(k,6)+.13*k*(z===1?1:0)),z<0&&q.multiplyScalar(.76),_>.65&&z===0&&q.lerp(L[3],.18*k),i.point($,q,.097*k*k*_,N*.21,.17*k)})}for(let w=0;w<9;w++){let _=(w-4)/4;d(u(.63+_*.24,.31,-.32+e(-.13,.12)),2.06-.75*Math.abs(_)+e(-.12,.1),.57*_+e(-.16,.14),e(.072,.138),h)}for(let w=0;w<7;w++){let _=(w-3)/3;d(u(-.97+_*.13,.22,-.12),e(.7,1.35),.32*_-.06,e(.061,.11),h)}function T(w,_,x,E,L){let N=u(x,1,.22).normalize(),G=[0,.43,.76,.95,1,1.013,.99,.93,.81,.67],V=[.59,.68,.8,.97,1,.92,.81,.72,.64,.48].map(k=>k*E),O=G.map(k=>w.clone().addScaledVector(N,k*_)),W=[0,1,1,2,3,3,2,1,0,0].map(k=>L[k]);i.grid(12,G.length-1,!0,(k,z,H,j)=>{let $=N.clone().cross(Se(0,0,1)).normalize(),q=N.clone().cross($),U=en*k,tt=V[j]*(1+.047*Le(U*3)),lt=O[j].clone().addScaledVector($,Le(U)*tt).addScaledVector(q,fe(U)*tt);lt.y+=fe(4*U+j*.13)*.012,i.point(lt,W[j].clone().multiplyScalar(H%2?.89:1),0,0,j===4||j===5?.61:.12)})}let b=n%3===2?l:h;T(u(.25,.25,.5),.66,.18,.148,b),T(u(.25,.26,.54),.53,-.31,.11,b),T(u(.57,.28,.57),.4,.38,.117,b),T(u(.45,.19,.65),.38,.13,.089,b);function y(w,_,x){let E=u(e(-.35,.35),.72,1).normalize(),L=Se(0,1,0).cross(E).normalize(),N=E.clone().cross(L);for(let V=0;V<2;V++){let O=V?7:11;for(let W=0;W<O;W++){let k=en*((W+.43*V)/O)+e(-.085,.085),z=_*e(.91,1.12),H=L.clone().multiplyScalar(Le(k)).addScaledVector(N,fe(k)),j=E.clone().cross(H);i.grid(4,5,!1,($,q)=>{let U=2*$-1,tt=z*(V?.205:.23)*xr(Math.max(0,fe(q*2.48)),.59),lt=w.clone().addScaledVector(H,z*(.085+(q-.06*U*U)*(V?.49:.92))).addScaledVector(j,tt*U).addScaledVector(E,_*(q*(V?.83:.48)+.16*q*q+.042*U*U)),at=Wi(x[0],x[2],q*.61+.09*j.y).lerp(x[3],.36*xr(q,4));i.point(lt,at,.024*q*q,k,.22*q)})}}let G=w.clone().addScaledVector(E,_*.47);i.grid(10,5,!0,(V,O)=>{let W=en*V,k=G.clone().addScaledVector(E,-_*.24*Le(Math.PI*O)).addScaledVector(L,_*.23*fe(Math.PI*O)*Le(W)).addScaledVector(N,_*.23*fe(Math.PI*O)*fe(W));i.point(k,Wi(ti(14636288),f,O),0,0,.45)}),s.push([G.clone().addScaledVector(E,_*.44),f,_*1.57,.31])}y(u(-.5,.44,.71),.296,l),y(u(-.96,.28,.55),.172,n%2?c:l),y(u(.93,.22,.59),.211,l);for(let w=0;w<15;w++){let _=w/14,x=en*_;d(u(-.12+.12*Le(x),.17,.78+.1*fe(x)),e(.16,.44),.23*Le(x),.058,l)}let C={value:r},R=new Kt(i.finish(),r1(C)),A=_d(s);return R.scale.x=A.scale.x=.935,t.add(R,A),{root:t,animate(w){C.value=r+w*1.38}}}var{sin:Jt,cos:Zt,PI:Ne,sqrt:bd,max:Sd,min:yd}=Math,wi=2*Ne,Co=16774845,Nh=16759864,Ro=16777206,nn=(n,t,e)=>new At(n).lerp(new At(t),Math.max(0,Math.min(1,e))),ws=(n,t)=>Array.from({length:n},(e,i)=>t(i*wi/n,i)),wd=(...n)=>new X(...n);function Md(n){let t=[],e=[],i=[];function s(A,w,_,x){let E=t.length/3,L=_?A:A+1;for(let N=0;N<=w;N++)for(let G=0;G<L;G++){let[V,O,W,k]=x(G/A,N/w,G,N),z=k.isColor?k:new At(k);if(t.push(V,O,W),e.push(z.r,z.g,z.b),N===w||G===A)continue;let H=E+N*L+G,j=_&&G===A-1?H+1-A:H+1;i.push(H,j,H+L,j,j+L,H+L)}}function r(A,w,_,x,E,L,N,G=8,V=5){s(G,V,!0,(O,W)=>{let k=wi*O,z=Jt(Ne*W);return[A+x*z*Zt(k),w-E*Zt(Ne*W),_-L*z*Jt(k),N]})}function o(A,w,_,x=8){let E=new Mn(A.map(G=>wd(...G))),L=new gi(E,x,w,5,!1),N=L.attributes.position;s(5,x,!0,(G,V,O,W)=>{let k=W*6+O;return[N.getX(k),N.getY(k),N.getZ(k),_]}),L.dispose()}function a(A,w,_,x=3){s(A.length,x,!0,(E,L,N)=>{let[G,V]=A[N];return _(w[0]+L*(G-w[0]),w[1]+L*(V-w[1]),L,N)})}function c(A,w,_,x,E=0,L=Ro){let N=ws(8,(G,V)=>{let O=V%2?.23:1;return[.74*O*x*Zt(G+E),O*x*Jt(G+E)]});a(N,[0,0],(G,V,O)=>[A+G,w+V,_+.018*(1-O),L],1)}function l(A){return[Jt(A)**3,(13*Zt(A)-5*Zt(2*A)-2*Zt(3*A)-Zt(4*A))/16+.12]}function h(A,w,_,x,E,L,N,G){let V=ws(12,O=>[E*Jt(O),L*(1-Zt(O))*.5]);a(V,[0,L*.44],(O,W,k)=>[A+O*Zt(x)-W*Jt(x),w+W*Zt(x)+O*Jt(x),_+.1*L*(1-k*k),nn(N,G,W/L*.88+.12*O/E)],2)}function f(){let A=[[0,1.04],[.17,.7],[.28,.76],[.23,.29],[.44,.47],[.47,.35],[.82,.55],[.73,.23],[.9,.23],[.62,-.01],[.96,-.045],[.86,-.17],[1,-.24],[.52,-.4],[.64,-.57],[.15,-.5],[0,-.58]];A.push(...A.slice(1,-1).reverse().map(([w,_])=>[-w,_])),a(A,[0,-.31],(w,_,x,E)=>{let L=nn(11673127,16735507,.5+.58*_+.17*w);return L.lerp(new At(16764725),x*x*(.48+.26*_+.18*Jt(E*2))),[w,_,.095*(1-x*x)+.12*w*w+.025*x*Zt(3*E),L]}),o([[-.19,-1,.04],[0,-.49,.104],[.015,.21,.135],[0,.91,.06]],.021,16760912);for(let w of[-1,1])o([[0,-.34,.13],[w*.35,.015,.134],[w*.76,.48,.121]],.016,16761687),o([[0,-.34,.127],[w*.39,-.23,.14],[w*.87,-.21,.127]],.014,16759117)}function u(){let A=ws(10,(w,_)=>{let x=_%2?.53:1;return[x*Jt(w),x*Zt(w)]});for(let w of[-1,1])a(A,[0,0],(_,x,E,L)=>{let N=nn(16746772,16775329,.65+.47*x-.21*_);return[_,x,w*(.34*(1-E)+.08*Jt(Ne*E)*(L%2?-.26:1)),N.multiplyScalar(L%2?.77:1.12)]},3);c(-.25,.3,.275,.19,-.12),r(-.1,.49,.23,.042,.042,.038,Ro)}function p(){let A=_=>-.285+.54*_*_+.09*_,w=[[.26,.58],[.44,.72],[.62,.34],[.85,.61]];for(let _ of[-1,1]){let x=w.map(([L,N])=>[L+.05*_,N]),E=[0,.1,.3,.5,.7,.89,1];for(let[L]of x)E.push(L-.019,L,L+.025);E.sort((L,N)=>L-N),s(3,E.length-1,!1,(L,N,G,V)=>{let O=E[V],W=x.find($=>$[0]===O),k=L*(W?W[1]:1)*Math.pow(Jt(Ne*O),.6),z=A(O)+k*_*(_>0?.35:.49),H=-.71+O*1.77+k*(.22+.24*O),j=nn(_>0?7445986:13549567,Ro,.34+.57*L+.11*O);return[z,H,.065*k*k-.04*O*O,j]})}o([[-.28,-1.09,0],[-.285,-.71,.012],[-.21,-.16,.03],[.017,.47,.023],[.339,1.06,-.02]],.026,16768133,15)}function g(){let A=ws(24,w=>[.62*Jt(w)*(1+.3*Zt(w)),.9*Zt(w)-.16*Math.pow(Sd(0,Zt(w)),14)]);a(A,[0,-.55],(w,_,x)=>{let E=nn(1260733,4249343,.62+.54*_);return E.lerp(new At(14809087),x*x*x*.51),[w,_,.71*w*w+.18*_*_+.055*Jt(6*w),E]},5),o([[0,-.78,.14],[.01,-.13,.03],[.09,.43,.074]],.022,10280959),r(-.28,.39,.095,.084,.084,.079,12385023),r(-.3,.41,.178,.032,.032,.024,Ro)}function v(){for(let A=0;A<6;A++){let w=A*Ne/3,_=(L,N)=>[L*Zt(w)-N*Jt(w),L*Jt(w)+N*Zt(w),0];o([_(0,0),_(0,.99)],.044,14876671,2);for(let L of[-1,1])o([_(0,.49),_(.235*L,.744)],.037,12122879,2),o([_(0,.27),_(.16*L,.36)],.032,Ro,2);let[x,E]=_(0,.98);r(x,E,0,.074,.074,.074,13302271,6,3),o([_(0,.35),_(.303,.175)],.021,9034751,2)}r(0,0,0,.209,.209,.122,7522815,6,3),c(0,0,.135,.174)}function m(){o([[.018,-.012,-.06],[.14,-.68,-.134],[.35,-1,-.13],[.44,-.98,-.12]],.033,5484629);for(let A=0;A<4;A++){let w=(A+.5)*Ne/2,_=ws(24,l);a(_,[0,.23],(x,E,L)=>{let N=.43*x,G=.48+.459*E,V=A===0?nn(13662999,16769104,G):nn(358215,11069764,G+.15*x);return[N*Zt(w)-G*Jt(w),.1+N*Jt(w)+G*Zt(w),.18*(1-L*L)+.1*N*N,V]},4),o([[0,.1,.039],[-.38*Jt(w),.1+.38*Zt(w),.191],[-.688*Jt(w),.1+.688*Zt(w),.169]],.018,16774310)}r(0,.1,.1,.104,.104,.074,16768359),c(-.51,.64,.18,.117)}function d(){let A=ws(36,l);for(let w of[1,-1])s(36,7,!0,(_,x,E)=>{let L=Jt(x*Ne/2),N=A[E][0]*L,G=A[E][1]*L,V=nn(14093921,16746682,.52+.4*G-.26*N);return[N,.21+.914*G,w*.503*Zt(x*Ne/2),V]});c(-.53,.547,.416,.147,-.32),o([[-.72,.56,.306],[-.65,.7,.318],[-.5,.78,.325]],.037,16772572),o([[0,-.63,0],[.085,-.94,0],[-.035,-1.27,.042],[.061,-1.57,0]],.014,Co,12),a([[0,-.57],[.117,-.85],[-.13,-.82]],[0,-.76],(w,_)=>[w,_,.042,16459894],1),r(0,-.676,.016,.081,.053,.044,Nh)}function T(){o([[.04,1,0],[-.09,.46,0],[.035,.02,0],[-.045,-.51,0],[.021,-.94,0]],.017,5412461),h(0,.77,0,1.34,.124,.55,1143127,10088877),h(.016,.81,0,-1.68,.13,.44,3633256,9825670);for(let A=0;A<10;A++){let w=A%2?1:-1,_=.985-A*.054,x=w*(.24-.022*A),E=.65-.168*A,L=.028*A,N=nn(13470463,5712832,A/11);o([[0,E+.094,L-.02],[x,E,L]],.012,12095714,2),h(x,E,L,2.42,.145*_,.52*_,N,15382015),h(x,E,L,-2.42,.145*_,.52*_,N,12358911),h(x,E-.046,L+.069,Ne,.16*_,.39*_,7422155,14862591),r(x,E-.068,L+.095,.079*_,.052*_,.037,Co,6,3)}}function b(){s(20,14,!0,(w,_)=>{let x=w*wi,E=Jt(Ne*_),L=-Zt(Ne*_),N=nn(9768999,16726571,.38+.47*L+.19*Jt(x*6));return[.788*E*Zt(x),.788*L-.17,-.788*E*Jt(x),N]});for(let w of[-1,1])s(32,2,!0,(_,x)=>{let E=_*wi,L=w*(.17+.068*Zt(8*E)+.078*x),N=bd(.807**2-L*L);return[Zt(E)*N,L-.17,-Jt(E)*N,nn(Nh,Co,x)]});for(let w of[0,.82,-.82])c(.805*Jt(w),-.17,.818*Zt(w),.132,0,Co);s(16,1,!0,(w,_)=>[.185*Zt(w*wi),.567+.16*_,-.185*Jt(w*wi),nn(10511895,16772230,_)]),o(ws(13,w=>[.126*Zt(w),.861+.154*Jt(w),0]).concat([[.126,.861,0]]),.027,Nh,16),c(-.427,.261,.523,.124,.34)}function y(){let A=w=>.71*Jt(w*Ne)*(.61+.78*w);s(20,14,!0,(w,_)=>{let x=w*wi,E=A(_),L=-Zt(_*Ne),N=nn(13174321,16734033,_*.73-.16*Zt(x));return[E*Zt(x),.85*L-.11,-E*Jt(x),N]});for(let w=0;w<5;w++){let _=.23+.126*w,x=-.11-.85*Zt(_*Ne),E=A(_),L=[6,8,10,11,10][w];for(let N=0;N<L;N++){let G=(N+.5*(w%2))*wi/L;r(E*Zt(G),x,-E*Jt(G),.036,.063,.036,16767605,5,3)}}o([[0,.6,0],[.032,.884,0],[.18,1,0]],.054,5541425);for(let w=0;w<7;w++){let _=wi*w/7;s(2,5,!1,(x,E)=>{let L=(2*x-1)*.193*Jt(Ne*E),N=.736*E;return[L*Zt(_)+N*Jt(_),.807-.375*E*E+.055*Jt(Ne*E),N*Zt(_)-L*Jt(_),nn(2651676,11527754,E)]})}c(-.43,.294,.575,.142,.29)}let C=[null,f,u,null,p,g,v,m,d,T,b,y][n];C?C():c(0,0,0,1,0,Co);let R=new Qt;return R.setAttribute("position",new kt(t,3)),R.setAttribute("color",new kt(e,3)),R.setIndex(i),R.computeVertexNormals(),R}function Td(n){let t=new me;if(n===0||n===3)return{root:t,animate(){}};let e=[0,7,8,0,6,9,10,6,5,5,5,6][n],i=[0,.101,.093,0,.12,.101,.081,.096,.104,.133,.103,.096][n],s=[1,4,5,6].includes(n),r=n===8,o=[2,8,10,11].includes(n)?39:22,a=new Bi(Md(n),new Ve({vertexColors:!0,side:ge,transparent:!0,opacity:.98,alphaTest:.001,specular:o===39?11833440:3164266,shininess:o,fog:!1}),e);a.material.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=.26*diffuseColor.rgb;`)};let c=new Bi(Md(-1),new yn({vertexColors:!0,side:ge,transparent:!0,opacity:.84,depthWrite:!1,fog:!1}),9);for(let p of[a,c])p.material.forceSinglePass=!0,p.material.depthWrite=!1,p.instanceMatrix.setUsage(oh),p.boundingSphere=new Je(wd(0,0,0),1.56),t.add(p);let l=[0,[16764524,16751749],[16764806,16775898],0,[11852799,15325946],[7532031,12430335],[11594751,15265278],[11467519,16052126],[16768238,16756211],[15977215,11327231],[16767129,16759244],[16758741,16771492]][n],h=[];for(let p of[a,c]){let g=p===c;for(let v=0;v<p.count;v++){let m=(v+n)%2?1:-1,d=2.39996*v+.823*n+(g?3.46:0),T=(Math.floor(v/2)+(v%2?.36:.62))/Math.ceil((p.count-v%2)/2),b=g?.65:.605,y=.345*Jt(d*1.82);h.push({mesh:p,i:v,phase:d,light:g,sign:m,lane:T,x:m*(.795+.112*Zt(d*1.43)-.29*y+(g?.042*Jt(d):0)),y:b*(1-2*T),z:y,size:g?.024+.008*Zt(d):i*(.72+.15*Zt(v*2.09+.34*n)),speed:.74+.16*Zt(d*1.66)}),p.setColorAt(v,new At(v%3===0?16777215:l[v%2]).multiplyScalar(g?1.25:1.14))}}let f=new Me;function u(p){let g=p,v=Math.abs(t.scale.x)||1,m=Math.abs(t.scale.y)||1,d=Math.abs(t.scale.z)||1,T=m*yd(1,bd(v/m));for(let b of h){let{mesh:y,i:C,phase:R,light:A,lane:w,size:_,speed:x,sign:E}=b,L=g*x+R,N=b.y+.072*Jt(L*.74),G=_;if(!A&&(s||r)){let z=(w+g*(r?.083:n===6?.108:.094))%1;N=(1-2*z)*.69*(r?-1:1);let H=yd(1,z*10,(1-z)*10);G*=Sd(.001,H*H*(3-2*H))}A&&(G*=.63+.37*Jt(2.25*L)),n===2&&!A&&(G*=.96+.085*Jt(2.06*L));let V=A?.17:n===9?.24:n===8||n===10?.2:.48,O=A?.18:s?.55:n===7?.47:.17,W=V*Jt(L+.35)+E*.16;!A&&(n===6||n===2)&&(W+=E*L*(n===6?.61:.29)),!A&&(n===1||n===5||n===7)&&(W+=R),f.rotation.set(.38*O*Zt(L*1.34),O*Jt(L*1.26),W),f.position.set(b.x+.044*Jt(L*1.21),N,b.z+.061*Zt(.67*L)),f.scale.setScalar(G),f.updateMatrix();let k=f.matrix.elements;for(let z=0;z<12;z+=4)k[z]*=T/v,k[z+1]*=T/m,k[z+2]*=T/d;y.setMatrixAt(C,f.matrix)}a.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0}return u(0),{root:t,animate:u}}var ei=16760922,_r=16770980,Ti=16776170,Ed=11009023,Po=Math.PI*2,Ad=["shell","cocoa-paw","star","flukes","sword","heart","snowflake","clover","rose-paw","violet","gingerbread","strawberry"];function sn(...n){let t=new Oi;t.moveTo(...n[0]);for(let e of n.slice(1))e.length===6?t.bezierCurveTo(...e):e.length===4?t.quadraticCurveTo(...e):t.lineTo(...e);return t.closePath(),t}function o1(n){return sn([0,.62*n],[-.48*n,1.32*n,-1.22*n,.73*n,-.89*n,0],[-.74*n,-.33*n,-.24*n,-.73*n,0,-.9*n],[.24*n,-.73*n,.74*n,-.33*n,.89*n,0],[1.22*n,.73*n,.48*n,1.32*n,0,.62*n])}function Cd(n){(!Number.isInteger(n)||!Ad[n])&&(n=0);let t=[],e=[],i=[],s=[],r=new X,o=new X,a=new At,c=new At(16774606);function l(z,H,j=0,$=0,q=0,U=0){U&&z.rotateZ(U);let{position:tt,normal:lt}=z.attributes,at=t.length/3,xt=H===ei||H===_r,yt=Array.isArray(H),it=new At(yt?H[0]:H),ht=yt?new At(H[1]):null;z.computeBoundingBox();let gt=z.boundingBox,ut=Math.max(.01,gt.max.y-gt.min.y),M=Math.max(.01,gt.max.x-gt.min.x),K=yt&&z.type==="ExtrudeGeometry";for(let D=0;D<tt.count;D++){r.fromBufferAttribute(tt,D),o.fromBufferAttribute(lt,D);let F=(r.y-gt.min.y)/ut;if(a.copy(it),yt){if(a.lerp(ht,1-F).multiplyScalar(1.34),K&&o.z>0){let rt=(r.x-gt.min.x)/M;o.x+=(rt-.5)*.59*o.z,o.y+=(F-.5)*.68*o.z,o.normalize()}}else xt||a.multiplyScalar(1.44);if(xt){let rt=.5+.5*Math.cos(o.x*5.3+o.y*4.2+(r.x+j)*.047);a.lerp(c,.47*rt**5),a.multiplyScalar(1.34+.21*F+.14*o.z)}t.push(r.x+j,r.y+$,r.z+q),e.push(o.x,o.y,o.z),i.push(a.r,a.g,a.b)}let B=z.getIndex();if(B)for(let D of B.array)s.push(at+D);else for(let D=0;D<tt.count;D++)s.push(at+D);z.dispose()}function h(z,H,j,$,q,U,tt=0,lt=0,at=0){let xt=q<.4,yt=xt?4:Math.min(11,Math.max(5,Math.round(78/z.curves.length))),it=new ao(z,{steps:1,depth:$,curveSegments:yt,bevelEnabled:!0,bevelSize:q,bevelThickness:U,bevelSegments:xt?1:3});l(it,H,tt,lt,j,at)}function f(z,H,j=0,$=0,q=0,U=4,tt=0){h(z,ei,tt-4,6,U,2.6,j,$,q),h(z,H,tt+3,.9,U*.34,2.75,j,$,q)}function u(z,H,j,$,q,U,tt,lt=0){let at=Math.max($,q)>7?18:10;l(new Yn(1,at,at/2+1).scale($,q,U),tt,z,H,j,lt)}function p(z,H,j,$,q,U,tt,lt=0){u(z,H,j,$+1.6,q+1.6,U*.68,ei,lt),u(z,H,j+1.7,$,q,U,tt,lt)}function g(z,H,j,$){let q=new Mn(z.map(([U,tt])=>new X(U,tt,H)));l(new gi(q,z.length*3,j,6,!1),$)}function v(z,H,j,$){let q=$,U=q*.18,tt=sn([0,q],[U,U,.81*q,0],[U,-U,0,-q],[-U,-U,-.81*q,0],[-U,U,0,q]);h(tt,Ti,j,.4,.2,.4,z,H)}function m(z,H,j,$=4,q=-.5){u(z,H,j,$*.42,$,.68,Ti,q)}function d(z,H){u(z,H-1,.4,5,4,4,ei),l(new co(6.4,2.25,8,24),ei,z,H+6.4,.2)}function T(){let z=sn([0,35],[8,41,15,39,19,33],[30,35,35,30,36,23],[45,23,50,14,47,6],[55,-1,48,-11,43,-14],[31,-22,21,-25,12,-34],[8,-40,-8,-40,-12,-34],[-21,-25,-31,-22,-43,-14],[-48,-11,-55,-1,-47,6],[-50,14,-45,23,-36,23],[-35,30,-30,35,-19,33],[-15,39,-8,41,0,35]);f(z,[16767935,15813749]);for(let H=-3;H<=3;H++){let j=H*.31,$=31-Math.abs(H)*2.1,q=32*Math.sin(j),U=32*Math.cos(j)-24;u(q,U,6.2,7.9,$,3.8,[H%2===0?16759742:16772823,15557002],-j)}for(let H of[-1,1])for(let j=0;j<3;j++){let $=H*(j+.5)*.332;g([[H*2,-26],[24*Math.sin($),24*Math.cos($)-26],[58*Math.sin($),58*Math.cos($)-26]],8.8,.85,_r),u(58*Math.sin($),58*Math.cos($)-26,8.8,1.35,1.35,1.4,_r)}p(0,-19,8,11,11,9,[16777203,16760202]),m(-4,-15,17.4,2.7),d(0,36)}function b(z){let H=sn([0,28],[-7,42,-26,40,-27,21],[-47,29,-55,-3,-35,-10],[-47,-34,-27,-43,-13,-40],[0,-35,0,-35,13,-40],[27,-43,47,-34,35,-10],[55,-3,47,29,27,21],[26,40,7,42,0,28]);f(H,[16775649,16768954]);let j=z?[16752319,15411825]:[13138498,7747112];for(let q of[-1,1])p(q*33,5,7.4,8.7,12,4.6,j,-q*.45),p(q*12,19,7.4,10.3,13.6,5,j,-q*.17),m(q*12-2.5,24,13.7,2.35);let $=sn([0,3],[-11,3,-14,-7,-22,-13],[-35,-25,-22,-37,-9,-32],[-2,-29,2,-29,9,-32],[22,-37,35,-25,22,-13],[14,-7,11,3,0,3]);h($,ei,6,2,2,1.3),h($,j,8,1.3,.6,2.7),m(-10,-9,12.1,3.3),v(14,-20,12.1,4.2),d(0,30)}function y(){let z=[];for(let q=0;q<10;q++){let U=q*Po/10,tt=q%2===0?51:23.8;z.push(new St(tt*Math.sin(U),tt*Math.cos(U)))}let H=new Oi,j=(q,U)=>z[q].clone().lerp(z[(q+U+10)%10],q%2===0?.28:.13),$=j(0,-1);H.moveTo($.x,$.y);for(let q=0;q<z.length;q++){let U=j(q,1),tt=j((q+1)%10,-1);H.quadraticCurveTo(z[q].x,z[q].y,U.x,U.y),H.lineTo(tt.x,tt.y)}f(H,[16775307,16747779],0,0,0,4.8),v(-9,7,6.9,10),m(2,19,7.3,3),u(16,-12,6.9,3.2,3.2,1.6,16772742),d(0,45)}function C(){let z=sn([0,3],[-14,26,-36,26,-51,29],[-47,7,-31,-8,-12,-11],[-7,-22,-11,-33,-14,-39],[0,-46,14,-41,18,-32],[11,-24,8,-18,11,-10],[34,-7,47,8,51,29],[33,25,15,27,0,3]);f(z,[7602167,34526]);for(let H of[-1,1])g([[H*4,-5],[H*18,6],[H*37,15]],6.9,1.6,Ed),u(H*31,6,7,5,1.7,1.1,Ti,H*.58);g([[-10,-33],[0,-34],[13,-29]],7.1,1.6,_r),v(1,-19,6.8,6.8),d(0,4)}function R(){let H=(U,tt)=>[U*Math.cos(-.37)-tt*Math.sin(-.37),U*Math.sin(-.37)+tt*Math.cos(-.37)],j=sn([-6,-11],[6,-11],[6,-46],[-6,-46]);f(j,[8801960,4535180],0,0,-.37,3);for(let U of[-25,-33,-41])g([H(-7,U-1),H(7,U+1)],7,1.3,_r);let $=sn([0,54],[13,37],[11,-13],[-11,-13],[-13,37]);f($,[15204351,6930423],0,0,-.37,3.7),h(sn([0,53],[12,37],[10,-13],[0,-13]),[8314111,3370186],6.65,.4,.1,.15,0,0,-.37),g([H(0,51),H(0,-8)],7.3,.85,Ti);let q=sn([-29,-8],[-16,-13,-8,-8,0,-8],[8,-8,16,-13,29,-8],[34,-16,23,-23,0,-20],[-23,-23,-34,-16,-29,-8]);h(q,ei,5,2.8,3.5,3,0,0,-.37),p(...H(0,-13),10,9,9,5,[16747923,14293338]),p(...H(0,-50),3.3,8,8,5,[16767117,15619922]),m(...H(-3,-10),16.3,2),d(...H(0,54))}function A(){f(o1(47),[5629695,1528036],0,0,0,4.6),g([[-32,17],[-26,26],[-18,28]],6.8,2,Ed),m(-32,17,7.5,4,-.37),m(-18,28,7.5,3.3,-1.32),v(19,6,6.8,9),v(28,16,6.8,3.6),u(12,-6,7,1.6,1.6,1,Ti),d(0,32)}function w(){let z=new Oi;for(let H=0;H<6;H++){let j=H*Po/6;[[-4,8],[-4,22],[-13,30],[-10,34],[-4,30],[-4,39],[-6,43],[0,50],[6,43],[4,39],[4,30],[10,34],[13,30],[4,22],[4,8]].forEach(([q,U],tt)=>{let lt=[q*Math.cos(j)+U*Math.sin(j),-q*Math.sin(j)+U*Math.cos(j)];!tt&&!H?z.moveTo(...lt):z.lineTo(...lt)})}z.closePath(),f(z,[15269887,6873087],0,0,0,2.5);for(let H=0;H<6;H++){let j=H*Po/6;u(43*Math.sin(j),43*Math.cos(j),7,2.55,3,1.35,Ti,j)}p(0,0,7,11,11,4.8,[9170943,1216479]),v(0,0,13.4,6.5),d(0,50)}function _(){g([[0,4],[2,-19],[6,-40],[13,-51]],-1,5.3,ei),g([[0,4],[2,-19],[6,-40],[13,-51]],2,3.1,2534759),u(13,-51,-1,5.3,5.3,5.3,ei);for(let z=0;z<4;z++){let H=(z+.5)*Po/4,j=Math.cos(H),$=Math.sin(H),q=sn([0,-21],[-18,-9,-23,8,-17,16],[-11,23,-3,18,0,13],[3,18,11,23,17,16],[23,8,18,-9,0,-21]);f(q,[9828243,438141],-$*23,j*23,H,3.2,z%2*.15),u(-$*20,j*20,6.9,1.2,8,.9,13696916,H),m(-$*37-9*j,j*37-9*$,6.9,3.6,H-.63)}p(0,0,7,6,6,4,[16775103,15182402]),d(0,36)}function x(){for(let z=0;z<5;z++){let H=z*Po/5,j=Math.sin(H),$=Math.cos(H);p(25*j,25*$,0,19.3,24.1,9.6,[15316479,8798437],-H);let q=32*j-6*$,U=32*$+6*j;m(q,U,10.65,3.5,-H-.5)}p(0,0,8,14,14,6,[16775313,16747037]),m(-4,6,14.8,3.5,-.5),d(0,49)}function E(){let z=sn([0,47],[-21,48,-28,26,-16,14],[-22,14,-28,18,-36,15],[-47,9,-43,-4,-34,-7],[-25,-10,-20,-6,-17,-10],[-17,-16,-30,-25,-28,-35],[-27,-47,-15,-49,-8,-42],[-4,-38,-3,-32,0,-29],[3,-32,4,-38,8,-42],[15,-49,27,-47,28,-35],[30,-25,17,-16,17,-10],[20,-6,25,-10,34,-7],[43,-4,47,9,36,15],[28,18,22,14,16,14],[28,26,21,48,0,47]);f(z,[14914374,11821096]);for(let H of[-1,1])u(H*8,30,7,2.65,3.35,1.8,4727070),u(H*13,24,7,3.45,2.15,1.1,16742546),g([[H*29,15],[H*32,10],[H*28,4],[H*32,-1],[H*29,-7]],7,1.9,Ti),g([[H*6,-37],[H*12,-34],[H*15,-30],[H*21,-30],[H*26,-27]],7,2,Ti);g([[-6,24],[0,21],[6,24]],7,1.55,Ti),g([[-14,11],[0,8],[14,11]],7,2.8,14890320),u(9,4,7.6,3.6,7.1,1.75,14890320,.4),p(0,-3,7,3.75,3.75,2.3,43397),p(0,-15,7,3.75,3.75,2.3,15216983),d(0,47)}function L(){let z=sn([0,27],[-23,34,-44,26,-40,1],[-36,-24,-12,-46,0,-46],[12,-46,36,-24,40,1],[44,26,23,34,0,27]);f(z,[16742528,15405639]);let H=sn([0,38],[-5,45,-12,46,-19,44],[-20,38,-16,32,-14,30],[-23,33,-34,27,-36,20],[-30,16,-16,16,-10,20],[-11,14,-6,10,0,7],[6,10,11,14,10,20],[16,16,30,16,36,20],[34,27,23,33,14,30],[16,32,20,38,19,44],[12,46,5,45,0,38]);h(H,ei,4.5,2.5,2.7,2),h(H,[9562723,897909],7.1,1.4,.65,2);let j=[[0,-33],[-10,-21],[10,-21],[-22,-8],[0,-8],[22,-8],[-29,6],[-12,3],[12,3],[29,6]];for(let[$,q]of j)u($,q,7,2.15,3.45,1.7,_r,$*.014);m(-23,10,7.1,4.2,-.65),v(21,8,7.3,4.1),d(0,39)}[T,()=>b(!1),y,C,R,A,w,_,()=>b(!0),x,E,L][n]();let N=new Qt;N.setAttribute("position",new kt(t,3)),N.setAttribute("normal",new kt(e,3)),N.setAttribute("color",new kt(i,3)),N.setIndex(s),N.center();let G=N.boundingBox.getSize(new X),V=1/Math.max(G.x,G.y);N.scale(V,V,V),N.computeBoundingSphere();let O=new Ve({vertexColors:!0,specular:13548185,shininess:52}),W=new me;W.name="charm-"+Ad[n];let k=new Kt(N,O);return k.name=W.name+"-enamel",W.add(k),W}var On=X,a1=Ze,{sin:se,cos:ni,PI:zn,min:ii,max:vr}=Math,he=Kn.smoothstep,IM=Kn.lerp,yr=window.places.map(n=>new At(n.color)),Io=(n,t,e)=>new a1().setFromEuler(new Ie(n,t,e,"YXZ")),Ts=(n,t)=>Array.from({length:n},(e,i)=>t(i));function l1(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.12,.86],[.24,.48],[.48,.14],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new Kr(n)}function Lo(n,t,e,i,s,r){let o=new us(new Qt().setFromPoints(e),new ir({map:t,size:i,color:s,opacity:r,blending:hn,transparent:!0,depthWrite:!1}));return n.add(o),o}function c1(n,t,e,i){let s=window.diveImages?.[n]||"assets/"+n+(t?".webp":".svg"),r=e.load(s,void 0,void 0,i);r.colorSpace=Oe,r.anisotropy=4;let o=new yn({map:r,transparent:!0,fog:!1,depthWrite:!1}),a={value:0};o.onBeforeCompile=p=>{p.uniforms.blurBias=a,p.fragmentShader=`uniform float blurBias;
`+p.fragmentShader.replace("#include <map_fragment>",Yt.map_fragment.replace("texture2D( map, vMapUv )","texture2D( map, vMapUv, blurBias )"))};let c=new Kt(new Nn,o),l=new Kt(new qn(1.025,1.018,.014),new ar({color:16773845,roughness:.55,transparent:!0,depthWrite:!1}));l.position.z=-.008,l.renderOrder=1,c.add(l),c.renderOrder=2;let h=Cd(t),f=new Set;h.traverse(p=>{if(p.material)for(let g of[p.material].flat())g.transparent=!0,f.add(g),p.renderOrder=3});let u=t?n==="ginger"?54/43:[7,9].includes(t)?43/27:27/43:.8;return{card:c,charm:h,tex:r,defocus:a,aspect:u,fade(p,g){o.opacity=l.material.opacity=p;for(let v of f)v.opacity=g}}}function Rd(n,t,e,i){let s=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)throw new Error("WebGL2 unavailable");let r=new Hl({canvas:n,context:s,alpha:!0,antialias:!0});r.setClearColor(0,0);let o=new cs,a=new ze(49,1,.14,51);o.fog=new Zr(471653,.045);let c=new xi(16777215,2.15),l=new xi(7728895,2);c.position.set(4,8,5),l.position.set(-4,3,-5),o.add(new ms(14547711,4747455,1.6),c,l);let h=md(o),f=new uo,u=l1(),p=t.length-1;function g(it,ht,gt){let ut=new $r(new er({map:u,color:it,transparent:!0,blending:hn,depthWrite:!1,opacity:gt,fog:!1}));return ut.scale.setScalar(ht),o.add(ut),ut}let v=f.load(window.diveImages?.wrapper||"assets/wrapper.svg",void 0,void 0,e);v.colorSpace=Oe,v.anisotropy=4;let m=t.map(([it],ht)=>{let gt=c1(it,ht,f,e);o.add(gt.card,gt.charm),gt.aura=g(yr[ht],6,.63),gt.light=g(16762968,2.6,.8);let ut=new Kt(new Yn(1,36,24),new ar({color:16769441,metalness:.08,roughness:.28,emissive:16759649,emissiveIntensity:.59,transparent:!0}));return o.add(ut),gt.bead=ut,gt}),d=9001,T=()=>(d=d*16807%2147483647)/2147483647,b=Ts(4,it=>[Uh(it),Uh(11+it),vd(it),gd(it+1)]);for(let it of b)for(let{root:ht}of it)o.add(ht),ht.traverse(gt=>{gt.material&&(gt.userData.initialAlpha=gt.material.opacity,gt.material.transparent=!0,gt.material.isShaderMaterial&&(gt.material.uniforms.visibility={value:1},gt.material.fragmentShader=`uniform float visibility;
`+gt.material.fragmentShader.replace(/}\s*$/,`gl_FragColor.a *= visibility;
}`)))});let y=m.map((it,ht)=>{if(ht===0||ht===3)return null;let gt=Td(ht),ut=[];return gt.root.traverse(M=>{M.material&&ut.push([M.material,M.material.opacity])}),o.add(gt.root),{...gt,materials:ut}}),C=Ts(4,it=>{let ht=Lo(o,u,Ts(130,()=>new On((T()-.5)*1.4,T()-.5,(T()-.5)*1.55)),.115,16773822,.8),gt=it%2?.125:.19;return ht.material.size=gt,Jl(ht.material,1.8,3.8),ht}),R=Lo(o,u,Ts(2400,()=>new On(T()*34-17,T()*24-12,-T()*156)),.16,9039103,.9),A=Lo(o,u,Ts(450,()=>new On(T()*23-11,T()*20-10,-T()*156)),.19,16767602,.95),w,_,x,E,L,N,G,V,O,W=12,k=sd(o,H,yr),z=pd(r,a,H,j,yr);function H(it){return new On((3.25*se(it*1.31)+1.4*se(it*.5))*(E?.59:1),1.28*se(it*1.61)-it*.84,-W*it)}function j(it){let ht=H(it+.45).sub(H(it));return Io(.53*Math.atan2(ht.y,-ht.z),-.68*Math.atan2(ht.x,-ht.z),.025*se(it*1.4))}function $(it,ht,gt){return new On((it-.5)*x*gt*L,(.5-ht)*gt*L,-gt)}function q(it,ht,gt,ut){return $(ht,gt,ut).applyQuaternion(j(it)).add(H(it))}function U(){if(w=n.clientWidth,_=n.clientHeight,!w||!_)return;x=w/_,E=x<1.1;let it=ii(window.devicePixelRatio||1,2,Math.sqrt(137e4/(w*_)));r.setPixelRatio(it),r.setSize(w,_,!1),a.aspect=x,a.fov=E?56:49,a.updateProjectionMatrix(),L=2*Math.tan(a.fov*zn/360),z.fit(x,L),i.fit(w,_),k.fit(x,L,n.height),y.forEach((gt,ut)=>{if(!gt)return;let M=6.1;gt.root.position.copy(q(ut,.5,.454,M)),gt.root.quaternion.copy(j(ut)),gt.root.scale.set(x*L*M*.5,L*M*.5,L*M*.5)});let ht=[q(0,-.14,.71,2.8),q(0,.13,.71,4.5)];if(V=[],m.forEach((gt,ut)=>{let M=gt.aspect>1,K=8.5,B=E?ii(.366,(M?.339:.574)*x):M?ii(x*.23,.304):.393,D=ii(B,(E?(M?.48:.405)*x:ii(x*.325,.43))/gt.aspect);gt.size=new On(D*gt.aspect*L*K,D*L*K,D*L*K),gt.origin=q(ut,.69,E?.37:.395,K),gt.home=j(ut);let F=q(ut,E?.264:.394,(E?.295:.346)+.025*se(ut*1.7),6.35);gt.radius=vr(18,ii(29,_*.033))*L*6.35/_,V.push(F),gt.bead.position.copy(F),gt.light.position.copy(F),ht.push(F,q(ut,.49,.4+.085*se(ut+.6),9.7)),ut!==p&&ht.push(q(ut+1,.053,.737,4.9))}),N=new Mn(ht,!1,"centripetal"),O)for(let gt of[O,G])o.remove(gt),gt.geometry.dispose(),gt.material.dispose();O=new Kt(new gi(N,620,.01,5,!1),new yn({color:16772013,opacity:.64,transparent:!0,depthWrite:!1,blending:hn})),o.add(O),Jl(O.material,3.65,6.35),G=Lo(o,u,N.getSpacedPoints(660),.125,16768388,.87),Jl(G.material,3.65,6.35)}let tt=it=>{let ht=it.clone().project(a);return[(ht.x+1)*w/2,(1-ht.y)*_/2]},lt=it=>it.clone().applyQuaternion(a.quaternion).add(a.position),at=Lo(o,u,Ts(34,()=>{let it=T()*2*zn,ht=.27+.6*T();return new On(ht*se(it),ht*ni(it),T()-.5)}),.165,16770714,0),xt=Ts(10,()=>g(16763512,.23,.89));function yt(it,ht,gt,ut,M,K){if(!w||!_)return;let B=Math.floor(it),D=it-B,F=se(zn*D)**2,rt=yr[B].clone().lerp(yr[ii(p,B+1)],he(D,0,1));n.parentNode.style.setProperty("--tint","#"+rt.getHexString()+(it<.1?"40":"23")),l.color.copy(rt).lerp(new At(9433087),.66);let J=j(it),P=z.aim(it,ht,gt,ut);h(ht,it,x,rt,a.rotation.y);let S=n.parentNode.parentNode;S.style.setProperty("--sway",(P.pan*.62).toFixed(2)+"%"),S.style.setProperty("--heave",(P.tilt*.62-F*1.45).toFixed(2)+"%"),S.style.setProperty("--roll",P.roll.toFixed(2)+"deg"),S.style.setProperty("--zoom",(1.101+.065*F-.035*P.zoom).toFixed(3)),window.journey.render(it,ut,P);let Y=Math.round(it),Q={},nt=i.draw(it,ht,E,he(ut,0,.56),P.zoom,K);Q.dx=nt.x,Q.dy=nt.y,Q.dw=nt.hit;let Z=lt($(nt.nose.x/w,nt.nose.y/_,nt.depth)),mt=he(D,.13,.41);at.visible=mt>0&&mt<1&&!ut,at.position.copy(Z),at.scale.setScalar(mt*(E?1:1.51)),at.material.opacity=1.43*se(zn*mt),at.rotation.z=.9*mt;for(let ct=0;ct<m.length;ct++){let _t=m[ct],{card:Lt,charm:Mt,bead:wt,aura:Ft,light:Bt}=_t,Rt=ct-it,Ht=vr(0,-Rt),Ot=vr(0,Rt),Xt=ut>0&&ct>0;Lt.visible=Xt||Rt>-.33&&Rt<.795,Ft.visible=Lt.visible&&!Xt,Mt.visible=Rt>-.96&&Rt<.84&&ut<.35;let et=1-he(Ht,.135,.245);if(wt.visible=Bt.visible=ct<p&&et>0&&Ot<.91&&ut===0,wt.visible){let Ut=he(Ht,.005,.185);wt.position.copy(V[ct]).lerp(Z,Ut),Bt.position.copy(wt.position);let jt=_t.radius*(1+.035*se(3*ht+ct)-.83*(1-et));wt.scale.setScalar(jt),wt.material.opacity=et*(1-he(Ot,.23,.91)),Bt.scale.setScalar(_t.radius*(7+.54*se(ht*3)+3*Ut)),Bt.material.opacity=(.89+Ut)*wt.material.opacity,ct===Y&&([Q.px,Q.py]=tt(wt.position),Q.ps=2*jt*_/(L*wt.position.distanceTo(a.position)))}if(!Lt.visible&&!Mt.visible)continue;let Tt=(1-he(Ht,.106,.312))*(1-he(Ot,.03,.78)),pt=_t.size.y,vt=he(Ht,0,.36);Lt.position.copy(_t.origin),Lt.position.y+=.054*se(ht*1.27+ct);let Pt=new On(vt*L*ii(6.6,x*4.95),vt*.45,vt*.35).applyQuaternion(_t.home);Xt||Lt.position.add(Pt),Lt.quaternion.copy(_t.home).multiply(Io(.05+.024*ni(ht*.8),-.18+.075*se(ht*.88+ct)+gt.x*.1-1.16*vt,.079*ni(ct*2.38)+.024*se(ht*.78+ct)-.19*Ht)),Lt.scale.copy(_t.size),Lt.material.map=ct===M?v:_t.tex;let Et=-Lt.position.clone().applyMatrix4(a.matrixWorldInverse).z;if(_t.defocus.value=Xt?0:2.1*he(Math.abs(1/vr(Et,.5)-1/P.focus),.018,.175),ct===M&&(Lt.scale.x=pt*600/880,Mt.visible=!1),Xt){let Ut=(ct-1)*zn*2/p+1.14*ut,we=$(.5+(E?.394:.329)*ni(Ut),.471+.312*se(Ut),11.5+1.25*se(2*Ut)).applyQuaternion(j(p)).add(H(p));ct===p?Lt.position.lerp(we,he(ut,0,.5)):Lt.position.copy(we),Lt.scale.multiplyScalar((ct===p?1-he(ut,0,.39)*.29:.71)*(1-.24*ut)),Lt.quaternion.copy(j(p)).multiply(Io(0,-.18*ni(Ut),.14*se(Ut)))}if(_t.fade(Xt?(ct===p?1:he(ut,.015,.28))*(1-he(ut,.76,1)):Tt,(1-he(Ht,.63,.94))*(1-he(Ot,.12,.84))*(1-he(ut,0,.32))),Ft.visible&&(Ft.position.copy(Lt.position).addScaledVector(new On(0,0,-1).applyQuaternion(_t.home),.33),Ft.material.opacity=.53*Tt,Ft.scale.setScalar(2.45*pt)),Mt.visible){let Ut=new On(-_t.size.x*.48,-pt*.36,.19).applyQuaternion(Lt.quaternion).add(Lt.position);Xt||Ut.sub(Pt);let jt=he(Ht,0,.87);if(jt>0&&ct!==p){let we=V[ct+1].clone().add(new On(0,.29,0));Ut.lerp(we,jt),Ut.y+=1.1*se(jt*zn),Ut.x-=se(jt*zn)*.41}Mt.position.copy(Ut),Mt.quaternion.copy(J).multiply(Io(.14*se(ht),.27*se(ht*1.51+ct)+jt*zn*.52,.22*se(ht*1.36+ct))),Mt.scale.setScalar(vr(pt*.206,.43)*(1-.63*jt))}ct===Y&&([Q.sx,Q.sy]=tt(Lt.position),Q.sh=pt*_/(L*vr(Et,1.5)),Q.sw=Q.sh*Lt.scale.x/pt)}y.forEach((ct,_t)=>{if(!ct)return;let Lt=it-_t,Mt=(1-he(Math.abs(Lt),.12,Lt>0?.51:.82))*(1-he(ut,.01,.42));if(ct.root.visible=Mt>.004,!!ct.root.visible){for(let[wt,Ft]of ct.materials)wt.opacity=Mt*Ft;ct.animate(ht)}});for(let ct=0;ct<4;ct++){let _t=B-1+ct,Lt=b[(_t+4)%4],Mt=_t%2?1:-1,wt=C[(_t+4)%4],Ft=_t===6||_t===10;wt.position.copy(q(_t,.5,.5+(Ft?.2:-.16)*se(.34*ht),7.6)),wt.scale.set(9,6,6),wt.rotation.y=ht*.098+_t,wt.material.color.copy(Ft?new At(14286079):yr[Math.abs(_t)%12]).lerp(new At(16774081),.39),wt.material.size=Ft?.28:.13,wt.material.opacity=(Ft?.94:.67)*(1-he(Math.abs(_t-it),.45,1))*(1-ut),wt.visible=wt.material.opacity>.02,Lt.forEach(({root:Bt,animate:Rt},Ht)=>{if(_t!==0&&_t!==3){Bt.visible=!1;return}let Ot=Ht===2,Xt=Ht===3,et=Ht===0?Mt:-Mt,Tt=Xt?10.6:Ot?8.2:Ht?12.7:4.2,pt=Xt?.5+Mt*(.264-.11*se(.49*ht+_t)-.25*he(it-_t,.01,.7)):Ot?.5+et*(.367+.077*ni(_t*1.82)):.5+et*(Ht?.494:.514),vt=Xt?.459+.143*ni(_t*1.47)+.035*se(.76*ht):Ot?.255+.07*se(_t*3.88)+.023*se(ht*.85+_t):Ht?1.11:1.045+.049*ni(_t*2);Bt.position.copy(q(_t,pt,vt,Tt));let Pt=-Bt.position.clone().applyMatrix4(a.matrixWorldInverse).z,Et=(1-he(Math.abs(_t-it),.19,.72))*he(Pt,Xt?2.5:1.25,Xt?5:3.5)*(1-he(Pt,Ot?13:Tt*1.03,Ot?22:Tt*1.56))*(1-he(ut,0,.23))*(Xt?.49+.5*F:Ot?.73:1);Bt.visible=Et>.003,Bt.visible&&(Bt.traverse(Ut=>{Ut.material?.isShaderMaterial?Ut.material.uniforms.visibility.value=Et:Ut.material&&(Ut.material.opacity=Et*Ut.userData.initialAlpha)}),Bt.scale.setScalar(L*Tt*(Xt?.108:Ot?E?.079:.114:Ht?.162:.185)*ii(1,x*1.6)),Bt.quaternion.copy(j(_t)).multiply(Io(0,Xt?(Mt<0?0:zn)+.21*se(ht*.52):_t*.81,Xt?.3*ni(_t+ht*.32):Ot?.23*se(_t+ht*.43):.1*et)),Rt(ht))})}return R.material.color.copy(rt).lerp(new At(16771796),.54),R.material.opacity=.52+.24*F,R.position.y=-it*.84+se(ht*.39)*.49,A.position.y=-it*.84+ni(ht*.6)*.36,O.material.opacity=.51*(1-he(ut,.015,.18)),G.material.opacity=.85*(1-he(ut,.015,.18)),xt.forEach((ct,_t)=>{let Lt=(ht*.42+_t*.105)%1;ct.visible=ut<.18,ct.position.copy(N.getPoint(ii(1,(B*3+1.06+Lt*3)/(p*3+3)))),ct.scale.setScalar(.14+.24*se(Lt*zn)),ct.material.opacity=se(Lt*zn)*he(ct.position.distanceTo(a.position),3,5)}),k.tick(ht,F,ut,P),z.paint(o),Q}return{rebuild:U,render:yt}}var Es=n=>document.getElementById(n),Pd=n=>Math.min(1,Math.max(0,n)),Id=n=>n*n*(3-2*n),Ei=()=>performance.now();window.createDive=({stories:n,turn:t,pause:e,inspecting:i,refresh:s,complete:r})=>{let o=Es("ocean"),a=Es("depth").querySelector("canvas"),c=Es("mapMode"),l=n.length-1,h=matchMedia("(prefers-reduced-motion:reduce)");if(h.matches||location.protocol==="file:"&&!window.diveImages)return;let f=zo(),u=[...document.querySelectorAll(".pearl")],p=["#growth","#map"].includes(location.hash),g,v=!1,m=!1,d=!1,T=0,b=0,y=0,C=0,R=0,A=0,w=0,_=-1/0,x=0,E=null,L=0,N=0,G=!1,V=0,O=0,W=0,k={},z,H;function j(M,K,B=!1){return!m||H?!1:(E=null,H={n:M,arrived:K},lt(M,B),!0)}function $(){H=null,x=0}let q={x:0,y:0},U={x:0,y:0};function tt(){f.reset(),v=!0,m=!1,c.hidden=!0,E=null,cancelAnimationFrame(w),o.classList.remove("immersive","inFlight","pulling","returning");let M=H;$(),s(),M?.arrived?.()}function lt(M,K=!1){if(!K&&M!==T){let B=window.blueSound;B?.stop("route"),B?.("swim",{gain:.41,rate:.92+.04*(M%5),group:"route"}),H||(B?.("pearl",{gain:.29,rate:.88+.06*(M%5),delay:.63,group:"route"}),M&&B?.("snap",{gain:.26,rate:.98+.03*(M%3),delay:1.84,group:"route"}))}C=y,T=M,R=Ei(),A=K?0:Math.min(3100,2190*Math.sqrt(Math.abs(M-y))),A||(y=M),o.classList.remove("pulling","returning","revealing"),o.classList.toggle("inFlight",!!A),x=0}let at=()=>!!document.querySelector("dialog[open]");function xt(M){if(m){if(w=requestAnimationFrame(xt),document.hidden||at()){z==null&&(f.reset(),z=M);return}if(z!=null&&(A&&(R+=M-Math.max(z,R)),x&&(x+=M-z),z=null,f.reset()),!(!A&&!E&&!x&&M-_<1e3/30&&!G)){_=M;try{if(G&&(g.rebuild(),G=!1),A){let F=Pd((M-R)/A);y=C+(T-C)*Id(F),F>.76&&o.classList.remove("inFlight"),F===1&&(A=0,y=T)}!i()&&!H&&T===l&&!A&&!x&&(x=M);let K=x?Id(Pd((M-x-1630)/2220)):0;if(K>0&&o.classList.add("returning"),K>.79&&o.classList.add("pulling"),K>=1){o.classList.add("revealing"),r();return}for(let F of["x","y"])q[F]+=(U[F]-q[F])*.072;let B=!A&&!E?.held&&!H&&!x&&!d&&Es("auto").getAttribute("aria-pressed")!=="true",D=g.render(y,M/1e3,q,K,H?.n,B);D.ps>0&&(D.bx=D.px,D.by=D.py);for(let F in D){let rt=F.startsWith("p")?1.45:F.startsWith("d")?.01:F.startsWith("b")?8:6;!A&&!E&&!K&&Math.abs(D[F]-k[F])<rt||(k[F]=D[F],o.style.setProperty("--"+F,D[F].toFixed(2)+"px"))}if(H?.arrived&&!A){let F=H.arrived;H.arrived=null,F({left:D.sx-D.sw/2,top:D.sy-D.sh/2,width:D.sw,height:D.sh})}}catch(K){console.warn("Switching to the pearl map",K),tt()}}}}function yt(M,K,B){if(v)return;b=K,d=B,c.hidden=B||K===l,c.querySelector("span").textContent=p?window.blueText("route.follow"):window.blueText("route.map");let D=!m&&!B&&!p;if(m=!B&&!p,o.classList.toggle("immersive",m),!m){window.blueSound?.stop("route"),f.reset(),E=null,x=0,z=null,cancelAnimationFrame(w),o.classList.remove("inFlight","pulling","returning");return}if(D){try{g||(g=Rd(a,n,tt,f)),G=!0,lt(M,!0),xt(Ei())}catch(F){console.warn("Map view only",F.message),tt()}if(!m)return}else M!==T&&(M===1&&T===l&&!i()&&(y=0),Math.abs(M-y)>1.65&&(y=M?M-.667:.665),lt(M));u.forEach((F,rt)=>F.classList.toggle("diveTarget",rt===M)),Es("help").textContent=M===l?window.blueText("hint.last"):Es("auto").getAttribute("aria-pressed")==="true"?window.blueText("hint.auto"):matchMedia("(pointer:coarse)").matches?window.blueText("hint.touch"):window.blueText("hint.wheel"),M<K&&K<l&&(Es("jump").textContent=window.blueText("route.back",{n:K}))}c.onclick=()=>{p=!p,e()},a.addEventListener("webglcontextlost",M=>{M.preventDefault(),tt()}),document.addEventListener("visibilitychange",()=>{m&&document.hidden&&(f.reset(),z??(z=Ei()))}),h.addEventListener("change",()=>{h.matches&&tt()}),new ResizeObserver(()=>{G=!0}).observe(a);let it=()=>m&&!H&&!d&&(b<l||i())&&!at(),ht=M=>T+M>=0&&T+M<=l;function gt(M){ht(M)&&t(M)}o.addEventListener("wheel",M=>{if(!it()||M.ctrlKey||Math.abs(M.deltaX)>Math.abs(M.deltaY))return;M.preventDefault();let K=Ei(),B=Math.sign(M.deltaY);(K-W>190||V!==B)&&(O=0),W=K,!(E||K<N&&V===B)&&(V=B,O+=Math.abs(M.deltaY)*(M.deltaMode?32:1),!(O<30)&&(O=0,N=K+1440,gt(B)))},{passive:!1}),window.addEventListener("keydown",M=>{!it()||M.ctrlKey||M.metaKey||M.altKey||!["ArrowUp","ArrowDown"].includes(M.key)||(M.preventDefault(),M.repeat||gt(M.key==="ArrowDown"?1:-1))}),o.addEventListener("pointerdown",M=>{if(!(!it()||A||M.button!==0||M.target.closest("a,nav,.turn,#atlasBtn,#stampStrip,#actions,#openPhoto"))){if(!M.isPrimary){ut();return}E={id:M.pointerId,y:M.clientY,x:M.clientX,shift:0,time:Ei(),held:!1}}}),o.addEventListener("pointermove",M=>{if(!m||((M.pointerType==="mouse"||M.isPrimary&&E&&!E.held)&&(U.x=2*M.clientX/innerWidth-1,U.y=1-2*M.clientY/innerHeight),!E||E.id!==M.pointerId))return;let K=E.y-M.clientY,B=E.x-M.clientX;if(!E.held){if(Math.abs(K)<9||Math.abs(B)>Math.abs(K)||!ht(Math.sign(K)))return;E.held=!0,e(),o.setPointerCapture(M.pointerId)}E.shift=Math.min(1,Math.max(-1,K/(o.clientHeight*.53))),ht(Math.sign(E.shift))||(E.shift=0),y=T+E.shift,o.classList.toggle("inFlight",Math.abs(E.shift)>.05)});function ut(){U.x=U.y=0,E?.held&&(L=Ei()+360,lt(T)),E=null}return o.addEventListener("pointercancel",ut),o.addEventListener("pointerleave",()=>{U.x=U.y=0,E?.held||(E=null)}),o.addEventListener("pointerup",M=>{if(!E||E.id!==M.pointerId)return;let{held:K,shift:B,time:D}=E;E=null,M.pointerType!=="mouse"&&(U.x=U.y=0),K&&(L=Ei()+360,Math.abs(B)>(Ei()-D<480?.09:.26)?gt(Math.sign(B)):lt(T))}),o.addEventListener("click",M=>{Ei()<L&&(M.preventDefault(),M.stopPropagation())},!0),{view:yt,active:()=>m,collectAt:j,release:$}};})();
