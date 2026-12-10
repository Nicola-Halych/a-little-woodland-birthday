(() => {
  "use strict";
  const scenes=[...document.querySelectorAll(".scene")];
  const body=document.body;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const confetti=document.getElementById("confetti");
  const colors=["#C7A66A","#8FA88A","#E9E3D0","#B88E83"];
  function showScene(name){
    scenes.forEach(s=>s.classList.toggle("is-active",s.dataset.scene===name));
    body.dataset.scene=name;
    if(name==="letter"||name==="finale")celebrate(name==="finale"?48:28);
    if(name==="intro")reset();
  }
  function celebrate(count){
    if(reduced)return;
    for(let i=0;i<count;i++){
      const bit=document.createElement("span");
      bit.style.left=Math.random()*100+"vw";
      bit.style.background=colors[i%colors.length];
      bit.style.animationDelay=Math.random()*.7+"s";
      bit.style.animationDuration=2.4+Math.random()*1.8+"s";
      confetti.appendChild(bit);
      bit.addEventListener("animationend",()=>bit.remove(),{once:true});
    }
  }
  document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showScene(b.dataset.goto)));
  const envelope=document.getElementById("envelope");
  const envelopeBtn=document.getElementById("envelope-btn");
  let envelopeOpened=false;
  envelopeBtn.addEventListener("click",()=>{
    if(envelopeOpened)return;
    envelopeOpened=true;
    envelope.classList.add("is-open");
    envelopeBtn.setAttribute("aria-expanded","true");
    document.getElementById("envelope-hint").textContent="Письмо уже ждёт тебя…";
    window.setTimeout(()=>showScene("letter"),reduced?0:1050);
  });
  const cake=document.getElementById("cake");
  const candles=[...cake.querySelectorAll(".candle")];
  const wish=document.getElementById("wish");
  candles.forEach(c=>{
    c.addEventListener("click",()=>{
      if(c.classList.contains("is-out"))return;
      c.classList.add("is-out");
      c.disabled=true;
      c.setAttribute("aria-pressed","true");
      const remaining=candles.filter(x=>!x.classList.contains("is-out")).length;
      cake.dataset.lit=String(remaining);
      if(remaining===0){
        wish.classList.add("visible");
        document.getElementById("blow-hint").textContent="Желание загадано ✨";
        celebrate(42);
      }
    });
  });
  const bunnyButton=document.getElementById("bunny-button");
  bunnyButton.addEventListener("click",()=>{
    bunnyButton.classList.remove("hop");
    void bunnyButton.offsetWidth;
    bunnyButton.classList.add("hop");
    celebrate(10);
    bunnyButton.addEventListener("animationend",()=>bunnyButton.classList.remove("hop"),{once:true});
  });
  const fireflies=document.getElementById("fireflies");
  for(let i=0;i<24;i++){
    const f=document.createElement("span");
    f.className="firefly";
    f.style.left=Math.random()*100+"%";
    f.style.top=10+Math.random()*82+"%";
    f.style.setProperty("--dur",3+Math.random()*5+"s");
    f.style.setProperty("--delay",-Math.random()*5+"s");
    fireflies.appendChild(f);
  }
  function reset(){
    envelopeOpened=false;
    envelope.classList.remove("is-open");
    envelopeBtn.setAttribute("aria-expanded","false");
    document.getElementById("envelope-hint").textContent="Нажми на печать, чтобы открыть письмо";
    candles.forEach(c=>{c.classList.remove("is-out");c.disabled=false;c.removeAttribute("aria-pressed");});
    cake.dataset.lit=String(candles.length);
    wish.classList.remove("visible");
    document.getElementById("blow-hint").textContent="Коснись каждой свечи";
  }
})();