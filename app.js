/* Floral Flossy Phase 7 — photo meadow, contrast-live.md.
   Sources (free): meadow Pexels 31961210, calathea Pexels 9860593,
   banana Pexels 2123482, money plant Pexels 1084199; Unsplash plant
   photos listed per product below. No live/reference assets copied. */
(function(){
"use strict";
const $=s=>document.querySelector(s), reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const U=id=>`https://images.unsplash.com/${id}?q=80&w=800&auto=format&fit=crop`;
const PRODUCTS=[
 {name:"Monstera",price:1899,img:U("photo-1614594975525-e45190c55d0b")},
 {name:"Ficus Bonsai",price:1499,img:U("photo-1520412099551-62b6bafeb5bb")},
 {name:"Bird of Paradise",price:2499,img:U("photo-1584589167171-541ce45f1eea")},
 {name:"Money Plant",price:699,img:"https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=800"},
 {name:"Enkianthus Tree",price:3299,img:U("photo-1614594895304-fe7116ac3b58")},
 {name:"Traveller's Palm",price:3999,img:U("photo-1545241047-6083a3684587")},
 {name:"Snake Plant",price:999,img:U("photo-1611211232932-da3113c5b960")},
 {name:"Calathea",price:1799,img:"https://images.pexels.com/photos/9860593/pexels-photo-9860593.jpeg?auto=compress&cs=tinysrgb&w=800"}];
const money=n=>n.toLocaleString("en-US");
/* marquee */
$("#marqueeTrack").innerHTML=Array(2).fill(Array(6).fill("<span>BIG LEAFY PLANTS ✿ ALREADY IN THEIR POTS ✿</span>").join("")).join("");
/* featured 001-003 */
$("#featGrid").innerHTML=PRODUCTS.slice(0,3).map((p,i)=>
 `<button class="feat" data-open="${i}"><span class="num">00${i+1}</span><img src="${p.img}" alt="${p.name}"><h3>${p.name}</h3><p>${money(p.price)} · Buy now</p></button>`).join("");
/* trending rail, 8 cards */
$("#rail").innerHTML=PRODUCTS.map((p,i)=>
 `<button class="card" data-open="${i}"><span class="panel"><img src="${p.img}" alt="${p.name}"></span><h3>${p.name}</h3><span class="price">${money(p.price)}</span><span class="buy">Buy now</span></button>`).join("");
const rail=$("#rail");
$("#railNext").onclick=()=>rail.scrollBy({left:340,behavior:reduced?"auto":"smooth"});
$("#railPrev").onclick=()=>rail.scrollBy({left:-340,behavior:reduced?"auto":"smooth"});
let drag=null;rail.addEventListener("pointerdown",e=>drag={x:e.clientX,s:rail.scrollLeft});
addEventListener("pointermove",e=>{if(drag)rail.scrollLeft=drag.s-(e.clientX-drag.x)});
addEventListener("pointerup",()=>drag=null);
/* overlay, morph-ish FLIP from card */
let cur=0,qty=1,lastFocus=null;const ov=$("#overlay"),sheet=$("#sheet");
function fill(){const p=PRODUCTS[cur];$("#ovImg").src=p.img;$("#ovImg").alt=p.name;
 $("#ovKick").textContent=`Trending · 00${cur+1} / 008`;$("#ovName").textContent=p.name;
 $("#ovPrice").textContent=money(p.price)+(cur===0?"":" (placeholder)");$("#qtyVal").textContent=qty;}
function open(i,el){cur=i;qty=1;fill();lastFocus=el||document.activeElement;ov.hidden=false;document.body.style.overflow="hidden";
 if(el&&!reduced){const r=el.getBoundingClientRect(),s=sheet.getBoundingClientRect();
  sheet.style.transform=`translate(-50%,-50%) translate(${r.left+r.width/2-(s.left+s.width/2)}px,${r.top+r.height/2-(s.top+s.height/2)}px) scale(${Math.max(.25,r.width/s.width)})`;
  sheet.style.opacity=".4";requestAnimationFrame(()=>requestAnimationFrame(()=>{sheet.style.transform="translate(-50%,-50%)";sheet.style.opacity="1"}));}
 $("#ovClose").focus();}
function close(){ov.hidden=true;document.body.style.overflow="";if(lastFocus)lastFocus.focus();}
document.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)open(+b.dataset.open,b);});
$("#ovClose").onclick=close;$("#backdrop").onclick=close;
addEventListener("keydown",e=>{if(e.key==="Escape"&&!ov.hidden)close();});
$("#qtyPlus").onclick=()=>{qty=Math.min(10,qty+1);fill()};$("#qtyMinus").onclick=()=>{qty=Math.max(1,qty-1);fill()};
$("#ovNext").onclick=()=>{cur=(cur+1)%PRODUCTS.length;qty=1;fill()};
$("#ovPrev").onclick=()=>{cur=(cur+PRODUCTS.length-1)%PRODUCTS.length;qty=1;fill()};
let toastT;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),2600);}
$("#ovBuy").onclick=()=>toast(`${PRODUCTS[cur].name} × ${qty} — Buy now (demo)`);
$("#ovAsk").onclick=()=>toast(`Ask about ${PRODUCTS[cur].name} (demo)`);
/* manifesto sticky leaf zoom to black */
const mani=$("#manifesto");
function onScroll(){const r=mani.getBoundingClientRect(),total=mani.offsetHeight-innerHeight;
 const p=Math.min(1,Math.max(0,-r.top/Math.max(1,total)));
 mani.style.setProperty("--zoom",reduced?1:(1+p*1.25).toFixed(3));
 mani.style.setProperty("--shade",(0.22+p*0.72).toFixed(3));}
addEventListener("scroll",()=>requestAnimationFrame(onScroll),{passive:true});onScroll();
/* subtle cursor displacement on PHOTO front meadow only (not fidelity;
   live showed no bend). Max ~7px, lerped, fine-pointer only. */
if(!reduced&&matchMedia("(pointer:fine)").matches){let tx=0,cx=0;
 addEventListener("pointermove",e=>{tx=((e.clientX/innerWidth)-.5)*-14;},{passive:true});
 (function loop(){cx+=(tx-cx)*.06;$("#meadowFront").style.setProperty("--mx",cx.toFixed(2)+"px");requestAnimationFrame(loop);})();}
/* preloader: % + drawn blade strip (only drawn grass on site) */
const pre=$("#preloader"),num=$("#preNum"),cv=$("#preGrass"),ctx=cv.getContext("2d");
function drawStrip(){cv.width=cv.clientWidth*2;cv.height=240;ctx.clearRect(0,0,cv.width,cv.height);
 for(let x=0;x<cv.width;x+=7){const h=50+Math.random()*150,lean=(Math.random()-.5)*36;
  ctx.strokeStyle=["#33552d","#5d7f46","#8fa876"][x%3];ctx.lineWidth=4;ctx.beginPath();
  ctx.moveTo(x,240);ctx.quadraticCurveTo(x+lean*.4,240-h*.6,x+lean,240-h);ctx.stroke();}}
drawStrip();
if(reduced){num.textContent=100;pre.classList.add("done");setTimeout(()=>pre.remove(),100);}
else{let n=0;const t0=performance.now();
 (function tick(t){n=Math.min(100,Math.round((t-t0)/16));num.textContent=n;
  if(n<100)requestAnimationFrame(tick);else{pre.classList.add("done");setTimeout(()=>pre.remove(),900);}})(t0);
 setTimeout(()=>{if(pre.isConnected){pre.classList.add("done");setTimeout(()=>pre.remove(),900);}},3500);}

/* favourites: press F on open plant, saved in browser; sort rail by price with S */
let favs=new Set(JSON.parse(localStorage.getItem("floral-favourites")||"[]"));
addEventListener("keydown",e=>{
 if(ov.hidden)return;
 if(e.key==="ArrowRight")$("#ovNext").click();
 if(e.key==="ArrowLeft")$("#ovPrev").click();
 if(e.key.toLowerCase()==="f"){const n=PRODUCTS[cur].name;favs.has(n)?favs.delete(n):favs.add(n);localStorage.setItem("floral-favourites",JSON.stringify([...favs]));toast(favs.has(n)?n+" saved to favourites ♥":n+" removed from favourites");}
});
})();
