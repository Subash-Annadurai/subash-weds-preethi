
const MAPS_URL = "https://maps.app.goo.gl/BKcpn271D43kGDHN9";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target);} });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const petalSymbols = ["✿","❀","✧"];
function releasePetal(){
  if(reduceMotion || document.hidden) return;
  const p=document.createElement("span"); p.className="flower";
  p.textContent=petalSymbols[Math.floor(Math.random()*petalSymbols.length)];
  p.style.left=Math.random()*100+"vw";
  p.style.fontSize=(12+Math.random()*13)+"px";
  p.style.setProperty("--drift",(Math.random()*140-70)+"px");
  p.style.animationDuration=(9+Math.random()*8)+"s";
  document.body.appendChild(p);
  setTimeout(()=>p.remove(),18000);
}
if(!reduceMotion){setInterval(releasePetal,1350);}

document.querySelectorAll("[data-countdown]").forEach(el=>{
 const target=new Date(el.dataset.countdown).getTime();
 const fields=["days","hours","minutes","seconds"];
 function update(){
  const diff=target-Date.now(); const safe=Math.max(0,diff);
  const vals=[Math.floor(safe/86400000),Math.floor(safe/3600000)%24,Math.floor(safe/60000)%60,Math.floor(safe/1000)%60];
  fields.forEach((f,i)=>{const node=el.querySelector(`[data-${f}]`);if(node)node.textContent=String(vals[i]).padStart(2,"0");});
  if(diff<=0) el.querySelectorAll(".timebox small").forEach(n=>n.textContent="Started");
 }
 update();setInterval(update,1000);
});
document.querySelectorAll("[data-copy-address]").forEach(btn=>{
 btn.addEventListener("click",async()=>{
  const text="Vetri Krishunan Mahal, No. 2, Govindan Salai, West Mambalam, Chennai – 600 033.";
  try{await navigator.clipboard.writeText(text);btn.textContent="Address copied";setTimeout(()=>btn.textContent="Copy address",1800);}
  catch(e){btn.textContent=text;}
 });
});
