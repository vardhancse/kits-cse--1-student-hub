/* Radhima knowledge engine — loads a curated, searchable learning pack. */
(() => {
  const form=document.getElementById("kits-ai-form");
  const box=document.getElementById("kits-ai-messages");
  const input=document.getElementById("kits-ai-input");
  if(!form||!box||!input)return;
  let topics=[];
  fetch("./radhima-knowledge.json").then(r=>{if(!r.ok)throw new Error("Knowledge pack unavailable");return r.json();})
    .then(data=>{topics=Array.isArray(data.topics)?data.topics:[];status.textContent=topics.length+" topic groups loaded";})
    .catch(()=>{status.textContent="Built-in help mode";});
  const status=document.createElement("div");
  status.style.cssText="font-size:11px;color:#c9f7ef;margin-left:auto";
  const head=document.querySelector(".kits-chat-head");
  if(head)head.appendChild(status);
  function add(text,who){const el=document.createElement("div");el.className="kits-msg "+who;el.textContent=text;box.appendChild(el);box.scrollTop=box.scrollHeight;}
  function normalise(s){return s.toLowerCase().replace(/[^a-z0-9+#. ]/g," ").replace(/\\s+/g," ").trim();}
  function findAnswer(q){
    const query=normalise(q);
    let best=null,bestScore=0;
    for(const item of topics){
      const words=(item.keywords+" "+item.title).split(/[ ,]+/).filter(Boolean);
      let score=0;
      for(const word of words){const w=normalise(word);if(w.length>1&&query.includes(w))score+=w.length>4?3:1;}
      if(query.includes(normalise(item.title)))score+=5;
      if(score>bestScore){bestScore=score;best=item;}
    }
    if(best&&bestScore>=2)return best.title+"\\n\\n"+best.answer+"\\n\\nAsk a follow-up if you want an example or a step-by-step explanation.";
    return null;
  }
  function localReply(q){
    const answer=findAnswer(q);
    if(answer)return answer;
    if(/^(hi|hello|hey|hii|hai)\\b/i.test(q))return "Hello! I'm Radhima. Ask me about programming, CSE subjects, AI, networks, databases, projects or study skills.";
    if(/who are you|your name/i.test(q))return "I'm Radhima, the KITS CSE Student Hub learning assistant. I use a curated technical knowledge pack in your browser.";
    if(/thank/i.test(q))return "You're welcome! Keep learning one concept at a time.";
    if(/example|code|program/i.test(q))return "Tell me the language and the exact task—for example, 'Python program to check even or odd'—and I'll try to guide you.";
    return "I couldn't find a strong match in my offline knowledge pack yet. Try using the exact topic name, or ask a smaller question. For current facts, verify with a trusted source. My knowledge pack can be expanded with more topics.";
  }
  form.addEventListener("submit",e=>{
    e.preventDefault();e.stopImmediatePropagation();
    const q=input.value.trim();if(!q)return;
    add(q,"user");input.value="";
    const reply=localReply(q);add(reply,"bot");
    if(document.getElementById("kits-ai-voice")?.getAttribute("aria-pressed")==="true"&&"speechSynthesis"in window){
      window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(reply);u.lang="en-IN";window.speechSynthesis.speak(u);
    }
  },true);
  box.querySelectorAll(".kits-quick button").forEach(b=>b.addEventListener("click",()=>{input.value=b.textContent;form.requestSubmit();}));
})();
